import type { Board, Piece, Point } from "./city.ts";
import { position, distance } from "./alignment.ts";
import { adjacent, key, neighbors, joined } from "./network.ts";
import { squares, center, occupied } from "./plots.ts";
import { building, roads } from "./config.ts";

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
  if (!Number.isFinite(best)) return { angle, scale: 1, clearance: 0,offset:0 };
  const c = Math.abs(Math.cos(angle)),
    s = Math.abs(Math.sin(angle));
  const w = p.plot?.w ?? 1,
    d = p.plot?.d ?? 1;
  // Move the centre back when the carriageway clips a corner of the lot.
  // Keep both rotated extents within the original plot.
  const ex=width*c+depth*s,ez=width*s+depth*c;
  const scale=Math.max(.4,Math.min(1,w/ex,d/ez,(w+2*s*clearance)/(ex+s*depth),(d+2*c*clearance)/(ez+c*depth)));
  const slack=Math.max(0,Math.min((w-ex*scale)/(2*s+.0001),(d-ez*scale)/(2*c+.0001)));
  const offset=Math.max(-slack,Math.min(slack,clearance-depth*scale*.5-.045));
  return {angle,scale,clearance:clearance-offset,offset};
}

// Freehand streets. A command stores hundredths of a unit in a flat list, so a
// long stroke still fits in one online event.
export const pathLimit = 200;
export const validPath = (path: unknown): path is number[] =>
  Array.isArray(path) &&
  path.length >= 4 &&
  path.length <= pathLimit &&
  path.length % 2 === 0 &&
  path.every((v) => Number.isInteger(v) && Math.abs(v) < 1e8);
export const decodePath = (path: number[]): Point[] =>
  Array.from({ length: path.length / 2 }, (_, i) => ({
    x: path[2 * i] / 100,
    z: path[2 * i + 1] / 100,
  }));
function resample(points: Point[], step: number) {
  const out = [{ ...points[0] }];
  let left = step;
  for (let i = 1; i < points.length; i++) {
    let a = points[i - 1];
    const b = points[i];
    let d = distance(a, b);
    while (d >= left) {
      const t = left / d;
      a = { x: a.x + (b.x - a.x) * t, z: a.z + (b.z - a.z) * t };
      out.push(a);
      d -= left;
      left = step;
    }
    left -= d;
  }
  const end = points.at(-1)!;
  if (out.length > 1 && distance(out.at(-1)!, end) < step * 0.5) out.pop();
  out.push({ ...end });
  return out;
}
/** Remove hand jitter, then keep only the points that shape the curve. */
export function encodePath(raw: Point[]): number[] | undefined {
  if (raw.length < 2) return;
  let points = resample(raw, 0.2);
  for (let n = 0; n < 5; n++)
    points = points.map((p, i) => {
      const a = points[i - 1],
        b = points[i + 1];
      return a && b
        ? { x: (a.x + 2 * p.x + b.x) / 4, z: (a.z + 2 * p.z + b.z) / 4 }
        : p;
    });
  const pick = (from: number, to: number, slack: number): Point[] => {
    const a = points[from],
      b = points[to],
      len = distance(a, b);
    let worst = 0,
      at = 0;
    for (let i = from + 1; i < to; i++) {
      const p = points[i];
      const off = len
        ? Math.abs((p.x - a.x) * (b.z - a.z) - (p.z - a.z) * (b.x - a.x)) / len
        : distance(p, a);
      if (off > worst) [worst, at] = [off, i];
    }
    return worst > slack
      ? [...pick(from, at, slack), ...pick(at, to, slack)]
      : [a];
  };
  for (let slack = 0.02; slack < 3; slack *= 1.5) {
    const kept = [...pick(0, points.length - 1, slack), points.at(-1)!];
    if (kept.length * 2 <= pathLimit)
      return kept.flatMap((p) => [Math.round(p.x * 100), Math.round(p.z * 100)]);
  }
}
/**
 * Lay a hand-drawn line on the board. Houses come first: where the line touches
 * a lot it slides to the kerb in front of it, and it leans towards houses that
 * are still waiting for a street. Crossed streets become junctions.
 */
export function layPath(board: Board, path: number[], road: keyof typeof roads) {
  const raw = decodePath(path);
  let total = 0;
  for (let i = 1; i < raw.length; i++) total += distance(raw[i - 1], raw[i]);
  if (total > 128) return [];
  const lots = occupied(board);
  let line = resample(raw, 0.12);
  const ends = [line[0], line.at(-1)!].map(
    (p) => board[key(parcel(p))]?.kind === "road",
  );
  const gap = Math.min(0.5, Math.max(0.36, roads[road].width / 2 + 0.1));
  const waiting = new Map<Piece, boolean>();
  const lonely = (p: Piece) => {
    if (!waiting.has(p))
      waiting.set(
        p,
        building(p.kind) &&
          !squares(p).some((c) =>
            adjacent(c).some((q) => board[key(q)]?.kind === "road"),
          ),
      );
    return waiting.get(p)!;
  };
  function settle(p: Point, lean: boolean) {
    const at = parcel(p);
    let { x, z } = p;
    for (let i = at.x - 1; i <= at.x + 1; i++)
      for (let j = at.z - 1; j <= at.z + 1; j++) {
        const lot = lots[i + "," + j];
        if (!lot || lot.kind === "road") continue;
        const nx = Math.max(i - 0.5, Math.min(i + 0.5, x)),
          nz = Math.max(j - 0.5, Math.min(j + 0.5, z)),
          d = Math.hypot(x - nx, z - nz);
        if (d > 0.0001) {
          const reach = lean && lonely(lot) ? 0.5 : 0;
          if (d >= gap + reach) continue;
          // Only a street square with the lot may be drawn in, never a corner.
          if (d > gap && nx !== x && nz !== z) continue;
          const k = d < gap ? gap - d : (gap - d) * 0.5;
          x += ((x - nx) / d) * k;
          z += ((z - nz) / d) * k;
          continue;
        }
        // Inside the lot: leave through the nearest side that is open.
        let best = Infinity,
          out: Point | undefined;
        for (const [dx, dz] of [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
        ]) {
          const next = lots[i + dx + "," + (j + dz)];
          if (next && next.kind !== "road") continue;
          const depth = 0.5 - ((x - i) * dx + (z - j) * dz);
          if (depth < best) {
            best = depth;
            out = { x: x + dx * (depth + gap), z: z + dz * (depth + gap) };
          }
        }
        if (out) ({ x, z } = out);
      }
    return { x, z };
  }
  for (let n = 0; n < 14; n++) {
    line = line.map((p, i) =>
      (i === 0 && ends[0]) || (i === line.length - 1 && ends[1])
        ? p
        : settle(p, n < 8),
    );
    if (n < 13)
      line = line.map((p, i) => {
        const a = line[i - 1],
          b = line[i + 1];
        return a && b
          ? { x: (a.x + 2 * p.x + b.x) / 4, z: (a.z + 2 * p.z + b.z) / 4 }
          : p;
      });
  }
  line = resample(line, 0.06);
  type Node = Point & { trace: Point };
  const node = (p: Point): Node => ({ ...parcel(p), trace: { x: p.x, z: p.z } });
  const nodes = [node(line[0])];
  let prior = nodes[0];
  const jump = (a: Point, b: Point) =>
    Math.max(Math.abs(a.x - b.x), Math.abs(a.z - b.z));
  for (const p of line.slice(1)) {
    const next = node(p),
      last = nodes.at(-1)!;
    if (
      (jump(next, last) > 1 || distance(p, last.trace) > 1.12) &&
      key(prior) !== key(last)
    )
      nodes.push(prior);
    prior = next;
  }
  if (key(nodes.at(-1)!) === key(prior)) {
    if (nodes.length > 1) nodes[nodes.length - 1] = prior;
  } else nodes.push(prior);
  // Loose ends reach for a street that is less than one lot away.
  for (const tail of [false, true]) {
    const end = tail ? nodes.at(-1)! : nodes[0];
    if (board[key(end)]?.kind === "road") continue;
    let best = 1.15,
      found: Piece | undefined;
    for (let dx = -1; dx <= 1; dx++)
      for (let dz = -1; dz <= 1; dz++) {
        const q = board[end.x + dx + "," + (end.z + dz)];
        if (q?.kind !== "road" || q.circle || q.span) continue;
        if (nodes.some((n) => key(n) === key(q))) continue;
        const d = distance(position(q), end.trace);
        if (d < best) [best, found] = [d, q];
      }
    if (!found) continue;
    const link = { x: found.x, z: found.z, trace: { ...position(found) } };
    if (tail) nodes.push(link);
    else nodes.unshift(link);
  }
  const edges = new Set<string>();
  const met = (a: string, b: string) =>
    edges.has(a + ">" + b) ||
    (board[a]?.kind === "road" &&
      board[b]?.kind === "road" &&
      !!board[a].ports?.includes(b) &&
      !!board[b].ports?.includes(a));
  const out: Node[] = [];
  const add = (p: Node) => {
    const last = out.at(-1);
    if (last) {
      if (key(last) === key(p)) return;
      edges.add(key(last) + ">" + key(p)).add(key(p) + ">" + key(last));
    }
    out.push(p);
  };
  const placed = (x: number, z: number): Node | undefined => {
    const own = out.find((n) => n.x === x && n.z === z),
      q = board[x + "," + z];
    return own ?? (q?.kind === "road" ? { x, z, trace: { ...position(q) } } : undefined);
  };
  for (const p of nodes) {
    const last = out.at(-1);
    if (last) {
      if (jump(last, p) > 1) return [];
      // Two diagonals would cross without a node: turn through one of them.
      if (last.x !== p.x && last.z !== p.z) {
        const a = last.x + "," + p.z,
          b = p.x + "," + last.z;
        if (met(a, b)) {
          const via = placed(last.x, p.z) ?? placed(p.x, last.z);
          if (via) add({ ...via });
        }
      }
    }
    add(p);
  }
  return out;
}
