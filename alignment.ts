import type { Board, Piece, Point } from "./city.ts";
import { key, adjacent, fixed, joined } from "./network.ts";
import { config, roads, building } from "./config.ts";
import { occupied } from "./plots.ts";
export type Alignment = "free" | "arc" | "circle";
export const position = (p: Piece) => p.trace ?? p;
export const distance = (a: Point, b: Point) =>
  Math.hypot(b.x - a.x, b.z - a.z);
const same = (a: Point, b: Point) => a.x === b.x && a.z === b.z;
export function ring(c: Point) {
  return Array.from({ length: 8 }, (_, i) => {
    const x = Math.cos((-i * Math.PI) / 4),
      z = Math.sin((-i * Math.PI) / 4);
    return {
      x: c.x + Math.round(x),
      z: c.z + Math.round(z),
      trace: { x: c.x + x, z: c.z + z },
    };
  });
}
// Road nodes have an integer parcel address and a continuous centreline position.
// Sample the quadratic densely, then keep the longest jump within one parcel.
export function trace(a: Point, b: Point, curve: boolean) {
  const dx = b.x - a.x,
    dz = b.z - a.z,
    n = Math.max(Math.abs(dx), Math.abs(dz));
  if (!n || n > 128) return [];
  const path = [{ x: a.x, z: a.z, trace: { x: a.x, z: a.z } }];
  const sample = (t: number) => {
    const bend = curve ? 0.88 * t * (1 - t) : 0;
    const x = a.x + dx * t - dz * bend,
      z = a.z + dz * t + dx * bend;
    return { x: Math.round(x), z: Math.round(z), trace: { x, z } };
  };
  if (!curve) {
    for (let i = 1; i <= n; i++) path.push(sample(i / n));
    return path;
  }
  let prev = path[0];
  for (let i = 1; i <= n * 16; i++) {
    const p = sample(i / (n * 16)),
      last = path.at(-1)!;
    if (
      Math.max(Math.abs(p.x - last.x), Math.abs(p.z - last.z)) > 1 ||
      distance(p.trace, last.trace) > 1.22
    ) {
      if (!same(last, prev)) path.push(prev);
    }
    prev = p;
  }
  if (same(path.at(-1)!, b)) path.pop();
  path.push(sample(1));
  return path;
}
function attach(board: Board, a: Point, b: Point) {
  const p = board[key(a)];
  if (p?.ports && !p.ports.includes(key(b)))
    board[key(a)] = { ...p, ports: [...p.ports, key(b)] };
}
export function rotary(board: Board, c: Point, owner?: string) {
  const nodes = ring(c);
  let cost = config.rotary;
  for (const p of [c, ...nodes]) {
    const old = board[key(p)];
    if (!old) continue;
    if (old.owner && old.owner !== owner) return "roadOwner";
    if (
      old.kind !== "road" ||
      old.span ||
      old.trace ||
      old.road !== "street" ||
      old.names ||
      (p !== c && p.x !== c.x && p.z !== c.z)
    )
      return "circleSpace";
    cost -= roads.street.cost;
  }
  board[key(c)] = {
    owner: board[key(c)]?.owner,
    x: c.x,
    z: c.z,
    kind: "decor",
    decor: "fountain",
    paid: config.rotary - 8 * roads.street.cost,
    level: 1,
    progress: 0,
    turn: 0,
    circle: c,
  };
  nodes.forEach((p, i) => {
    const ports = [key(nodes[(i + 1) % 8]), key(nodes[(i + 7) % 8])];
    const out = { x: 2 * p.x - c.x, z: 2 * p.z - c.z };
    if (
      i % 2 === 0 &&
      board[key(out)]?.kind === "road" &&
      !board[key(out)].circle
    ) {
      ports.push(key(out));
      attach(board, out, p);
    }
    board[key(p)] = {
      ...p,
      owner: board[key(p)]?.owner,
      kind: "road",
      road: "street",
      turn: 0,
      ports,
      level: 1,
      progress: 0,
      circle: c,
      dir: i % 2 ? 0 : i % 4 === 0 ? 0 : 1,
    };
  });
  return cost;
}
export function validAlignment(board: Board) {
  const lots = occupied(board);
  for (const p of Object.values(board)) {
    if (p.circle !== undefined) {
      const c = p.circle;
      if (
        !c ||
        !Number.isSafeInteger(c.x) ||
        !Number.isSafeInteger(c.z) ||
        Math.max(Math.abs(c.x - p.x), Math.abs(c.z - p.z)) > 1
      )
        return false;
      const island = board[key(c)];
      if (
        island?.decor !== "fountain" ||
        !island.circle ||
        !same(island.circle, c)
      )
        return false;
      if (same(p, c)) {
        if (p.kind !== "decor" || p.trace) return false;
        const nodes = ring(c);
        if (
          nodes.some((q, i) => {
            const r = board[key(q)];
            return (
              !r?.circle ||
              !same(r.circle, c) ||
              !r.trace ||
              distance(r.trace, q.trace) > 0.0001 ||
              !r.ports?.includes(key(nodes[(i + 1) % 8])) ||
              !r.ports.includes(key(nodes[(i + 7) % 8])) ||
              r.ports.some(
                (id) =>
                  !nodes.some((n) => key(n) === id) &&
                  (i % 2 === 1 ||
                    id !== key({ x: q.x * 2 - c.x, z: q.z * 2 - c.z })),
              )
            );
          })
        )
          return false;
      } else if (!p.trace) return false;
    }
    if (p.trace === undefined) continue;
    if (
      !p.trace ||
      p.kind !== "road" ||
      !p.road ||
      !Object.hasOwn(roads, p.road) ||
      (p.circle && p.road !== "street") ||
      p.span ||
      fixed(p) ||
      !p.ports ||
      ![p.trace.x, p.trace.z].every(Number.isFinite) ||
      Math.max(Math.abs(p.trace.x - p.x), Math.abs(p.trace.z - p.z)) > 0.501
    )
      return false;
    for (const id of p.ports) {
      const q = board[id];
      if (!q || q.kind !== "road" || !joined(p, q)) continue;
      const dx = q.x - p.x,
        dz = q.z - p.z;
      if (Math.max(Math.abs(dx), Math.abs(dz)) !== 1) return false;
      if (dx && dz) {
        const a = board[p.x + "," + q.z],
          b = board[q.x + "," + p.z];
        if (a && b && a.ports?.includes(key(b)) && b.ports?.includes(key(a)))
          return false;
      }
    }
    if (!p.circle)
      for (const a of adjacent(p)) {
        const lot = lots[key(a)];
        if (lot && building(lot.kind) && distance(a, p.trace) < 0.8)
          return false;
      }
  }
  return true;
}

// Vehicles and the pavement sample the same circular arcs.
export function sampleEdge(p: Piece, q: Piece, t: number) {
  const a = position(p),
    b = position(q),
    hub = p.hubRing && q.hubRing,
    c = hub ? {x:10,z:0} : p.circle;
  if (c && (hub || (q.circle && same(c, q.circle)))) {
    const start = Math.atan2(a.z - c.z, a.x - c.x);
    const sign = Math.sign(
      (a.x - c.x) * (b.z - c.z) - (a.z - c.z) * (b.x - c.x),
    );
    const theta = start + (sign * t * Math.PI) / (hub?8:4), radius=hub?3:1;
    return {
      x: c.x + radius*Math.cos(theta),
      z: c.z + radius*Math.sin(theta),
      dx: -sign * Math.sin(theta),
      dz: sign * Math.cos(theta),
    };
  }
  const dx = b.x - a.x,
    dz = b.z - a.z,
    len = Math.hypot(dx, dz) || 1;
  return { x: a.x + dx * t, z: a.z + dz * t, dx: dx / len, dz: dz / len };
}

export function roadside(board: Board) {
  const clear: string[] = [];
  for (const p of Object.values(board))
    if (p.trace) {
      for (const n of adjacent(p))
        if (distance(p.trace, n) < 1.16) clear.push(key(n));
      for (const dx of [-1, 1])
        for (const dz of [-1, 1]) {
          const n = { x: p.x + dx, z: p.z + dz };
          if (distance(p.trace, n) < 1.02) clear.push(key(n));
        }
    }
  return clear;
}
export function smoothPoint(a: Point, b: Point, c: Point, t: number) {
  const u = 1 - t;
  const dx = u * (b.x - a.x) + t * (c.x - b.x),
    dz = u * (b.z - a.z) + t * (c.z - b.z);
  const len = Math.hypot(dx, dz) || 1;
  return {
    x: u * u * a.x + 2 * t * u * b.x + t * t * c.x,
    z: u * u * a.z + 2 * t * u * b.z + t * t * c.z,
    dx: dx / len,
    dz: dz / len,
  };
}
/** True where a kerb tree or lamp of one street would stand on another. */
export function onAsphalt(board: Board, at: Point) {
  const cx = Math.round(at.x),
    cz = Math.round(at.z);
  for (let x = cx - 1; x <= cx + 1; x++)
    for (let z = cz - 1; z <= cz + 1; z++) {
      const p = board[x + "," + z];
      if (p?.kind !== "road") continue;
      const a = position(p),
        half = roads[p.road ?? "street"].width / 2 - 0.02;
      if (distance(a, at) < half) return true;
      for (const id of p.ports ?? []) {
        const q = board[id];
        if (q?.kind !== "road") continue;
        const b = position(q),
          dx = b.x - a.x,
          dz = b.z - a.z,
          t = Math.max(
            0,
            Math.min(
              1,
              ((at.x - a.x) * dx + (at.z - a.z) * dz) /
                (dx * dx + dz * dz || 1),
            ),
          );
        if (distance({ x: a.x + dx * t, z: a.z + dz * t }, at) < half)
          return true;
      }
    }
  return false;
}
