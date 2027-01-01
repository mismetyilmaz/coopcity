import test from "node:test";
import assert from "node:assert/strict";
import * as T from "three";
import { budgets, frameGate, nextScale, restFor, scales } from "./graphics.ts";
import { thin } from "./thin.ts";

const drawn = (gate, rest, hz = 60) => {
  let n = 0;
  for (let i = 0; i < hz * 2; i++) if (gate((i * 1000) / hz, rest)) n++;
  return n / 2;
};
test("an untouched map draws half the frames", () => {
  assert.ok(Math.abs(drawn(frameGate(false), 1) - 60) <= 1);
  assert.ok(Math.abs(drawn(frameGate(false), 2) - 30) <= 1);
  assert.ok(Math.abs(drawn(frameGate(false), 2, 144) - 30) <= 1);
  assert.equal(restFor("auto", 100, true), 1);
  assert.equal(restFor("auto", 5000, true), 2);
  assert.equal(restFor("full", 5000, true), 1);
  assert.equal(restFor("save", 0, true), 2);
  assert.equal(restFor("full", 0, false), 3);
});
test("a touch wakes a resting map at once", () => {
  const gate = frameGate(false);
  assert.ok(gate(0, 3));
  assert.equal(gate(17, 3), false);
  assert.ok(gate(20, 1));
});
test("resolution drops under load and never bounces", () => {
  const b = budgets.high;
  assert.equal(nextScale(0, b * 0.9, b), 0);
  assert.equal(nextScale(0, b * 1.3, b), 1);
  assert.equal(nextScale(scales.length - 1, b * 9, b), scales.length - 1);
  for (let ms = 1; ms < 30; ms += 0.25) {
    // After a step down the same scene must not ask for the step back.
    if (nextScale(0, ms, b) === 1) assert.notEqual(nextScale(1, ms * scales[1] ** 2, b), 0, String(ms));
  }
});
test("thinning keeps whole leaves and the size of the crown", () => {
  const cards = [];
  for (let i = 0; i < 200; i++)
    cards.push(new T.PlaneGeometry(0.1, 0.1).translate(Math.sin(i * 2.4), i / 100, Math.cos(i * 2.4)).toNonIndexed());
  const all = new T.BufferGeometry();
  for (const n of ["position", "normal", "uv"])
    all.setAttribute(n, new T.Float32BufferAttribute(cards.flatMap((c) => [...c.attributes[n].array]), cards[0].attributes[n].itemSize));
  const { geometry, islands } = thin(all, 0.25);
  assert.equal(islands, 200);
  assert.equal(geometry.attributes.position.count, 50 * 6);
  geometry.computeBoundingBox();
  assert.ok(geometry.boundingBox.getSize(new T.Vector3()).y > 1.9);
});
