import type { Room } from "./room.ts";
import { ground, type City, type Point } from "./city.ts";
import { adjacent, connected, key } from "./network.ts";
import { shop } from "./config.ts";
import { occupied, squares } from "./plots.ts";
import { tile } from "./world.ts";

export const terms = {
  peace: 7,
  ally: 14,
  lease: 14,
  share: 14,
  cover: 10,
} as const;
export type Deal = keyof typeof terms;
export type Pact = {
  id: number;
  kind: Deal;
  from: string;
  to: string;
  at?: Point;
  store?: string;
  active: boolean;
  until: number;
};
export type PactAction =
  | { type: "pact"; op: "offer"; kind: Deal; to: string; at?: Point }
  | { type: "pact"; op: "accept" | "decline"; id: number };
const members = (p: Pact, id: string) => p.from === id || p.to === id;
export function protection(c: City, actor: string, target: string) {
  let peace = false,
    ally = false;
  for (const p of c.pacts ?? []) {
    if (!p.active || !members(p, target)) continue;
    if ((p.kind === "ally" || p.kind === "peace") && members(p, actor))
      peace = true;
    if (p.kind === "ally") ally = true;
  }
  return { peace, ally };
}
function requirePact(valid: unknown): asserts valid {
  if (!valid) throw Error("pact");
}
function verify(c: City, p: Pact, others: Pact[]) {
  const { from, to, at, kind } = p;
  requirePact(
    c.competition &&
      c.wards?.some((w) => w.owner === from) &&
      c.wards.some((w) => w.owner === to),
  );
  if (kind === "cover") {
    requirePact(
      from === to && !others.some((x) => x.kind === "cover" && x.from === from),
    );
    return;
  }
  requirePact(from !== to);
  if (kind === "peace" || kind === "ally") {
    requirePact(
      !others.some(
        (x) =>
          (x.kind === "peace" || x.kind === "ally") &&
          members(x, from) &&
          members(x, to),
      ),
    );
    if (kind === "ally")
      requirePact(
        !others.some(
          (x) =>
            x.active &&
            x.kind === "ally" &&
            (members(x, from) || members(x, to)),
        ),
      );
    return;
  }
  requirePact(at && Number.isSafeInteger(at.x) && Number.isSafeInteger(at.z));
  const id = key(at),
    piece = c.board[id],
    live = connected(c.board);
  requirePact(!others.some((x) => x.at && key(x.at) === id));
  if (kind === "lease") {
    requirePact(
      c.wards?.some((w) => w.owner === from && w.cells.includes(id)) &&
        !occupied(c.board)[id] &&
        !tile(at.x, at.z, ground(c))?.water &&
        adjacent(at).some(
          (q) => c.board[key(q)]?.kind === "road" && live.has(key(q)),
        ),
    );
  } else
    requirePact(
      piece &&
        piece.owner === from &&
        shop(piece.kind) &&
        piece.kind === p.store &&
        !piece.incident &&
        live.has(id),
    );
}
export function negotiate(r: Room, uid: string, a: PactAction) {
  const c = r.city,
    list = c.pacts ?? [];
  let next: Pact[],
    serial = c.pactSerial ?? 0;
  if (a.op === "offer") {
    requirePact(
      typeof a.kind === "string" &&
        Object.hasOwn(terms, a.kind) &&
        typeof a.to === "string" &&
        Object.hasOwn(r.players, a.to),
    );
    const active = a.kind === "cover",
      at =
        (a.kind === "lease" || a.kind === "share") && a.at
          ? { x: a.at.x, z: a.at.z }
          : undefined;
    const p: Pact = {
      kind: a.kind,
      id: ++serial,
      from: uid,
      to: a.to,
      active,
      until: c.day + (active ? terms.cover : 3),
      ...(at ? { at, store: c.board[key(at)]?.kind } : {}),
    };
    verify(c, p, list);
    if (active) {
      requirePact(r.players[uid].cash >= 60);
      r.players[uid].cash -= 60;
    } else
      requirePact(list.filter((x) => x.from === uid && !x.active).length < 6);
    next = [...list, p];
  } else {
    const p = list.find((x) => x.id === a.id);
    requirePact(p && members(p, uid));
    next = list.filter((x) => x !== p);
    if (a.op === "accept") {
      requirePact(!p.active && p.to === uid);
      verify(c, p, next);
      if (p.kind === "share") {
        requirePact(r.players[uid].cash >= 60);
        r.players[uid].cash -= 60;
        r.players[p.from].cash += 60;
      }
      next.push({ ...p, active: true, until: c.day + terms[p.kind] });
    } else
      requirePact(
        a.op === "decline" &&
          (!p.active ||
            (p.kind === "lease" &&
              p.to === uid &&
              p.at &&
              !c.board[key(p.at)])),
      );
  }
  r.city = { ...c, pacts: next, pactSerial: serial };
  r.rev++;
}
export function expires(c: City) {
  if (!c.pacts?.length) return c;
  return {
    ...c,
    pacts: c.pacts.filter(
      (p) =>
        p.until > c.day ||
        (p.active &&
          p.kind === "lease" &&
          p.at &&
          c.board[key(p.at)]?.owner === p.to),
    ),
  };
}
export function guardDeals(c: City, next: City) {
  for (const p of c.pacts ?? []) {
    if (!p.active || !p.at) continue;
    const id = key(p.at),
      q = next.board[id] ?? occupied(next.board)[id];
    if (p.kind === "share")
      requirePact(q && q.owner === p.from && q.kind === p.store);
    if (p.kind === "lease" && q)
      requirePact(q.owner === p.to && shop(q.kind) && squares(q).length === 1);
  }
}
