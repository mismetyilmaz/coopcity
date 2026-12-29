import { tile, start, reduce } from "./world.ts";
import test from "node:test";
import assert from "node:assert/strict";
test("Nehir kesintisiz ve üç kare genişliğinde", () => {
  let prev;
  for (let z = -20; z <= 20; z++) {
    const water = Array.from({ length: 41 }, (_, i) => i - 20).filter(
      (x) => tile(x, z).water,
    );
    assert.equal(water.length, 3);
    if (prev !== undefined) assert(Math.abs(prev - water[0]) <= 1);
    prev = water[0];
  }
});
test("Kamera sınırları", () => {
  assert.equal(reduce(start, { type: "zoom", value: 12 }).scale, 3);
  assert.equal(reduce(start, { type: "zoom", value: 0.01 }).scale, 0.65);
  assert.equal(reduce(start, { type: "pan", dx: 100, dz: 0 }).x, 20);
});
test("Kare seçimi ve iptal", () => {
  assert.equal(tile(21, 0), null);
  const next = reduce(start, { type: "select", x: 0, z: 0 });
  assert.equal(next.selected.water, false);
  assert.equal(start.selected, null);
  assert.deepEqual(reduce(next, { type: "clear" }), start);
});
import { initial, plan, execute } from "./city.ts";
const cmd = (type, x, z, end, turn = 0) => ({ type, at: { x, z }, end, turn });
const run = (s, c) => execute(s, c, "a");
const street = run(initial, cmd("road", -1, 0, { x: 2, z: 0 }));
const block = run(street, cmd("house", 0, 1, undefined, 1));
test("Yol kesişiminde çift ücret yok", () => {
  assert.equal(street.cash, 2960);
  const cross = run(street, cmd("road", 1, -2, { x: 1, z: 2 }));
  assert.equal(cross.cash, 2920);
  assert.equal(Object.keys(cross.board).length, 8);
});
test("Geçersiz veya pahalı yol kısmen kurulmaz", () => {
  for (const end of [
    { x: -3, z: 0 },
    { x: 21, z: 0 },
  ]) {
    assert.equal(run(initial, cmd("road", 0, 0, end)), initial);
  }
  assert.equal(plan({ ...initial, cash: 5 }, cmd("road", 0, 0)).error, "funds");
});
test("Ev komşuluk, yön, çakışma ve son yol koruması", () => {
  assert.equal(block.board["0,1"].turn, 1);
  assert.equal(run(initial, cmd("house", 0, 1)), initial);
  assert.equal(run(block, cmd("house", 0, 1)), block);
  assert.equal(run(block, cmd("remove", 0, 0)), block);
});
test("Sadece kendi son işlemini geri alır, iade tam tersine çevrilir", () => {
  const s = run(block, cmd("remove", 0, 1));
  assert.equal(s.cash, 2910);
  assert.equal(execute(s, { type: "undo" }, "b"), s);
  const restored = run(s, { type: "undo" });
  assert.equal(restored.cash, block.cash);
  assert.deepEqual(restored.board, block.board);
  assert.equal(run(restored, { type: "undo" }), restored);
});
test("Köprü yalnızca su üzerinde ve iki kıyı arasında tek parça", () => {
  assert.equal(run(initial, cmd("bridge", 0, 0)), initial);
  const s = run(initial, cmd("bridge", -3, 0));
  assert.equal(s.cash, 2880);
  assert.deepEqual(Object.keys(s.board), ["-4,0", "-3,0", "-2,0"]);
  const removed = run(s, cmd("remove", -2, 0));
  assert.deepEqual(removed.board, {});
  assert.equal(removed.cash, 2940);
});
