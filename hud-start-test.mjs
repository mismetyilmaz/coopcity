import { chromium } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";

const server = await preview({preview:{host:"127.0.0.1"}});
const browser = await chromium.launch({executablePath:process.env.CHROME, args:["--enable-unsafe-swiftshader"]});
try {
  for (const [width,height] of [[390,844],[844,390],[1280,720]]) {
    const mobile = width < 1000;
    const p = await browser.newPage({viewport:{width,height},isMobile:mobile,hasTouch:mobile});
    const errors = [];
    p.on("pageerror", e => errors.push(e));
    await p.goto(server.resolvedUrls.local[0], {timeout:120000});
    const result = await p.evaluate(() => {
      const el = id => document.getElementById(id);
      el("newCity").click();
      el("soloTitle").value = "Çınar";
      el("startCity").click();
      function hidden() {
        return ["statusBar","purse","tools","move","road","zoning"].filter(id => {
          const node = el(id);
          const r = node.getBoundingClientRect();
          return !node.checkVisibility() || !r.width || !r.height ||
            r.bottom <= 0 || r.top >= innerHeight || !el("command").contains(node);
        });
      }
      const before = hidden();
      el("cameraMenu").click();
      el("closeViews").click();
      return {before, after:hidden()};
    });
    console.log(width,result);
    assert.deepEqual(result,{before:[],after:[]});
    assert.deepEqual(errors,[]);
    await p.close();
  }
} finally {
  await browser.close();
  server.httpServer.close();
}
