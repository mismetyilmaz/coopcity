import { chromium } from "playwright";
import assert from "node:assert/strict";
import { start } from "./world.ts";
import { fresh, execute, plan } from "./city.ts";
import { begin } from "./story.ts";
let city = begin(
  { ...fresh(21), cash: 5000, jobs: true, production: true },
  true,
);
for (let x = -8; x <= 14; x += 2)
  for (let z = -4; z < 8; z += 2) city.cuts.push({ x, z });
function draw(type, x, z, end) {
  const cmd = { type, at: { x, z }, end, turn: 0 };
  assert.equal(plan(city, cmd).error, "");
  city = execute(city, cmd, "local");
}
draw("road", 14, 0, { x: 4, z: 0 });
draw("road", 10, -4, { x: 10, z: 4 });
draw("house", 11, -1);
draw("house", 11, 2);
draw("market", 8, -1);
draw("park", 7, -1);
const b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const p = await b.newPage({
    viewport: { width: 1380, height: 810 },
    hasTouch: true,
    reducedMotion: "reduce",
  });
  const errors = [];
  p.on("pageerror", (e) => {
    console.log(e);
    errors.push(e);
  });
  p.setDefaultTimeout(65000);
  const scale = 1.08;
  await p.addInitScript(
    (save) => (localStorage.solo45 = JSON.stringify(save)),
    {
      city,
      title: "Yolçatı",
      camera: { ...start, x: 9, z: 0, angle: 0, scale },
    },
  );
  await p.addInitScript(() => {
    const interval = window.setInterval;
    window.setInterval = (fn, ms, ...args) => {
      if (ms === 30000) {
        window.storyTick = fn;
        return 0;
      }
      return interval(fn, ms, ...args);
    };
  });
  await p.goto("http://127.0.0.1:4181");
  const click = (id) => p.click("#" + id);
  await click("continue");
  await p.evaluate(() => window.storyTick());
  assert.match(await p.innerText("#prizeToast"), /Köy/);
  await p.evaluate(() => {
    window.storyTick();
    window.storyTick();
  });
  for (const [width, height] of [
    [1380, 810],
    [390, 844],
    [844, 390],
  ]) {
    await p.setViewportSize({ width, height });
    const press = (id) => (width === 1380 ? click(id) : p.tap("#" + id));

    await press("crest");
    assert.equal(await p.locator(".storyRow").count(), 9);
    await p.screenshot({ path: "ranks" + width + ".png" });
    await press("journal-1");
    assert.equal(await p.locator(".mission").count(), 6);
    assert.match(await p.innerText("#panel"), /Ödendi/);
    await p.screenshot({ path: "quests" + width + ".png" });
    await press("journal-2");
    assert.match(await p.innerText(".gazette"), /Köy/);
    assert.match(await p.innerText(".dailyLog"), /Market/);
    assert.match(await p.innerText("#byline"), /Yolçatı/);
    await p.screenshot({ path: "post" + width + ".png" });
    await press("older");
    assert.match(await p.innerText(".dateline"), /Gün 1 /);
    await press("newer");
    assert.match(await p.innerText(".dateline"), /Gün 4 /);
    await press("backBudget");
    await press("storyOpen");
    await press("hideMenu");
    console.log(width, "PASS");
  }
  assert.deepEqual(errors, []);
} finally {
  await b.close();
}
