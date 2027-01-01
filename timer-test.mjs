import { chromium } from "playwright";
import assert from "node:assert/strict";
import { fresh, execute } from "./city.ts";
import { start } from "./world.ts";
import { initialize } from "./government.ts";
import { boulevard } from "./boulevard.ts";
const browser = await chromium.launch({
  executablePath: process.env.CHROME || undefined,
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const c = execute(
    fresh(21),
    { type: "house", at: { x: 14, z: 1 }, turn: 0 },
    "local",
  );
  c.gov = initialize(boulevard(fresh(21))).gov;
  c.gov.waste = 5;
  const p = await browser.newPage({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    reducedMotion: "reduce",
  });
  p.setDefaultTimeout(9000);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e));
  await p.addInitScript(
    (save) => (localStorage.solo45 = JSON.stringify(save)),
    {
      city: c,
      title: "Çınar",
      elapsed: 589000,
      camera: { ...start, x: 14, z: 1, angle: 0, scale: 1.5 },
    },
  );
  await p.goto(process.env.CITY_URL || "http://127.0.0.1:4181");
  await p.tap("#continue");
  await p.waitForSelector("#pins .wastePin");
  assert.equal(await p.locator("#wasteAlert").count(), 0);
  await p.tap('#simulation [data-rate="0"]');
  const stopped = await p.innerText("#simulation time");
  await p.waitForTimeout(1400);
  assert.equal(await p.innerText("#simulation time"), stopped);
  await p.tap('#simulation [data-rate="4"]');
  assert.equal(
    await p.getAttribute('#simulation [data-rate="4"]', "aria-pressed"),
    "true",
  );
  const restart = Date.now();
  await p.waitForFunction(
    () => document.querySelector("#stats").innerText.includes("Gün 2"),
    null,
    { timeout: 8500 },
  );
  assert.equal(
    await p.evaluate(() => JSON.parse(localStorage.solo45).city.day),
    2,
  );
  assert.ok(Date.now() - restart < 8500);
  assert.deepEqual(errors, []);
  console.log("PASS resumed clock, pause, fast-forward and city waste");
} finally {
  await browser.close();
}
