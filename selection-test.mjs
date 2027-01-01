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
  for (const [width, height] of [[390, 844], [1280, 720], [844, 390]]) {
    const p = await browser.newPage({
      viewport: { width, height }, hasTouch: width < 1000, isMobile: width < 1000,
    });
    p.on("pageerror", e => errors.push(e));
    await p.goto(server.resolvedUrls.local[0], { waitUntil: "commit", timeout: 120000 });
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
        if (tool === "road") {
          const modes = [...get(shelf).querySelectorAll(".geometryModes button")];
          expect(modes.map(b => b.id).join() === "lineMode,curveMode,handMode", "Yol sırası");
          expect(get("lineMode").ariaPressed === "true", "Düz");
          click("handMode");
          click(close);
          click(tool);
          expect(get("lineMode").ariaPressed === "true", "Tekrar açınca düz");
        }
        const nav = get(shelf).querySelector(".roadNav");
        const closeBox = get(close).getBoundingClientRect();
        expect(nav.getBoundingClientRect().right <= closeBox.left, tool + " sekmeler kapatma düğmesiyle çakışıyor");
        expect(document.elementFromPoint(closeBox.x + closeBox.width / 2, closeBox.y + closeBox.height / 2) === get(close), close);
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
      const targets = {
        road: "roadShelf", zoning: "zoneShelf", "quick-public": "catalog",
        decor: "decor", transit: "transit", move: "", remove: "",
      };
      const failures = [];
      for (const from of ["decor", "quick-public", "road", "zoning", "remove"]) {
        for (const [to, expected] of Object.entries(targets)) {
          if (from === to) continue;
          click(from);
          click(to);
          const open = ["roadShelf", "zoneShelf"].filter(id => !get(id).hidden);
          if (get("panel").open) open.push(get("panel").dataset.view);
          if (open.join() !== expected) failures.push(from + " → " + to + " = " + open);
          if (get("panel").open) get("panel").close();
          click("move");
        }
      }
      expect(!failures.length, failures.join("; "));
    });
    console.log(width, "OK");
    await p.close();
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  await server.close();
}
