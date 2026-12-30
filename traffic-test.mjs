import { chromium } from "playwright";
import assert from "node:assert/strict";
import { start } from "./world.ts";
import { fresh, execute, plan } from "./city.ts";
let city = { ...fresh(21), cash: 20000, peak: 200 };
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
  await p.goto("http://127.0.0.1:4181");
  const click = (id) => p.click("#" + id);
  await click("continue");
  for (const [width, height] of [
    [1380, 810],
    [390, 844],
    [844, 390],
  ]) {
    await p.setViewportSize({ width, height });
    const press = (id) => (width === 1380 ? click(id) : p.tap("#" + id));

    const u =
      Math.max(width / 23, height / 16, Math.min(width, height) / 12) * scale;
    const point = (a, b) => ({
      x: width / 2 + a * u,
      y: height / 2 + b * u * 0.7474,
    });
    const check = () =>
      p.evaluate(() => JSON.parse(localStorage.solo45).city.board);
    await press("catalog");
    await p.fill("#findLot", "otopark");
    await press("lot-parking");
    const a = point(-1, -1);
    if (width === 1380) await p.mouse.click(a.x, a.y);
    else {
      await p.touchscreen.tap(a.x, a.y);
      await press("ok");
    }
    assert.equal(
      (await check())["8,-1"]?.kind,
      "parking",
      await p.innerText("output"),
    );
    await press("cancel");
    await p.screenshot({ path: "traffic" + width + ".png" });
    await press("undo");
    assert(!(await check())["8,-1"]);
    console.log(width, "PASS");
  }
  assert.deepEqual(errors, []);
} finally {
  await b.close();
}
