import { trucks } from "./town-model.ts";
import * as T from "three";
import { boatAt, particleLimit, type Climate } from "./climate.ts";
import type { Board, Point } from "./city.ts";
import type { Quality } from "./graphics.ts";
import { hash, surface, type Cuts } from "./world.ts";
import { roads } from "./config.ts";
import { links } from "./streets.ts";
import { onAsphalt, sampleEdge, smoothPoint } from "./alignment.ts";
import { streetSeed } from "./blocks.ts";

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
    new T.CircleGeometry(1.45, 24).rotateX(-Math.PI / 2),
    new T.MeshBasicMaterial({
      color: "#ffb765",
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
    }),
    140,
  );
  halos.material.onBeforeCompile = (s) => {
    s.vertexShader =
      "varying vec2 lampUV;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\n lampUV=uv;",
      );
    s.fragmentShader =
      "varying vec2 lampUV;\n" +
      s.fragmentShader.replace(
        "#include <opaque_fragment>",
        "diffuseColor.a*=pow(max(0.,1.-length(lampUV-.5)*2.),2.);\n#include <opaque_fragment>",
      );
  };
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
  let lamps: (Point & { mast?: boolean })[] = [];
  function reset(board: Board) {
    lamps = [];
    signals = [];

    for (const p of Object.values(board)) {
      if (p.incident) signals.push(p);
      if (p.decor === "lamp") lamps.push(p);

      if (
        p.kind !== "road" ||
        p.circle ||
        p.deck ||
        p.road === "cycle" ||
        p.road === "walkway" ||
        (!p.trace && (p.x + p.z) % 2 !== 0)
      )
        continue;
      const near = links(board, p);
      if (p.trace && near.length === 2) {
        const a = near[0].trace ?? near[0],
          b = near[1].trace ?? near[1],
          n = Math.hypot(b.x - a.x, b.z - a.z) || 1,
          r = roads[p.road ?? "street"].width / 2 - 0.104;
        // The mast itself belongs to the street model in buildings.ts.
        // Only the left kerb carries masts; the other side has trees.
        const foot = smoothPoint(
            sampleEdge(p, near[0], 0.5),
            p.trace,
            sampleEdge(p, near[1], 0.5),
            0.5,
          ),
          kerb = roads[p.road ?? "street"].width / 2 + 0.071;
        if (
          p.road !== "grove" &&
          streetSeed(p) % 2 === 1 &&
          !onAsphalt(board, {
            x: foot.x - foot.dz * kerb,
            z: foot.z + foot.dx * kerb,
          })
        )
          lamps.push({
            x: p.trace.x - ((b.z - a.z) / n) * r,
            z: p.trace.z + ((b.x - a.x) / n) * r,
            mast: true,
          });
        continue;
      }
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
    halos.material.opacity = night * 0.2;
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
        placed = "decor" in p,
        mast = p.mast;
      const y = h + (placed ? 1.06 : 0.606);
      if (!placed && !mast) {
        box(x, h + 0.332, z, 0.015, 0.59, 0.015, "#465056");
        box(x, y + 0.045, z, 0.098, 0.019, 0.098, "#34404b");
        box(x, y - 0.043, z, 0.074, 0.017, 0.074, "#36414b");
      }
      bulbs.setMatrixAt(
        bulbs.count++,
        temp
          .makeScale(
            mast ? 0.3 : placed ? 1.8 : 0.53,
            mast ? 0.16 : placed ? 1.9 : 0.61,
            mast ? 0.3 : placed ? 1.8 : 0.53,
          )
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
        const beat = 0.55 * Math.sin(t * 6 + i);
        box(x, y, z, 0.018, 0.016, 0.059, "#c6c6ba");
        for (const s of [-1, 1]) {
          box(
            x + s * 0.022,
            y + 0.022 * Math.sin(beat),
            z,
            0.049,
            0.008,
            0.023,
            "#dbdacf",
            0,
            s * beat,
          );
          box(
            x + s * 0.058,
            y + 0.044 * Math.sin(beat) - 0.006,
            z + 0.007,
            0.046,
            0.006,
            0.013,
            "#616466",
            s * 0.28,
            s * (beat - 0.35),
          );
        }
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
