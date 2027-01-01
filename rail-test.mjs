import { chromium } from "playwright";
import assert from "node:assert/strict";
import { start } from "./world.ts";
import { fresh, execute, plan } from "./city.ts";
let city = { ...fresh(21), cash: 20000, peak: 200 };
for (let x = -8; x <= 14; x += 2)
  for (let z = -4; z < 8; z += 2) city.cuts.push({ x, z });
function put(decor, x, z) {
  const c = { type: "decor", decor, at: { x, z }, turn: 0 };
  assert.equal(plan(city, c).error, "");
  city = execute(city, c, "local");
}
put("rail", 4, -1);
put("depot", 4, -2);
put("tram", 4, 1);
put("tramStop", 4, 2);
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
  const scale = 0.82;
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
    [390, 844],
    [844, 390],
    [1380, 810],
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
    const menu = async () => {
      await press("transit");
      await press("busBack");
    };
    for (const [track, station, z] of [
      ["rail", "depot", -1],
      ["tram", "tramStop", 1],
    ]) {
      await menu();
      if (track === "rail")
        await p.screenshot({ path: "checkrail" + width + ".png" });
      await press("build-" + track);
      const a = point(-3, z),
        b = point(3, z);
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
      assert.equal(
        (await check())["10," + z]?.decor,
        track,
        await p.innerText("output"),
      );
      await press("cancel");
      await menu();
      await press("build-" + station);
      const dest = point(2, z * 2);
      assert.equal(
        await p.evaluate(
          ({ x, y }) => document.elementFromPoint(x, y)?.tagName,
          dest,
        ),
        "CANVAS",
      );
      if (width === 1380) await p.mouse.click(dest.x, dest.y);
      else {
        await p.touchscreen.tap(dest.x, dest.y);
        await press("ok");
      }
      assert.equal(
        (await check())["9," + z * 2]?.decor,
        station,
        await p.innerText("output"),
      );
      await press("cancel");
    }
    await p.screenshot({ path: "trains" + width + ".png" });
    await menu();
    for (const k of ["rail", "tram"])
      assert.match(await p.innerText(".railCard." + k), /Seferde/);
    await p.screenshot({ path: "railmenu" + width + ".png" });
    await press("hideMenu");
    for (let i = 0; i < 4; i++) await press("undo");
    assert(!(await check())["10,1"]);
    assert(!(await check())["10,-1"]);
    console.log(width, "PASS");
  }
  assert.deepEqual(errors, []);
} finally {
  await b.close();
}
