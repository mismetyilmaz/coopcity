import assert from "node:assert/strict";
import { chromium } from "playwright";
import { fresh, execute } from "./city.ts";
import { start } from "./world.ts";
import { emptyGrid } from "./infrastructure.ts";
const url = process.env.CITY_URL ?? "http://127.0.0.1:4187/";
const b = await chromium.launch({
  executablePath: process.env.CHROME || undefined,
  args: ["--enable-unsafe-swiftshader"],
});
const p = await b.newPage({ viewport: { width: 1440, height: 864 } });
p.setDefaultTimeout(20000);
const errors = [];
p.on("pageerror", (e) => errors.push(String(e)));
p.on("console", (m) => {
  if (m.type() === "error") errors.push(m.text());
});
const assets = new Set();
p.on("response", (res) => {
  if (res.ok() && res.url().includes("/district/"))
    assets.add(res.url().split("/").at(-1));
});
try {
  const c = execute(
    { ...fresh(21), cash: 10000, grid: emptyGrid() },
    { type: "house", at: { x: 14, z: 1 }, turn: 0 },
    "local",
  );
  c.grid.stock["14,1"] = 10;
  await p.addInitScript((s) => (localStorage.solo45 = JSON.stringify(s)), {
    city: c,
    camera: { ...start, x: 14, z: 1, scale: 1.35 },
    elapsed: 588000,
    title: "Test",
  });
  await p.goto(url);
  await p.click("#continue");
  await p.waitForSelector("#pins .waste");
  await p.click('#simulation [data-rate="4"]');
  await p.waitForFunction(() =>
    document.querySelector("#stats").innerText.includes("Gün 2"),
  );
  await p.waitForSelector("#pins .waste", { state: "detached" });
  const save = () => p.evaluate(() => JSON.parse(localStorage.solo45).city);
  assert.deepEqual((await save()).grid.stock, {});
  await p.click("#network");
  const cash = (await save()).cash;
  await p.click("#utilities div:first-of-type button:last-child");
  assert.equal((await save()).cash, cash - 1450);
  assert.equal((await save()).grid.levels.power, 1);
  await p.keyboard.press("Escape");
  await p.click("#zoneButton");
  await p.click("#zoneMenu button:first-of-type");
  await p.mouse.click(525, 581);
  assert.ok((await save()).zones.length > 0);
  for (const k of [
    "traffic",
    "power",
    "water",
    "sewer",
    "waste",
    "security",
    "fireRisk",
    "land",
    "noise",
    "air",
    "education",
    "health",
  ]) {
    await p.click("#layers");
    await p.click("#map-" + k);
    await p.waitForSelector("#legend");
    await p.click("#legend");
  }
  await p.click("#cameraMenu");
  await p.click("#quality-ultra");
  await p.click("#orbit");
  await p.waitForSelector("#leavePhoto");
  await p.keyboard.press("Escape");
  assert.equal(await p.isVisible("#leavePhoto"), false);
  for (const name of [
    "fire_hydrant.glb",
    "fir.glb",
    "modular_factory_facade.glb",
    "modular_urban_apartments_facade.glb",
    "sky.hdr",
  ])
    assert.ok(assets.has(name), name);
  assert.deepEqual(errors, []);
  console.log(
    "PASS local day transition, collection, investment, zoning, layers, orbit, GLB and HDR",
  );
} finally {
  await b.close();
}
