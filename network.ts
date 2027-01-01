import { occupied } from "./plots.ts";
import type { Board, Point, Piece } from "./city.ts";
import { limit } from "./world.ts";
import { building, carFree } from "./config.ts";
export const entry = { x: 14, z: -1 };
export function entrance(): Board {
  const road: Board = {};
  for (let x = entry.x; x <= limit; x++)
    for (const z of [0, -1])
      road[x + "," + z] = {
        x,
        z,
        kind: "road",
        turn: 0,
        level: 1,
        progress: 0,
        road: "avenue",
        dir: z === entry.z ? 2 : 0,
      };
  return road;
}
export const fixed = ({ x, z }: Point) =>
  (z === 0 || z === -1) && x >= entry.x && x <= limit;
export const key = ({ x, z }: Point) => x + "," + z;
export const adjacent = ({ x, z }: Point) => [
  { x: x + 1, z },
  { x: x - 1, z },
  { x, z: z + 1 },
  { x, z: z - 1 },
];
// Model doors face local +Z. A positive quarter turn points them toward +X.
export function frontage(board: Board, p: Point, preferred = 0) {
  const turns = [1, 3, 0, 2];
  const options = adjacent(p).flatMap((q, i) =>
    board[key(q)]?.kind === "road" ? [turns[i]] : [],
  );
  return options.includes(preferred) ? preferred : (options[0] ?? preferred);
}
export function joined(a: Board[string], b: Board[string]) {
  if (a.kind === "road" && b.kind === "road")
    return (
      (!a.ports || a.ports.includes(key(b))) &&
      (!b.ports || b.ports.includes(key(a)))
    );

  return [a, b].every(
    (p) => p.kind !== "bridge" || (p.axis === "z" ? a.x === b.x : a.z === b.z),
  );
}
// A diagonal must be explicitly traced. Old saves still use four-way adjacency.
export function neighbors(board: Board, p: Piece) {
  const ns = adjacent(p);
  if (p.kind === "road")
    for (const dx of [-1, 1])
      for (const dz of [-1, 1]) {
        const q = board[p.x + dx + "," + (p.z + dz)];
        if (q?.kind === "road" && (p.ports || q.ports) && joined(p, q))
          ns.push({ x: q.x, z: q.z });
      }
  return ns;
}
export function connected(board: Board, motors = false) {
  const queue = [{ x: limit, z: board["20,0"]?.spoke ? 0 : entry.z }];
  const used = occupied(board);
  const reached = new Set<string>();
  if (board[key(queue[0])]?.kind !== "road") return reached;
  reached.add(key(queue[0]));
  for (const p of queue) {
    const { kind, span } = board[key(p)];
    if (span && !reached.has(key(span)) && board[key(span)]?.span) {
      reached.add(key(span));
      queue.push(span);
    }
    for (const n of neighbors(board, board[key(p)])) {
      const id = key(used[key(n)] ?? n),
        next = board[id]?.kind;
      if (motors && carFree(board[id]?.road)) continue;
      if (!next || next === "decor" || reached.has(id)) continue;
      if (
        kind === "road" &&
        next === "road" &&
        !joined(board[key(p)], board[id])
      )
        continue;
      if (kind === "bridge" || next === "bridge") {
        if (!joined(board[key(p)], board[id]) || building(next)) continue;
      }
      reached.add(id);
      if (!building(next)) queue.push(n);
    }
  }
  return reached;
}
