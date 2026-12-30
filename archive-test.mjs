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
  await p.goto("http://127.0.0.1:4177/");
  await p.click("#newCity");
  await p.fill("#soloTitle", "Ihlamur");
  await p.click("#startCity");
  for (const [width, height] of [
    [1200, 760],
    [390, 844],
    [844, 390],
  ]) {
    await p.setViewportSize({ width, height });
    const click = (id) =>
      width === 1200 ? p.click("#" + id) : p.tap("#" + id);
    await click("online");
    await click("archive");
    await click("backupNow");
    await p.screenshot({ path: "archive" + width + ".png" });
    const wait = p.waitForEvent("download");
    await click("downloadCity");
    const path = await (await wait).path();
    const current = () =>
      p.evaluate(() => JSON.parse(localStorage.solo45).title);
    const before = await current();
    await p.setInputFiles("#backupFile", {
      name: "bad.json",
      mimeType: "application/json",
      buffer: Buffer.from("{}"),
    });
    await p.waitForSelector("#feedback:not([hidden])");
    assert.equal(await current(), before);
    await click("back");
    await click("newCity");
    await p.fill("#soloTitle", "Yeni" + width);
    await click("startCity");
    await click("online");
    await click("archive");
    await p.setInputFiles("#backupFile", path);
    await click("loadBackup");
    assert.equal(await current(), before);
    await click("online");
    await click("archive");
    await click("snapshot0");
    await click("loadBackup");
    assert.equal(await current(), "Yeni" + width);
    console.log(width, "OK");
  }
  assert.deepEqual(errors, []);
} finally {
  await b.close();
}
