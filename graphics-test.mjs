import { chromium } from "playwright";
import assert from "node:assert/strict";
import { start } from "./world.ts";
import { fresh, execute, plan } from "./city.ts";
let city = { ...fresh(21), cash: 20000, peak: 200 };
for (let x = -8; x <= 14; x += 2)
  for (let z = -4; z < 8; z += 2) city.cuts.push({ x, z });
function draw(type, x, z, end) {
  const cmd = { type, at: { x, z }, end, turn: 0 };
  assert.equal(plan(city, cmd).error, "");
  city = execute(city, cmd, "local");
}
draw("road", 14, 0, { x: -8, z: 0 });
draw("road", 14, -1, { x: 1, z: -1 });
draw("road", 10, 0, { x: 10, z: 5 });
for (const x of [1, 4, 8, 12]) draw("house", x, 1);
draw("house", 5, -2);
draw("clinic", 6, 1);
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
  const errors = [];
  p.on("pageerror", (e) => {
    console.log(e);
    errors.push(e);
  });
  p.setDefaultTimeout(60000);
  const scale = 0.88;
  await p.addInitScript(
    (save) => (localStorage.solo45 = JSON.stringify(save)),
    {
      city,
      title: "Yolçatı",
      camera: { ...start, x: 3, z: 0, angle: 0, scale },
    },
  );
  await p.goto("http://127.0.0.1:4180");
  const click = (id) => p.click("#" + id);
  await click("continue");
  for (const [width, height, k] of [
    [1200, 760, "low"],
    [390, 844, "high"],
    [844, 390, "medium"],
  ]) {
    await p.setViewportSize({ width, height });
    const press = (id) =>
      width === 1200 ? p.click("#" + id) : p.tap("#" + id);
    await press("cameraMenu");
    await press("quality-" + k);
    assert.equal(await p.evaluate(() => localStorage.quality), k);
    assert.equal(await p.getAttribute("#quality-" + k, "aria-pressed"), "true");
    assert.equal(
      await p.evaluate(() => document.querySelector("canvas").width),
      Math.floor(width * (k === "low" ? 0.85 : 1)),
    );
    if (k === "low") await press("monitor");
    await p.screenshot({ path: "quality" + width + ".png" });
    await press("minus");
    await press("plus");
    await press("closeViews");
    assert.ok(await p.isVisible("#meter"));
    await p.screenshot({ path: "scene" + width + ".png" });
    console.log(width, k, "OK");
  }
  assert.deepEqual(errors, []);
} finally {
  await b.close();
}
