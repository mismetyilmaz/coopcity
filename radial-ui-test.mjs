import { chromium } from "playwright";
import assert from "node:assert/strict";
import { createServer } from "vite";
const s = await createServer({
  server: { hmr: false },
  plugins: [
    {
      name: "ring-test",
      enforce: "pre",
      transform(code, id) {
        if (id.endsWith("/online.ts"))
          return code.replace(
            "const lobby = menu",
            `
 window.installRing=(data,send)=>{
   room=data;uid="a";client={clock:()=>room.clock,send:async a=>{send(a);update(view(room,uid),a.type!=="collect");paint()}};
   dashboard();update(view(room,uid),true);button.click()
 };
 const lobby = menu`,
          );
        if (id.endsWith("/main.ts"))
          return (
            code
              .replace(
                "new T.WebGLRenderer({",
                "new T.WebGLRenderer({preserveDrawingBuffer:true,",
              )
              .replace(
                "function render() {",
                "function render() { if(!window.doShot)return; window.doShot=false;",
              ) +
            `
 import {step as beginRing} from "./rtdb";
 import {apply as doAction,view as myCity} from "./room";
 window.demoRing=(capacity=8)=>{
 const r=beginRing(undefined,{n:0,uid:"a",join:true,time:0,body:JSON.stringify({v:34,seed:5,seq:1,action:{type:"join",name:"Ada",boulevard:true,capacity},title:"Çember"})});
 const command=(a,u="a")=>doAction(r,u,a,r.clock+1,(r.players[u]?.seq??0)+1);
 window.installRing(r,command);
 window.fillRing=()=>{
 for(let i=1;i<8;i++){const u="P"+i; command({type:"join",name:u},u);command({type:"settle",slot:i,name:u},u)}
 for(const x of [18,19,20,21])command({type:"play",cmd:{type:x===21?"cafe":"house",at:{x,z:1},turn:0}});
 doAction(r,"a",{type:"tick"},600000);
 city=myCity(r,"a");
 state={...state,x:18,z:1,angle:0,scale:0.82,selected:null};
 hud();rebuild();refresh();draw();
 };
 window.capture=(x=10)=>{look="summer";updateAir(performance.now());state={...state,x,z:0,scale:.80};for(let i=0;i<8;i++)draw();window.doShot=true;draw()};
 window.detailShot=(scale)=>{pitch=.9;state={...state,x:18,z:1,angle:.12,scale};updateAir(performance.now());for(let i=0;i<120;i++){draw();if(!dirty)break}window.doShot=true;draw();return detailLevel};
 window.bridgeView=()=>{pitch=.82;state={...state,x:-5.5,z:0,angle:.35,scale:2};for(let i=0;i<8;i++)draw();window.doShot=true;draw()};
 window.officeView=()=>{pitch=.72;state={...state,x:11.62,z:-4.23,angle:-.18,scale:3};for(let i=0;i<8;i++)draw();window.doShot=true;draw()};
 }`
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
  for (const [width, height] of [
    [390, 844],
    [1280, 720],
  ]) {
    const p = await b.newPage({
      viewport: { width, height },
      hasTouch: width === 390,
    });
    const errors = [];
    p.on("pageerror", (e) => {
      console.log(e);
      errors.push(e);
    });
    p.setDefaultTimeout(120000);
    await p.addInitScript(() => (localStorage.quality = "low"));
    await p.goto(s.resolvedUrls.local[0]);
    await p.click("#multiplayer");
    await p.click("#hostCity");
    for(const n of [2,3,4,6,7,8,5]){
      await p.locator("#roomSize button").nth(n-2).click();
      assert.equal(await p.locator("#roomSize [aria-pressed=true]").innerText(),String(n));
    }
    if(process.env.QA_PATH)await p.screenshot({path:process.env.QA_PATH+"/kurulum"+width+".png"});
    await p.click("#boulevard");
    assert.ok(await p.locator("#roomSize").isHidden());
    await p.reload();
    await p.waitForSelector("#newCity");
    await p.evaluate(() => {
      newCity.click();
      soloTitle.value = "Ada";
      startCity.click();
      demoRing(5);
    });
    assert.equal(await p.locator(".cityWheel button").count(),5);
    if(process.env.QA_PATH)await p.screenshot({path:process.env.QA_PATH+"/dilim"+width+".png"});
    await p.evaluate(()=>{
      document.getElementById("coop").close();
      demoRing();
    });
    const click = async (q) => (width === 390 ? p.tap(q) : p.click(q));
    assert.equal(await p.locator(".cityWheel button").count(), 8);
    await click("#slot0");
    await p.fill("#lotName", "Gül");
    if (process.env.QA_PATH)
      await p.screenshot({
        path: process.env.QA_PATH + "/secim" + width + ".png",
      });
    await click("#lotJoin");
    await p.waitForSelector("#coop", { state: "hidden" });
    await click("#online");
    await click("#government summary");
    assert.equal(await p.locator("#requestElection").count(), 0);
    await click("#dump-north");
    await click("#govConfirm");
    await p.waitForSelector("#addTruck");
    await click("#dismissOnline");
    await p.evaluate(() => fillRing());
    assert.equal(await p.locator(".wastePin").count(), 0);
    await click("#online");
    if (!(await p.locator("#government").evaluate((el) => el.open)))
      await click("#government summary");
    await click("#requestElection");
    await click("#govConfirm");
    await p.waitForSelector("#elect-1");
    await click("#dismissOnline");
    assert.equal(await p.locator(".coinPin:visible").count(), 2);
    if (width === 1280 && process.env.QA_PATH) {
      await p.evaluate(() => capture(14));
      await p.screenshot();
      await p.waitForTimeout(1300);
      await p.evaluate(() => capture(14));
      await p.screenshot({ path: process.env.QA_PATH + "/gelir.png" });
    }
    for (const key of ["office", "21,1"])
      await click('.coinPin[data-source="' + key + '"]');
    await p.waitForSelector(".coinPin", { state: "detached" });
    if (width === 1280 && process.env.QA_PATH) {
      await p.evaluate(() => capture());
      await p.screenshot({ path: process.env.QA_PATH + "/merkez.png" });
      await p.evaluate(() => officeView());
      await p.screenshot({ path: process.env.QA_PATH + "/muhtarlik.png" });
    }
    if(process.env.QA_PATH){
      await p.evaluate(()=>bridgeView());
      await p.screenshot({path:process.env.QA_PATH+"/nehir"+width+".png"});
    }
    for(const [scale,level] of [[.57,2],[1.55,0]]){
      assert.equal(await p.evaluate(s=>detailShot(s),scale),level);
      if(process.env.QA_PATH)await p.screenshot({path:process.env.QA_PATH+"/lod"+level+"-"+width+".png",timeout:120000});
    }
    assert.deepEqual(errors, []);
    console.log(width, "OK");
    await p.close();
  }
} finally {
  await b.close();
  await s.close();
}
