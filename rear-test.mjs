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
  await a.click("#boulevard");
  await a.click("#create");
  await a.click("#pane1");
  await a.waitForSelector("#invite");
  console.log("created");
  const link = await a.inputValue("#invite");
  const b = await page(390, 844, link);
  assert.equal(await b.locator("#create,#townTitle,#joinCode").count(), 0);
  await b.fill("#nick", "Deniz");
  await b.screenshot({ path: "bInvite390.png" });
  await b.tap("#join");
  await b.waitForSelector("#pane0");
  await a.locator("#players").getByText("Deniz", { exact: false }).waitFor();
  await a.click("#pane0");
  console.log("joined");
  for (const page of [a, b])
    assert.equal(await page.locator("header small").textContent(), "🪙 2.000");

  await b.screenshot({ path: "lot390.png" });
  await a.screenshot({ path: "lot1200.png" });
  await a.click("#slot4");
  await a.fill("#lotName", "Çınarlı");
  await a.click("#lotJoin");
  await b.waitForSelector("#slot4:disabled");
  console.log("claimed");
  await b.tap("#slot5");
  await b.fill("#lotName", "Kavaklı");
  await b.screenshot({ path: "chosen390.png" });
  await b.tap("#lotJoin");
  await b.waitForSelector("#coop", { state: "hidden" });
  await a.screenshot({ path: "blvd1200.png" });
  await b.screenshot({ path: "blvd390.png" });
  await a.click("#expand-west");
  await a.screenshot({ path: "grow1200.png" });
  await a.click("#parcel button:first-of-type");
  await a.click("#online");
  await a.waitForFunction(() =>
    document.querySelector("#boulevardMap")?.textContent.includes("168 kare"),
  );
  await b.tap("#online");
  await b.tap("#rearGo");
  await b.tap("#expand-east");
  await b.screenshot({ path: "grow390.png" });
  await b.tap("#parcel button:first-of-type");
  await b.waitForFunction(() =>
    document.querySelector("header small")?.textContent.includes("1.750"),
  );
  console.log("purchased");
  await b.screenshot({ path: "east61.png" });
  await b.setViewportSize({ width: 844, height: 390 });
  await b.reload();
  await b.tap("#join");
  await b.waitForSelector("#pane0");
  await b
    .getByText(/Mahallem · Kavaklı/)
    .first()
    .waitFor();
  assert.match(await b.innerText("#boulevardMap"), /168 kare/);
  await b.tap("#rearGo");
  await b.tap("#expand-east");
  assert.match(await b.innerText("#parcel"), /400/);
  await b.screenshot({ path: "grow844.png" });
  await b.tap("#parcel button:last-of-type");
  await b.screenshot({ path: "blvd844.png" });
  assert.deepEqual(errors, []);
  console.log("PASS");
} finally {
  await browser.close();
}
