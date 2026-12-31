import { test } from "node:test";
import assert from "node:assert/strict";
import { fresh, execute, key } from "./city.ts";
import { advance, budget, cityBudget } from "./economy.ts";
import { connected } from "./network.ts";
import { start } from "./world.ts";
import { portable, restore } from "./archive.ts";
import { develop, zoneArea, restoreZones } from "./zoning.ts";
import {
  utilityReport,
  emptyGrid,
  expand,
  restoreGrid,
  load,
  facilities,
} from "./infrastructure.ts";
const startCity = () => ({
  ...fresh(21),
  cash: 20000,
  peak: 220,
  grid: emptyGrid(),
  steady: true,
});
const place = (c, type, x, z) =>
  execute(c, { type, at: { x, z }, turn: 0 }, "local");
const utilities = (c) => utilityReport(c.board, connected(c.board), c.grid);
const house = () => place(startCity(), "house", 14, 1);
test("Çöp eşiği iki günlük üretimden sonra aşılır, toplama uyarıyı siler", () => {
  const c = house(),
    p = c.board["14,1"];
  c.grid.stock[key(p)] = load(p).waste * 2;
  assert.equal(utilities(c).warning(p), false);
  c.grid.stock[key(p)]++;
  assert.equal(utilities(c).warning(p), true);
  const after = advance(c);
  assert.equal(utilities(after).total, 0);
  assert.equal(utilities(after).warning(p), false);
  assert.equal(utilities(c).warning(p), true);
});
test("Yolu olmayan konut üretim ve hizmet almaz, yol bağlanınca etkinleşir", () => {
  const c = place(startCity(), "house", 13, 1);
  assert.ok(c.board["13,1"]);
  assert.equal(utilities(c).demand.water, 0);
  assert.equal(budget(c.board, c.rate).people, 0);
  c.grid.stock["13,1"] = 11;
  const next = advance(c);
  assert.equal(next.grid.stock["13,1"], 11);
  const linked = place(next, "road", 13, 0);
  assert.ok(utilities(linked).demand.water > 0);
  assert.equal(utilities(advance(linked)).total, 0);
});
test("Altyapı yatırımı peşin bedeli bir kez, bakım ücretini günlük düşer", () => {
  const c = house();
  const upgraded = expand(c, "power");
  assert.equal(c.cash - upgraded.cash, facilities.power.cost);
  assert.equal(
    advance(c).cash - advance(upgraded).cash,
    facilities.power.cost + facilities.power.fee,
  );
  assert.equal(
    utilities(upgraded).limit.power - utilities(c).limit.power,
    facilities.power.step,
  );
  const poor = { ...c, cash: 1 };
  assert.equal(expand(poor, "water"), poor);
});
test("Stok ve kapasite kayıtla geri gelir, bozuk ve yıkılmış parsel atığı elenir", () => {
  const c = expand(house(), "waste");
  c.grid.stock = { "14,1": 5, "13,8": 222 };
  const data = portable({ city: c, camera: start, title: "Deneme" });
  const r = restore(data).city;
  assert.deepEqual(r.grid.stock, { "14,1": 5 });
  assert.equal(r.grid.levels.waste, 1);
  assert.deepEqual(
    restoreGrid({ levels: { power: -1 }, stock: { "14,1": -44 } }, c.board),
    emptyGrid(),
  );
});
test("Kapasite yetersizse sadece taşan atık ertesi güne aktarılır", () => {
  const c = house(),
    p = c.board["14,1"];
  c.grid.stock[key(p)] = 160;
  assert.equal(
    utilities(advance(c)).total,
    160 + load(p).waste - facilities.waste.base,
  );
  assert.equal(utilities(advance(expand(c, "waste"))).total, 0);
});
test("Bölgelendirme yalnız yol gelince gelişir, bütçe rezervini ve bölge sınırını korur", () => {
  const c = zoneArea(startCity(), { x: 10, z: 1 }, 0);
  assert.equal(develop(c), c);
  const linked = execute(
    c,
    { type: "road", turn: 0, at: { x: 14, z: 0 }, end: { x: 10, z: 0 } },
    "local",
  );
  const poor = { ...linked, cash: 1000 };
  assert.equal(develop(poor), poor);
  const grown = develop(linked);
  assert.equal(
    Object.keys(grown.board).length,
    Object.keys(linked.board).length + 1,
  );
  assert.equal(
    grown.zones.some((p) => grown.board[key(p)]),
    false,
  );
  assert.equal(zoneArea(grown, { x: 10, z: 1 }, -1).zones.length, 0);
  assert.equal(restoreZones(grown, [{ x: 0, z: 1, use: 42 }]).length, 0);
});
test("Toplam memnuniyet konutların nüfusuna göre ağırlıklıdır", () => {
  let c = execute(
    house(),
    { type: "road", turn: 0, at: { x: 14, z: 0 }, end: { x: 4, z: 0 } },
    "local",
  );
  c = place(c, "family", 6, 1);
  c.grid.stock["14,1"] = 15;
  const b = cityBudget(c);
  assert.notEqual(
    b.houses.get(c.board["14,1"]).happy,
    b.houses.get(c.board["6,1"]).happy,
  );
  assert.equal(b.houses.size, 2);
  assert.equal(
    b.happiness,
    Math.round(
      [...b.houses.values()].reduce((s, h) => s + h.residents * h.happy, 0) /
        b.people,
    ),
  );
});
