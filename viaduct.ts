import type { Board, Piece, Point } from "./city.ts";
import { key, adjacent, joined, fixed } from "./network.ts";
import { occupied, squares } from "./plots.ts";
import { roads, config, building } from "./config.ts";

export type Lift = "raise" | "lower" | "dismantle";
export type Deck = { start: Point; end: Point };
export function run(a: Point, b: Point) {
  const n = Math.abs(a.x - b.x) + Math.abs(a.z - b.z);
  if (
    !Number.isSafeInteger(n) ||
    n < 6 ||
    n > 31 ||
    (a.x !== b.x && a.z !== b.z)
  )
    return [];
  return Array.from({ length: n + 1 }, (_, i) => ({
    x: a.x + i * Math.sign(b.x - a.x),
    z: a.z + i * Math.sign(b.z - a.z),
  }));
}
export function rise(d: Deck, x: number, z: number) {
  const axis = d.start.x === d.end.x ? "z" : "x",
    t = axis === "x" ? x : z;
  return (
    0.86 *
    Math.max(
      0,
      Math.min(
        1,
        (Math.min(Math.abs(t - d.start[axis]), Math.abs(t - d.end[axis])) -
          0.5) /
          2,
      ),
    )
  );
}
// Virtual street nodes exist only in the route graph. Ground addresses stay unchanged.
const cache = new WeakMap<Board, Map<string, Piece>>();
export function decks(board: Board) {
  let map = cache.get(board);
  if (map) return map;
  map = new Map();
  for (const p of Object.values(board)) {
    if (!p.span || p.x > p.span.x || p.z > p.span.z) continue;
    const deck = { start: { x: p.x, z: p.z }, end: p.span };
    for (const q of run(p, p.span).slice(1, -1))
      map.set(key(q), {
        ...q,
        kind: "road",
        level: 1,
        progress: 0,
        turn: 0,
        road: "street",
        dir: p.x === p.span.x ? 1 : 0,
        deck,
      });
  }
  cache.set(board, map);
  return map;
}
export function rampLinks(board: Board, p: Piece) {
  const d = p.deck;
  if (d) {
    const axis = d.start.x === d.end.x ? "z" : "x";
    return [-1, 1]
      .map((i) => {
        const id = key({ ...p, [axis]: p[axis] + i });
        return decks(board).get(id) ?? board[id];
      })
      .filter(Boolean);
  }
  if (!p.span) return [];
  const first = run(p, p.span)[1];
  const v = first && decks(board).get(key(first));
  return v ? [v] : [];
}
export function validDecks(board: Board) {
  const used = occupied(board),
    seen = new Set<string>();
  for (const p of Object.values(board)) {
    if (p.deck) return false;
    if (!p.span) continue;
    const q = board[key(p.span)],
      cells = run(p, p.span);
    if (
      !cells.length ||
      p.kind !== "road" ||
      p.road !== "street" ||
      !q?.span ||
      key(q.span) !== key(p) ||
      fixed(p)
    )
      return false;
    if (p.x > q.x || p.z > q.z) continue;
    for (const [i, c] of cells.entries()) {
      const id = key(c);
      if (seen.has(id)) return false;
      seen.add(id);
      if (!i || i === cells.length - 1) continue;
      const old = used[id];
      if (
        old &&
        (old.kind !== "road" || i < 3 || i >= cells.length - 3 || old.span)
      )
        return false;
    }
  }
  return true;
}
export function flyover(
  board: Board,
  cells: Point[],
  mode: Lift,
  owner?: string,
) {
  const first = cells[0],
    last = cells.at(-1)!;
  const original = { ...board },
    used = occupied(original),
    existing = decks(original);
  let cost = 0;
  const atEnd = (i: number) => i === 0 || i === cells.length - 1;
  const vertical = first.x === last.x;
  for (const [i, c] of cells.entries()) {
    const id = key(c),
      old = board[id];
    if ((used[id] && !old) || (old && old.kind !== "road")) return "occupied";
    if (fixed(c)) return "entry";
    if (mode === "raise" && (old?.span || existing.has(id))) return "liftBusy";
    if (!atEnd(i) && mode === "dismantle") continue;
    if (mode === "raise" && !atEnd(i)) {
      cost += config.viaduct;
      if (!old) {
        cost += roads.street.cost;
        continue;
      }
      const exits = adjacent(c)
        .map((n) => original[key(n)])
        .filter(
          (n) =>
            n && (n.kind === "road" || n.kind === "bridge") && joined(old, n),
        );
      const aligned = exits.some((n) => (vertical ? n.z !== c.z : n.x !== c.x));
      const across = exits.some((n) => (vertical ? n.x !== c.x : n.z !== c.z));
      if (across || (!aligned && (old.dir ?? 0) % 2 !== Number(vertical))) {
        if (i < 3 || i >= cells.length - 3) return "liftRamp";
        cost += roads.street.cost;
        continue;
      }
      if (old.owner && old.owner !== owner) return "roadOwner";
      if (old.road !== "street" || (old.names && Object.keys(old.names).length))
        return "liftStreet";
      delete board[id];
      continue;
    }
    if (old?.owner && old.owner !== owner) return "roadOwner";
    if (old && old.road !== "street") return "liftStreet";
    const piece: Piece = old
      ? { ...old }
      : {
          ...c,
          kind: "road",
          level: 1,
          turn: 0,
          progress: 0,
          road: "street",
          dir: vertical ? 1 : 0,
          ports: [],
        };
    if (mode === "raise") {
      if (!old) {
        cost += roads.street.cost;
        const neighbor = cells[i ? i - 1 : 1];
        const out = key({ x: 2 * c.x - neighbor.x, z: 2 * c.z - neighbor.z });
        const approach = board[out];
        if (
          approach?.kind === "road" &&
          (approach.dir ?? 0) % 2 === Number(vertical)
        ) {
          piece.ports = [out];
          if (approach.ports && !approach.ports.includes(id))
            board[out] = { ...approach, ports: [...approach.ports, id] };
        }
      }
      const other = i ? first : last;
      piece.span = { x: other.x, z: other.z };
      if (piece.ports)
        piece.ports = piece.ports.filter(
          (k) => k !== key(cells[i ? i - 1 : 1]),
        );
    } else {
      delete piece.span;
      if (!atEnd(i)) cost -= config.viaduct * config.refund;
      if (piece.ports && mode === "lower")
        piece.ports = [
          ...new Set([
            ...piece.ports,
            ...[cells[i - 1], cells[i + 1]].filter(Boolean).map(key),
          ]),
        ];
    }
    board[id] = piece;
  }
  if (mode === "dismantle")
    cost =
      -(cells.length - 2) *
      (config.viaduct + roads.street.cost) *
      config.refund;
  if (
    mode === "raise" &&
    Object.values(board).some(
      (p) =>
        building(p.kind) &&
        !squares(p).some((c) =>
          adjacent(c).some((n) => board[key(n)]?.kind === "road"),
        ),
    )
  )
    return "access";
  return cost;
}
