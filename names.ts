import type { Board, Point, Piece, City } from "./city.ts";
import { joined, key } from "./network.ts";
export type Axis = "x" | "z" | "place";
export type Rename = { type: "rename"; at: Point; axis: Axis; name: string };
export const maxName = 40;
export function normalizeName(value: string) {
  if (typeof value !== "string" || /[\p{Cc}\p{Cf}<>]/u.test(value)) return null;
  const name = value.normalize("NFC").trim().replace(/\s+/g, " ");
  return name.length <= maxName ? name : null;
}
function neighbor(board: Board, p: Point, a: "x" | "z", step: number) {
  const q = board[key({ ...p, [a]: p[a] + step })];
  const here = board[key(p)];
  return q && here && !joined(here, q) ? undefined : q;
}
export function axes(board: Board, p: Piece): Axis[] {
  if (p.kind !== "road") return ["place"];
  const dirs = (["x", "z"] as const).filter(
    (a) =>
      p.names?.[a] ||
      [-1, 1].some((d) => neighbor(board, p, a, d)?.kind === "road"),
  );
  return dirs.length ? dirs : ["x", "z"];
}
export function targets(board: Board, p: Piece, axis: Axis) {
  const list = [p];
  if (axis === "place" && p.kind !== "bridge") return list;
  const dir = axis === "place" ? (p.axis ?? "x") : axis;
  for (const step of [-1, 1]) {
    let cur = neighbor(board, p, dir, step);
    while (
      cur?.kind === p.kind &&
      cur.owner === p.owner &&
      cur.axis === p.axis &&
      cur.names?.[axis] === p.names?.[axis]
    ) {
      if (step < 0) list.unshift(cur);
      else list.push(cur);
      cur = neighbor(board, cur, dir, step);
    }
  }
  return list;
}
// Carry a street name through new pavement unless it joins two differently named streets.
export function extend(board: Board, added: Piece[]) {
  for (const a of ["x", "z"] as const) {
    const done = new Set<Piece>();
    for (const p of added) {
      if (done.has(p)) continue;
      const run = targets(board, p, a);
      run.forEach((q) => done.add(q));
      const ends = [
        neighbor(board, run[0], a, -1),
        neighbor(board, run.at(-1)!, a, 1),
      ];
      const names = new Set(ends.map((q) => q?.names?.[a]).filter(Boolean));
      if (names.size === 1)
        for (const q of run) {
          const id = key(q);
          board[id] = {
            ...board[id],
            names: { ...board[id].names, [a]: [...names][0] },
          };
        }
    }
  }
}
export function rename(city: City, c: Rename, owner: string): City {
  const p = city.board[key(c.at)];
  const name = normalizeName(c.name);
  if (
    !p ||
    (p.owner !== undefined && p.owner !== owner) ||
    name === null ||
    !axes(city.board, p).includes(c.axis) ||
    name === (p.names?.[c.axis] ?? "")
  )
    return city;
  const board = { ...city.board };
  for (const q of targets(board, p, c.axis)) {
    const names = { ...q.names };
    if (name) names[c.axis] = name;
    else delete names[c.axis];
    board[key(q)] = { ...q, names };
  }
  return { ...city, board, last: { owner, before: city.board, cost: 0 } };
}
