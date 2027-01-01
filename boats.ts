import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

function tinted(g: T.BufferGeometry, color: string) {
  const out = g.index ? g.toNonIndexed() : g,
    c = new T.Color(color),
    n = out.attributes.position.count,
    data = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) data.set([c.r, c.g, c.b], i * 3);
  out.setAttribute("color", new T.BufferAttribute(data, 3));
  return out;
}
/** A hull outline with a pointed bow towards +x. */
function outline(length: number, width: number) {
  const s = new T.Shape(),
    a = length / 2,
    b = width / 2;
  s.moveTo(-a, -b * 0.82);
  s.quadraticCurveTo(-a * 0.2, -b * 1.12, a * 0.42, -b * 0.8);
  s.quadraticCurveTo(a * 0.8, -b * 0.48, a, 0);
  s.quadraticCurveTo(a * 0.8, b * 0.48, a * 0.42, b * 0.8);
  s.quadraticCurveTo(-a * 0.2, b * 1.12, -a, b * 0.82);
  s.closePath();
  return s;
}
function slab(length: number, width: number, y: number, h: number, color: string, shift = 0) {
  return tinted(
    new T.ExtrudeGeometry(outline(length, width), { depth: h, bevelEnabled: false, curveSegments: 6 })
      .rotateX(-Math.PI / 2)
      .translate(shift, y, 0),
    color,
  );
}
function box(x: number, y: number, z: number, w: number, h: number, d: number, color: string) {
  return tinted(new T.BoxGeometry(w, h, d).translate(x, y, z), color);
}
function ferry(hull: string, funnel: string) {
  const parts = [
    slab(1.02, 0.33, -0.07, 0.08, "#7d2f28"),
    slab(1.08, 0.36, 0.01, 0.1, hull),
    slab(1.09, 0.37, 0.11, 0.018, "#f3efe4"),
    slab(0.74, 0.27, 0.128, 0.1, "#f6f4ec", -0.08),
    slab(0.78, 0.3, 0.228, 0.014, "#dcd7c8", -0.08),
    slab(0.5, 0.21, 0.242, 0.082, "#f6f4ec", -0.06),
    slab(0.55, 0.24, 0.324, 0.012, "#dcd7c8", -0.06),
    box(0.1, 0.367, 0, 0.13, 0.07, 0.15, "#f6f4ec"),
    box(0.155, 0.375, 0, 0.03, 0.036, 0.13, "#273843"),
    tinted(new T.CylinderGeometry(0.034, 0.042, 0.13, 10).translate(-0.17, 0.4, 0), funnel),
    tinted(new T.CylinderGeometry(0.035, 0.035, 0.022, 10).translate(-0.17, 0.455, 0), "#23272b"),
    tinted(new T.CylinderGeometry(0.004, 0.004, 0.17, 4).translate(0.07, 0.48, 0), "#56616a"),
  ];
  for (const s of [-1, 1]) {
    for (let i = 0; i < 8; i++) parts.push(box(-0.36 + i * 0.074, 0.186, s * 0.1365, 0.045, 0.04, 0.012, "#2a3c48"));
    for (let i = 0; i < 5; i++) parts.push(box(-0.24 + i * 0.08, 0.288, s * 0.106, 0.05, 0.034, 0.012, "#2a3c48"));
  }
  return mergeGeometries(parts.map((p) => (p.deleteAttribute("uv"), p)));
}
function wake() {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 128;
  const g = c.getContext("2d")!;
  // The stern is at the right edge. Two arms open behind a churned middle.
  for (let i = 0; i < 900; i++) {
    const far = Math.random(),
      x = 250 - far * 240,
      arm = i % 3,
      spread = 8 + far * 46,
      y = 64 + (arm ? (arm === 1 ? 1 : -1) * spread : (Math.random() - 0.5) * (16 + far * 14)) + (Math.random() - 0.5) * (4 + far * 9);
    g.fillStyle = `rgba(255,255,255,${(1 - far) ** 1.6 * (arm ? 0.42 : 0.5)})`;
    g.beginPath();
    g.ellipse(x, y, 3 + Math.random() * 7, 1 + Math.random() * 1.6, arm ? (arm === 1 ? -0.19 : 0.19) : 0, 0, 7);
    g.fill();
  }
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  return t;
}
export function fleet(scene: T.Scene) {
  const paint = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.55 }),
    foam = new T.MeshBasicMaterial({ map: wake(), transparent: true, depthWrite: false, opacity: 0.6 }),
    trail = new T.PlaneGeometry(2.3, 1.05).rotateX(-Math.PI / 2).translate(-1.5, 0.022, 0);
  const ships = [ferry("#1f4460", "#e0a33c"), ferry("#f0ebde", "#b8402f")].map((g) => {
    const group = new T.Group();
    const hull = new T.Mesh(g, paint);
    hull.receiveShadow = true;
    group.add(hull, new T.Mesh(trail, foam));
    group.visible = false;
    scene.add(group);
    return group;
  });
  return {
    hide(from = 0) {
      for (let i = from; i < ships.length; i++) ships[i].visible = false;
    },
    place(i: number, x: number, z: number, yaw: number, time: number, night: number) {
      const s = ships[i];
      s.visible = true;
      s.position.set(x, -0.12 + 0.01 * Math.sin(time * 1.7 + i), z);
      s.rotation.set(0.018 * Math.sin(time * 1.3 + i), yaw, 0.012 * Math.sin(time * 1.1), "YXZ");
      foam.opacity = 0.6 - night * 0.42;
    },
  };
}
