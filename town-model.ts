import type { Box } from "./streets.ts";
import type { Shape } from "./landmarks.ts";
import { surface, type Cuts } from "./world.ts";
import { landfillLimit, type Government } from "./government.ts";
export function municipalModel(
  k: "office" | "hall" | "dump" | "yard",
  b: Box,
  s: Shape,
) {
  const cream = "#fff1cc",
    teal = "#216661",
    gold = "#f7b842",
    glass = "#365461",
    brick = "#cf7955";
  if (k === "office") {
    s("drum", 0, 0.05, 0, 1, 0.1, 1, "#af3d40");
    b(0, 0.34, 0, 0.74, 0.54, 0.59, cream);
    b(0, 0.64, 0, 0.84, 0.1, 0.69, "#ad4040");
    b(0, 0.72, 0, 0.68, 0.08, 0.53, "#e26149");
    for (const x of [-0.25, 0.25]) {
      b(x, 0.37, 0.3, 0.15, 0.21, 0.025, glass);
      b(x, 0.24, 0.32, 0.19, 0.04, 0.08, teal);
      b(x, 0.56, 0.36, 0.046, 0.92, 0.045, cream);
    }
    b(0, 0.27, 0.31, 0.18, 0.36, 0.04, teal);
    b(0, 0.57, 0.36, 0.63, 0.12, 0.14, teal);
    s("drum", 0, 0.78, 0, 0.18, 0.08, 0.18, gold);
    b(0.25, 1, 0.36, 0.025, 0.61, 0.025, cream);
    b(0.38, 1.17, 0.36, 0.25, 0.17, 0.02, "#ed4146");
    return;
  }
  if (k === "hall") {
    s("drum", 0, 0.045, 0, 1.11, 0.09, 1.11, "#d3c5a7");
    for (let i = 0; i < 3; i++)
      b(0, 0.107 + 0.04 * i, 0.355 - i * 0.046, 0.46, 0.04, 0.165, cream);
    b(0, 0.401, -0.045, 0.79, 0.61, 0.554, brick);
    for (const h of [0.172, 0.413, 0.705])
      b(0, h, -0.045, 0.844, 0.043, 0.603, cream);
    for (const a of [-1, 1]) {
      for (const y of [0.295, 0.554]) {
        for (let i = -1; i <= 1; i++)
          b(0.397 * a, y, i * 0.153 - 0.045, 0.021, 0.166, 0.087, glass);
        for (const x of [-0.304, -0.15, 0, 0.15, 0.304])
          b(x, y, 0.285 * a - 0.045, 0.09, 0.156, 0.025, glass);
      }
      b(a * 0.31, 0.212, 0.31, 0.172, 0.112, 0.092, teal);
    }
    b(0, 0.307, 0.256, 0.132, 0.23, 0.044, "#653f32");
    for (let i = 0; i < 4; i++)
      s("drum", (i - 1.5) * 0.12, 0.424, 0.321, 0.044, 0.49, 0.044, cream);
    b(0, 0.66, 0.302, 0.48, 0.05, 0.157, cream);
    s("roof", 0, 0.764, 0.298, 0.68, 0.18, 0.285, "#e9aa69");
    s("roof", 0, 0.814, -0.045, 1.27, 0.22, 0.91, teal);
    b(0, 0.956, -0.04, 0.27, 0.31, 0.27, cream);
    for (let i = 0; i < 4; i++) {
      const x = Math.sin((i * Math.PI) / 2),
        z = Math.cos((i * Math.PI) / 2);
      s(
        "orb",
        x * 0.137,
        0.993,
        z * 0.137,
        x ? 0.026 : 0.19,
        0.19,
        z ? 0.026 : 0.19,
        teal,
      );
      s(
        "orb",
        x * 0.149,
        0.993,
        z * 0.149,
        x ? 0.026 : 0.154,
        0.154,
        z ? 0.026 : 0.154,
        cream,
      );
      b(x * 0.166, 1.02, z * 0.166, 0.013, 0.062, 0.013, teal);
      b(
        x * 0.166 + 0.022 * z,
        0.993,
        z * 0.166 + 0.022 * x,
        z ? 0.052 : 0.012,
        0.012,
        x ? 0.052 : 0.012,
        teal,
      );
    }
    b(0, 1.131, -0.04, 0.322, 0.049, 0.322, gold);
    s("roof", 0, 1.257, -0.04, 0.495, 0.245, 0.495, teal);
    b(0, 1.46, -0.04, 0.018, 0.241, 0.018, cream);
    b(0.089, 1.519, -0.04, 0.18, 0.1, 0.02, "#d44b43");
    return;
  }
  if (k === "yard") return;
  b(0, 0.075, 0, 2.95, 0.13, 2.95, "#948c77");
  for (const a of [-1, 1]) {
    b(0, 0.225, 1.405 * a, 2.87, 0.18, 0.055, cream);
    b(1.4, 0.225, 0.712 * a, 0.055, 0.18, 1.45, cream);
    b(-1.4, 0.225, 1.02 * a, 0.055, 0.18, 0.78, cream);
    b(-1.4, 0.38, 0.62 * a, 0.087, 0.54, 0.087, gold);
  }
  b(-0.9, 0.365, 0.896, 0.702, 0.45, 0.658, cream);
  b(-0.9, 0.62, 0.896, 0.81, 0.098, 0.763, teal);
  b(-0.9, 0.412, 0.55, 0.54, 0.18, 0.026, glass);
  b(-1.27, 0.354, 0.896, 0.035, 0.347, 0.165, glass);
  for (let i = 0; i < 4; i++) {
    const x = (i % 2) * 0.71 + 0.136,
      z = Math.floor(i / 2) * 1.04 - 0.76;
    s("orb", x, 0.23, z, 0.91, 0.616, 0.88, i % 2 ? "#79705e" : "#796555");
    for (let j = 0; j < 7; j++)
      b(
        x + 0.27 * Math.sin(j * 2),
        0.523 - 0.015 * j,
        z + 0.26 * Math.cos(j * 2),
        0.16,
        0.13,
        0.19,
        ["#d3b688", "#645d53", "#adb39b"][j % 3],
        0.2,
        j,
      );
  }
  for (let i = 0; i < 3; i++) {
    const x = -1.13 + 0.317 * i;
    b(x, 0.32, -0.96, 0.283, 0.34, 0.54, [teal, gold, "#4783ae"][i]);
    b(x, 0.51, -0.96, 0.303, 0.042, 0.58, cream);
  }
  for (let i = 0; i < 4; i++)
    b(-1.246 + 0.22 * i, 0.152, 0, 0.139, 0.018, 0.04, cream);
}
export function trucks(g: Government, time: number, cuts: Cuts, box: Box) {
  if ((g.stored ?? 0) >= landfillLimit) return;
  const start = g.site === "north" ? -52 : -40,
    end = g.site === "south" ? 52 : 40;
  // Both traffic directions follow the outside of the island.
  const point = (a: number) => {
    const z = start + (end - start) * Math.abs((a % 2) - 1);
    const r = Math.abs(z),
      offset = cuts[0]?.hub
        ? Math.max(0.19, Math.sqrt(Math.max(0, 9 - z * z)))
        : r < 0.82
          ? Math.sqrt(1 - z * z)
          : Math.max(0.19, 0.572 - (r - 0.82) * 0.49);
    return { x: 10 + (a % 2 < 1 ? offset : -offset), z };
  };
  for (let i = 0; i < g.trucks; i++) {
    const a = time * 0.032 + (2 * i) / g.trucks,
      p = point(a),
      q = point(a + 0.0001);
    const yaw = Math.atan2(q.x - p.x, q.z - p.z),
      co = Math.cos(yaw),
      si = Math.sin(yaw);
    const h = surface(p.x, p.z, cuts) + 0.07;
    function part(
      x: number,
      y: number,
      z: number,
      w: number,
      height: number,
      d: number,
      color: string,
    ) {
      box(
        p.x + x * co + z * si,
        h + y,
        p.z + z * co - x * si,
        w,
        height,
        d,
        color,
        yaw,
      );
    }
    part(0, 0.087, -0.048, 0.145, 0.145, 0.24, "#35865b");
    part(0, 0.103, 0.121, 0.15, 0.129, 0.1, "#fff1d6");
    part(0, 0.125, 0.176, 0.131, 0.05, 0.013, "#35556a");
    part(0, 0.178, 0.115, 0.079, 0.022, 0.045, "#ff9d26");
    part(0, 0.169, -0.05, 0.151, 0.022, 0.22, "#91c24a");
    for (const x of [-0.071, 0.071])
      for (const z of [-0.094, 0.106])
        part(x, 0.03, z, 0.039, 0.062, 0.063, "#34383a");
  }
}
