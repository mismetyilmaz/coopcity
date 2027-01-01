import type { Piece } from "./city.ts";
import { houseStyles } from "./architecture.ts";
type Draw = (
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  color: string,
  roll?: number,
  yaw?: number,
  tiles?: boolean,
) => void;
type Tree = (x: number, y: number, z: number, size: number) => void;
const paint = [
  "#ded9cb",
  "#b2a596",
  "#c9bbae",
  "#e2d7bf",
  "#b9b8af",
  "#bb9980",
  "#cabca7",
];
const tiles = ["#514c49", "#7b4936", "#444a50", "#8c5640", "#605954"];
const trim = "#deded6",
  steel = "#393f42";
export function residence(
  p: Piece,
  raw: Draw,
  tree: Tree,
  lod: boolean,
  roofEnd: (
    w: number,
    h: number,
    d: number,
    y: number,
    c: string,
    z: number,
  ) => void,
  fit?: import("./district.ts").Insert,
) {
  if (p.kind === "shack") {
    shack(p, raw, tree, lod);
    return;
  }
  // Low houses stand towards the street and leave room for a back garden.
  const shift = houseStyles[p.kind as keyof typeof houseStyles][0] < 3 ? 0.05 : 0;
  const box: Draw = (x, y, z, ...rest) => raw(x, y, z + shift, ...rest);
  const gable = (w: number, h: number, d: number, y: number, c: string) =>
    roofEnd(w, h, d, y, c, shift);
  const insert: typeof fit =
    fit && ((k, x, y, z, ...rest) => fit(k, x, y, z + shift, ...rest));
  const [count, w, d, id] = houseStyles[p.kind as keyof typeof houseStyles];
  const seed = Math.abs(
    Math.imul(p.x, 73856093) ^
      Math.imul(p.z, 19349663) ^
      Math.imul(id + 1, 83492791),
  );
  const high = count >= 3,
    floors = count + p.level - 1;
  const wall = paint[seed % paint.length],
    roof = tiles[((seed % 17) + id) % tiles.length];
  const level = high ? 0.284 : 0.302,
    h = level * floors + 0.065,
    front = d / 2;
  const bays = high && !lod ? 5 : 3;
  const span = w / bays;
  plot(seed, w, high, p.kind, lod, raw, tree);
  box(0, h / 2, 0, w, h, d, seed % 4 === 2 ? "#9f6952" : wall);
  if (!lod) {
    for (const a of [-1, 1]) {
      box(
        a * (w / 2 - 0.026),
        h / 2,
        front + 0.009,
        0.012,
        h,
        0.014,
        "#615e56",
      );
      for (let j = 0; j < 4; j++)
        tree(
          a * (0.147 + j * 0.082),
          0.054,
          0.457,
          0.132 + ((seed + j) % 4) * 0.014,
        );
    }
    if (high && seed % 3 !== 0) {
      const accent = ["#766457", "#594f48", "#84624e", "#52616a"][seed % 4];
      for (const a of [-1, 1])
        box(
          a * span * 1.86,
          h / 2,
          front + 0.002,
          span * 1.18,
          h,
          0.004,
          accent,
        );
      for (let j = 1; j < floors; j++)
        box(0, j * level + 0.054, 0, w + 0.024, 0.012, d + 0.029, trim);
    }
  }
  box(0, 0.088, 0, w + 0.012, 0.082, d + 0.015, "#817d75");
  for (let f = 0; f < floors; f++) {
    const y = 0.065 + f * level;
    for (const s of [-1, 1]) {
      for (let i = 0; i < bays; i++) {
        const x = span * (i - (bays - 1) / 2),
          doorway = !f && i === (bays - 1) / 2 && s === 1;
        const bw = span * (doorway ? 0.63 : 0.59),
          bh = doorway ? 0.213 : 0.153;
        const mid = y + (doorway ? 0.1 : 0.147);
        if (
          (s === 1 || high) &&
          insert?.(
            doorway ? "entry" : seed % 2 ? "sash" : "bay",
            x,
            mid,
            s * (front + 0.016),
            bw,
            bh,
            s === 1 ? 0 : Math.PI,
          )
        )
          continue;
        const glass = (seed + f * 11 + i * 7 + s) % 5;
        if (!lod)
          box(
            x,
            mid,
            s * (front + 0.005),
            bw + 0.017,
            bh + 0.022,
            0.018,
            doorway ? steel : trim,
          );
        box(
          x,
          mid,
          s * (front + 0.016),
          bw,
          bh,
          0.008,
          glass === 1 ? "#819193" : glass === 2 ? "#363c3e" : "#365461",
        );
        if (!lod) {
          box(x, mid, s * (front + 0.023), 0.007, bh, 0.009, trim);
          box(
            x,
            mid - bh / 2 - 0.01,
            s * (front + 0.014),
            bw + 0.028,
            0.012,
            0.042,
            "#afa99c",
          );
        }
      }
      if (f && high) {
        const x = s * span * 1.26;
        box(x, y, s * (front + 0.047), span * 2, 0.023, 0.128, "#d7d3c8");
        box(
          x,
          y + 0.059,
          s * (front + 0.102),
          span * 2,
          0.027,
          0.012,
          "#575658",
        );
        if (!lod)
          for (let bar = -5; bar <= 5; bar++)
            box(
              x + bar * span * 0.196,
              y + 0.057,
              s * (front + 0.105),
              0.006,
              0.1,
              0.006,
              steel,
            );
        box(x, y + 0.105, s * (front + 0.102), span * 2, 0.009, 0.016, steel);
      }
      for (let j = -1; j <= 1; j += lod ? 2 : 1) {
        if (
          high &&
          s === 1 &&
          insert?.(
            "sash",
            s * (w / 2 + 0.016),
            y + 0.15,
            j * d * 0.295,
            0.106,
            0.158,
            (s * Math.PI) / 2,
          )
        )
          continue;
        box(
          s * (w / 2 + 0.006),
          y + 0.15,
          j * d * 0.295,
          0.018,
          0.152,
          0.095,
          "#405f6b",
        );
        if (!lod)
          box(
            s * (w / 2 + 0.01),
            y + 0.067,
            j * d * 0.295,
            0.03,
            0.013,
            0.115,
            trim,
          );
      }
    }
  }
  box(0, 0.301, front + 0.046, 0.224, 0.021, 0.128, steel);
  box(0, h, 0, w + 0.032, 0.034, d + 0.031, trim);
  if (high || p.kind === "villa" || p.kind === "duplex") {
    box(0, h + 0.027, 0, w, 0.032, d, "#807f78");
    for (const s of [-1, 1]) {
      box(0, h + 0.063, s * (d / 2), w, 0.066, 0.021, trim);
      box((s * w) / 2, h + 0.063, 0, 0.021, 0.066, d, trim);
    }
    if (seed % 3 === 1 && high) {
      box(-0.12, h + 0.143, -0.063, 0.46, 0.22, 0.4, wall);
      box(-0.12, h + 0.268, -0.063, 0.48, 0.034, 0.419, steel);
      for (let j = 0; j < 4; j++)
        box(
          -0.271 + j * 0.106,
          h + 0.159,
          0.144,
          0.079,
          0.136,
          0.015,
          "#405f6b",
        );
    } else {
      box(-0.12, h + 0.12, -0.12, 0.24, 0.166, 0.22, wall);
      box(-0.12, h + 0.214, -0.12, 0.253, 0.025, 0.236, steel);
    }
    for (let j = 0; j < 1 + (seed % 3); j++) {
      box(0.195, h + 0.075, 0.15 - j * 0.153, 0.152, 0.08, 0.132, "#b6b6ad");
      box(0.195, h + 0.118, 0.15 - j * 0.153, 0.097, 0.012, 0.09, "#4e5250");
      if (!lod)
        for (let i = -2; i <= 2; i++)
          box(
            0.195,
            h + 0.126,
            0.15 - j * 0.153 + i * 0.016,
            0.097,
            0.005,
            0.005,
            "#909898",
          );
    }
  } else {
    const pitch = p.kind === "chalet" ? 0.74 : 0.37 + (seed % 5) * 0.046;
    const half = w / 2 + 0.036,
      rise = half * Math.tan(pitch);
    gable(w, rise, d, h, wall);
    for (const s of [-1, 1]) {
      box(
        (s * half) / 2,
        h + rise / 2,
        0,
        half / Math.cos(pitch) + 0.012,
        0.034,
        d + 0.078,
        roof,
        -s * pitch,
        0,
        true,
      );
      box(s * half, h - 0.013, 0, 0.024, 0.028, d + 0.084, steel);
      if (!lod) box(s * (w / 2 + 0.008), h / 2, -front, 0.015, h, 0.017, steel);
    }
    box(0, h + rise + 0.008, 0, 0.038, 0.036, d + 0.09, roof);
    box(-0.116, h + rise - 0.026, -0.157, 0.073, 0.258, 0.088, "#886653");
    box(-0.116, h + rise + 0.112, -0.157, 0.089, 0.025, 0.102, steel);
    if (!lod)
      for (const z of [-0.18, -0.134])
        box(-0.116, h + rise + 0.144, z, 0.028, 0.045, 0.028, "#a5603f");
    if (p.kind === "family" || p.kind === "terrace") {
      box(0, level + 0.066, front + 0.075, w * 0.68, 0.022, 0.147, "#d5d3c9");
      box(0, level + 0.165, front + 0.142, w * 0.68, 0.012, 0.015, steel);
      if (!lod)
        for (let i = -4; i <= 4; i++)
          box(
            i * w * 0.08,
            level + 0.117,
            front + 0.142,
            0.009,
            0.095,
            0.009,
            steel,
          );
    }
    if (p.kind === "cabin" && !lod)
      for (let i = 0; i < floors * 5; i++)
        box(0, 0.092 + i * 0.06, front + 0.001, w, 0.009, 0.008, "#7d6048");
    if (seed % 3 === 0 || p.level > 1)
      for (let i = -1; i <= 1; i++)
        box(
          half * 0.53,
          h + rise * 0.47 + 0.025,
          i * 0.136,
          half * 0.65,
          0.015,
          0.128,
          "#344654",
          -pitch,
        );
  }
}

// Lawn, boundary walls, hedges and a back garden that differs from plot to plot.
function plot(
  seed: number,
  w: number,
  high: boolean,
  kind: string,
  lod: boolean,
  box: Draw,
  tree: Tree,
) {
  const brickwork = seed % 3 === 0,
    wall = brickwork ? "#8f5f4a" : seed % 3 === 1 ? "#b9b0a0" : "#d8d3c7",
    cap = brickwork ? "#b7aa98" : "#8d867a",
    fence = ["#7c5c41", "#8f7355", "#5f5346", "#a08866"][(seed >>> 3) % 4],
    hedge = ["#33492a", "#3c5330", "#2c4428"][(seed >>> 5) % 3];
  box(0, 0.039, 0, 0.98, 0.013, 0.98, ["#54703a", "#5c763c", "#4d6a38"][(seed >>> 2) % 3]);
  box(0, 0.05, 0.43, 0.2, 0.016, 0.14, "#aaa89f");
  for (const s of [-1, 1]) {
    box(0.479 * s, 0.083, 0.17, 0.02, 0.084, 0.62, wall);
    box(0.479 * s, 0.128, 0.17, 0.028, 0.01, 0.625, cap);
    box(0.302 * s, 0.07, 0.474, 0.37, 0.058, 0.022, wall);
    box(0.302 * s, 0.102, 0.474, 0.376, 0.01, 0.03, cap);
    box(0.302 * s, 0.09, 0.446, 0.34, 0.1, 0.036, hedge);
  }
  if (high) {
    box(0, 0.05, -0.406, w, 0.016, 0.135, "#998e7f");
    tree(-0.39, 0.05, -0.365, 0.41 + (seed % 5) * 0.05);
  } else {
    // Close-boarded fence round the back garden.
    box(0, 0.108, -0.483, 0.976, 0.128, 0.012, fence);
    for (const s of [-1, 1]) box(0.482 * s, 0.108, -0.312, 0.012, 0.128, 0.34, fence);
    if (!lod)
      for (let i = -4; i <= 4; i++)
        box(i * 0.119, 0.114, -0.473, 0.012, 0.146, 0.012, "#4f4236");
    const side = seed & 64 ? 1 : -1;
    const grand = ["villa", "duplex", "bungalow"].includes(kind);
    box(0, 0.05, -0.292, w * 0.72, 0.014, 0.075, "#b3a894");
    if (grand || seed % 5 === 0) {
      box(-0.1 * side, 0.051, -0.402, 0.44, 0.016, 0.128, "#ddd6c6");
      box(-0.1 * side, 0.0575, -0.402, 0.39, 0.008, 0.086, "#3aa7c6");
      if (!lod)
        for (const i of [0, 1])
          box((0.215 + i * 0.075) * side, 0.067, -0.395, 0.04, 0.014, 0.1, "#f0ece2");
    } else {
      // Shed with a pitched felt roof.
      box(0.37 * side, 0.118, -0.395, 0.17, 0.15, 0.13, fence);
      for (const s of [-1, 1])
        box(0.37 * side + s * 0.047, 0.207, -0.395, 0.112, 0.012, 0.15, "#4b4d4c", -s * 0.42);
      if (!lod) {
        box(0.37 * side, 0.105, -0.328, 0.06, 0.11, 0.006, "#4f4236");
        box(-0.06 * side, 0.056, -0.41, 0.2, 0.014, 0.062, "#5b4331");
        for (let i = 0; i < 4; i++)
          box((-0.13 + i * 0.047) * side, 0.074, -0.41, 0.026, 0.03, 0.05, i % 2 ? "#4f7a35" : "#6f8f3b");
      }
    }
    tree(-0.4 * side, 0.05, -0.4, 0.37 + (seed % 5) * 0.05);
    tree(0.385, 0.046, 0.39, 0.3 + (seed % 3) * 0.04);
    if (!lod)
      for (let i = 0; i < 4; i++)
        tree(0.446 * side, 0.05, -0.28 + i * 0.13, 0.15 + ((seed >>> i) % 4) * 0.014);
  }
}

// Self-built house: raw block walls, tin sheets, a water drum and a washing line.
function shack(p: Piece, box: Draw, tree: Tree, lod: boolean) {
  const seed = Math.abs(Math.imul(p.x, 83492791) ^ Math.imul(p.z, 19349663)),
    side = seed & 1 ? 1 : -1;
  const wall = ["#c98d6b", "#9fb7b2", "#d9c48f", "#b7b2a8", "#c77f72", "#8fa7bd"][(seed >>> 2) % 6],
    tin = ["#8d8b86", "#9a6a4d", "#6f7f86", "#a39c8f"][(seed >>> 5) % 4],
    raw = "#a59d92";
  box(0, 0.039, 0, 0.98, 0.013, 0.98, "#8b7f5d");
  box(0, 0.05, 0.36, 0.2, 0.012, 0.26, "#a89c86");
  const w = 0.52,
    d = 0.5,
    h = 0.27 + (seed % 3) * 0.02,
    x = -0.1 * side;
  box(x, h / 2 + 0.03, -0.02, w, h, d, wall);
  box(x, h + 0.05, -0.02, w + 0.07, 0.016, d + 0.1, tin, 0.07 * side);
  // Later extensions, some with a raised second room.
  box(x + 0.35 * side, 0.135, -0.09, 0.2, 0.21, 0.33, raw);
  box(x + 0.36 * side, 0.256, -0.09, 0.25, 0.013, 0.39, tin, -0.13 * side);
  if (p.level > 1 || seed % 3 === 0) {
    box(x - 0.08 * side, h + 0.17, -0.1, 0.32, 0.23, 0.3, raw);
    box(x - 0.08 * side, h + 0.3, -0.1, 0.39, 0.015, 0.38, tin, -0.06 * side);
    box(x - 0.08 * side, h + 0.17, 0.053, 0.1, 0.1, 0.008, "#3c4f57");
  }
  box(x - 0.13 * side, 0.135, 0.236, 0.105, 0.2, 0.012, "#5f4836");
  box(x + 0.1 * side, 0.175, 0.236, 0.13, 0.1, 0.012, "#3c4f57");
  if (lod) return;
  box(x + 0.1 * side, 0.233, 0.239, 0.155, 0.014, 0.02, "#e2ddd0");
  for (let i = -3; i <= 3; i++)
    box(x + i * 0.082, h + 0.061 + i * 0.0058 * side, -0.02, 0.01, 0.008, d + 0.1, "#77736c", 0.07 * side);
  // Bricks holding the sheets down, a water tank and an aerial.
  box(x - 0.16 * side, h + 0.072, 0.1, 0.05, 0.026, 0.03, "#9f5a43");
  box(x + 0.15 * side, h + 0.11, -0.15, 0.1, 0.1, 0.1, "#3f78a8");
  box(x + 0.2 * side, h + 0.17, 0.16, 0.006, 0.22, 0.006, "#444");
  box(x + 0.2 * side, h + 0.27, 0.16, 0.09, 0.005, 0.005, "#444");
  for (const i of [-0.44, 0.44]) box(i, 0.1, 0.44, 0.02, 0.12, 0.02, "#6b5440");
  for (const i of [-0.28, 0.28]) box(i, 0.095, 0.44, 0.3, 0.07, 0.01, ["#8a6b4b", "#8d8b86"][(seed >>> 4) % 2]);
  for (let i = 0; i < 3; i++)
    box((0.27 + i * 0.07) * side, 0.15, 0.27, 0.05, 0.065, 0.005, ["#d8dde0", "#c75b4a", "#4b79a8"][i]);
  box(0.34 * side, 0.186, 0.27, 0.24, 0.004, 0.004, "#333");
  tree(-0.38 * side, 0.05, -0.38, 0.36 + (seed % 4) * 0.05);
}
