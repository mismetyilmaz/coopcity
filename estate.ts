import type { Board, Build, City, Piece, Point } from "./city.ts";
import type { Room } from "./room.ts";
import { building, config, service } from "./config.ts";
import { fixed, key } from "./network.ts";
import { squares } from "./plots.ts";
import { tile } from "./world.ts";
import { decks } from "./viaduct.ts";

/**
 * Shared towns are cut into square blocks. A block belongs to one member and
 * nobody else touches it without that member's permission. The strips between
 * the blocks and every free block are common land, paid from a common budget.
 */
export type Estates = {
  host: string;
  purse: number;
  blocks: Record<string, string>;
  trust: Record<string, string[]>;
};
export const estateRules = {
  size: 10,
  pitch: 12,
  purse: 30000,
  /** The common budget receives this share on top of every member's income. */
  share: 0.1,
  price: 1000,
  limit: 9,
  /** A block needs at least this many dry cells. */
  dry: 40,
};
export type EstateAction = { type: "estate" } & (
  | { op: "start" }
  | { op: "claim" | "leave"; block: string }
  | { op: "trust"; to: string; on: boolean }
  | { op: "give"; amount: number }
);
const { size, pitch } = estateRules;
const split = (n: number) => {
  const i = Math.floor(n / pitch);
  return n - i * pitch < size ? i : undefined;
};
/** The block under a cell, or undefined on the strips between blocks. */
export function blockOf(p: Point) {
  const x = split(p.x - 3),
    z = split(p.z - 1);
  return x === undefined || z === undefined ? undefined : x + "," + z;
}
export function blockStart(id: string): Point {
  const [x, z] = id.split(",").map(Number);
  return { x: x * pitch + 3, z: z * pitch + 1 };
}
export const blockMiddle = (id: string): Point => {
  const a = blockStart(id);
  return { x: a.x + size / 2, z: a.z + size / 2 };
};
export function blockCells(id: string): Point[] {
  const a = blockStart(id);
  return Array.from({ length: size * size }, (_, i) => ({
    x: a.x + (i % size),
    z: a.z + Math.floor(i / size),
  }));
}
/** Every block that lies fully inside the town. */
export function blockIds(c: City) {
  const out: string[] = [],
    s = c.sides;
  if (!s) return out;
  for (let x = -10; x <= 10; x++)
    for (let z = -10; z <= 10; z++) {
      const a = blockStart(x + "," + z);
      if (a.x >= -s.west && a.x + size - 1 <= s.east && a.z >= -s.north && a.z + size - 1 <= s.south)
        out.push(x + "," + z);
    }
  return out;
}
export const landlord = (c: City, p: Point) => {
  const id = blockOf(p);
  return id === undefined ? undefined : c.estates?.blocks[id];
};
export type Land = "own" | "common" | "foreign";
/** What a cell is to this member. Permission counts as own land. */
export function landFor(c: City, uid: string, p: Point): Land {
  const lord = landlord(c, p);
  if (!lord) return "common";
  return lord === uid || c.estates!.trust[lord]?.includes(uid) ? "own" : "foreign";
}
export const blocksOf = (c: City, uid: string) =>
  Object.keys(c.estates?.blocks ?? {}).filter((id) => c.estates!.blocks[id] === uid);
/** A member may always clear what stands on their own block. */
export function clearable(c: City, uid: string, p: Piece) {
  if (!c.estates || fixed(p)) return false;
  if (p.by !== undefined) return p.by === uid || c.estates.host === uid;
  return !!p.owner && p.owner !== uid && squares(p).every((q) => landlord(c, q) === uid);
}
export function blockPrice(c: City, uid: string) {
  return blocksOf(c, uid).length * estateRules.price;
}
export function blockError(c: City, uid: string, id: string) {
  if (!c.estates || !blockIds(c).includes(id)) return "invalid";
  if (c.estates.blocks[id]) return "estateTaken";
  if (blocksOf(c, uid).length >= estateRules.limit) return "estateLimit";
  const inBlock = Object.values(c.board).filter((p) => squares(p).some((q) => blockOf(q) === id));
  if (inBlock.some((p) => p.owner !== uid)) return "estateBusy";
  return dryCells(c, id) < estateRules.dry ? "estateWater" : "";
}
function dryCells(c: City, id: string) {
  const cuts = Object.assign(c.cuts.slice(), { seed: c.seed });
  return blockCells(id).filter((p) => {
    const t = tile(p.x, p.z, cuts);
    return t && !t.water;
  }).length;
}
type Result = { cells: Point[]; cost: number; error: string; board: Board };
/** Applies land rights to a finished plan and splits its bill. */
export function onEstates<R extends Result>(
  c: City,
  cmd: Build,
  uid: string,
  r: R,
): R & { common: number } {
  const deny = (error: string) => ({ ...r, error, common: 0 }) as R & { common: number };
  if (r.error) return { ...r, common: 0 };
  if (cmd.type === "remove") {
    let common = 0,
      own = 0;
    for (const [id, p] of Object.entries(c.board)) {
      if (r.board[id]) continue;
      if (p.owner === uid) own++;
      else if (!clearable(c, uid, p)) return deny("estateForeign");
      else if (p.by !== undefined) common++;
    }
    if (own && common) return deny("estateMixed");
    // The refund of somebody else's building goes to its owner, see play().
    if (own) return { ...r, common: 0 };
    return { ...r, cost: 0, common: common ? r.cost : 0 };
  }
  const cells = new Map(r.cells.map((p) => [key(p), { x: p.x, z: p.z }]));
  for (const [id, p] of Object.entries(r.board))
    if (!c.board[id]) for (const q of squares(p)) cells.set(key(q), q);
  const before = decks(c.board);
  for (const [id, p] of decks(r.board)) if (!before.has(id)) cells.set(id, p);
  if (cmd.type === "grade")
    for (let x = -2; x <= 2; x++)
      for (let z = -2; z <= 2; z++) {
        const q = { x: cmd.at.x + x, z: cmd.at.z + z };
        if (landFor(c, uid, q) === "foreign") return deny("estateForeign");
      }
  let shared = 0;
  for (const p of cells.values()) {
    const land = landFor(c, uid, p);
    if (land === "foreign") return deny("estateForeign");
    if (land === "common") shared++;
  }
  if (!shared) return { ...r, common: 0 };
  if (cmd.type === "road" ? false : cmd.from || cmd.type === "grade" || cmd.type === "decor" || !service(cmd.type))
    return deny("estateCommon");
  // A building either stands on common land or it does not.
  if (building(cmd.type) && shared < cells.size) return deny("estateMixed");
  const common = Math.round((r.cost * shared) / cells.size);
  const board = { ...r.board };
  for (const [id, p] of Object.entries(board)) {
    const old = c.board[id];
    if (p === old || landFor(c, uid, p) !== "common") continue;
    if (old ? old.by !== undefined : true) {
      const { owner, ...piece } = p;
      board[id] = { ...piece, shared: true, by: old?.by ?? uid };
    }
  }
  return { ...r, board, cost: r.cost - common, common };
}
/** Daily upkeep of everything the common budget built. */
export function commonUpkeep(c: City) {
  let n = 0;
  for (const p of Object.values(c.board)) {
    if (p.by === undefined) continue;
    if (p.kind === "road") n += config.streetUpkeep;
    else if (service(p.kind)) n += config.services[p.kind].fee;
  }
  return Math.round(n);
}
function ok(v: unknown, error = "rejected"): asserts v {
  if (!v) throw Error(error);
}
/** First use in a town: blocks go to whoever built most of them. */
function start(r: Room): City {
  const c = r.city,
    a = config.sandboxArea,
    s = c.sides!;
  const sides = {
    west: Math.max(a.west, s.west),
    east: Math.max(a.east, s.east),
    north: Math.max(a.north, s.north),
    south: Math.max(a.south, s.south),
  };
  const counts: Record<string, Record<string, number>> = {};
  for (const p of Object.values(c.board))
    if (p.owner && Object.hasOwn(r.players, p.owner))
      for (const q of squares(p)) {
        const id = blockOf(q);
        if (id === undefined) continue;
        const n = (counts[id] ??= {});
        n[p.owner] = (n[p.owner] ?? 0) + 1;
      }
  const inside = new Set(blockIds({ ...c, sides })),
    blocks: Record<string, string> = {};
  for (const id of Object.keys(counts).sort())
    if (inside.has(id))
      blocks[id] = Object.entries(counts[id]).sort(
        (x, y) => y[1] - x[1] || (x[0] < y[0] ? -1 : 1),
      )[0][0];
  const estates: Estates = { host: r.host, purse: estateRules.purse, blocks, trust: {} };
  const next: City = { ...c, sides, estates, history: [], last: undefined };
  // Streets on the strips were always everybody's way through town.
  next.board = Object.fromEntries(
    Object.entries(c.board).map(([id, p]) => {
      if (p.kind !== "road" || !p.owner || landlord(next, p)) return [id, p];
      const { owner, ...piece } = p;
      return [id, { ...piece, shared: true, by: owner }];
    }),
  );
  next.zones = c.zones?.filter((z) => landlord(next, z) === z.owner);
  return next;
}
export function estate(r: Room, uid: string, a: EstateAction) {
  if (a.op === "start") {
    ok(!r.city.estates && !r.city.boulevard && !r.city.legacy && r.city.sides);
    r.city = start(r);
    r.rev++;
    return;
  }
  const e = r.city.estates,
    me = r.players[uid];
  ok(e);
  let next: Estates;
  if (a.op === "claim") {
    ok(typeof a.block === "string", "invalid");
    const error = blockError(r.city, uid, a.block),
      price = blockPrice(r.city, uid);
    ok(!error, error);
    ok(me.cash >= price, "funds");
    me.cash -= price;
    next = { ...e, blocks: { ...e.blocks, [a.block]: uid } };
  } else if (a.op === "leave") {
    ok(typeof a.block === "string" && e.blocks[a.block] === uid, "owner");
    ok(
      !Object.values(r.city.board).some((p) => squares(p).some((q) => blockOf(q) === a.block)),
      "estateBusy",
    );
    const { [a.block]: _, ...blocks } = e.blocks;
    next = { ...e, blocks };
  } else if (a.op === "trust") {
    ok(typeof a.to === "string" && a.to !== uid && Object.hasOwn(r.players, a.to) && typeof a.on === "boolean");
    const list = (e.trust[uid] ?? []).filter((id) => id !== a.to);
    if (a.on) list.push(a.to);
    next = { ...e, trust: { ...e.trust, [uid]: list } };
  } else {
    ok(a.op === "give", "invalid");
    ok(Number.isSafeInteger(a.amount) && a.amount > 0 && a.amount <= me.cash, "amount");
    me.cash -= a.amount;
    next = { ...e, purse: e.purse + a.amount };
    r.log.push({ uid, text: "Ortak bütçeye " + a.amount + " bağışladı" });
  }
  r.city = { ...r.city, estates: next };
  if (a.op === "leave" || a.op === "trust")
    r.city.zones = r.city.zones?.filter((z) => !z.owner || landFor(r.city, z.owner, z) === "own");
  r.rev++;
}
