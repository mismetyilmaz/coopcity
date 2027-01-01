import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--enable-unsafe-swiftshader"],
});
const errors = [];
async function page(width, height, url) {
  const p = await browser.newPage({
    viewport: { width, height },
    hasTouch: width < 1000,
    isMobile: width < 1000,
    reducedMotion: "reduce",
  });
  p.setDefaultTimeout(80000);
  p.on("pageerror", (e) => {
    console.log(e);
    errors.push(e);
  });
  p.on("console", (m) => {
    if (m.type() === "error") console.log(m.text().slice(0, 200));
  });
  await p.route("**/firebase-config.json", (r) =>
    r.fulfill({
      json: {
        apiKey: "demo",
        projectId: "demo-ciykent",
        databaseURL: "https://demo-ciykent-default-rtdb.firebaseio.com",
        appId: "demo",
        authDomain: "demo-ciykent.firebaseapp.com",
      },
    }),
  );
  await p.goto(url);
  await p.waitForSelector("#coop.lobby");
  return p;
}
try {
  const a = await page(1200, 760, "http://127.0.0.1:4181/");
  await a.click("#multiplayer");
  await a.click("#hostCity");
  await a.fill("#nick", "Ada");
  await a.fill("#townTitle", "Kirazlı");
  await a.click("#create");
  await a.click("#pane1");
  await a.waitForSelector("#invite");
  console.log("created");
  const link = await a.inputValue("#invite");
  const b = await page(390, 844, link);
  assert.equal(await b.locator("#create,#townTitle,#joinCode").count(), 0);
  await b.fill("#nick", "Deniz");
  await b.screenshot({ path: "invite390.png" });
  await b.tap("#join");
  await b.waitForSelector("#pane0");
  await a.locator("#players").getByText("Deniz", { exact: false }).waitFor();
  await a.click("#pane0");
  console.log("joined");
  for (const page of [a, b])
    assert.equal(await page.locator("header small").textContent(), "🪙 2.000");

  await a.click("#jointMenu summary");
  await a.locator("#proposal-plaza").scrollIntoViewIfNeeded();
  await a.screenshot({ path: "projects1200.png" });
  await a.click("#proposal-plaza");
  const u = (760 / 12) * 0.65;
  await a.mouse.click(600 + 1.5 * u, 380 + 2.7 * 0.747 * u);
  await a.waitForSelector("#support");
  console.log("proposed");
  await b.tap("#jointMenu summary");
  await b.tap("#support");
  await a.waitForSelector("#give");
  await a.fill("#pledge", "700");
  await a.click("#give");
  await a.waitForSelector("#withdraw");
  await b.waitForFunction(
    () => document.querySelector("#council progress")?.value === 700,
  );
  await b.locator("#give").scrollIntoViewIfNeeded();
  await b.screenshot({ path: "projects390.png" });
  assert.equal(await b.inputValue("#pledge"), "500");
  await b.tap("#give");
  await a.getByText(/Şehir meydanı · Tamamlandı/).waitFor();
  console.log("built");
  await a.click("#dismissOnline");
  await a.screenshot({ path: "plaza1200.png" });
  await b.setViewportSize({ width: 844, height: 390 });
  await b.locator("#proposal-airport").scrollIntoViewIfNeeded();
  await b.screenshot({ path: "projects844.png" });
  await b.tap("#proposal-airport");
  await b.waitForSelector('#move[data-cancel="true"]');
  assert.deepEqual(errors, []);
  console.log("PASS 1200 390 844");
} finally {
  await browser.close();
}
