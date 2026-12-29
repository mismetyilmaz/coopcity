import { surface } from "./world.ts";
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
    await p.click("#newCity");
    await p.fill("#soloTitle", "Bahar");
    await p.click("#startCity");
    await p.waitForSelector("#online");
    const click = (id) => (touch ? p.tap("#" + id) : p.click("#" + id));
    const unit = Math.max(
      width / 23,
      height / 16,
      Math.min(width, height) / 12,
    );
    const pos = (x, z) => ({
      x: width / 2 + unit * 0.65 * (z + 0.5),
      y:
        height / 2 + unit * 0.65 * (0.747 * (16.7 - x) - 0.664 * surface(x, z)),
    });
    const dev = await p.context().newCDPSession(p);
    async function drag(points) {
      const [a, ...rest] = points.map(([x, z]) => pos(x, z));
      if (touch) {
        for (const [type, q] of [
          ["touchStart", a],
          ...rest.map((q) => ["touchMove", q]),
          ["touchEnd", null],
        ])
          await dev.send("Input.dispatchTouchEvent", {
            type,
            touchPoints: q ? [q] : [],
          });
        await click("ok");
      } else {
        await p.mouse.move(a.x, a.y);
        await p.mouse.down();
        for (const q of rest) await p.mouse.move(q.x, q.y);
        await p.mouse.up();
      }
    }
    const snap = async (tag) => p.screenshot({ path: tag + width + ".png" });
    await snap("gate");
    console.log(width, "gate");
    await click("road");

    await click("way-lane");
    await drag([
      [14, -1],
      [13, -1],
      [13, 3],
    ]);
    await snap("turn");
    assert.equal(await p.locator("small").innerText(), "🪙 1.970");
    await click("road");

    await click("way-street");
    await drag([
      [14, -5],
      [14, -3],
      [12, -3],
    ]);
    await click("move");
    await snap("roads36");
    assert.equal(await p.locator("small").innerText(), "🪙 1.920");
    assert.deepEqual(errors, []);
    console.log(width, "OK");
    await p.close();
  }
} finally {
  await browser.close();
}
