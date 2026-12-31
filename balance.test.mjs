import test from "node:test";
import assert from "node:assert/strict";
import { Scene } from "three";
import { step } from "./rtdb.ts";
import { apply } from "./room.ts";
import { budget } from "./economy.ts";
import { personalGate, residentsOf, fresh, ground } from "./city.ts";
import { price, config } from "./config.ts";
import { climate } from "./climate.ts";
import { streetLife } from "./life.ts";
import { rearOffer, extendRear } from "./boulevard.ts";
function event(v, time, n = 0) {
  return {
    n,
    uid: "a",
    time,
    join: !n,
    body: JSON.stringify({
      v,
      seq: 1,
      title: "Kıyı",
      seed: 21,
      action: n
        ? { type: "tick" }
        : { type: "join", name: "Ada", boulevard: true },
    }),
  };
}
function setup() {
  const r = step(undefined, event(28, 0));
  apply(r, "b", { type: "join", name: "Elif" }, 0);
  for (const [id, slot] of [
    ["a", 4],
    ["b", 5],
  ])
    apply(r, id, { type: "settle", slot, name: "Mahalle " + id }, 0, 1);
  return r;
}
const build = (r, id, type, z) =>
  apply(
    r,
    id,
    { type: "play", cmd: { type, at: { x: id === "a" ? 9 : 11, z }, turn: 0 } },
    1,
    r.players[id].seq + 1,
  );
test("6.7.2 · Altı gün bir saat, eski olaylarda 30 saniye korunur", () => {
  let r = step(undefined, event(28, 0));
  for (let i = 1; i <= 6; i++) {
    assert.equal(step(r, event(28, 600000 * i - 1, i)).city.day, i);
    r = step(r, event(28, 600000 * i, i));
    assert.equal(r.city.day, i + 1);
  }
  const old = step(step(undefined, event(27, 0)), event(27, 30000, 1));
  assert.equal(old.city.day, 2);
  assert.equal(step(old, event(28, 60000, 2)).city.day, 2);
  assert.equal(step(old, event(28, 630000, 2)).city.day, 3);
  assert.equal(config.daySeconds, 600);
  assert(climate(1, 21, 299 / 600).night < 0.5);
  assert(climate(1, 21, 301 / 600).night > 0.5);
});
test("6.7.2 · Komşunun nüfusu işletme kilidini açmaz", () => {
  const r = setup();
  for (const z of [-10, -9, -8]) build(r, "a", "house", z);
  assert.equal(residentsOf(r.city, "a"), 12);
  assert.equal(residentsOf(r.city, "b"), 0);
  assert.throws(() => build(r, "b", "market", -7));
  assert.equal(r.players.b.cash, 2000);
  build(r, "a", "market", -7);
  assert.equal(r.players.a.cash, 850);
  assert.equal(personalGate(r.city, "park"), 16);
  assert.equal(personalGate(r.city, Object.keys(config.plants)[0]), 24);
  assert.equal(price("park", false, true), 1100);
  assert.equal(price("house", false, true), 100);
});
test("6.7.2 · Doğu parseli kaldırılan otoyolun yerinden kesintisiz büyür", () => {
  const r = setup(),
    o = rearOffer(r.city, "b");
  assert.equal(o.pass, false);
  assert.equal(o.cells[0].x, 21);
  const next = extendRear(r.city, "b", 0, o.price);
  assert.equal(rearOffer(next, "b").cells[0].x, 25);
});
test("6.7.2 · Tek park mutluluğu doldurmaz, her ihtiyaç grubu önemlidir", () => {
  const c = fresh(21);
  for (const [i, kind] of [
    "house",
    "park",
    "school",
    "clinic",
    "fire",
    "market",
    "bakery",
    "pharmacy",
  ].entries()) {
    const x = i === 7 ? 13 : 14 + i,
      z = 1;
    c.board = { ...c.board };
    c.board["13,0"] = {
      x: 13,
      z: 0,
      level: 1,
      progress: 0,
      turn: 0,
      kind: "road",
      road: "street",
    };
    c.board[x + "," + z] = { x, z, kind, level: 1, turn: 0, progress: 0 };
    const b = budget(
      c.board,
      "normal",
      undefined,
      false,
      true,
      true,
      false,
      false,
      false,
      undefined,
      false,
      undefined,
      undefined,
      undefined,
      true,
    );
    const h = b.houses.get(c.board["14,1"]);
    if (i === 1) assert(h.happy < 60);
    if (i < 7) assert(h.happy < 100);
    else assert.equal(h.happy, 100);
  }
});
test("6.7.2 · Ev ekleme ve gün değişimi araç ve yaya konumlarını korur", () => {
  const c = fresh(21),
    l = streetLife(new Scene());
  l.reset(c.board, ground(c), [], 1);
  l.update(1000);
  const before = l.positions();
  assert(before.length > 1);
  const board = structuredClone(c.board);
  board["14,1"] = {
    kind: "house",
    x: 14,
    z: 1,
    level: 1,
    turn: 0,
    progress: 0,
  };
  l.reset(board, ground(c), [], 1);
  assert.deepEqual(l.positions(), before);
  l.reset(board, ground(c), [], 2);
  assert.deepEqual(l.positions(), before);
});
