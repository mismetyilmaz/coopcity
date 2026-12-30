import { chromium } from "playwright";
import assert from "node:assert/strict";
import { start } from "./world.ts";
import { fresh, execute, plan } from "./city.ts";
const b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const p = await b.newPage({
    viewport: { width: 1380, height: 810 },
    hasTouch: true,
    reducedMotion: "reduce",
  });
  p.setDefaultTimeout(80000);
  const errors = [];
  p.on("pageerror", (e) => {
    console.log(e);
    errors.push(e);
  });
  const make = () => {
    let c = { ...fresh(21), peak: 500, cash: 50000 };
    for (let x = 0; x < 15; x += 2)
      for (let z = -6; z < 2; z += 2) c.cuts.push({ x, z });
    function add(type, x, z, end) {
      const action = { type, at: { x, z }, turn: 0, end };
      assert.equal(plan(c, action).error, "", type);
      c = execute(c, action, "local");
    }
    add("road", 14, 0, { x: 1, z: 0 });
    return { add, get: () => c };
  };
  async function show(city, x, z, angle, scale) {
    const save = {
      city,
      title: "Çınarlı",
      camera: { ...start, x, z, angle, scale },
    };
    await p.evaluate(
      (save) => sessionStorage.setItem("fixture", JSON.stringify(save)),
      save,
    );
    await p.reload();
    await p.click("#continue");
    await p.waitForSelector("#stats");
  }
  await p.addInitScript(() => {
    if (sessionStorage.fixture) localStorage.solo45 = sessionStorage.fixture;
  });
  await p.goto("http://127.0.0.1:4173");
  const a = make();
  a.add("university", 3, -1);
  a.add("hospital", 7, -1);
  a.add("mall", 11, -1);
  await show(a.get(), 7.5, -2, 0.19, 1.39);
  await p.screenshot({ path: "campus47.png" });
  console.log("campus");
  const d = make();
  for (const [i, k] of [
    "barber",
    "ice",
    "cafe",
    "police",
    "hotel",
    "bakery",
    "pizza",
    "flower",
  ].entries())
    d.add(k, [2, 3, 4, 5, 7, 9, 10, 11][i], -1);
  await show(d.get(), 6.45, -0.75, 0.11, 1.8);
  await p.screenshot({ path: "shops47.png" });
  console.log("shops");
  for (const [width, height] of [
    [390, 844],
    [844, 390],
  ]) {
    await p.setViewportSize({ width, height });
    await show(a.get(), 11.5, -2, 0, 1.21);
    await p.screenshot({ path: "plots" + width + ".png" });
    const unit =
      Math.max(width / 23, height / 16, Math.min(width, height) / 12) * 1.21;
    await p.touchscreen.tap(width / 2 + 0.5 * unit, height / 2);
    await p.waitForSelector("#rename", { state: "visible" });
    assert.match(await p.innerText("output"), /AVM/);
    await p.tap("#remove");
    await p.touchscreen.tap(width / 2 + 0.5 * unit, height / 2);
    await p.tap("#ok");
    assert.equal(
      await p.evaluate(
        () => JSON.parse(localStorage.solo45).city.board["11,-1"],
      ),
      undefined,
    );
    await p.tap("#undo");
    assert.equal(
      await p.evaluate(
        () => JSON.parse(localStorage.solo45).city.board["11,-1"].kind,
      ),
      "mall",
    );
    console.log(width, "PASS");
  }
  assert.deepEqual(errors, []);
} finally {
  await b.close();
}
