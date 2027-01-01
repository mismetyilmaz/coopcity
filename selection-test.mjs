import { chromium } from "playwright";
import assert from "node:assert/strict";
import { createServer } from "vite";

const browser = await chromium.launch({
  executablePath: process.env.CHROME || undefined,
  args: ["--enable-unsafe-swiftshader"],
});
const server = await createServer({ server: { host: "127.0.0.1" } });
try {
  await server.listen();
  const errors = [];
  for (const [width, height] of [[390, 844], [1280, 720]]) {
    const p = await browser.newPage({
      viewport: { width, height }, hasTouch: width < 500, isMobile: width < 500,
    });
    p.on("pageerror", e => errors.push(e));
    await p.goto(server.resolvedUrls.local[0]);
    await p.waitForSelector("#newCity", { state: "attached", timeout: 120000 });
    await p.evaluate(() => {
      const get = id => document.getElementById(id);
      const click = id => get(id).click();
      const expect = (condition, msg) => { if (!condition) throw Error(msg); };
      click("newCity");
      get("soloTitle").value = "Çınar";
      click("startCity");
      for (const [tool, choice, close, shelf] of [
        ["road", document.querySelector(".roadList button")?.id, "endRoad", "roadShelf"],
        ["zoning", "zone-0", "endZone", "zoneShelf"],
      ]) {
        click(tool);
        const pick = choice ?? document.querySelector(".roadList button:nth-child(2)").id;
        click(pick);
        click(close);
        expect(get(shelf).hidden, shelf);
        expect(get(pick).getAttribute("aria-pressed") === "true", pick);
        expect(tool === "road" ? get(tool).getAttribute("aria-pressed") === "true" :
          document.body.classList.contains("zoning"), tool);
        expect(get("move").ariaLabel === "İptal" && get("move").offsetWidth, "İptal");
        click("move");
        expect(get("move").ariaLabel === "Seç" && !document.body.classList.contains("zoning"), "Seç");
      }
    });
    console.log(width, "OK");
    await p.close();
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  await server.close();
}
