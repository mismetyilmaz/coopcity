import { limit } from "./world";
import { entry } from "./network";
import { service, home, building } from "./config";
import * as T from "three";
import { adjacent, key, type Board, type Point } from "./city";
import { tile } from "./world";
const crown = new T.DodecahedronGeometry(0.5, 1);
const cube = new T.BoxGeometry();
export function layer(scene: T.Scene, ghost = false) {
  const mat = new T.MeshStandardMaterial({
    transparent: ghost,
    opacity: ghost ? 0.78 : 1,
    depthTest: !ghost,
    depthWrite: !ghost,
  });
  const meshes: T.InstancedMesh[] = [];
  return (board: Board, points?: Point[], bad = false) => {
    const pieces: [T.Matrix4, string][] = [];
    const leaves: typeof pieces = [];
    const shade = bad ? "#fa3841" : "#24ee84";
    for (const p of points ?? Object.values(board)) {
      const piece = board[key(p)];
      const turn = piece && building(piece.kind) ? piece.turn : 0;
      const root = new T.Matrix4()
        .makeRotationY((turn * Math.PI) / 2)
        .setPosition(p.x, 0, p.z);
      function box(
        x: number,
        y: number,
        z: number,
        w: number,
        h: number,
        d: number,
        color: string,
        slant = 0,
      ) {
        const m = new T.Matrix4()
          .makeRotationZ(slant)
          .scale(new T.Vector3(w, h, d))
          .setPosition(x, y, z);
        pieces.push([m.premultiply(root), ghost ? shade : color]);
      }
      if (ghost)
        box(0, (tile(p.x, p.z)?.y ?? 0) + 0.04, 0, 0.97, 0.05, 0.97, shade);
      if (!piece || (bad && piece.kind !== "house")) continue;
      if (piece.kind === "road") {
        const asphalt = "#747577";
        if (p.x === limit && p.z === 0) {
          box(1.5, 0, 0, 2, 0.084, 0.74, asphalt);
          for (const a of [-1, 1])
            box(1.5, 0.02, a * 0.38, 2, 0.08, 0.04, "#dfd9c9");
          for (let i = 0; i < 4; i++)
            box(0.75 + i * 0.5, 0.046, 0, 0.23, 0.008, 0.034, "#fff2ce");
        }
        if (p.z === entry.z && p.x === entry.x) {
          for (const a of [-1, 1])
            box(0.04, 0.36, a * 0.407, 0.048, 0.72, 0.048, "#545555");
          box(0.04, 0.714, 0, 0.065, 0.265, 0.906, "#f6ecd5");
          box(0.04, 0.714, 0, 0.084, 0.218, 0.86, "#22695d");
          for (const a of [-1, 1]) {
            box(0.04, 0.714, a * 0.19, 0.093, 0.115, 0.024, "#fff9db");
            box(0.04, 0.77, a * 0.19, 0.094, 0.044, 0.074, "#fff9db");
          }
        }

        box(0, 0.021, 0, 0.74, 0.042, 0.74, asphalt);
        for (const n of adjacent(p)) {
          const k = board[key(n)]?.kind;
          const a = n.x - p.x,
            b = n.z - p.z;
          if (
            (n.x > limit && n.z === 0) ||
            k === "road" ||
            (k === "bridge" && a)
          ) {
            box(
              a * 0.435,
              0.021,
              b * 0.435,
              a ? 0.13 : 0.74,
              0.042,
              b ? 0.13 : 0.74,
              asphalt,
            );
            box(
              a * 0.32,
              0.046,
              b * 0.32,
              a ? 0.18 : 0.04,
              0.008,
              b ? 0.18 : 0.04,
              "#fff2ce",
            );
          } else
            box(
              a * 0.39,
              0.03,
              b * 0.39,
              a ? 0.055 : 0.82,
              0.06,
              b ? 0.055 : 0.82,
              "#ebd6ae",
            );
        }
      } else if (piece.kind === "bridge") {
        box(0, 0.005, 0, 1, 0.09, 0.8, "#995236");
        for (let i = -2; i <= 2; i++)
          box(i * 0.2, 0.063, 0, 0.19, 0.03, 0.8, "#e5ad6a");
        for (const side of [-0.38, 0.38]) {
          box(0, 0.31, side, 1, 0.06, 0.055, "#b85434");
          for (const x of [-0.25, 0.25])
            box(x, 0.07, side, 0.075, 0.54, 0.075, "#814932");
        }
      } else if (piece.kind === "park") {
        box(0, 0.04, 0, 0.96, 0.08, 0.96, "#78bc54");
        box(0, 0.09, 0, 0.2, 0.03, 0.94, "#f4d594");
        for (const a of [-1, 1]) {
          box(0.28 * a, 0.31, -0.19, 0.09, 0.5, 0.09, "#955632");
          const color = a === 1 ? "#f3967b" : "#499758";
          for (const i of [-1, 0, 1]) {
            const w = i === 0 ? 0.395 : 0.27;
            leaves.push([
              new T.Matrix4()
                .makeScale(w, w * 1.2, w)
                .setPosition(
                  0.28 * a + i * 0.093,
                  0.58 - Math.abs(i) * 0.095,
                  -0.21 + i * 0.077,
                )
                .premultiply(root),
              ghost ? shade : color,
            ]);
          }
          for (const i of [-1, 1])
            box(
              0.28 * a + 0.11 * i,
              0.135,
              0.26,
              0.025,
              0.11,
              0.092,
              "#604534",
            );
          for (let j = 0; j < 3; j++)
            box(
              0.28 * a,
              0.19,
              0.21 + j * 0.045,
              0.31,
              0.025,
              0.039,
              "#bb7948",
            );
          box(0.28 * a, 0.264, 0.2, 0.31, 0.093, 0.022, "#965132");
          for (let j = 0; j < 4; j++)
            leaves.push([
              new T.Matrix4()
                .makeScale(0.083, 0.078, 0.085)
                .setPosition(0.17 * a + j * a * 0.08, 0.117, 0.42)
                .premultiply(root),
              ghost ? shade : j % 2 ? "#ffbc44" : "#fff3db",
            ]);
        }
      } else if (service(piece.kind)) {
        const k = piece.kind;
        const color = {
          fire: "#d14a32",
          clinic: "#32a691",
          school: "#3379aa",
          library: "#9962a6",
        }[k];
        box(
          0,
          0.39,
          0,
          0.86,
          0.78,
          0.74,
          k === "school" ? "#ffd580" : "#ffeed2",
        );
        box(0, 0.8, 0, 0.95, 0.12, 0.82, color);
        box(0, 0.26, 0.38, 0.2, 0.5, 0.04, color);
        for (const s of [-1, 1]) {
          box(0.27 * s, 0.34, 0.38, 0.19, 0.25, 0.035, "#5692a7");
          box(0.437 * s, 0.4, 0, 0.025, 0.32, 0.52, "#5692a7");
        }
        for (const side of [-1, 1]) {
          box(0, 0.09, side * 0.378, 0.9, 0.12, 0.035, "#aa927b");
          box(0, 0.66, side * 0.375, 0.84, 0.127, 0.021, "#426479");
          for (let j = -3; j <= 3; j++)
            box(j * 0.12, 0.66, side * 0.395, 0.017, 0.15, 0.027, "#fff2dd");
          for (let j = -2; j <= 2; j++)
            box(side * 0.46, 0.404, j * 0.123, 0.023, 0.356, 0.018, "#fff5d9");
          box(side * 0.439, 0.645, 0, 0.027, 0.13, 0.52, "#466472");
          box(0, 0.55, side * 0.415, 0.88, 0.032, 0.11, color);
        }
        box(0, 0.06, 0.431, 0.45, 0.092, 0.129, "#e0cdb5");
        box(0, 0.865, 0, 0.845, 0.028, 0.723, "#8e9289");
        if (k === "clinic") {
          box(0, 1, 0, 0.13, 0.44, 0.13, "#dc4345");
          box(0, 1, 0, 0.44, 0.13, 0.13, "#dc4345");
        } else if (k === "fire") {
          box(0.23, 1, 0, 0.23, 0.45, 0.26, color);
          box(0.23, 1.26, 0, 0.2, 0.1, 0.2, "#ffbf34");
          box(0, 0.27, 0.41, 0.55, 0.54, 0.05, color);
          for (let i = 0; i < 4; i++)
            box(0, 0.1 + i * 0.12, 0.44, 0.5, 0.03, 0.02, "#ffd2a3");
        } else if (k === "school") {
          box(0, 1, 0, 0.05, 0.5, 0.05, "#755143");
          box(0.15, 1.18, 0, 0.3, 0.15, 0.05, "#f8553a");
        } else
          for (let j = 0; j < 5; j++)
            box(
              j * 0.12 - 0.24,
              0.98,
              0,
              0.1,
              0.26 + (j % 2) * 0.14,
              0.3,
              ["#ffa754", "#4ab99c", color][j % 3],
            );
      } else if (home(piece.kind)) {
        const flats = piece.kind === "flats",
          family = piece.kind === "family";
        const floors = flats
          ? piece.level + 3
          : family
            ? 2
            : piece.level === 1
              ? 1
              : 2;
        const variation = Math.abs(7 * p.x + 3 * p.z) % 4;
        const wall = flats
          ? "#efe3cb"
          : ["#f5e3be", "#f3d0aa", "#b7d7d1", "#f6e9d3"][variation];
        const roof = ["#ae4d36", "#405d69", "#96604b", "#bd623e"][variation];
        const w = flats ? 0.84 : family ? 0.77 : 0.66,
          d = flats ? 0.72 : 0.6;
        const h = floors * 0.335 + 0.07;
        box(0, 0.027, 0, 0.94, 0.05, 0.91, "#c8b99b");
        box(0, 0.075, 0, w + 0.04, 0.11, d + 0.04, "#a08b75");
        box(0, h / 2 + 0.05, 0, w, h - 0.1, d, wall);
        const glass = "#365461",
          trim = "#fff3d8";
        for (const side of [-1, 1]) {
          const front = side * (d / 2 + 0.009);
          for (let j = 0; j < floors; j++) {
            const y = 0.25 + j * 0.335;
            for (const sign of [-1, 1]) {
              const x = sign * w * 0.303;
              box(x, y, front, 0.154, 0.194, 0.023, trim);
              box(x, y, front + side * 0.015, 0.126, 0.162, 0.012, glass);
              box(x, y, front + side * 0.023, 0.012, 0.164, 0.009, trim);
              box(x, y - 0.103, front, 0.18, 0.021, 0.08, "#d3c1a2");
              if ((family || piece.level > 1) && !flats) {
                for (const a of [-1, 1])
                  box(x + 0.096 * a, y, front, 0.032, 0.19, 0.024, roof);
              }
              const edge = side * (w / 2 + 0.005);
              box(edge, y, sign * 0.145, 0.026, 0.18, 0.13, trim);
              box(
                edge + 0.014 * side,
                y,
                sign * 0.145,
                0.012,
                0.15,
                0.104,
                glass,
              );
            }
            if (j > 0) {
              box(0, y, front, 0.126, 0.2, 0.03, glass);
              if (flats || piece.level === 3 || family) {
                box(
                  0,
                  y - 0.13,
                  front + side * 0.045,
                  w * 0.86,
                  0.034,
                  0.134,
                  trim,
                );
                box(
                  0,
                  y - 0.032,
                  front + side * 0.104,
                  w * 0.86,
                  0.015,
                  0.015,
                  "#47565a",
                );
                for (let a = -3; a <= 3; a++)
                  box(
                    a * w * 0.138,
                    y - 0.084,
                    front + side * 0.104,
                    0.012,
                    0.106,
                    0.014,
                    "#47565a",
                  );
              }
            }
          }
          box(
            side * (w / 2 - 0.018),
            h / 2,
            d / 2 + 0.006,
            0.026,
            h,
            0.025,
            trim,
          );
          if (!flats) {
            box(side * 0.29, 0.116, 0.4, 0.23, 0.126, 0.112, "#488052");
            box(
              side * 0.27,
              0.187,
              0.4,
              0.08,
              0.036,
              0.07,
              piece.level > 1 ? "#ff9b76" : "#93b951",
            );
          }
        }
        box(0, 0.211, d / 2 + 0.015, 0.132, 0.26, 0.037, "#74432c");
        box(0, 0.255, d / 2 + 0.036, 0.079, 0.115, 0.01, "#9bc2c7");
        box(0, 0.071, d / 2 + 0.079, 0.22, 0.061, 0.12, "#e2d6bf");
        box(0, 0.357, d / 2 + 0.05, 0.22, 0.027, 0.125, roof);
        if (flats) {
          box(0, h, 0, w + 0.065, 0.045, d + 0.065, trim);
          box(0, h + 0.035, 0, w, 0.04, d, "#697577");
          box(0.18, h + 0.115, -0.09, 0.257, 0.15, 0.29, wall);
          for (let i = -1; i < 2; i++)
            box(-0.166, h + 0.075, i * 0.15, 0.23, 0.034, 0.123, "#304f66");
        } else {
          // A pitched roof with recessed gables, ridge cap and eaves.
          const pitch = 0.57;
          const half = w / 2 + 0.062;
          const rise = half * Math.tan(pitch);
          for (let i = 0; i < 12; i++)
            box(
              0,
              h + (i * rise) / 12,
              0,
              w * (1 - i / 12),
              rise / 12 + 0.006,
              d,
              wall,
            );
          for (const a of [-1, 1]) {
            box(
              (a * half) / 2,
              h + rise / 2,
              0,
              half / Math.cos(pitch) + 0.018,
              0.052,
              d + 0.134,
              roof,
              -a * pitch,
            );
            box(a * half, h - 0.016, 0, 0.032, 0.039, d + 0.133, "#66483e");
          }
          box(0, h + rise + 0.019, 0, 0.051, 0.042, d + 0.16, "#733f32");
          box(-0.19, h + rise - 0.025, -0.134, 0.09, 0.294, 0.108, "#aa6549");
          box(-0.19, h + rise + 0.125, -0.134, 0.113, 0.033, 0.14, "#66483e");
          if (piece.level > 1 || family) {
            for (let a = 0; a < (piece.level === 3 ? 3 : 2); a++)
              box(
                half * 0.48,
                h + rise * 0.52 + 0.04,
                -0.19 + a * 0.195,
                0.244,
                0.02,
                0.181,
                "#335570",
                -pitch,
              );
          }
        }
      }
    }
    for (const mesh of meshes) {
      scene.remove(mesh);
      mesh.dispose();
    }
    meshes.length = 0;
    function batch(geometry: T.BufferGeometry, parts: typeof pieces) {
      if (!parts.length) return;
      const mesh = new T.InstancedMesh(geometry, mat, parts.length);
      parts.forEach(([m, c], i) => {
        mesh.setMatrixAt(i, m);
        mesh.setColorAt(i, new T.Color(c));
      });
      mesh.castShadow = mesh.receiveShadow = !ghost;
      mesh.renderOrder = ghost ? 10 : 0;
      scene.add(mesh);
      meshes.push(mesh);
    }
    batch(cube, pieces);
    batch(crown, leaves);
  };
}
