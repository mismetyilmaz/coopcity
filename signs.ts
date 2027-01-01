import * as T from "three";
import { joint, config, zonedOnly, type Lot } from "./config.ts";
import { circularText, ui } from "./tr.ts";
// All storefront lettering shares a single texture and draw call.
function atlas() {
  const labels = [
    ...Object.keys(config.services).filter((k) => !joint(k)),
    ...Object.keys(config.shops).filter((k) => !zonedOnly.has(k as Lot)),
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
  ctx.fillText(circularText.office.toLocaleUpperCase("tr-TR"), 512, 484, 236);
  const letters = "HOTEL";
  letters
    .split("")
    .forEach((letter, i) => ctx.fillText(letter, 32 + i * 48, 484));
  const map = new T.CanvasTexture(c);
  map.colorSpace = T.SRGBColorSpace;
  const mat = new T.MeshBasicMaterial({
    map,
    alphaTest: 0.3,
    transparent: true,
    depthWrite: false,
  });
  return mat;
}
let shared: T.MeshBasicMaterial | undefined;
export function shopSigns(scene: T.Scene) {
  const labels = [
    ...Object.keys(config.services).filter((k) => !joint(k)),
    ...Object.keys(config.shops).filter((k) => !zonedOnly.has(k as Lot)),
  ] as Lot[];
  const mesh = new T.Mesh(new T.BufferGeometry(), (shared ??= atlas()));
  scene.add(mesh);
  let points: number[] = [],
    uv: number[] = [];
  function add(k: Lot | "wardHall", root: T.Matrix4, large = false) {
    const i = k === "wardHall" ? 0 : labels.indexOf(k);
    // Zone-only offices carry no lettering.
    if (i < 0) return;
    function print(
      x: number,
      y: number,
      z: number,
      w: number,
      h: number,
      side: number,
      letter = -1,
    ) {
      for (const [u, v] of [
        [0, 0],
        [1, 0],
        [1, 1],
        [0, 0],
        [1, 1],
        [0, 1],
      ]) {
        const p = new T.Vector3(
          x + (u - 0.5) * side * w,
          y + (v - 0.5) * h,
          z,
        ).applyMatrix4(root);
        points.push(p.x, p.y, p.z);
        if (k === "wardHall")
          uv.push(
            (512 + (u - 0.5) * 256) / 1024,
            1 - (484 + (0.5 - v) * 40) / 512,
          );
        else if (letter < 0)
          uv.push(
            ((i % 4) + u) * 0.25,
            1 - ((Math.floor(i / 4) + 1 - v) * 40) / 512,
          );
        else
          uv.push(
            (32 + letter * 48 + (u - 0.5) * 36) / 1024,
            1 - (484 + (0.5 - v) * 38) / 512,
          );
      }
    }
    if (k === "wardHall") {
      print(0, 0.626, 0.491, 0.78, 0.124, 1);
      print(0, 0.55, -0.417, 0.75, 0.12, -1);
      return;
    }
    if (large) {
      if (k === "mall") print(0, 0.76, 1.835, 0.915, 0.218, 1);
      if (k === "hospital") print(-0.4, 0.57, 1.314, 1.03, 0.138, 1);
      if (k === "university") print(0, 1.31, -0.036, 1.36, 0.163, 1);
      return;
    }
    for (const a of [1, -1]) print(0, 0.475, 0.383 * a, 0.702, 0.11, a);
    if (k === "hotel")
      for (let j = 0; j < 5; j++)
        print(0.33, 1.753 - j * 0.275, 0.442, 0.132, 0.222, 1, j);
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
