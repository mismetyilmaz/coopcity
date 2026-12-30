import type { Board, Piece, Point } from "./city.ts";
import type { Decor } from "./config.ts";
import { adjacent, key } from "./network.ts";
import { fronts } from "./plots.ts";
export const tracks = ["rail", "tram"] as const;
export type Track = (typeof tracks)[number];
export const isTrack = (d?: Decor): d is Track => d === "rail" || d === "tram";
export const trackFor = (d?: Decor) =>
  d === "depot" ? "rail" : d === "tramStop" ? "tram" : undefined;
export function boarding(board: Board, p: Point, turn: number, track: Track) {
  const [dx, dz] = fronts[turn],
    q = board[key({ x: p.x + dx, z: p.z + dz })];
  return q?.decor === track ? q : undefined;
}
export function branches(board: Board, p: Piece) {
  return adjacent(p)
    .map((q) => board[key(q)])
    .filter((q) => q?.decor === p.decor);
}
function leg(board: Board, a: Piece, b: Piece) {
  const from = new Map<Piece, Piece>(),
    queue = [a];
  for (const p of queue) {
    if (p === b) {
      const result = [];
      for (let q = b; q !== a; q = from.get(q)!) result.push(q);
      return result.reverse();
    }
    for (const q of branches(board, p))
      if (q !== a && !from.has(q)) {
        queue.push(q);
        from.set(q, p);
      }
  }
  return [];
}
export type RailLine = {
  track: Track;
  path: Piece[];
  stops: Piece[];
  calls: Set<number>;
  index: number;
  progress: number;
  wait: number;
};
export function railNetwork(board: Board) {
  const routes: RailLine[] = [],
    unserved = new Set<Piece>(),
    seen = new Set<Piece>();
  const tiles = Object.values(board);
  for (const track of tracks) {
    const platforms = new Map<Piece, Piece>();
    for (const p of tiles)
      if (trackFor(p.decor) === track) {
        const target = boarding(board, p, p.turn, track);
        if (target) platforms.set(target, p);
        unserved.add(p);
      }
    for (const start of platforms.keys()) {
      if (seen.has(start)) continue;
      const queue = [start];
      seen.add(start);
      for (const p of queue)
        for (const q of branches(board, p))
          if (!seen.has(q)) {
            queue.push(q);
            seen.add(q);
          }
      const points = queue
        .filter((p) => platforms.has(p))
        .sort(
          (a, b) =>
            (platforms.get(a)!.stopOrder ?? 0) -
            (platforms.get(b)!.stopOrder ?? 0),
        );
      if (points.length < 2) continue;
      const stops = points.map((p) => platforms.get(p)!);
      for (const p of stops) unserved.delete(p);
      const path = [points[0]],
        calls = new Set([0]);
      for (let j = 1; j < points.length; j++) {
        for (const q of leg(board, points[j - 1], points[j])) path.push(q);
        calls.add(path.length - 1);
      }
      const end = path.length - 1;
      for (let i = end - 1; i > 0; i--) {
        if (calls.has(i)) calls.add(path.length);
        path.push(path[i]);
      }
      routes.push({
        track,
        path,
        calls,
        stops,
        index: 0,
        progress: 0,
        wait: 1.6,
      });
    }
  }
  return { routes, unserved };
}
export function stepRail(r: RailLine, seconds: number) {
  if (r.wait > 0) {
    r.wait = Math.max(0, r.wait - seconds);
    return;
  }
  r.progress += Math.min(0.2, seconds) * (r.track === "rail" ? 1.65 : 1.05);
  if (r.progress >= 1) {
    r.index = (r.index + 1) % r.path.length;
    r.progress -= 1;
    if (r.calls.has(r.index)) {
      r.wait = r.track === "rail" ? 2 : 1.4;
      r.progress = 0;
    }
  }
}
// The centre of the consist follows the track. Round bends without cutting across lots.
export function railPoint(r: RailLine, offset: number) {
  const n = r.path.length,
    t = r.index + r.progress + offset,
    i = Math.floor(t + 0.5),
    u = t - i + 0.5;
  const at = (j: number) => r.path[((j % n) + n) % n],
    p = at(i),
    a = at(i - 1),
    b = at(i + 1);
  function coord(k: "x" | "z") {
    if (a === b) return p[k] + Math.abs(u - 0.5) * (a[k] - p[k]);
    return p[k] + 0.5 * ((1 - u) ** 2 * (a[k] - p[k]) + u * u * (b[k] - p[k]));
  }
  return { x: coord("x"), z: coord("z") };
}
