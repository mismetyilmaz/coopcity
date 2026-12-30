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
  p.setDefaultTimeout(45000);
  const scale = 0.88;
  await p.addInitScript(
    (save) => (localStorage.solo45 = JSON.stringify(save)),
    {
      city,
      title: "Yolçatı",
      camera: { ...start, x: 3, z: 0, angle: 0, scale },
    },
  );
  await p.goto("http://127.0.0.1:4176");
  const click = (id) => p.click("#" + id);
  await click("continue");
  for (const [width, height] of [
    [1380, 810],
    [390, 844],
    [844, 390],
  ]) {
    await p.setViewportSize({ width, height });
    const mobile = width !== 1380;
    const press = (id) => (mobile ? p.tap("#" + id) : click(id));
    const unit =
      Math.max(width / 23, height / 16, Math.min(width, height) / 12) * scale;
    const at = (x) => [width / 2 + (x - 3) * unit, height / 2 + 0.747 * unit];
    const hit = (x) =>
      mobile ? p.touchscreen.tap(...at(x)) : p.mouse.click(...at(x));
    const read = () =>
      p.evaluate(() => JSON.parse(localStorage.solo45).city.board);
    await hit(4);
    await p.screenshot({ path: "tools" + width + ".png" });
    await press("moveLot");
    await hit(3);
    if (mobile) await press("ok");
    assert.equal((await read())["3,1"]?.kind, "house");
    await hit(3);
    await press("copyLot");
    await hit(2);
    if (mobile) await press("ok");
    assert.equal((await read())["2,1"]?.kind, "house");
    await press("remove");
    await press("multi");
    await hit(2);
    await hit(3);
    await p.waitForFunction(() =>
      document.querySelector("output").innerText.includes("+100"),
    );
    await p.screenshot({ path: "batch" + width + ".png" });
    await press("ok");
    assert.ok(!(await read())["3,1"]);
    for (let i = 0; i < 3; i++) await press("undo");
    const b = await read();
    assert.ok(b["4,1"] && !b["3,1"] && !b["2,1"]);
    console.log(width, "ok");
  }
  assert.deepEqual(errors, []);
} finally {
  await b.close();
}
