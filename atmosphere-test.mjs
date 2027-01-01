import { chromium } from "playwright";
import assert from "node:assert/strict";
import { start } from "./world.ts";
import { fresh, execute, plan } from "./city.ts";
import { begin } from "./story.ts";
let city = begin(
  { ...fresh(21), cash: 5000, jobs: true, production: true },
  true,
);
for (let x = -8; x <= 14; x += 2)
  for (let z = -4; z < 8; z += 2) city.cuts.push({ x, z });
function draw(type, x, z, end) {
  const cmd = { type, at: { x, z }, end, turn: 0 };
  assert.equal(plan(city, cmd).error, "");
  city = execute(city, cmd, "local");
}
draw("road", 14, 0, { x: 4, z: 0 });
draw("road", 10, -4, { x: 10, z: 4 });
draw("house", 11, -1);
draw("house", 11, 2);
draw("market", 8, -1);
draw("park", 7, -1);
for (const x of [5, 6, 8, 9, 12, 13]) draw("house", x, 1);
draw("family", 6, -1);
const b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const p = await b.newPage({
    viewport: { width: 1380, height: 810 },
    hasTouch: true,
    reducedMotion: "reduce",
  });
  const errors = [];
  p.on("pageerror", (e) => {
    console.log(e);
    errors.push(e);
  });
  p.setDefaultTimeout(65000);
  const scale = 1.36;
  await p.addInitScript(
    (save) => (localStorage.solo45 = JSON.stringify(save)),
    {
      city,
      title: "Yolçatı",
      camera: { ...start, x: 7, z: 0, angle: 0.22, scale },
    },
  );

  await p.goto("http://127.0.0.1:4181");
  await p.click("#continue");
  p.on("console", (msg) => {
    if (msg.type() === "error" && msg.text().includes("WebGL"))
      errors.push(msg.text());
  });
  for (const [width, height] of [
    [1380, 810],
    [390, 844],
    [844, 390],
  ]) {
    await p.setViewportSize({ width, height });
    const press = (id) =>
      width === 1380 ? p.click("#" + id) : p.tap("#" + id);
    for (const [k, icon] of [
      ["spring", "🌧️"],
      ["summer", "☀️"],
      ["autumn", "🍂"],
      ["winter", "🌨️"],
      ["night", "🌙"],
      ["auto", null],
    ]) {
      await press("cameraMenu");
      if (k === "spring") {
        await p.screenshot({ path: "weatherMenu" + width + ".png" });
      }
      if (width === 390 && k === "summer") await press("quality-low");
      await press("sky-" + k);
      await p.waitForSelector("#views", { state: "hidden" });
      if (icon)
        await p.waitForFunction(
          (icon) => document.querySelector("#skyBadge")?.textContent === icon,
          icon,
        );
      if (k !== "auto") await p.screenshot({ path: k + width + ".png" });
      console.log(width, k);
    }
  }
  await p.click("#cameraMenu");
  await p.click("#audio");
  assert.equal(await p.getAttribute("#audio", "aria-label"), "Müziği ve efektleri aç");
  await p.click("#audio");
  assert.equal(await p.getAttribute("#audio", "aria-label"), "Müziği ve efektleri kapat");
  await p.click("#closeViews");
  assert.deepEqual(errors, []);
  console.log("PASS");
} finally {
  await b.close();
}
