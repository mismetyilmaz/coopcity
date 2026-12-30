import { rampLinks } from "./viaduct.ts";
import { roads } from "./config.ts";
import { key, joined, fixed, adjacent } from "./network.ts";
import { elevation, type Cuts } from "./world.ts";
import type { Board, Point, Piece } from "./city.ts";
export const directions = [
  [1, 0],
  [0, 1],
  [-1, 0],
  [0, -1],
];
export const asphaltColor = "#535a60";
export const roadHeight = (x: number, z: number, cuts: Cuts) =>
  Math.max(0, elevation(x, z, cuts)) + 0.057;
export function links(board: Board, p: Piece) {
  if (p.deck) return rampLinks(board, p);
  return adjacent(p)
    .map((q) => board[key(q)])
    .filter(
      (q) =>
        q &&
        (q.kind === "bridge" || q.kind === "road") &&
        !(
          !p.ports &&
          !q.ports &&
          roads[p.road ?? "street"].one &&
          roads[q.road ?? "street"].one &&
          (p.dir ?? 0) % 2 === (q.dir ?? 0) % 2 &&
          ((p.dir ?? 0) % 2 === 0 ? p.x === q.x : p.z === q.z)
        ) &&
        joined(p, q) &&
        (p.z === q.z || !(fixed(p) && fixed(q))),
    )
    .concat(rampLinks(board, p));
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
  yaw?: number,
) => void;
export function pavement(p: Piece, board: Board, box: Box) {
  const spec = roads[p.road ?? "street"],
    w = spec.width;
  const near = links(board, p);
  const horizontal = near.some((q) => p.x !== q.x),
    vertical = near.some((q) => p.z !== q.z);
  const axis = vertical && !horizontal ? 1 : horizontal ? 0 : (p.dir ?? 0) % 2;
  const crossing = horizontal && vertical;
  const asphalt = asphaltColor,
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
  if (crossing && near.length === 2 && p.round !== false) {
    const sx = near.find((q) => q.x !== p.x)!.x - p.x,
      sz = near.find((q) => q.z !== p.z)!.z - p.z;
    const step = Math.PI / 24;
    for (let i = 0; i < 12; i++) {
      const t = (i + 0.5) * step,
        c = Math.cos(t),
        s = Math.sin(t);
      function arc(r: number, d: number, y: number, h: number, color: string) {
        box(
          sx * (0.5 - r * c),
          y,
          sz * (0.5 - r * s),
          (r + d / 2) * 2 * Math.tan(step / 2) + 0.001,
          h,
          d,
          color,
          0,
          Math.atan2(sz * c, sx * s),
        );
      }
      arc(0.5, w, 0.003, 0.082, asphalt);
      for (const sign of [-1, 1]) {
        arc(0.5 + sign * (w / 2 + 0.02), 0.04, 0.02, 0.099, curb);
        arc(0.5 + sign * (w / 2 - 0.026), 0.014, 0.048, 0.008, "#f3eee1");
      }
      for (let j = 1; j < spec.lanes; j++) {
        const center = !spec.one && j * 2 === spec.lanes;
        if (center || i % 6 < 3)
          arc(
            0.5 + w * (j / spec.lanes - 0.5),
            center ? 0.022 : 0.014,
            0.048,
            0.008,
            center ? "#ffd588" : "#fffbed",
          );
      }
    }
    return;
  }
  if (crossing) {
    box(0, 0.003, 0, w, 0.082, w, asphalt);
    for (const q of near) {
      const dx = q.x - p.x,
        dz = q.z - p.z,
        offset = (1 + w) / 4,
        len = (1 - w) / 2;
      box(
        dx * offset,
        0.003,
        dz * offset,
        dx ? len : w,
        0.082,
        dx ? w : len,
        asphalt,
      );
      if (near.length >= 3 && len > 0.12)
        for (let j = -2; j <= 2; j++)
          box(
            dx * offset + (dz * j * w) / 6,
            0.049,
            dz * offset + (dx * j * w) / 6,
            dx ? 0.09 : 0.035,
            0.008,
            dx ? 0.035 : 0.09,
            "#ece9d9",
          );
    }
    return;
  } else {
    strip(0, 0, 1, w, 0.003, 0.082, asphalt);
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
