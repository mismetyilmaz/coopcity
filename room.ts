import { negotiate, expires, guardDeals, type PactAction } from "./pacts.ts";
import { incidentCommand, type IncidentAction } from "./incidents.ts";
import { connected } from "./network.ts";
import { allowed, claim, extendRear } from "./boulevard.ts";
import { settle } from "./story.ts";
import { council, guard, type Council, type CivicAction } from "./council.ts";
import { joint, decorCost, landCost } from "./config.ts";
import { anchor } from "./plots.ts";
import { config, building, shop, type Rate } from "./config.ts";
import {
  batchLimit,
  execute,
  initial,
  key,
  type City,
  type Point,
} from "./city.ts";
import { budget, advance } from "./economy.ts";
import { normalizeName } from "./names.ts";
export type Player = { name: string; cash: number; seq: number };
export type Room = {
  council?: Council;
  strictLedger?: boolean;
  protectLinks?: boolean;
  title: string;
  host: string;
  players: Record<string, Player>;
  city: City;
  clock: number;
  rev: number;
  log: { uid: string; text: string; amount?: number; to?: string }[];
};
export type Command = Parameters<typeof execute>[1];
import {
  specialize,
  guardSpecialties,
  type SpecialtyAction,
} from "./specialty.ts";
import { govern, dailyGovernment, type GovAction } from "./government.ts";
export type Action =
  | GovAction
  | SpecialtyAction
  | PactAction
  | IncidentAction
  | CivicAction
  | { type: "pricing"; at: Point; price: Rate }
  | { type: "grow"; tier: number; price: number }
  | { type: "settle"; slot: number; name: string }
  | { type: "join"; boulevard?: boolean; name: string }
  | { type: "tick" }
  | { type: "chat"; text: string }
  | { type: "pay"; to: string; amount: number }
  | { type: "play"; cmd: Command };
function check(ok: unknown, message = "invalid"): asserts ok {
  if (!ok) throw Error(message);
}
function name(s: string) {
  const n = normalizeName(s);
  check(n && n.length <= 24, "name");
  return n;
}
export function createRoom(
  title: string,
  uid: string,
  player: string,
  now: number,
): Room {
  return {
    title: name(title),
    host: uid,
    players: { [uid]: { name: name(player), cash: config.cash, seq: 0 } },
    city: structuredClone(initial),
    rev: 0,
    clock: now,
    log: [],
  };
}
export function view(r: Room, uid: string): City {
  return {
    ...r.city,
    cash: r.players[uid].cash,
    last:
      r.city.history
        ?.slice()
        .reverse()
        .find((h) => h.owner === uid) ??
      (r.city.last?.owner === uid ? r.city.last : undefined),
  };
}
export function funded(c: City) {
  const active = budget(c.board, c.rate).active;
  return Object.values(c.board).some(
    (p) => p.kind === "fund" && active.has(key(p)),
  );
}
function point(p: Point) {
  check(
    p &&
      Number.isInteger(p.x) &&
      Number.isInteger(p.z) &&
      Number.isSafeInteger(p.x) &&
      Number.isSafeInteger(p.z),
  );
  return { x: p.x, z: p.z };
}
function play(r: Room, uid: string, cmd: Command) {
  const c = view(r, uid);
  if (c.localRates) c.rate = c.localRates[uid] ?? c.rate;
  check(cmd && typeof cmd.type === "string" && cmd.type !== "day");
  check(!joint(cmd.type) || cmd.type === "bridge", "rejected");
  if (c.boulevard) check(cmd.type !== "ward" && cmd.type !== "expand", "owner");
  let action: Command;
  switch (cmd.type) {
    case "ward":
      action = cmd;
      break;
    case "undo":
      check(c.last, "owner");
      action = { type: "undo" };
      break;
    case "rate":
      check(
        c.localRates ? c.wards?.some((w) => w.owner === uid) : uid === r.host,
        "host",
      );
      check(Object.hasOwn(config.rates, cmd.rate));
      action = { type: "rate", rate: cmd.rate };
      break;
    case "expand":
      action = { type: "expand", size: cmd.size, side: cmd.side };
      break;
    case "rename":
    case "remove": {
      if (cmd.type === "remove" && cmd.batch) {
        check(
          !c.singleUndo &&
            Array.isArray(cmd.batch) &&
            cmd.batch.length > 0 &&
            cmd.batch.length <= batchLimit,
        );
        const batch = cmd.batch.map((p) => anchor(c.board, point(p)));
        for (const p of batch) check(c.board[key(p)]?.owner === uid, "owner");
        action = { type: "remove", at: batch[0], batch, turn: 0 };
        break;
      }
      const at = anchor(c.board, point(cmd.at)),
        p = c.board[key(at)];
      check(p?.owner === uid, "owner");
      action =
        cmd.type === "rename"
          ? { type: "rename", at, name: cmd.name, axis: cmd.axis }
          : { type: "remove", at, turn: 0 };
      break;
    }
    default: {
      check(
        building(cmd.type) ||
          ["road", "bridge", "grade", "decor"].includes(cmd.type),
      );
      check(Number.isInteger(cmd.turn) && cmd.turn >= 0 && cmd.turn < 4);
      check(cmd.road === undefined || typeof cmd.road === "string");
      if (cmd.type === "decor")
        check(
          typeof cmd.decor === "string" && Object.hasOwn(decorCost, cmd.decor),
        );
      if (cmd.sculpt !== undefined)
        check(
          cmd.type === "grade" &&
            typeof cmd.sculpt === "string" &&
            Object.hasOwn(landCost, cmd.sculpt),
        );
      if (cmd.from) {
        check(!c.singleUndo && building(cmd.type));
        check(
          c.board[key(anchor(c.board, point(cmd.from)))]?.owner === uid,
          "owner",
        );
      }
      action = {
        bus: cmd.type === "decor" && cmd.decor === "stop" ? cmd.bus : undefined,
        decor: cmd.type === "decor" ? cmd.decor : undefined,
        sculpt: cmd.sculpt,
        from: cmd.from ? point(cmd.from) : undefined,
        type: cmd.type,
        at: point(cmd.at),
        end: cmd.end ? point(cmd.end) : undefined,
        turn: cmd.turn,
        lift: cmd.type === "road" ? cmd.lift : undefined,
        alignment: cmd.type === "road" ? cmd.alignment : undefined,
        widen: cmd.type === "road" && cmd.widen === true,
        road: cmd.road,
        zFirst: !!cmd.zFirst,
        round: cmd.round !== false,
      };
    }
  }
  if (r.strictLedger && action.type === "road" && action.end)
    check(
      Math.abs(action.at.x - action.end.x) +
        Math.abs(action.at.z - action.end.z) <=
        4096,
      "rejected",
    );
  const next = execute(c, action, uid);
  check(Number.isSafeInteger(next.cash) && next.cash >= 0, "funds");
  check(next !== c, "rejected");
  if (action.type !== "undo") {
    for (const [id, p] of Object.entries(next.board)) {
      if (!c.board[id]) next.board[id] = { ...p, owner: uid };
    }
    for (const [id, p] of Object.entries(c.board)) {
      if (!next.board[id]) check(p.owner === uid, "owner");
      if (p.owner !== uid && next.board[id] !== p) {
        const ports = next.board[id]?.ports;
        next.board[id] =
          p.ports && ports && ports !== p.ports ? { ...p, ports } : p;
      }
    }
  }
  if (r.protectLinks && c.board !== next.board) {
    const before = connected(c.board),
      after = connected(next.board);
    for (const id of before) {
      const p = c.board[id];
      if (building(p.kind) && (p.shared || p.owner !== uid))
        check(after.has(id), "lastLink");
    }
  }
  if (c.localRates) {
    if (next.rate !== c.rate)
      next.localRates = { ...c.localRates, [uid]: next.rate };
    next.rate = r.city.rate;
  }
  for (const [id, p] of Object.entries(c.board))
    if (p.incident) check(next.board[id]?.incident === p.incident, "incident");
  if (c.boulevard && action.type === "undo")
    for (const [id, p] of Object.entries(next.board))
      if (!c.board[id] && shop(p.kind) && p.owner === uid)
        check(allowed(c, uid, [p]), "owner");
  guardSpecialties(next);
  guardDeals(c, next);
  guard(r, uid, next, action);
  r.players[uid].cash = next.cash;
  // Ownership replaces pieces after planning. Drop caches keyed by the draft board.
  r.city = expires({ ...next, board: { ...next.board }, cash: 0 });
  r.rev++;
}
// Replay authenticated events with their recorded timestamps.
export function apply(
  r: Room,
  uid: string,
  a: Action,
  now: number,
  seq?: number,
) {
  check(a && typeof a.type === "string");
  if (a.type === "join") {
    if (!Object.hasOwn(r.players, uid)) {
      check(Object.keys(r.players).length < config.playerLimit, "full");
      const n = name(a.name);
      check(
        !Object.values(r.players).some(
          (p) => p.name.toLocaleLowerCase("tr") === n.toLocaleLowerCase("tr"),
        ),
        "taken",
      );
      r.players[uid] = {
        name: n,
        cash: r.city.legacy ? config.legacyCash : config.cash,
        seq: 0,
      };
    }
  } else check(Object.hasOwn(r.players, uid), "member");
  const me = r.players[uid];
  if (a.type !== "tick" && a.type !== "join")
    check(Number.isSafeInteger(seq) && seq === me.seq + 1, "stale");
  let changed = a.type === "join";
  const step =
    (r.city.steady ? config.daySeconds : config.oldDaySeconds) * 1000;
  if (now - r.clock >= step) {
    for (const [id, p] of Object.entries(r.players))
      p.cash = Math.max(
        0,
        p.cash +
          budget(
            r.city.board,
            r.city.rate,
            id,
            false,
            r.city.seed !== undefined,
            !!r.city.districts,
            !!r.city.legacyRadius,
            !!r.city.jobs,
            !!r.city.production,
            r.city.localRates,
            !!r.city.competition,
            r.city.pacts,
            r.city.specialties,
            r.city.gov,
            r.city.steady,
          ).net,
      );
    r.city = settle(
      { ...dailyGovernment(r.city, advance(r.city)), cash: 0 },
      Object.keys(r.players),
      false,
    );
    r.city = expires(r.city);
    if (r.city.story)
      for (const [id, p] of Object.entries(r.players))
        p.cash += r.city.story.paid[id] ?? 0;
    r.rev++;
    r.clock = now - r.clock >= 2 * step ? now : r.clock + step;
    changed = true;
  }
  if (a.type === "tick" || a.type === "join") return changed;

  if (a.type === "gov") govern(r, uid, a);
  else if (a.type === "specialty") specialize(r, uid, a);
  else if (a.type === "pact") negotiate(r, uid, a);
  else if (a.type === "attempt" || a.type === "repair")
    incidentCommand(r, uid, a, now);
  else if (a.type === "pricing") {
    const id = key(point(a.at)),
      p = r.city.board[id];
    check(r.city.competition && p && p.owner === uid && shop(p.kind), "owner");
    check(typeof a.price === "string" && Object.hasOwn(config.rates, a.price));
    r.city = {
      ...r.city,
      board: { ...r.city.board, [id]: { ...p, price: a.price } },
    };
    r.rev++;
  } else if (a.type === "grow") {
    const city = extendRear(r.city, uid, a.tier, a.price);
    check(city, "rejected");
    check(me.cash >= a.price, "funds");
    me.cash -= a.price;
    r.city = city;
    r.rev++;
  } else if (a.type === "settle") {
    const city = claim(r.city, uid, a.slot, a.name);
    check(city, "rejected");
    r.city = city;
    r.rev++;
  } else if (a.type === "civic") {
    if (r.city.boulevard)
      check(
        a.op !== "claim" && (a.op !== "offer" || a.mode === "access"),
        "owner",
      );
    council(r, uid, a);
  } else if (a.type === "chat") {
    check(
      typeof a.text === "string" && a.text.trim() && a.text.length <= 240,
      "invalid",
    );
    r.log.push({ uid, text: a.text.trim() });
  } else if (a.type === "pay") {
    check(funded(r.city), "fund");
    check(
      typeof a.to === "string" &&
        a.to !== uid &&
        Object.hasOwn(r.players, a.to) &&
        Number.isSafeInteger(a.amount) &&
        a.amount > 0 &&
        a.amount <= me.cash &&
        Number.isSafeInteger(r.players[a.to].cash + a.amount),
      "amount",
    );
    me.cash -= a.amount;
    r.players[a.to].cash += a.amount;
    r.log.push({ uid, text: "", to: a.to, amount: a.amount });
  } else if (a.type === "play") play(r, uid, a.cmd);
  else throw Error("invalid");
  me.seq++;
  r.log = r.log.slice(-50);
  return true;
}
