import type { Board, Piece } from "./city.ts";
import { config, home, service, shop } from "./config.ts";
import { adjacent, key } from "./network.ts";
import { occupied, squares } from "./plots.ts";
import { links } from "./streets.ts";

export function range(k: string) {
  return service(k) || shop(k) ? config.walkRange[k] : 0;
}

// Only for finished snapshots: the lookup remembers every answer.
const linksByBoard = new WeakMap<Board, Map<Piece, Piece[]>>();
export function linked(board: Board) {
  const known = linksByBoard.get(board) ?? new Map<Piece, Piece[]>();
  linksByBoard.set(board, known);
  return (p: Piece) => {
    let next = known.get(p);
    if (!next) known.set(p, (next = links(board, p)));
    return next;
  };
}
// Pedestrians can walk either way, but only across actual street connections.
// All road entrances along the lot perimeter have distance zero.
export function walk(
  board: Board,
  sources: Piece[],
  limit: number,
  active: ReadonlySet<string>,
  near: (p: Piece) => Piece[] = (p) => links(board, p),
) {
  const distance = new Map<string, number>(),
    queue: Piece[] = [];
  function visit(p: Piece, n: number) {
    const id = (p.deck ? "^" : "") + key(p);
    if (!distance.has(id) && (p.deck || active.has(id))) {
      distance.set(id, n);
      queue.push(p);
    }
  }
  for (const source of sources)
    for (const cell of squares(source))
      for (const q of adjacent(cell)) {
        const road = board[key(q)];
        if (road?.kind === "road") visit(road, 0);
      }
  for (let i = 0; i < queue.length; i++) {
    const p = queue[i],
      n = distance.get((p.deck ? "^" : "") + key(p))!;
    if (n < limit) for (const q of near(p)) visit(q, n + 1);
  }
  for (const id of distance.keys()) if (id.startsWith("^")) distance.delete(id);
  return distance;
}

// Board snapshots are immutable. Combine same-kind sources in a single BFS
// and share its results across player budgets for the same snapshot.
const cache = new WeakMap<Board, Map<string, Set<string>>>();
export function served(board: Board, active: ReadonlySet<string>) {
  const old = cache.get(board);
  if (old) return old;
  const groups = new Map<string, Piece[]>(),
    result = new Map<string, Set<string>>();
  const used = occupied(board);
  for (const p of Object.values(board)) {
    if (!range(p.kind) || !active.has(key(p))) continue;
    if (p.contracts?.length)
      for (const h of Object.values(board)) {
        if (
          !home(h.kind) ||
          !h.owner ||
          !p.contracts.includes(h.owner) ||
          !active.has(key(h))
        )
          continue;
        if (!result.has(key(h))) result.set(key(h), new Set());
        result.get(key(h))!.add(p.kind);
      }
    if (!groups.has(p.kind)) groups.set(p.kind, []);
    groups.get(p.kind)!.push(p);
  }
  const near = linked(board);
  for (const [kind, sources] of groups) {
    for (const id of walk(board, sources, range(kind), active, near).keys()) {
      const road = board[id];
      if (road.kind === "bridge") continue;
      for (const q of adjacent(road)) {
        const p = used[key(q)];
        if (!p || !home(p.kind) || !active.has(key(p))) continue;
        const anchor = key(p);
        if (!result.has(anchor)) result.set(anchor, new Set());
        result.get(anchor)!.add(kind);
      }
    }
  }
  cache.set(board, result);
  return result;
}
