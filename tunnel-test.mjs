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
for (let i = 0; i < 4; i++)
  city.cuts.push({ x: 6, z: 0, sculpt: "raise", target: 0 });
draw("road", 14, 0, { x: 10, z: 0 });
draw("road", 6, -4, { x: 6, z: 5 });
draw("house", 11, 1);
draw("house", 7, 3);
draw("road", 2, 0, { x: 0, z: 0 });
draw("house", 1, 1);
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
  p.setDefaultTimeout(65000);
  const scale = 0.76;
  await p.addInitScript(
    (save) => (localStorage.solo45 = JSON.stringify(save)),
    {
      city,
      title: "Yolçatı",
      camera: { ...start, x: 6, z: 0, angle: 0, scale },
    },
  );
  await p.goto("http://127.0.0.1:4181");
  const click = (id) => p.click("#" + id);
  await click("continue");
  for (const [width, height] of [
    [1380, 810],
    [390, 844],
    [844, 390],
  ]) {
    await p.setViewportSize({ width, height });
    const press = (id) => (width === 1380 ? click(id) : p.tap("#" + id));

    await press("road");
    await press("roads-tunnel");
    await p.screenshot({ path: "borechoices" + width + ".png" });
    await press("lift-bore");
    const u =
      Math.max(width / 23, height / 16, Math.min(width, height) / 12) * scale;
    const x = width / 2,
      y = height / 2;
    if (width === 1380) {
      await p.mouse.move(x - 4 * u, y);
      await p.mouse.down();
      await p.mouse.move(x + 4 * u, y, { steps: 4 });
      await p.screenshot({ path: "bore-preview.png" });
      await p.mouse.up();
    } else {
      const cd = await p.context().newCDPSession(p);
      for (const [type, dx] of [
        ["touchStart", -4],
        ["touchMove", 4],
        ["touchEnd", null],
      ])
        await cd.send("Input.dispatchTouchEvent", {
          type,
          touchPoints: dx === null ? [] : [{ x: x + dx * u, y }],
        });
      await cd.detach();
      await p.screenshot({ path: "borepre" + width + ".png" });
      await press("ok");
    }
    const check = () =>
      p.evaluate(
        () => JSON.parse(localStorage.solo45).city.board["2,0"]?.tunnel,
      );
    assert.equal(await check(), true, await p.locator("output").innerText());
    await press("cancel");
    await p.screenshot({ path: "portal" + width + ".png" });
    await press("layers");
    await press("map-tunnel");
    await p.waitForSelector("#tunnelOverlay:visible");
    await p.screenshot({ path: "underground" + width + ".png" });
    await press("legend");
    await p.waitForSelector("#tunnelOverlay", { state: "hidden" });
    await press("road");
    await press("roads-tunnel");
    await press("lift-unbore");
    if (width === 1380) await p.mouse.click(x - 4 * u, y);
    else {
      await p.touchscreen.tap(x - 4 * u, y);
      await press("ok");
    }
    assert.equal(await check(), undefined);
    await press("cancel");
    await press("undo");
    assert.equal(await check(), true);
    await press("undo");
    assert.equal(await check(), undefined);
    console.log(width, "PASS");
  }
  assert.deepEqual(errors, []);
} finally {
  await b.close();
}
