import type { Board, Piece, Point } from "./city.ts";
import { fronts } from "./plots.ts";
import { key, connected } from "./network.ts";
import { exits } from "./streets.ts";
import { carFree } from "./config.ts";
import { advance } from "./traffic.ts";
import { distance, position } from "./alignment.ts";
export const colors = ["#e65947", "#338ada", "#10856d", "#905ac2"];
export function platform(board: Board, p: Point, turn: number) {
  const [dx, dz] = fronts[turn];
  const q = board[key({ x: p.x + dx, z: p.z + dz })];
  return q?.kind === "road" && !q.circle && !q.trace && !carFree(q.road)
    ? q
    : undefined;
}
function segment(board: Board, a: Piece, b: Piece) {
  const prev = new Map<Piece, Piece>(),
    queue = [a];
  for (const p of queue) {
    if (p === b) {
      const path = [];
      for (let q = b; q !== a; q = prev.get(q)!) path.push(q);
      return path.reverse();
    }
    for (const q of exits(board, p))
      if (q !== a && !prev.has(q)) {
        prev.set(q, p);
        queue.push(q);
      }
  }
}
export function lines(board: Board) {
  const stops = Object.values(board).filter((p) => p.decor === "stop" && p.bus);
  const active = stops.length ? connected(board, true) : new Set<string>();
  return colors.map((color, i) => {
    const stations = stops
      .filter((p) => p.bus === i + 1)
      .sort((a, b) => (a.stopOrder ?? 0) - (b.stopOrder ?? 0));
    const path: Piece[] = [],
      calls = new Map<number, Piece>();
    const roads = stations.map((p) => platform(board, p, p.turn));
    const result = (
      status:
        "empty" | "single" | "offline" | "duplicate" | "broken" | "active",
    ) => ({ color, stations, path, calls, status, id: i + 1 });
    if (!roads.length) return result("empty");
    if (roads.some((q) => !q || !active.has(key(q)))) return result("offline");
    if (roads.length === 1) return result("single");
    if (new Set(roads).size !== roads.length) return result("duplicate");
    for (let j = 0; j < roads.length; j++) {
      const a = roads[j]!,
        b = roads[(j + 1) % roads.length]!;
      const leg = segment(board, a, b);
      if (!leg) return result("broken");
      calls.set(path.length, stations[j]);
      path.push(a, ...leg.slice(0, -1));
    }
    return result("active");
  });
}
export type Line = ReturnType<typeof lines>[number];
export function fleet(routes: Line[]) {
  return routes
    .filter((l) => l.status === "active")
    .map((line) => ({
      line,
      index: 0,
      t: 0,
      dwell: 1.6,
      onboard: 0,
      waiting: new Map<string, number>(),
    }));
}
export function drive(
  bus: ReturnType<typeof fleet>[number],
  dt: number,
  now: number,
  nodes: Map<Piece, Piece[]>,
) {
  const { path, calls } = bus.line;
  if (bus.dwell > 0) {
    bus.dwell -= dt;
    if (bus.dwell <= 0) {
      const id = key(calls.get(bus.index)!);
      const count = bus.waiting.get(id) ?? 0;
      bus.onboard = Math.min(count, 6);
      bus.waiting.set(id, count - bus.onboard);
    }
    return;
  }
  const a = path[bus.index],
    b = path[(bus.index + 1) % path.length];
  bus.t = advance(
    a,
    b,
    bus.t,
    (dt * 0.94) / Math.max(0.5, distance(position(a), position(b))),
    now,
    nodes,
  );
  if (bus.t >= 1) {
    bus.index = (bus.index + 1) % path.length;
    bus.t -= 1;
    if (calls.has(bus.index)) {
      bus.t = 0;
      bus.dwell = 1.6;
      bus.onboard = 0;
    }
  }
}
