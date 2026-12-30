import type { Box } from "./streets.ts";
import type { Lot } from "./config.ts";

export type Form = "orb" | "ring" | "drum" | "cone" | "roof";
export type Shape = (
  kind: Form,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  color: string,
  rx?: number,
  rz?: number,
) => void;
const ivory = "#fff3da",
  brass = "#f8bb4f",
  glass = "#367789",
  dark = "#284559",
  red = "#cf4938",
  jade = "#277961",
  wood = "#aa6540",
  mint = "#70c9c1",
  rose = "#ee8c98";
const pair = [-1, 1];
export function landmark(k: Lot, box: Box, s: Shape) {
  const campus = k === "university",
    hospital = k === "hospital";
  const trim = campus ? "#456b61" : hospital ? "#138b92" : "#b6543c";
  const wall = campus ? "#c47552" : hospital ? "#f1efdf" : "#ebcba2";
  const depth = hospital ? 3 : 4;
  box(0, 0.034, 0, 3.96, 0.068, depth - 0.04, campus ? "#85af62" : "#cfbfaa");
  function wing(x: number, z: number, w: number, d: number, floors: number) {
    const h = 0.2 + 0.38 * floors;
    box(x, h / 2, z, w, h, d, wall);
    box(x, h, z, w + 0.06, 0.11, d + 0.06, trim);
    box(x, h + 0.06, z, w - 0.09, 0.025, d - 0.09, "#bcb7a7");
    for (let j = 0; j < floors; j++) {
      const y = 0.31 + j * 0.38;
      for (const a of pair) {
        const front = z + a * (d / 2 + 0.01),
          side = x + a * (w / 2 + 0.01);
        box(x, y, front, w - 0.08, 0.237, 0.023, glass);
        box(side, y, z, 0.023, 0.237, d - 0.1, glass);
        box(x, y - 0.13, front, w + 0.03, 0.042, 0.094, ivory);
        box(side, y - 0.13, z, 0.085, 0.042, d, ivory);
        for (let t = -w / 2 + 0.06; t < w / 2; t += campus ? 0.245 : 0.29)
          box(x + t, y, front, 0.046, 0.29, 0.058, campus ? ivory : wall);
        for (let t = -d / 2 + 0.06; t < d / 2; t += 0.285)
          box(side, y, z + t, 0.058, 0.29, 0.046, wall);
      }
    }
    if (campus) s("roof", x, h + 0.2, z, w * 1.49, 0.37, d * 1.49, trim);
    else
      for (const a of pair) {
        box(x + a * w * 0.24, h + 0.145, z - 0.14, 0.32, 0.14, 0.31, "#ece3cd");
        s("drum", x + a * w * 0.24, h + 0.22, z - 0.14, 0.23, 0.02, 0.23, dark);
      }
  }
  function plaza(z: number) {
    for (const a of pair) {
      box(1.23 * a, 0.115, z, 0.88, 0.12, 0.28, ivory);
      for (let i = -1; i <= 1; i++) {
        const x = 1.23 * a + i * 0.28;
        s("orb", x, 0.24, z, 0.29, 0.25, 0.26, i ? "#498555" : "#799e48");
      }
      box(a * 0.62, 0.36, z, 0.035, 0.62, 0.035, dark);
      s("orb", a * 0.62, 0.7, z, 0.125, 0.15, 0.125, "#ffdf89");
    }
  }
  if (campus) {
    box(0, 0.077, 0.37, 0.64, 0.025, 3.22, "#e4cfa6");
    box(0, 0.081, 0.3, 3.56, 0.03, 0.46, "#e4cfa6");
    wing(0, -1.15, 3.52, 0.94, 3);
    for (const a of pair) {
      wing(1.4 * a, 0.18, 0.74, 1.92, 2);
      for (let i = 0; i < 4; i++)
        box(a * (0.14 + i * 0.215), 0.68, -0.38, 0.092, 1.25, 0.11, ivory);
    }
    box(0, 1.31, -0.36, 1.88, 0.135, 0.63, trim);
    s("roof", 0, 1.55, -0.37, 2.65, 0.4, 0.96, trim);
    box(0, 1.87, -1.12, 0.64, 1.04, 0.63, "#e7b17c");
    box(0, 2.38, -1.12, 0.77, 0.115, 0.76, ivory);
    s("roof", 0, 2.75, -1.12, 1.08, 0.68, 1.08, trim);
    s("orb", 0, 3.11, -1.12, 0.115, 0.15, 0.115, brass);
    s("drum", 0, 2.08, -0.79, 0.44, 0.04, 0.44, ivory, Math.PI / 2);
    s("ring", 0, 2.08, -0.76, 0.46, 0.46, 0.22, brass);
    box(0, 2.15, -0.747, 0.025, 0.16, 0.024, dark);
    box(0.05, 2.06, -0.746, 0.13, 0.026, 0.025, dark, -0.35);
    for (let i = 0; i < 4; i++)
      box(0, 0.089 + i * 0.05, -0.02 - i * 0.087, 1.78, 0.06, 0.115, ivory);
    s("drum", 0, 0.11, 1, 0.96, 0.12, 0.96, ivory);
    s("drum", 0, 0.18, 1, 0.82, 0.04, 0.82, mint);
    s("drum", 0, 0.32, 1, 0.13, 0.29, 0.13, ivory);
    s("orb", 0, 0.57, 1, 0.39, 0.39, 0.39, brass);
    plaza(1.65);
  } else if (hospital) {
    wing(-0.5, -0.64, 2.54, 1.28, 5);
    wing(1.2, -0.22, 1.18, 1.89, 3);
    wing(-0.59, 0.44, 2.34, 0.86, 2);
    box(-0.26, 1.46, 0.045, 0.76, 1.41, 0.14, trim);
    for (const [w, h] of [
      [0.5, 0.15],
      [0.15, 0.5],
    ])
      box(-0.26, 1.68, 0.136, w, h, 0.046, ivory);
    s("drum", -0.53, 2.38, -0.6, 1.26, 0.1, 1.26, "#446567");
    s("ring", -0.53, 2.44, -0.6, 1.06, 1.06, 0.25, brass, Math.PI / 2);
    for (const a of pair)
      box(-0.53 + a * 0.165, 2.45, -0.6, 0.078, 0.03, 0.59, ivory);
    box(-0.53, 2.45, -0.6, 0.31, 0.03, 0.08, ivory);
    box(-0.4, 0.57, 1.063, 1.34, 0.105, 0.49, red);
    for (const a of pair)
      box(-0.4 + a * 0.59, 0.312, 1.23, 0.052, 0.51, 0.052, ivory);
    for (const x of [0.92, 1.44]) {
      box(x, 0.231, 1.08, 0.346, 0.24, 0.59, ivory);
      box(x, 0.284, 1.347, 0.33, 0.114, 0.085, glass);
      box(x, 0.204, 1.09, 0.355, 0.041, 0.58, red);
      box(x, 0.377, 1.19, 0.21, 0.05, 0.058, "#488cea");
      for (const a of pair)
        for (const b of pair)
          s(
            "drum",
            x + a * 0.168,
            0.15,
            1.08 + b * 0.18,
            0.125,
            0.048,
            0.125,
            dark,
            0,
            Math.PI / 2,
          );
    }
  } else {
    wing(0, -0.35, 3.64, 2.6, 3);
    for (const a of pair) {
      wing(1.35 * a, 0.91, 0.95, 1.04, 2);
      for (let i = 0; i < 5; i++)
        box(
          a * (0.95 + 0.18 * i),
          0.74,
          1.46,
          0.09,
          1.38,
          0.075,
          [red, brass, jade, rose, glass][i],
        );
    }
    s("orb", 0, 1.37, -0.32, 2.4, 1.06, 1.91, "#73b9bf");
    for (let i = -2; i <= 2; i++)
      s(
        "ring",
        0,
        1.37,
        -0.32 + i * 0.31,
        2.4 * Math.sqrt(1 - ((i * 0.31) / 0.955) ** 2),
        1.09 * Math.sqrt(1 - ((i * 0.31) / 0.955) ** 2),
        0.37,
        ivory,
        0,
        0,
      );
    s("drum", 0, 0.75, 0.95, 1.74, 1.39, 1.74, "#46899b");
    for (let i = 0; i <= 12; i++) {
      const a = (i * Math.PI) / 12;
      box(
        0.872 * Math.cos(a),
        0.76,
        0.95 + 0.872 * Math.sin(a),
        0.034,
        1.42,
        0.035,
        ivory,
      );
    }
    for (const h of [0.53, 1, 1.47])
      s("drum", 0, h, 0.95, 1.843, 0.079, 1.843, ivory);
    box(0, 0.31, 1.821, 0.48, 0.44, 0.053, dark);
    for (const a of pair) box(0.12 * a, 0.31, 1.86, 0.212, 0.4, 0.028, mint);
    box(0, 1.72, 1.12, 0.6, 0.46, 0.17, red);
    s("ring", 0, 1.98, 1.12, 0.33, 0.35, 0.36, brass);
    for (const a of pair) box(a * 0.176, 1.72, 1.218, 0.052, 0.34, 0.04, brass);
    plaza(1.76);
  }
}
// Sculpted shop signs and rooftop features, in local coordinates.
export function details(k: Lot, h: number, b: Box, s: Shape) {
  const y = h + 0.26,
    z = 0.15;
  const ball = (x: number, dy: number, r: number, c: string, dz = 0) =>
    s("orb", x, y + dy, z + dz, r, r, r, c);
  const ring = (x: number, dy: number, r: number, c: string) =>
    s("ring", x, y + dy, z, r, r, r, c);
  const bar = (
    x: number,
    dy: number,
    w: number,
    height: number,
    c: string,
    a = 0,
  ) => b(x, y + dy, z, w, height, 0.052, c, a);
  const flag = (c: string) => {
    bar(-0.12, 0, 0.022, 0.52, wood);
    bar(0.023, 0.16, 0.27, 0.15, c);
  };
  function book() {
    for (const a of pair) {
      bar(a * 0.117, 0, 0.25, 0.147, ivory, 0.23 * a);
      bar(a * 0.117, -0.074, 0.26, 0.026, red, 0.23 * a);
    }
  }
  function wheels() {
    for (const a of pair) ring(a * 0.151, -0.11, 0.221, dark);
  }
  if (k !== "pool" && k !== "garden" && k !== "park") {
    b(0, h + 0.083, 0.163, 0.49, 0.049, 0.29, "#ede3cb");
    b(0, h + 0.138, 0.15, 0.057, 0.126, 0.06, dark);
  }
  switch (k) {
    case "ice":
      s("cone", 0, y + 0.045, z, 0.222, 0.43, 0.222, "#d48f36", Math.PI + 0.35);
      for (let i = 0; i < 3; i++)
        s(
          "drum",
          0,
          y - 0.034 + i * 0.074,
          z + 0.026 - i * 0.025,
          0.074 + 0.035 * i,
          0.017,
          0.074 + 0.035 * i,
          ivory,
          0.35,
        );
      ball(0, 0.26, 0.238, rose, -0.076);
      ball(-0.066, 0.388, 0.164, ivory, -0.109);
      ball(0.018, 0.464, 0.061, red, -0.1);
      break;
    case "barber":
      bar(0, 0.104, 0.55, 0.074, brass, -0.12);
      for (let i = -5; i <= 5; i++)
        bar(
          i * 0.047,
          -0.003 - i * 0.005,
          0.024,
          i === -5 ? 0.33 : 0.2,
          brass,
          -0.12,
        );
      for (const a of pair) {
        s("drum", a * 0.342, 0.69, 0.37, 0.054, 0.41, 0.054, ivory);
        for (let j = 0; j < 4; j++)
          s(
            "drum",
            a * 0.342,
            0.555 + j * 0.09,
            0.37,
            0.057,
            0.043,
            0.057,
            j % 2 ? red : glass,
          );
      }
      break;
    case "cafe":
      s("drum", 0, y, z, 0.305, 0.198, 0.305, ivory);
      s("drum", 0, y + 0.102, z, 0.254, 0.015, 0.254, "#6a3926");
      s("drum", 0, y - 0.113, z, 0.433, 0.04, 0.433, ivory);
      ring(0.16, 0.006, 0.147, ivory);
      for (const a of pair)
        bar(a * 0.052, 0.212, 0.016, 0.104, ivory, a * 0.23);
      break;
    case "police":
      s("roof", 0, y + 0.052, z, 0.569, 0.43, 0.144, "#204480", Math.PI);
      bar(0, 0.229, 0.4, 0.12, "#204480");
      s(
        "drum",
        0,
        y + 0.099,
        z + 0.052,
        0.303,
        0.041,
        0.303,
        "#265ba1",
        Math.PI / 2,
      );
      s("ring", 0, y + 0.1, z + 0.081, 0.302, 0.302, 0.16, brass);
      for (let j = 0; j < 3; j++)
        b(0, y + 0.1, z + 0.096, 0.212, 0.041, 0.041, brass, (j * Math.PI) / 3);
      for (const a of pair) {
        b(
          a * 0.151,
          0.55,
          0.389,
          0.29,
          0.041,
          0.065,
          a === 1 ? red : "#60b5ff",
        );
        b(a * 0.323, 0.297, 0.363, 0.056, 0.463, 0.071, "#294b73");
      }
      break;
    case "hotel":
      for (const side of pair)
        for (let i = 0; i < 4; i++) {
          const floor = 0.543 + i * 0.319;
          b(-0.088, floor, side * 0.369, 0.467, 0.031, 0.074, ivory);
          b(-0.088, floor + 0.089, side * 0.402, 0.467, 0.088, 0.014, glass);
        }

      b(0.33, h * 0.62, 0.395, 0.162, h * 0.79, 0.088, "#893648");
      for (const a of pair)
        b(0.33 + a * 0.084, h * 0.62, 0.399, 0.012, h * 0.8, 0.1, brass);
      for (let j = -2; j <= 2; j++) ball(j * 0.09, 0, 0.082, brass);
      break;
    case "market":
      wheels();
      bar(0, 0.047, 0.407, 0.183, jade);
      bar(-0.22, 0.078, 0.045, 0.31, dark, 0.31);
      for (let j = -2; j <= 2; j++) bar(j * 0.073, 0.05, 0.014, 0.137, ivory);
      break;
    case "pharmacy":
    case "clinic":
    case "vet":
      for (const [w, d] of [
        [0.3, 0.087],
        [0.087, 0.3],
      ])
        bar(0, 0, w, d, k === "pharmacy" ? "#20ae62" : red);
      if (k === "vet") {
        ball(0.2, 0.024, 0.121, wood);
        for (let j = -1; j <= 1; j++)
          ball(0.201 + 0.068 * j, 0.12 - Math.abs(j) * 0.039, 0.055, wood);
      }
      if (k === "clinic") ring(0, 0, 0.403, ivory);
      break;
    case "dental":
      for (const a of pair) {
        ball(a * 0.063, 0.086, 0.209, ivory);
        s(
          "cone",
          a * 0.073,
          y - 0.061,
          z,
          0.123,
          0.27,
          0.121,
          ivory,
          Math.PI,
          a * 0.15,
        );
      }
      break;
    case "ambulance":
      wheels();
      bar(0, 0.069, 0.48, 0.202, ivory);
      bar(0.167, 0.09, 0.103, 0.087, glass);
      bar(-0.059, 0.063, 0.122, 0.031, red);
      bar(-0.059, 0.063, 0.031, 0.122, red);
      bar(0.1, 0.202, 0.086, 0.055, red);
      break;
    case "flower":
      bar(0, -0.055, 0.024, 0.242, jade);
      for (let j = 0; j < 6; j++)
        ball(
          0.125 * Math.cos(j * 1.047),
          0.108 + 0.123 * Math.sin(j * 1.047),
          0.139,
          rose,
        );
      ball(0, 0.106, 0.135, brass, 0.051);
      break;
    case "book":
      book();
      break;
    case "library":
      for (let i = -3; i <= 3; i++)
        bar(
          i * 0.063,
          0,
          0.056,
          0.217 + (i % 3) * 0.038,
          [jade, red, brass, glass][(i + 3) & 3],
          i === 3 ? -0.18 : 0,
        );
      break;
    case "fashion":
      bar(0, 0.02, 0.236, 0.29, rose);
      for (const a of pair)
        bar(a * 0.134, 0.092, 0.127, 0.117, rose, -a * 0.54);
      ball(0, 0.169, 0.09, ivory);
      break;
    case "tech":
      bar(0, 0.04, 0.42, 0.26, dark);
      b(0, y + 0.04, z + 0.03, 0.373, 0.202, 0.014, mint);
      bar(0, -0.132, 0.26, 0.036, dark);
      break;
    case "furniture":
      bar(0, 0.03, 0.459, 0.223, jade);
      b(0, y - 0.055, z + 0.09, 0.413, 0.092, 0.213, mint);
      for (const a of pair) b(a * 0.212, y, z + 0.064, 0.076, 0.2, 0.226, jade);
      break;
    case "toy":
      ball(0, 0.03, 0.318, "#c48243");
      for (const a of pair) {
        ball(a * 0.13, 0.143, 0.127, wood);
        ball(a * 0.065, 0.052, 0.039, dark, 0.142);
      }
      ball(0, -0.012, 0.105, ivory, 0.131);
      break;
    case "bakery":
      s("orb", 0, y, z, 0.51, 0.242, 0.2, "#d78133");
      for (let j = -1; j <= 1; j++)
        b(j * 0.104, y + 0.037, z + 0.085, 0.026, 0.126, 0.043, ivory, -0.43);
      break;
    case "pizza":
      s("cone", 0, y, z, 0.4, 0.321, 0.22, brass, Math.PI);
      bar(0, 0.142, 0.429, 0.062, wood);
      for (let i = -1; i <= 1; i++)
        ball(0.084 * i, i === 0 ? -0.04 : 0.065, 0.066, red, 0.069);
      break;
    case "patisserie":
      s("drum", 0, y, z, 0.32, 0.16, 0.32, rose);
      s("drum", 0, y + 0.106, z, 0.227, 0.101, 0.227, ivory);
      ball(0, 0.197, 0.09, red);
      break;
    case "burger":
      for (let i = 0; i < 4; i++)
        s(
          "drum",
          0,
          y - 0.093 + i * 0.058,
          z,
          0.35,
          0.053,
          0.35,
          [brass, wood, jade, red][i],
        );
      s("orb", 0, y + 0.124, z, 0.361, 0.16, 0.361, brass);
      break;
    case "restaurant":
      ring(0, 0, 0.326, ivory);
      for (const a of pair) bar(0.216 * a, 0, 0.021, 0.329, brass);
      for (let i = -1; i <= 1; i++)
        bar(-0.215 + i * 0.029, 0.11, 0.013, 0.11, brass);
      ball(0.215, 0.102, 0.081, brass);
      break;
    case "bike":
      wheels();
      for (const a of pair) bar(a * 0.076, -0.052, 0.19, 0.026, red, a * -0.72);
      bar(0.136, 0, 0.024, 0.247, dark, 0.2);
      bar(0, 0.015, 0.279, 0.026, red);
      break;
    case "gym":
      bar(0, 0, 0.48, 0.043, dark);
      for (const a of pair) {
        bar(0.167 * a, 0, 0.073, 0.26, dark);
        bar(0.229 * a, 0, 0.043, 0.176, glass);
      }
      break;
    case "cinema":
      bar(0, 0, 0.466, 0.226, dark);
      bar(0, 0.148, 0.452, 0.062, ivory, 0.19);
      for (let j = -2; j <= 2; j++)
        bar(j * 0.084, 0.068, 0.04, 0.051, ivory, -0.31);
      for (let j = -4; j <= 4; j++)
        s("orb", j * 0.091, 0.486, 0.37, 0.031, 0.046, 0.032, brass);
      break;
    case "bank":
    case "fund":
      s("drum", 0, y, z, 0.32, 0.08, 0.32, brass, Math.PI / 2);
      ring(0, 0, 0.34, ivory);
      if (k === "fund")
        for (let i = 0; i < 3; i++)
          s("drum", -0.2, y - 0.108 + i * 0.047, z, 0.143, 0.039, 0.143, brass);
      else b(0, y, 0.201, 0.054, 0.239, 0.032, ivory);
      break;
    case "office":
      for (let j = -1; j <= 1; j++)
        bar(j * 0.104, 0.01 + j * 0.065, 0.087, 0.289 + j * 0.132, mint);
      for (const a of pair) b(0.35 * a, h / 2, 0.35, 0.027, h, 0.06, ivory);
      break;
    case "fire":
      s("cone", 0, y, z, 0.322, 0.361, 0.26, red, 0, -0.15);
      ball(0, -0.055, 0.165, brass, 0.074);
      for (let j = 0; j < 6; j++)
        b(-0.315, 0.14 + j * 0.105, 0.371, 0.104, 0.016, 0.033, ivory);
      break;
    case "guard":
      flag("#314e91");
      ball(0.013, 0.16, 0.085, brass, 0.033);
      break;
    case "rescue":
      ring(0, 0, 0.354, red);
      for (const a of pair) {
        bar(a * 0.171, 0, 0.055, 0.08, ivory);
        bar(0, a * 0.171, 0.08, 0.055, ivory);
      }
      break;
    case "nursery":
      for (let i = -1; i <= 1; i++) {
        bar(i * 0.139, -0.049, 0.122, 0.133, [red, brass, mint][i + 1]);
        s("roof", i * 0.139, y + 0.069, z, 0.177, 0.105, 0.153, red);
      }
      break;
    case "school":
      ring(0, 0, 0.302, ivory);
      bar(0.008, 0.06, 0.017, 0.145, dark);
      bar(0.053, 0.005, 0.12, 0.024, dark);
      break;
    case "middle":
      book();
      bar(0, 0.147, 0.309, 0.037, brass, 0.65);
      break;
    case "high":
      ball(0, 0.042, 0.244, mint);
      ring(0, 0.045, 0.31, brass);
      bar(0, 0.025, 0.418, 0.017, ivory, 0.38);
      break;
    case "museum":
      s("roof", 0, y + 0.097, z, 0.837, 0.263, 0.437, "#dbc29d");
      for (let j = -2; j <= 2; j++) bar(j * 0.091, -0.052, 0.047, 0.225, ivory);
      break;
    case "theatre":
      for (const a of pair) {
        ball(0.093 * a, 0.01, 0.201, a === 1 ? ivory : red);
        for (const i of pair)
          ball(0.093 * a + 0.037 * i, 0.043, 0.025, dark, 0.093);
      }
      break;
    case "sports":
      ball(0, 0.02, 0.327, "#ea8439");
      ring(0, 0.02, 0.337, dark);
      b(0, y + 0.02, z + 0.161, 0.281, 0.014, 0.014, dark);
      break;
    case "pool":
      for (const a of pair) {
        b(a * 0.205, 0.18, -0.38, 0.069, 0.14, 0.067, glass);
        b(a * 0.205, 0.262, -0.33, 0.101, 0.028, 0.232, ivory);
      }
      break;
    case "garden":
      for (let i = -3; i <= 3; i++)
        s(
          "orb",
          i * 0.117,
          0.19,
          0.406,
          0.105,
          0.123,
          0.091,
          i % 2 ? rose : brass,
        );
      break;
    case "park":
      s("drum", 0, 0.12, 0, 0.334, 0.065, 0.334, ivory);
      s("drum", 0, 0.156, 0, 0.291, 0.021, 0.291, mint);
      s("orb", 0, 0.245, 0, 0.083, 0.182, 0.083, mint);
      break;
  }
}
export function dwelling(
  k: Lot,
  h: number,
  w: number,
  d: number,
  b: Box,
  s: Shape,
) {
  const face = d / 2 + 0.046;
  function balcony(x: number, y: number, width: number, c: string) {
    b(x, y, face, width, 0.031, 0.167, ivory);
    b(x, y + 0.104, face + 0.078, width, 0.023, 0.023, c);
    for (let i = -2; i <= 2; i++)
      b(x + i * width * 0.218, y + 0.056, face + 0.078, 0.012, 0.109, 0.013, c);
  }
  function pot(x: number, y: number, z: number, c: string) {
    s("drum", x, y, z, 0.084, 0.069, 0.085, wood);
    s("orb", x, y + 0.068, z, 0.12, 0.112, 0.118, c);
  }
  switch (k) {
    case "house":
      b(-0.211, 0.174, 0.392, 0.238, 0.06, 0.059, wood);
      for (let i = -1; i <= 1; i++)
        s(
          "orb",
          -0.211 + i * 0.075,
          0.223,
          0.398,
          0.066,
          0.066,
          0.066,
          i ? rose : brass,
        );
      break;
    case "cabin":
      for (let i = 0; i < 3; i++)
        s(
          "drum",
          -0.222,
          0.114 + i * 0.069,
          0.319,
          0.079,
          0.254,
          0.078,
          wood,
          0,
          Math.PI / 2,
        );
      break;
    case "bungalow":
      for (const x of [-0.24, 0.24])
        b(x, 0.217, 0.392, 0.039, 0.348, 0.033, ivory);
      b(0, 0.393, 0.37, 0.65, 0.031, 0.182, jade);
      break;
    case "stone":
      for (let i = 0; i < 7; i++) {
        const a = (i * Math.PI) / 6;
        b(
          0.109 * Math.cos(a),
          0.287 + 0.109 * Math.sin(a),
          0.38,
          0.052,
          0.063,
          0.062,
          "#a48f79",
          a,
        );
      }
      break;
    case "family":
      balcony(0, 0.425, 0.63, wood);
      pot(0.25, 0.48, 0.39, jade);
      break;
    case "duplex":
      for (const x of [-0.176, 0.176]) {
        b(x, 0.204, 0.363, 0.113, 0.236, 0.037, x > 0 ? jade : wood);
        b(x, 0.347, 0.398, 0.165, 0.028, 0.139, ivory);
      }
      break;
    case "terrace":
      for (const x of [-0.31, 0, 0.31]) {
        b(x, 0.22, 0.344, 0.115, 0.269, 0.026, wood);
        b(x, 0.363, 0.372, 0.18, 0.033, 0.096, jade);
        b(x, 0.566, 0.321, 0.18, 0.22, 0.022, glass);
      }
      break;
    case "villa":
      for (let i = -3; i <= 3; i++)
        b(i * 0.084, 0.428, 0.37, 0.024, 0.041, 0.201, wood);
      for (const x of [-0.25, 0.25])
        b(x, 0.229, 0.448, 0.029, 0.39, 0.033, wood);
      break;
    case "mansion":
      for (let i = -2; i <= 2; i++)
        s("drum", i * 0.123, 0.452, 0.39, 0.055, 0.775, 0.057, ivory);
      s("roof", 0, 0.922, 0.381, 1.013, 0.224, 0.293, ivory);
      break;
    case "chalet":
      balcony(0, 0.403, w, wood);
      for (const x of [-0.17, 0.17])
        b(x, 0.305, 0.383, 0.029, 0.47, 0.021, red, x);
      break;
    case "loft":
      for (let i = -2; i <= 2; i++)
        b(i * 0.144, h / 2, 0.367, 0.024, h, 0.047, wood);
      b(0, h + 0.086, 0, 0.45, 0.153, 0.283, glass);
      break;
    case "flats":
      for (let i = 0.413; i < h - 0.18; i += 0.335)
        balcony(0.21, i, 0.32, dark);
      break;
    case "studio":
      for (let i = 0; i < 3; i++)
        balcony(i % 2 ? 0.163 : -0.163, 0.41 + i * 0.335, 0.323, jade);
      break;
    case "residence":
      for (let i = -2; i <= 2; i++) pot(i * 0.136, h + 0.091, 0.24, jade);
      b(0, h + 0.296, 0.22, 0.716, 0.028, 0.169, wood);
      for (const a of pair)
        b(a * 0.328, h + 0.17, 0.22, 0.02, 0.262, 0.025, wood);
      break;
    case "tower":
      b(0, h / 2, 0.364, 0.166, h, 0.039, glass);
      s("drum", 0.18, h + 0.37, -0.09, 0.024, 0.47, 0.028, dark);
      s("orb", 0.18, h + 0.61, -0.09, 0.057, 0.065, 0.057, red);
      break;
  }
}
