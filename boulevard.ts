import type { City, Point } from "./city.ts";
import { key } from "./network.ts";
import { amend } from "./wards.ts";
export const lots = [-39, -26, -13, 2, 15, 28].flatMap((z) =>
  [0, 11].map((x) => ({ a: { x, z }, b: { x: x + 9, z: z + 11 } })),
);
export function boulevard(c: City): City {
  const board = { ...c.board };
  const road = (x: number, z: number) =>
    (board[key({ x, z })] = {
      x,
      z,
      kind: "road",
      road: "boulevard",
      level: 1,
      turn: 0,
      progress: 0,
    });
  for (let z = -116; z <= 116; z++) road(10, z);
  for (let x = 11; x < 14; x++) for (const z of [-1, 0]) road(x, z);
  return {
    ...c,
    board,
    boulevard: true,
    sides: { west: 1, east: 20, north: 42, south: 42 },
  };
}
export function claim(c: City, owner: string, slot: number, name: string) {
  const lot = lots[slot];
  if (
    !c.boulevard ||
    !Number.isInteger(slot) ||
    !lot ||
    typeof name !== "string" ||
    c.wards?.some((w) => w.owner === owner)
  )
    return;
  const result = amend(
    c,
    { type: "ward", mode: "create", id: 0, name, ...lot },
    owner,
  );
  if (result)
    return { ...c, wards: result.wards, wardSerial: result.wardSerial };
}
export function allowed(c: City, owner: string, cells: Point[], road = false) {
  const w = c.wards?.find((w) => w.owner === owner);
  if (!w) return false;
  const own = new Set(w.cells);
  return cells.every(
    (p) =>
      own.has(key(p)) ||
      (road && p.x === 10 && (own.has("9," + p.z) || own.has("11," + p.z))),
  );
}
