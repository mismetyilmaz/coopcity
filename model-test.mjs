import { createServer } from "vite";
import { chromium } from "playwright";
import assert from "node:assert/strict";
const vite = await createServer({
  server: { host: "127.0.0.1", port: 5196 },
  configFile: false,
});
await vite.listen();
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const p = await browser.newPage({ viewport: { width: 1350, height: 540 } });
  const errors = [];
  p.on("pageerror", (e) => {
    errors.push(e);
    console.log(e);
  });
  await p.route("**/gallery", (route) =>
    route.fulfill({
      contentType: "text/html",
      body: `<!doctype html><meta charset=UTF-8><style>body{margin:0;background:#fffaed;color:#234b40;font:700 23px system-ui;text-align:center}main{display:flex;justify-content:space-evenly}article{margin-top:14px;border-radius:24px;overflow:hidden;width:430px;background:#e6f1dc;padding-bottom:18px}article+article{background:#ffe7cc}article:last-child{background:#e6e9f8}small{font:600 15px system-ui;display:block;margin-top:7px}canvas{display:block}</style><main></main><script type=module>
import * as T from '/node_modules/three/build/three.module.js'
import {layer} from '/buildings.ts'
import {paths} from '/specialty.ts'
import {specialText as text,ui} from '/tr.ts'
for(const [signature,{base,cost}] of Object.entries(paths)){
const scene=new T.Scene(), scale=signature==='science'?1.4:1.03
const cam=new T.OrthographicCamera(-scale,scale,scale,-scale,.1,100)
cam.position.set(3,4.2,8);cam.lookAt(0,signature==='science'?.71:.42,0)
const renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true})
renderer.setSize(430,430)
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap
const light=new T.DirectionalLight(0xfff2de,2.2)
light.position.set(-3,6,4);light.castShadow=true;light.shadow.mapSize.set(1024,1024);light.shadow.normalBias=.005
scene.add(light,new T.HemisphereLight(0xfffaff,0xffe8da,1.9))
const piece={x:0,z:0,kind:base,turn:0,level:1,signature,...(signature==='science'?{plot:{x:0,z:0,w:2,d:1}}:{})}
layer(scene)({"0,0":piece})
if(signature==='science')for(const m of scene.children)if(m.isMesh)m.position.x-=.5
renderer.render(scene,cam)
const card=document.createElement('article');card.append(renderer.domElement,text[signature].name)
const line=document.createElement('small');line.textContent=ui[base]+' → '+text[signature].title+' · '+cost+' altın';card.append(line)
document.querySelector("main").append(card)
}
</script>`,
    }),
  );
  await p.goto(vite.resolvedUrls.local[0] + "gallery");
  await p.waitForSelector("article:nth-child(3)");
  assert.deepEqual(errors, []);
  await p.screenshot({ path: "../Ciykent-6.6-yapilar.png" });
} finally {
  await browser.close();
  await vite.close();
}
