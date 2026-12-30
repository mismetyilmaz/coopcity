import type { Project } from "./config.ts";
import type { Box } from "./streets.ts";
import type { Shape } from "./landmarks.ts";
export function monument(k: Project, b: Box, s: Shape) {
  const jade = "#206b60",
    mint = "#77bbac",
    white = "#fff2d6",
    glass = "#386582",
    red = "#cd5540",
    gold = "#f6bc54",
    steel = "#4b575e",
    stone = "#e8cc9f",
    grass = "#84b84e";
  const pair = [-1, 1];
  const tree = (x: number, z: number) => {
    b(x, 0.27, z, 0.1, 0.45, 0.1, "#966345");
    s("orb", x, 0.63, z, 0.5, 0.61, 0.51, "#52904b");
  };
  if (k === "plaza" || k === "commons") {
    const park = k === "commons",
      w = park ? 3.95 : 2.95;
    b(0, 0.05, 0, w, 0.05, 2.95, park ? grass : stone);
    for (const a of pair) {
      b(0, 0.087, 0, w, 0.025, 0.245, white, 0, a * 0.64);
      for (const d of pair) {
        tree(a * (w / 2 - 0.36), d * 1.07);
        b(0.77 * a, 0.15, d * 0.45, 0.36, 0.12, 0.11, "#975738");
        if (park) tree(a * 1.44, d * 0.41);
      }
    }
    if (park) {
      s("orb", -0.35, 0.105, 0, 1.35, 0.06, 1.5, "#50bccc");
      for (const x of [-0.58, -0.32, -0.06])
        b(x, 0.184, 0, 0.246, 0.095, 0.42, "#af7748");
      for (const a of pair)
        for (const d of pair)
          b(0.94 + a * 0.32, 0.445, 0.32 * d, 0.065, 0.77, 0.065, white);
      s("roof", 0.94, 1, 0, 1.36, 0.42, 1.36, jade);
    } else {
      for (const [y, w, c] of [
        [0.16, 1.35, white],
        [0.24, 1.2, "#52bbd0"],
        [0.33, 0.73, white],
        [0.4, 0.61, "#6ed5e9"],
        [0.51, 0.29, white],
      ] as const)
        s("drum", 0, y, 0, w, 0.13, w, c);
      s("orb", 0, 0.82, 0, 0.44, 0.49, 0.44, gold);
      for (let i = 0; i < 12; i++)
        s(
          "orb",
          0.495 * Math.cos(i * 0.524),
          0.48,
          0.495 * Math.sin(i * 0.524),
          0.062,
          0.35,
          0.062,
          "#b0eef3",
        );
    }
  } else if (k === "stadium") {
    b(0, 0.069, 0, 3.92, 0.07, 3.92, jade);
    for (let i = 0; i < 10; i++)
      b(
        0,
        0.12,
        (i - 4.5) * 0.278,
        1.79,
        0.03,
        0.278,
        i % 2 ? "#6ab458" : "#75bf5a",
      );
    b(0, 0.15, 0, 1.8, 0.01, 0.03, white);
    s("ring", 0, 0.15, 0, 0.58, 0.58, 0.16, white, Math.PI / 2);
    for (const a of pair) {
      b(0.89 * a, 0.15, 0, 0.03, 0.02, 2.8, white);
      b(0, 0.15, a * 1.38, 1.8, 0.02, 0.03, white);
      b(0, 0.28, a * 1.36, 0.58, 0.255, 0.055, white);
      for (let i = 0; i < 5; i++) {
        b(
          a * (1.02 + 0.18 * i),
          0.2 + i * 0.067,
          0,
          0.2,
          0.23 + i * 0.15,
          3.51,
          i % 2 ? white : jade,
        );
        b(
          0,
          0.19 + i * 0.044,
          a * (1.48 + 0.094 * i),
          1.9,
          0.17 + i * 0.1,
          0.1,
          i % 2 ? red : white,
        );
      }
      b(a * 1.64, 1.1, 0, 0.61, 0.075, 3.78, white, a * 0.16);
      for (const d of pair) {
        b(a * 1.8, 1.13, d * 1.73, 0.065, 1.98, 0.065, steel);
        b(a * 1.8, 2.08, d * 1.73, 0.38, 0.23, 0.12, "#ffdf95");
      }
    }
  } else if (k === "station") {
    for (const z of [-1.15, -0.42]) {
      for (let i = -12; i <= 12; i++)
        b(i * 0.195, 0.085, z, 0.08, 0.06, 0.47, "#996641");
      for (const d of pair) b(0, 0.15, z + d * 0.145, 4.92, 0.08, 0.05, steel);
    }
    for (const x of [-1.52, 0, 1.52]) {
      b(x, 0.45, -1.15, 1.45, 0.54, 0.53, red);
      b(x, 0.53, -1.15, 1.47, 0.19, 0.55, glass);
      b(x, 0.75, -1.15, 1.46, 0.09, 0.53, white);
    }
    b(0, 0.52, 0.64, 4.48, 0.93, 1.23, "#dc935f");
    for (let i = -4; i <= 4; i++)
      b(i * 0.477, 0.49, 1.263, 0.34, 0.68, 0.04, glass);
    for (const d of pair)
      b(0, 1.1, 0.64 + 0.32 * d, 4.71, 0.13, 0.79, jade, 0, 0);
    b(0, 0.95, 0.83, 1.01, 1.86, 0.97, stone);
    s("roof", 0, 2.09, 0.83, 1.73, 0.52, 1.73, jade);
    s("drum", 0, 1.5, 1.35, 0.56, 0.09, 0.56, white, Math.PI / 2);
    b(0, 1.59, 1.41, 0.035, 0.21, 0.03, steel);
    b(0.086, 1.5, 1.41, 0.19, 0.038, 0.03, steel);
  } else if (k === "airport") {
    b(0, 0.07, -1.04, 5.9, 0.065, 1.23, steel);
    for (let i = -6; i <= 6; i++)
      b(i * 0.43, 0.11, -1.04, 0.23, 0.012, 0.041, white);
    for (const d of pair)
      for (let i = -3; i <= 3; i++)
        b(d * 2.63, 0.11, -1.04 + i * 0.136, 0.35, 0.012, 0.058, white);
    b(0.55, 0.43, 1, 4.21, 0.8, 1.26, glass);
    b(0.55, 0.88, 1, 4.42, 0.12, 1.45, white);
    for (let i = -3; i <= 4; i++)
      b(0.28 + i * 0.52, 0.47, 1.65, 0.07, 0.81, 0.09, white);
    s("drum", -2.08, 1.03, 1, 0.44, 2, 0.44, white);
    s("drum", -2.08, 2.02, 1, 0.86, 0.47, 0.86, glass);
    s("drum", -2.08, 2.31, 1, 0.95, 0.12, 0.95, red);
    s("orb", 0, 0.37, -1.04, 2.45, 0.41, 0.44, white);
    b(-0.23, 0.36, -1.04, 0.39, 0.105, 1.89, white);
    b(-0.88, 0.56, -1.04, 0.37, 0.49, 0.092, jade, -0.33);
    b(-0.89, 0.4, -1.04, 0.26, 0.08, 0.84, jade);
    for (const d of pair)
      s(
        "drum",
        0,
        0.29,
        -1.04 + d * 0.53,
        0.17,
        0.44,
        0.17,
        red,
        0,
        Math.PI / 2,
      );
  }
}
