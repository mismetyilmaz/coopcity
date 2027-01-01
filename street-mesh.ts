import { position, distance, sampleEdge, smoothPoint } from "./alignment.ts";
import { roads, carFree } from "./config.ts";
import { links } from "./streets.ts";
import type { Board, Piece, Point } from "./city.ts";

// Streets are continuous surfaces. Each node owns the half-edges around it and
// shares position, tangent and width with its neighbour at the midpoint.
// The shader reads the finish from `kind` and lane wear from `lane`.
export const finish = { asphalt: 0, walk: 1, curb: 2, paint: 3, grass: 4 };
type V = readonly [x: number, z: number, y: number, across: number];
export type Emit = (
  a: V,
  b: V,
  c: V,
  kind: number,
  half: number,
  normal?: readonly [number, number, number],
) => void;
const top = 0.044,
  walkTop = 0.063,
  paintTop = 0.0462,
  bottom = -0.03;
type Arm = {
  q: Piece;
  ux: number;
  uz: number;
  length: number;
  half: number;
  walk: number;
  angle: number;
};
const halfWidth = (p: Piece) => roads[p.road ?? "street"].width / 2;
const sidewalk = (p: Piece, q: Piece) => {
  const room = 0.5 - halfWidth(p);
  return p.trace || q.trace ? Math.min(0.125, Math.max(0.045, room)) : Math.max(0.04, room);
};
/** Ordinary carriageways. Rotaries, decks, paths and cycleways keep their own models. */
export const surfaced = (p: Piece) =>
  p.kind === "road" && !p.circle && !p.deck && !p.tunnel && !carFree(p.road);

function armsOf(board: Board, p: Piece): Arm[] {
  const c = position(p);
  return links(board, p)
    .filter((q) => !carFree(q.road))
    .map((q) => {
      const b = sampleEdge(p, q, 0.5);
      const length = distance(c, b) || 0.5;
      const own = halfWidth(p),
        other = q.kind === "road" && !q.circle ? halfWidth(q) : own;
      return {
        q,
        ux: (b.x - c.x) / length,
        uz: (b.z - c.z) / length,
        length,
        half: (own + other) / 2,
        walk: (sidewalk(p, q) + (q.kind === "road" ? sidewalk(q, p) : sidewalk(p, q))) / 2,
        angle: Math.atan2(b.z - c.z, b.x - c.x),
      };
    })
    .sort((a, b) => a.angle - b.angle);
}
// Distance from a point to another carriageway of a shared junction.
function insideOther(board: Board, p: Piece, q: Piece, at: Point, pad: number) {
  for (const r of links(board, q)) {
    if (r === p || carFree(r.road)) continue;
    const a = position(q),
      b = position(r),
      dx = b.x - a.x,
      dz = b.z - a.z,
      n = dx * dx + dz * dz || 1;
    const t = Math.max(0, Math.min(1.2, ((at.x - a.x) * dx + (at.z - a.z) * dz) / n));
    if (Math.hypot(at.x - a.x - t * dx, at.z - a.z - t * dz) < halfWidth(r) + pad)
      return true;
  }
  return false;
}
export function streetMesh(board: Board, p: Piece, emit: Emit, rough: boolean, simple: boolean) {
  const arms = armsOf(board, p),
    c = position(p),
    spec = roads[p.road ?? "street"],
    own = halfWidth(p);
  const flat = [0, 1, 0] as const;
  function quad(a: V, b: V, d: V, e: V, kind: number, half = 9, normal: readonly [number, number, number] = flat) {
    emit(a, b, d, kind, half, normal);
    emit(a, d, e, kind, half, normal);
  }
  // Painted bar: centre, direction, length and width.
  function bar(x: number, z: number, dx: number, dz: number, len: number, w: number) {
    const u = (len / 2) * dx,
      v = (len / 2) * dz,
      a = (-dz * w) / 2,
      b = (dx * w) / 2;
    quad(
      [x - u - a, z - v - b, paintTop, 0],
      [x - u + a, z - v + b, paintTop, 0],
      [x + u + a, z + v + b, paintTop, 0],
      [x + u - a, z + v - b, paintTop, 0],
      finish.paint,
    );
  }
  // A walkway along `line`, whose outer side lies towards (nx, nz) at every vertex.
  type Edge = { x: number; z: number; nx: number; nz: number; walk: number; on?: boolean };
  function pavementAlong(line: Edge[]) {
    for (let i = 1; i < line.length; i++) {
      const a = line[i - 1],
        b = line[i];
      if (a.on === false || b.on === false) continue;
      const stone = 0.018;
      const at = (e: Edge, r: number, y: number): V => [e.x + e.nx * r, e.z + e.nz * r, y, r];
      // Rounded kerb: a short bevel catches the light between face and slab.
      const mid: [number, number, number] = [-(a.nx + b.nx) / 2, 0.25, -(a.nz + b.nz) / 2];
      quad(at(a, 0, top - 0.004), at(b, 0, top - 0.004), at(b, 0.004, walkTop - 0.003), at(a, 0.004, walkTop - 0.003), finish.curb, 9, mid);
      quad(at(a, 0.004, walkTop - 0.003), at(b, 0.004, walkTop - 0.003), at(b, stone, walkTop), at(a, stone, walkTop), finish.curb, 9, [mid[0] * 0.4, 1, mid[2] * 0.4]);
      quad(at(a, stone, walkTop), at(b, stone, walkTop), at(b, b.walk, walkTop - 0.002), at(a, a.walk, walkTop - 0.002), finish.walk, a.walk);
      quad(at(a, a.walk, walkTop - 0.002), at(b, b.walk, walkTop - 0.002), at(b, b.walk, bottom), at(a, a.walk, bottom), finish.curb, 9, [-mid[0], 0.2, -mid[2]]);
    }
  }

  if (arms.length === 2) {
    const [a, b] = arms;
    const straight = a.ux * b.ux + a.uz * b.uz < -0.9995;
    const turn = !straight && !p.trace && !a.q.trace && !b.q.trace;
    if (!turn || p.round !== false) {
      const A = { x: c.x + a.ux * a.length, z: c.z + a.uz * a.length },
        B = { x: c.x + b.ux * b.length, z: c.z + b.uz * b.length };
      const busy = [a, b].map((m) => links(board, m.q).filter((q) => !carFree(q.road)).length >= 3);
      const n = straight ? (busy[0] || busy[1] ? 8 : rough ? 4 : 1) : simple ? 6 : 12;
      const path = Array.from({ length: n + 1 }, (_, i) => {
        const t = i / n;
        let s: { x: number; z: number; dx: number; dz: number };
        if (turn) {
          // Quarter circle, identical to the one followed by vehicles.
          const g = (t * Math.PI) / 2,
            sin = Math.sin(g),
            cos = Math.cos(g);
          s = {
            x: c.x + 0.5 * (a.ux * (1 - sin) + b.ux * (1 - cos)),
            z: c.z + 0.5 * (a.uz * (1 - sin) + b.uz * (1 - cos)),
            dx: -a.ux * cos + b.ux * sin,
            dz: -a.uz * cos + b.uz * sin,
          };
        } else s = smoothPoint(A, c, B, t);
        const edge = Math.abs(2 * t - 1),
          end = t < 0.5 ? a : b;
        return {
          ...s,
          half: own + (end.half - own) * edge,
          walk: sidewalk(p, p.trace ? p : end.q) * (1 - edge) + end.walk * edge,
          near: t < 0.5 ? (busy[0] ? a.q : undefined) : busy[1] ? b.q : undefined,
        };
      });
      let along = 0;
      const total = path.reduce((s, q, i) => s + (i ? distance(path[i - 1], q) : 0), 0);
      const steps = [0];
      for (let i = 1; i <= n; i++) {
        const s = path[i - 1],
          e = path[i];
        along += distance(s, e);
        steps.push(along);
        const at = (q: typeof s, o: number): V => [q.x - q.dz * o, q.z + q.dx * o, top, o];
        const lap = i === n ? 0.006 : 0,
          far = { ...e, x: e.x + e.dx * lap, z: e.z + e.dz * lap };
        quad(at(s, -s.half), at(s, s.half), at(far, e.half), at(far, -e.half), finish.asphalt, own);
      }
      for (const side of [-1, 1])
        pavementAlong(
          path.map((q) => {
            const nx = -q.dz * side,
              nz = q.dx * side,
              x = q.x + nx * q.half,
              z = q.z + nz * q.half;
            return {
              x,
              z,
              nx,
              nz,
              walk: q.walk,
              on: !q.near || !insideOther(board, p, q.near, { x: x + nx * 0.02, z: z + nz * 0.02 }, 0.012),
            };
          }),
        );
      const point = (d: number) => {
        let i = 1;
        while (i < n && steps[i] < d) i++;
        const t = Math.max(0, Math.min(1, (d - steps[i - 1]) / (steps[i] - steps[i - 1] || 1)));
        const s = path[i - 1],
          e = path[i],
          dx = s.dx + (e.dx - s.dx) * t,
          dz = s.dz + (e.dz - s.dz) * t,
          m = Math.hypot(dx, dz) || 1;
        return { x: s.x + (e.x - s.x) * t, z: s.z + (e.z - s.z) * t, dx: dx / m, dz: dz / m, near: t < 0.5 ? s.near : e.near };
      };
      function stripe(from: number, to: number, offset: number, width: number) {
        const parts = straight ? 1 : Math.max(1, Math.ceil((to - from) / 0.09));
        for (let i = 0; i < parts; i++) {
          const len = (to - from) / parts,
            q = point(from + len * (i + 0.5)),
            x = q.x - q.dz * offset,
            z = q.z + q.dx * offset;
          if (q.near && insideOther(board, p, q.near, { x, z }, 0.05)) continue;
          bar(x, z, q.dx, q.dz, len + (parts > 1 ? 0.004 : 0), width);
        }
      }
      const dashes = Math.max(1, Math.round(total / 0.5)),
        period = total / dashes;
      const median = p.road === "median";
      for (let lane = 1; lane < spec.lanes; lane++) {
        const off = spec.width * (lane / spec.lanes - 0.5);
        const middle = !spec.one && lane * 2 === spec.lanes;
        if (middle && median) continue;
        if (middle && spec.lanes > 2)
          for (const s of [-0.011, 0.011]) stripe(0, total, off + s, 0.008);
        else
          for (let i = 0; i < dashes; i++)
            stripe(period * (i + 0.22), period * (i + 0.78), off, middle ? 0.011 : 0.009);
      }
      if (!simple)
        for (const s of [-1, 1]) stripe(0, total, s * (own - 0.03), 0.008);
      if (median) {
        for (let i = 1; i <= n; i++) {
          const s = path[i - 1],
            e = path[i];
          const at = (q: typeof s, o: number, y: number): V => [q.x - q.dz * o, q.z + q.dx * o, y, o];
          for (const k of [-1, 1]) {
            quad(at(s, 0.062 * k, top), at(e, 0.062 * k, top), at(e, 0.056 * k, 0.066), at(s, 0.056 * k, 0.066), finish.curb, 9, [-s.dz * k, 0.4, s.dx * k]);
            quad(at(s, 0.056 * k, 0.066), at(e, 0.056 * k, 0.066), at(e, 0.044 * k, 0.067), at(s, 0.044 * k, 0.067), finish.curb);
          }
          quad(at(s, -0.044, 0.066), at(s, 0.044, 0.066), at(e, 0.044, 0.066), at(e, -0.044, 0.066), finish.grass);
        }
      }
      if (spec.one) {
        const d = p.dir ?? 0,
          vx = [1, 0, -1, 0][d],
          vz = [0, 1, 0, -1][d],
          q = point(total / 2),
          s = q.dx * vx + q.dz * vz >= 0 ? 1 : -1;
        for (const o of spec.lanes === 1 ? [0] : [-own / 2, own / 2]) arrow(q.x - q.dz * o, q.z + q.dx * o, q.dx * s, q.dz * s);
      }
      // Stop bars in front of signalled, straight approaches.
      if (straight && !simple)
        for (const [i, m] of [a, b].entries()) {
          if (!busy[i] || m.q.trace || p.trace) continue;
          const dx = m.ux,
            dz = m.uz;
          if (spec.one) {
            const d = p.dir ?? 0;
            if (dx * [1, 0, -1, 0][d] + dz * [0, 1, 0, -1][d] < 0.5) continue;
          }
          const w = spec.one ? own * 2 - 0.1 : own - 0.07,
            o = spec.one ? 0 : own / 2 + 0.005;
          const x = c.x + dx * (m.length - 0.03) - dz * o,
            z = c.z + dz * (m.length - 0.03) + dx * o;
          bar(x, z, -dz, dx, w, 0.026);
        }
      return;
    }
  }
  function arrow(x: number, z: number, dx: number, dz: number) {
    bar(x - dx * 0.05, z - dz * 0.05, dx, dz, 0.13, 0.014);
    emit(
      [x + dx * 0.09, z + dz * 0.09, paintTop, 0],
      [x - dz * 0.034 + dx * 0.012, z + dx * 0.034 + dz * 0.012, paintTop, 0],
      [x + dz * 0.034 + dx * 0.012, z - dx * 0.034 + dz * 0.012, paintTop, 0],
      finish.paint,
      9,
      flat,
    );
  }

  // Dead ends and junctions share one star-shaped outline around the node.
  const outline: Point[] = [];
  const limits = arms.map((m) => [0, 0, m.length] as number[]);
  if (!arms.length) {
    const ring: Edge[] = [];
    for (let i = 0; i <= 20; i++) {
      const g = (i / 20) * Math.PI * 2,
        nx = Math.cos(g),
        nz = Math.sin(g);
      outline.push({ x: c.x + nx * own, z: c.z + nz * own });
      ring.push({ x: c.x + nx * own, z: c.z + nz * own, nx, nz, walk: 0.1 });
    }
    pavementAlong(ring);
  }
  for (let i = 0; i < arms.length; i++) {
    const a = arms[i],
      b = arms[(i + 1) % arms.length];
    // Sidewalk starts on the left of `a` (towards increasing angle), ends on the right of `b`.
    const na = { x: -a.uz, z: a.ux },
      nb = { x: b.uz, z: -b.ux };
    let gap = b.angle - a.angle;
    if (gap <= 1e-6) gap += Math.PI * 2;
    const left = (s: number) => ({ x: c.x + a.ux * s + na.x * a.half, z: c.z + a.uz * s + na.z * a.half });
    const right = (s: number) => ({ x: c.x + b.ux * s + nb.x * b.half, z: c.z + b.uz * s + nb.z * b.half });
    outline.push({ x: c.x + a.ux * a.length - na.x * a.half, z: c.z + a.uz * a.length - na.z * a.half });
    const line: Edge[] = [{ ...left(a.length), nx: na.x, nz: na.z, walk: a.walk }];
    if (gap > Math.PI + 0.06) {
      // Outside of a bend or the head of a cul-de-sac.
      const from = a.angle + Math.PI / 2,
        span = gap - Math.PI,
        k = Math.max(2, Math.ceil(span / 0.2));
      for (let j = 0; j <= k; j++) {
        const g = from + (span * j) / k,
          r = a.half + ((b.half - a.half) * j) / k;
        line.push({
          x: c.x + Math.cos(g) * r,
          z: c.z + Math.sin(g) * r,
          nx: Math.cos(g),
          nz: Math.sin(g),
          walk: a.walk + ((b.walk - a.walk) * j) / k,
        });
      }
    } else if (gap > Math.PI - 0.06) {
      const r = (a.half + b.half) / 2;
      line.push({ x: c.x + na.x * r, z: c.z + na.z * r, nx: na.x, nz: na.z, walk: (a.walk + b.walk) / 2 });
    } else {
      // Intersection of the two kerb lines, measured along each arm.
      const sin = Math.sin(gap),
        cos = Math.cos(gap);
      const sa = (b.half + a.half * cos) / sin,
        sb = (a.half + b.half * cos) / sin,
        half = Math.tan(gap / 2);
      if (sa > a.length - 0.02 || sb > b.length - 0.02) {
        // Merging streets: their kerbs only part beyond this node.
        const len = Math.min(a.length, b.length),
          g = a.angle + gap / 2,
          r = len / Math.cos(gap / 2);
        outline.push({ x: c.x + Math.cos(g) * r, z: c.z + Math.sin(g) * r });
        limits[i][1] = a.length;
        limits[(i + 1) % arms.length][0] = b.length;
        continue;
      }
      const wanted = p.trace || a.q.trace || b.q.trace ? 0.24 : 0.125;
      const d = Math.max(0.001, Math.min(wanted / half, a.length - sa - 0.005, b.length - sb - 0.005));
      const r = d * half;
      const ta = left(sa + d);
      const o = { x: ta.x + na.x * r, z: ta.z + na.z * r };
      limits[i][1] = sa + d;
      limits[(i + 1) % arms.length][0] = sb + d;
      const k = simple ? 3 : Math.max(4, Math.ceil((Math.PI - gap) / 0.2));
      const g0 = Math.atan2(-na.z, -na.x);
      for (let j = 0; j <= k; j++) {
        // Turn clockwise around the fillet centre from one kerb to the other.
        const g = g0 - ((Math.PI - gap) * j) / k,
          nx = -Math.cos(g),
          nz = -Math.sin(g);
        // The back edge stops where both property lines meet.
        const corner = Math.cos((Math.PI - gap) * (j / k - 0.5)),
          walk = a.walk + ((b.walk - a.walk) * j) / k;
        const reach = Math.min(1.9 * walk, (r * (1 - 0) + 0) > walk ? walk : (walk - r) / Math.max(0.3, Math.cos((Math.PI - gap) / 2)) * Math.max(0, corner) + Math.min(r, walk));
        line.push({ x: o.x - nx * r, z: o.z - nz * r, nx, nz, walk: reach });
      }
    }
    line.push({ ...right(b.length), nx: nb.x, nz: nb.z, walk: b.walk });
    // Curve vertices are needed by both the asphalt outline and the sidewalk.
    outline.push(...line.slice(0, -1).map(({ x, z }) => ({ x, z })));
    pavementAlong(line);
  }
  for (let i = 0; i < outline.length; i++) {
    const a = outline[i],
      b = outline[(i + 1) % outline.length];
    const mid = (q: Point): V => [(q.x + c.x) / 2, (q.z + c.z) / 2, top, 9];
    const end = (q: Point): V => [q.x, q.z, top, 9];
    if (rough) {
      emit([c.x, c.z, top, 9], mid(a), mid(b), finish.asphalt, 9, flat);
      quad(mid(a), end(a), end(b), mid(b), finish.asphalt, 9);
    } else emit([c.x, c.z, top, 9], end(a), end(b), finish.asphalt, 9, flat);
  }
  if (arms.length >= 3)
    arms.forEach((m, i) => {
      const start = Math.max(limits[i][0], limits[i][1]);
      if (start >= m.length - 0.01) return;
      // Zebra between the kerb returns and the stop line of the approach.
      const at = Math.min(m.length - 0.062, Math.max(start - 0.035, m.half * 0.9 + 0.06)),
        count = Math.max(4, Math.round((m.half * 2) / 0.088));
      for (let j = 0; j < count; j++) {
        const o = ((j + 0.5) / count - 0.5) * (m.half * 2 - 0.04);
        bar(c.x + m.ux * at - m.uz * o, c.z + m.uz * at + m.ux * o, m.ux, m.uz, 0.098, 0.042);
      }
    });
}
