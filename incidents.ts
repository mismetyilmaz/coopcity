import type { City, Piece, Point } from "./city.ts";
import type { Room } from "./room.ts";
import { shop, home, building, price } from "./config.ts";
import { population } from "./families.ts";
import { adjacent, connected, key } from "./network.ts";
import { walk } from "./reach.ts";
import { squares, center } from "./plots.ts";
import { hash } from "./world.ts";

export const events = {
  blaze: { base: 300, stores: 3, people: 40 },
  party: { base: 150, stores: 2, people: 0 },
} as const;
export const waitDays = 7,
  duration = 2,
  noiseLoss = 20;
export type Scheme = keyof typeof events;
export type Incident = { kind: Scheme; until: number; repair: number };
export type Attempt = {
  day: number;
  actor: string;
  target: string;
  at: Point;
  kind: Scheme;
  success: boolean;
  fee: number;
  chance: number;
  caught: boolean;
};
export type IncidentAction =
  | {
      type: "attempt";
      kind: Scheme;
      at: Point;
      target: string;
      store: string;
      detection: number;
      chance: number;
      fee: number;
    }
  | { type: "repair"; at: Point; until: number };
export function affected(p: Piece, q: Piece) {
  return (
    home(p.kind) &&
    p.owner === q.owner &&
    Math.hypot(center(p).x - center(q).x, center(p).z - center(q).z) <= 5
  );
}
export function quote(c: City, actor: string, p: Piece, kind: Scheme) {
  if (
    !c.competition ||
    !p?.owner ||
    !shop(p.kind) ||
    actor === p.owner ||
    !Object.hasOwn(events, kind)
  )
    return;
  const live = connected(c.board),
    route = walk(c.board, [p], 40, live);
  const rule = events[kind];
  let people = 0,
    stores = 0,
    nearest = Infinity,
    load = 0,
    green = 0,
    houses = 0,
    police = false;
  for (const q of Object.values(c.board)) {
    if (!building(q.kind) || !live.has(key(q)) || q.incident?.kind === "blaze")
      continue;
    if (q.owner === actor) {
      people += population(q);
      if (shop(q.kind)) stores++;
    }
    if (affected(q, p)) houses++;
    const d = Math.min(
      ...squares(q).flatMap((s) =>
        adjacent(s).map((n) => route.get(key(n)) ?? Infinity),
      ),
    );
    if (d <= 5) load += 1 + population(q) / 4;
    if (q.kind === "fire" || q.kind === "rescue")
      nearest = Math.min(nearest, d);
    if (q.kind === "police" && d <= 15) police = true;
    if ((q.kind === "park" || q.kind === "garden") && d <= 8) green++;
  }
  const traffic = Math.min(100, Math.round(load * 5));
  const chance = Math.max(
    15,
    Math.min(
      85,
      kind === "party"
        ? 70 - Math.min(50, green * 15)
        : Math.round(30 + Math.min(40, nearest) + traffic * 0.15),
    ),
  );
  const fee = Math.round(rule.base * (1.5 - chance / 100));
  const wait = Math.max(0, (c.nextAttempt?.[actor] ?? 0) - c.day);
  const block = p.incident
    ? "busy"
    : !live.has(key(p))
      ? "closed"
      : wait
        ? "wait"
        : stores < rule.stores || people < rule.people
          ? "locked"
          : kind === "party" && !houses
            ? "empty"
            : undefined;
  const action: IncidentAction = {
    type: "attempt",
    kind,
    at: { x: p.x, z: p.z },
    store: p.kind,
    detection: police ? 65 : 20,
    target: p.owner,
    fee,
    chance,
  };
  return {
    action,
    block,
    people,
    stores,
    nearest,
    traffic,
    green,
    houses,
    wait,
    detection: police ? 65 : 20,
  };
}
export function incidentCommand(
  r: Room,
  uid: string,
  a: IncidentAction,
  time: number,
) {
  const c = r.city,
    me = r.players[uid],
    id = key(a.at),
    p = c.board[id];
  if (!p || !c.competition || !shop(p.kind)) throw Error("rejected");
  if (a.type === "repair") {
    const d = p.incident;
    if (!d || d.kind !== "blaze" || d.until !== a.until || p.owner !== uid)
      throw Error("owner");
    if (me.cash < d.repair) throw Error("funds");
    me.cash -= d.repair;
    const { incident, ...clean } = p;
    r.city = { ...c, board: { ...c.board, [id]: clean } };
  } else {
    const offer = quote(c, uid, p, a.kind);
    if (
      !offer ||
      offer.block ||
      a.detection !== offer.detection ||
      a.chance !== offer.action.chance ||
      a.fee !== offer.action.fee ||
      a.target !== p.owner ||
      a.store !== p.kind
    )
      throw Error("rejected");
    if (me.cash < a.fee) throw Error("funds");
    const seed = (c.seed ?? 0) ^ Math.imul(me.seq + 1, 13537);
    const success = hash(time, p.x * 53 + p.z, seed) * 100 < a.chance;
    const caught = hash(time, p.z, seed ^ 7451) * 100 < offer.detection;
    const event: Attempt = {
      day: c.day,
      at: { x: p.x, z: p.z },
      target: a.target,
      actor: uid,
      kind: a.kind,
      success,
      caught,
      fee: a.fee,
      chance: a.chance,
    };
    const incident: Incident = {
      kind: a.kind,
      until: c.day + duration,
      repair: a.kind === "blaze" ? Math.ceil(price(p.kind, false) * 0.4) : 0,
    };
    me.cash -= a.fee;
    r.city = {
      ...c,
      board: success ? { ...c.board, [id]: { ...p, incident } } : c.board,
      nextAttempt: { ...c.nextAttempt, [uid]: c.day + waitDays },
      attempts: [...(c.attempts ?? []), event].slice(-50),
    };
  }
  r.rev++;
}
