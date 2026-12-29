import { tile } from "./world.ts";
import { config } from "./config.ts";
export type Point = { x: number; z: number };
export type Kind = "road" | "bridge" | "house";
export type Tool = Kind | "remove";
export type Build = { type: Tool; at: Point; end?: Point; turn: number };
export type Piece = Point & { kind: Kind; turn: number };
export type Board = Record<string, Piece>;
type Change = { before: Board; cost: number; owner: string };
export type City = { board: Board; cash: number; last?: Change };
export const initial: City = { board: {}, cash: config.cash };
export const key = ({ x, z }: Point) => x + "," + z;
export const adjacent = ({ x, z }: Point) => [
  { x: x + 1, z },
  { x: x - 1, z },
  { x, z: z + 1 },
  { x, z: z - 1 },
];
const valid = (p: Point) => tile(p.x, p.z);
function line(a: Point, b: Point) {
  let { x, z } = a;
  const cells = [{ x, z }];
  while (x !== b.x || z !== b.z) {
    if (x !== b.x) x += Math.sign(b.x - x);
    else z += Math.sign(b.z - z);
    cells.push({ x, z });
  }
  return cells;
}
function span({ x, z }: Point) {
  let l = x,
    r = x;
  while (tile(l - 1, z)?.water) l--;
  while (tile(r + 1, z)?.water) r++;
  return line({ x: l, z }, { x: r, z });
}
export function plan(city: City, c: Build) {
  const { at, end = at, type } = c;
  const board = { ...city.board };
  let cells = [at],
    cost = 0;
  const result = (
    error:
      | ""
      | "bounds"
      | "flat"
      | "river"
      | "occupied"
      | "access"
      | "empty"
      | "funds"
      | "bank"
      | "same",
  ) => ({ cells, cost, error, board });
  if (!valid(at) || !valid(end)) return result("bounds");
  if (type === "road") cells = line(at, end);
  if (
    type === "bridge" ||
    (type === "remove" && board[key(at)]?.kind === "bridge")
  ) {
    if (!valid(at)?.water) return result("river");
    cells = span(at);
    if (
      type === "bridge" &&
      [cells[0].x - 1, cells.at(-1)!.x + 1].some(
        (x) => !tile(x, at.z) || board[key({ x, z: at.z })]?.kind === "house",
      )
    )
      return result("bank");
  }
  for (const p of cells) {
    const k = key(p),
      old = board[k];
    if (type === "remove") {
      if (!old) return result("empty");
      cost -= config[old.kind] * config.refund;
      delete board[k];
      continue;
    }
    if (type !== "bridge" && valid(p)?.y !== 0) return result("flat");
    if (type === "road" && old?.kind === "road") continue;
    if (old) return result("occupied");
    if (
      type === "house" &&
      adjacent(p)
        .slice(0, 2)
        .some((n) => board[key(n)]?.kind === "bridge")
    )
      return result("bank");
    board[k] = { ...p, turn: c.turn, kind: type };
    cost += config[type];
  }
  if (!cost) return result("same");
  if (
    Object.values(board).some(
      (p) =>
        p.kind === "house" &&
        !adjacent(p).some((n) => board[key(n)]?.kind === "road"),
    )
  )
    return result("access");
  return result(cost > city.cash ? "funds" : "");
}
export function execute(
  city: City,
  c: Build | { type: "undo" },
  owner: string,
): City {
  if (c.type === "undo") {
    const last = city.last;
    return last?.owner === owner
      ? { board: last.before, cash: city.cash + last.cost }
      : city;
  }
  const { board, cost, error } = plan(city, c);
  return error
    ? city
    : {
        board,
        cash: city.cash - cost,
        last: { before: city.board, cost, owner },
      };
}
