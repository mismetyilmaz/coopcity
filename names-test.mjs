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
    const put = async (k, x, z) => {
      await click(k);
      if (k === "road") await click("way-street");
      await place(x, z);
      if (touch) await click("ok");
    };

    const name = async (x, z, text) => {
      await place(x, z);
      await click("rename");
      await p.fill("#placeName", text);
      if (text === "Gül Evi")
        await p.screenshot({ path: "editor-" + width + ".png" });
      await click("saveName");
      await p.waitForFunction(
        (v) => document.querySelector("output").textContent.includes(v),
        text,
      );
    };
    await put("road", 1, 0);
    await put("road", 2, 0);
    await put("house", 1, -1);
    await put("bridge", -3, 0);
    await click("move");
    await name(1, -1, "Gül Evi");
    await name(1, 0, "Çınar Sokağı");
    await name(-3, 0, "İnci Köprüsü");
    await place(-2, 0);
    await p.waitForFunction(() =>
      document.querySelector("output").textContent.includes("İnci Köprüsü"),
    );
    await p.screenshot({ path: "named-" + width + ".png" });
    await click("rename");
    await click("erase");
    await p.waitForFunction(
      () =>
        !document.querySelector("output").textContent.includes("İnci Köprüsü"),
    );
    await click("undo");
    await p.waitForFunction(() =>
      document.querySelector("output").textContent.includes("İnci Köprüsü"),
    );
    console.log(width, "OK");
    assert.equal(errors.length, 0);
    await p.close();
  }
} finally {
  await browser.close();
}
