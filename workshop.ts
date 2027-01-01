import type { config } from "./config.ts";
import type { Box } from "./streets.ts";
import type { Shape } from "./landmarks.ts";

export function workshop(
  k: keyof typeof config.plants,
  b: Box,
  s: Shape,
  simple: boolean,
  insert?: import("./district.ts").Insert,
  seed = 0,
) {
  const cream = "#fff1cd",
    wood = "#935637",
    red = "#b24533",
    leaf = "#499246",
    gold = "#f4bd46",
    glass = "#305b69",
    metal = "#949897";
  const shed = (
    x: number,
    z: number,
    w: number,
    h: number,
    d: number,
    color: string,
    roof: string,
  ) => {
    b(x, h / 2 + 0.04, z, w, h, d, color);
    for (const a of [-1, 1])
      b(
        x + a * w * 0.255,
        h + 0.119,
        z,
        w * 0.57,
        0.06,
        d + 0.055,
        roof,
        -a * 0.46,
      );
    if (
      insert?.(
        "loading",
        x,
        0.04 + h * 0.45,
        z + d / 2 + 0.016,
        w * 0.52,
        h * 0.89,
        0,
      )
    ) {
      for (const a of [-1, 1])
        insert(
          "mill",
          x + a * w * 0.38,
          h * 0.64,
          z + d / 2 + 0.016,
          w * 0.21,
          h * 0.39,
          0,
        );
      return;
    }
    b(x, 0.18, z + d / 2, 0.112, 0.28, 0.02, wood);
    for (const a of [-1, 1]) {
      b(x + a * w * 0.31, h * 0.62, z + d / 2, 0.065, 0.14, 0.02, glass);
      b(
        x + a * w * 0.31,
        h * 0.62 - 0.075,
        z + d / 2,
        0.08,
        0.025,
        0.033,
        cream,
      );
    }
  };
  const tree = (x: number, z: number) => {
    b(x, 0.21, z, 0.035, 0.34, 0.05, wood);
    if (k === "timber")
      for (let i = 0; i < 3; i++)
        s(
          "cone",
          x,
          0.4 + i * 0.17,
          z,
          0.23 - i * 0.04,
          0.5,
          0.33 - i * 0.05,
          "#286349",
        );
    else {
      s("orb", x, 0.4, z, 0.21, 0.4, 0.28, leaf);
      for (const a of [-1, 1])
        s(
          "orb",
          x + 0.049 * a,
          0.39 + 0.05 * a,
          z + 0.106,
          0.045,
          0.07,
          0.06,
          "#ff7230",
        );
    }
  };
  const farm = ["pasture", "orchard", "wheat", "cotton", "timber"].includes(k);
  b(0, 0.047, 0, 0.976, 0.032, 0.96, farm ? "#93b756" : "#d8c8ac");
  if (farm) {
    shed(-0.278, -0.22, 0.32, 0.4, 0.35, red, "#664238");
    for (const z of [-0.44, 0.455]) {
      for (let i = 0; i < 7; i++)
        b(-0.435 + i * 0.145, 0.14, z, 0.018, 0.19, 0.022, cream);
      b(0, 0.175, z, 0.9, 0.04, 0.016, cream);
    }
    if (k === "wheat" || k === "cotton") {
      for (let i = 0; i < 6; i++) {
        const x = -0.4 + i * 0.156,
          d = i < 3 ? 0.335 : 0.76,
          z = i < 3 ? 0.23 : 0;
        b(x, 0.09, z, 0.139, 0.06, d, "#a5673e");
        b(
          x,
          0.151,
          z,
          0.105,
          0.12,
          d - 0.03,
          k === "cotton" ? leaf : "#ce8b25",
        );
        if (!simple)
          for (let j = 0; j < Math.floor(d * 10); j++)
            s(
              "orb",
              x,
              0.224,
              z - d / 2 + 0.085 + j * 0.098,
              0.09,
              0.116,
              0.096,
              k === "cotton" ? cream : gold,
            );
      }
    } else if (k === "pasture") {
      for (const [x, z] of [
        [0.18, -0.21],
        [0.3, 0.23],
        [-0.18, 0.22],
      ]) {
        b(x, 0.216, z, 0.2, 0.17, 0.115, cream);
        b(x, 0.245, z, 0.065, 0.115, 0.121, "#332e27");
        b(x - 0.094, 0.295, z, 0.086, 0.118, 0.12, "#332e27");
        b(x - 0.135, 0.254, z, 0.05, 0.05, 0.11, "#e49685");
        for (const a of [-1, 1])
          for (const c of [-1, 1])
            b(x + a * 0.062, 0.115, z + c * 0.035, 0.028, 0.119, 0.025, wood);
      }
    } else {
      for (const x of [0.07, 0.31])
        for (const z of [-0.29, 0.03, 0.316]) tree(x, z);
      for (const x of [-0.34, -0.21])
        for (let i = 0; i < 3; i++)
          s(
            "drum",
            x,
            0.12 + i * 0.097,
            0.205,
            0.077,
            0.33,
            0.104,
            k === "timber" ? wood : gold,
            Math.PI / 2,
          );
    }
    return;
  }
  if (k === "mill") {
    b(0, 0.06, 0, 0.94, 0.05, 0.94, "#94b765");
    b(0, 0.09, 0.33, 0.18, 0.02, 0.32, "#e4ca93");
    s("drum", 0, 0.53, -0.05, 0.46, 1, 0.46, cream);
    for (const y of [0.14, 0.66, 1.01])
      s("drum", 0, y, -0.05, 0.475, 0.046, 0.475, wood);
    for (const a of [-1, 1]) {
      b(0.23 * a, 0.5, -0.05, 0.02, 0.18, 0.08, glass);
      b(0.23 * a, 0.39, -0.05, 0.04, 0.03, 0.11, cream);
      b(0, 0.49, 0.177 * a - 0.05, 0.085, 0.16, 0.1, glass);
      for (let i = 0; i < 2; i++)
        s("drum", 0.328 * a, 0.178, i * 0.156 + 0.124, 0.13, 0.184, 0.13, gold);
    }

    s("cone", 0, 1.19, -0.05, 0.6, 0.4, 0.6, red);
    b(0, 0.25, 0.178, 0.12, 0.36, 0.04, wood);
    for (let i = 0; i < 4; i++) {
      const a = 0.45 + (i * Math.PI) / 2;
      b(
        Math.cos(a) * 0.22,
        0.88 + Math.sin(a) * 0.44,
        0.24,
        0.49,
        0.06,
        0.034,
        wood,
        a,
      );
      b(
        Math.cos(a) * 0.31,
        0.88 + Math.sin(a) * 0.62,
        0.23,
        0.26,
        0.155,
        0.025,
        gold,
        a,
      );
    }
    s("drum", 0, 0.88, 0.27, 0.09, 0.1, 0.1, red, Math.PI / 2);
    return;
  }
  const tint =
    k === "juice"
      ? "#e48f38"
      : k === "dairy"
        ? "#6ea5b4"
        : k === "textile"
          ? "#755957"
          : "#8f5940";
  const flat = k === "dairy" || k === "textile";
  if (flat) {
    b(
      -0.15,
      0.316,
      -0.108,
      0.55,
      0.567,
      0.56,
      k === "dairy" ? "#b3b8b2" : "#9f6952",
    );
    b(-0.15, 0.604, -0.108, 0.58, 0.031, 0.599, "#64696a");
    for (let i = 0; i < 4; i++) {
      const x = -0.36 + 0.142 * i;
      b(x, 0.668, -0.108, 0.145, 0.023, 0.579, "#898d89", -0.42);
      b(x - 0.065, 0.659, -0.108, 0.012, 0.079, 0.568, "#405f6b");
      b(x, 0.637, -0.108, 0.139, 0.049, 0.551, "#a7a7a1");
    }
    for (const a of [-1, 1])
      if (
        !insert?.("loading", -0.15 + a * 0.123, 0.229, 0.188, 0.213, 0.303, 0)
      )
        b(-0.15 + a * 0.123, 0.229, 0.185, 0.213, 0.303, 0.025, "#51595a");
  } else
    shed(
      -0.15,
      -0.108,
      0.55,
      0.56,
      0.56,
      "#9f6952",
      seed % 2 ? "#605552" : "#505557",
    );
  if (!simple) {
    for (const a of [-1, 1]) {
      for (let i = 0; i < 4; i++) {
        const z = -0.316 + i * 0.139;
        insert?.(
          "mill",
          -0.15 + a * 0.283,
          0.373,
          z,
          0.118,
          0.232,
          (a * Math.PI) / 2,
        );
        b(-0.15 + a * 0.28, 0.319, z - 0.065, 0.016, 0.53, 0.014, "#7f7066");
      }
      if (!flat)
        for (let j = -4; j <= 4; j++)
          b(
            -0.15 + a * 0.14,
            0.75,
            j * 0.066 - 0.108,
            0.32,
            0.013,
            0.008,
            "#939795",
            -a * 0.46,
          );
    }
    for (let j = 0; j < (flat ? 1 : 2); j++) {
      const x = -0.34 + j * 0.114,
        h = 0.91 + (seed % 5) * 0.084 + j * 0.19;
      s("drum", x, h / 2, -0.277, 0.069, h, 0.085, "#877366");
      for (let i = 0; i < 4; i++)
        s(
          "drum",
          x,
          h - i * 0.072,
          -0.277,
          0.073,
          0.04,
          0.088,
          i % 2 ? "#b0aaa5" : "#813d36",
        );
    }
    for (let i = 0; i < 9; i++)
      b(0.202, 0.14 + 0.065 * i, 0.123, 0.035, 0.007, 0.009, metal);
    b(0.19, 0.411, 0.119, 0.004, 0.58, 0.009, metal);
    b(0.219, 0.411, 0.119, 0.004, 0.58, 0.009, metal);
  }
  for (let i = 0; i < 3; i++) {
    const x = -0.32 + i * 0.17;
    if (k === "textile") {
      s("drum", x, 0.215, 0.31, 0.12, 0.28, 0.16, [red, glass, gold][i]);
      for (const y of [0.09, 0.35])
        s("drum", x, y, 0.31, 0.14, 0.035, 0.19, wood);
    } else if (k === "sawmill")
      for (let j = 0; j < 3; j++)
        b(
          x,
          0.1 + j * 0.082,
          0.31,
          0.154,
          0.063,
          0.18,
          j === 1 ? wood : "#ce9659",
        );
    else {
      b(x, 0.135, 0.32, 0.14, 0.15, 0.17, wood);
      for (const a of [-1, 1])
        s(
          "orb",
          x + a * 0.027,
          0.223,
          0.32,
          0.068,
          0.11,
          0.103,
          k === "juice" ? "#ff9025" : cream,
        );
    }
  }
  if (k === "sawmill") {
    shed(0.303, -0.089, 0.21, 0.38, 0.632, "#867360", "#6f7674");
    for (let i = 0; i < 6; i++)
      s(
        "drum",
        0.198 + 0.041 * i,
        0.173,
        0.32,
        0.047,
        0.234,
        0.047,
        "#976947",
        Math.PI / 2,
      );
  } else
    for (const z of [-0.24, 0.11]) {
      s("drum", 0.313, 0.395, z, 0.217, 0.67, 0.31, metal);
      s("orb", 0.313, 0.73, z, 0.213, 0.17, 0.31, cream);
      s("drum", 0.313, 0.51, z, 0.221, 0.14, 0.315, tint);
    }

  if (k === "juice") tree(0.34, 0.326);
  if (k === "dairy")
    for (const a of [-1, 1])
      b(
        -0.15,
        0.77,
        0.182,
        0.067,
        0.23,
        0.055,
        "#4183aa",
        (((a * Math.PI) / 2) * (a + 1)) / 2,
      );
}
