import type { City, Point, Piece } from "./city.ts";
import type { Room } from "./room.ts";
import { connected, key } from "./network.ts";
import { population } from "./families.ts";
export const paths = {
  green: { base: "park", cost: 360, icon: "🌿" },
  bazaar: { base: "bakery", cost: 420, icon: "🧺" },
  science: { base: "library", cost: 500, icon: "🔭" },
} as const;
export type Path = keyof typeof paths;
export type Specialties = Record<string, { path: Path; since: number }>;
export type SpecialtyAction = {
  type: "specialty";
  path: Path;
  op: "choose" | "upgrade";
  at?: Point;
};
export function status(c: City, id: string) {
  const live = connected(c.board),
    current = c.specialties?.[id],
    path = current?.path;
  const owned = Object.values(c.board).filter((p) => p.owner === id);
  const active = owned.filter((p) => live.has(key(p)) && !p.incident);
  const people = active.reduce((v, p) => v + population(p), 0);
  const landmark = owned.find((p) => p.signature);
  const options = path ? active.filter((p) => p.kind === paths[path].base) : [];
  return {
    path,
    people,
    landmark,
    options,
    enabled: !!landmark && active.includes(landmark),
    wait: current ? Math.max(0, current.since + 14 - c.day) : 0,
  };
}
export function specialize(r: Room, id: string, a: SpecialtyAction) {
  const c = r.city,
    me = r.players[id];
  if (
    !c.competition ||
    !c.wards?.some((w) => w.owner === id) ||
    typeof a.path !== "string" ||
    !Object.hasOwn(paths, a.path)
  )
    throw Error("specialty");
  const s = status(c, id);
  if (s.people < 8) throw Error("specialty");
  const board = { ...c.board };
  let target: Piece | undefined, fee: number;
  if (a.op === "choose") {
    if (s.path === a.path || s.wait || s.landmark?.incident)
      throw Error("specialty");
    target = s.landmark;
    fee = s.path ? 150 : 0;
    if (target) {
      const { signature, ...base } = target;
      board[key(target)] = base;
    }
  } else {
    if (
      a.op !== "upgrade" ||
      s.path !== a.path ||
      s.landmark ||
      !a.at ||
      !Number.isSafeInteger(a.at.x) ||
      !Number.isSafeInteger(a.at.z)
    )
      throw Error("specialty");
    target = board[key(a.at)];
    if (!s.options.includes(target)) throw Error("specialty");
    fee = paths[a.path].cost;
    board[key(target)] = { ...target, signature: a.path };
  }
  if (me.cash < fee) throw Error("funds");
  me.cash -= fee;
  r.city = {
    ...c,
    board,
    ...(a.op === "choose"
      ? {
          specialties: {
            ...c.specialties,
            [id]: { path: a.path, since: c.day },
          },
        }
      : {}),
    ...(target
      ? {
          last: undefined,
          history: c.history?.filter((h) => !h.ids?.includes(key(target!))),
        }
      : {}),
  };
  r.rev++;
}
export function guardSpecialties(c: City) {
  if (!c.specialties) return;
  const owners = new Set<string>();
  for (const p of Object.values(c.board))
    if (p.signature) {
      if (
        !p.owner ||
        owners.has(p.owner) ||
        c.specialties[p.owner]?.path !== p.signature ||
        paths[p.signature].base !== p.kind
      )
        throw Error("specialty");
      owners.add(p.owner);
    }
}
