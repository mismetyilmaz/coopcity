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
import { site } from "./council.ts";
add("road", 14, 0, { end: { x: 0, z: 0 } });
for (const [kind, x, z] of [
  ["airport", 4, 1],
  ["station", 10, 1],
  ["plaza", 3, -1],
  ["stadium", 7, -1],
  ["commons", 12, -1],
  ["bridge", -2, 0],
]) {
  const at = { x, z };
  const result = site(city, kind, at);
  assert.equal(result.error, "", kind + " " + result.error);
  for (const p of result.cells) {
    const b = result.board[p.x + "," + p.z];
    if (b) b.shared = true;
  }
  city.board = result.board;
}
const b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const p = await b.newPage({
    viewport: { width: 1200, height: 760 },
    hasTouch: true,
    reducedMotion: "reduce",
  });
  const errors = [];
  p.on("pageerror", (e) => {
    errors.push(e);
    console.log(e);
  });
  p.setDefaultTimeout(65000);
  await p.addInitScript(
    (save) => (localStorage.solo45 = JSON.stringify(save)),
    {
      city,
      title: "Çiçekli",
      camera: { ...start, x: 7, z: 0, scale: 1.08, angle: 0.17 },
    },
  );
  await p.goto("http://127.0.0.1:4181");
  await p.click("#continue");

  await p.waitForFunction(
    () => document.body.classList.contains("opening") === false,
  );
  await p.evaluate(
    () =>
      new Promise((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve(true))),
      ),
  );
  await p.screenshot({ path: "city54.png" });
  assert.deepEqual(errors, []);
} finally {
  await b.close();
}
