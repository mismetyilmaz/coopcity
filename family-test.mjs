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
  executablePath: "/usr/bin/chromium",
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
  await p.goto("http://127.0.0.1:4181");
  await p.click("#continue");
  for (const [width, height] of [
    [1200, 760],
    [390, 844],
    [844, 390],
  ]) {
    await p.setViewportSize({ width, height });
    const mobile = width !== 1200;
    const press = (id) => (mobile ? p.tap("#" + id) : p.click("#" + id));
    const at = (x, y) =>
      mobile ? p.touchscreen.tap(x, y) : p.mouse.click(x, y);

    await press("zoning");
    await press("catalog");
    await press("quick-public");
    await p.screenshot({ path: "/tmp/catalog" + width + ".png" });
    assert(
      await p
        .locator("#panel")
        .evaluate((n) => n.scrollWidth <= n.clientWidth + 1),
    );
    await press("hideMenu");
    await at(width / 2, height / 2);
    await p.screenshot({ path: "/tmp/home" + width + ".png" });
    await p.locator("#propertyCard .citizen").last().scrollIntoViewIfNeeded();
    const count = await p.locator(".citizen").count();
    const level = await p.evaluate(
      () => JSON.parse(localStorage.solo45).city.board["8,1"].level,
    );
    assert.equal(count, [4, 6, 8][level - 1]);
    assert.match(await p.innerText("#propertyCard"), /Kaya Ailesi/);
    assert.match(await p.innerText("#propertyCard"), /Kasiyer|Öğretmen|Bahçıvan/);
    await p.screenshot({ path: "/tmp/family" + width + ".png" });
    await p.locator(".propertyHead button:last-child").click();
    await press("stats");
    await p.screenshot({ path: "/tmp/stats" + width + ".png" });
    assert.match(await p.innerText("#panel"), /İşsizlik/);
    await p.locator("#panel button").first().click();
    console.log(width, "PASS");
  }
  assert.deepEqual(errors, []);
} finally {
  await b.close();
}
