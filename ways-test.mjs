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
draw("road", 14, 0, { x: 10, z: 0 });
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
  const scale = 0.73;
  await p.addInitScript(
    (save) => (localStorage.solo45 = JSON.stringify(save)),
    {
      city,
      title: "Yolçatı",
      camera: { ...start, x: 7, z: 0, angle: 0, scale },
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
    for (const [tool, start, end, id] of [
      ["median", [3, -2], [-3, -2], "7,-2"],
      ["grove", [3, -1], [-3, -1], "7,-1"],
      ["cycle", [3, 1], [-3, 1], "7,1"],
      ["walkway", [3, 2], [-3, 2], "7,2"],
    ]) {
      await press("road");
      if (tool === "median")
        await p.screenshot({ path: "greenmenu" + width + ".png" });
      if(tool!=="grove")await press(tool==="median"?"roads-main":"roads-paths");
      const label = p.locator("#way-" + tool + " span");
      assert(await label.isVisible());
      assert(await label.locator("small").isVisible());
      await press("way-" + tool);
      const a = point(...start),
        b = point(...end);
      if (width === 1380) {
        await p.mouse.move(a.x, a.y);
        await p.mouse.down();
        await p.mouse.move(b.x, b.y, { steps: 3 });
        await p.mouse.up();
      } else {
        const cd = await p.context().newCDPSession(p);
        for (const [type, pt] of [
          ["touchStart", a],
          ["touchMove", b],
          ["touchEnd", null],
        ])
          await cd.send("Input.dispatchTouchEvent", {
            type,
            touchPoints: pt ? [pt] : [],
          });
        await cd.detach();
        if (!(await p.isEnabled("#ok")))
          throw Error(await p.innerText("output"));
        await press("ok");
      }
      const item = (await check())[id];
      assert(item?.road === tool, tool + " " + (await p.innerText("output")));
      await press("cancel");
    }
    await p.screenshot({ path: "ways" + width + ".png" });
    for (let j = 0; j < 4; j++) await press("undo");
    assert.equal((await check())["10,0"].kind, "road");
    assert(!(await check())["7,-2"]);
    console.log(width, "PASS");
  }
  assert.deepEqual(errors, []);
} finally {
  await b.close();
}
