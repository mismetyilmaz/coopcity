import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  for (const [width, height] of [
    [1366, 768],
    [390, 844],
    [844, 390],
  ]) {
    const touch = width < 1000;
    const p = await browser.newPage({
      viewport: { width, height },
      hasTouch: touch,
      isMobile: touch,
      reducedMotion: "reduce",
    });
    p.setDefaultTimeout(45000);
    const errors = [];
    p.on("pageerror", (e) => {
      errors.push(e);
      console.log(e);
    });
    await p.goto("http://127.0.0.1:4173");
    await p.waitForSelector("#land");
    const click = (id) => (touch ? p.tap("#" + id) : p.click("#" + id));
    const unit = Math.max(
      width / 23,
      height / 16,
      Math.min(width, height) / 12,
    );
    function pos(x, z) {
      return [
        width / 2 + unit * (0.842 * x - 0.54 * z),
        height / 2 + 0.747 * unit * (0.54 * x + 0.842 * z),
      ];
    }
    const put = async (x, z) => {
      if (touch) {
        await p.touchscreen.tap(...pos(x, z));
        await click("ok");
      } else await p.mouse.click(...pos(x, z));
    };
    await p.screenshot({ path: "valley-" + width + ".png" });
    console.log(width, "started");
    await click("road");
    await p.screenshot({ path: "roads-" + width + ".png" });
    await click("roads-main");
    await click("way-boulevard");
    await put(2, 0);
    assert.equal(await p.locator("small").innerText(), "🪙 2.976");
    await click("catalog");
    assert.equal(await p.locator(".lots button").count(), 15);
    await click("lot-cabin");
    await put(2, 1);
    await click("catalog");
    await click("quick-public");
    await click("sub-education");
    await p.screenshot({ path: "learn-" + width + ".png" });
    assert.equal(await p.locator(".lots button").count(), 6);
    await click("sub-health");
    assert(await p.locator("#lot-hospital").isDisabled());
    await click("quick-shops");
    await click("sub-food");
    await click("lot-cafe");
    await put(2, -1);
    await click("move");
    await p.click("#cameraMenu");
    await click("plus");
    await click("plus");
    await p.click("#closeViews");
    await p.screenshot({ path: "town-" + width + ".png" });
    assert.equal(errors.length, 0);
    assert.match(await p.locator("#stats").innerText(), /👥 4/);
    console.log(width, "passed");
    await p.close();
  }
} finally {
  await browser.close();
}
