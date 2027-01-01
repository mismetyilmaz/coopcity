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

    await press("road");
    await press("roads-edit");
    await p.screenshot({ path: "choices" + width + ".png" });
    await press("way-boulevard");
    const u =
      Math.max(width / 23, height / 16, Math.min(width, height) / 12) * scale;
    const x = width / 2,
      y = height / 2;
    if (width === 1380) {
      await p.mouse.move(x, y);
      await p.mouse.down();
      await p.mouse.move(x + 3 * u, y, { steps: 4 });
      await p.screenshot({ path: "widen-preview.png" });
      await p.mouse.up();
    } else {
      const cd = await p.context().newCDPSession(p);
      for (const [type, dx] of [
        ["touchStart", 0],
        ["touchMove", 3],
        ["touchEnd", null],
      ])
        await cd.send("Input.dispatchTouchEvent", {
          type,
          touchPoints: dx === null ? [] : [{ x: x + dx * u, y }],
        });
      await cd.detach();
      await p.screenshot({ path: "preview" + width + ".png" });
      await press("ok");
    }
    const check = () =>
      p.evaluate(() =>
        [2, 3, 4, 5, 6, 7].map(
          (x) => JSON.parse(localStorage.solo45).city.board[x + ",0"].road,
        ),
      );
    console.log(width, await check());
    assert.deepEqual(await check(), [
      "street",
      "boulevard",
      "boulevard",
      "boulevard",
      "boulevard",
      "street",
    ]);
    await press("cancel");
    await p.screenshot({ path: "wide" + width + ".png" });
    await press("undo");
    assert((await check()).every((x) => x === "street"));
    console.log(width, "PASS");
  }
  assert.deepEqual(errors, []);
} finally {
  await b.close();
}
