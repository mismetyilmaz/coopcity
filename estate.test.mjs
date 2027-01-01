import test from "node:test";
import assert from "node:assert/strict";
import { key } from "./city.ts";
import { step } from "./rtdb.ts";
import { blockCells, blockIds, blockOf, blocksOf, estateRules, landFor } from "./estate.ts";
import { pack, zoneKinds, develop, applyZones } from "./zoning.ts";
import { fresh, execute, plan } from "./city.ts";

function town() {
  let n = 0, time = 1.8e12, room;
  const seqs = {}, log = [];
  const send = (uid, action, wait = 10) => {
    time += wait;
    const join = action.type === "join";
    const e = { n, uid, time, join, body: JSON.stringify({ action, title: n ? undefined : "Kent", seq: (seqs[uid] ?? 0) + 1, v: n ? 28 : 30, seed: n ? undefined : 21 }) };
    const next = step(room, e);
    room = next;
    log.push(e);
    n++;
    if (!join) seqs[uid] = (seqs[uid] ?? 0) + 1;
    return room;
  };
  send("a", { type: "join", name: "Ada" });
  send("b", { type: "join", name: "Efe" });
  return { send, log, get room() { return room; } };
}
const play = (type, x, z, more = {}) => ({ type: "play", cmd: { type, at: { x, z }, turn: 0, ...more } });
const claim = (block) => ({ type: "estate", op: "claim", block });
function pair() {
  const t = town();
  t.send("a", { type: "estate", op: "start" });
  t.send("a", claim("0,0"));
  t.send("b", claim("0,-1"));
  return t;
}
const replay = (t) => {
  let r;
  for (const e of t.log) r = step(r, e);
  assert.deepEqual(r, t.room);
};
test("blocks leave common strips and the town entrance free", () => {
  for (let x = 3; x <= 12; x++) assert.equal(blockOf({ x, z: 1 }), "0,0");
  for (const p of [{ x: 13, z: 5 }, { x: 14, z: 5 }, { x: 5, z: 0 }, { x: 5, z: -1 }]) assert.equal(blockOf(p), undefined);
  const t = pair();
  assert.equal(blockIds(t.room.city).length, 64);
  assert.ok(blockCells("0,0").every((p) => blockOf(p) === "0,0"));
});
test("nobody builds, zones or digs on a member's land without permission", () => {
  const t = pair();
  t.send("a", play("road", 14, -1, { at: { x: 13, z: -1 }, end: { x: 3, z: -1 } }));
  t.send("a", play("house", 5, 1));
  const before = t.room.city;
  for (const a of [
    play("house", 6, 1),
    play("road", 7, 5, { end: { x: 10, z: 5 } }),
    play("decor", 8, 3, { decor: "tree" }),
    play("grade", 2, 3),
    play("remove", 5, 1),
    { type: "zone", use: 0, cells: [6, 1, 7, 1] },
    { type: "zone", use: -1, cells: [6, 1] },
  ])
    assert.throws(() => t.send("b", a), undefined, JSON.stringify(a));
  assert.equal(t.room.city, before);
  assert.throws(() => t.send("b", claim("0,0")), /estateTaken/);
  t.send("a", { type: "estate", op: "trust", to: "b", on: true });
  t.send("b", play("house", 6, 1));
  assert.equal(t.room.city.board["6,1"].owner, "b");
  // Permission to build is not permission to demolish.
  assert.throws(() => t.send("b", play("remove", 5, 1)));
  t.send("a", { type: "estate", op: "trust", to: "b", on: false });
  assert.throws(() => t.send("b", play("house", 7, 1)));
  // The landlord clears a guest's house and the guest gets the refund.
  const cash = t.room.players.b.cash, own = t.room.players.a.cash, paid = t.room.city.board["6,1"].paid;
  t.send("a", play("remove", 6, 1));
  assert.equal(t.room.city.board["6,1"], undefined);
  assert.equal(t.room.players.b.cash, cash + Math.floor(paid / 2));
  assert.equal(t.room.players.a.cash, own);
  replay(t);
});
test("main roads and public buildings are paid from the common budget", () => {
  const t = pair();
  const cash = t.room.players.a.cash, purse = t.room.city.estates.purse;
  t.send("a", play("road", 13, -1, { end: { x: 3, z: -1 } }));
  const road = t.room.city.board["8,-1"];
  assert.ok(road.shared && road.by === "a" && !road.owner);
  assert.equal(t.room.players.a.cash, cash);
  const spent = purse - t.room.city.estates.purse;
  assert.ok(spent > 0);
  // A street from the strip into own land splits its bill.
  t.send("a", play("road", 8, 0, { end: { x: 8, z: 4 } }));
  assert.equal(t.room.city.board["8,3"].owner, "a");
  assert.ok(t.room.city.board["8,0"].shared);
  assert.ok(t.room.players.a.cash < cash);
  // Homes never stand on common land, parks do.
  assert.throws(() => t.send("a", play("house", 16, 1)), /estateCommon/);
  for (const x of [3, 4, 5, 6]) t.send("a", play("house", x, 1));
  for (const x of [3, 4, 5, 6]) t.send("b", play("house", x, -2));
  const mid = t.room.city.estates.purse;
  t.send("b", play("park", 16, 1));
  assert.ok(t.room.city.board["16,1"].shared && t.room.city.estates.purse < mid);
  // Only the author or the founder takes common work down, refunded to the budget.
  assert.throws(() => t.send("b", play("remove", 3, -1)));
  const low = t.room.city.estates.purse;
  t.send("a", play("remove", 16, 1));
  assert.ok(t.room.city.estates.purse > low);
  // A block with common buildings cannot be taken.
  t.send("b", play("park", 16, 1));
  assert.throws(() => t.send("b", claim("1,0")), /estateBusy/);
  t.send("b", { type: "estate", op: "give", amount: 100 });
  replay(t);
});
test("more blocks cost money and the budget earns daily", () => {
  const t = pair(), cash = t.room.players.a.cash;
  t.send("a", claim("-1,0"));
  assert.equal(t.room.players.a.cash, cash - estateRules.price);
  assert.equal(blocksOf(t.room.city, "a").length, 2);
  t.send("a", { type: "estate", op: "leave", block: "-1,0" });
  assert.equal(blocksOf(t.room.city, "a").length, 1);
  t.send("a", play("road", 13, -1, { end: { x: 3, z: -1 } }));
  for (const x of [3, 4, 5, 6, 7, 8]) t.send("a", play("house", x, 1, { turn: 2 }));
  const purse = t.room.city.estates.purse, day = t.room.city.day;
  t.send("a", { type: "tick" }, 700000);
  assert.ok(t.room.city.day > day && t.room.city.estates.purse !== purse);
  replay(t);
});
test("an older room hands blocks to whoever built there", () => {
  const t = town();
  t.send("a", play("road", 13, -1, { end: { x: 3, z: -1 } }));
  for (const x of [4, 5, 6]) t.send("a", play("house", x, 1));
  t.send("b", play("house", 7, 1));
  t.send("b", { type: "zone", use: 0, cells: [8, 1, 8, -2] });
  t.send("b", { type: "estate", op: "start" });
  const c = t.room.city;
  assert.equal(c.estates.blocks["0,0"], "a");
  assert.equal(c.estates.host, "a");
  assert.ok(c.board["8,-1"].shared);
  assert.equal(c.zones.length, 0);
  assert.throws(() => t.send("b", play("house", 8, 1)), /estateForeign/);
  t.send("a", play("remove", 7, 1));
  assert.equal(landFor(t.room.city, "b", { x: 5, z: 1 }), "foreign");
  assert.throws(() => t.send("b", { type: "estate", op: "start" }));
  replay(t);
});
const use = (name) => zoneKinds.findIndex((z) => z.name === name);
const rect = (x0, x1, z0, z1) => {
  const out = [];
  for (let x = x0; x <= x1; x++) for (let z = z0; z <= z1; z++) out.push({ x, z });
  return out;
};
test("large buildings need whole sites and leave no surprise gaps", () => {
  let c = { ...fresh(21), steady: 2, cash: 5000, jobs: true, production: true };
  c = execute(c, { type: "road", at: { x: 13, z: -1 }, end: { x: 0, z: -1 }, turn: 0 }, "local");
  const tower = use("Yüksek blok");
  assert.equal(pack(c, rect(4, 4, 0, 0), tower).lots.length, 0);
  assert.equal(pack(c, rect(4, 9, 0, 0), tower).lots.length, 0);
  const odd = pack(c, rect(4, 8, 0, 1), tower);
  assert.equal(odd.lots.length, 2);
  assert.equal(odd.waste.length, 2);
  const deep = pack(c, rect(4, 7, 0, 3), tower);
  assert.equal(deep.lots.length, 2);
  assert.equal(deep.waste.length, 8);
  c = { ...applyZones(c, rect(2, 11, 0, 1), tower), peak: 500 };
  for (let i = 0; i < 20; i++) c = develop(c);
  assert.equal(Object.values(c.board).filter((p) => p.plot?.w === 2).length, 5);
  assert.equal(c.zones.length, 0);
});
test("plans carry the same land errors the room enforces", () => {
  const t = pair();
  const r = plan({ ...t.room.city, cash: 25000 }, { type: "house", at: { x: 5, z: 1 }, turn: 0 }, "b");
  assert.equal(r.error, "estateForeign");
  assert.equal(key({ x: 1, z: 2 }), "1,2");
});
