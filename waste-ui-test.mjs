import { chromium } from "playwright";
import assert from "node:assert/strict";
import { createServer } from "vite";
const s = await createServer({
  server: { hmr: false },
  plugins: [
    {
      name: "waste-ui",
      enforce: "pre",
      transform(code, id) {
        if (id.endsWith("/online.ts"))
          return code.replace(
            "const lobby = menu",
            `window.installTown=(data)=>{room=data;uid="a";dashboard()}; const lobby = menu`,
          );
        if (id.endsWith("/main.ts"))
          return (
            code +
            `
 import {createRoom as makeTown} from "./room";
 import {initialize as initTown} from "./government";
 import {boulevard as createRoad,claim as claimTest} from "./boulevard";
 renderer.render=()=>{};
 window.wasteDemo=(stock)=>{
   const r=makeTown("Çınar","a","Ada",0);
   city=r.city=claimTest(initTown(createRoad(fresh(21))),"a",4,"Ada");

   r.rev=stock+1;
   Object.assign(city.gov,{stored:1200,site:"north",trucks:3,waste:stock*2,pending:{"4,-7":stock,"7,-7":stock},mayor:"a",election:false});
   for (const [x,kind] of [[4,"house"],[7,"cafe"]])
    city.board[x+",-7"]={x,z:-7,kind,turn:0,level:1,progress:0,owner:"a"};
   window.installTown(r);
   state={...state,x:5.5,z:-7,angle:0,scale:1.35};
   hud();refresh();draw();
 };`
          );
      },
    },
  ],
});
const b = await chromium.launch({
  executablePath: process.env.CHROME,
  args: ["--enable-unsafe-swiftshader"],
});
try {
  await s.listen();
  const p = await b.newPage({ hasTouch: true });
  p.setDefaultTimeout(120000);
  const errors = [];
  p.on("pageerror", (e) => {
    console.error(e);
    errors.push(e);
  });
  await p.goto(s.resolvedUrls.local[0]);
  await p.evaluate(() => {
    newCity.click();
    soloTitle.value = "Ada";
    startCity.click();
  });
  for (const [width, height] of [
    [390, 844],
    [1280, 720],
    [844, 390],
  ]) {
    await p.setViewportSize({ width, height });
    await p.evaluate(() => wasteDemo(6));
    assert.equal(await p.locator("#wasteAlert").count(), 0);
    const pins = p.locator("#pins .wastePin:visible");
    assert.equal(await pins.count(), 2);
    for (const i of [0, 1]) {
      const pin = pins.nth(i);
      if (width === 1280) await pin.click({ timeout: 5000 });
      else await pin.tap({ timeout: 5000 });
      assert.ok(
        await p.locator("#government[open] #wasteManagement").isVisible(),
      );
      assert.ok(
        await p
          .locator("#wasteManagement")
          .evaluate((e) => e.getBoundingClientRect().top < innerHeight),
      );
      assert.equal(
        await p.locator("#wasteManagement progress").getAttribute("value"),
        "1200",
      );
      assert.equal(await p.locator("#dump-south").count(), 1);
      if (i === 0 && width === 390 && process.env.QA_PATH)
        await p.screenshot({ path: process.env.QA_PATH + "/atik.png" });
      await p.evaluate(() => document.getElementById("coop").close());
    }
    await p.evaluate(() => wasteDemo(0));
    assert.equal(await pins.count(), 0);
    console.log(width, "OK");
  }
  assert.deepEqual(errors, []);
} finally {
  await b.close();
  await s.close();
}
