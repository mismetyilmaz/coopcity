import { chromium } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";

const server = await createServer({ plugins: [{
  name: "camera-probe",
  transform(code, id) {
    if (id.endsWith("/main.ts"))
      return code + "\nwindow.probe = () => ({canvas,pitch,angle:state.angle,scale:state.scale});";
  },
}] });
const browser = await chromium.launch({ executablePath: process.env.CHROME,
  args: ["--enable-unsafe-swiftshader"] });
try {
  await server.listen();
  for (const width of [390, 1280]) {
    const mobile = width === 390;
    const p = await browser.newPage({ viewport: {width, height: mobile ? 844 : 720},
      isMobile: mobile, hasTouch: mobile });
    p.setDefaultTimeout(120000);
    const errors = [];
    p.on("pageerror", e => errors.push(e));
    await p.goto(server.resolvedUrls.local[0]);
    await p.waitForFunction(() => !!window.probe);
    console.log(width, await p.evaluate(mobile => {
      document.querySelector("#newCity").click();
      document.querySelector("#soloTitle").value = "Çınar";
      document.querySelector("#startCity").click();
      const {canvas} = probe();
      // Synthetic events have no native pointer capture.
      canvas.setPointerCapture = () => {};
      function fire(type, id, x, y) {
        canvas.dispatchEvent(new PointerEvent("pointer" + type, {
          pointerType: mobile ? "touch" : "mouse", pointerId: id,
          button: mobile ? 0 : 2, buttons: type === "up" ? 0 : mobile ? 1 : 2,
          clientX:x, clientY:y
        }));
      }
      function drag(x,y,u,v) {
        fire("down",1,120,300);
        if (mobile) fire("down",2,240,300);
        fire("move",1,x,y);
        if (mobile) fire("move",2,u,v);
        fire("up",1,x,y);
        if (mobile) fire("up",2,u,v);
        return probe();
      }
      const start = probe();
      if (!mobile) {
        const end = drag(170,240);
        if (end.pitch >= start.pitch || end.angle === start.angle) throw Error("mouse");
        return "mouse OK";
      }
      const low = drag(121,210,239,212);
      if (low.pitch >= start.pitch || low.angle !== start.angle || low.scale !== start.scale) throw Error("tilt");
      const high = drag(120,380,240,380);
      if (high.pitch <= low.pitch) throw Error("reverse");
      const zoom = drag(90,300,270,300);
      if (zoom.pitch !== high.pitch || zoom.scale === high.scale) throw Error("zoom");
      const turn = drag(120,260,240,340);
      if (turn.pitch !== high.pitch || turn.angle === zoom.angle) throw Error("rotate");
      return "tilt, reverse, zoom, rotate OK";
    }, mobile));
    assert.deepEqual(errors, []);
    await p.close();
  }
} finally {
  await browser.close();
  await server.close();
}
