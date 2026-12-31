import { pavement, asphaltColor } from "./streets.ts";
import { roadSurface } from "./viaduct.ts";
import * as T from "three";
import { key, ground, type City } from "./city.ts";
import { plant, shop, building } from "./config.ts";
import { center, squares } from "./plots.ts";
import { surface } from "./world.ts";
import type { budget } from "./economy.ts";
import type { View } from "./layers.ts";
import { themes } from "./tr.ts";
import { load } from "./infrastructure.ts";
export function thematic(scene: T.Scene) {
  const geo = new T.PlaneGeometry(0.95, 0.95).rotateX(-Math.PI / 2);
  const mat = new T.MeshBasicMaterial({
    transparent: true,
    opacity: 0.64,
    depthTest: false,
    depthWrite: false,
    toneMapped: false,
    fog: false,
  });
  let mesh: T.InstancedMesh | undefined;
  let sample = 0;
  // Reuse actual street strips and curves, refreshing only the occupancy tint between edits.
  const geometry = new T.PlaneGeometry().rotateX(-Math.PI / 2);
  const trafficMaterial = mat.clone();
  trafficMaterial.depthTest = true;
  trafficMaterial.opacity = 0.76;
  let ribbons: T.InstancedMesh | undefined;
  const roadIds: string[] = [];
  function traffic(city: City, counts: Map<string, number>, refresh: boolean) {
    if (!ribbons || refresh) {
      const matrices: T.Matrix4[] = [];
      roadIds.length = 0;
      const cuts = ground(city);
      for (const p of Object.values(city.board)) {
        if (p.kind !== "road") continue;
        pavement(p, city.board, (dx, _y, dz, w, _h, d, c, _angle, yaw = 0) => {
          if (c !== asphaltColor) return;
          const x = p.x + dx,
            z = p.z + dz;
          const height = (a: number, b: number) =>
            roadSurface(p.deck, a, b, cuts);
          const y = height(x, z);
          const m = new T.Matrix4()
            .makeRotationY(yaw)
            .scale(new T.Vector3(w, 1, d))
            .setPosition(x, y + 0.055, z);
          for (const j of [0, 8]) {
            const a = m.elements[j] / 2,
              b = m.elements[j + 2] / 2;
            m.elements[j + 1] = height(x + a, z + b) - height(x - a, z - b);
          }
          matrices.push(m);
          roadIds.push(key(p));
        });
      }
      if (ribbons) {
        scene.remove(ribbons);
        ribbons.dispose();
      }
      ribbons = new T.InstancedMesh(geometry, trafficMaterial, matrices.length);
      for (const [i, m] of matrices.entries()) ribbons.setMatrixAt(i, m);
      scene.add(ribbons);
    }
    ribbons.visible = true;
    const palette = ["#22d4b0", "#ffce54", "#f04a32"].map(
      (c) => new T.Color(c),
    );
    for (let i = 0; i < roadIds.length; i++)
      ribbons.setColorAt(i, palette[Math.min(2, counts.get(roadIds[i]) ?? 0)]);
    if (ribbons.instanceColor) ribbons.instanceColor.needsUpdate = true;
  }
  function update(
    view: View,
    city: City,
    b: ReturnType<typeof budget>,
    flow: () => Map<string, number>,
    force = false,
  ) {
    if (ribbons && view !== "traffic") ribbons.visible = false;
    if (!Object.hasOwn(themes, view)) {
      if (mesh) mesh.visible = false;
      return;
    }
    if (!force && (view !== "traffic" || performance.now() - sample < 320))
      return;
    sample = performance.now();
    if (view === "traffic") {
      if (mesh) mesh.visible = false;
      traffic(city, flow(), force);
      return;
    }
    const cells = Object.values(city.board)
      .filter((p) => building(p.kind))
      .flatMap((p) => squares(p).map((q) => ({ p, q })));
    if (!mesh || mesh.instanceMatrix.count < cells.length) {
      if (mesh) {
        scene.remove(mesh);
        mesh.dispose();
      }
      mesh = new T.InstancedMesh(geo, mat, Math.max(128, cells.length * 2));
      mesh.renderOrder = 18;
      mesh.frustumCulled = false;
      scene.add(mesh);
    }
    mesh.visible = true;
    let i = 0;
    for (const { p, q } of cells) {
      const id = key(p),
        h = b.houses.get(p),
        g = b.utilities;
      let score = 0;
      switch (view) {
        case "power":
        case "water":
        case "sewer":
          if (!g) continue;
          score = b.active.has(id) ? 1 - g.share(view) : 1;
          break;
        case "waste":
          if (!g) continue;
          score = (g.stock[id] ?? 0) / (2 * load(p).waste + 1);
          break;
        case "security":
          if (!h) continue;
          score =
            h.covered.has("police") || h.covered.has("guard") ? 0.1 : 0.85;
          break;
        case "fireRisk":
          if (p.incident?.kind === "blaze") score = 1;
          else if (h) score = h.covered.has("fire") ? 0.08 : 0.7;
          else continue;
          break;
        case "land":
          if (!h) continue;
          score = 1 - (h.happy + h.bonus) / 130;
          break;
        case "noise":
        case "air": {
          const c = center(p);
          for (let dx = -3; dx <= 3; dx++)
            for (let dz = -3; dz <= 3; dz++) {
              const other =
                city.board[
                  key({ x: Math.round(c.x) + dx, z: Math.round(c.z) + dz })
                ];
              if (!other || !b.active.has(key(other))) continue;
              const source = plant(other.kind)
                ? 0.84
                : view === "noise"
                  ? other.kind === "road"
                    ? 0.13
                    : shop(other.kind)
                      ? 0.09
                      : 0
                  : 0;
              score += source / (1 + dx * dx + dz * dz);
            }
          break;
        }
      }
      const color = new T.Color("#21d3ad"),
        yellow = new T.Color("#ffce54");
      if (score < 0.5) color.lerp(yellow, score * 2);
      else
        color
          .copy(yellow)
          .lerp(new T.Color("#ef3f27"), Math.min(1, score * 2 - 1));
      mesh.setMatrixAt(
        i,
        new T.Matrix4().makeTranslation(
          q.x,
          surface(q.x, q.z, ground(city)) + 0.08,
          q.z,
        ),
      );
      mesh.setColorAt(i++, color);
    }
    mesh.count = i;
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }
  return update;
}
