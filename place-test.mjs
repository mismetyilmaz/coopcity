import { chromium } from "playwright";
import assert from "node:assert/strict";
const b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const p = await b.newPage({
    viewport: { width: 1200, height: 760 },
    reducedMotion: "reduce",
  });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e));
  p.setDefaultTimeout(80000);
  await p.goto("http://127.0.0.1:4173");
  const click = (id) => p.click("#" + id);
  await click("newCity");
  await p.fill("#soloTitle", "Sahil");
  await click("startCity");
  await click("zoning");
  await click("catalog");
  await click("lot-house");
  const u = (760 / 12) * 0.65;
  await p.mouse.click(600 + 1.5 * u, 380 + 2.7 * 0.747 * u);
  await click("zoning");
  await click("catalog");
  await click("density-1");
  assert.match(await p.innerText("#lot-terrace"), /2×1/);
  await click("lot-terrace");
  const x = 600 - 1.5 * u,
    y = 380 + 2.7 * 0.747 * u;
  await p.mouse.move(x, y);
  await p.waitForFunction(() =>
    document.querySelector("output").innerText.includes("2×1"),
  );
  await p.mouse.click(x, y);
  assert.equal(
    await p.evaluate(
      () => JSON.parse(localStorage.solo45).city.board["14,-2"].plot.w,
    ),
    2,
  );
  assert.deepEqual(errors, []);
  console.log("PASS placement");
} finally {
  await b.close();
}
