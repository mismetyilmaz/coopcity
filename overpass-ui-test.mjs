import { chromium } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
const server = await createServer({
  server: { hmr: false },
  plugins: [
    {
      name: "overpass-check",
      transform(code, id) {
        if (id.endsWith("/main.ts"))
          return (
            code +
            `
    renderer.render=()=>{};
    window.flyProbe = {
      drag(n,mobile){
        anchor={x:4,z:0};
        const v=new T.Vector3(3+n,surface(3+n,0,ground(city)),0).project(camera);
        propose({clientX:(1+v.x)*innerWidth/2,clientY:(1-v.y)*innerHeight/2,pointerType:mobile?"touch":"mouse"});
        return {tip,bad:el("ok").disabled,red:scene.children.some(m=>{
          if(!m.isInstancedMesh||m.renderOrder!==10||m.count!==n||!m.instanceColor)return false;
          const c=new T.Color();m.getColorAt(0,c);return c.getHexString()==="fa3841";
        })};
      },
      reset(){city={...fresh(21),cash:20000};}
    };`
          );
      },
    },
  ],
});
const browser = await chromium.launch({
  executablePath: process.env.CHROME,
  args: ["--enable-unsafe-swiftshader"],
});
try {
  await server.listen();
  const p = await browser.newPage({ hasTouch: true });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e));
  p.setDefaultTimeout(120000);
  await p.goto(server.resolvedUrls.local[0]);
  await p.evaluate(() => {
    newCity.click();
    soloTitle.value = "İmar";
    startCity.click();
  });
  const click = (id) =>
    p.evaluate((id) => document.getElementById(id).click(), id);
  for (const [width, height] of [
    [390, 844],
    [1280, 720],
    [844, 390],
  ]) {
    await p.setViewportSize({ width, height });
    await p.evaluate(() => flyProbe.reset());
    await click("road");
    await click("roads-bridge");
    assert.equal(await p.locator("#roads-bridge").innerText(), "Üst geçit");
    await click("lift-raise");
    await p.evaluate(
      () =>
        new Promise((r) =>
          requestAnimationFrame(() => requestAnimationFrame(() => r())),
        ),
    );
    for (let n = 1; n <= 5; n++) {
      const info = await p.evaluate(
        ([n, m]) => flyProbe.drag(n, m),
        [n, width !== 1280],
      );
      assert.equal(info.bad, n < 5, JSON.stringify(info));
      if (n < 5) {
        assert.ok(info.red, JSON.stringify(info));
        assert.ok(
          info.tip.includes("Mesafe az · " + (5 - n) + " kare"),
          info.tip,
        );
        await p.waitForFunction(
          (n) => document.querySelector("output").value.includes(n + "/5"),
          n,
        );
        assert.ok(await p.locator("output.shortSpan").isVisible());
      } else assert.match(info.tip, /5 kare/);
    }
    await click("move");
    console.log(width, "OK");
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  await server.close();
}
