import test from "node:test";
import assert from "node:assert/strict";
import { fresh, execute, plan } from "./city.ts";
import { encodePath, decodePath, pathLimit, validPath } from "./survey.ts";
import { connected, key } from "./network.ts";
import { links } from "./streets.ts";
import { step } from "./rtdb.ts";
import { config } from "./config.ts";

function town() {
  const city = { ...fresh(21), steady: 2, cash: 1e6, sandbox: true };
  for (let x = -24; x <= 14; x += 2)
    for (let z = -18; z <= 18; z += 2) city.cuts.push({ x, z });
  return city;
}
const draw = (points, road = "street") => {
  const path = encodePath(points.map(([x, z]) => ({ x, z })));
  const cell = (i) => ({ x: Math.round(path.at(i) / 100), z: Math.round(path.at(i + 1) / 100) });
  return { type: "road", road, alignment: "free", path, at: cell(0), end: cell(path.length - 2), turn: 0 };
};
const put = (city, c) => {
  assert.equal(plan(city, c, "local").error, "");
  return execute(city, c, "local");
};
const wave = Array.from({ length: 80 }, (_, i) => [13.6 - i * 0.2, -1 - Math.sin(i / 9) * 4 - i * 0.03]);

test("long scribbles fit in one online event", () => {
  const long = Array.from({ length: 900 }, (_, i) => ({ x: Math.cos(i / 20) * 9, z: Math.sin(i / 31) * 9 }));
  const path = encodePath(long);
  assert.ok(validPath(path) && path.length <= pathLimit);
  assert.deepEqual(decodePath(path).at(-1), { x: Math.round(long.at(-1).x * 100) / 100, z: Math.round(long.at(-1).z * 100) / 100 });
});
test("a curved hand-drawn street is connected from end to end", () => {
  const city = put(town(), draw([[14, -1], ...wave]));
  const reached = connected(city.board);
  const own = Object.values(city.board).filter((p) => p.trace);
  assert.ok(own.length > 15);
  for (const p of own) assert.ok(reached.has(key(p)), key(p));
});
test("buildings may come first and the street settles in front of them", () => {
  let city = town();
  for (const [x, z] of [[8, -5], [6, -5], [4, -5], [2, -5]]) city = put(city, { type: "house", at: { x, z }, turn: 0 });
  // Wobbly line that clips the houses.
  city = put(city, draw([[14, -1], [12, -2.5], [9, -4.2], [7, -4.5], [5, -4.1], [3, -4.6], [0, -4.2]]));
  const reached = connected(city.board);
  for (const x of [8, 6, 4, 2]) {
    assert.equal(city.board[x + ",-5"].kind, "house");
    assert.ok(reached.has(x + ",-5"), "house " + x);
  }
});
test("crossing a street by hand creates a junction", () => {
  let city = put(town(), draw([[14, -1], [8, -7], [2, -13]]));
  city = put(city, draw([[2, -5], [6, -8], [11, -12]]));
  const reached = connected(city.board);
  for (const p of Object.values(city.board).filter((p) => p.trace)) assert.ok(reached.has(key(p)), key(p));
  assert.ok(Object.values(city.board).some((p) => p.trace && links(city.board, p).length >= 3));
});
test("random strokes never leave an invalid board", () => {
  let seed = 7, ok = 0, dry = 0;
  const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  let city = town();
  for (let i = 0; i < 60; i++) {
    let x = r() * 30 - 18, z = r() * 30 - 15, a = r() * 6.28;
    const pts = [[x, z]];
    for (let j = 0; j < 40; j++) {
      a += (r() - 0.5) * 0.7;
      x = Math.max(-24, Math.min(13, x + Math.cos(a) * 0.3));
      z = Math.max(-18, Math.min(18, z + Math.sin(a) * 0.3));
      pts.push([x, z]);
    }
    const c = draw(pts), p = plan(city, c, "local");
    if (p.error !== "traceWater") dry++;
    if (!p.error) { city = execute(city, c, "local"); ok++; }
    const h = { type: "house", at: { x: Math.round(r() * 30 - 18), z: Math.round(r() * 30 - 15) }, turn: 0 };
    if (!plan(city, h, "local").error) city = execute(city, h, "local");
  }
  assert.ok(dry > 30 && ok >= dry * 0.9, ok + "/" + dry);
});
test("ledger 30 opens with a larger purse for every member", () => {
  const event = (v, n, uid, action) => ({ n, uid, time: n, join: action.type === "join", body: JSON.stringify({ v, seq: 1, title: "Kent", seed: 21, action }) });
  for (const [v, cash] of [[29, config.cash], [30, config.openingCash]]) {
    let r = step(undefined, event(v, 0, "a", { type: "join", name: "Ada" }));
    r = step(r, event(28, 1, "b", { type: "join", name: "Elif" }));
    assert.equal(r.players.a.cash, step(undefined, event(v, 0, "a", { type: "join", name: "Ada" })).players.a.cash);
    if (v === 30) assert.deepEqual([r.players.a.cash, r.players.b.cash], [cash, cash]);
    assert.equal(r.city.steady, 2);
  }
});
