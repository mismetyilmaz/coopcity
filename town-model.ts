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
    const roof = "#bc4836",
      ridge = "#e57646",
      stone = "#d7c5a5",
      wood = "#593f37";
    // Stone plinth, plaster walls and terracotta roof.
    b(0, 0.048, 0, 1.98, 0.096, 0.99, stone);
    b(0, 0.413, -0.035, 1.8, 0.67, 0.72, cream);
    b(0, 0.143, -0.035, 1.83, 0.105, 0.74, brick);
    b(0, 0.734, -0.035, 1.89, 0.064, 0.79, wood);
    for (const side of [-1, 1]) {
      b(
        0,
        0.867,
        -0.035 + side * 0.21,
        0.49,
        0.065,
        1.97,
        roof,
        side * 0.48,
        Math.PI / 2,
      );
      for (let i = -5; i <= 5; i++)
        b(
          i * 0.174,
          0.904,
          -0.035 + side * 0.21,
          0.48,
          0.012,
          0.018,
          ridge,
          side * 0.48,
          Math.PI / 2,
        );
      b(0, 0.792, -0.035 + side * 0.12, 1.86, 0.092, 0.24, roof);
    }
    b(0, 0.997, -0.035, 1.99, 0.072, 0.074, ridge);
    // Paired sash windows, painted shutters and sill planters.
    for (const side of [-1, 1]) {
      const z = side * 0.372 - 0.035;
      for (const x of [-0.705, -0.45, 0.45, 0.705]) {
        b(x, 0.439, z, 0.202, 0.36, 0.038, teal);
        b(x, 0.44, z + 0.021 * side, 0.154, 0.314, 0.018, glass);
        b(x, 0.49, z + 0.035 * side, 0.17, 0.022, 0.013, cream);
        b(x, 0.44, z + 0.035 * side, 0.014, 0.31, 0.014, cream);
        b(x, 0.258, z + 0.032 * side, 0.221, 0.038, 0.082, stone);
      }
      for (const x of [-0.58, 0.58]) {
        b(x, 0.239, z + 0.061 * side, 0.416, 0.072, 0.098, brick);
        b(x, 0.284, z + 0.061 * side, 0.39, 0.066, 0.091, "#47804a");
        for (const dx of [-0.13, 0, 0.13])
          s(
            "orb",
            x + dx,
            0.32,
            z + 0.065 * side,
            0.063,
            0.057,
            0.064,
            dx ? "#ff8871" : "#ffda73",
          );
      }
      b(side * 0.87, 0.435, -0.035, 0.07, 0.6, 0.75, stone);
      b(side * 0.91, 0.449, -0.035, 0.019, 0.327, 0.306, teal);
      b(side * 0.923, 0.451, -0.035, 0.018, 0.286, 0.26, glass);
      b(side * 0.94, 0.451, -0.035, 0.02, 0.288, 0.02, cream);
    }
    for (let i = 0; i < 3; i++)
      b(0, 0.098 + i * 0.032, 0.491 - i * 0.057, 0.53, 0.045, 0.082, cream);
    b(0, 0.36, 0.34, 0.345, 0.485, 0.055, wood);
    for (const side of [-1, 1]) {
      b(side * 0.077, 0.36, 0.374, 0.141, 0.42, 0.022, teal);
      b(side * 0.077, 0.426, 0.39, 0.108, 0.183, 0.01, glass);
      b(side * 0.032, 0.326, 0.397, 0.019, 0.044, 0.018, gold);
      s("drum", side * 0.296, 0.34, 0.43, 0.068, 0.5, 0.068, cream);
      b(side * 0.296, 0.151, 0.43, 0.098, 0.108, 0.103, stone);
      b(side * 0.296, 0.545, 0.43, 0.095, 0.052, 0.102, gold);
    }
    b(0, 0.626, 0.401, 0.81, 0.145, 0.17, teal);
    b(0, 0.55, -0.393, 0.8, 0.154, 0.042, teal);
    b(0, 0.716, 0.405, 0.844, 0.045, 0.216, gold);
    // Raised clock dormer and flagpole.
    b(0, 0.881, 0.286, 0.362, 0.316, 0.291, cream);
    s("roof", 0, 1.109, 0.286, 0.51, 0.197, 0.438, roof);
    s("drum", 0, 0.89, 0.438, 0.246, 0.03, 0.246, teal, Math.PI / 2);
    s("drum", 0, 0.89, 0.458, 0.2, 0.023, 0.2, cream, Math.PI / 2);
    b(0.03, 0.89, 0.474, 0.073, 0.015, 0.009, wood);
    b(0, 0.926, 0.474, 0.015, 0.083, 0.009, wood);
    b(-0.63, 1.105, 0.047, 0.022, 0.762, 0.022, cream);
    s("orb", -0.63, 1.499, 0.047, 0.052, 0.052, 0.052, gold);
    b(-0.491, 1.35, 0.047, 0.273, 0.173, 0.019, "#d72935");
    for (const side of [-1, 1]) {
      s(
        "drum",
        -0.525,
        1.35,
        0.047 + side * 0.012,
        0.105,
        0.008,
        0.105,
        cream,
        Math.PI / 2,
      );
      s(
        "drum",
        -0.506,
        1.35,
        0.047 + side * 0.017,
        0.084,
        0.008,
        0.084,
        "#d72935",
        Math.PI / 2,
      );
    }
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
    // Without a north-south axis, visit each spoke via the roundabout.
    const count = cuts[0]?.capacity ?? 8;
    if (cuts[0]?.hub && count % 4 !== 0) {
      const step = (2 * Math.PI) / count;
      const phase = a % 2;
      const angle = step * (Math.floor(a / 2) + Math.max(0, phase - 1.8) / 0.2);
      const radius = 3 + 40 * Math.min(phase, Math.max(0, 1.8 - phase));
      const lane = 0.19 * Math.max(-1, Math.min(1, (0.9 - phase) * 20)) * Math.min(1, (radius - 3) * 2);
      return {
        x: 10 + radius * Math.cos(angle) - lane * Math.sin(angle),
        z: radius * Math.sin(angle) + lane * Math.cos(angle),
      };
    }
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
