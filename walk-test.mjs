import { chromium } from "playwright";
import assert from "node:assert/strict";
import { fresh, execute, plan } from "./city.ts";
import { start } from "./world.ts";
let city = { ...fresh(21), cash: 12000, peak: 50 };
function add(type, x, z, props = {}) {
  const cmd = { type, at: { x, z }, turn: 0, ...props };
  const r = plan(city, cmd);
  assert.equal(r.error, "", JSON.stringify(cmd) + r.error);
  city = execute(city, cmd, "local");
}
add("road", 14, 0, { end: { x: 3, z: 0 } });
add("road", 14, -1, { end: { x: 13, z: 0 } });
add("decor", 6, -1, { decor: "stop" });
add("house", 8, 1);
add("market", 9, 1);
add("park", 7, 1);
add("school", 5, 1);
const b = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const p = await b.newPage({
    viewport: { width: 1200, height: 760 },
    hasTouch: true,
    reducedMotion: "reduce",
  });
  const errors = [];
  p.on("pageerror", (e) => {
    errors.push(e);
    console.log(e);
  });
  p.setDefaultTimeout(65000);
  await p.addInitScript(
    (save) => (localStorage.solo45 = JSON.stringify(save)),
    {
      city,
      title: "Çiçekli",
      camera: { ...start, x: 8, z: 1, scale: 1.3, angle: 0 },
    },
  );
  await p.goto(process.env.CITY_URL || "http://127.0.0.1:4181");
  await p.click("#continue");
  for (const [width, height] of [
    [1200, 760],
    [390, 844],
    [844, 390],
  ]) {
    await p.setViewportSize({ width, height });
    const press = async (id) =>
      width === 1200 ? p.click("#" + id) : p.tap("#" + id);
    await press("cameraMenu");
    await press("walk");
    await p.waitForSelector("#walkExit");
    await p.waitForTimeout(700);
    const image = await p.screenshot({
      path: (process.env.QA_PATH || "/tmp/") + "walk" + width + ".png",
    });
    if (width === 1200) await p.keyboard.down("w");
    else {
      const box = await p.locator("#walkKeyW").boundingBox();
      const session = await p.context().newCDPSession(p);
      await session.send("Input.dispatchTouchEvent", {
        type: "touchStart",
        touchPoints: [{ x: box.x + 20, y: box.y + 20 }],
      });
      await p.waitForTimeout(700);
      await session.send("Input.dispatchTouchEvent", {
        type: "touchEnd",
        touchPoints: [],
      });
      await session.detach();
    }
    await p.waitForTimeout(800);
    await p.keyboard.up("w");
    assert(!image.equals(await p.screenshot()));
    await p.mouse.move(width / 2, height / 2);
    await p.mouse.down();
    await p.mouse.move(width / 2 - 135, height / 2 + 22);
    await p.mouse.up();
    await p.screenshot({
      path: (process.env.QA_PATH || "/tmp/") + "look" + width + ".png",
    });
    if (width === 1200) await p.keyboard.press("Escape");
    else await press("walkExit");
    await p.waitForSelector("#catalog");
    console.log(width, "PASS");
  }
  assert.deepEqual(errors, []);
} finally {
  await b.close();
}
