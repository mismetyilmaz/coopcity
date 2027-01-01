import { chromium } from "playwright";
import assert from "node:assert/strict";
import { createServer } from "vite";

const browser = await chromium.launch({
  executablePath: process.env.CHROME || undefined,
  args: ["--enable-unsafe-swiftshader"],
});
const server = await createServer({ server: { host: "127.0.0.1" } });
try {
  await server.listen();
  const errors = [];
  for (const mobile of [true, false]) {
    const p = await browser.newPage({
      viewport: mobile ? { width: 390, height: 844 } : { width: 1280, height: 720 },
      hasTouch: mobile, isMobile: mobile,
    });
    p.setDefaultTimeout(120000);
    p.on("pageerror", e => errors.push(e));
    p.on("dialog", async d => { errors.push(d.message()); await d.dismiss(); });
    await p.goto(server.resolvedUrls.local[0]);
    await p.dispatchEvent("#newCity", "click");
    await p.fill("#soloTitle", "Çınar");
    await p.dispatchEvent("#startCity", "click");
    const btn = p.locator("#fullscreen");
    await btn.waitFor({ state: "attached" });
    assert.equal(await btn.isVisible(), mobile);
    if (mobile) {
      await btn.tap();
      await p.waitForFunction(() => document.fullscreenElement === document.documentElement);
      await p.waitForSelector('#fullscreen[aria-label="Tam ekrandan çık"]');
      console.log("portrait enter OK");
      await p.setViewportSize({ width: 844, height: 390 });
      await btn.tap();
      await p.waitForFunction(() => !document.fullscreenElement);
      await p.waitForSelector('#fullscreen[aria-label="Tam ekran"]');
      console.log("landscape exit OK");
      await btn.tap();
      await p.waitForFunction(() => !!document.fullscreenElement);
      await p.evaluate(() => document.exitFullscreen());
      await p.waitForSelector('#fullscreen[aria-label="Tam ekran"]');
      console.log("browser exit OK");
    } else console.log("desktop hidden OK");
    await p.close();
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  await server.close();
}
