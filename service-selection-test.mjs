import { chromium } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";

const server = await createServer({ plugins: [{
  name: "service-probe",
  transform(code, id) {
    if (id.endsWith("/main.ts"))
      return code + "\nwindow.probe = {choose,commit,reset(){city=fresh(21);},place(cmd){draft=cmd;refresh();el('ok').click()},get city(){return city}};";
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
      const button = document.querySelector("#move");
      const cmd = {type:"park",at:{x:14,z:1},turn:0};
      probe.reset();
      probe.choose("park");
      probe.commit({...cmd,at:{x:14,z:0}});
      if (button.ariaLabel !== "İptal") throw Error("invalid placement lost selection");
      if (mobile) probe.place(cmd);
      else probe.commit(cmd);
      if (probe.city.board["14,1"]?.kind !== "park") throw Error("missing park");
      if (button.ariaLabel !== "Seç") throw Error("selection still active");
      return "park OK";
    }, mobile));
    assert.deepEqual(errors, []);
    await p.close();
  }
} finally {
  await browser.close();
  await server.close();
}
