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
  p.setDefaultTimeout(80000);
  const scale = 0.88;
  await p.addInitScript(
    (save) => (localStorage.solo45 = JSON.stringify(save)),
    {
      city,
      title: "Yolçatı",
      camera: { ...start, x: 3, z: 0, angle: 0, scale },
    },
  );
  await p.goto("http://127.0.0.1:4173");
  const click = (id) => p.click("#" + id);
  for (const id of [
    "continue",
    "catalog",
    "quick-public",
    "sub-culture",
    "lot-park",
  ])
    await click(id);
  const u = (810 / 12) * scale;
  const x = 690 + 3 * u,
    y = 405 + 0.747 * u;
  await p.mouse.move(x, y);
  await p.waitForFunction(() =>
    document.querySelector("output").innerText.includes("12 yol karesi"),
  );
  await p.screenshot({ path: "walk1380.png" });
  await p.mouse.click(x, y);
  await click("move");
  await p.mouse.click(x, y);
  await p.waitForFunction(() =>
    document.querySelector("output").innerText.includes("12 yol karesi"),
  );
  console.log("desktop preview and selection");
  for (const [width, height] of [
    [390, 844],
    [844, 390],
  ]) {
    await p.setViewportSize({ width, height });
    const unit =
      Math.max(width / 23, height / 16, Math.min(width, height) / 12) * scale;
    await p.tap("#catalog");
    await p.tap("#quick-shops");
    await p.tap("#lot-market");
    await p.touchscreen.tap(width / 2 + 2 * unit, height / 2 + 0.747 * unit);
    await p.waitForFunction(() =>
      document.querySelector("output").innerText.includes("13 yol karesi"),
    );
    await p.screenshot({ path: "walk" + width + ".png" });
    await p.tap('#move[data-cancel="true"]');
    console.log(width, "market preview");
  }
  assert.deepEqual(errors, []);
} finally {
  await b.close();
}
