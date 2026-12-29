import { roads } from "./config.ts";
import { key, fixed, adjacent } from "./network.ts";
import { elevation, type Cuts } from "./world.ts";
import type { Board, Point, Piece } from "./city.ts";
export const directions = [
  [1, 0],
  [0, 1],
  [-1, 0],
  [0, -1],
];
export const roadHeight = (x: number, z: number, cuts: Cuts) =>
  Math.max(0, elevation(x, z, cuts)) + 0.057;
export function links(board: Board, p: Piece) {
  return adjacent(p)
    .map((q) => board[key(q)])
    .filter(
      (q) =>
        q &&
        (q.kind === "bridge" || q.kind === "road") &&
        (p.z === q.z ||
          (p.kind !== "bridge" &&
            q.kind !== "bridge" &&
            !(fixed(p) && fixed(q)))),
    );
}
export function exits(board: Board, p: Piece) {
  return links(board, p).filter((q) => {
    const i = directions.findIndex(
      ([x, z]) => q.x === x + p.x && q.z === z + p.z,
    );
    return (
      (!roads[p.road ?? "street"].one || p.dir === i) &&
      (!roads[q.road ?? "street"].one || (i + 2) % 4 !== q.dir)
    );
  });
}
export type Box = (
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  color: string,
  slant?: number,
) => void;
export function pavement(p: Piece, board: Board, box: Box) {
  const spec = roads[p.road ?? "street"],
    w = spec.width;
  const near = links(board, p);
  const horizontal = near.some((q) => p.x !== q.x),
    vertical = near.some((q) => p.z !== q.z);
  const axis = vertical && !horizontal ? 1 : horizontal ? 0 : (p.dir ?? 0) % 2;
  const crossing = horizontal && vertical;
  const asphalt = "#535a60",
    curb = "#c5beb0";
  function strip(
    a: number,
    b: number,
    length: number,
    width: number,
    y: number,
    h: number,
    c: string,
  ) {
    box(
      axis ? b : a,
      y,
      axis ? a : b,
      axis ? width : length,
      h,
      axis ? length : width,
      c,
    );
  }
  strip(0, 0, 1, w, 0.003, 0.082, asphalt);
  if (crossing) {
    box(0, 0.004, 0, w, 0.082, 1, asphalt);
    for (const s of [-1, 1])
      for (let j = -2; j <= 2; j++)
        box(s * 0.418, 0.049, j * 0.086, 0.098, 0.008, 0.043, "#ece9d9");
  } else {
    for (const s of [-1, 1]) {
      strip(0, s * (w / 2 - 0.026), 1, 0.013, 0.048, 0.008, "#f3eee1");
      strip(
        0,
        s * (w / 2 + 0.026),
        1,
        Math.min(0.08, 1 - w),
        0.02,
        0.099,
        curb,
      );
    }
    for (let lane = 1; lane < spec.lanes; lane++) {
      const off = w * (lane / spec.lanes - 0.5);
      if (!spec.one && off === 0)
        strip(0, 0, 1, 0.022, 0.048, 0.008, "#ffd588");
      else
        for (const t of [-0.25, 0.25])
          strip(t, off, 0.24, 0.014, 0.048, 0.008, "#fffbed");
    }
  }
  if (spec.one) {
    const s = (p.dir ?? 0) < 2 ? 1 : -1;
    const offset = spec.lanes === 1 ? 0 : w / 4;
    strip(-0.04 * s, offset, 0.21, 0.027, 0.055, 0.01, "#ffffff");
    for (let i = 0; i < 5; i++)
      strip(
        (0.045 + i * 0.025) * s,
        offset,
        0.027,
        0.17 - i * 0.032,
        0.055,
        0.01,
        "#ffffff",
      );
  }
}
