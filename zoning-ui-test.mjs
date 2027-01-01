import { chromium } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
const server = await createServer({
  server: { hmr: false },
  plugins: [
    {
      name: "zoning-check",
      transform(code, id) {
        if (id.endsWith("/main.ts"))
          return (
            code +
            `
    renderer.render=()=>{};
    window.zoneProbe = {
      count:()=>city.zones?.length??0,
      free:(x,y)=>{const p=pick({clientX:x,clientY:y});return p && zoneable(city,p)},
      tool:()=>tool
    };`
          );
      },
    },
  ],
});
const browser = await chromium.launch({
  executablePath: process.env.CHROME,
  args: ["--enable-unsafe-swiftshader"],
});
try {
  await server.listen();
  const p = await browser.newPage({ hasTouch: true });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e));
  p.setDefaultTimeout(120000);
  await p.goto(server.resolvedUrls.local[0]);
  await p.evaluate(() => {
    newCity.click();
    soloTitle.value = "İmar";
    startCity.click();
  });
  const click = (id) =>
    p.evaluate((id) => document.getElementById(id).click(), id);
  const count = (selector) => p.locator("#zoneShelf " + selector).count();
  for (const [width, height] of [
    [390, 844],
    [1280, 720],
    [844, 390],
    [320, 640],
  ]) {
    await p.setViewportSize({ width, height });
    const shot = async (id) => {
      if (process.env.QA_PATH)
        await p
          .locator("#zoneShelf")
          .screenshot({
            path: process.env.QA_PATH + "/" + id + width + ".png",
          });
    };
    await click("zoning");
    assert.equal(await count(".geometryModes, .special"), 0);
    assert.equal(await count(".zoneList button"), 6);
    await shot("konut");
    await click("zoneCustom");
    assert.equal(await count("#lot-house"), 1);
    assert.equal(await count("#lot-market"), 0);
    await shot("ozel");
    await click("lot-house");
    assert.equal(await p.evaluate(() => zoneProbe.tool()), "house");
    await click("zoning");
    await click("sector-shops");
    assert.equal(await count(".zoneList button"), 3);
    await click("zoneCustom");
    assert.equal(await count("#lot-market"), 1);
    assert.equal(await count("#lot-house"), 0);
    await click("zoneRandom");
    assert.equal(await count("#zone-1"), 1);
    await click("sector-offices");
    assert.equal(await count(".zoneChoice:visible"), 0);
    assert.equal(await count(".zoneList button"), 3);
    await click("sector-industry");
    assert.equal(await count(".zoneChoice:visible, .zoneList button"), 0);
    assert.equal(await count("#lot-mill"), 1);
    await shot("sanayi");
    await click("sector-homes");
    await click("zone-5");
    await click("endZone");
    const [x, y] = await p.evaluate(() => {
      for (let x = innerWidth * 0.3; x < innerWidth * 0.8; x += 12)
        for (let y = innerHeight * 0.35; y < innerHeight * 0.65; y += 12)
          if (
            document.elementFromPoint(x, y)?.tagName === "CANVAS" &&
            zoneProbe.free(x, y)
          )
            return [Math.round(x), Math.round(y)];
      throw Error("No empty tile");
    });
    const tap = () =>
      width === 1280 ? p.mouse.click(x, y) : p.touchscreen.tap(x, y);
    await tap();
    assert.equal(await p.evaluate(() => zoneProbe.count()), 1);
    await click("zoning");
    await click("zone-clear");
    await click("endZone");
    await tap();
    assert.equal(await p.evaluate(() => zoneProbe.count()), 0);
    await click("move");
    console.log(width, "OK");
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  await server.close();
}
