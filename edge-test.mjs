import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const p = await browser.newPage({
    viewport: { width: 844, height: 390 },
    hasTouch: true,
    reducedMotion: "reduce",
  });
  p.setDefaultTimeout(80000);
  await p.goto("http://127.0.0.1:4173");
  await p.click("#newCity");
  await p.fill("#soloTitle", "Bahar");
  await p.click("#startCity");
  for (const [width, height] of [
    [844, 390],
    [390, 844],
    [1366, 768],
  ]) {
    await p.setViewportSize({ width, height });
    await p.waitForSelector("#expand-east");
    await p.screenshot({ path: "edge" + width + ".png" });
    const plus = await p.locator("#expand-east").boundingBox();
    for (const id of ["nav", "#pins .gate", "header", "section", "#stats"]) {
      const box = await p.locator(id).first().boundingBox();
      assert(
        plus.x + plus.width <= box.x ||
          plus.x >= box.x + box.width ||
          plus.y + plus.height <= box.y ||
          plus.y >= box.y + box.height,
        id,
      );
    }
    console.log(width, "OK");
  }
} finally {
  await browser.close();
}
