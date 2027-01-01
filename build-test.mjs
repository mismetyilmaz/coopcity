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
    async function check(cash) {
      const actual = await p.locator("small").innerText();
      console.log(width, actual, await p.locator("output").innerText());
      assert.equal(actual.replace(/\D/g, ""), String(cash));
    }
    await click("road");
    await click("way-street");
    const a = pos(-1, 0),
      b = pos(2, 0);
    if (touch) {
      const session = await p.context().newCDPSession(p);
      for (const [type, pt] of [
        ["touchStart", a],
        ["touchMove", b],
        ["touchEnd", null],
      ])
        await session.send("Input.dispatchTouchEvent", {
          type,
          touchPoints: pt ? [{ x: pt[0], y: pt[1] }] : [],
        });
      await check(3000);
      await click("ok");
    } else {
      await p.mouse.move(...a);
      await p.mouse.down();
      await p.mouse.move(...b);
      await p.mouse.up();
    }
    await check(2960);
    await click("house");
    if (!touch) await p.keyboard.press("r");
    await place(0, 1);
    if (touch) {
      await click("turn");
      await click("ok");
    }
    await check(2860);
    await place(1, -1);
    if (touch) await click("ok");
    await check(2760);
    await click("bridge");
    await place(-3, 0);
    if (touch) await click("ok");
    await check(2640);
    await click("remove");
    await place(0, 1);
    if (touch) await click("ok");
    await check(2690);
    await click("undo");
    await check(2640);
    await click("catalog");
    await click("density-2");
    assert(await p.locator("#lot-flats").isDisabled());
    await click("density-0");
    assert(await p.locator("#lot-family").isEnabled());
    await click("quick-public");
    await click("sub-culture");
    await click("lot-park");
    await place(0, -1);
    if (touch) await click("ok");
    await check(2390);
    await click("move");
    await p.evaluate(() => {
      window.tickDay();
      window.tickDay();
    });
    await check(2446);
    await click("stats");
    await click("rate-high");
    assert.equal(
      await p.locator("#rate-high").getAttribute("aria-pressed"),
      "true",
    );
    await click("rate-normal");
    await p.locator(".heading button").click();
    await click("catalog");
    await click("density-0");
    await click("lot-family");
    await place(1, 1);
    if (touch) await click("ok");
    await check(2196);
    await click("move");
    await p.evaluate(() => {
      window.tickDay();
      window.tickDay();
    });
    await p.click("#cameraMenu");
    await click("plus");
    await p.click("#closeViews");
    await p.waitForTimeout(350);
    await p.screenshot({ path: "economy-" + width + ".png" });
    assert.equal(errors.length, 0);
    await p.close();
  }
} finally {
  await browser.close();
}
