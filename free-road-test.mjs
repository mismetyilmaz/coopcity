import { chromium } from "playwright";
import { fresh } from "./city.ts";
import { start } from "./world.ts";
import assert from "node:assert/strict";
const browser = await chromium.launch({ executablePath: process.env.CHROME });
try {
  const p = await browser.newPage({ viewport: { width: 1440, height: 864 } });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text().slice(0, 320));
  });
  const city = { ...fresh(21), cash: 100000, peak: 250 };
  await p.addInitScript(
    (save) => {
      localStorage.solo45 ??= JSON.stringify(save);
    },
    {
      city,
      title: "Eğim",
      camera: { ...start, x: 7, z: 2, scale: 1.15, angle: 0 },
    },
  );
  await p.goto(process.env.CITY_URL || "http://127.0.0.1:4187/");
  await p.click("#continue");
  await p.click("#road");
  await p.click("#curveMode");
  await p.mouse.move(450, 380);
  await p.mouse.down();
  await p.mouse.move(910, 500, { steps: 7 });
  await p.mouse.wheel(0, -100);
  await p.waitForTimeout(450);
  assert.equal(await p.locator("#roadSketch circle").count(), 2);
  if (process.env.QA_PATH)
    await p.screenshot({
      path: process.env.QA_PATH + "next-preview.jpg",
      quality: 95,
    });
  await p.mouse.up();
  const traces = () =>
    p.evaluate(() =>
      Object.values(JSON.parse(localStorage.solo45).city.board)
        .filter((a) => a.trace)
        .map((a) => a.trace),
    );
  await p.waitForTimeout(480);
  const path = await traces();
  console.log(
    "New road",
    path.length,
    path[0],
    path.at(-1),
    await p.innerText("output"),
  );
  assert(path.length >= 4);
  assert(path.some((a) => !Number.isInteger(a.x) && !Number.isInteger(a.z)));
  await p.reload();
  await p.click("#continue");
  assert.deepEqual(await traces(), path);
  assert.deepEqual(errors, []);
  console.log("PASS");
} finally {
  await browser.close();
}
