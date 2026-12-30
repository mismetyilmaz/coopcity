import { chromium } from "playwright";
import assert from "node:assert/strict";
import { fresh, execute, plan } from "./city.ts";
import { start } from "./world.ts";
let city = { ...fresh(21), cash: 12000 };
function add(type, x, z, props = {}) {
  const cmd = { type, at: { x, z }, turn: 0, ...props };
  const r = plan(city, cmd);
  assert.equal(r.error, "", JSON.stringify(cmd) + r.error);
  city = execute(city, cmd, "local");
}
for (const [k, x, z] of [
  ["cherry", 2, -2],
  ["bench", 2, -3],
  ["flowers", 3, -3],
  ["fountain", 2, 0],
  ["gazebo", 2, 1],
  ["pine", 8, -2],
  ["oak", 9, -2],
  ["lamp", 1, 0],
  ["clock", 8, 0],
  ["palm", 8, 1],
  ["play", 9, 1],
  ["square", 2, -1],
  ["statue", 9, -1],
  ["umbrella", 7, 3],
  ["sunbed", 6, 3],
  ["bush", 2, 2],
])
  add("decor", x, z, { decor: k });
// Leave the full five-by-five brush clear.
const b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const p = await b.newPage({
    viewport: { width: 1200, height: 760 },
    hasTouch: true,
    reducedMotion: "reduce",
  });
  const errors = [];
  p.on("pageerror", (e) => {
    errors.push(e);
    console.log(e);
  });
  p.setDefaultTimeout(65000);
  await p.addInitScript(
    (save) => (localStorage.solo45 = JSON.stringify(save)),
    {
      city,
      title: "Çiçekli",
      camera: { ...start, x: 5, z: 0, scale: 1.3, angle: 0 },
    },
  );
  await p.goto("http://127.0.0.1:4181");
  await p.click("#continue");
  for (const [width, height] of [
    [1200, 760],
    [390, 844],
    [844, 390],
  ]) {
    await p.setViewportSize({ width, height });
    const mobile = width !== 1200;
    const press = (id) => (mobile ? p.tap("#" + id) : p.click("#" + id));
    const at = (x, y) =>
      mobile ? p.touchscreen.tap(x, y) : p.mouse.click(x, y);
    const read = () => p.evaluate(() => JSON.parse(localStorage.solo45).city);
    const cost = (await read()).cash;
    await press("decor");
    await press("green-nature");
    await p.screenshot({ path: "plant" + width + ".png" });
    await press("plant-cherry");
    await at(width / 2, height / 2);
    if (mobile) await press("ok");
    assert.equal((await read()).board["5,0"]?.decor, "cherry");
    await press("undo");
    await press("decor");
    await press("green-terrain");
    await press("plant-lake");
    await at(width / 2, height / 2);
    if (mobile) await press("ok");
    assert.equal((await read()).cuts.at(-1)?.sculpt, "lake");
    await press("move");
    await p.screenshot({ path: "lake" + width + ".png" });
    await press("undo");
    assert.equal((await read()).cash, cost);
    if (!mobile) {
      await press("decor");
      await press("green-nature");
      await press("plant-forest");
      await p.mouse.move(600, 380);
      await p.mouse.down();
      await p.mouse.move(682, 380, { steps: 4 });
      await p.mouse.up();
      for (const key of ["5,0", "6,0"])
        assert.equal((await read()).board[key]?.decor, "forest");
      await press("undo");
      assert.equal((await read()).cash, cost);
    }
    console.log(width, "PASS");
  }
  assert.deepEqual(errors, []);
} finally {
  await b.close();
}
