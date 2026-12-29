import { chromium } from "playwright";
import assert from "node:assert/strict";
import { surface } from "./world.ts";
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const p = await browser.newPage({
    viewport: { width: 1000, height: 650 },
    reducedMotion: "reduce",
  });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e));
  p.setDefaultTimeout(90000);
  await p.goto("http://127.0.0.1:4173");
  await p.click("#newCity");
  await p.fill("#soloTitle", "Bahar");
  await p.click("#startCity");
  await p.waitForSelector("#online");
  const u = (650 / 12) * 0.65;
  async function drag(a, b, button = "left") {
    await p.mouse.move(...a);
    await p.mouse.down({ button });
    await p.mouse.move(...b);
    await p.mouse.up({ button });
  }
  await drag([650, 450], [650 - 4.5 * u, 450 - 7.7 * 0.7474 * u]);
  await p.click("#road");
  await p.click("#way-street");
  const at = (x) => [500, 325 + u * ((9 - x) * 0.7474 - 0.664 * surface(x, 4))];
  await drag(at(14), at(4));
  await p.click("#move");
  console.log(await p.locator("small").innerText());
  await drag([300, 300], [496, 300], "right");
  await p.mouse.wheel(0, -850);
  await p.waitForTimeout(1500);
  await p.screenshot({ path: "slope36.png" });
  assert.equal(await p.locator("small").innerText(), "🪙 340");
  await drag([500, 300], [555, 300], "right");
  await p.screenshot({ path: "slope36-side.png" });
  assert.deepEqual(errors, []);
  console.log("slope OK");
} finally {
  await browser.close();
}
