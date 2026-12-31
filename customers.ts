import type { Piece } from "./city.ts";
import { retail } from "./config.ts";
import { capacity, population } from "./families.ts";
import type { Business } from "./trade.ts";

export const category = (kind: string) =>
  retail.categories.find((g) => g.includes(kind))?.[0] ?? kind;
export type Demand = Map<Piece, Map<string, Map<Piece, number>>>;
export function consider(
  demand: Demand,
  house: Piece,
  p: Piece,
  distance: number,
) {
  const kind = category(p.kind);
  if (!demand.has(house)) demand.set(house, new Map());
  const groups = demand.get(house)!;
  if (!groups.has(kind)) groups.set(kind, new Map());
  const shops = groups.get(kind)!;
  shops.set(p, Math.min(distance, shops.get(p) ?? Infinity));
}
// Allocate whole visits per household and category by largest remainder.
// Coordinate order resolves exact ties consistently on every device.
export function allocate(
  demand: Demand,
  records: Map<Piece, Business>,
  staff: Map<Piece, number>,
) {
  for (const [h, groups] of demand)
    for (const stores of groups.values()) {
      const count = population(h);
      let total = 0;
      const choices = Array.from(stores, ([p, d]) => {
        const ratio = (staff.get(p) ?? 0) / capacity(p);
        const score =
          (retail.prices[p.price ?? "normal"].appeal *
            (1 + ratio) *
            (1 + retail.levelBonus * (p.level - 1))) /
          (2 + d);
        total += score;
        return { p, score, n: 0, rest: 0 };
      });
      let left = count;
      for (const c of choices) {
        const share = (count * c.score) / total;
        c.n = Math.floor(share);
        left -= c.n;
        c.rest = share - c.n;
      }
      choices.sort((a, b) => b.rest - a.rest || a.p.x - b.p.x || a.p.z - b.p.z);
      for (const [i, { p, n }] of choices.entries()) {
        const visits = n + Number(i < left);
        const r = records.get(p)!;
        r.clients += visits;
        r.potential += count;
        if (h.owner !== p.owner) r.visitors += visits;
        for (const q of stores.keys()) if (q !== p) r.rivals.add(q);
      }
    }
}
