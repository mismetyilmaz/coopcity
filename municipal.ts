import type { Board, Piece } from "./city.ts";
import { config, home, service } from "./config.ts";
import { adjacent, key } from "./network.ts";
import { occupied } from "./plots.ts";
import { linked, range, walk } from "./reach.ts";

export type Grant = { homes: Piece[]; credit: number };
const cache = new WeakMap<Board, Map<Piece, Grant>>();
// Attribute each home once per service kind. A direct route takes
// precedence over remote access by contract. Stable ties use coordinates.
export function grants(board: Board, active: Set<string>) {
  const cached = cache.get(board);
  if (cached) return cached;
  const near = linked(board);
  const result = new Map<Piece, Grant>(),
    used = occupied(board);
  const best = new Map<
    string,
    { source: Piece; distance: number; house: Piece }
  >();
  const all = Object.values(board).filter((p) => active.has(key(p)));
  for (const source of all) {
    if (!service(source.kind) || !config.services[source.kind].fee) continue;
    result.set(source, { homes: [], credit: 0 });
    function reach(house: Piece | undefined, distance: number) {
      if (!house || !home(house.kind) || !active.has(key(house))) return;
      const id = source.kind + ":" + key(house),
        old = best.get(id);
      if (
        !old ||
        distance < old.distance ||
        (distance === old.distance && key(source) < key(old.source))
      )
        best.set(id, { source, distance, house });
    }
    for (const [id, n] of walk(
      board,
      [source],
      range(source.kind),
      active,
      near,
    )) {
      if (board[id].kind === "bridge") continue;
      for (const q of adjacent(board[id])) reach(used[key(q)], n);
    }
    if (source.contracts?.length)
      for (const p of all)
        if (p.owner && source.contracts.includes(p.owner)) reach(p, Infinity);
  }
  for (const { source, house } of best.values()) {
    const g = result.get(source)!;
    g.homes.push(house);
    if (
      source.owner &&
      house.owner &&
      source.owner !== house.owner &&
      service(source.kind)
    )
      g.credit = Math.ceil(
        config.services[source.kind].fee * config.neighborSupport,
      );
  }
  cache.set(board, result);
  return result;
}
