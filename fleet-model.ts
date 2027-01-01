import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

// Loft successive transverse sections along the wheelbase. White vertices
// take the instance paint while glazing, badges and tyres retain their materials.
function model(type: number) {
  const wagon = type === 1,
    compact = type === 2;
  const parts: T.BufferGeometry[] = [];
  function add(g: T.BufferGeometry, c: string) {
    const mesh = g.index ? g.toNonIndexed() : g;
    const color = new T.Color(c),
      values = new Float32Array(mesh.attributes.position.count * 3);
    for (let i = 0; i < values.length; i += 3) color.toArray(values, i);
    mesh.setAttribute("color", new T.BufferAttribute(values, 3));
    mesh.deleteAttribute("uv");
    parts.push(mesh);
  }
  const paint = "#ffffff",
    glass = "#273d49",
    trim = "#1c2125";
  function detail(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    c: string,
  ) {
    add(new T.BoxGeometry(w, h, d).translate(x, y, z), c);
  }
  function loft(rows: number[][], color: string) {
    const vertices: number[] = [];
    const sections = rows.map(([x, y, w, low]) => [
      [x, low, -w * 0.94],
      [x, low + 0.012, -w],
      [x, y - 0.009, -w * 0.97],
      [x, y, -w * 0.82],
      [x, y + 0.003, 0],
      [x, y, w * 0.82],
      [x, y - 0.009, w * 0.97],
      [x, low + 0.012, w],
      [x, low, w * 0.94],
    ]);
    for (let i = 1; i < sections.length; i++) {
      const a = sections[i - 1],
        b = sections[i];
      for (let j = 0; j < a.length; j++) {
        const k = (j + 1) % a.length;
        vertices.push(...a[j], ...b[j], ...a[k], ...a[k], ...b[j], ...b[k]);
      }
    }
    for (const [r, rev] of [
      [sections[0], false],
      [sections.at(-1)!, true],
    ] as const) {
      for (let i = 2; i < r.length; i++)
        vertices.push(...r[0], ...r[rev ? i : i - 1], ...r[rev ? i - 1 : i]);
    }
    for (let j = 0; j < vertices.length; j += 9)
      for (let a = j; a < j + 3; a++)
        [vertices[a], vertices[a + 3]] = [vertices[a + 3], vertices[a]];
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
    g.computeVertexNormals();
    add(g, color);
  }
  const end = compact ? -0.159 : -0.195,
    top = wagon ? 0.16 : compact ? 0.149 : 0.14,
    rear = wagon ? -0.15 : compact ? -0.108 : -0.092;
  loft(
    [
      [end, 0.082, 0.069, 0.039],
      [end + 0.02, 0.095, 0.086, 0.027],
      [-0.09, 0.096, 0.088, 0.024],
      [0.058, 0.089, 0.087, 0.023],
      [0.155, 0.082, 0.085, 0.025],
      [0.191, 0.069, 0.071, 0.035],
    ],
    paint,
  );
  loft(
    [
      [end + 0.022, 0.098, 0.078, 0.077],
      [rear, top - 0.008, 0.071, 0.078],
      [rear + 0.023, top, 0.068, 0.078],
      [0.034, top - 0.002, 0.067, 0.078],
      [0.118, 0.09, 0.079, 0.074],
    ],
    glass,
  );
  loft(
    [
      [rear - 0.008, top, 0.069, top - 0.009],
      [rear + 0.039, top + 0.005, 0.071, top - 0.009],
      [0.036, top + 0.001, 0.068, top - 0.01],
      [0.049, top - 0.004, 0.067, top - 0.014],
    ],
    paint,
  );
  detail(0.192, 0.049, 0, 0.005, 0.021, 0.093, trim);
  detail(0.196, 0.044, 0, 0.004, 0.012, 0.044, "#e5e6de");
  detail(end - 0.002, 0.062, 0, 0.004, 0.015, 0.04, "#dddccc");
  for (const s of [-1, 1]) {
    detail(0.183, 0.067, 0.059 * s, 0.018, 0.014, 0.033, "#e1eced");
    detail(end + 0.002, 0.074, 0.059 * s, 0.014, 0.02, 0.038, "#a21518");
    detail(-0.016, 0.114, 0.071 * s, 0.009, top - 0.082, 0.011, trim);
    detail(0.048, 0.105, 0.09 * s, 0.024, 0.014, 0.023, paint);
    detail(0, 0.029, 0.085 * s, 0.169, 0.009, 0.006, trim);
    if (wagon) detail(-0.06, top + 0.012, 0.053 * s, 0.159, 0.006, 0.005, trim);
    for (const a of [-1, 1]) {
      const x = a === 1 ? 0.117 : end + 0.074;
      for (const hub of [false, true]) {
        const r = hub ? 0.021 : 0.033;
        add(
          new T.CylinderGeometry(r, r, hub ? 0.005 : 0.026, 14)
            .rotateX(Math.PI / 2)
            .translate(x, 0.034, s * (hub ? 0.094 : 0.079)),
          hub ? "#969da2" : "#171b1e",
        );
      }
      detail(
        a * 0.053 - 0.039,
        0.072,
        0.088 * s,
        0.018,
        0.004,
        0.003,
        "#abb1af",
      );
    }
  }
  return mergeGeometries(parts);
}
export const shells = [model(0), model(1), model(2)];
export const enamel = new T.MeshStandardMaterial({
  roughness: 0.32,
  metalness: 0.29,
  vertexColors: true,
});
enamel.onBeforeCompile = (s) => {
  s.vertexShader = s.vertexShader.replace(
    "#include <color_vertex>",
    `vColor=vec4(color.r>.999 && color.g>.999?instanceColor:color,1.);`,
  );
};
export function motorPool(scene: T.Scene) {
  const meshes = shells.map((g) => {
    const mesh = new T.InstancedMesh(g, enamel, 320);
    mesh.frustumCulled = false;
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.count = 0;
    scene.add(mesh);
    return mesh;
  });
  const tint = new T.Color();
  return {
    reset() {
      for (const mesh of meshes) mesh.count = 0;
    },
    add(type: number, m: T.Matrix4, c: string) {
      const mesh = meshes[type];
      if (mesh.count >= mesh.instanceMatrix.count) return;
      mesh.setMatrixAt(mesh.count, m);
      mesh.setColorAt(mesh.count++, tint.set(c));
    },
    finish() {
      for (const m of meshes)
        if (m.count) {
          m.instanceMatrix.needsUpdate = true;
          m.instanceColor!.needsUpdate = true;
        }
    },
  };
}
