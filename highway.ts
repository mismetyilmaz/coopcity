import * as T from "three";
import { limit } from "./world.ts";
const edge = limit + 0.5;
const v = (x: number, z: number, h = 0.045) => new T.Vector3(x, h, z);
const near = edge + 2.7,
  far = near + 1.2;
const paths = [
  new T.LineCurve3(v(near, 96), v(near, -96)),
  new T.LineCurve3(v(far, -96), v(far, 96)),
  new T.CubicBezierCurve3(v(near, 6), v(near, 2), v(near, 0), v(edge, 0)),
  new T.CubicBezierCurve3(v(edge, -1), v(near, -1), v(near, -3), v(near, -7)),
  new T.CubicBezierCurve3(v(far, -8), v(far, -2), v(far, 0), v(edge, 0)),
  new T.CubicBezierCurve3(v(edge, -1), v(far, -1), v(far, 1), v(far, 7)),
];
function sample(i: number, t: number) {
  const p = paths[i].getPointAt(t);
  if (i >= 4) p.y += (i === 4 ? 1.32 : 0.66) * Math.sin(Math.PI * t);
  if (i >= 2) p.y += 0.008;
  return p;
}
export function highway(scene: T.Scene) {
  const positions: number[] = [],
    colors: number[] = [];
  function ribbon(
    i: number,
    offset: number,
    width: number,
    y: number,
    color: string,
    dash = false,
    drop = 0,
  ) {
    const c = new T.Color(color),
      count = i < 2 ? 384 : 56;
    let prev: T.Vector3[] = [];
    for (let j = 0; j <= count; j++) {
      const t = j / count,
        p = sample(i, t),
        d = paths[i].getTangentAt(t);
      const pair = [-1, 1].map((s) => {
        const a = offset + (s * width) / 2;
        return p
          .clone()
          .add(new T.Vector3(-d.z * a, y - (s === 1 ? drop : 0), d.x * a));
      });
      if (j && (!dash || j % 2))
        for (const q of [
          prev[0],
          prev[1],
          pair[0],
          pair[0],
          prev[1],
          pair[1],
        ]) {
          positions.push(q.x, q.y, q.z);
          colors.push(c.r, c.g, c.b);
        }
      prev = pair;
    }
  }
  paths.forEach((_, i) => {
    const width = i < 2 ? 0.96 : 0.64;
    ribbon(i, 0, width, 0, "#505862");
    for (const s of [-1, 1]) {
      ribbon(i, s * (width / 2 - 0.035), 0.018, 0.006, "#fff6df");
      ribbon(i, (s * width) / 2, 0, 0.002, "#9b9588", false, 0.115);
      if (i >= 4) {
        ribbon(i, (s * width) / 2, 0, 0.067, "#cfcabd", false, 0.07);
        ribbon(i, (s * width) / 2, 0.033, 0.067, "#efe8d5");
      }
    }
    ribbon(i, 0, 0.016, 0.006, "#fffdf0", true);
  });
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
  g.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  g.computeVertexNormals();
  const road = new T.Mesh(
    g,
    new T.MeshStandardMaterial({
      side: T.DoubleSide,
      vertexColors: true,
      flatShading: true,
    }),
  );
  road.castShadow = road.receiveShadow = true;
  scene.add(road);
  const field = new T.Mesh(
    new T.PlaneGeometry(90, 192),
    new T.MeshStandardMaterial({ color: "#89aa62" }),
  );
  field.rotation.x = -Math.PI / 2;
  field.position.set(edge + 45, -0.012, 0);
  field.receiveShadow = true;
  scene.add(field);
  const trees = new T.InstancedMesh(
    new T.ConeGeometry(1, 1, 8),
    new T.MeshStandardMaterial({ flatShading: true }),
    500,
  );
  for (let i = 0; i < 500; i++) {
    const r = 0.35 + 0.25 * Math.sin(9 * i),
      x = far + 1.6 + ((i * 7.891) % 16),
      z = -44 + ((i * 3.17) % 88);
    trees.setMatrixAt(
      i,
      new T.Matrix4().makeScale(r, 3 * r, r).setPosition(x, 1.5 * r, z),
    );
    trees.setColorAt(i, new T.Color(["#396951", "#548453", "#6f944b"][i % 3]));
  }
  trees.castShadow = true;
  scene.add(trees);
  const posts = new T.InstancedMesh(
    new T.BoxGeometry(),
    new T.MeshStandardMaterial({ color: "#b8b1a2" }),
    2,
  );
  for (let j = 0; j < 2; j++) {
    const p = sample(4 + j, j ? 0.27 : 0.73);
    posts.setMatrixAt(
      j,
      new T.Matrix4().makeScale(0.24, p.y, 0.38).setPosition(p.x, p.y / 2, p.z),
    );
  }
  scene.add(posts);
}
export function freewayCars(
  now: number,
  car: (p: T.Vector3, d: T.Vector3, style: number) => void,
) {
  paths.forEach((path, i) => {
    const n = i < 2 ? 24 : 1;
    for (let j = 0; j < n; j++) {
      const t =
        ((now * 0.001 * (i < 2 ? 2.6 : 1.6)) / path.getLength() +
          (j + 0.23 + i * 0.17) / n) %
        1;
      const p = sample(i, t),
        d = sample(i, Math.min(1, t + 0.002))
          .sub(sample(i, Math.max(0, t - 0.002)))
          .normalize();
      if (i < 2) p.x += j % 2 ? 0.21 : -0.21;
      car(p, d, i * 3 + j);
    }
  });
}
