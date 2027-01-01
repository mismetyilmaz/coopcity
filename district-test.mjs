import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const p = await browser.newPage({
    viewport: { width: 1200, height: 760 },
    hasTouch: true,
    reducedMotion: "reduce",
  });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e));
  await p.addInitScript(() => {
    window.notes = 0;
    const start = OscillatorNode.prototype.start;
    OscillatorNode.prototype.start = function (...args) {
      window.notes++;
      return start.apply(this, args);
    };
  });
  p.setDefaultTimeout(80000);
  await p.goto("http://127.0.0.1:4173");
  await p.click("#newCity");
  await p.fill("#soloTitle", "Bahar");
  await p.click("#startCity");
  const click = (id) => p.click("#" + id);
  const put = (z) =>
    p.mouse.click(
      600 + (760 / 12) * 0.65 * (z + 0.5),
      380 + (760 / 12) * 0.65 * 0.747 * 2.7,
    );
  await click("catalog");
  await click("lot-house");
  await put(1);
  await click("move");
  await put(1);
  await p.waitForSelector("output.needs");
  await p.waitForSelector("#propertyCard .factRow");
  assert.match(await p.innerText("output"), /Market/);
  await click("catalog");
  await click("quick-public");
  assert.match(await p.innerText("#lot-high"), /64/);
  assert.match(await p.innerText("#lot-university"), /150/);
  await click("quick-shops");
  await click("lot-market");
  await p.mouse.click(
    600 + (760 / 12) * 0.65 * 0.5,
    380 + (760 / 12) * 0.65 * 0.747 * 3.7,
  );
  await click("move");
  await put(1);
  await p.waitForSelector("output.needs");
  await p.waitForSelector("#propertyCard .factRow");
  console.log(await p.innerText("output"));
  assert.match(await p.innerText("output"), /✓ Market/);
  assert.match(await p.innerText("output"), /%40/);
  await p.screenshot({ path: "district1200.png" });
  await click("catalog");
  await click("quick-shops");
  assert(await p.isDisabled("#lot-market"));
  assert.match(await p.innerText("#lot-market"), /20/);
  await click("hideMenu");
  assert(await p.evaluate(() => window.notes > 6));
  await p.click("#cameraMenu");
  await click("audio");
  assert.equal(await p.evaluate(() => localStorage.quiet), "1");
  await p.click("#closeViews");
  for (const [width, height] of [
    [390, 844],
    [844, 390],
  ]) {
    await p.setViewportSize({ width, height });
    const u =
      Math.max(width / 23, height / 16, Math.min(width, height) / 12) * 0.65;
    await p.touchscreen.tap(width / 2 + 1.5 * u, height / 2 + u * 0.747 * 2.7);
    await p.waitForSelector("output.needs");
    await p.waitForSelector("#propertyCard .factRow");
    await p.screenshot({ path: "district" + width + ".png" });
  }
  await p.reload();
  await p.click("#continue");
  await p.click("#cameraMenu");
  await p.waitForSelector("#audio");
  assert.equal(await p.getAttribute("#audio", "aria-label"), "Müziği ve efektleri aç");
  await p.click("#closeViews");
  assert.deepEqual(errors, []);
  console.log("PASS needs, milestones, audio, portrait and landscape");
} finally {
  await browser.close();
}
