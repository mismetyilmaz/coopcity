import { chromium } from "playwright";
import assert from "node:assert/strict";
const b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const p = await b.newPage({
    viewport: { width: 1200, height: 760 },
    hasTouch: true,
    reducedMotion: "reduce",
  });
  p.setDefaultTimeout(80000);
  const errors = [];
  p.on("pageerror", (e) => {
    console.log(e);
    errors.push(e);
  });
  await p.goto("http://127.0.0.1:4173/");
  await p.waitForSelector("#newCity");
  assert(await p.isDisabled("#continue"));
  await p.screenshot({ path: "menu1200.png" });
  const click = (id) => p.click("#" + id);
  await click("newCity");
  await p.fill("#soloTitle", "Ihlamur");
  await click("startCity");
  assert.equal(await p.innerText("header small"), "🪙 25.000");
  assert.equal(await p.innerText("header strong"), "Ihlamur");
  await click("road");
  assert.equal(await p.locator("#curve,#square").count(), 0);
  await click("way-street");
  await p.mouse.click(
    600 + ((0.5 * 760) / 12) * 0.65,
    380 + ((3.7 * 760) / 12) * 0.65 * 0.747,
  );
  const saved = () => p.evaluate(() => JSON.parse(localStorage.solo45));
  assert((await saved()).city.board["13,0"]);
  console.log("built");
  await p.reload();
  await click("continue");
  assert.equal(await p.innerText("header strong"), "Ihlamur");
  assert.equal(await p.innerText("header small"), "🪙 1.990");
  await click("undo");
  assert(!(await saved()).city.board["13,0"]);
  await click("online");
  await click("multiplayer");
  await click("joinCity");
  assert.equal(await p.locator("#create").count(), 0);
  await click("back");
  await click("back");
  for (const [width, height] of [
    [390, 844],
    [844, 390],
  ]) {
    await p.setViewportSize({ width, height });
    await p.reload();
    await p.waitForSelector("#multiplayer");
    await p.screenshot({ path: "menu" + width + ".png" });
    await p.tap("#multiplayer");
    await p.tap("#joinCity");
    assert(await p.isVisible("#joinCode"));
  }
  assert.deepEqual(errors, []);
  console.log("PASS menus, save, undo, mobile");
} finally {
  await b.close();
}
