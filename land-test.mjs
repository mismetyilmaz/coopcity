import { chromium } from "playwright";
import assert from "node:assert/strict";
const b = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  for (const [width, height] of [
    [390, 844],
    [844, 390],
    [1366, 768],
  ]) {
    const touch = width < 1000;
    const p = await b.newPage({
      viewport: { width, height },
      hasTouch: touch,
      isMobile: touch,
    });
    let errors = [];
    p.on("pageerror", (e) => {
      errors.push(e);
      console.log(e);
    });
    await p.goto(process.env.URL || "http://127.0.0.1:4173");
    const click = (id) => (touch ? p.tap("#" + id) : p.click("#" + id));
    const check = async (n) =>
      assert.equal(
        (await p.locator("small").innerText()).replace(/\D/g, ""),
        String(n),
      );
    await p.waitForSelector("#land");
    await p.screenshot({ path: "map-" + width + ".png" });
    await click("land");
    await p.waitForSelector("#expand");
    await p.screenshot({ path: "area-" + width + ".png" });
    await click("expand");
    await check(2500);
    await click("land");
    assert.match(await p.locator("#expand").innerText(), /41 × 41/);
    await click("expand");
    await check(1500);
    await click("land");
    assert.equal(await p.locator("#expand").count(), 0);
    await click("backCity");
    await click("undo");
    await check(2500);
    assert.equal(errors.length, 0);
    console.log(width, "OK");
    await p.close();
  }
} finally {
  await b.close();
}
