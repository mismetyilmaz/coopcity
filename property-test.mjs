import { chromium } from "playwright";
import assert from "node:assert/strict";
import { fresh, execute, plan } from "./city.ts";
import { start } from "./world.ts";
let city = { ...fresh(21), cash: 12000, peak: 50 };
function add(type, x, z, props = {}) {
  const cmd = { type, at: { x, z }, turn: 0, ...props };
  const r = plan(city, cmd);
  assert.equal(r.error, "", JSON.stringify(cmd) + r.error);
  city = execute(city, cmd, "local");
}
add("road", 14, 0, { end: { x: 3, z: 0 } });
add("road", 14, -1, { end: { x: 13, z: 0 } });
add("decor", 6, -1, { decor: "stop" });
add("house", 8, 1);
add("market", 9, 1);
add("park", 7, 1);
add("school", 5, 1);
import { createServer } from "vite";
const server = await createServer({
  plugins: [
    {
      name: "property-selection",
      transform(code, id) {
        if (id.endsWith("/main.ts"))
          return (
            code +
            `
      window.inspectLot = (x) => {
        send({type:"select",x,z:1});
        draw();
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
  await server.listen();
  const errors = [];
  const p = await b.newPage({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    reducedMotion: "reduce",
  });
  p.setDefaultTimeout(120000);
  p.on("pageerror", (e) => errors.push(e));
  await p.addInitScript(
    (save) => (localStorage.solo45 = JSON.stringify(save)),
    {
      city: {
        ...city,
        jobs: true,
        production: true,
        competition: {},
        localRates: {},
      },
      title: "Koru",
      camera: { ...start, x: 8, z: 1, scale: 1.3, angle: 0 },
    },
  );
  await p.goto(server.resolvedUrls.local[0]);
  await p.dispatchEvent("#continue", "click");
  for (const [width, height] of [
    [390, 844],
    [844, 390],
    [1280, 720],
  ]) {
    await p.setViewportSize({ width, height });
    const result = await p.evaluate(() => {
      return [8, 9, 5].map((x) => {
        window.inspectLot(x);
        const panel = document.querySelector("output.property");
        const card = document.querySelector("#propertyCard");
        if (!panel || !card || card.querySelector("details") || panel.scrollTop)
          throw Error("panel " + x);
        const person = card.querySelector(".citizen:last-child");
        if (person)
          panel.scrollTop +=
            person.getBoundingClientRect().bottom -
            panel.getBoundingClientRect().bottom +
            8;
        return {
          text: card.innerText,
          overflow: panel.scrollWidth - panel.clientWidth,
          people: card.querySelectorAll(".citizen").length,
          familyVisible:
            !person ||
            (person.getBoundingClientRect().bottom <=
              panel.getBoundingClientRect().bottom &&
              person.getBoundingClientRect().top >=
                card.querySelector(".propertyHead").getBoundingClientRect()
                  .bottom),
        };
      });
    });
    if (process.env.QA_PATH && width === 390) {
      await p.evaluate(() => window.inspectLot(8));
      await p
        .locator("output.property")
        .screenshot({ path: process.env.QA_PATH + "/home" + width + ".png" });
    }
    console.log(
      width,
      result.map((r) => [
        r.text.slice(0, 25),
        r.overflow,
        r.people,
        r.familyVisible,
      ]),
    );
    assert.ok(result.every((r) => r.overflow <= 1 && r.familyVisible));
    assert.equal(result[0].people, 4);
    assert.match(result[0].text, /Ailesi/);
    assert.match(result[0].text, /Başlangıç/);
    assert.match(result[0].text, /Karşılanan ihtiyaçlar/);
    assert.match(result[1].text, /Günlük tedarik/);
    assert.match(result[1].text, /Üretim zinciri/);
    assert.match(result[1].text, /Yerel/);
    assert.match(result[0].text, /Birikmiş atık/);
    assert.match(result[2].text, /yol karesi/);
    assert.match(result[2].text, /Belediye desteği/);
  }
  assert.deepEqual(errors, []);
} finally {
  await b.close();
  await server.close();
}
