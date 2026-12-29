import * as T from "three";
import { config, type Lot } from "./config.ts";
import { ui } from "./tr.ts";
// All storefront lettering shares a single texture and draw call.
export function shopSigns(scene: T.Scene) {
  const labels = [
    ...Object.keys(config.services),
    ...Object.keys(config.shops),
  ] as Lot[];
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 512;
  const ctx = c.getContext("2d")!;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#fff8de";
  ctx.font = "bold 28px system-ui";
  labels.forEach((k, i) =>
    ctx.fillText(
      ui[k].toLocaleUpperCase("tr-TR"),
      (i % 4) * 256 + 128,
      Math.floor(i / 4) * 40 + 20,
      242,
    ),
  );
  const map = new T.CanvasTexture(c);
  map.colorSpace = T.SRGBColorSpace;
  const mat = new T.MeshBasicMaterial({
    map,
    alphaTest: 0.3,
    transparent: true,
    depthWrite: false,
  });
  const mesh = new T.Mesh(new T.BufferGeometry(), mat);
  scene.add(mesh);
  let points: number[] = [],
    uv: number[] = [];
  function add(k: Lot, root: T.Matrix4) {
    const i = labels.indexOf(k);
    for (const a of [1, -1]) {
      for (const [u, v] of [
        [0, 0],
        [1, 0],
        [1, 1],
        [0, 0],
        [1, 1],
        [0, 1],
      ]) {
        const p = new T.Vector3(
          (u - 0.5) * a * 0.72,
          0.416 + v * 0.112,
          0.365 * a,
        ).applyMatrix4(root);
        points.push(p.x, p.y, p.z);
        uv.push(
          ((i % 4) + u) * 0.25,
          1 - ((Math.floor(i / 4) + 1 - v) * 40) / 512,
        );
      }
    }
  }
  function finish() {
    mesh.geometry.dispose();
    mesh.geometry = new T.BufferGeometry();
    mesh.geometry.setAttribute(
      "position",
      new T.Float32BufferAttribute(points, 3),
    );
    mesh.geometry.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    mesh.visible = points.length > 0;
    points = [];
    uv = [];
  }
  return { add, finish };
}
