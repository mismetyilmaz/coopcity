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
  p.setDefaultTimeout(60000);
  const scale = 0.88;
  await p.addInitScript(
    (save) => (localStorage.solo45 = JSON.stringify(save)),
    {
      city,
      title: "Yolçatı",
      camera: { ...start, x: 3, z: 0, angle: 0, scale },
    },
  );
  await p.goto("http://127.0.0.1:4175");
  const click = (id) => p.click("#" + id);
  await click("continue");
  for (const [width, height] of [
    [1380, 810],
    [390, 844],
    [844, 390],
  ]) {
    await p.setViewportSize({ width, height });
    const press = (id) => (width === 1380 ? click(id) : p.tap("#" + id));
    await press("zoning");
    await press("catalog");
    await p.fill("#findLot", "saglik");
    await press("star-clinic");
    await press("stars");
    await p.screenshot({ path: "quick" + width + ".png" });
    await press("lot-clinic");
    await press("zoning");
    await press("catalog");
    await press("recent");
    assert.equal(await p.locator("#lot-clinic").count(), 1);
    await press("star-clinic");
    await press("hideMenu");
    await press("cameraMenu");
    await press("save1");
    await press("closeViews");
    await press("plus");
    await press("cameraMenu");
    await press("view1");
    await press("cameraMenu");
    await press("save1");
    await press("photo");
    const file = p.waitForEvent("download");
    await press("snap");
    await (await file).saveAs("shot" + width + ".png");
    await press("leavePhoto");
    console.log(width, "ok");
  }
  assert.deepEqual(errors, []);
} finally {
  await b.close();
}
