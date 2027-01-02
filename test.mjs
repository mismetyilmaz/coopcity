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
  assert.equal(reduce(start, { type: "zoom", value: 0.01 }).scale, 0.42);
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
const feeder = run(initial, cmd("road", 3, 0, { x: 13, z: 0 }));
const street = run(
  { ...feeder, cash: 3000 },
  cmd("road", -1, 0, { x: 2, z: 0 }),
);
const block = run(street, cmd("house", 0, 1, undefined, 1));
test("Yol kesişiminde çift ücret yok", () => {
  assert.equal(street.cash, 2960);
  const cross = run(street, cmd("road", 1, -2, { x: 1, z: 2 }));
  assert.equal(cross.cash, 2920);
  assert.equal(
    Object.keys(cross.board).length,
    8 + Object.keys(feeder.board).length,
  );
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
test("Ev komşuluk, yön, çakışma ve son yolun sökülmesi", () => {
  assert.equal(block.board["0,1"].turn, 1);
  const planned = run(initial, cmd("house", 0, 1));
  assert.ok(planned.board["0,1"]);
  assert.equal(report(planned).people, 0);
  const linked = run(planned, cmd("road", 13, 0, { x: 0, z: 0 }));
  assert.equal(report(linked).people, 4);
  assert.equal(report(run(linked, {type:"undo"})).people, 0);
  assert.equal(run(block, cmd("house", 0, 1)), block);
  const cut = run(block, cmd("remove", 0, 0));
  assert.ok(!cut.board["0,0"] && cut.board["0,1"]);
  assert.equal(report(cut).people, 0);
  assert.equal(report(run(cut, cmd("road", 0, 0))).people, 4);
  assert.deepEqual(run(cut, {type:"undo"}).board, block.board);
});
test("Sadece kendi son işlemini geri alır, iade tam tersine çevrilir", () => {
  const s = run(block, cmd("remove", 0, 1));
  assert.equal(s.cash, 2910);
  assert.equal(execute(s, { type: "undo" }, "b"), s);
  const restored = run(s, { type: "undo" });
  assert.equal(restored.cash, block.cash);
  assert.deepEqual(restored.board, block.board);
  assert.equal(run(restored, { type: "undo" }).board["0,1"],undefined);
});
test("Köprü yalnızca su üzerinde ve iki kıyı arasında tek parça", () => {
  assert.equal(run(initial, cmd("bridge", 0, 0)), initial);
  const s = run(initial, cmd("bridge", -3, 0));
  assert.equal(s.cash, 1880);
  assert.deepEqual(
    Object.keys(s.board).filter((k) => !initial.board[k]),
    ["-4,0", "-3,0", "-2,0"],
  );
  const removed = run(s, cmd("remove", -2, 0));
  assert.deepEqual(removed.board, initial.board);
  assert.equal(removed.cash, 1940);
});
import { budget } from "./economy.ts";
import { price, config, zone, zonedOnly } from "./config.ts";
const day = (s) => run(s, { type: "day" });
const rate = (s, rate) => run(s, { type: "rate", rate });
const park = run(block, cmd("park", 0, -1));
const report = (s) =>
  budget(s.board, s.rate, undefined, false, s.seed !== undefined);
test("Günlük vergi, bakım ve mutsuzluk", () => {
  assert.equal(config.daySeconds, 600);
  assert.equal(park.cash, 2460);
  assert.equal(report(park).happiness, 70);
  assert.equal(report(park).net, 12);
  assert.equal(day(park).cash, 2472);
  assert.equal(report(rate(park, "low")).net, 8);
  assert.equal(report(rate(park, "high")).net, 16);
  assert.equal(report(rate(park, "high")).happiness, 50);
  assert.equal(day(day(rate(park, "high"))).board["0,1"].level, 1);
});
test("Aynı tür bonus vermez, bakımı ödenir", () => {
  const double = run(park, cmd("park", 1, -1));
  assert.equal(report(double).fees, 10);
  assert.equal(report(double).gross, 17);
  assert.equal(report(double).happiness, 70);
});
test("Tüm hizmetlerde %75 sınırı ve uzak hizmet", () => {
  const s = { ...block, board: { ...block.board } };
  ["park", "school", "clinic", "fire", "library"].forEach(
    (kind, i) =>
      (s.board[(i === 4 ? 2 : i - 1) + "," + (i === 4 ? 1 : -1)] = {
        kind,
        x: i === 4 ? 2 : i - 1,
        z: i === 4 ? 1 : -1,
      }),
  );
  const b = report(s);
  assert.equal(b.houses.get(s.board["0,1"]).bonus, 75);
  assert.equal(b.fees, 115);
  assert.equal(b.gross, 26);
  assert.equal(day({ ...s, cash: 1 }).cash, 0);
  delete s.board["-1,-1"];
  assert.equal(
    report({
      ...s,
      board: { ...s.board, "13,1": { kind: "park", x: 13, z: 1 } },
    }).houses.get(s.board["0,1"]).bonus,
    70,
  );
});
test("Ev gelişimi, vergi çarpanı, nüfus ve geri alma", () => {
  const second = day(day(park)),
    third = day(day(second));
  assert.equal(second.board["0,1"].level, 2);
  assert.equal(report(second).gross, 25);
  assert.equal(report(third).people, 8);
  assert.equal(report(third).gross, 33);
  assert.equal(day(day(third)).board["0,1"].level, 3);
  assert.equal(run(third, { type: "undo" }).board["0,1"].level, 3);
  assert.equal(day(day(block)).board["0,1"].level, 1);
});
test("Nüfus eşiği, genişleme ve yol şartı", () => {
  assert.equal(plan(block, cmd("family", 1, 1)).error, "locked");
  assert.equal(plan(block, cmd("park", 5, 2)).error, "");
  const grown = run(block, cmd("house", 1, -1));
  assert.equal(grown.peak, 8);
  const family = run(grown, cmd("family", 1, 1));
  assert.equal(report(family).people, 16);
  assert.equal(report(family).gross, 65);
  assert.equal(zone(family.peak), 17);
  assert.equal(plan(initial, cmd("road", 16, 1)).error, "area");
  assert.equal(plan(family, cmd("road", 16, 1)).error, "area");
  assert.equal(plan(family, cmd("school", 0, -1)).error, "");
});
test("Her yapı için eşik, maliyet, bakım ve konut vergisi", () => {
  for (const [kind, d] of Object.entries({
    ...config.services,
    ...config.homes,
  })) {
    const ready = { ...street, cash: 5000, peak: d.unlock };
    if (d.unlock)
      assert.equal(
        plan({ ...street, peak: d.unlock - 1 }, cmd(kind, 0, -1)).error,
        "locked",
      );
    const built = run(ready, cmd(kind, 0, -1));
    assert.equal(built.cash, ready.cash - price(kind));
    assert.equal(report(built).net, d.tax ?? 0 - d.fee);
    assert.equal(
      run(built, cmd("remove", 0, -1)).cash,
      ready.cash - price(kind) / 2,
    );
  }
});
test("Vergi oranını geri almak son günün gelirini değiştirmez", () => {
  const high = day(rate(block, "high"));
  const normal = run(high, { type: "undo" });
  assert.equal(normal.cash, high.cash);
  assert.equal(normal.rate, "normal");
  assert.equal(normal.day, 2);
});
test("Gelişim koşulu bozulduğunda seri sıfırlanır", () => {
  const first = day(park);
  assert.equal(first.board["0,1"].progress, 1);
  const interrupted = day(rate(first, "high"));
  assert.equal(interrupted.board["0,1"].progress, 0);
  assert.equal(day(rate(interrupted, "normal")).board["0,1"].level, 1);
});
test("Şehir girişi sabittir ve ücretsizdir", () => {
  assert.equal(initial.cash, 2000);
  assert.equal(plan(initial, cmd("remove", 14, 0)).error, "entry");
  assert.equal(run(initial, cmd("house", 14, 1)).peak, 4);
});
test("Kopuk mahallede nüfus, gelişim, vergi ve hizmet durur", () => {
  const cut = run(park, cmd("remove", 2, 0));
  assert.equal(report(cut).people, 0);
  assert.equal(report(cut).net, 0);
  assert.equal(report(cut).fees, 0);
  assert.equal(day(day(cut)).board["0,1"].level, 1);
  assert.equal(report(run(cut, cmd("road", 2, 0))).people, 4);
  assert.equal(report(run(cut, { type: "undo" })).net, 12);
});
test("Köprü karşı kıyıya bağlantı verir, yıkılınca bağlantı kesilir", () => {
  const west = run(run(street, cmd("road", -5, 0)), cmd("house", -5, 1));
  assert.equal(report(west).people, 0);
  const joined = run(west, cmd("bridge", -3, 0));
  assert.equal(report(joined).people, 4);
  assert.equal(report(run(joined, cmd("remove", -3, 0))).people, 0);
});
test("Çapraz komşuluk ve evler yol yerine geçmez", () => {
  const s = run(run(initial, cmd("road", 13, 1)), cmd("house", 14, 1));
  const isolated = run(s, cmd("house", 13, 2));
  assert.equal(report(isolated).people, 4);
  assert.equal(report(run(isolated, cmd("road", 13, 0))).people, 8);
});
test("Kopuk park yakındaki bağlı eve bonus vermez", () => {
  const isolated = run(run(street, cmd("road", 0, -3)), cmd("park", 0, -2));
  const house = run(isolated, cmd("house", 0, -1));
  assert.equal(house.board["0,-2"].kind, "park");
  assert.equal(report(house).people, 4);
  assert.equal(report(house).gross, 15);
  assert.equal(report(house).fees, 0);
});
test("İkinci yol bağlantısı kesintiyi önler", () => {
  const bypass = run(block, cmd("road", 1, -1, { x: 3, z: -1 }));
  const cut = run(bypass, cmd("remove", 2, 0));
  assert.equal(report(cut).people, 4);
});
test("Yana bitişik köprülerden geçiş olmaz", () => {
  const first = run(street, cmd("bridge", -3, 0));
  const parallel = run(first, cmd("bridge", -3, -1));
  assert.equal(report(parallel).active.has("-3,0"), true);
  assert.equal(parallel.board["-3,-1"].kind, "bridge");
  assert.equal(report(parallel).active.has("-3,-1"), false);
});
import { territory, expansion } from "./city.ts";
import { bounds, offer, directions } from "./city.ts";
test("Dört kenar bağımsız ücretlendirilir ve geri alınır", () => {
  for (const side of directions) {
    const ready = { ...initial, cash: 1800 };
    const cmd1 = { type: "expand", size: 17, side };
    const s = run(ready, cmd1);
    assert.deepEqual(bounds(s), { ...initial.sides, [side]: 17 });
    assert.equal(s.cash, 1300);
    assert.equal(run(s, cmd1), s);
    const poor = { ...initial, cash: 499 };
    assert.equal(run(poor, cmd1), poor);
    assert.deepEqual(bounds(run(s, { type: "undo" })), bounds(initial));
    const max = run(s, { ...cmd1, size: 20 });
    assert.equal(max.cash, 300);
    assert.equal(offer(max, side), undefined);
  }
});
test("Nüfus ödülü kenar seçilince açılır", () => {
  const city = { ...initial, peak: 16 };
  assert.equal(offer(city, "east").price, 0);
  const s = run(city, { type: "expand", size: 17, side: "east" });
  assert.equal(s.cash, 2000);
  assert.equal(plan(s, cmd("road", 16, 1)).error, "");
  assert.equal(plan(s, cmd("road", -16, 1)).error, "area");
  assert.equal(offer(s, "east").price, 1000);
  assert.equal(offer({ ...s, peak: 40 }, "east").price, 0);
});
const named = (s, x, z, name, axis = "place") =>
  run(s, { type: "rename", name, at: { x, z }, axis });
test("Ev adı gelişim ve geri alma boyunca korunur", () => {
  const s = named(park, 0, 1, "  Çiçek   Evi  ");
  assert.equal(s.board["0,1"].names.place, "Çiçek Evi");
  const n = day(day(named(s, 0, 1, "Gül Evi")));
  assert.equal(n.board["0,1"].names.place, "Gül Evi");
  const u = run(n, { type: "undo" });
  assert.equal(u.board["0,1"].names.place, "Çiçek Evi");
  assert.equal(u.board["0,1"].level, 2);
  assert.equal(u.cash, n.cash);
  assert.equal(named(u, 0, 1, "").board["0,1"].names.place, undefined);
});
test("Her konut ve kamu binasına bağımsız ad verilebilir", () => {
  for (const kind of Object.keys({ ...config.services, ...config.homes })) {
    const s = run({ ...street, cash: 5000, peak: 100 }, cmd(kind, 0, 1));
    const n = named(s, 0, 1, "İnönü 19 Mayıs");
    assert.equal(n.board["0,1"].names.place, "İnönü 19 Mayıs");
    assert.equal(n.cash, s.cash);
  }
});
test("Köprü tek isim taşır ve yıkım geri alınınca adı döner", () => {
  const s = named(run(street, cmd("bridge", -3, 0)), -4, 0, "Yıldız Köprüsü");
  const restored = run(run(s, cmd("remove", -2, 0)), { type: "undo" });
  for (const x of [-4, -3, -2])
    assert.equal(restored.board[x + ",0"].names.place, "Yıldız Köprüsü");
  assert.equal(s.board["-1,0"].names, undefined);
});
test("Kavşak iki yönü ayırır ve yeni yol aynı adı alır", () => {
  const cross = run(street, cmd("road", 1, -2, { x: 1, z: 2 }));
  const s = named(
    named(cross, 1, 0, "Elma Sokağı", "x"),
    1,
    0,
    "Kiraz Sokağı",
    "z",
  );
  assert.equal(s.board["1,0"].names.x, "Elma Sokağı");
  assert.equal(s.board["1,0"].names.z, "Kiraz Sokağı");
  assert.equal(s.board["0,0"].names.z, undefined);
  const extended = run(s, cmd("road", 1, -3));
  assert.equal(extended.board["1,-3"].names.z, "Kiraz Sokağı");
  assert.equal(
    named(extended, 1, -3, "Kısa Sokak", "z").board["1,2"].names.z,
    "Kısa Sokak",
  );
});
test("Geçersiz isim veya yön işlem oluşturmaz", () => {
  for (const name of ["a".repeat(41), "<b>", "\n", "\u202e"])
    assert.equal(named(block, 0, 1, name), block);
  assert.equal(named(block, 0, 1, "xx", "x"), block);
  assert.equal(named(block, 7, 4, "xx"), block);
});
import { roads } from "./config.ts";
import { elevation } from "./world.ts";
import { links, exits } from "./streets.ts";
test("Yokuşa yol ve bina yapılır, tesviye geri alınır", () => {
  const hill = run(initial, cmd("road", 6, 4, { x: 11, z: 4 }));
  assert.equal(hill.cash, 1940);
  assert.equal(run(hill, cmd("house", 9, 5)).board["9,5"].kind, "house");
  const flat = run(hill, cmd("grade", 9, 4));
  assert.equal(flat.cash, 1920);
  assert.equal(elevation(9, 4, flat.cuts), 0);
  assert.equal(run(flat, cmd("grade", 9, 4)), flat);
  assert.equal(elevation(9, 4, run(flat, { type: "undo" }).cuts), 1.5);
  assert.equal(run(initial, cmd("grade", -3, 0)), initial);
});
test("Yol türleri ayrı fiyatlanır, yıkımda yarısı iade edilir", () => {
  for (const [road, r] of Object.entries(roads)) {
    const s = run(initial, { ...cmd("road", 0, 0, { x: 2, z: 0 }), road });
    assert.equal(s.cash, 2000 - r.cost * 3);
    assert.equal(s.board["1,0"].road, road);
    assert.equal(run(s, cmd("remove", 1, 0)).cash, s.cash + r.cost / 2);
  }
});
test("Giriş ve çıkış ters yönlü, tek yön sürüklemeyi izler", () => {
  const b = initial.board;
  assert.deepEqual(exits(b, b["18,0"]), [b["19,0"]]);
  assert.deepEqual(exits(b, b["18,-1"]), [b["17,-1"]]);
  const s = run(initial, {
    ...cmd("road", 2, 0, { x: -1, z: 0 }),
    road: "lane",
  });
  assert.deepEqual(exits(s.board, s.board["1,0"]), [s.board["0,0"]]);
});
test("Tüm işletmeler yola bağlanınca çalışır, vergi verir, nüfus sayılmaz", () => {
  for (const [kind, d] of Object.entries(config.shops)) {
    const city = { ...street, cash: 5000, peak: 200 };
    const s = run(city, cmd(kind, 0, 1));
    assert.equal(report(s).gross, d.tax);
    assert.equal(report(s).people, 0);
    assert.equal(s.cash, 5000 - config[kind]);
    assert.equal(report(run(s, cmd("remove", 2, 0))).gross, 0);
    assert.equal(report(run(city, cmd(kind, 5, 3))).gross, 0);
  }
});
import { groups, houseStyles } from "./architecture.ts";
test("Katalogdaki bütün yapılar tek kategoride ve erişilebilir", () => {
  const { education, health, safety, culture, retail, food, other } = groups;
  assert.deepEqual(
    [...education, ...health, ...safety, ...culture].sort(),
    Object.keys(config.services).sort(),
  );
  assert.deepEqual(
    [...retail, ...food, ...other].sort(),
    Object.keys(config.shops).filter((k) => !zonedOnly.has(k)).sort(),
  );
  assert.deepEqual(
    Object.keys(houseStyles).sort(),
    Object.keys(config.homes).sort(),
  );
});
import { pavement } from "./streets.ts";
import { entry } from "./network.ts";
test("Giriş başlangıç sınırında, merkez boş", () => {
  assert.equal(entry.x, territory(initial));
  assert(Object.values(initial.board).every((p) => p.x >= entry.x));
});
test("Viraj iki eksende ve dört yönde tek yönü korur", () => {
  for (const zFirst of [true, false])
    for (const dx of [-2, 2])
      for (const dz of [-2, 2]) {
        const c = {
          ...cmd("road", 5, 4, { x: 5 + dx, z: 4 + dz }),
          zFirst,
          road: "lane",
          round: true,
        };
        const s = run(initial, c);
        const a = zFirst ? 5 : 5 + dx,
          b = zFirst ? 4 + dz : 4;
        const elbow = s.board[a + "," + b];
        assert.deepEqual(exits(s.board, elbow), [
          s.board[
            a + (zFirst ? dx / 2 : 0) + "," + (b + (zFirst ? 0 : dz / 2))
          ],
        ]);
        const parts = [];
        pavement(elbow, s.board, (...args) => parts.push(args));
        assert(parts.some((args) => Math.abs(args[8]) > 0.1));
        assert.equal(s.cash, 1970);
      }
});
test("Uzatılan dik dönüşte fazladan kol açılmaz, geri al yönü de geri getirir", () => {
  const s = run(initial, {
    ...cmd("road", 5, 0, { x: 7, z: 0 }),
    road: "lane",
  });
  const u = run(s, {
    ...cmd("road", 7, 0, { x: 7, z: 3 }),
    road: "lane",
    round: false,
  });
  const p = u.board["7,0"];
  assert.deepEqual(exits(u.board, p), [u.board["7,1"]]);
  pavement(p, u.board, (x, y, z, w, h, d) => {
    assert(x + w / 2 <= 0.21);
    assert(z - d / 2 >= -0.21);
  });
  assert.deepEqual(run(u, { type: "undo" }).board, s.board);
});
test("Tek yönlü U dönüşü girişten çıkışa kesintisiz bağlanır", () => {
  const draw = (s, x, z, a, b) =>
    run(s, { ...cmd("road", x, z, { x: a, z: b }), road: "lane" });
  const s = draw(
    draw(draw(initial, 14, -1, 10, -1), 10, -1, 10, 0),
    10,
    0,
    14,
    0,
  );
  assert.equal(links(s.board, s.board["12,0"]).length, 2);
  let p = s.board["14,-1"];
  for (let i = 0; i < 9; i++) {
    const next = exits(s.board, p);
    assert.equal(next.length, 1);
    p = next[0];
  }
  assert.equal(p, s.board["14,0"]);
});
import { paths } from "./highway.ts";
import { layer } from "./buildings.ts";
import { Scene } from "three";
test("Otoyol sağdan akar, rampalar dış şeritten ilgili kapı şeridine bağlanır", () => {
  for (const [i, sign] of [
    [0, 1],
    [1, -1],
  ]) {
    const main = paths[i];
    assert.equal(main.getTangentAt(0.5).z, sign);
    const x = main.getPointAt(0.5).x;
    for (const out of [0, 1]) {
      const r = paths[2 + i * 2 + out],
        merge = r.getPointAt(out),
        gate = r.getPointAt(1 - out);
      assert(Math.abs((x - merge.x) * sign - 0.24) < 1e-5);
      assert(r.getTangentAt(out).z * sign > 0.99);
      assert(Math.abs(gate.z - (out ? 0 : -1)) < 0.17);
      assert(r.getTangentAt(1 - out).x * (out ? 1 : -1) > 0.99);
      assert(Math.abs(gate.x - 20.5) < 1e-6);
    }
  }
});
test("Yamaçta komşu parçalar iki eksende de aynı kenar yüksekliğini kullanır", () => {
  for (const axis of ["x", "z"]) {
    const scene = new Scene(),
      draw = layer(scene, true);
    const a = { x: 9, z: 4 },
      b = { ...a };
    a[axis] -= 4;
    b[axis] += 4;
    const s = run(initial, cmd("road", a.x, a.z, b));
    let previous;
    for (let k = a[axis]; k <= b[axis]; k++) {
      const point = { ...a, [axis]: k };
      draw(s.board, [point]);
      const pos = scene.children.find((m) => !m.isInstancedMesh).geometry
        .attributes.position;
      const sides = [new Set(), new Set()];
      for (let j = 0; j < pos.count; j++) {
        const x = pos.getX(j),
          z = pos.getZ(j),
          y = pos.getY(j),
          along = axis === "x" ? x : z;
        assert(y >= elevation(x, z) - 0.04);
        for (const i of [0, 1])
          if (Math.abs(along - k + 0.5 - i) < 0.00001)
            sides[i].add([x, y, z].map((n) => n.toFixed(5)).join(","));
      }
      assert(sides[0].size >= 12);
      if (previous) assert.deepEqual(previous, sides[0]);
      previous = sides[1];
    }
  }
});
test("Yol iki kıyıyı tek işlemde bağlar, ücret ve geri alma birlikte uygulanır", () => {
  const command = cmd("road", -6, 0, { x: 0, z: 0 });
  const s = run(initial, command);
  assert.equal(s.cash, 1840);
  assert.deepEqual(
    Object.values(s.board)
      .filter((p) => p.kind === "bridge")
      .map((p) => p.x),
    [-4, -3, -2],
  );
  const back = run(s, { type: "undo" });
  assert.deepEqual(back.board, initial.board);
  assert.equal(back.cash, 2000);
  const poor = { ...initial, cash: 159 };
  assert.equal(run(poor, command), poor);
  assert.equal(run(initial, cmd("road", -6, 0, { x: -3, z: 1 })), initial);
});
test("Kuzey güney geçişi kıyılarda biter ve köprü bütünüyle kaldırılır", () => {
  const s = run(initial, cmd("road", -4, -5, { x: -4, z: 2 }));
  const water = Object.values(s.board).filter((p) => p.kind === "bridge");
  assert(water.length > 0 && water.every((p) => p.axis === "z"));
  const removed = run(s, cmd("remove", water[0].x, water[0].z));
  assert(!Object.values(removed.board).some((p) => p.kind === "bridge"));
});
test("Başlangıç bütçesi beş yol ve dört ev, park mutluluğu yükseltir", () => {
  let s = run(initial, cmd("road", 13, 0, { x: 9, z: 0 }));
  for (let x = 13; x >= 10; x--) s = run(s, cmd("house", x, 1));
  assert.equal(s.cash, 1550);
  assert.equal(report(s).happiness, 35);
  assert.equal(report(park).happiness, 70);
});
import { fresh, ground } from "./city.ts";
import { mood } from "./economy.ts";
test("Aynı tohum uzak arazide de aynı yüzeyi üretir", () => {
  const sample = (seed) => {
    const terrain = ground(fresh(seed));
    return Array.from({ length: 160 }, (_, x) => tile(x - 80, 456, terrain));
  };
  assert.deepEqual(sample(21), sample(21));
  assert.notDeepEqual(sample(21), sample(22));
  assert(sample(21).some((p) => p.water));
  assert(sample(21).some((p) => p.y > 0));
});
test("Her yönde 20 genişleme, uzak yol ve kamera", () => {
  let s = { ...fresh(21), peak: 1000 };
  for (const side of directions) {
    const first = bounds(s)[side];
    for (let i = 0; i < 20; i++)
      s = run(s, { type: "expand", side, size: offer(s, side).size });
    assert.equal(bounds(s)[side], first + 120);
  }
  assert.equal(run(s, cmd("road", -80, 0)).board["-80,0"].kind, "road");
  assert.equal(
    reduce(
      { ...start, angle: 0 },
      { type: "pan", dx: -80, dz: 0 },
      bounds(s),
      ground(s),
    ).x,
    -80,
  );
});
test("Beş duygu, ev vergisi ve günlük tahsilat", () => {
  assert.deepEqual(
    [15, 35, 45, 50, 70].map((v) => mood(v).icon),
    ["😢", "😟", "😐", "🙂", "😄"],
  );
  const s = run({ ...fresh(21), cash: 1000 }, cmd("house", 14, 1));
  assert.equal(report(s).gross, 3);
  assert.equal(run(s, { type: "day" }).cash, 903);
  assert.equal(report(rate(s, "high")).gross, 2);
  assert.equal(report(rate(s, "low")).gross, 6);
  assert.equal(report(run(s, cmd("park", 13, 0))).gross, 17);
});
test("Yeni nehirde asma köprü ve tek işlemle geri alma", () => {
  const s = fresh(21),
    built = run(s, cmd("road", -6, 0, { x: 0, z: 0 }));
  assert.equal(built.cash, 1840);
  assert.equal(
    Object.values(built.board).filter((p) => p.kind === "bridge").length,
    3,
  );
  assert.deepEqual(run(built, { type: "undo" }).board, s.board);
});
import { threshold } from "./city.ts";
import { frontage } from "./network.ts";
import { needs } from "./economy.ts";
test("Cepheler dört yönde yola döner, köşede kalan yol seçilir", () => {
  const p = { x: 10, z: 1 };
  for (const [turn, dir] of [
    [0, "10,2"],
    [1, "11,1"],
    [2, "10,0"],
    [3, "9,1"],
  ]) {
    const s = fresh(21);
    s.board[dir] = {
      ...s.board["14,0"],
      x: +dir.split(",")[0],
      z: +dir.split(",")[1],
    };
    assert.equal(run(s, cmd("house", 10, 1)).board["10,1"].turn, turn);
  }
  assert.equal(frontage({ "9,1": { kind: "road" } }, p, 1), 3);
});
test("Aynı yapı için nüfus basamakları ve geri alma", () => {
  for (const [kind, first, second] of [
    ["park", 0, 32],
    ["market", 0, 20],
    ["high", 64, 128],
    ["university", 150, 300],
    ["mall", 120, 240],
  ]) {
    const s = { ...fresh(21), cash: 20000, peak: first };
    const a = cmd(kind, 14, 1),
      b = cmd(kind, 14, -2);
    if (first) assert.equal(plan({ ...s, peak: first - 1 }, a).error, "locked");
    const next = run(s, a);
    assert.equal(threshold(next, kind), second);
    assert.equal(plan(next, b).error, "locked");
    assert.equal(plan({ ...next, peak: second }, b).error, "");
    assert.equal(threshold(run(next, { type: "undo" }), kind), first);
  }
});
test("Yerel işyerleri, tür ve mesafe sınırı, ihtiyaçlar", () => {
  let s = { ...fresh(21), peak: 200, cash: 30000 };
  s = run(s, cmd("road", 14, 0, { x: 0, z: 0 }));
  s = run(s, cmd("house", 14, 1));
  s = run(s, cmd("market", 13, 1));
  const info = () => report(s).houses.get(s.board["14,1"]);
  assert.equal(info().happy, 40);
  assert(!needs(info().covered).shops.includes("market"));
  s = run(s, cmd("market", 12, 1));
  assert.equal(info().shopMood, 5);
  s = run(s, cmd("cafe", 4, 1));
  assert.equal(info().shopMood, 5);
  for (const [x, z, k] of [
    [11, 1, "bakery"],
    [10, 1, "pharmacy"],
    [9, 1, "book"],
    [8, 1, "flower"],
  ]) {
    s = run(s, cmd(k, x, z));
    assert.equal(s.board[x + "," + z]?.kind, k);
  }
  assert.equal(info().shopMood, 20);
  assert.deepEqual(needs(info().covered).shops, []);
});
test("Paralel sokaklar ancak aralarına bağlantı çizildiğinde birleşir", () => {
  let s = run(fresh(21), cmd("road", 14, 0, { x: 8, z: 0 }));
  s = run(s, cmd("road", 13, 1, { x: 8, z: 1 }));
  s = run(s, cmd("house", 10, 2));
  assert.equal(report(s).people, 0);
  for (let i = 9; i < 13; i++)
    assert.equal(links(s.board, s.board[i + ",1"]).length, 2);
  const joined = run(s, cmd("road", 10, 0, { x: 10, z: 1 }));
  assert.equal(joined.cash, s.cash);
  assert.equal(report(joined).people, 4);
  assert.equal(links(joined.board, joined.board["10,0"]).length, 3);
  assert.equal(links(joined.board, joined.board["10,1"]).length, 3);
  assert.equal(report(run(joined, { type: "undo" })).people, 0);
});
test("Tek yönlü paralel yollar ve otomatik viraj", () => {
  const draw = (s, x, z, a, b) =>
    run(s, {
      ...cmd("road", x, z, { x: a, z: b }),
      road: "lane",
      round: false,
    });
  const a = draw(fresh(21), 14, -1, 10, -1);
  const b = draw(a, 10, -2, 13, -2);
  assert.equal(links(b.board, b.board["10,-1"]).length, 1);
  const c = draw(b, 10, -1, 10, -2);
  assert.equal(links(c.board, c.board["10,-1"]).length, 2);
  assert(c.board["10,-1"].round);
});
test("Mevcut ucundan uzatılan sokak ilk dönüşte bağlantıyı korur", () => {
  const s = run(fresh(21), cmd("road", 14, 0, { x: 10, z: 0 }));
  const bend = run(s, cmd("road", 10, 0, { x: 10, z: 3 }));
  assert.equal(links(bend.board, bend.board["10,0"]).length, 2);
  assert(report(bend).active.has("10,3"));
});
import { sizes, squares, occupied, center } from "./plots.ts";
import { lots } from "./config.ts";
test("60 yapının tamamında arsa, maliyet ve tek kayıt", () => {
  assert.deepEqual(Object.keys(sizes).sort(), Object.keys(lots).sort());
  for (const [k, [w, d]] of Object.entries(sizes)) {
    const s = { ...fresh(21), peak: 1000, cash: 20000 };
    const t = run(s, cmd(k, 14, 1));
    const item = t.board["14,1"];
    assert.equal(item?.kind, k, k);
    assert.equal(t.cash, s.cash - price(k));
    assert.equal(Object.keys(t.board).length, Object.keys(s.board).length + 1);
    assert.equal(squares(item).length, w * d);
    for (const q of squares(item))
      assert.equal(occupied(t.board)[q.x + "," + q.z], item);
    assert(report(t).active.has("14,1"));
  }
});
test("AVM içindeki tüm kareler korunur, adlandırma ve yıkım tek işlem olur", () => {
  const s = { ...fresh(21), peak: 150, cash: 20000 };
  const t = run(s, cmd("mall", 14, 1));
  const at = { x: 11, z: 4 };
  assert.equal(report(t).gross, 130);
  for (const type of ["road", "grade", "house"])
    assert.equal(plan(t, cmd(type, 11, 4)).error, "occupied");
  const named = run(t, { type: "rename", at, name: "Lale", axis: "place" });
  assert.equal(named.board["14,1"].names.place, "Lale");
  const demolished = run(named, cmd("remove", 11, 4));
  assert.equal(demolished.cash, t.cash + price("mall") / 2);
  assert.equal(occupied(demolished.board)["12,2"], undefined);
  assert.deepEqual(run(demolished, { type: "undo" }).board, named.board);
});
test("Hastane yön değiştirir, yol yıkımından sonra da tek bakım alır", () => {
  let s = { ...fresh(21), peak: 150, cash: 20000 };
  s = run(s, cmd("road", 14, 0, { x: 13, z: 7 }));
  const built = run(s, cmd("hospital", 12, 4));
  const p = built.board["12,4"];
  assert.equal(p.plot.w, 3);
  assert.equal(p.plot.d, 4);
  assert.equal(report(built).fees, 52);
  const after = run(built, cmd("remove", 13, 4));
  assert.equal(report(after).fees, 52);
  assert.equal(
    plan(built, cmd("road", 9, 5, { x: 13, z: 5 })).error,
    "occupied",
  );
  assert.equal(plan(built, cmd("clinic", 12, 5)).error, "occupied");
});
test("Yolsuz arsa diğer sokakların düzenlenmesini engellemez", () => {
  const city = { ...fresh(11), cash: 15000, peak: 500 };
  const planned = run(city, cmd("mall", 8, 5));
  assert.ok(planned.board["8,5"].plot);
  assert.equal(report(planned).active.has("8,5"), false);
  const extended = run(planned, cmd("road", 13, 0));
  const cleared = run(extended, cmd("remove", 13, 0));
  assert.ok(!cleared.board["13,0"]);
  assert.ok(cleared.board["8,5"]);
  assert.ok(run(cleared, { type: "undo" }).board["13,0"]);
  assert.equal(plan(block, cmd("remove", 0, 0)).error, "");
});
test("Büyük arsa sınır, su ve yol denetiminden geçer", () => {
  const c = { ...fresh(11), cash: 5000, peak: 500 };
  assert.equal(
    plan({ ...c, sides: { ...c.sides, south: 2 } }, cmd("mall", 14, 1)).error,
    "area",
  );
  assert.equal(plan(c, cmd("mall", 8, 5)).error, "");
  const s = run(c, cmd("road", 14, 0, { x: -1, z: 0 }));
  assert.equal(plan(s, cmd("university", -1, -1)).error, "flat");
});
import { range, walk } from "./reach.ts";
const localCity = () => ({ ...fresh(21), peak: 500, cash: 30000 });
test("Yakın paralel sokaklarda hizmet için gerçek bağlantı gerekir, en kısa güzergâh kullanılır", () => {
  let s = localCity();
  for (const z of [0, -1]) s = run(s, cmd("road", 14, z, { x: 6, z }));
  s = run(s, cmd("park", 13, 1));
  s = run(s, cmd("house", 13, -2));
  function check(c, steps, bonus) {
    const b = report(c);
    assert.equal(
      walk(c.board, [c.board["13,1"]], 100, b.active).get("13,-1"),
      steps,
    );
    assert.equal(b.houses.get(c.board["13,-2"]).bonus, bonus);
  }
  check(s, undefined, 0);
  s = run(s, cmd("road", 7, 0, { x: 7, z: -1 }));
  check(s, 13, 0);
  s = run(s, cmd("road", 10, 0, { x: 10, z: -1 }));
  check(s, 7, 10);
  check(run(s, { type: "undo" }), 13, 0);
});
test("Köprü kareleri mesafeye dahildir, menzil sınırında ev hizmet alır", () => {
  let s = run(localCity(), cmd("road", 14, 0, { x: -8, z: 0 }));
  s = run(s, cmd("park", 6, 1));
  for (const x of [-6, -7]) s = run(s, cmd("house", x, 1));
  const r = report(s);
  assert.equal(r.houses.get(s.board["-6,1"]).bonus, 10);
  assert.equal(r.houses.get(s.board["-7,1"]).bonus, 0);
  assert(!report(run(s, cmd("remove", -3, 0))).active.has("-6,1"));
});
test("Hastane uzun bir yolun öbür ucuna erişir, sağlık ocağı erişmez", () => {
  const start = localCity();
  start.sides.west = 50;
  let s = run(start, cmd("road", 14, 0, { x: -32, z: 0 }));
  s = run(s, cmd("house", -31, 1));
  const result = (k) =>
    report(run(s, cmd(k, 12, 1))).houses.get(s.board["-31,1"]).bonus;
  assert.equal(result("clinic"), 0);
  assert.equal(result("hospital"), 26);
  assert.equal(range("fund"), 0);
  for (const k of [
    ...Object.keys(config.services),
    ...Object.keys(config.shops),
  ])
    if (k !== "fund") assert(range(k) > 0);
});

import {badge} from './layers.ts'
import {key as mapKey} from './network.ts'
test('Katmanlar evin erişimini, nüfusunu, vergisini ve bağlantı kaybını yansıtır',()=>{
 const p={x:1,z:0,kind:'house'}
 const b={houses:new Map([[p,{covered:new Set(['clinic','market']),residents:4,tax:13.7,happy:71}]]),active:new Set([mapKey(p)])}
 const get=k=>badge(k,p,b,'normal').text
 assert.deepEqual(['health','trade','education','money','people','happy','road'].map(get),['✓','✓','×','14','4','%71','✓'])
 b.active.clear()
 b.houses.clear()
 assert.deepEqual(['road','money','health'].map(get),['×','0','×'])
})

import {fold,updateList} from "./shortcuts.ts"
test("Türkçe arama ve klavye alternatifleri",()=>{
 assert.equal(fold("  SAĞLIK OCAĞI "),fold("saglik ocagi"))
 assert.equal(fold("İlkokul"),fold("ILKOKUL"))
})
test("Favori açılıp kapanır ve son sekiz seçim tekrarsız kalır",()=>{
 assert.deepEqual(updateList(updateList([],"park",true),"park",true),[])
 const items=["house","clinic","park","school","market","mall","fire","high"]
 assert.deepEqual(updateList(items,"clinic",false).slice(0,3),["clinic","house","park"])
 assert.deepEqual(updateList(items,"library",false),["library",...items.slice(0,7)])
})
test("Taşınan evin adı ve seviyesi korunur, kopyası normal ücretlidir",()=>{
 const s=structuredClone(block)
 Object.assign(s.board["0,1"],{names:{x:"Ada"},level:2,progress:1})
 const t=run(s,{...cmd("house",1,1),from:{x:0,z:1}})
 assert.equal(t.cash,s.cash)
 assert.ok(!t.board["0,1"])
 assert.equal(t.board["1,1"].names.x,"Ada")
 assert.equal(t.board["1,1"].level,2)
 const u=run(t,cmd("house",0,1))
 assert.equal(u.cash,s.cash-100)
 assert.equal(u.board["0,1"].level,1)
 assert.equal(u.board["0,1"].names,undefined)
 const back=run(run(JSON.parse(JSON.stringify(u)),{type:'undo'}),{type:'undo'})
 assert.deepEqual(back.board,s.board)
})
test("Toplu yıkım atomik, önizleme ve iade eşit",()=>{
 const s=run(block,cmd("house",1,1))
 const a={x:0,z:1},b={x:1,z:1}
 const remove={...cmd('remove',0,1),batch:[a,b]}
 assert.equal(plan(s,remove).cost,-100)
 const t=run(s,remove)
 assert.equal(t.cash,s.cash+100)
 assert.deepEqual(run(t,{type:'undo'}).board,s.board)
 for(const batch of [[a,a],[a,{x:14,z:0}],[a,{x:2,z:1}],[]])assert.equal(run(s,{...remove,batch}),s)
})
test('Son yirmi işlemi saklar ve gün geçişi geçmişe girmez',()=>{
 let s=initial
 for(let i=0;i<22;i++)s=run(s,{type:'rate',rate:i%2?'normal':'high'})
 s=run(s,{type:'day'})
 assert.equal(s.history.length,20)
 for(let i=0;i<20;i++)s=run(s,{type:'undo'})
 assert.equal(s.last,undefined)
 assert.equal(s.day,initial.day+1)
})

import {portable, restore, checkpoint, snapshots,writeCurrent} from "./archive.ts"
test("Dosya turunda ad, para ve kamera korunur, çevrimiçi kimlik ve geçmiş taşınmaz",()=>{
 const city=run(fresh(123),cmd("house",14,1))
 city.board["14,1"].owner="private"
 city.board["14,1"].names={place:"Anıt"}
 const raw=portable({title:"Gül",city,camera:start})
 assert(!raw.includes("private"))
 const s=restore(raw)
 assert.equal(s.city.board["14,1"].names.place,"Anıt")
 assert.equal(s.city.cash,city.cash)
 assert.equal(s.city.seed,123)
 assert.equal(s.city.last,undefined)
 assert.deepEqual(s.camera,start)
 for(const change of [x=>x.city.cash=-1,x=>x.version=2,x=>x.city.board["14,1"].plot={x:14,z:1,w:99999,d:99},x=>x.city.rate="x",x=>x.camera.scale=0,x=>x.city.board["14,1"].kind="ghost",x=>delete x.city.board["14,0"]]){
 const x=JSON.parse(raw);change(x);assert.throws(()=>restore(JSON.stringify(x)))
 }
})
test("Yedekler beş kayıtla sınırlıdır, yer yetersizse son yedek korunur",()=>{
 const storage=new Map()
 const old=Object.getOwnPropertyDescriptor(globalThis,"localStorage")
 Object.defineProperty(globalThis,"localStorage",{configurable:true,value:{getItem:k=>storage.get(k),setItem:(k,v)=>{if(k==="solo45")throw Error();storage.set(k,v)}}})
 try{
 const save={title:"Ada",camera:start,city:fresh(1)}
 for(let day=1;day<8;day++)checkpoint({...save,city:{...save.city,day}})
 assert.deepEqual(snapshots().map(x=>x.save.city.day),[7,6,5,4,3])
 assert.throws(()=>writeCurrent(save,true))
 assert.equal(snapshots()[0].save.city.day,7)
 }finally{if(old)Object.defineProperty(globalThis,"localStorage",old);else delete globalThis.localStorage}
})

import {region,viewport,presets} from "./graphics.ts"
test("Kamera dönüşünde görünür kareler bölge sınırlarında kaybolmaz",()=>{
 assert.equal(region(-.51),-1)
 assert.equal(region(-.5),0)
 assert.equal(region(7.5),1)
 for(const angle of [0,.5,Math.PI/2,3.83]){
 const view=viewport(-12,3,17,8,angle)
 const ids=new Set(view.regions())
 assert(!ids.has('100,100'))
 for(let a=-16;a<=16;a+=2)for(let b=-10;b<=10;b+=2){
 const x=-12+a*Math.cos(angle)+b*Math.sin(angle)
 const z=3-a*Math.sin(angle)+b*Math.cos(angle)
 assert(view.includes(x,z))
 assert(ids.has(region(x)+','+region(z)))
 }
 }
})
test("Kalite profilleri yakın görünümde ayrıntıları korur",()=>{
 assert.equal(presets.low.shadow,0)
 assert(presets.high.shadow>presets.medium.shadow)
 for(const p of Object.values(presets))assert(p.lod>.65&&p.lod<3)
})

const plant = (decor,x,z,end) => ({...cmd('decor',x,z,end),decor})
const sculpt = (sculpt) => ({...cmd("grade",5,0),sculpt})
test("Dekor çeşitliliği üç karede en fazla sekiz mutluluk verir",()=>{
 let city=run(fresh(21),cmd("house",14,1))
 const base=report(city).happiness
 for(const [kind,x,z,n] of [["lamp",5,0,0],["oak",13,1,2],["oak",13,2,2],["bench",14,2,4],["flowers",14,3,6],["lamp",13,3,8],["bush",12,1,8]]){
 city=run(city,plant(kind,x,z))
 assert.equal(report(city).happiness,base+n)
 }
})
test("Orman fırçasının tamamı tek seferde alınır ve geri alınır",()=>{
 const city=fresh(21),brush=plant("forest",3,0,{x:7,z:0}),forest=run(city,brush)
 assert.equal(forest.cash,city.cash-60)
 assert.deepEqual(run(forest,{type:"undo"}).board,city.board)
 assert.equal(run(forest,cmd("remove",4,0)).cash,forest.cash+6)
 assert.equal(run(forest,sculpt("raise")),forest)
 assert.equal(run({...city,cash:59},brush).cash,59)
})
test("Gölet kıyısı, köprü, iskele ve kayıt",()=>{
 const city=fresh(21),lake=run(city,sculpt("lake"))
 assert(tile(5,0,ground(lake)).water)
 assert.equal(run(lake,cmd("road",2,0,{x:9,z:0})).board["5,0"].kind,"bridge")
 assert.equal(plan(city,plant("pier",3,0)).error,"shore")
 const dock=run(lake,plant("pier",3,0))
 const saved=restore(portable({city:dock,title:"Ada",camera:start})).city
 assert.equal(saved.board["3,0"].decor,"pier")
 assert(tile(5,0,ground(saved)).water)
})
test("Tepe alçalır, yumuşar ve düzleştirilir",()=>{
 const city=fresh(21),hill=run(city,sculpt("raise")),h=c=>elevation(5,0,ground(c))
 assert(h(hill)>h(city))
 for(const mode of ["lower","smooth","level"]){
 const changed=run(hill,sculpt(mode))
 assert(h(changed)<h(hill),mode)
 assert.equal(h(run(changed,{type:"undo"})),h(hill))
 }
})

import {identity,residents,adults} from "./families.ts"
import {routine} from "./routine.ts"
const town52=()=>run({...fresh(21),jobs:true,cash:12000,peak:50},cmd("road",14,0,{x:3,z:0}))
const eco52=(s,owner)=>budget(s.board,s.rate,owner,false,true,true,false,true)
test("Aile adı taşınma, gün ve kayıt sonrası korunur",()=>{
 const s=run(town52(),cmd("house",8,1)),a=s.board["8,1"]
 const moved=run(s,{...cmd("house",10,1),from:{x:8,z:1}})
 const saved=restore(portable({city:day(moved),title:"Ada",camera:start})).city
 const b=saved.board["10,1"]
 assert.equal(identity(a),identity(b))
 assert.deepEqual(residents(a,s.seed,[],new Set()),residents(b,saved.seed,[],new Set()))
 assert.equal(adults(6),4)
})
test("Ortak istihdam, iki ev arasında paylaşılan kapasite ve kişisel vergi",()=>{
 const s=run(run(town52(),cmd("house",8,1)),cmd("house",7,1))
 const m=execute(s,cmd("market",9,1),"b")
 for(const p of Object.values(m.board))if(p.kind==="house"||p.kind==="market")p.owner=p.kind==="house"?"a":"b"
 const b=eco52(m),j=b.labor
 assert.equal(j.employed,2)
 assert.equal(j.workers,4)
 assert.equal(j.slots,2)
 for(const [p,h] of b.houses){assert.equal(j.jobs.get(p).length,1);assert.equal(h.work,3)}
 assert.equal(eco52(m,"b").gross,16)
 assert.equal(eco52(m,"a").gross,b.gross-16)
 assert.equal(day(m).cash,m.cash+b.net)
 assert.equal(eco52(execute(m,{type:"undo"},"b")).labor.employed,0)
})
test("Sabah iş ve okul, akşam park, ilk gün taşınma",()=>{
 let s=run(town52(),cmd("road",14,-1,{x:13,z:0}))
 s=run(s,plant("stop",6,-1))
 for(const [k,x] of [["house",8],["market",9],["park",7],["school",5]])s=run(s,cmd(k,x,1))
 const p=s.board["8,1"]
 s={...s,board:{...s.board,"8,1":{...p,family:2}}}
 const plans=routine(s.board,eco52(s),1,21)
 for(const k of ["worker","student","social","truck","stop"])assert(plans.some(a=>a.kind===k),k)
 for(const a of plans)for(let i=1;i<a.path.length;i++)assert.equal(Math.abs(a.path[i].x-a.path[i-1].x)+Math.abs(a.path[i].z-a.path[i-1].z),1)
 assert(!routine(s.board,eco52(s),2,21).some(a=>a.kind==="truck"))
})

import {chains} from "./config.ts"
import {workshop} from "./workshop.ts"
const report53=(s,owner)=>budget(s.board,s.rate,owner,false,true,true,false,true,true)
function supplyCity(){
 let s=run({...localCity(),jobs:true,production:true},cmd("road",14,0,{x:1,z:0}))
 for(let i=4;i<10;i++)s=run(s,cmd("house",i,-1))
 return s
}
for(const [farm,processor,store] of chains)test(farm+" üretimi, ithalat ve yerel tedarik",()=>{
 let s=run(run(run(supplyCity(),cmd("house",10,-1)),cmd("house",11,-1)),cmd(store,11,1))
 const get=(s)=>report53(s).commerce.records.get(s.board["11,1"])
 const base=get(s)
 assert(base.clients>0)
 assert.equal(base.imported,base.clients)
 s=run(s,cmd(processor,7,1))
 assert(get(s).income>base.income)
 assert.equal(get(s).imported,0)
 assert(report53(s).commerce.records.get(s.board["7,1"]).imported>0)
 s=run(s,cmd(farm,3,1))
 assert.equal(report53(s).commerce.records.get(s.board["7,1"]).imported,0)
 assert(Math.abs(get(s).bonus-.45)<.00001)
 assert.equal(day(s).cash,s.cash+report53(s).net)
 const restored=restore(portable({city:s,title:"Çiftlik",camera:start})).city
 assert.equal(report53(restored).net,report53(s).net)
 assert.equal(get(run(s,{type:"undo"})).bonus,.30)
})
test("Müşteriler tek mağazaya gider, bağlantı kopunca gelir kesilir",()=>{
 let s=run(run(supplyCity(),cmd("market",4,1)),cmd("market",9,1))
 const shops=report53(s).commerce.records
 assert.equal(shops.get(s.board["4,1"]).clients,12)
 assert.equal(shops.get(s.board["9,1"]).clients,12)
 s=run(s,cmd("remove",11,0))
 assert.equal(report53(s).commerce.records.size,0)
 assert.equal(report53(s).gross,0)
})
test("Üretim kataloğu ve tüm tesis modelleri",()=>{
 assert.deepEqual(groups.production.sort(),Object.keys(config.plants).sort())
 for(const k of groups.production){
 let n=0
 const check=(...params)=>{n++;assert(params.filter(p=>typeof p==="number").every(Number.isFinite))}
 workshop(k,check,check,false)
 assert(n>10)
 assert.equal(plan({...town52(),peak:0},cmd(k,5,1)).error,"locked")
 }
})

import {compareWards,rectangle} from "./wards.ts"
const ward=(name,x,z,x2=x,z2=z)=>({type:"ward",mode:"create",id:0,name,a:{x,z},b:{x:x2,z:z2}})
test("Mahalleler üst üste binmez, sınır ve Türkçe adlar doğrulanır",()=>{
 const c=run(town52(),ward("İnci",8,2,6,-1))
 assert.equal(c.wards[0].cells.length,12)
 for(const other of [ward("inci",4,1),ward("Yaz",8,2),ward("X",15,0),ward("   ",8,8),ward("<i>",9,2)])assert.equal(run(c,other),c)
 assert.deepEqual(rectangle(c,{x:1,z:0},{x:Infinity,z:0}),[])
 const add={...ward("",9,0,9,1),id:1,mode:"add"}
 const expanded=run(c,add)
 assert.equal(expanded.wards[0].cells.length,14)
 const trimmed=run(expanded,{...add,mode:"trim"})
 assert.equal(trimmed.wards[0].cells.length,12)
 const named=run(trimmed,{type:"ward",id:1,mode:"rename",name:"Sahil"})
 assert.equal(named.wards[0].name,"Sahil")
 assert.deepEqual(run(run(named,{type:"ward",id:1,mode:"delete"}),{type:"undo"}).wards,named.wards)
})
test("Mahalle karşılaştırması gerçek nüfus, ulaşım, iş ve net gelirle eşleşir",()=>{
 let c=town52()
 for(const [k,x] of [["house",8],["school",5],["clinic",11]])c=run(c,cmd(k,x,1))
 c=run(c,ward("İlkbahar",1,0,13,5))
 const b=report53(c),[row]=compareWards(c,b)
 assert.equal(row.pop,4)
 assert.equal(row.workers,2)
 assert.equal(row.employed,2)
 assert.equal(row.happy,4*b.happiness)
 assert.equal(row.education,4)
 assert.equal(row.health,4)
 assert.equal(Math.round(row.income),b.net)
 const split=run(c,cmd("remove",12,0))
 assert.equal(compareWards(split,report53(split))[0].pop,0)
})
test("Mahalle yedeği çevrimiçi sahibini taşımaz ve hatalı sınırı reddeder",()=>{
 const c=execute(town52(),ward("Duru",4,0,7,2),"secret-player")
 const raw=portable({title:"Kıyı",city:c,camera:start})
 assert(!raw.includes("secret-player"))
 assert.equal(restore(raw).city.wards[0].owner,"local")
 const bad=JSON.parse(raw);bad.city.wards[0].cells.push("4,0")
 assert.throws(()=>restore(JSON.stringify(bad)))
})

const wider = {
  type: "road",
  at: { x: 13, z: 0 },
  end: { x: 11, z: 0 },
  road: "boulevard",
  turn: 0,
  widen: true,
};
const corridor = (road = "street") =>
  execute(fresh(21), { ...wider, widen: false, road }, "local");
test("Genişletme fiyat farkı, ad, bağlantılar ve geri alma", () => {
  const c = corridor(),
    p = c.board["12,0"];
  p.names = { x: "Fidan" };
  const d = execute(c, wider, "local");
  assert.equal(c.cash - d.cash, 42);
  assert.deepEqual(d.board["12,0"], { ...p, road: "boulevard" });
  assert.equal(plan(d, wider).error, "roadSame");
  assert.equal(plan(d, { ...wider, road: "express" }).cost, 36);
  assert.equal(plan(d, { ...wider, road: "street" }).error, "roadNarrow");
  const u = execute(d, { type: "undo" }, "local");
  assert.deepEqual(u.board, c.board);
  assert.equal(u.cash, c.cash);
});
test("Tek yön ve şerit yönü korunur", () => {
  const c = corridor("lane");
  assert.equal(plan(c, wider).error, "roadDirection");
  const d = execute(c, { ...wider, road: "avenue" }, "local");
  assert.equal(c.cash - d.cash, 24);
  assert.equal(c.board["12,0"].dir, d.board["12,0"].dir);
});
test("Kopuk, boş, sabit, köprülü veya bütçeyi aşan seçim iptal edilir", () => {
  const c = corridor();
  assert.equal(plan({ ...c, cash: 41 }, wider).error, "funds");
  assert.equal(plan(c, { ...wider, end: { x: 14, z: 0 } }).error, "entry");
  assert.equal(plan(c, { ...wider, end: { x: 10, z: 0 } }).error, "roadOnly");
  c.board["12,0"].ports = [];
  assert.equal(plan(c, wider).error, "roadGap");
  c.board["12,0"].kind = "bridge";
  assert.equal(plan(c, wider).error, "roadOnly");
  assert.ok(execute(c, wider, "local") === c);
});
test("Karışık şerit sayısında yalnızca değişen karelerden ücret alınır", () => {
  const c = corridor();
  const d = execute(c, { ...wider, end: wider.at }, "local");
  assert.equal(plan(d, wider).cost, 28);
  assert.equal(plan(d, { ...wider, road: "express" }).cost, 64);
  d.board["11,0"].owner = "other";
  assert.equal(plan(d, wider, "local").error, "roadOwner");
  assert.ok(execute(d, wider, "local") === d);
});

import { decks, rise } from "./viaduct.ts";
import { connected as roadNetwork } from "./network.ts";
const flyCmd = {
  type: "road",
  turn: 0,
  at: { x: 2, z: 0 },
  end: { x: 10, z: 0 },
  lift: "raise",
};
const flyCity = () => {
  let c = fresh(21);
  for (const [x, z, a, b] of [
    [14, 0, 10, 0],
    [6, -4, 6, 5],
    [2, 0, 0, 0],
  ])
    c = execute(
      c,
      { type: "road", turn: 0, at: { x, z }, end: { x: a, z: b } },
      "local",
    );
  return c;
};
test("Üst geçit iki ağı ayırır, yaya mesafesi rampaları sayar", () => {
  const c = flyCity(),
    d = execute(c, flyCmd, "local"),
    active = roadNetwork(d.board);
  assert.equal(c.cash - d.cash, 350);
  assert(active.has("2,0"));
  assert(!active.has("6,0"));
  assert.equal(d.board["6,0"], c.board["6,0"]);
  const upper = decks(d.board).get("6,0");
  assert.deepEqual(
    links(d.board, upper).map((p) => p.x),
    [5, 7],
  );
  assert.deepEqual(
    links(d.board, d.board["6,0"]).map((p) => p.x),
    [6, 6],
  );
  assert.equal(rise(upper.deck, 6, 0), 0.86);
  assert.equal(rise(upper.deck, 2.5, 0), 0);
  const path = walk(d.board, [{ x: 10, z: 1 }], 8, active);
  assert.equal(path.get("2,0"), 8);
  assert(!path.has("6,0"));
});
test("İndir kavşak yapar, sök alt yolu korur, geri al geçidi döndürür", () => {
  const c = execute(flyCity(), flyCmd, "local");
  const lower = execute(
    c,
    { ...flyCmd, lift: "lower", at: { x: 6, z: 0 } },
    "local",
  );
  assert.equal(links(lower.board, lower.board["6,0"]).length, 4);
  assert.equal(lower.cash - c.cash, 140);
  assert.deepEqual(execute(lower, { type: "undo" }, "local").board, c.board);
  const gone = execute(c, { ...flyCmd, lift: "dismantle" }, "local");
  assert.equal(gone.board["6,0"], c.board["6,0"]);
  assert.equal(decks(gone.board).size, 0);
  assert.equal(gone.cash - c.cash, 175);
});
test("Rampa açıklığı, yapı çakışması ve kayıt bütünlüğü", () => {
  const c = flyCity();
  assert.equal(plan(c, { ...flyCmd, at: { x: 4, z: 0 } }).error, "liftRamp");
  assert.equal(plan(c, { ...flyCmd, end: { x: 5, z: 0 } }).error, "liftLength");
  const d = execute(c, flyCmd, "local");
  assert.equal(
    plan(d, { type: "house", at: { x: 5, z: 0 }, turn: 0 }).error,
    "liftBusy",
  );
  const cleared = execute(d, { type: "remove", at: flyCmd.at, turn: 0 }, "local");
  assert.equal(decks(cleared.board).size, 0);
  assert.deepEqual(execute(cleared, {type:"undo"}, "local").board, d.board);
  const raw = portable({ city: d, title: "İncir", camera: start });
  assert.equal(decks(restore(raw).city.board).size, 7);
  const bad = JSON.parse(raw);
  delete bad.city.board["10,0"].span;
  assert.throws(() => restore(JSON.stringify(bad)));
});
test("Mevcut düz sokak yükseltilir ve alttan sonradan yol geçirilebilir", () => {
  const c = execute(fresh(21), { ...flyCmd, lift: undefined }, "local");
  const d = execute(c, { ...flyCmd, at: flyCmd.end, end: flyCmd.at }, "local");
  assert.equal(c.cash - d.cash, 280);
  const e = execute(
    d,
    { type: "road", at: { x: 6, z: -3 }, end: { x: 6, z: 3 }, turn: 0 },
    "local",
  );
  assert.equal(links(e.board, e.board["6,0"]).length, 2);
  assert.equal(decks(e.board).size, 7);
  assert.equal(
    plan(e, { type: "road", at: { x: 3, z: 0 }, turn: 0 }).error,
    "liftBusy",
  );
});

test("Kuzey-güney hattı, rampa sürekliliği ve bütçe kontrolü", () => {
  const a = { ...flyCmd, at: { x: 8, z: -4 }, end: { x: 8, z: 4 } };
  const c = fresh(21);
  assert.equal(plan(c, a).cost, 370);
  assert.equal(plan({ ...c, cash: 369 }, a).error, "funds");
  const d = execute(c, a, "local");
  const mid = decks(d.board).get("8,0");
  assert.deepEqual(
    links(d.board, mid).map((p) => p.z),
    [-1, 1],
  );
  assert.deepEqual(
    [-3.5, -2.5, -1.5, 0, 1.5, 2.5, 3.5].map((z) => rise(mid.deck, 8, z)),
    [0, 0.43, 0.86, 0.86, 0.86, 0.43, 0],
  );
  assert.equal(
    plan(d, { ...a, at: { x: 5, z: 0 }, end: { x: 11, z: 0 } }).error,
    "liftBusy",
  );
});
test("Başkasının alt yolunu değiştirmeden geçit kurma ve sökme", () => {
  const c = flyCity();
  c.board["6,0"].owner = "alt";
  const d = execute(c, flyCmd, "ust");
  assert.equal(decks(d.board).size, 7);
  assert.equal(plan(d, { ...flyCmd, lift: "lower" }, "ust").error, "roadOwner");
  const e = execute(d, { ...flyCmd, lift: "dismantle" }, "ust");
  assert.equal(decks(e.board).size, 0);
  assert.equal(e.board["6,0"], c.board["6,0"]);
});

import { roadSurface, surfaceCells } from "./viaduct.ts";
import { elevation as hillHeight } from "./world.ts";
const bore = { ...flyCmd, lift: "bore" };
test("Tünel tepenin altında, üst yol ve ev bağımsız kalır", () => {
  const c = flyCity();
  c.cuts = Array.from({ length: 4 }, () => ({
    x: 6,
    z: 0,
    sculpt: "raise",
    target: 0,
  }));
  const h = execute(c, { type: "house", at: { x: 5, z: 0 }, turn: 0 }, "local");
  assert.equal(h.board["5,0"].kind, "house");
  const d = execute(h, bore, "local");
  assert.equal(h.cash - d.cash, 532);
  const p = decks(d.board).get("6,0");
  assert(p.deck.tunnel);
  assert(hillHeight(6, 0, ground(d)) > 1);
  assert.equal(roadSurface(p.deck, 6, 0, ground(d)), -0.8);
  assert.equal(
    roadSurface(p.deck, 2.5, 0, ground(d)),
    Math.max(0, hillHeight(2.5, 0, ground(d))),
  );
  assert.equal(d.board["5,0"], h.board["5,0"]);
  assert.equal(d.board["6,0"], h.board["6,0"]);
  const active = roadNetwork(d.board);
  assert(active.has("2,0") && !active.has("6,0"));
  assert.equal(walk(d.board, [{ x: 10, z: 1 }], 8, active).get("2,0"), 8);
  assert(
    surfaceCells(d.board).includes("3,0") &&
      surfaceCells(d.board).includes("9,0") &&
      !surfaceCells(d.board).includes("6,0"),
  );
  const removed = execute(
    d,
    { ...bore, lift: "unbore", at: { x: 5, z: 0 } },
    "local",
  );
  assert.equal(removed.cash - d.cash, 266);
  assert.equal(removed.board["5,0"], h.board["5,0"]);
  assert.equal(decks(removed.board).size, 0);
  assert.deepEqual(execute(removed, { type: "undo" }, "local").board, d.board);
});
test("Tünel kaydı, eksik ağız, katman ve bütçe denetimleri", () => {
  const c = flyCity(),
    d = execute(c, bore, "local");
  assert.equal(plan({ ...c, cash: 531 }, bore).error, "funds");
  assert.equal(plan(d, { ...flyCmd, lift: "lower" }).error, "liftPick");
  assert.equal(plan(d, { ...flyCmd, lift: "dismantle" }).error, "liftPick");
  assert.equal(
    plan(execute(c, flyCmd, "local"), { ...bore, lift: "unbore" }).error,
    "tunnelPick",
  );
  const raw = portable({ city: d, title: "Koru", camera: start });
  assert(decks(restore(raw).city.board).get("6,0").deck.tunnel);
  const bad = JSON.parse(raw);
  delete bad.city.board["10,0"].tunnel;
  assert.throws(() => restore(JSON.stringify(bad)));
  assert.equal(plan(c, { ...bore, at: { x: 4, z: 0 } }).error, "tunnelMouth");
  assert.equal(plan(c, { ...bore, at: { x: -10, z: 0 } }).error, "tunnelWater");
});
test("Tünelin üstüne yüzey yolu çizilir, giriş korunur", () => {
  const c = execute(
    fresh(21),
    { ...bore, at: { x: 8, z: -4 }, end: { x: 8, z: 4 } },
    "local",
  );
  assert.equal(
    plan(c, { type: "road", at: { x: 8, z: 3 }, turn: 0 }).error,
    "liftBusy",
  );
  const d = execute(
    c,
    { type: "road", at: { x: 14, z: 0 }, end: { x: 5, z: 0 }, turn: 0 },
    "local",
  );
  assert.equal(links(d.board, d.board["8,0"]).length, 2);
  assert(!roadNetwork(d.board).has("8,4"));
});

import {
  trace as alignTrace,
  ring as circleNodes,
  position as roadPosition,
} from "./alignment.ts";
const angled = (x, z, a, b, alignment) => ({
  type: "road",
  at: { x, z },
  end: { x: a, z: b },
  turn: 0,
  alignment,
});
const crossingTown = () =>
  execute(
    execute(fresh(21), angled(14, 0, 5, 0), "local"),
    angled(7, -4, 7, 2),
    "local",
  );
const circleTool = angled(7, 0, 7, 0, "circle");
test("Dönel kavşak sağdan akış, maliyet, arşiv ve sökme", () => {
  const c = crossingTown(),
    d = execute(c, circleTool, "local");
  assert.equal(c.cash - d.cash, 170);
  assert.equal(d.board["7,0"].decor, "fountain");
  const ring = circleNodes(circleTool.at);
  for (const [i, p] of ring.entries()) {
    const piece = d.board[p.x + "," + p.z],
      next = ring[(i + 1) % 8],
      prev = ring[(i + 7) % 8];
    const cars = exits(d.board, piece);
    assert(cars.includes(d.board[next.x + "," + next.z]));
    assert(!cars.includes(d.board[prev.x + "," + prev.z]));
    assert(links(d.board, piece).includes(d.board[prev.x + "," + prev.z]));
  }
  assert(roadNetwork(d.board).has("5,0"));
  assert.deepEqual(execute(d, { type: "undo" }, "local").board, c.board);
  const raw = portable({ city: d, title: "Sahil", camera: start });
  assert(restore(raw).city.board["7,0"].circle);
  const bad = JSON.parse(raw);
  delete bad.city.board["7,1"];
  assert.throws(() => restore(JSON.stringify(bad)));
  const e = execute(
    d,
    { type: "remove", at: { x: 6, z: -1 }, turn: 0 },
    "local",
  );
  assert.equal(e.cash - d.cash, 110);
  assert(!e.board["7,0"] && !e.board["8,0"]);
  assert.deepEqual(execute(e, { type: "undo" }, "local").board, d.board);
});
test("Serbest açı kesintisizdir, paralel hat ayrı kalır, hizmet mesafesi ilerler", () => {
  const a = execute(fresh(21), angled(14, 0, 12, 0), "local");
  const c = execute(a, angled(12, 0, 4, 3, "free"), "local");
  assert(roadNetwork(c.board).has("4,3"));
  const p = roadPosition(c.board["9,1"]);
  assert.equal(p.z, 1.125);
  const d = execute(c, angled(12, 2, 4, 5, "free"), "local");
  assert(!roadNetwork(d.board).has("4,5"));
  assert.equal(
    walk(d.board, [{ x: 12, z: -1 }], 10, roadNetwork(d.board)).get("4,3"),
    8,
  );
  const old = restore(portable({ city: a, title: "Eski", camera: start }));
  assert(roadNetwork(old.city.board).has("12,0"));
  const saved = restore(portable({ city: d, title: "Yeni", camera: start }));
  assert.equal(saved.city.board["9,1"].trace.z, 1.125);
  assert(roadNetwork(saved.city.board).has("4,3"));
});
test("Viraj iki yönde çizilebilir ve yalnız komşu düğümlerle ilerler", () => {
  const from = { x: 3, z: 2 },
    to = { x: 11, z: 2 };
  assert(alignTrace(from, to, true).some((p) => p.z > 2));
  assert(alignTrace(to, from, true).some((p) => p.z < 2));
  for (const dx of [-20, -7, 1, 9, 22])
    for (const dz of [-19, -3, 0, 12, 28]) {
      const line = alignTrace(from, { x: from.x + dx, z: from.z + dz }, true);
      for (let i = 1; i < line.length; i++)
        assert.equal(
          Math.max(
            Math.abs(line[i].x - line[i - 1].x),
            Math.abs(line[i].z - line[i - 1].z),
          ),
          1,
        );
    }
});
test("X kesişiminde ortak düğüm olmadan çapraz yol kurulamaz", () => {
  const c = execute(fresh(21), angled(6, 2, 7, 3, "free"), "local");
  assert.equal(plan(c, angled(7, 2, 6, 3, "free")).error, "traceSpace");
  assert.equal(plan(c, angled(0, 0, -10, 4, "arc")).error, "traceWater");
});

import { cycleExits, cycleColor, walkColor } from "./streets.ts";
import { streetLife } from "./life.ts";
const landscaped = (road, x, z, a, b) => ({
  ...cmd("road", x, z, { x: a, z: b }),
  road,
});
test("Araçsız bağlantı hizmet erişimi sağlar ama otomobil veya kamyon geçirmez", () => {
  for (const road of ["cycle", "walkway"]) {
    const c = execute(fresh(21), landscaped(road, 14, 0, 7, 0), "local");
    const d = execute(c, landscaped("street", 7, 0, 4, 0), "local");
    const board = d.board;
    assert(roadNetwork(board).has("4,0"));
    assert(!roadNetwork(board, true).has("4,0"));
    assert.equal(
      walk(board, [{ x: 13, z: 1 }], 12, roadNetwork(board)).get("4,0"),
      9,
    );
    assert.equal(exits(board, board["9,0"]).length, 0);
    assert(!exits(board, board["6,0"]).includes(board["7,0"]));
    assert.equal(
      plan(d, { ...landscaped("median", 7, 0, 10, 0), widen: true }).error,
      "pathUpgrade",
    );
    assert.equal(
      restore(portable({ city: d, camera: start, title: "Yeşil" })).city.board[
        "9,0"
      ].road,
      road,
    );
  }
});
test("Ağaç ve refüj dönüşümlerinde yalnızca fark alınır ve geri verilir", () => {
  for (const [source, target] of [
    ["street", "grove"],
    ["boulevard", "median"],
    ["street", "median"],
  ]) {
    const c = execute(fresh(21), landscaped(source, 14, 0, 10, 0), "local");
    const d = execute(
      c,
      { ...landscaped(target, 13, 0, 10, 0), widen: true },
      "local",
    );
    assert.equal(
      c.cash - d.cash,
      4 * (roads[target].cost - roads[source].cost),
    );
    assert.equal(d.board["11,0"].road, target);
    assert.deepEqual(d.board["11,0"].ports, c.board["11,0"].ports);
    assert.deepEqual(execute(d, { type: "undo" }, "local").board, c.board);
  }
});
test("Bisikletli ana yola sapmadan kavşaktan doğruca geçer", () => {
  let c = execute(fresh(21), landscaped("grove", 14, 0, 5, 0), "local");
  c = execute(c, landscaped("cycle", 9, -3, 9, 3), "local");
  const b = c.board,
    from = b["9,-1"],
    junction = b["9,0"];
  assert(cycleExits(b, from).includes(junction));
  assert.deepEqual(cycleExits(b, junction, from), [b["9,1"]]);
  assert.equal(exits(b, junction).length, 2);
  assert(exits(b, junction).every((p) => p.road === "grove"));
  const scene = new Scene(),
    life = streetLife(scene);
  life.reset(b, ground(c), [], 1);
  life.update(100);
  const wheels = scene.children.find(
    (m) => m.geometry?.type === "TorusGeometry",
  );
  assert(wheels.count >= 2);
  const values = () =>
    Array.from(wheels.instanceMatrix.array.slice(0, wheels.count * 16));
  const before = values();
  for (let i = 1; i <= 120; i++) life.update(100 + 100 * i);
  assert.notDeepEqual(values(), before);
  assert(values().every(Number.isFinite));
  life.reset(fresh(21).board, [], [], 1);
  life.update(12500);
  assert.equal(wheels.count, 0);
});
test("Virajlı yürüyüş ve bisiklet güzergâhlarında kaplama devam eder", () => {
  for (const [road, col] of [
    ["walkway", walkColor],
    ["cycle", cycleColor],
  ]) {
    const c = execute(fresh(21), landscaped(road, 14, 0, 8, 4), "local");
    const colors = [];
    pavement(c.board["8,0"], c.board, (x, y, z, w, h, d, color) =>
      colors.push(color),
    );
    assert(colors.filter((color) => color === col).length >= 12);
  }
});
import { motion as pathMotion } from "./streets.ts";
test("Bisiklet virajda aynı teğetle çeyrek çemberi izler", () => {
  const b = execute(fresh(21), landscaped("cycle", 14, 0, 8, 4), "local").board;
  const p = b["8,0"];
  const a = pathMotion(b, b["9,0"], p, 1),
    z = pathMotion(b, p, b["8,1"], 0);
  assert.deepEqual(a, z);
  assert(Math.abs(Math.hypot(a.x - 8.5, a.z - 0.5) - 0.5) < 1e-8);
});
import { intersections, light, advance } from "./traffic.ts";
test("Trafik ışıkları tek eksene izin verir ve kavşak içinde araç durdurmaz", () => {
  const city = run(
    run(fresh(21), landscaped("street", 14, 0, 4, 0)),
    landscaped("street", 10, -4, 10, 4),
  );
  const b = city.board,
    nodes = intersections(b, Object.values(b)),
    p = b["10,0"],
    x = b["9,0"],
    z = b["10,1"];
  assert.equal(nodes.get(p)?.length, 4);
  for (let t = 0; t < 10000; t += 100)
    assert(light(x, p, t) === 0 || light(z, p, t) === 0);
  assert.equal(light(x, p, 4000), 1);
  assert.equal(advance(z, p, 0.3, 0.12, 0, nodes), 0.36);
  assert.equal(advance(z, p, 0.36, 0.1, 4000, nodes), 0.36);
  assert(advance(z, p, 0.36, 0.1, 5000, nodes) > 0.36);
  assert(advance(z, p, 0.5, 0.1, 0, nodes) > 0.5);
  delete b["10,1"];
  assert.equal(intersections(b, [p]).get(p)?.length, 3);
  delete b["10,-1"];
  assert(!intersections(b, [p]).size);
});
test("Otopark ikiye iki yer kaplar ve yalnız araç yoluna açılır", () => {
  const build = cmd("parking", 8, -1);
  for (const road of ["cycle", "walkway"])
    assert.equal(
      plan(run(fresh(21), landscaped(road, 14, 0, 4, 0)), build).error,
      "access",
    );
  const city = run(fresh(21), landscaped("street", 14, 0, 4, 0));
  const placed = run(city, build);
  assert.equal(city.cash - placed.cash, 480);
  assert(placed.board["8,-1"].plot);
  assert.equal(plan(placed, cmd("road", 8, -2)).error, "occupied");
  assert.equal(run(placed, { type: "undo" }).cash, city.cash);
});
import { lines as busLines, drive, fleet } from "./transit.ts";
const busStop = (x, z, bus = 1) => ({ ...plant("stop", x, z), bus });
const busStreet = run(fresh(21), landscaped("street", 14, 0, 4, 0));
const transitCity = run(run(busStreet, busStop(6, -1)), busStop(11, 1));
test("Hat gidiş dönüş rotası kurar, yol kopunca durur ve geri alınınca başlar", () => {
  const route = (c) => busLines(c.board)[0];
  assert.equal(route(transitCity).status, "active");
  assert.equal(route(transitCity).path.length, 10);
  assert.equal(transitCity.board["11,1"].turn, 2);
  const cut = run(transitCity, cmd("remove", 9, 0));
  assert.equal(route(cut).status, "offline");
  assert.equal(route(run(cut, { type: "undo" })).status, "active");
  const saved = restore(
    portable({ title: "Hat", city: transitCity, camera: start }),
  );
  assert.equal(route(saved.city).path.length, 10);
});
test("Hatlar ayrıdır, aynı hat aynı yol karesine iki kez durak koyamaz", () => {
  assert.equal(plan(transitCity, busStop(6, 1)).error, "occupied");
  assert.equal(plan(transitCity, busStop(6, 1, 2)).error, "");
  assert.equal(plan(transitCity, busStop(6, 1, 9)).error, "empty");
  assert.equal(plan(transitCity, busStop(6, 3)).error, "access");
  const b = run(fresh(21), landscaped("cycle", 14, 0, 4, 0));
  assert.equal(plan(b, busStop(6, 1)).error, "access");
  const one = structuredClone(transitCity.board);
  one["8,0"].road = "lane";
  one["8,0"].dir = 0;
  assert.equal(busLines(one)[0].status, "broken");
});
test("Otobüs durakta bekler, yolcu alır ve sonraki durakta indirir", () => {
  const [bus] = fleet(busLines(transitCity.board));
  bus.waiting.set("6,-1", 3);
  for (let i = 0; i < 10; i++) drive(bus, 0.1, i * 100, new Map());
  assert.equal(bus.t, 0);
  for (let i = 10; i < 20; i++) drive(bus, 0.1, i * 100, new Map());
  assert.equal(bus.onboard, 3);
  assert.equal(bus.waiting.get("6,-1"), 0);
  for (let i = 20; i < 74; i++) drive(bus, 0.1, i * 100, new Map());
  assert.equal(bus.index, 5);
  assert.equal(bus.onboard, 0);
  assert(bus.dwell > 0);
});
test("Yıkımı geri almak durakların sırasını korur", () => {
  const c = run(transitCity, busStop(8, 1));
  const s = run(run(c, cmd("remove", 6, -1)), { type: "undo" });
  assert.deepEqual(
    busLines(s.board)[0].stations.map((p) => p.x),
    [6, 11, 8],
  );
});
test("Aynı gün şehir yenilendiğinde bekleyen yolcu çoğalmaz", () => {
  const c = run(transitCity, cmd("house", 7, -1));
  const trips = () => routine(c.board, eco52(c), 1, 21);
  assert(trips().some((t) => t.station?.bus === 1));
  const life = streetLife(new Scene());
  const reset = () => life.reset(c.board, ground(c), trips(), 1);
  reset();
  const now = performance.now() + 10000;
  life.update(now);
  assert.equal(life.buses()[0].waiting.get("6,-1"), 1);
  reset();
  life.update(now + 100);
  assert.equal(life.buses()[0].waiting.get("6,-1"), 1);
  for (let t = 2; t < 22; t++) life.update(now + t * 100);
  assert.equal(life.buses()[0].onboard, 1);
});
import { railNetwork, stepRail, railPoint } from "./rail.ts";
function railCity(track, stop) {
  let c = run(fresh(21), plant(track, 4, -1, { x: 10, z: -1 }));
  c = run(c, plant(stop, 4, -2));
  return run(c, plant(stop, 10, -2));
}
for (const [track, stop, price] of [
  ["rail", "depot", 28],
  ["tram", "tramStop", 18],
]) {
  test(track + " • Ray uzatma, istasyon, kesinti, geri alma ve kayıt", () => {
    const c = railCity(track, stop);
    const n = railNetwork(c.board);
    assert.equal(n.routes.length, 1);
    assert.equal(n.routes[0].path.length, 12);
    assert.equal(n.unserved.size, 0);
    assert.equal(
      plan(c, plant(track, 10, -1, { x: 12, z: -1 })).cost,
      price * 2,
    );
    assert.equal(plan(c, plant(stop, 4, 0)).error, "occupied");
    const cut = run(c, cmd("remove", 7, -1));
    assert.equal(railNetwork(cut.board).unserved.size, 2);
    assert.equal(railNetwork(cut.board).routes.length, 0);
    const back = run(cut, { type: "undo" });
    const saved = restore(
      portable({ title: "Kıyı", city: back, camera: start }),
    );
    assert.equal(railNetwork(saved.city.board).routes[0].path.length, 12);
  });
  test(
    track + " • Araç iki uçta da durur, yön değiştirir ve model hareket eder",
    () => {
      const c = railCity(track, stop),
        scene = new Scene(),
        life = streetLife(scene);
      life.reset(c.board, ground(c), [], 1);
      life.update(100);
      const r = life.rail().routes[0];
      assert(r.wait > 0);
      const mesh = scene.children.find(
        (m) => m.isInstancedMesh && m.instanceMatrix.count === 60,
      );
      const before = mesh.instanceMatrix.array.slice();
      for (let i = 2; i < 35; i++) life.update(i * 100);
      assert.notDeepEqual(mesh.instanceMatrix.array, before);
      assert(mesh.instanceMatrix.array.every(Number.isFinite));
      for (let i = 0; i < 90 && r.index !== 6; i++) stepRail(r, 0.1);
      assert.equal(r.index, 6);
      assert(r.wait > 0);
      for (let i = 0; i < 120 && r.index !== 0; i++) stepRail(r, 0.1);
      assert.equal(r.index, 0);
      assert(r.wait > 0);
    },
  );
}
test("Ray ve tramvay ağı karışmaz, virajlar yumuşak ve istasyonlar sıralı", () => {
  let c = railCity("rail", "depot");
  assert.equal(plan(c, plant("tramStop", 6, -2)).error, "access");
  assert.equal(plan(c, plant("tram", 6, -1)).error, "occupied");
  c = run(c, plant("rail", 10, -1, { x: 10, z: 4 }));
  c = run(c, plant("depot", 11, 4));
  const r = railNetwork(c.board).routes[0];
  assert.equal(r.stops.length, 3);
  const a = railPoint(r, 6);
  assert(a.x < 10 && a.x > 9.5 && a.z > -1 && a.z < -0.5);
});
import { begin as startStory, settle, rank as storyRank } from "./story.ts";
test("Dokuz seviye, yeni şehir konut eşikleri ve eski kayıtların korunması", () => {
  const old = fresh(21),
    modern = startStory(old, true);
  assert.deepEqual(
    [0, 8, 16, 32, 48, 64, 90, 120, 150].map(storyRank),
    [0, 1, 2, 3, 4, 5, 6, 7, 8],
  );
  assert.equal(threshold(modern, "tower"), 64);
  assert.equal(threshold(modern, "residence"), 48);
  assert.equal(threshold(startStory(old), "tower"), 52);
  assert.equal(threshold(modern, "mansion"), 32);
  const first = run({ ...modern, peak: 32 }, { type: "day" });
  assert.equal(first.story.paid.local, 60 + 90 + 120);
  assert.equal(settle(first), first);
  assert.equal(run(first, { type: "day" }).story.paid.local, 0);
});
test("Görev ve seviye ödemeleri kayıt yükleme ve yıkıp yeniden yapma ile yinelenmez", () => {
  let c = startStory(fresh(21), true);
  c = run(c, cmd("house", 14, 1));
  c = run(c, cmd("house", 13, 0));
  c = run(c, { type: "day" });
  assert.equal(c.story.paid.local, 110);
  const file = portable({ city: c, title: "Akasya", camera: start });
  c = restore(file).city;
  c = run(c, cmd("remove", 13, 0));
  c = run(c, cmd("house", 13, 0));
  assert.equal(run(c, { type: "day" }).story.paid.local, 0);
  const bad = JSON.parse(file);
  bad.city.story.news[0].homes = "<b>";
  assert.throws(() => restore(JSON.stringify(bad)));
});
test("Çiykent Postası üç günde bir basılır ve eski sayılar güncel durumdan etkilenmez", () => {
  let c = startStory(fresh(21), true);
  c = run(c, cmd("house", 14, 1));
  for (let i = 0; i < 3; i++) c = run(c, { type: "day" });
  assert.deepEqual(
    c.story.news.map((p) => [p.day, p.people]),
    [
      [1, 0],
      [4, 4],
    ],
  );
  c = run(c, cmd("remove", 14, 1));
  for (let i = 0; i < 3; i++) c = run(c, { type: "day" });
  assert.equal(c.story.news[1].homes, 1);
  assert.equal(c.story.news[2].homes, 0);
  for (let i = 0; i < 25; i++) c = run(c, { type: "day" });
  assert.equal(c.story.news.length, 6);
  assert.equal(c.story.log.length, 21);
});

import { climate, boatAt, ambience } from "./climate.ts";
import { atmosphere } from "./atmosphere.ts";
import { districts } from "./regions.ts";

test("Altı günlük mevsimler, yağış ve gece döngüsü", () => {
  assert.deepEqual(
    [1, 7, 13, 19, 25].map((d) => climate(d, 21, 0).season),
    [0, 1, 2, 3, 0],
  );
  assert.equal(climate(2, 21, 0).weather, "rain");
  assert.equal(climate(20, 21, 0).weather, "snow");
  assert.equal(climate(1, 21, 0.8).night, 1);
  assert.equal(climate(20, 21, 0.8, "summer").night, 0);
  const c = fresh(21);
  for (const z of [-80, 0, 40]) {
    const boat = boatAt(0, z, 21);
    assert(boat.wet);
    assert(ambience(c.board, ground(c), boat).water > 0.8);
  }
});
test("Kar hareketi ve kaliteye göre parçacık sınırı", () => {
  const c = fresh(21),
    scene = new Scene(),
    air = atmosphere(scene);
  air.reset(c.board);
  const draw = (ms, q, day = 20) =>
    air.update(
      ms,
      climate(day, 21, 0),
      { x: 10, z: 0 },
      ground(c),
      c.board,
      q,
      12,
    );
  const snow = scene.children.find((m) => m.instanceMatrix.count === 480);
  draw(100, "low");
  assert.equal(snow.count, 60);
  const before = snow.instanceMatrix.array.slice();
  draw(200, "low");
  assert.notDeepEqual(snow.instanceMatrix.array, before);
  draw(300, "high");
  assert.equal(snow.count, 480);
  assert(snow.instanceMatrix.array.every(Number.isFinite));
  draw(400, "medium", 1);
  assert.equal(snow.count, 0);
});
test("İnşaat yalnızca yeni yapılarda başlar ve hareket azaltıldığında biter", () => {
  const layer = districts(new Scene()),
    b = { "5,1": { kind: "house", x: 5, z: 1 } };
  layer.track(undefined, b, 0);
  assert.equal(layer.stages.size, 0);
  layer.track({}, b, 100);
  for (const [ms, stage] of [
    [100, 1],
    [1300, 2],
    [2700, 3],
    [4200, undefined],
  ]) {
    layer.progress(ms, "high", false);
    assert.equal(layer.stages.get("5,1"), stage);
  }
  layer.track({}, b, 5000);
  layer.progress(5001, "high", true);
  assert.equal(layer.stages.size, 0);
});
test("Yağmurda şemsiyeler, geceleri araç farları", () => {
  const c = run(fresh(21), cmd("road", 14, 0, { x: 5, z: 0 }));
  const scene = new Scene(),
    life = streetLife(scene);
  life.reset(c.board, ground(c), [], 1);
  life.update(100, true, 1);
  for (const n of [160, 320]) {
    const m = scene.children.find((x) => x.instanceMatrix?.count === n);
    assert(m.count > 0);
  }
  life.update(200);
  for (const n of [160, 320])
    assert.equal(
      scene.children.find((x) => x.instanceMatrix?.count === n).count,
      0,
    );
});

test("Üst geçit kısa çizgiyi gösterir, beş karede alt yola izin verir", () => {
  const c = flyCity(), at = {x:4,z:0};
  for (let n=1;n<5;n++) {
    const cmd = {...flyCmd,at,end:{x:3+n,z:0}};
    const r = plan(c,cmd);
    assert.equal(r.error,"liftLength");
    assert.equal(r.cells.length,n);
    assert.equal(execute(c,cmd,"local"),c);
  }
  for (const x of [8,9]) {
    const cmd = {...flyCmd,at,end:{x,z:0}};
    const d = execute(c, cmd, "local");
    assert.equal(decks(d.board).size,x-5);
    assert.equal(d.board["6,0"],c.board["6,0"]);
    assert.equal(rise(decks(d.board).get("6,0").deck,6,0),0.86);
    assert.equal(plan(c,{...cmd,lift:"bore"}).error,"liftLength");
    assert.deepEqual(execute(d,{type:"undo"},"local").board,c.board);
    assert.equal(decks(restore(portable({city:d,title:"Kısa",camera:start})).city.board).size,x-5);
  }
});

import { frameGate } from "./graphics.ts";
test("Ekran yenileme hızından bağımsız mobil 30 ve masaüstü 60 FPS", () => {
  for (const mobile of [true, false]) {
    for (const hz of [60, 90, 120, 144, 165, 240]) {
      const due = frameGate(mobile);
      let frames = 0;
      for (let i = 0; i < hz * 10; i++)
        if (due(Math.round(i * 10000 / hz) / 10)) frames++;
      assert.equal(frames, mobile ? 300 : 600);
      assert.ok(due(60000));
      assert.ok(!due(60001));
    }
  }
});

import {spatialLabels as cameraLabels,viewport as cameraView} from "./graphics.ts";
test("Kamera uzak etiketleri taramaz, çıkanları gizler ve öncelik sırasını korur",()=>{
 const lookup=cameraLabels();
 const make=x=>({point:{x,z:0},node:{hidden:false}});
 const list=[make(8),make(-8),make(2000)];
 const near=cameraView(0,0,10,10,.5);
 assert.deepEqual(lookup(list,near),list.slice(0,2));
 list[0].node.hidden=false;
 const far=list[2].point;
 Object.defineProperty(list[2],"point",{get(){throw Error("uzak etiket tarandı")}});
 assert.equal(lookup(list,cameraView(-50,0,10,10,1)).length,0);
 assert.equal(list[0].node.hidden,true);
 assert.equal(lookup([{point:far,node:{hidden:false}}],near).length,0);
});
test("Kamera geri döndüğünde yakın bölge tekrar modellenmez, değişiklikte yenilenir",()=>{
 const scene=new Scene(),layer=districts(scene);
 const cuts=[],board={"0,0":{kind:"house",x:0,z:0,turn:0,level:1,progress:0}};
 layer.reset(board,cuts,new Map());
 const view=cameraView(0,0,4,4,0);
 layer.display(view,true);
 const batch=scene.children[0],mesh=batch.children[0];
 assert.ok(mesh);
 layer.display(cameraView(50,50,4,4,0),true);
 assert.equal(scene.children.length,0);
 layer.display(view,true);
 assert.equal(scene.children[0].children[0],mesh);
 layer.reset({},cuts,new Map());
 layer.display(view,true);
 assert.equal(scene.children.length,0);
});

import {terrainIndex as indexTerrain,elevation as heightAt,waterDistance as shoreAt} from "./world.ts";
test("Arazi indeksi parça sınırlarında göl, yükselti ve merkez nehrini korur",()=>{
 const cuts=Object.assign([{hub:true,openRivers:true,x:10,z:0},
 {x:-16,z:16,sculpt:"lake"},{x:16,z:-1,sculpt:"raise"},{x:0,z:0},{x:32,z:16,sculpt:"level",target:1},
 ...Array.from({length:500},(_,i)=>({x:i+200,z:i}))],{seed:17});
 const sample=indexTerrain(cuts,16);
 for(let i=-32;i<=32;i+=16)for(let j=-16;j<=16;j+=16){
   const local=sample(i+","+j);
   assert(local.length<=5);
   for(const x of [i-.5,i,i+8,i+15.5])for(const z of [j-.5,j,j+8,j+15.5]){
     assert.equal(heightAt(x,z,local),heightAt(x,z,cuts));
     assert.equal(Math.min(3,shoreAt(x,z,local)),Math.min(3,shoreAt(x,z,cuts)));
   }
 }
});

import {zoomDetail} from "./graphics.ts";
import {Frustum,Plane,Vector3} from "three";
test("Yakınlaştırma sınırında küçük salınımlar binaları yeniden üretmez",()=>{
 const medium=.85;
 assert.equal(zoomDetail(.69,medium,1),2);
 assert.equal(zoomDetail(.71,medium,2),2);
 assert.equal(zoomDetail(.78,medium,2),1);
 assert.equal(zoomDetail(.87,medium,1),1);
 assert.equal(zoomDetail(.96,medium,1),0);
 assert.equal(zoomDetail(.87,medium,0),0);
});
test("Görüş dışındaki araç ve yayalar görünmeden ilerler, trafik sayımı korunur",()=>{
 const c=run(fresh(21),cmd("road",14,0,{x:5,z:0}));
 const scene=new Scene(),life=streetLife(scene);
 life.reset(c.board,ground(c),[],1,0);
 const hidden=new Frustum(new Plane(new Vector3(1,0,0),-1000));
 const visibleCount=()=>scene.children.reduce((n,m)=>n+(m.isInstancedMesh?m.count:0),0);
 life.update(100,false,0);
 const visible=visibleCount(), before=life.positions(), flow=[...life.flow()];
 assert.ok(flow.length);
 life.update(100,false,0,hidden);
 assert.ok(visibleCount()<visible);
 assert.deepEqual([...life.flow()],flow);
 assert.deepEqual(life.positions(),before);
 life.update(180,false,0,hidden,true);
 assert.notDeepEqual(life.positions(),before);
 const after=life.positions();
 life.update(180,false,0,undefined,true);
 assert.deepEqual(life.positions(),after);
 assert.ok(visibleCount()>0);
});

import {uploadInstances} from "./fleet-model.ts";
import {InstancedMesh,BoxGeometry,MeshBasicMaterial,Color} from "three";
test("Araç tamponuna sadece kullanılan matris ve renkler yazılır",()=>{
 const mesh=new InstancedMesh(new BoxGeometry(),new MeshBasicMaterial(),80);
 mesh.setColorAt(0,new Color());
 for(const n of [56,4,30]){
   mesh.count=n;
   uploadInstances(mesh);
   assert.deepEqual(mesh.instanceMatrix.updateRanges,[{start:0,count:16*n}]);
   assert.deepEqual(mesh.instanceColor.updateRanges,[{start:0,count:3*n}]);
 }
});
