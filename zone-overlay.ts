import * as T from "three";
import type { Point } from "./city.ts";
import { surface, type Cuts } from "./world.ts";

/** A patch covers one cell, or w × d cells starting at its point. */
export type Patch = Point & { color: string; alpha: number; w?: number; d?: number };
/** Coloured cells that hug the ground, rebuilt only when their list changes. */
export function zoneOverlay(scene: T.Scene) {
  const material = new T.MeshBasicMaterial({
    vertexColors: true,
    transparent: true,
    depthWrite: false,
    toneMapped: false,
    fog: false,
    polygonOffset: true,
    polygonOffsetFactor: -4,
    polygonOffsetUnits: -4,
  });
  const make = (order: number) => {
    const mesh = new T.Mesh(new T.BufferGeometry(), material);
    mesh.renderOrder = order;
    mesh.frustumCulled = false;
    mesh.visible = false;
    scene.add(mesh);
    return mesh;
  };
  const base = make(6),
    brush = make(7);
  function fill(mesh: T.Mesh, cells: readonly Patch[], cuts: Cuts, lift: number) {
    mesh.geometry.dispose();
    mesh.visible = cells.length > 0;
    const g = (mesh.geometry = new T.BufferGeometry());
    if (!cells.length) return;
    const points: number[] = [],
      colors: number[] = [],
      index: number[] = [];
    const c = new T.Color();
    // A solid tile with a brighter rim reads well on grass and on sand.
    const rings = [0.47, 0.4, 0.4, 0];
    for (const p of cells) {
      c.set(p.color);
      const at = points.length / 3;
      for (const [i, r] of rings.entries()) {
        const a = i < 2 ? Math.min(1, p.alpha * 1.9) : p.alpha;
        for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
          const w = ((p.w ?? 1) - 1) / 2,
            d = ((p.d ?? 1) - 1) / 2;
          const x = p.x + w + (r ? sx * (w + r) : 0),
            z = p.z + d + (r ? sz * (d + r) : 0);
          points.push(x, surface(x, z, cuts) + lift, z);
          colors.push(c.r, c.g, c.b, a);
        }
      }
      for (const ring of [0, 2])
        for (let k = 0; k < 4; k++) {
          const a = at + ring * 4 + k,
            b = at + ring * 4 + ((k + 1) % 4);
          index.push(a, a + 4, b, b, a + 4, b + 4);
        }
    }
    g.setAttribute("position", new T.Float32BufferAttribute(points, 3));
    g.setAttribute("color", new T.Float32BufferAttribute(colors, 4));
    g.setIndex(index);
  }
  return {
    show: (cells: readonly Patch[], cuts: Cuts) => fill(base, cells, cuts, 0.03),
    preview: (cells: readonly Patch[], cuts: Cuts) => fill(brush, cells, cuts, 0.045),
  };
}
