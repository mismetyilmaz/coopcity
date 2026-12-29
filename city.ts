import { roads, type Road } from "./config.ts";
import { extend, rename, type Rename, type Axis } from "./names.ts";
import { entrance, fixed, key, adjacent } from "./network.ts";
export { key, adjacent } from "./network.ts";
import { tile } from "./world.ts";
import { budget, advance } from "./economy.ts";
import { config, building, lots, zone, type Lot, type Rate } from "./config.ts";
export type Point = { x: number; z: number };
export type Kind = "road" | "bridge" | Lot;
export type Tool = Kind | "remove" | "grade";
export type Build = {
  type: Tool;
  at: Point;
  end?: Point;
  zFirst?: boolean;
  road?: Road;
  round?: boolean;
  turn: number;
};
export type Piece = Point & {
  owner?:string;
  kind: Kind;
  road?: Road;
  round?: boolean;
  dir?: number;
  turn: number;
  level: number;
  progress: number;
  names?: Partial<Record<Axis, string>>;
};
export type Board = Record<string, Piece>;
type Change = {
  before: Board;
  cuts?: Point[];
  purchased?: number;
  rate?: Rate;
  cost: number;
  owner: string;
};
export type City = {
  board: Board;
  cuts: Point[];
  cash: number;
  day: number;
  peak: number;
  purchased: number;
  rate: Rate;
  last?: Change;
};
export const initial: City = {
  board: entrance(),
  cuts: [],
  day: 1,
  peak: 0,
  purchased: 0,
  rate: "normal",
  cash: config.cash,
};
const valid = (p: Point) => tile(p.x, p.z);
function line(a: Point, b: Point, zFirst = false) {
  let { x, z } = a;
  const cells = [{ x, z }];
  while (x !== b.x || z !== b.z) {
    if (x !== b.x && (!zFirst || z === b.z)) x += Math.sign(b.x - x);
    else z += Math.sign(b.z - z);
    cells.push({ x, z });
  }
  return cells;
}
function span({ x, z }: Point) {
  let l = x,
    r = x;
  while (tile(l - 1, z)?.water) l--;
  while (tile(r + 1, z)?.water) r++;
  return line({ x: l, z }, { x: r, z });
}
export function plan(city: City, c: Build) {
  const { at, end = at, type } = c;
  const board = { ...city.board };
  let cells = [at],
    cost = 0;
  const result = (
    error:
      | ""
      | "entry"
      | "bounds"
      | "flat"
      | "already"
      | "river"
      | "occupied"
      | "access"
      | "empty"
      | "funds"
      | "shore"
      | "same"
      | "locked"
      | "area",
  ) => ({ cells, cost, error, board });
  if (!valid(at) || !valid(end)) return result("bounds");
  if (type === "grade") {
    if (Math.max(Math.abs(at.x), Math.abs(at.z)) > territory(city))
      return result("area");
    if (tile(at.x, at.z, city.cuts)!.y < 0.01) return result("already");
    cost = config.grade;
    return result(city.cash < cost ? "funds" : "");
  }
  if (type === "road" && c.road !== undefined && !Object.hasOwn(roads, c.road))
    return result("bounds");
  if (building(type) && city.peak < lots[type].unlock) return result("locked");
  if (type === "road") cells = line(at, end, c.zFirst);
  if (
    type === "bridge" ||
    (type === "remove" && board[key(at)]?.kind === "bridge")
  ) {
    if (!valid(at)?.water) return result("river");
    cells = span(at);
    if (
      type === "bridge" &&
      [cells[0].x - 1, cells.at(-1)!.x + 1].some(
        (x) => !tile(x, at.z) || building(board[key({ x, z: at.z })]?.kind),
      )
    )
      return result("shore");
  }
  for (const p of cells) {
    const k = key(p),
      old = board[k];
    if (type === "remove") {
      if (fixed(p)) return result("entry");
      if (!old) return result("empty");
      cost -=
        (old.kind === "road"
          ? roads[old.road ?? "street"].cost
          : config[old.kind]) * config.refund;
      delete board[k];
      continue;
    }
    if (Math.max(Math.abs(p.x), Math.abs(p.z)) > territory(city))
      return result("area");
    if (type !== "bridge" && valid(p)?.water) return result("flat");
    if (type === "road" && old?.kind === "road") continue;
    if (old) return result("occupied");
    if (
      building(type) &&
      adjacent(p)
        .slice(0, 2)
        .some((n) => board[key(n)]?.kind === "bridge")
    )
      return result("shore");
    board[k] = { ...p, turn: c.turn, kind: type, level: 1, progress: 0 };
    if (type === "road") {
      const r = c.road ?? "street";
      const i = cells.indexOf(p),
        a = cells[i + 1] ? p : (cells[i - 1] ?? p),
        b = cells[i + 1] ?? p;
      const dir =
        cells.length === 1
          ? c.turn % 4
          : b.x > a.x
            ? 0
            : b.x < a.x
              ? 2
              : b.z > a.z
                ? 1
                : 3;
      board[k].round = c.round !== false;
      board[k].dir = dir;
      board[k].road = r;
      cost += roads[r].cost;
    } else cost += config[type];
  }
  if (!cost) return result("same");
  if (type === "road" && cells.length > 1) {
    const a = cells[0],
      b = cells[1],
      old = city.board[key(a)];
    if (
      old?.kind === "road" &&
      !fixed(a) &&
      !city.board[key(b)] &&
      adjacent(a).filter((q) => city.board[key(q)]?.kind === "road").length <= 1
    )
      board[key(a)] = {
        ...old,
        round: c.round !== false,
        dir: b.x > a.x ? 0 : b.x < a.x ? 2 : b.z > a.z ? 1 : 3,
      };
  }
  if (type === "road")
    extend(
      board,
      cells.filter((p) => !city.board[key(p)]).map((p) => board[key(p)]),
    );
  if (
    Object.values(board).some(
      (p) =>
        building(p.kind) &&
        !adjacent(p).some((n) => board[key(n)]?.kind === "road"),
    )
  )
    return result("access");
  return result(cost > city.cash ? "funds" : "");
}
export const territory = (city: City) =>
  Math.max(city.purchased, zone(city.peak));
export const expansion = (city: City) =>
  config.zones.find((z) => z.size > territory(city));
export function execute(
  city: City,
  c:
    | Rename
    | Build
    | { type: "expand"; size: number }
    | { type: "undo" }
    | { type: "day" }
    | { type: "rate"; rate: Rate },
  owner: string,
): City {
  if (c.type === "rename") return rename(city, c, owner);
  if (c.type === "expand") {
    const next = expansion(city);
    if (!next || next.size !== c.size || city.cash < next.price) return city;
    return {
      ...city,
      purchased: next.size,
      cash: city.cash - next.price,
      last: {
        owner,
        before: city.board,
        cost: next.price,
        purchased: city.purchased,
      },
    };
  }
  if (c.type === "day") return advance(city);
  if (c.type === "rate")
    return c.rate === city.rate
      ? city
      : {
          ...city,
          rate: c.rate,
          last: { owner, cost: 0, before: city.board, rate: city.rate },
        };
  if (c.type === "undo") {
    const last = city.last;
    if (!last || last.owner !== owner || city.cash + last.cost < 0) return city;
    // Retain daily progression of buildings that survived the action.
    const board = { ...last.before };
    for (const id in board)
      if (city.board[id])
        board[id] = {
          ...board[id],
          level: city.board[id].level,
          progress: city.board[id].progress,
        };
    return {
      ...city,
      board,
      last: undefined,
      cuts: last.cuts ?? city.cuts,
      purchased: last.purchased ?? city.purchased,
      rate: last.rate ?? city.rate,
      cash: city.cash + last.cost,
    };
  }
  const { board, cost, error } = plan(city, c);
  if (c.type === "grade" && !error)
    return {
      ...city,
      cash: city.cash - cost,
      cuts: [...city.cuts, { x: c.at.x, z: c.at.z }],
      last: { owner, cost, before: city.board, cuts: city.cuts },
    };
  return error
    ? city
    : {
        ...city,
        board,
        peak: Math.max(city.peak, budget(board, city.rate).people),
        cash: city.cash - cost,
        last: { before: city.board, cost, owner },
      };
}
