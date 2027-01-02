import * as T from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

// Loft successive transverse sections along the wheelbase. White vertices
// take the instance paint while glazing, badges and tyres retain their materials.
function model(type: number) {
  const cargo = type === 3;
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
  if (cargo) {
    // Delivery truck with a separate cab, glazed windscreen and rolled box sides.
    loft(
      [
        [-0.245, 0.064, 0.088, 0.036],
        [0.195, 0.066, 0.086, 0.034],
        [0.218, 0.074, 0.076, 0.04],
      ],
      trim,
    );
    loft(
      [
        [0.048, 0.116, 0.095, 0.054],
        [0.176, 0.118, 0.096, 0.052],
        [0.215, 0.104, 0.089, 0.058],
        [0.221, 0.092, 0.08, 0.062],
      ],
      paint,
    );
    loft(
      [
        [0.053, 0.177, 0.092, 0.111],
        [0.153, 0.18, 0.089, 0.11],
        [0.189, 0.116, 0.096, 0.109],
      ],
      glass,
    );
    loft(
      [
        [0.047, 0.184, 0.091, 0.17],
        [0.14, 0.189, 0.094, 0.175],
        [0.162, 0.179, 0.09, 0.17],
      ],
      paint,
    );
    loft(
      [
        [-0.242, 0.209, 0.102, 0.064],
        [-0.21, 0.217, 0.104, 0.064],
        [0.023, 0.217, 0.104, 0.064],
        [0.041, 0.205, 0.102, 0.064],
      ],
      "#d3d5cf",
    );
    detail(0.222, 0.081, 0, 0.003, 0.026, 0.1, trim);
    detail(0.224, 0.081, 0, 0.003, 0.003, 0.076, "#adb7bf");
    detail(0.225, 0.054, 0, 0.007, 0.014, 0.047, "#dbded9");
    detail(-0.244, 0.133, 0, 0.008, 0.143, 0.181, "#b1b7bc");
    detail(-0.249, 0.135, 0, 0.004, 0.139, 0.004, trim);
    for (const s of [-1, 1]) {
      detail(-0.1, 0.104, s * 0.104, 0.286, 0.023, 0.004, paint);
      for (const x of [-0.237, 0.036])
        detail(x, 0.137, s * 0.103, 0.006, 0.139, 0.006, "#838b90");
      for (const y of [0.068, 0.205])
        detail(-0.1, y, s * 0.105, 0.29, 0.006, 0.005, "#81898c");
      detail(-0.249, 0.134, s * 0.053, 0.004, 0.127, 0.004, "#69747c");
      detail(-0.249, 0.054, s * 0.069, 0.005, 0.019, 0.044, "#b12522");
      detail(0.217, 0.093, s * 0.065, 0.01, 0.017, 0.031, "#f2f5e6");
      detail(0.066, 0.143, s * 0.092, 0.015, 0.063, 0.006, paint);
      detail(0.084, 0.104, s * 0.096, 0.02, 0.005, 0.004, trim);
      detail(0.162, 0.141, s * 0.106, 0.015, 0.029, 0.017, trim);
      add(
        new T.BoxGeometry(0.009, 0.08, 0.007)
          .rotateZ(0.5)
          .translate(0.163, 0.145, 0.087 * s),
        paint,
      );
      for (const x of [0.136, -0.152]) {
        for (const hub of [false, true]) {
          const r = hub ? 0.023 : 0.039;
          add(
            new T.CylinderGeometry(r, r, hub ? 0.006 : 0.035, 16)
              .rotateX(Math.PI / 2)
              .translate(x, 0.04, s * (hub ? 0.101 : 0.083)),
            hub ? "#abb3b8" : "#181c21",
          );
        }
        detail(x, 0.04, s * 0.105, 0.016, 0.016, 0.002, "#626a72");
      }
    }
    return mergeGeometries(parts);
  }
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
  detail(0.193, 0.059, 0, 0.005, 0.004, 0.096, "#a4acb3");
  detail(0.193, 0.037, 0, 0.004, 0.006, 0.133, trim);
  detail(end - 0.001, 0.041, 0, 0.006, 0.007, 0.134, trim);
  detail(end - 0.003, 0.08, 0, 0.003, 0.004, 0.079, "#8a1b13");
  detail(0.192, 0.049, 0, 0.005, 0.021, 0.093, trim);
  detail(0.196, 0.044, 0, 0.004, 0.012, 0.044, "#e5e6de");
  detail(end - 0.002, 0.062, 0, 0.004, 0.015, 0.04, "#dddccc");
  for (const s of [-1, 1]) {
    const rake = Math.atan2(top - 0.092, 0.076);
    add(
      new T.BoxGeometry(Math.hypot(top - 0.092, 0.076), 0.006, 0.009)
        .rotateZ(-rake)
        .translate(0.076, (top + 0.089) / 2, s * 0.069),
      paint,
    );
    detail(0.022, 0.09, 0.081 * s, 0.156, 0.003, 0.004, "#b1bbc0");
    detail(-0.018, 0.057, 0.087 * s, 0.002, 0.058, 0.002, "#49505b");
    detail(0.064, 0.055, 0.086 * s, 0.002, 0.054, 0.002, trim);
    detail(0.19, 0.067, 0.058 * s, 0.005, 0.004, 0.034, "#fffded");
    detail(end - 0.004, 0.076, 0.054 * s, 0.005, 0.004, 0.028, "#e84734");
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
      for (let i = 0; i < 3; i++) {
        add(
          new T.BoxGeometry(0.038, 0.004, 0.002)
            .rotateZ((Math.PI * i) / 3)
            .translate(x, 0.034, s * 0.097),
          "#d2d4d9",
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
// 0 coupe, 1 van, 2 hatchback, 3 delivery truck, 4 pickup, 5 bus. The shapes
// above stand in until the CC0 models arrive, and remain if they never do.
export const shells = [0, 1, 2, 3, 0, 1].map(model);
if (typeof document !== "undefined")
  new GLTFLoader()
    .loadAsync("./district/fleet.glb")
    .then(({ scene }) => {
      for (const [name, i] of [
        ["coupe", 0],
        ["van", 1],
        ["hatch", 2],
        ["pickup", 4],
        ["bus", 5],
      ] as const) {
        const mesh = scene.getObjectByName(name) as T.Mesh | undefined;
        if (mesh) shells[i].copy(mesh.geometry);
      }
      window.dispatchEvent(new Event("treesReady"));
    })
    .catch((e) => console.warn(e));
export const enamel = new T.MeshStandardMaterial({
  roughness: 0.3,
  metalness: 0.25,
  envMapIntensity: 1.3,
  vertexColors: true,
});
enamel.onBeforeCompile = (s) => {
  // Glazing is stored as a dark blue: give it a polished, reflective finish.
  s.fragmentShader = s.fragmentShader.replace(
    "#include <metalnessmap_fragment>",
    `#include <metalnessmap_fragment>
     float pane=step(vColor.r*1.9,vColor.b)*step(vColor.b,.09);
     roughnessFactor=mix(roughnessFactor,.07,pane);
     metalnessFactor=mix(metalnessFactor,.55,pane);
     float rubber=(1.-pane)*step(max(vColor.r,max(vColor.g,vColor.b)),.03);
     roughnessFactor=mix(roughnessFactor,.85,rubber);
     metalnessFactor*=1.-rubber;`,
  );
  s.vertexShader = s.vertexShader.replace(
    "#include <color_vertex>",
    `#ifdef USE_INSTANCING_COLOR
     vColor=vec4(color.r>.999 && color.g>.999?instanceColor:color,1.);
     #else
     vColor=vec4(color,1.);
     #endif`,
  );
};
// Only the populated prefix changes. A skipped render must not accumulate ranges.
export function uploadInstances(mesh: T.InstancedMesh) {
  if (!mesh.count) return;
  for (const attribute of [mesh.instanceMatrix, mesh.instanceColor]) {
    if (!attribute) continue;
    attribute.clearUpdateRanges();
    attribute.addUpdateRange(0, mesh.count * attribute.itemSize);
    attribute.needsUpdate = true;
  }
}
export function motorPool(scene: T.Scene) {
  const meshes = shells.map((g) => {
    const mesh = new T.InstancedMesh(g, enamel, 320);
    mesh.frustumCulled = false;
    mesh.castShadow = mesh.receiveShadow = true;
    // Empty pools can be compiled before their first vehicle is spawned.
    mesh.setColorAt(0, new T.Color(0xffffff));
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
      for (const m of meshes) uploadInstances(m);
    },
  };
}
