import { Scene } from "three";
import { layer } from "./buildings.ts";
import { streetLife } from "./life.ts";
import { fresh, ground } from "./city.ts";
export function count(scene) {
  let triangles = 0,
    shadow = 0;
  scene.traverseVisible((m) => {
    if (!m.geometry) return;
    const n =
      ((m.geometry.index ?? m.geometry.attributes.position).count / 3) *
      (m.isInstancedMesh ? m.count : 1);
    triangles += n;
    if (m.castShadow) shadow += n;
  });
  return { triangles, shadow };
}
const city = fresh(17),
  board = city.board;
for (let x = -24; x <= 13; x++)
  for (let z = -12; z <= 12; z++) {
    const kind =
      z % 3 === 0 || x % 8 === 0
        ? "road"
        : ["house", "family", "market", "flats"][Math.abs(x + z) % 4];
    board[x + "," + z] = { x, z, kind, turn: 0, level: 1, progress: 0 };
  }
const scene = new Scene(),
  draw = layer(scene);
for (const [simple, far] of [
  [false, false],
  [true, false],
  [true, true],
]) {
  draw(
    board,
    undefined,
    false,
    ground(city),
    simple,
    undefined,
    undefined,
    far,
  );
  console.log({ simple, far, ...count(scene) });
}
const traffic = new Scene(),
  life = streetLife(traffic);
life.reset(board, ground(city), [], 1, 0);
for (const far of [false, true]) {
  life.update(0, false, 0, undefined, far);
  console.log({ traffic: life.positions().length, far, ...count(traffic) });
}
