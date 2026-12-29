import * as T from "three";
import { limit } from "./world.ts";
const edge = limit + 0.5;
const v = (x: number, z: number, h = 0.045) => new T.Vector3(x, h, z);
const near = edge + 2.7,
  far = near + 1.2;
// Looking toward the motorway, +z is right. Each slip road takes one gate lane.
function ramp(over: boolean, inbound: boolean) {
  const points = over
    ? [
        v(far + 0.24, 10),
        v(far + 0.24, 9),
        v(far + 0.72, 6),
        v(far + 1, 4),
        v(far + 0.75, 2.6, 0.24),
        v(far + 0.05, 1.65, 0.54),
        v(near, 0.78, 0.65),
        v(edge + 2.08, -0.5, 0.58),
        v(edge + 1.45, -0.8, 0.34),
        v(edge + 0.55, -0.84, 0.07),
        v(edge, -0.84),
      ]
    : [
        v(near - 0.24, -10),
        v(near - 0.24, -9),
        v(near - 0.74, -6),
        v(near - 0.84, -4),
        v(near - 1.02, -2.5),
        v(edge + 1.15, -1.46),
        v(edge + 0.55, -1.16),
        v(edge, -1.16),
      ];
  if (!inbound) {
    points.reverse();
    for (const p of points) {
      p.z = -1 - p.z;
      if (over) p.y = 0.045 + (p.y - 0.045) * 1.95;
    }
  }
  return new T.CatmullRomCurve3(points);
}
export const paths = [
  new T.LineCurve3(v(near, -96), v(near, 96)),
  new T.LineCurve3(v(far, 96), v(far, -96)),
  ramp(false, true),
  ramp(false, false),
  ramp(true, true),
  ramp(true, false),
];
function sample(i: number, t: number) {
  const p = paths[i].getPointAt(t);
  if (i >= 2) p.y += 0.002;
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
      count = i < 2 ? 768 : 112;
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
      const mouth =
        i < 2 &&
        offset > 0 &&
        Math.abs(p.z + 0.5) > (i ? 6.5 : 5.5) &&
        Math.abs(p.z + 0.5) < (i ? 10.5 : 9.5);
      const join = i >= 2 && (i % 2 ? t > 0.69 : t < 0.31);
      const rail = i >= 4 && (y > 0.05 || drop > 0);
      if (
        j &&
        !(rail && p.y < 0.18) &&
        !(mouth && drop) &&
        !(join && offset < 0 && y > 0) &&
        (!(dash || mouth) || j % 4 < 2)
      )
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
    const width = i < 2 ? 0.96 : 0.32;
    ribbon(i, 0, width, 0, "#505862");
    for (const s of [-1, 1]) {
      ribbon(i, s * (width / 2 - 0.035), 0.018, 0.006, "#fff6df");
      ribbon(i, (s * width) / 2, 0, 0.002, "#9b9588", false, 0.115);
      if (i >= 4) {
        ribbon(i, (s * width) / 2, 0, 0.067, "#cfcabd", false, 0.07);
        ribbon(i, (s * width) / 2, 0.033, 0.067, "#efe8d5");
      }
    }
    if (i < 2) ribbon(i, 0, 0.016, 0.006, "#fffdf0", true);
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
      x = far + 2.25 + ((i * 7.891) % 16),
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
    const p = paths[4 + j].getPoint(j ? 0.2 : 0.8);
    posts.setMatrixAt(
      j,
      new T.Matrix4().makeScale(0.15, p.y, 0.19).setPosition(p.x, p.y / 2, p.z),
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
