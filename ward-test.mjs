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
draw("road", 14, 0, { x: -8, z: 0 });
draw("road", 14, -1, { x: 1, z: -1 });
draw("road", 10, 0, { x: 10, z: 5 });
for (const x of [1, 4, 8, 12]) draw("house", x, 1);
draw("house", 5, -2);
draw("clinic", 6, 1);
city = execute(
  city,
  {
    type: "ward",
    mode: "create",
    id: 0,
    name: "Çınarlı",
    a: { x: 4, z: -3 },
    b: { x: 9, z: 3 },
  },
  "local",
);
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
  const scale = 0.88;
  await p.addInitScript(
    (save) => (localStorage.solo45 = JSON.stringify(save)),
    {
      city,
      title: "Yolçatı",
      camera: { ...start, x: 3, z: 0, angle: 0, scale },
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

    await press("layers");
    await press("map-wards");
    await press("wardNew");
    await p.fill("#wardName", "Gülbahçe");
    await press("wardStart");
    const unit =
      Math.max(width / 23, height / 16, Math.min(width, height) / 12) * scale;
    const x1 = width / 2 - 2 * unit,
      y1 = height / 2 - 2 * unit * 0.7474,
      x2 = width / 2,
      y2 = height / 2 + 2 * unit * 0.7474;
    if (width === 1380) {
      await p.mouse.move(x1, y1);
      await p.mouse.down();
      await p.mouse.move(x2, y2, { steps: 3 });
      await p.mouse.up();
    } else {
      await p.touchscreen.tap(x1, y1);
      await p.touchscreen.tap(x2, y2);
    }
    await p.screenshot({ path: "boundary" + width + ".png" });
    assert(await p.isEnabled("#wardOK"), await p.innerText("#wardBar"));
    await press("wardOK");
    await p.waitForSelector(
      "#wardEdit" + (width === 1380 ? 2 : width === 390 ? 3 : 4),
    );
    assert.equal(await p.locator("#wards article").count(), 2);
    await p.screenshot({ path: "wards" + width + ".png" });
    await press("wardClose");
    await p.screenshot({ path: "outline" + width + ".png" });
    await press("wardExit");
    await press("undo");
    assert.equal(
      await p.evaluate(() => JSON.parse(localStorage.solo45).city.wards.length),
      1,
    );
    console.log(width, "PASS");
  }
  assert.deepEqual(errors, []);
} finally {
  await b.close();
}
