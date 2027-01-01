import { chromium } from "playwright";
import assert from "node:assert/strict";
import { fresh, execute, plan } from "./city.ts";
import { start } from "./world.ts";
let city = { ...fresh(21), cash: 12000, peak: 50 };
function add(type, x, z, props = {}) {
  const cmd = { type, at: { x, z }, turn: 0, ...props };
  const r = plan(city, cmd);
  assert.equal(r.error, "", JSON.stringify(cmd) + r.error);
  city = execute(city, cmd, "local");
}
add("road", 14, 0, { end: { x: 1, z: 0 } });
add("wheat", 4, 1);
add("mill", 7, 1);
add("bakery", 9, 1);
for (let i = 4; i < 10; i++) add("house", i, -1);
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
      camera: { ...start, x: 7, z: 1, scale: 1.1, angle: Math.PI },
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

    await p.waitForFunction(() =>
      document.querySelector("#stats")?.innerText.includes("24"),
    );
    await p.evaluate(
      () =>
        new Promise((resolve) =>
          requestAnimationFrame(() =>
            requestAnimationFrame(() => resolve(true)),
          ),
        ),
    );
    await at(width / 2, height / 2);
    await p.waitForFunction(() =>
      document.querySelector("output")?.innerText.includes("Un değirmeni"),
    );
    await p.screenshot({ path: "mills" + width + ".png" });
    await press("stats");
    await press("supplyBtn");
    assert.equal(await p.locator("#panel article").count(), 5);
    assert.match(
      await p.locator("#panel article").first().innerText(),
      /Yerel %100/,
    );
    await p.screenshot({ path: "trade" + width + ".png" });
    await p.locator("#panel button").first().click();
    await press("zoning");
    await press("catalog");
    await press("zoning");
    await press("industry");
    assert.equal(await p.locator(".lotCard").count(), 10);
    await p.screenshot({ path: "plants" + width + ".png" });
    await press("lot-pasture");
    await press("cancel");
    console.log(width, "PASS");
  }
  assert.deepEqual(errors, []);
} finally {
  await b.close();
}
