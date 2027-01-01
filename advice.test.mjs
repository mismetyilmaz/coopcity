import test from "node:test";
import assert from "node:assert/strict";
import { fresh, execute } from "./city.ts";
import { cityBudget, moodScore } from "./economy.ts";
import { advice, cityAdvice } from "./advice.ts";

const put = (c, kind, x, z) => execute(c, { type: kind, at: { x, z }, turn: 0 }, "local");
function town() {
  let c = { ...fresh(21), steady: 2, cash: 1e6, sandbox: true, jobs: true, production: true, districts: true };
  c = execute(c, { type: "road", at: { x: 13, z: -1 }, end: { x: 4, z: -1 }, turn: 0 }, "local");
  return put(c, "house", 10, -2);
}
const view = (c) => {
  const r = cityBudget(c), [p, h] = [...r.houses][0];
  return { r, p, h };
};
test("a promised gain is exactly what the game pays out", () => {
  let c = town();
  for (const kind of ["park", "nursery", "guard", "dental", "market", "cafe", "pharmacy"]) {
    const { r, p, h } = view(c);
    const tip = advice(c, r, p).find((t) => t.action?.tool === kind);
    assert.ok(tip, kind);
    const used = Object.keys(c.board);
    const x = [9, 8, 7, 6, 11, 12, 5].find((x) => !used.includes(x + ",-2"));
    c = put(c, kind, x, -2);
    const after = view(c).h;
    // New staff also raises the work bonus, which the service tip does not count.
    assert.equal(moodScore({ ...after.parts, work: h.parts.work }) - h.happy, tip.gain, kind);
  }
});
test("tips are sorted, useful and disappear once solved", () => {
  const c = town(), { r, p } = view(c), tips = advice(c, r, p);
  assert.ok(tips.length >= 5);
  assert.ok(tips.every((t, i) => t.gain > 0 && (!i || tips[i - 1].gain >= t.gain)));
  const d = put(c, "park", 9, -2), v = view(d);
  assert.ok(!advice(d, v.r, v.p).some((t) => t.id === "need-park"));
  assert.ok(cityAdvice(d, v.r).length);
});
