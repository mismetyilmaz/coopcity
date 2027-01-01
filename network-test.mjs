import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  for (const [width, height, touch] of [
    [390, 844, true],
    [844, 390, true],
    [1366, 768, false],
  ]) {
    const p = await browser.newPage({
      viewport: { width, height },
      hasTouch: touch,
      isMobile: touch,
    });
    const errors = [];
    p.on("pageerror", (e) => {
      errors.push(e);
      console.log(e);
    });
    await p.addInitScript(() => {
      const timer = window.setInterval;
      window.setInterval = (fn, ms, ...args) => {
        if (ms === 30000) {
          window.tickDay = fn;
          return 1;
        }
        return timer(fn, ms, ...args);
      };
    });
    await p.goto("http://127.0.0.1:4173");
    await p.waitForSelector("canvas");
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
    const click = async (id) => p.locator("#" + id).click();
    const place = async (x, z) =>
      touch ? p.touchscreen.tap(...pos(x, z)) : p.mouse.click(...pos(x, z));
    await p.screenshot({ path: "entry-" + width + ".png" });
    const put = async (k, x, z) => {
      await click(k);
      if (k === "road") await click("way-street");
      await place(x, z);
      if (touch) await click("ok");
    };
    const residents = async (n) =>
      assert.equal(await p.locator("#stats b").nth(1).innerText(), "👥 " + n);
    await put("road", 1, 0);
    await put("house", 1, -1);
    await residents(0);
    assert.equal(await p.locator(".offline").count(), 1);
    await put("road", 2, 0);
    await residents(4);
    await put("remove", 2, 0);
    await residents(0);
    await click("undo");
    await residents(4);
    await put("house", 1, 1);
    await click("catalog");
    await put("lot-family", 2, 1);
    await put("road", 0, 0);
    await click("catalog");
    await click("quick-public");
    await click("sub-culture");
    await put("lot-park", 0, -1);
    await click("move");
    await residents(16);
    await p.click("#cameraMenu");
    await click("plus");
    await click("plus");
    if (!touch) {
      await click("plus");
      await click("plus");
    }
    await p.click("#closeViews");
    await p.waitForTimeout(300);
    await p.screenshot({ path: "village-" + width + ".png" });
    console.log(width, "OK");
    assert.equal(errors.length, 0);
    await p.close();
  }
} finally {
  await browser.close();
}
