import type { Board, Piece } from "./city.ts";
import { branches, railPoint, type RailLine } from "./rail.ts";
import type { Box } from "./streets.ts";
import type { Cuts } from "./world.ts";
import { roadHeight } from "./streets.ts";
import * as T from "three";
const cream = "#fff1c9",
  steel = "#43515b",
  glass = "#264657",
  silver = "#d6dfe0";
export function railway(b: Box, p: Piece, board: Board) {
  const tram = p.decor === "tram" || p.decor === "tramStop",
    paint = tram ? "#159785" : "#ba4436";
  if (p.decor === "rail" || p.decor === "tram") {
    const arms = branches(board, p).map((q) => [q.x - p.x, q.z - p.z]);
    if (!arms.length) arms.push([-1, 0], [1, 0]);
    if (arms.length === 1) arms.push([-arms[0][0], -arms[0][1]]);
    const span = tram ? 0.092 : 0.13;
    const corner =
      arms.length === 2 &&
      arms[0][0] !== arms[1][0] &&
      arms[0][1] !== arms[1][1];
    for (const [x, z] of arms) {
      const angle = Math.atan2(-z, x);
      b(
        x * 0.13,
        0.023,
        z * 0.13,
        0.74,
        0.046,
        tram ? 0.42 : 0.5,
        tram ? "#8fa89a" : "#85817a",
        0,
        angle,
      );
      for (const t of [0.12, 0.32])
        b(
          t * x,
          0.052,
          t * z,
          0.071,
          0.024,
          span * 2 + 0.137,
          tram ? "#adbbb1" : "#695343",
          0,
          angle,
        );
      if (!corner)
        for (const s of [-span, span])
          b(
            x * 0.18 - z * s,
            0.077,
            z * 0.18 + x * s,
            0.64,
            0.042,
            0.036,
            silver,
            0,
            angle,
          );
    }
    if (corner) {
      const [[x, z], [u, v]] = arms;
      for (const s of [-span, span]) {
        const pos = (t: number) => {
          const a = 0.5 * (1 - t) ** 2,
            c = 0.5 * t * t,
            dx = -x * (1 - t) + u * t,
            dz = -z * (1 - t) + v * t,
            l = Math.hypot(dx, dz);
          return [x * a + u * c - (s * dz) / l, z * a + v * c + (s * dx) / l];
        };
        for (let j = 0; j < 7; j++) {
          const [a, c] = pos(j / 7),
            [d, e] = pos((j + 1) / 7);
          b(
            (a + d) / 2,
            0.077,
            (c + e) / 2,
            Math.hypot(a - d, c - e) + 0.012,
            0.042,
            0.036,
            silver,
            0,
            Math.atan2(c - e, d - a),
          );
        }
      }
    }
    return;
  }
  b(0, 0.069, 0, 0.97, 0.138, 0.96, "#b6aaa0");
  b(0, 0.145, 0.432, 0.945, 0.02, 0.058, "#ffd051");
  for (const s of [-1, 1]) {
    b(0.36 * s, 0.4, 0.15, 0.047, 0.54, 0.05, steel);
    b(0.27 * s, 0.235, 0.11, 0.21, 0.084, 0.126, "#d9964f");
  }
  if (!tram) {
    b(0, 0.428, -0.158, 0.86, 0.57, 0.52, cream);
    b(0, 0.428, 0.109, 0.186, 0.55, 0.03, glass);
    for (const x of [-0.276, 0.276])
      b(x, 0.483, 0.11, 0.167, 0.21, 0.032, "#65a8b7");
    b(0, 0.743, -0.132, 0.97, 0.095, 0.638, paint);
    b(0, 0.82, -0.125, 0.76, 0.075, 0.446, "#873d33");
    b(0, 0.773, 0.216, 0.224, 0.229, 0.046, cream);
    b(0, 0.815, 0.248, 0.018, 0.084, 0.02, steel);
    b(0.036, 0.773, 0.248, 0.087, 0.018, 0.02, steel);
  } else b(0, 0.4, -0.08, 0.75, 0.465, 0.036, "#8ebfc1");
  b(0, 0.66, 0.246, 0.93, 0.069, 0.382, paint);
  b(0, 0.61, 0.44, 0.32, 0.098, 0.024, steel);
  for (const x of [-0.092, 0, 0.092])
    b(x, 0.61, 0.457, 0.061, 0.039, 0.012, "#ffd476");
}
export function rollingStock(scene: T.Scene) {
  const geo = new T.BoxGeometry(),
    mat = new T.MeshStandardMaterial();
  let mesh: T.InstancedMesh;
  const root = new T.Matrix4(),
    m = new T.Matrix4(),
    color = new T.Color();
  function reset(count: number) {
    if (mesh && mesh.instanceMatrix.count >= count * 60) return;
    if (mesh) {
      scene.remove(mesh);
      mesh.dispose();
    }
    mesh = new T.InstancedMesh(geo, mat, Math.max(1, count * 60));
    mesh.frustumCulled = false;
    mesh.count = 0;
    scene.add(mesh);
  }
  function box(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    c: string,
  ) {
    m.makeScale(w, h, d).setPosition(x, y, z).premultiply(root);
    mesh.setMatrixAt(mesh.count, m);
    mesh.setColorAt(mesh.count++, color.set(c));
  }
  function update(routes: RailLine[], cuts: Cuts) {
    mesh.count = 0;
    for (const r of routes) {
      const tram = r.track === "tram",
        paint = tram ? "#129781" : "#c54532",
        length = tram ? 0.436 : 0.556;
      const cars = tram || r.path.length === 2 ? [-0.5, 0.5] : [-1, 0, 1];
      for (const car of cars) {
        const half = r.path.length / 2,
          phase = r.index + r.progress;
        const extent = ((cars.length - 1) * (length + 0.04)) / 2;
        const km = phase <= half ? phase : r.path.length - phase;
        const u =
          half === 1
            ? extent + km * (1 - 2 * extent)
            : km < 1
              ? extent + km * (1 - extent)
              : km > half - 1
                ? half - extent - (half - km) * (1 - extent)
                : km;
        const delta = u + car * (length + 0.04) - phase;
        const a = railPoint(r, delta);
        const p = railPoint(r, Math.max(-phase, delta - 0.21)),
          q = railPoint(r, Math.min(half - phase, delta + 0.21));
        const h = (x: typeof p) => roadHeight(x.x, x.z, cuts);
        root
          .makeRotationY(-Math.atan2(q.z - p.z, q.x - p.x))
          .multiply(
            m.makeRotationZ(
              Math.atan2(h(q) - h(p), Math.hypot(q.x - p.x, q.z - p.z)),
            ),
          )
          .setPosition(a.x, h(a) + 0.04, a.z);
        box(0, 0.055, 0, length - 0.05, 0.082, 0.234, steel);
        box(0, 0.146, 0, length, 0.14, 0.283, paint);
        box(0, 0.264, 0, length - 0.01, 0.116, 0.275, glass);
        box(0, 0.34, 0, length, 0.056, 0.302, cream);
        box(0, 0.389, 0, 0.206, 0.041, 0.16, steel);
        for (const s of [-1, 1]) {
          for (const i of [-1, 0, 1])
            box(i * length * 0.275, 0.259, s * 0.14, 0.024, 0.135, 0.01, cream);
          box(0.122, 0.18, s * 0.143, 0.071, 0.238, 0.012, glass);
          box(s * length * 0.5, 0.15, 0.087, 0.012, 0.043, 0.048, "#fff4ab");
          box(s * length * 0.5, 0.15, -0.087, 0.012, 0.043, 0.048, "#fff4ab");
        }
      }
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }
  return { reset, update };
}
