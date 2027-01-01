import { chromium } from "playwright";
import assert from "node:assert/strict";
import { createServer } from "vite";
import { fresh, execute } from "./city.ts";
import { start } from "./world.ts";
const browser = await chromium.launch({
  executablePath: process.env.CHROME || undefined,
  args: ["--enable-unsafe-swiftshader"],
});
const server = await createServer({ server: { host: "127.0.0.1" } });
try {
  await server.listen();
  const errors = [];
  const p = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  p.on("pageerror", (e) => errors.push(e));
  p.setDefaultTimeout(15000);
  const url = server.resolvedUrls.local[0];
  await p.goto(url);
  await p.click("#newCity");
  await p.fill("#soloTitle", "Çınar");
  await p.click("#startCity");
  await p.keyboard.press("Space");
  assert.equal(
    await p.getAttribute('#simulation [data-rate="0"]', "aria-pressed"),
    "true",
  );
  await p.keyboard.press("Space");
  await p.keyboard.press("3");
  await p.click("#catalog");
  assert.equal(await p.getAttribute("#density-0", "aria-pressed"), "true");
  assert.ok(await p.isVisible("#lot-house .model"));
  await p.click("#lot-house");
  await p.mouse.click(640, 555);
  await p.waitForSelector("#pins .offline");
  const saved = await p.evaluate(() => JSON.parse(localStorage.solo45));
  assert.equal(
    Object.values(saved.city.board).filter((p) => p.kind === "house").length,
    1,
  );
  await p.reload();
  await p.click("#continue");
  await p.waitForSelector("#pins .offline");
  await p.click("#undo");
  await p.waitForSelector("#pins .offline", { state: "detached" });
  // Let the previous city's pagehide handler commit its final elapsed time first.
  await p.goto(url);
  await p.waitForSelector("#newCity");
  const previous = await p.evaluate(() => localStorage.solo45);
  await p.goto(url + "?demo=yolcati");
  await p.waitForSelector("#stats");
  assert.match(await p.innerText("header strong"), /Yolçatı/);
  await p.reload();
  await p.waitForSelector("#stats");
  assert.equal(await p.evaluate(() => localStorage.solo45), previous);
  for (const group of ["shops", "public"]) {
    if (group === "shops") await p.click("#zoning");
    await p.click("#quick-" + group);
    assert.equal(
      await p.getAttribute(
        group === "shops" ? "#sub-retail" : "#sub-education",
        "aria-pressed",
      ),
      "true",
    );
    await p.click("#hideMenu");
  }
  // Load an isolated municipal stock fixture without contacting a live room.
  const city = execute(
    fresh(21),
    { type: "house", at: { x: 14, z: 1 }, turn: 0 },
    "local",
  );
  assert.ok(city.board["14,1"]);
  for (const waste of [12, 0]) {
    const save = {
      city: {
        ...city,
        gov: {
          balance: 0,
          term: 1,
          until: 4,
          votes: {},
          election: true,
          waste,
          trucks: 0,
          serial: 0,
          programs: {},
          log: [],
        },
      },
      camera: { ...start, x: 13 },
      title: "Çınar",
    };
    await p.goto(url);
    await p.waitForSelector("#newCity");
    await p.evaluate(
      (save) => (localStorage.solo45 = JSON.stringify(save)),
      save,
    );
    await p.reload();
    await p.click("#continue");
    assert.equal(await p.isVisible("#wasteAlert"), false);
    assert.equal(await p.locator("#pins .mood").count(), waste ? 0 : 1);
    assert.equal(await p.locator("#pins .wastePin").count(), waste ? 1 : 0);
    assert.ok(!(await p.innerText("#pins")).includes("🗑"));
    await p.click("#layers");
    await p.click("#map-happy");
    await p.waitForSelector("#pins .metric");
    await p.click("#legend");
  }
  assert.deepEqual(errors, []);
  console.log(
    "PASS planning, save, undo, catalog, city waste, happiness layer",
  );
} finally {
  await browser.close();
  await server.close();
}
