import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const p = await browser.newPage({
    viewport: { width: 1200, height: 760 },
    reducedMotion: "reduce",
  });
  p.setDefaultTimeout(80000);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e));
  await p.addInitScript(() => {
    const original = crypto.getRandomValues.bind(crypto);
    crypto.getRandomValues = (a) =>
      a instanceof Uint32Array && a.length === 1 ? a.fill(21) : original(a);
  });
  await p.goto("http://127.0.0.1:4173/");
  await p.click("#newCity");
  await p.fill("#soloTitle", "Bahar");
  await p.click("#startCity");
  await p.waitForSelector("#expand-east");
  assert.equal(await p.locator("#grid,#house,#bridge,#land").count(), 0);
  assert.equal(await p.locator("section button").count(), 5);
  await p.click("#expand-east");
  await p.screenshot({ path: "growth43.png" });
  assert(await p.locator("#parcel button").first().isEnabled());
  await p.locator("#parcel button").last().click();
  const size = (760 / 12) * 0.65;
  const put = (x, z) =>
    p.mouse.click(600 + size * (z + 0.5), 380 + size * 0.747 * (16.7 - x));
  await p.click("#road");
  await p.click("#way-street");
  await put(13, 0);
  await put(13, -1);
  await p.click("#catalog");
  await p.click("#lot-house");
  for (const x of [14, 13]) for (const z of [-2, 1]) await put(x, z);
  await p.click('#move[data-cancel="true"]');
  assert.equal(await p.locator("#pins .mood").count(), 4);
  await p.screenshot({ path: "mood43.png" });
  await p.click("#expand-east");
  await p.locator("#parcel button").first().click();
  await p.click("#stats");
  await p.getByText("47 × 41", { exact: true }).waitFor();
  console.log("PASS 16 residents > East 47 × 41");
  await p.click("#panel .heading button");
  await p.reload();
  await p.click("#newCity");
  await p.fill("#soloTitle", "Bahar");
  await p.click("#startCity");
  await p.waitForSelector("#expand-east");
  await p.click("#cameraMenu");
  await p.click("#home");
  await p.click("#closeViews");
  await p.click("#road");
  await p.click("#way-street");
  const u = 760 / 12;
  await p.mouse.move(
    600 - 6 * u * Math.cos(0.57),
    380 - 6 * u * 0.747 * Math.sin(0.57),
  );
  await p.mouse.down();
  await p.mouse.move(600, 380);
  await p.mouse.up();
  await p.click("#move");
  await p.screenshot({ path: "cross43.png" });
  assert.equal(await p.locator("small").innerText(), "🪙 1.840");
  await p.click("#undo");
  assert.equal(await p.locator("small").innerText(), "🪙 2.000");
  assert.deepEqual(errors, []);
  console.log("PASS toolbar, east expansion offer, houses, bridge and undo");
} finally {
  await browser.close();
}
