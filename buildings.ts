import { municipalModel } from "./town-model.ts";
import { signature } from "./signature.ts";
import { scaffold } from "./worksite.ts";
import { railway } from "./rail-model.ts";
import { isTrack, trackFor } from "./rail.ts";
import { colors as busColors } from "./transit.ts";
import { doorway } from "./tunnels.ts";
import { rise, portal, roadSurface } from "./viaduct.ts";
import { joint } from "./config.ts";
import { monument } from "./monuments.ts";
import { ornament } from "./decorations.ts";
import { center, sizes, squares } from "./plots.ts";
import {
  details,
  landmark,
  dwelling,
  type Form,
  type Shape,
} from "./landmarks.ts";
import { shopSigns } from "./signs.ts";
import { commercial, houseStyles } from "./architecture.ts";
import {
  pavement,
  asphaltColor,
  cycleColor,
  walkColor,
  links,
} from "./streets.ts";
import { elevation, type Cuts } from "./world.ts";
import { workshop } from "./workshop.ts";
import { plant, shop } from "./config.ts";

import { entry, frontage } from "./network.ts";
import { service, home, building } from "./config.ts";
import * as T from "three";
import { adjacent, key, type Board, type Point } from "./city.ts";
import { tile } from "./world.ts";
export const windowGlass = new T.MeshStandardMaterial({
  color: "#365461",
  emissive: "#ffbe62",
  emissiveIntensity: 0,
});
const smallCrown = new T.DodecahedronGeometry(0.5, 0);
const crown = new T.DodecahedronGeometry(0.5, 1);
const forms = {
  orb: crown,
  ring: new T.TorusGeometry(0.45, 0.05, 6, 20),
  drum: new T.CylinderGeometry(0.5, 0.5, 1, 16),
  cone: new T.ConeGeometry(0.5, 1, 14),
  roof: new T.ConeGeometry(0.5, 1, 4).rotateY(Math.PI / 4),
};
const cube = new T.BoxGeometry();
const shapes = new Map<number, T.BoxGeometry>();
function roadBox(w: number, d: number, steps: number) {
  const nx = Math.ceil(w * steps),
    nz = Math.ceil(d * steps),
    id = nx * 100 + nz;
  if (!shapes.has(id)) shapes.set(id, new T.BoxGeometry(1, 1, 1, nx, 1, nz));
  return shapes.get(id)!;
}
export function layer(scene: T.Scene, ghost = false, highlight = false) {
  const mat = new T.MeshStandardMaterial({
    transparent: ghost,
    opacity: ghost ? 0.78 : 1,
    depthTest: highlight || !ghost,
    depthWrite: !ghost,
  });
  const roadMat = mat.clone();
  roadMat.vertexColors = true;
  let roads: T.Mesh | undefined;
  const lettering = ghost ? null : shopSigns(scene);
  const meshes: T.InstancedMesh[] = [];
  return (
    board: Board,
    points?: Point[],
    bad = false,
    cuts: Cuts = [],
    simple = false,
    moods?: ReadonlyMap<Point, { happy: number }>,
    stages?: ReadonlyMap<string, number>,
  ) => {
    if (roads) {
      scene.remove(roads);
      roads.geometry.dispose();
      roads = undefined;
    }
    const vertices: number[] = [],
      tints: number[] = [],
      indices: number[] = [];
    const pieces: [T.Matrix4, string][] = [];
    const windows: typeof pieces = [];
    const leaves: typeof pieces = [];
    const extra: Record<Form, typeof pieces> = {
      orb: leaves,
      ring: [],
      drum: [],
      cone: [],
      roof: [],
    };
    const shade = bad ? "#fa3841" : "#24ee84";
    for (const p of points ?? Object.values(board)) {
      const piece =
        "deck" in p && p.deck
          ? (p as import("./city.ts").Piece)
          : board[key(p)];
      const deck = piece?.deck;
      const turn =
        piece?.axis === "z"
          ? 1
          : piece?.kind === "decor"
            ? piece.turn
            : piece && building(piece.kind)
              ? piece.plot
                ? piece.turn
                : frontage(board, piece, piece.turn)
              : 0;
      let mouth = false;
      const height = (x: number, z: number) =>
        mouth
          ? Math.max(0, elevation(x, z, cuts))
          : roadSurface(deck, x, z, cuts);
      const base = height(p.x, p.z);
      const origin = piece ? center(piece) : p;
      const [width, depth] =
        piece?.plot && building(piece.kind) ? sizes[piece.kind] : [1, 1];
      const samples =
        piece && building(piece.kind)
          ? squares(piece).flatMap((q) =>
              [-0.49, 0, 0.49].flatMap((a) =>
                [-0.49, 0, 0.49].map((b) => height(q.x + a, q.z + b)),
              ),
            )
          : [base];
      const pad = Math.max(...samples);
      const root = new T.Matrix4()
        .makeRotationY((turn * Math.PI) / 2)
        .setPosition(origin.x, piece?.kind === "bridge" ? 0 : pad, origin.z);
      const shape: Shape = (kind, x, y, z, w, h, d, c, rx = 0, rz = 0) => {
        if (simple && (kind === "ring" || Math.max(w, h, d) < 0.18)) return;
        const m = new T.Matrix4()
          .makeRotationFromEuler(new T.Euler(rx, 0, rz))
          .scale(new T.Vector3(w, h, d))
          .setPosition(x, y, z)
          .premultiply(root);
        extra[kind].push([m, ghost ? shade : c]);
      };
      // Sample in world coordinates so adjoining tiles share a continuous surface.
      const bend =
        (piece?.kind === "road" || isTrack(piece?.decor)) &&
        (!!deck?.tunnel ||
          [0, -0.5, 0.5].some((dx) =>
            [0, -0.5, 0.5].some((dz) => height(p.x + dx, p.z + dz) > 0),
          ));
      function box(
        x: number,
        y: number,
        z: number,
        w: number,
        h: number,
        d: number,
        color: string,
        slant = 0,
        yaw = 0,
      ) {
        if (
          simple &&
          piece &&
          building(piece.kind) &&
          Math.max(w * h, h * d, w * d) < 0.009
        )
          return;
        const m = new T.Matrix4()
          .makeRotationY(yaw)
          .multiply(new T.Matrix4().makeRotationZ(slant))
          .scale(new T.Vector3(w, h, d))
          .setPosition(x, y, z);
        m.premultiply(root);
        if (!bend) {
          if (
            !ghost &&
            piece?.incident?.kind !== "neon" &&
            (color === "#365461" || color === "#405f6b" || color === "#547681")
          )
            windows.push([m, "#ffffff"]);
          else pieces.push([m, ghost ? shade : color]);
          return;
        }
        const shape = roadBox(w, d, simple ? 4 : 8),
          pos = shape.attributes.position,
          off = vertices.length / 3;
        const tint = new T.Color(ghost ? shade : color),
          q = new T.Vector3();
        for (let i = 0; i < pos.count; i++) {
          q.fromBufferAttribute(pos, i).applyMatrix4(m);
          vertices.push(q.x, q.y - base + height(q.x, q.z), q.z);
          tints.push(tint.r, tint.g, tint.b);
        }
        for (const i of shape.index!.array) indices.push(i + off);
      }
      if (highlight && piece) {
        if (piece.kind === "bridge")
          box(0, 0.066, 0, 1, 0.006, 0.72, "#23ea89");
        else
          pavement(piece, board, (x, y, z, w, h, d, color, slant, yaw) => {
            if (
              color === asphaltColor ||
              color === cycleColor ||
              color === walkColor
            )
              box(x, 0.057, z, w, 0.005, d, color, slant, yaw);
          });
        continue;
      }
      if (ghost && (bad || piece?.kind !== "road"))
        box(0, 0.04, 0, width - 0.03, 0.05, depth - 0.03, shade);
      if (!piece || (bad && piece.kind !== "house")) continue;
      if (piece.town) {
        municipalModel(piece.town, box, shape);
        continue;
      }
      if (piece.kind === "decor" && piece.decor) {
        if (isTrack(piece.decor) || trackFor(piece.decor)) {
          railway(box, piece, board);
          continue;
        }
        if (piece.bus)
          box(0, 0.741, 0, 0.81, 0.026, 0.46, busColors[piece.bus - 1]);
        ornament(piece.decor, box, shape, Math.abs(p.x * 31 + p.z * 17));
        continue;
      }
      if (building(piece.kind)) {
        const drop = pad - Math.min(...samples) + 0.25;
        box(
          0,
          -drop / 2,
          0,
          width - 0.052,
          drop + 0.046,
          depth - 0.052,
          "#96816c",
        );
        const stage = stages?.get(key(piece));
        if (stage) {
          scaffold(box, width, depth, stage);
          continue;
        }
        box(0, 0.008, 0, width - 0.027, 0.054, depth - 0.027, "#d3c4ae");
        if (piece.signature) {
          signature(piece.signature, box, shape);
          continue;
        }
        if (
          piece.plot &&
          (piece.kind === "mall" ||
            piece.kind === "hospital" ||
            piece.kind === "university")
        ) {
          landmark(piece.kind, box, shape);
          if (!simple) lettering?.add(piece.kind, root, true);
          continue;
        }
        if (piece.kind === "parking") {
          if (!piece.plot) root.scale(new T.Vector3(0.5, 1, 0.5));
          box(0, 0.045, 0, 1.91, 0.034, 1.91, "#586571");
          for (const s of [-1, 1]) {
            box(s * 0.91, 0.113, 0, 0.07, 0.115, 1.88, "#e6dac1");
            box(s * 0.65, 0.105, -0.88, 0.48, 0.1, 0.11, "#60954c");
            for (let i = 0; i < 6; i++) {
              const z = -0.78 + i * 0.315;
              box(s * 0.6, 0.064, z, 0.51, 0.006, 0.016, "#fff2ca");
              if (i === 5 || i === (s === 1 ? 1 : 3) || (i === 4 && s === -1))
                continue;
              box(
                s * 0.6,
                0.121,
                z + 0.155,
                0.373,
                0.102,
                0.186,
                ["#ffc15c", "#488ab3", "#fff5d9", "#d45543", "#87c6a3"][
                  s === 1 ? i : 4 - i
                ],
              );
              box(s * 0.61, 0.193, z + 0.155, 0.213, 0.064, 0.162, "#28475b");
              box(s * 0.61, 0.23, z + 0.155, 0.144, 0.019, 0.166, "#edf4e8");
            }
          }
          box(-0.42, 0.24, 0.87, 0.034, 0.38, 0.034, "#334456");
          box(-0.42, 0.474, 0.87, 0.253, 0.259, 0.036, "#2264af");
          for (const [x, y, w, h] of [
            [-0.055, 0, 0.03, 0.18],
            [0, 0.078, 0.126, 0.03],
            [0.051, 0.039, 0.029, 0.09],
            [0, 0, 0.126, 0.028],
          ])
            box(-0.42 + x, 0.474 + y, 0.892, w, h, 0.01, "#fffefa");
          box(0.32, 0.16, 0.89, 0.085, 0.22, 0.09, "#ffc44d");
          for (let i = 0; i < 6; i++)
            box(
              0.265 - i * 0.09,
              0.247,
              0.89,
              0.09,
              0.032,
              0.033,
              i % 2 ? "#fff5da" : "#e15542",
            );
          continue;
        }
        if (joint(piece.kind)) {
          monument(piece.kind, box, shape);
          continue;
        }
        root.scale(new T.Vector3(width, 1, depth));
      }
      if (piece.kind === "road") {
        pavement(piece, board, box);
        if (!ghost && piece.road === "grove") {
          const near = links(board, piece);
          const horizontal = near.some((q) => q.x !== piece.x),
            vertical = near.some((q) => q.z !== piece.z);
          if (!(horizontal && vertical)) {
            const alongZ =
              vertical || (!horizontal && (piece.dir ?? 0) % 2 === 1);
            for (const s of [-1, 1]) {
              const x = alongZ ? 0.429 * s : 0,
                z = alongZ ? 0 : 0.429 * s;
              const dy = height(p.x + x, p.z + z) - base;
              const leaf = ["#59985f", "#7da957", "#95b653", "#4f9270"][
                Math.abs(p.x * 3 + p.z * 5 + s) % 4
              ];
              box(
                x,
                0.046,
                z,
                alongZ ? 0.124 : 0.32,
                0.075,
                alongZ ? 0.32 : 0.124,
                "#789a51",
              );
              box(x, 0.194, z, 0.04, 0.31, 0.04, "#84552f");
              shape("orb", x, dy + 0.398, z, 0.303, 0.368, 0.303, leaf);
              if (!simple)
                shape(
                  "orb",
                  x + 0.02,
                  dy + 0.508,
                  z,
                  0.215,
                  0.202,
                  0.216,
                  "#9bc866",
                );
            }
          }
        }
        if (deck) {
          const vertical = deck.start.x === deck.end.x;
          if (deck.tunnel) {
            if (portal(piece)) {
              mouth = true;
              doorway(
                box,
                vertical,
                (vertical ? p.z - deck.start.z : p.x - deck.start.x) === 1
                  ? 1
                  : -1,
              );
            }
            continue;
          }
          const cross = (
            a: number,
            y: number,
            b: number,
            w: number,
            h: number,
            d: number,
            c: string,
          ) => (vertical ? box(b, y, a, d, h, w, c) : box(a, y, b, w, h, d, c));
          const lift = rise(deck, p.x, p.z);
          cross(0, -0.065, 0, 1, 0.076, 0.74, "#92999c");
          for (const side of [-1, 1]) {
            cross(0, -0.045, side * 0.365, 1, 0.083, 0.045, "#466567");
            cross(0, 0.155, side * 0.347, 1, 0.026, 0.032, "#f8d699");
            for (const x of [-0.35, 0, 0.35])
              cross(x, 0.115, side * 0.347, 0.026, 0.09, 0.026, "#53656b");
          }
          if (!board[key(p)] && lift > 0.35) {
            cross(0, -0.136, 0, 0.24, 0.09, 0.67, "#b8b6aa");
            for (const s of [-1, 1]) {
              cross(
                0,
                -lift / 2 - 0.06,
                s * 0.205,
                0.16,
                lift - 0.09,
                0.125,
                "#d6d3c6",
              );
              cross(0, -lift + 0.01, s * 0.205, 0.28, 0.09, 0.23, "#899494");
            }
          }
        }
        if (p.x === entry.x && p.z === entry.z) {
          for (const a of [-0.43, 0.43])
            box(0, 0.345, a, 0.032, 0.69, 0.04, "#394845");
          box(0, 0.69, 0, 0.075, 0.24, 0.91, "#faf6dc");
          box(0, 0.69, 0, 0.087, 0.2, 0.86, "#126755");
          for (const a of [-0.2, 0.2])
            box(0, 0.69, a, 0.1, 0.12, 0.035, "#fff9df");
        }
      } else if (piece.kind === "bridge") {
        const along = (step: number) => {
          let n = 0;
          while (true) {
            const next =
              board[
                key({
                  x: p.x + (turn ? 0 : (n + 1) * step),
                  z: p.z - (turn ? (n + 1) * step : 0),
                })
              ];
            if (next?.kind !== "bridge" || next.axis !== piece.axis) return n;
            n++;
          }
        };
        const left = along(-1),
          length = left + 1 + along(1),
          inset = length === 1 ? 0.2 : 0.5;
        if (piece.shared) root.scale(new T.Vector3(1, 1.5, 1.1));
        const red = piece.shared ? "#217a7a" : "#bc4938",
          cream = "#ffebbd",
          steel = "#384954";
        box(0, 0.005, 0, 1, 0.09, 0.86, steel);
        box(0, 0.052, 0, 1, 0.012, 0.72, "#626568");
        for (const x of [-0.25, 0.25])
          box(x, 0.061, 0, 0.26, 0.006, 0.022, cream);
        const cable = (t: number) => {
          const d = Math.min(t, length - t);
          return d < inset
            ? 0.18 + (0.98 * d) / inset
            : 0.4 + 0.76 * ((2 * t - length) / (length - 2 * inset)) ** 2;
        };
        for (const z of [-0.4, 0.4]) {
          box(0, 0.068, z, 1, 0.05, 0.1, cream);
          box(0, 0.17, z, 1, 0.032, 0.036, red);
          for (let i = 0; i < 10; i++) {
            const x = i / 10,
              a = cable(left + x),
              b = cable(left + x + 0.1);
            box(
              x - 0.45,
              (a + b) / 2,
              z,
              Math.hypot(0.1, b - a) + 0.01,
              0.032,
              0.032,
              red,
              Math.atan2(b - a, 0.1),
            );
            if (i % 2 === 1)
              box(x - 0.5, (a + 0.09) / 2, z, 0.015, a - 0.09, 0.015, steel);
          }
        }
        for (const t of [inset, length - inset]) {
          const x = t - left - 0.5;
          if (Math.abs(x) > 0.49) continue;
          for (const z of [-0.4, 0.4]) {
            box(x, -0.16, z, 0.2, 0.38, 0.19, "#a7957d");
            box(x, 0.59, z, 0.11, 1.26, 0.1, red);
            box(x, 1.24, z, 0.13, 0.05, 0.12, cream);
          }
          if (piece.shared) {
            box(x, 1.32, 0, 0.16, 0.08, 1.02, "#edb745");
            for (const a of [-1, 1])
              box(x, 1.413, 0.4 * a, 0.095, 0.144, 0.095, "#fff0ac");
          }
          for (const y of [0.88, 1.11]) box(x, y, 0, 0.1, 0.075, 0.8, red);
        }
      } else if (piece.kind === "park") {
        details(piece.kind, 0, box, shape);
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
      } else if (plant(piece.kind)) {
        workshop(piece.kind, box, shape, simple);
      } else if (service(piece.kind) || shop(piece.kind)) {
        const h = commercial(piece.kind, box);
        if (!simple) details(piece.kind, h, box, shape);
        if (
          !["pool", "garden", "fire", "guard", "police", "rescue"].includes(
            piece.kind,
          )
        )
          if (
            !simple &&
            piece.incident?.kind !== "neon" &&
            piece.incident?.kind !== "cooler"
          )
            lettering?.add(piece.kind, root);
      } else if (home(piece.kind)) {
        const k = piece.kind,
          [count, w, d, id] = houseStyles[k];
        const flats = [
            "flats",
            "residence",
            "tower",
            "studio",
            "loft",
          ].includes(k),
          family = count >= 2;
        const floors =
          count +
          (flats
            ? piece.level - 1
            : piece.level === 3 || (count === 1 && piece.level > 1)
              ? 1
              : 0);
        const wall = [
          "#ffe9c7",
          "#a7c3ba",
          "#efe3cb",
          "#af7846",
          "#f5e7cf",
          "#a09d92",
          "#c67e5f",
          "#ddb792",
          "#faf6e9",
          "#ead4ae",
          "#ae6f53",
          "#b7b9aa",
          "#e9e1c9",
          "#8caebb",
          "#bc895b",
        ][id];
        const roof = [
          "#ad4932",
          "#40616e",
          "#89513d",
          "#5c473d",
          "#8e6448",
          "#684e46",
        ][id % 6];
        if (simple) {
          const height = floors * 0.335 + 0.07;
          box(0, height / 2, 0, w, height, d, wall);
          for (const side of [-1, 1]) {
            for (let floor = 0; floor < floors; floor++) {
              const y = 0.25 + floor * 0.335;
              for (const sign of [-1, 1])
                box(
                  sign * w * 0.29,
                  y,
                  side * (d / 2 + 0.006),
                  0.14,
                  0.16,
                  0.02,
                  "#405f6b",
                );
              box(
                side * (w / 2 + 0.005),
                y,
                0,
                0.018,
                0.14,
                d * 0.52,
                "#547681",
              );
            }
          }
          box(0, 0.17, d / 2 + 0.014, 0.125, 0.27, 0.025, "#715043");
          if (flats) box(0, height, 0, w + 0.07, 0.08, d + 0.07, roof);
          else {
            const half = w / 2 + 0.05,
              rise = 0.24,
              pitch = Math.atan2(rise, half);
            for (const side of [-1, 1])
              box(
                (side * half) / 2,
                height + rise / 2,
                0,
                Math.hypot(half, rise) + 0.02,
                0.065,
                d + 0.12,
                roof,
                -side * pitch,
              );
            box(0, height + 0.045, 0, w * 0.64, 0.12, d, wall);
            box(-0.18, height + 0.19, -0.12, 0.095, 0.3, 0.105, "#aa6549");
          }
          continue;
        }
        if (["cabin", "chalet", "stone"].includes(k))
          for (let i = 0; i < 5 * count; i++) {
            box(0, 0.12 + i * 0.064, d / 2 + 0.004, w, 0.014, 0.016, "#78553c");
            box(w / 2 + 0.004, 0.12 + i * 0.064, 0, 0.016, 0.014, d, "#78553c");
          }
        if (k === "villa" || k === "bungalow")
          box(0, 0.064, -0.367, 0.631, 0.015, 0.14, "#40b3c5");
        if (k === "terrace" || k === "duplex")
          box(0, 0.35, d / 2 + 0.007, 0.046, 0.69, 0.02, "#ffead2");
        const h = floors * 0.335 + 0.07;
        dwelling(k, h, w, d, box, shape);
        const happiness = moods?.get(piece)?.happy ?? 0;
        if (!simple && happiness >= 50) {
          for (const s of [-1, 1]) {
            box(s * 0.31, 0.09, 0.405, 0.22, 0.09, 0.095, "#43865a");
            for (let j = -1; j <= 1; j++)
              box(
                s * 0.31 + j * 0.068,
                0.15,
                0.405,
                0.046,
                0.046,
                0.045,
                j === 0 ? "#ffcc48" : "#ff7891",
              );
          }
          if (happiness >= 70 && floors > 1) {
            box(0, 0.422, d / 2 + 0.05, w * 0.73, 0.036, 0.145, "#fff0ca");
            box(0, 0.532, d / 2 + 0.116, w * 0.73, 0.021, 0.018, "#36625c");
            for (let j = -3; j <= 3; j++)
              box(
                j * w * 0.11,
                0.478,
                d / 2 + 0.116,
                0.013,
                0.118,
                0.015,
                "#36625c",
              );
          }
        }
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
          const pitch = k === "chalet" ? 0.85 : k === "bungalow" ? 0.28 : 0.55;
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
      const mesh = new T.InstancedMesh(
        geometry,
        parts === windows ? windowGlass : mat,
        parts.length,
      );
      parts.forEach(([m, c], i) => {
        mesh.setMatrixAt(i, m);
        mesh.setColorAt(i, new T.Color(c));
      });
      mesh.castShadow = mesh.receiveShadow = !ghost;
      mesh.renderOrder = ghost ? 10 : 0;
      scene.add(mesh);
      meshes.push(mesh);
    }
    if (vertices.length) {
      const g = new T.BufferGeometry();
      g.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
      g.setAttribute("color", new T.Float32BufferAttribute(tints, 3));
      g.setIndex(indices);
      g.computeVertexNormals();
      roads = new T.Mesh(g, roadMat);
      roads.castShadow = roads.receiveShadow = !ghost;
      roads.renderOrder = ghost ? 10 : 0;
      scene.add(roads);
    }
    lettering?.finish();
    batch(cube, pieces);
    batch(cube, windows);
    for (const k of Object.keys(extra) as Form[])
      batch(simple && k === "orb" ? smallCrown : forms[k], extra[k]);
  };
}
