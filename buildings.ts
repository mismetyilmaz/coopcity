import * as T from "three";
import { adjacent, key, type Board, type Point } from "./city";
import { tile } from "./world";
const cube = new T.BoxGeometry();
export function layer(scene: T.Scene, ghost = false) {
  const mat = new T.MeshStandardMaterial({
    transparent: ghost,
    opacity: ghost ? 0.78 : 1,
    depthTest: !ghost,
    depthWrite: !ghost,
  });
  let mesh: T.InstancedMesh | undefined;
  return (board: Board, points?: Point[], bad = false) => {
    const pieces: [T.Matrix4, string][] = [];
    const shade = bad ? "#fa3841" : "#24ee84";
    for (const p of points ?? Object.values(board)) {
      const piece = board[key(p)];
      const turn = piece?.kind === "house" ? piece.turn : 0;
      const root = new T.Matrix4()
        .makeRotationY((turn * Math.PI) / 2)
        .setPosition(p.x, 0, p.z);
      function box(
        x: number,
        y: number,
        z: number,
        w: number,
        h: number,
        d: number,
        color: string,
        slant = 0,
      ) {
        const m = new T.Matrix4()
          .makeRotationZ(slant)
          .scale(new T.Vector3(w, h, d))
          .setPosition(x, y, z);
        pieces.push([m.premultiply(root), ghost ? shade : color]);
      }
      if (ghost)
        box(0, (tile(p.x, p.z)?.y ?? 0) + 0.04, 0, 0.97, 0.05, 0.97, shade);
      if (!piece || (bad && piece.kind !== "house")) continue;
      if (piece.kind === "road") {
        const asphalt = "#827c79";
        box(0, 0.021, 0, 0.74, 0.042, 0.74, asphalt);
        for (const n of adjacent(p)) {
          const k = board[key(n)]?.kind;
          const a = n.x - p.x,
            b = n.z - p.z;
          if (k === "road" || (k === "bridge" && a)) {
            box(
              a * 0.435,
              0.021,
              b * 0.435,
              a ? 0.13 : 0.74,
              0.042,
              b ? 0.13 : 0.74,
              asphalt,
            );
            box(
              a * 0.32,
              0.046,
              b * 0.32,
              a ? 0.18 : 0.04,
              0.008,
              b ? 0.18 : 0.04,
              "#fff2ce",
            );
          } else
            box(
              a * 0.39,
              0.03,
              b * 0.39,
              a ? 0.055 : 0.82,
              0.06,
              b ? 0.055 : 0.82,
              "#ebd6ae",
            );
        }
      } else if (piece.kind === "bridge") {
        box(0, 0.005, 0, 1, 0.09, 0.8, "#995236");
        for (let i = -2; i <= 2; i++)
          box(i * 0.2, 0.063, 0, 0.19, 0.03, 0.8, "#e5ad6a");
        for (const side of [-0.38, 0.38]) {
          box(0, 0.31, side, 1, 0.06, 0.055, "#b85434");
          for (const x of [-0.25, 0.25])
            box(x, 0.07, side, 0.075, 0.54, 0.075, "#814932");
        }
      } else {
        box(0, 0.04, 0, 0.89, 0.08, 0.86, "#efd6a3");
        box(0, 0.35, 0, 0.68, 0.57, 0.61, "#fff1ce");
        const roof = ["#db5639", "#358689", "#df9352"][Math.abs(p.x + p.z) % 3];
        for (const side of [-1, 1]) {
          box(0.192 * side, 0.72, 0, 0.52, 0.085, 0.78, roof, -side * 0.59);
          box(0.207 * side, 0.36, 0.315, 0.145, 0.165, 0.032, "#549da9");
          box(0.207 * side, 0.276, 0.33, 0.19, 0.03, 0.06, "#ad6140");
          box(0.345 * side, 0.36, 0, 0.02, 0.17, 0.22, "#579da7");
        }
        box(0, 0.67, 0, 0.34, 0.34, 0.61, "#ffdfab", Math.PI / 4);
        box(0, 0.236, 0.32, 0.16, 0.32, 0.044, "#945238");
        box(0.21, 0.81, -0.17, 0.107, 0.32, 0.12, "#ab6242");
      }
    }
    if (mesh) {
      scene.remove(mesh);
      mesh.dispose();
    }
    if (!pieces.length) return;
    mesh = new T.InstancedMesh(cube, mat, pieces.length);
    pieces.forEach(([m, c], i) => {
      mesh!.setMatrixAt(i, m);
      mesh!.setColorAt(i, new T.Color(c));
    });
    mesh.castShadow = mesh.receiveShadow = !ghost;
    mesh.renderOrder = ghost ? 10 : 0;
    scene.add(mesh);
  };
}
