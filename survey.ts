import type { Board, Piece, Point } from "./city.ts";
import { position, distance } from "./alignment.ts";
import { adjacent, key, neighbors, joined } from "./network.ts";
import { squares, center } from "./plots.ts";
import { roads } from "./config.ts";

export type Stroke = { start: Point; finish: Point; bend: number };
export const parcel = (p: Point) => ({
  x: Math.round(p.x),
  z: Math.round(p.z),
});
export function snapRoad(board: Board, p: Point) {
  const at = parcel(p);
  let best = 0.52,
    result = p;
  for (const a of [at, ...adjacent(at)]) {
    const q = board[key(a)];
    if (q?.kind !== "road" || q.circle || q.deck) continue;
    const pt = position(q),
      dist = distance(p, pt);
    if (dist < best || key(at) === key(a)) {
      best = dist;
      result = { x: pt.x, z: pt.z };
    }
  }
  return result;
}
// Endpoints and signed curve sagitta live in world coordinates. Integer keys
// only index ownership, connectivity, terrain costs and the portable board.
export function sampleStroke(stroke: Stroke, t: number) {
  const { start: a, finish: b, bend } = stroke;
  const dx = b.x - a.x,
    dz = b.z - a.z,
    k = 4 * bend * t * (1 - t);
  return { x: a.x + dx * t - dz * k, z: a.z + dz * t + dx * k };
}
export function survey(stroke: Stroke, at: Point, end: Point) {
  const { start: a, finish: b, bend } = stroke;
  if (
    !a ||
    !b ||
    ![a.x, a.z, b.x, b.z, bend].every(Number.isFinite) ||
    Math.abs(bend) > 0.65 ||
    key(parcel(a)) !== key(at) ||
    key(parcel(b)) !== key(end) ||
    distance(a, b) > 128
  )
    return [];
  const nodes = [{ ...parcel(a), trace: { x: a.x, z: a.z } }];
  if (key(at) === key(end)) return nodes;
  const steps = Math.max(4, Math.ceil(distance(a, b) * 24));
  let prior = nodes[0];
  for (let i = 1; i <= steps; i++) {
    const trace = sampleStroke(stroke, i / steps),
      node = { ...parcel(trace), trace };
    const last = nodes.at(-1)!;
    const jump = Math.max(Math.abs(node.x - last.x), Math.abs(node.z - last.z));
    if (
      (jump > 1 || distance(trace, last.trace) > 1.18) &&
      key(prior) !== key(last) &&
      key(prior) !== key(end)
    )
      nodes.push(prior);
    prior = node;
  }
  const tail = { ...parcel(b), trace: { x: b.x, z: b.z } };
  if (key(nodes.at(-1)!) === key(tail)) nodes.pop();
  nodes.push(tail);
  return nodes;
}

// Orient each building's local +Z toward its closest frontage. Keep the
// rotated base inside the reserved footprint, including multi-lot plots.
export function streetPose(
  board: Board,
  p: Piece,
  turn: number,
  width: number,
  depth: number,
) {
  const origin = center(p);
  let angle = (turn * Math.PI) / 2,
    best = Infinity,
    clearance = Infinity;
  const faceX = Math.round(Math.sin(angle)),
    faceZ = Math.round(Math.cos(angle));
  for (const cell of squares(p)) {
    for (const a of adjacent(cell)) {
      const q = board[key(a)];
      if (q?.kind !== "road" || !q.trace) continue;
      const u = position(q);
      for (const n of neighbors(board, q)) {
        const next = board[key(n)];
        if (!next || next.kind !== "road" || !joined(q, next)) continue;
        const v = position(next),
          len = distance(u, v);
        if (len < 0.001) continue;
        const ux = (v.x - u.x) / len,
          uz = (v.z - u.z) / len;
        const along = (origin.x - u.x) * ux + (origin.z - u.z) * uz;
        if (along < -0.45 || along > len + 0.45) continue;
        const s = Math.max(0, Math.min(len, along));
        const d = distance(origin, { x: u.x + s * ux, z: u.z + s * uz });
        const weight =
          d + (faceX === a.x - cell.x && faceZ === a.z - cell.z ? 0 : 0.12);
        if (weight >= best) continue;
        const sign =
          (u.x - origin.x) * -uz + (u.z - origin.z) * ux > 0 ? 1 : -1;
        angle = Math.atan2(-uz * sign, ux * sign);
        best = weight;
        clearance =
          Math.abs((origin.x - u.x) * uz - (origin.z - u.z) * ux) -
          roads[q.road ?? "street"].width / 2 -
          0.053;
      }
    }
  }
  if (!Number.isFinite(best)) return { angle, scale: 1, clearance: 0 };
  const c = Math.abs(Math.cos(angle)),
    s = Math.abs(Math.sin(angle));
  const w = p.plot?.w ?? 1,
    d = p.plot?.d ?? 1;
  const scale = Math.max(
    0.4,
    Math.min(
      1,
      w / (width * c + depth * s),
      d / (width * s + depth * c),
      (clearance * 2) / depth,
    ),
  );
  return { angle, scale, clearance };
}
