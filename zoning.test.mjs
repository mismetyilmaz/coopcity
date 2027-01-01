import test from "node:test";
import assert from "node:assert/strict";
import { fresh, execute, key } from "./city.ts";
import { config, home, shop, plant } from "./config.ts";
import { cityBudget } from "./economy.ts";
import { portable, restore } from "./archive.ts";
import { step } from "./rtdb.ts";
import { apply } from "./room.ts";
import { applyZones, demand, develop, fillFrom, frontier, unlockOf, zoneBatch, zoneKinds, zoneStatus, zoneUnlock } from "./zoning.ts";

const use = (name) => zoneKinds.findIndex((z) => z.name === name);
function town(patch = {}) {
  const c = { ...fresh(21), steady: 2, cash: 5000, jobs: true, production: true, ...patch };
  return execute(c, { type: "road", at: { x: 13, z: -1 }, end: { x: 0, z: -1 }, turn: 0 }, "local");
}
const strip = (x0, x1, rows) => {
  const out = [];
  for (let x = x0; x <= x1; x++) for (const z of rows) out.push({ x, z });
  return out;
};
const built = (c) => Object.values(c.board).filter((p) => p.kind !== "road");
function run(c, n) {
  for (let i = 0; i < n; i++) c = develop(c);
  return c;
}
test("every zone lists real buildings of its own sector", () => {
  const seen = new Set();
  for (const z of zoneKinds)
    for (const k of z.lots) {
      assert.ok(!seen.has(k), k);
      seen.add(k);
      assert.ok({ homes: home, shops: shop, offices: shop, industry: plant }[z.sector](k), k);
    }
  assert.ok(zoneKinds.length >= 12);
});
test("private builders raise matching buildings free of charge", () => {
  const base = town();
  let c = applyZones(base, strip(2, 11, [-2, 0]), use("Küçük ev"));
  assert.equal(c.zones.length, 20);
  c = run(c, 30);
  const lots = built(c);
  assert.ok(lots.length >= 12, String(lots.length));
  assert.equal(c.cash, base.cash);
  assert.ok(lots.every((p) => zoneKinds[0].lots.includes(p.kind) && p.paid === 0));
  // Demolition of a free building must not hand out money.
  const gone = execute(c, { type: "remove", at: lots[0], turn: 0 }, "local");
  assert.equal(gone.cash, c.cash);
  assert.equal(gone.board[lots[0].x + "," + lots[0].z], undefined);
  assert.deepEqual(execute(gone, {type:"undo"}, "local").board, c.board);
});
test("zoning waits for a street and may come first", () => {
  const c = { ...fresh(21), steady: 2, cash: 5000 };
  const painted = applyZones(c, strip(4, 8, [-2]), 0);
  assert.equal(develop(painted), painted);
  assert.equal(zoneStatus(painted, cityBudget(painted)).roadless, 5);
  const linked = execute(painted, { type: "road", at: { x: 13, z: -1 }, end: { x: 2, z: -1 }, turn: 0 }, "local");
  assert.equal(built(develop(linked)).length, 1);
});
test("dense zones wait for population, demand stops endless shops", () => {
  const c = applyZones(town(), strip(2, 11, [-2, -3]), use("Yüksek blok"));
  assert.ok(zoneUnlock(c, use("Yüksek blok")) > 0);
  assert.equal(develop(c), c);
  const grown = run({ ...c, peak: 500 }, 12);
  assert.ok(built(grown).length >= 3);
  assert.ok(built(grown).every((p) => ["residence", "tower"].includes(p.kind) && p.plot.w === 2));
  const shops = run(applyZones(town(), strip(2, 11, [-2, 0]), use("Mahalle dükkânı")), 30);
  assert.ok(built(shops).length >= 1 && built(shops).length < 6, String(built(shops).length));
});
test("offices and the new small kinds can be built and pay taxes", () => {
  for (const [name, kind] of [["Gecekondu", "shack"], ["Küçük ofis", "bureau"], ["Gökdelen", "skyscraper"]]) {
    let c = applyZones({ ...town(), peak: 500 }, strip(7, 11, [0]), use("Müstakil"));
    c = run(c, 8);
    c = { ...applyZones(c, strip(1, 6, [-2, -3]), use(name)), peak: 500 };
    const next = run(c, 10);
    assert.ok(built(next).some((p) => p.kind === kind), name);
    assert.ok(cityBudget(next).gross > 0);
  }
  assert.ok(unlockOf(town(), "skyscraper") > unlockOf(town(), "bureau"));
});
test("street fill stays on free land beside roads, zones survive a save", () => {
  const c = town(), cells = fillFrom(c, { x: 5, z: -2 });
  const near = new Set(frontier(c).map(key));
  assert.ok(cells.length > 20 && cells.length <= zoneBatch);
  assert.ok(cells.every((p) => near.has(key(p)) && !c.board[key(p)]));
  const z = applyZones(c, cells, use("Villa"));
  const back = restore(portable({ title: "Deneme", elapsed: 0, city: z, camera: { x: 0, z: 0, scale: 1, angle: 0, selected: null } }));
  assert.equal(back.city.zones.length, z.zones.length);
  assert.equal(applyZones(z, cells, -1).zones.length, 0);
});
test("demand stays within 0 and 100", () => {
  for (const c of [town(), run(applyZones(town(), strip(2, 11, [-2, 0]), 0), 20)])
    for (const n of Object.values(demand(c, cityBudget(c)))) assert.ok(n >= 0 && n <= 100);
});
test("online zoning is deterministic, owned and rate limited", () => {
  let n = 0;
  const log = [], t0 = 1.8e12;
  let room;
  const seqs = {};
  const send = (uid, action, time, title) => {
    const join = action.type === "join";
    const e = { n, uid, time, join, body: JSON.stringify({ action, title, seq: (seqs[uid] ?? 0) + 1, v: n ? 28 : 30, seed: n ? undefined : 21 }) };
    assert.ok(e.body.length <= 2048);
    const next = step(room, e);
    if (next === room) return false;
    room = next;
    log.push(e);
    n++;
    if (!join) seqs[uid] = (seqs[uid] ?? 0) + 1;
    return true;
  };
  send("a", { type: "join", name: "Ada" }, t0, "Kent");
  send("b", { type: "join", name: "Efe" }, t0 + 1);
  send("a", { type: "play", cmd: { type: "road", at: { x: 13, z: -1 }, end: { x: 0, z: -1 }, turn: 0 } }, t0 + 10);
  const flat = (cells) => cells.flatMap((p) => [p.x, p.z]);
  assert.ok(send("a", { type: "zone", use: 0, cells: flat(strip(2, 11, [-2])) }, t0 + 20));
  assert.ok(send("b", { type: "zone", use: 0, cells: flat(strip(2, 11, [0])) }, t0 + 30));
  // Nobody repaints or clears land zoned by somebody else.
  assert.throws(() => send("b", { type: "zone", use: -1, cells: [2, -2] }, t0 + 31));
  const cash = room.players.a.cash;
  assert.ok(send("a", { type: "develop" }, t0 + 5000));
  assert.throws(() => send("a", { type: "develop" }, t0 + 5500));
  assert.ok(send("b", { type: "develop" }, t0 + 6000));
  assert.equal(room.players.a.cash, cash);
  const lots = built(room.city);
  assert.ok(lots.some((p) => p.owner === "a" && p.z === -2) && lots.some((p) => p.owner === "b" && p.z === 0));
  let replay;
  for (const e of log) replay = step(replay, e);
  assert.deepEqual(replay, room);
  for (const cells of [[1], [1, 2.5], [], Array(2 * zoneBatch + 2).fill(1)])
    assert.throws(() => apply(structuredClone(room), "a", { type: "zone", use: 0, cells }, t0 + 7000, seqs.a + 1));
  const wide = flat(strip(-20, 29, [-50, -49, -48])).slice(0, 2 * zoneBatch);
  assert.ok(JSON.stringify({ action: { type: "zone", use: 14, cells: wide }, seq: 99999, v: 28 }).length < 2048);
});
test("Tek kare imar ve silme komşu kareyi değiştirmez", () => {
  const a = {x:4,z:-2}, b = {x:5,z:-2};
  const first = applyZones(town(), [a], use("Villa"));
  assert.equal(first.zones.length, 1);
  const pair = applyZones(first, [b], use("Villa"));
  assert.equal(pair.zones.length, 2);
  assert.deepEqual(applyZones(pair, [b], -1).zones, first.zones);
});
test("Eski sanayi alanlarında kendiliğinden üretim tesisi oluşmaz", () => {
  const c = applyZones(town({peak:1000}), strip(2,11,[-2,-3,-4]), use("Tarım"));
  assert.equal(develop(c), c);
});
