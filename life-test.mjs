import { Scene } from "three";
import { streetLife } from "./life.ts";
import { fresh, execute } from "./city.ts";
import { layer } from "./buildings.ts";
import { lots, home } from "./config.ts";
import assert from "node:assert/strict";
const initial = fresh(21);
const scene = new Scene();
const life = streetLife(scene);
life.reset(initial.board, []);
life.update(1000);
const mesh = scene.children[0];
function locations() {
  const groups = { walk: [], car: [] };
  for (let i = 0; i < mesh.count; i++) {
    const a = mesh.instanceMatrix.array.subarray(i * 16, i * 16 + 16);
    assert(a.every(Number.isFinite));
    const w = Math.hypot(...a.slice(0, 3));
    if (Math.abs(w - 0.378) < 0.001) groups.car.push(a[12]);
    if (Math.abs(w - 0.055) < 0.001) groups.walk.push(a[12]);
  }
  return groups;
}
const start = locations();
life.update(1150);
for (const k of ["walk", "car"]) {
  assert(start[k].length > 0);
  assert.notDeepEqual(locations()[k], start[k]);
  console.log(k, start[k].length);
}
for (let n = 0; n < 500; n++) life.update(1200 + n * 120);
locations();
const models = new Scene();
const render = layer(models, true);
for (const kind in lots) {
  const p = { x: 14, z: 1 };
  const s = execute(
    { ...initial, cash: 5000, peak: 500 },
    { at: p, type: kind, turn: 1 },
    "me",
  );
  assert.equal(s.board["14,1"].kind, kind);
  for (let level = 1; level <= (home(kind) ? 3 : 1); level++) {
    s.board["14,1"].level = level;
    render(s.board, [p]);
    const part = models.children[0];
    for (const m of models.children)
      if (m.isInstancedMesh)
        assert(m.instanceMatrix.array.every(Number.isFinite));
    assert(part.count > 3);
    assert(part.instanceMatrix.array.every(Number.isFinite));
  }
}
console.log(Object.keys(lots).length, "models");
