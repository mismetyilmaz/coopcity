import { chromium } from "playwright";
import assert from "node:assert/strict";
import { fresh } from "./city.ts";
import { start } from "./world.ts";
const browser = await chromium.launch({
  executablePath: process.env.CHROME || undefined,
});
const p = await browser.newPage({ viewport: { width: 1366, height: 800 } });
p.setDefaultTimeout(20000);
const errors = [];
p.on("console", (msg) => {
  if (msg.type() === "error") errors.push(msg.text().slice(0, 470));
});
p.on("pageerror", (err) => errors.push(err.message));
try {
  await p.addInitScript(
    (save) => (localStorage.solo45 = JSON.stringify(save)),
    {
      city: fresh(21),
      title: "Yol deneyi",
      camera: { ...start, x: 14, z: 1, scale: 1.35 },
    },
  );
  await p.goto(process.env.CITY_URL || "http://127.0.0.1:4187/");
  await p.click("#continue");
  await p.click("#road");
  assert.equal(await p.locator(".roadList button").count(), 3);
  assert.equal(
    await p.locator("#way-street").getAttribute("aria-pressed"),
    "true",
  );
  await p.mouse.click(683, 400);
  await p.waitForFunction(
    () => JSON.parse(localStorage.solo45).city.board["14,1"]?.kind === "road",
  );
  await p.click("#undo");
  await p.waitForFunction(
    () => !JSON.parse(localStorage.solo45).city.board["14,1"],
  );
  for (const [width, height] of [
    [1366, 800],
    [390, 844],
    [844, 390],
  ]) {
    await p.setViewportSize({ width, height });
    await p.click("#road");
    assert.ok(await p.isVisible("#way-street span"));
    for (const [tab, option] of [
      ["main", "way-median"],
      ["paths", "way-cycle"],
      ["shape", "path-circle"],
      ["bridge", "lift-lower"],
      ["tunnel", "lift-bore"],
      ["edit", "way-boulevard"],
    ]) {
      await p.click("#roads-" + tab);
      await p.click("#" + option);
      assert.equal(await p.getAttribute("#" + option, "aria-pressed"), "true");
    }
    await p.keyboard.press("Escape");
    assert.equal(await p.isVisible("#roadShelf"), false);
    await p.click("#zoning");
    await p.click("#catalog");
    await p.click("#density-2");
    assert.ok(await p.isVisible("#lot-flats"));
    await p.click("#zoning");
    await p.click("#industry");
    assert.ok(await p.isVisible("#lot-dairy"));
    await p.click("#quick-public");
    assert.ok(await p.isVisible("#lot-school"));
    await p.click("#zoning");
    await p.click("#quick-shops");
    assert.ok(await p.isVisible("#lot-market"));
    await p.click("#transit");
    await p.click("#busBack");
    assert.ok(await p.isVisible("#build-rail"));
    await p.click("#railBack");
    await p.click("#hideMenu");
    console.log("PASS", width, height);
  }
  assert.deepEqual(errors, []);
} finally {
  console.log(errors.slice(0, 2));
  await browser.close();
}
