import { chromium } from "playwright";
import assert from "node:assert/strict";
import { fresh, execute } from "./city.ts";
import { start } from "./world.ts";
import { initialize } from "./government.ts";
import { boulevard } from "./boulevard.ts";
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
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
  await p.goto("http://127.0.0.1:4181");
  await p.tap("#continue");
  await p.waitForSelector(".waste");
  await p.screenshot({ path: "/tmp/trash672.png" });
  await p.waitForFunction(
    () => document.querySelector("#stats").innerText.includes("Gün 2"),
    null,
    { timeout: 40000 },
  );
  assert.equal(
    await p.evaluate(() => JSON.parse(localStorage.solo45).city.day),
    2,
  );
  assert.deepEqual(errors, []);
  console.log("PASS resumed clock and waste pin");
} finally {
  await browser.close();
}
