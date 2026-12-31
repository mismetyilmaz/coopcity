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
  const a = await page(1200, 760, "http://127.0.0.1:4177/");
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
  await a.click("#dismissOnline");
  await b.tap("#dismissOnline");
  await b.tap("#chatButton");
  await b.fill("#message", "Selam 🌿");
  await b.tap("#chat button");
  await a.waitForSelector("#badge");
  await a.screenshot({ path: "unread42.png" });
  await a.click("#chatButton");
  assert(await a.locator("#badge").isHidden());
  await a.locator("#messages").getByText(/Selam/).waitFor();
  await b.screenshot({ path: "coop390.png" });
  await a.screenshot({ path: "coop1200.png" });
  await a.click("#dismissOnline");
  await a.click("#online");
  await b.tap("#dismissOnline");
  await b.tap("#online");
  await a.click("#pane2");
  await b.tap("#pane2");
  await a.click("#buildFund");
  const u = (760 / 12) * 0.65;
  await a.mouse.click(600 + 1.5 * u, 380 + 2.7 * 0.747 * u);
  await b.waitForSelector("#transfer");
  console.log("fund built");
  await b.selectOption("#recipient", { label: "Ada" });
  await b.fill("#amount", "123");
  await b.tap("#transfer button");
  await a
    .locator("small")
    .getByText(/1[.]823/)
    .waitFor();
  await b
    .locator("small")
    .getByText(/1[.]877/)
    .waitFor();
  console.log("paid");
  const copy = b.waitForEvent("download");
  await b.tap("#pane3");
  await b.tap("#soloCopy");
  const data = JSON.parse(
    await (
      await import("node:fs/promises")
    ).readFile(await (await copy).path(), "utf8"),
  );
  assert.equal(data.city.cash, 1877);
  assert(!JSON.stringify(data).includes("Deniz"));
  assert(Object.values(data.city.board).every((p) => !p.owner));
  await b.setViewportSize({ width: 844, height: 390 });
  await b.tap("#pane2");
  await b.locator("#transfer").scrollIntoViewIfNeeded();
  await b.screenshot({ path: "coop844.png" });
  await b.reload();
  await b.tap("#join");
  await b.waitForSelector("#pane0");
  assert.equal(await b.locator("#players>div").count(), 2);
  assert.deepEqual(errors, []);
  console.log("resume OK");
  await b.tap("#pane3");
  await b.tap("#leave");
  await b.tap("#multiplayer");
  await b.tap("#past");
  assert.match(await b.innerText("#visit0"), /Kirazlı/);
  await b.tap("#visit0");
  await b.tap("#join");
  await b.waitForSelector("#pane0");
  assert.equal(await b.innerText("header strong"), "Kirazlı");
  console.log("history OK");
} finally {
  for (const c of browser.contexts())
    for (const p of c.pages())
      console.log((await p.locator("body").innerText()).slice(-460));
  await browser.close();
}
