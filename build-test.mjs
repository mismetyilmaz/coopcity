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
    await click("move");
    await p.screenshot({ path: "city-" + width + ".png" });
    assert.equal(errors.length, 0);
    await p.close();
  }
} finally {
  await browser.close();
}
