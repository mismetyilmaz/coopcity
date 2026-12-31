import {
  key,
  inside,
  execute,
  plan,
  type City,
  type Point,
  type Build,
} from "./city.ts";
import { adjacent, connected } from "./network.ts";
import { occupied, squares } from "./plots.ts";
export const zones = ["Konut", "Ticaret", "Sanayi"] as const;
const uses = [
  ["house", "family", "stone"],
  ["market", "cafe", "book"],
  ["mill", "dairy", "sawmill"],
] as const;
export type Zone = Point & { use: number };
export function restoreZones(city: City, value: unknown) {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>();
  return value
    .filter((p): p is Zone => {
      if (
        !p ||
        !Number.isSafeInteger(p.x) ||
        !Number.isSafeInteger(p.z) ||
        !Number.isInteger(p.use) ||
        !uses[p.use] ||
        !inside(city, p) ||
        seen.has(key(p)) ||
        occupied(city.board)[key(p)]
      )
        return false;
      seen.add(key(p));
      return true;
    })
    .slice(0, 256)
    .map(({ x, z, use }) => ({ x, z, use }));
}
export function zoneArea(city: City, p: Point, use: number) {
  const areas = new Map((city.zones ?? []).map((z) => [key(z), z]));
  for (let dx = -1; dx <= 1; dx++)
    for (let dz = -1; dz <= 1; dz++) {
      const q = { x: p.x + dx, z: p.z + dz, use };
      if (use === -1) areas.delete(key(q));
      else areas.set(key(q), q);
    }
  return { ...city, zones: restoreZones(city, [...areas.values()]) };
}
// One privately requested lot per day. Never spend the municipal reserve.
export function develop(city: City) {
  if (!city.zones?.length || city.cash < 1000) return city;
  const active = connected(city.board);
  for (const p of city.zones) {
    if (
      !adjacent(p).some(
        (q) => city.board[key(q)]?.kind === "road" && active.has(key(q)),
      )
    )
      continue;
    const options = uses[p.use],
      start = Math.abs(p.x + p.z) % options.length;
    for (let i = 0; i < options.length; i++)
      for (const turn of [0, 1, 2, 3]) {
        const cmd: Build = {
          type: options[(i + start) % options.length],
          at: { x: p.x, z: p.z },
          turn,
        };
        const result = plan(city, cmd, "local");
        if (
          result.error ||
          city.cash - result.cost < 1000 ||
          !connected(result.board).has(key(p))
        )
          continue;
        const piece = result.board[key(p)];
        if (!piece) continue;
        if (
          !squares(piece).every((q) =>
            city.zones!.some((z) => z.use === p.use && key(q) === key(z)),
          )
        )
          continue;
        const next = execute(city, cmd, "local");
        if (next !== city)
          return { ...next, zones: restoreZones(next, city.zones) };
      }
  }
  return city;
}
