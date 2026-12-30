import type { Decor } from "./config.ts";
import type { Box } from "./streets.ts";
import type { Shape } from "./landmarks.ts";

export function ornament(k: Decor, b: Box, s: Shape, seed: number) {
  const wood = "#985936",
    honey = "#db9e5c",
    iron = "#334d51",
    white = "#fff1d5",
    stone = "#b4aca0",
    red = "#cb513c",
    blue = "#4ec4d2",
    gold = "#ffca50";
  const pole = (x: number, z: number, h: number, w = 0.055, c = iron) =>
    s("drum", x, h / 2, z, w, h, w, c);
  const disk = (y: number, w: number, h: number, c: string) =>
    s("drum", 0, y, 0, w, h, w, c);
  const ball = (x: number, y: number, z: number, w: number, c: string) =>
    s("orb", x, y, z, w, w, w, c);
  const sides = [-1, 1];
  switch (k) {
    case "stop":
      b(0,.035,0,.9,.07,.48,stone)
      for(const x of [-.32,.32])pole(x,-.13,.68,.045)
      b(0,.36,-.14,.62,.42,.03,"#9dcacb")
      b(0,.7,0,.8,.065,.45,"#218679")
      b(0,.21,.04,.61,.055,.16,honey)
      for(const x of [-.24,.24])b(x,.13,.04,.045,.18,.08,iron)
      pole(.4,.17,.74,.026)
      b(.4,.69,.17,.13,.15,.045,blue)
      b(.4,.69,.198,.085,.063,.02,white)
      return
    case "forest":
    case "cherry":
    case "pine":
    case "oak":
    case "palm": {
      const pine = k === "pine" || (k === "forest" && seed % 2 === 0);
      const h = 0.84 + (seed % 7) * 0.047;
      pole(0, 0, h, 0.115, wood);
      if (pine) {
        for (let i = 0; i < 3; i++)
          s(
            "cone",
            0,
            h * (0.58 + 0.27 * i),
            0,
            0.86 - 0.17 * i,
            h * 0.72,
            0.86 - 0.17 * i,
            ["#1e5a48", "#317355", "#529162"][i],
          );
      } else if (k === "palm") {
        for (let i = 0; i < 8; i++) {
          const a = (i * Math.PI) / 4;
          b(
            Math.cos(a) * 0.21,
            h,
            -Math.sin(a) * 0.21,
            0.52,
            0.06,
            0.14,
            i % 2 ? "#4d964a" : "#72ad51",
            -0.28,
            a,
          );
        }
        for (const i of sides) ball(i * 0.07, h - 0.11, 0.07, 0.14, wood);
      } else {
        const colors =
          k === "cherry"
            ? ["#ed92a0", "#ffb5b3", "#ffd0bc"]
            : ["#4e8a46", "#74a944", "#96c457"];
        for (let i = 0; i < 5; i++)
          ball(
            Math.cos(i * 2.4) * 0.19,
            h * (0.65 + i * 0.095),
            Math.sin(i * 2.4) * 0.18,
            0.53,
            colors[(seed + i) % 3],
          );
      }
      break;
    }
    case "flowers":
    case "bush":
      for (let i = 0; i < 7; i++) {
        const x = Math.cos(i * 2.4) * Math.sqrt(i) * 0.14,
          z = Math.sin(i * 2.4) * Math.sqrt(i) * 0.14;
        ball(
          x,
          0.105,
          z,
          k === "flowers" ? 0.21 : 0.31,
          i % 2 ? "#40864b" : "#719f3b",
        );
        if (k === "flowers")
          ball(x, 0.225, z, 0.114, [gold, "#fe8172", white, "#bb81d5"][i % 4]);
      }
      break;
    case "bench":
    case "sunbed":
      for (const a of sides) {
        b(a * 0.26, 0.115, 0, 0.046, 0.23, 0.32, iron);
        b(a * 0.26, 0.29, -0.12, 0.042, 0.32, 0.04, iron);
      }
      for (let i = 0; i < 4; i++) {
        const c = k === "bench" ? honey : i % 2 ? white : blue;
        b(0, 0.215, -0.09 + i * 0.08, 0.71, 0.036, 0.073, c);
        if (i < 2) b(0, 0.33 + i * 0.09, -0.12, 0.71, 0.078, 0.036, c);
      }
      break;
    case "lamp":
      disk(0.09, 0.15, 0.18, iron);
      pole(0, 0, 1.03);
      disk(0.92, 0.26, 0.055, iron);
      disk(1.06, 0.19, 0.24, "#ffe49a");
      s("roof", 0, 1.25, 0, 0.44, 0.15, 0.44, iron);
      ball(0, 1.35, 0, 0.075, gold);
      break;
    case "bin":
      disk(0.19, 0.31, 0.38, "#34685d");
      disk(0.4, 0.345, 0.06, iron);
      disk(0.436, 0.19, 0.02, "#172c30");
      b(0, 0.22, 0.154, 0.13, 0.088, 0.02, white);
      break;
    case "sign":
    case "flag":
      pole(0, 0, 1.12);
      ball(0, 1.14, 0, 0.084, gold);
      if (k === "flag") {
        b(0.19, 0.91, 0, 0.38, 0.27, 0.032, red);
        b(0.37, 0.88, 0.026, 0.17, 0.26, 0.03, "#e76843");
      } else
        for (const i of sides) {
          b(
            i * 0.065,
            0.81 + i * 0.1,
            0.05,
            0.55,
            0.16,
            0.06,
            i > 0 ? "#337566" : wood,
          );
          b(i * 0.15, 0.81 + i * 0.1, 0.085, 0.23, 0.027, 0.008, white);
        }
      break;
    case "square":
    case "fountain":
    case "statue":
    case "monument":
    case "clock":
      b(0, 0.025, 0, 0.99, 0.065, 0.99, "#e1ceac");
      for (const a of sides)
        for (const j of sides)
          b(0.29 * a, 0.062, 0.29 * j, 0.34, 0.015, 0.34, "#c69977", 0, 0.785);
      if (k === "square") {
        disk(0.075, 0.45, 0.03, "#ad765c");
        disk(0.1, 0.32, 0.03, white);
        break;
      }
      if (k === "fountain") {
        disk(0.14, 0.91, 0.16, stone);
        disk(0.225, 0.81, 0.034, blue);
        disk(0.33, 0.14, 0.36, white);
        disk(0.51, 0.49, 0.08, stone);
        disk(0.56, 0.43, 0.028, blue);
        for (let i = 0; i < 6; i++)
          b(0, 0.38, 0, 0.024, 0.31, 0.52, "#a4edf1", 0, i * 0.52);
        disk(0.65, 0.065, 0.2, blue);
        ball(0, 0.78, 0, 0.13, "#9be1e6");
        break;
      }
      b(0, 0.165, 0, 0.54, 0.21, 0.54, stone);
      b(0, 0.305, 0, 0.43, 0.1, 0.43, white);
      if (k === "statue") {
        s("cone", 0, 0.68, 0, 0.35, 0.76, 0.35, "#478377");
        ball(0, 1.03, 0, 0.23, "#488274");
        b(0.15, 0.79, 0, 0.32, 0.07, 0.08, "#427968", 0.6);
      }
      if (k === "monument") {
        b(0, 0.77, 0, 0.26, 0.85, 0.26, stone);
        s("roof", 0, 1.33, 0, 0.37, 0.28, 0.37, gold);
        b(0, 0.57, 0.14, 0.18, 0.18, 0.02, gold);
      }
      if (k === "clock") {
        b(0, 0.9, 0, 0.39, 1.14, 0.39, "#b86a48");
        for (const i of sides) {
          s("drum", 0, 1.25, i * 0.21, 0.31, 0.04, 0.31, white, Math.PI / 2);
          b(0, 1.31, i * 0.235, 0.021, 0.12, 0.01, iron);
          b(0.04, 1.25, i * 0.236, 0.09, 0.021, 0.01, iron);
        }
        s("roof", 0, 1.68, 0, 0.8, 0.48, 0.8, "#367068");
        ball(0, 1.95, 0, 0.1, gold);
      }
      break;
    case "gazebo":
      disk(0.09, 0.9, 0.16, honey);
      for (const a of sides)
        for (const j of sides) pole(a * 0.28, j * 0.28, 0.82, 0.06, wood);
      s("roof", 0, 1, 0, 1.31, 0.42, 1.31, "#417b72");
      break;
    case "play":
      for (const a of sides) {
        pole(0.33 * a, 0, 0.73, 0.055, red);
        b(0.135 * a, 0.46, 0, 0.018, 0.47, 0.018, iron);
      }
      b(0, 0.75, 0, 0.82, 0.062, 0.065, gold);
      b(0, 0.22, 0, 0.34, 0.05, 0.19, blue);
      break;
    case "umbrella":
      pole(0, 0, 0.81, 0.04, wood);
      s("cone", 0, 0.85, 0, 0.94, 0.29, 0.94, red);
      disk(0.704, 0.94, 0.049, white);
      ball(0, 1, 0, 0.075, white);
      break;
    case "beacon":
      for (let i = 0; i < 6; i++)
        disk(0.11 + i * 0.21, 0.49 - i * 0.04, 0.215, i % 2 ? white : red);
      disk(1.29, 0.47, 0.06, iron);
      disk(1.42, 0.25, 0.23, gold);
      s("cone", 0, 1.65, 0, 0.48, 0.24, 0.48, red);
      break;
    case "pier":
      for (let i = 0; i < 10; i++)
        b(
          0,
          0.12,
          -0.33 + i * 0.11,
          0.62,
          0.063,
          0.104,
          i % 2 ? honey : "#c48752",
        );
      for (const a of sides)
        for (let j = 0; j < 3; j++)
          b(0.28 * a, 0.02, -0.3 + j * 0.47, 0.066, 0.65, 0.066, wood);
      break;
    case "fence":
      for (const a of sides) b(0, 0.245 + a * 0.095, 0, 1, 0.065, 0.045, honey);
      for (let i = -2; i <= 2; i++)
        b(0.2 * i, 0.24, 0, 0.094, 0.48, 0.061, white);
      break;
    case "wall":
      for (let j = 0; j < 3; j++)
        for (let i = -1; i <= 1; i++)
          b(
            0.33 * i,
            0.075 + 0.15 * j,
            0,
            0.319,
            0.143,
            0.22,
            (i + j) % 2 ? stone : "#9e9486",
          );
      break;
    case "path":
      b(0, 0.024, 0, 1, 0.055, 0.55, "#ba9969");
      for (let i = -1; i <= 1; i++)
        b(i * 0.333, 0.059, 0, 0.308, 0.035, 0.48, "#ead9b5");
  }
}
