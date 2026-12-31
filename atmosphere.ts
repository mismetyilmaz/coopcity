import { trucks } from "./town-model.ts";
import * as T from "three";
import { boatAt, particleLimit, type Climate } from "./climate.ts";
import type { Board, Point } from "./city.ts";
import type { Quality } from "./graphics.ts";
import { hash, surface, type Cuts } from "./world.ts";
import { roads } from "./config.ts";
import { links } from "./streets.ts";

import { key } from "./network.ts";
export function atmosphere(scene: T.Scene) {
  const solid = new T.InstancedMesh(
    new T.BoxGeometry(),
    new T.MeshStandardMaterial(),
    1200,
  );
  const flakes = new T.InstancedMesh(
    new T.BoxGeometry(),
    new T.MeshBasicMaterial({
      transparent: true,
      opacity: 0.82,
      depthWrite: false,
    }),
    480,
  );
  const bulbs = new T.InstancedMesh(
    new T.SphereGeometry(0.065, 7, 4),
    new T.MeshBasicMaterial({ color: "#fff7bf" }),
    140,
  );
  const halos = new T.InstancedMesh(
    new T.CircleGeometry(0.43, 16).rotateX(-Math.PI / 2),
    new T.MeshBasicMaterial({
      color: "#ffcf62",
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
    }),
    140,
  );
  for (const m of [solid, flakes, bulbs, halos]) {
    scene.add(m);
    m.frustumCulled = false;
    m.count = 0;
  }
  const temp = new T.Matrix4(),
    tint = new T.Color(),
    scale = new T.Vector3(),
    angle = new T.Euler();
  function box(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    color: string,
    yaw = 0,
    roll = 0,
    m: T.InstancedMesh = solid,
  ) {
    if (m.count >= m.instanceMatrix.count) return;
    temp
      .makeRotationFromEuler(angle.set(0, yaw, roll, "YXZ"))
      .scale(scale.set(w, h, d))
      .setPosition(x, y, z);
    m.setMatrixAt(m.count, temp);
    m.setColorAt(m.count++, tint.set(color));
  }
  const random = Array.from({ length: 480 }, (_, i) => [
    hash(i, 1, 111),
    hash(i, 2, 124),
    hash(i, 4, 143),
    hash(i, 7, 598),
  ]);
  let signals: Board[string][] = [];
  let lamps: Point[] = [],
    smoke: Board[string][] = [];
  function reset(board: Board) {
    lamps = [];
    signals = [];
    smoke = [];
    for (const p of Object.values(board)) {
      if (p.incident) signals.push(p);
      if (p.decor === "lamp") lamps.push(p);
      if (p.kind === "house") smoke.push(p);
      if (
        p.kind !== "road" ||
        p.trace ||
        p.circle ||
        p.deck ||
        p.road === "cycle" ||
        p.road === "walkway" ||
        (p.x + p.z) % 3 !== 0
      )
        continue;
      const near = links(board, p);
      if (
        near.length !== 2 ||
        (near[0].x !== near[1].x && near[0].z !== near[1].z)
      )
        continue;
      const r = roads[p.road ?? "street"].width / 2 + 0.025;
      lamps.push({
        x: p.x + (near[0].x === p.x ? r : 0),
        z: p.z + (near[0].z === p.z ? r : 0),
      });
    }
  }
  function update(
    time: number,
    c: Climate,
    at: Point,
    cuts: Cuts,
    board: Board,
    quality: Quality,
    radius: number,
    stages?: ReadonlyMap<string, number>,
    gov?: import("./government.ts").Government,
  ) {
    const t = time / 1000,
      low = quality === "low",
      night = c.night;
    solid.count = flakes.count = bulbs.count = halos.count = 0;
    if (gov?.site) trucks(gov, t, cuts, box);
    halos.material.opacity = night * 0.36;
    for (const p of signals) {
      const { x, z } = p,
        y = surface(x, z, cuts) + 1.15;
      const kind = p.incident!.kind,
        fire = kind === "blaze";
      if (kind === "health") {
        const h = y + 0.25 + 0.08 * Math.sin(t * 3);
        box(x, h, z, 0.42, 0.13, 0.13, "#60eabb");
        box(x, h, z, 0.13, 0.42, 0.13, "#60eabb");
        continue;
      }
      if (kind === "delay") {
        for (let j = 0; j < 3; j++) {
          const a = x + (j - 1) * 0.24,
            b = y + 0.1 * Math.sin(t * 4 + j);
          box(a, b, z, 0.21, 0.21, 0.21, "#c47b43");
          box(a, b + 0.01, z, 0.05, 0.21, 0.22, "#fbe099");
        }
        continue;
      }
      if (kind === "neon") {
        box(x, y, z, 0.69, 0.32, 0.1, "#2d3046");
        box(x, y, z + 0.06, 0.55, 0.05, 0.03, "#fb6879", 0, 0.38);
        continue;
      }
      if (kind === "cooler") {
        for (let j = 0; j < 4; j++)
          box(x, y, z, 0.52, 0.05, 0.05, "#8ae8ff", 0, j * 0.785 + t * 0.5);
        continue;
      }
      if (kind === "festival") {
        for (let j = 0; j < 7; j++)
          box(
            x + (j - 3) * 0.14,
            y + 0.45 + 0.02 * (j - 3) ** 2,
            z,
            0.12,
            0.19,
            0.035,
            j % 2 ? "#f26967" : "#ffe77c",
            0,
            0.2 * Math.sin(t * 4 + j),
          );
      }

      for (let i = 0; i < 6; i++) {
        const phase = (t * 0.85 + i / 6) % 1;
        const size = 0.06 + (1 - phase) * 0.13;
        box(
          x + Math.sin(i * 4) * 0.28,
          y + phase,
          z + 0.24,
          size,
          fire ? size * 1.7 : size,
          size,
          fire
            ? phase > 0.65
              ? "#625854"
              : i % 2
                ? "#ff752f"
                : "#ffd25a"
            : ["#ff699d", "#54e9de", "#ffe78a"][i % 3],
          phase * 5,
        );
      }
    }
    for (const p of lamps) {
      if (Math.abs(p.x - at.x) > radius || Math.abs(p.z - at.z) > radius)
        continue;
      if (bulbs.count >= (low ? 26 : 135)) break;
      const { x, z } = p,
        h = surface(x, z, cuts),
        placed = "decor" in p;
      const y = h + (placed ? 1.06 : 0.606);
      if (!placed) {
        box(x, h + 0.332, z, 0.025, 0.59, 0.025, "#335356");
        box(x, y + 0.079, z, 0.14, 0.034, 0.14, "#224147");
        box(x, y - 0.066, z, 0.114, 0.027, 0.114, "#224147");
      }
      bulbs.setMatrixAt(
        bulbs.count++,
        temp
          .makeScale(placed ? 1.8 : 0.84, placed ? 1.9 : 1, placed ? 1.8 : 0.84)
          .setPosition(x, y, z),
      );
      if (night > 0.02)
        halos.setMatrixAt(halos.count++, temp.makeTranslation(x, h + 0.101, z));
    }
    if (c.weather !== "clear") {
      const rain = c.weather === "rain",
        leaf = c.weather === "leaves";
      const n = particleLimit[quality] / (leaf ? 3 : 1);
      for (let i = 0; i < n; i++) {
        const [u, v, w, a] = random[i],
          k = rain ? 1.42 : leaf ? 0.205 : 0.237;
        const y = 1 - ((t * k + w) % 1),
          x =
            at.x +
            (u - 0.5) * radius * 2 +
            (rain ? y * 0.75 : Math.sin(t + a * 20) * 0.38),
          z = at.z + (v - 0.5) * radius * 2;
        box(
          x,
          y * 6,
          z,
          leaf ? 0.085 : rain ? 0.014 : 0.045,
          rain ? 0.21 : leaf ? 0.039 : 0.045,
          leaf ? 0.062 : rain ? 0.014 : 0.045,
          leaf ? (i % 2 ? "#ed8432" : "#ffbe49") : rain ? "#b9e5fa" : "#ffffff",
          leaf ? t + a * 10 : 0,
          leaf ? t * 3 + a * 10 : -0.14,
          flakes,
        );
      }
    }
    if (!low && c.season !== 1) {
      let n = 0;
      for (const p of smoke) {
        if (Math.abs(p.x - at.x) > radius || Math.abs(p.z - at.z) > radius)
          continue;
        if (stages?.has(key(p))) continue;
        if (++n > 12) break;
        const angle = (p.turn * Math.PI) / 2;
        const x = p.x - 0.19 * Math.cos(angle) - 0.134 * Math.sin(angle),
          z = p.z + 0.19 * Math.sin(angle) - 0.134 * Math.cos(angle);
        const y = surface(p.x, p.z, cuts);
        for (let i = 0; i < 3; i++) {
          const u = (t * 0.47 + i / 3 + hash(p.x, p.z, 48)) % 1,
            s = 0.08 * (1 - u) + 0.015;
          box(
            x + u * 0.28,
            y + 0.81 + (p.level > 1 ? 0.335 : 0) + u * 0.8,
            z,
            s,
            s,
            s,
            "#e1ddd3",
            t + i,
            u,
          );
        }
      }
    }
    if (c.weather !== "rain" && night < 0.7)
      for (let i = 0; i < (low ? 2 : 6); i++) {
        const x =
            at.x + Math.sin(t * 0.11) * radius * 0.62 + (i % 3) * 0.65 - 2,
          z =
            at.z +
            Math.cos(t * 0.13) * radius * 0.42 +
            Math.abs(i - 2) * 0.43 -
            3;
        const y = 3.5 + Math.sin(t * 0.76 + i) * 0.12;
        for (const s of [-1, 1])
          box(
            x + s * 0.095,
            y,
            z,
            0.206,
            0.028,
            0.054,
            "#394755",
            0,
            s * (0.24 + 0.53 * Math.sin(t * 6 + i)),
          );
      }
    for (let i = 0; i < (low ? 1 : 2); i++) {
      const base = t * 0.51 + i * 15 + 2;
      const z = base + 30 * Math.round((at.z - base) / 30);
      const p = boatAt(at.x, z, cuts.seed);
      if (
        !p.wet ||
        Math.abs(p.x - at.x) > radius ||
        board[key({ x: Math.round(p.x), z: Math.round(z) })]?.kind === "bridge"
      )
        continue;
      const boat = (
        dx: number,
        y: number,
        w: number,
        h: number,
        d: number,
        color: string,
      ) =>
        box(
          p.x + dx * Math.cos(p.yaw),
          y - 0.12 + 0.014 * Math.sin(2 * t),
          z - dx * Math.sin(p.yaw),
          w,
          h,
          d,
          color,
          p.yaw,
        );
      boat(0, 0.051, 0.84, 0.144, 0.344, i ? "#235981" : "#c55139");
      boat(0.425, 0.068, 0.105, 0.113, 0.206, "#f3c27b");
      boat(0, 0.145, 0.804, 0.048, 0.362, "#fff6d4");
      boat(-0.058, 0.235, 0.438, 0.153, 0.27, "#37697d");
      boat(-0.058, 0.331, 0.494, 0.047, 0.302, "#ffecba");
      boat(-0.189, 0.43, 0.064, 0.184, 0.067, "#bb4434");
      for (let j = 0; j < 4; j++)
        boat(-0.52 - j * 0.15, 0.02, 0.08, 0.018, 0.312 + j * 0.117, "#c3f1e8");
    }
    for (const m of [solid, flakes, bulbs, halos]) {
      m.instanceMatrix.needsUpdate = true;
      if (m.instanceColor) m.instanceColor.needsUpdate = true;
    }
  }
  return { update, reset };
}
