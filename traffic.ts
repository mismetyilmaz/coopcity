import type { Board, Piece } from "./city.ts";
import { carFree } from "./config.ts";
import { links, exits } from "./streets.ts";
export function intersections(board: Board, paths: Piece[]) {
  const result = new Map<Piece, Piece[]>();
  for (const p of paths) {
    if (p.kind !== "road" || p.circle || p.trace || p.deck || carFree(p.road))
      continue;
    const arms = links(board, p).filter((q) => !carFree(q.road));
    if (
      arms.length < 3 ||
      arms.some(
        (q) =>
          q.deck ||
          q.trace ||
          q.circle ||
          Math.abs(q.x - p.x) + Math.abs(q.z - p.z) !== 1,
      )
    )
      continue;
    const incoming = arms.filter((q) => exits(board, q).includes(p));
    if (incoming.some((q) => q.x === p.x) && incoming.some((q) => q.z === p.z))
      result.set(p, incoming);
  }
  return result;
}
export function light(from: Piece, to: Piece, time: number) {
  const t = (time + (from.x === to.x ? 5000 : 0)) % 10000;
  return t < 3800 ? 2 : t < 4600 ? 1 : 0;
}
export function advance(
  from: Piece,
  to: Piece,
  t: number,
  delta: number,
  time: number,
  signals: Map<Piece, Piece[]>,
) {
  return t <= 0.36 && signals.has(to) && light(from, to, time) !== 2
    ? Math.min(0.36, t + delta)
    : t + delta;
}
