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
    console.log(width);
    await p.goto("http://127.0.0.1:4173");
    await p.waitForSelector("canvas");
    const snapshot = () => p.screenshot();
    await p.screenshot({ path: width + ".png" });
    const x = width / 2,
      y = height / 2;
    const pick = () => (touch ? p.touchscreen.tap(x, y) : p.mouse.click(x, y));
    await pick();
    await p.getByText("Çayır · 21 · 21").waitFor({ timeout: 20000 });
    await p.locator("#grid").click();
    await p.waitForSelector("[aria-pressed=true]");
    const before = await snapshot();
    if (touch) {
      const session = await p.context().newCDPSession(p);
      const drag = async (a, b) => {
        for (const [type, touchPoints] of [
          ["touchStart", a],
          ["touchMove", b],
          ["touchEnd", []],
        ])
          await session.send("Input.dispatchTouchEvent", { type, touchPoints });
      };
      await drag([{ x, y }], [{ x: x + 90, y }]);
      await pick();
      await p.waitForFunction(
        () => !document.querySelector("output").value.endsWith("21 · 21"),
      );
      const mid = await snapshot();
      await drag(
        [
          { x: x - 50, y },
          { x: x + 50, y },
        ],
        [
          { x: x - 80, y: y - 50 },
          { x: x + 80, y: y + 50 },
        ],
      );
      assert(!mid.equals(await snapshot()));
    } else {
      await p.keyboard.down("w");
      await p.evaluate(
        () =>
          new Promise((resolve) => {
            let n = 0;
            function tick() {
              if (++n >= 6) resolve();
              else requestAnimationFrame(tick);
            }
            requestAnimationFrame(tick);
          }),
      );
      await p.keyboard.up("w");
      await pick();
      await p.waitForFunction(
        () => !document.querySelector("output").value.endsWith("21 · 21"),
      );
      await p.mouse.down({ button: "right" });
      await p.mouse.move(x + 100, y);
      await p.mouse.up({ button: "right" });
      const mid = await snapshot();
      await p.mouse.wheel(0, -380);
      await p.waitForTimeout(1000);
      assert(!mid.equals(await snapshot()));
      await p.keyboard.press("Escape");
    }
    assert(!before.equals(await snapshot()));
    await p.locator("#home").click();
    await pick();
    await p.getByText("Çayır · 21 · 21").waitFor({ timeout: 20000 });
    assert.equal(errors.length, 0);
    console.log(width, height, "OK");
    await p.close();
  }
} finally {
  await browser.close();
}
