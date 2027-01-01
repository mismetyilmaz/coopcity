import { surface } from "./world.ts";
import { ground } from "./city.ts";
for (const k of ["http_proxy", "https_proxy", "HTTP_PROXY", "HTTPS_PROXY"])
  delete process.env[k];
import assert from "node:assert/strict";
import { initializeApp, deleteApp } from "firebase/app";
import { getAuth, connectAuthEmulator, signInAnonymously } from "firebase/auth";
import {
  getDatabase,
  goOffline,
  connectDatabaseEmulator,
  ref,
  get,
} from "firebase/database";
import { channel } from "./rtdb.ts";
const apps = [],
  code = crypto.randomUUID().replaceAll("-", "").slice(0, 18);
async function user(i) {
  const app = initializeApp(
    {
      apiKey: "demo",
      projectId: "demo-ciykent",
      databaseURL: "https://demo-ciykent-default-rtdb.firebaseio.com",
    },
    "p" + i,
  );
  apps.push(app);
  const auth = getAuth(app),
    db = getDatabase(app);
  connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true });
  connectDatabaseEmulator(db, "127.0.0.1", 9000);
  const path = "towns/" + code;
  if (!i) await assert.rejects(get(ref(db, path)));
  const uid = (await signInAnonymously(auth)).user.uid;
  return { uid, db, path, session: channel(db, uid, code) };
}
import { chromium } from "playwright";

const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--enable-unsafe-swiftshader"],
});
const errors = [];
async function page(width, height, url) {
  const p = await browser.newPage({
    viewport: { width, height },
    hasTouch: true,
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
  const host = await user(0);
  await host.session.enter("Ada", "Güneş", true);
  await host.session.send({ type: "settle", slot: 4, name: "Çınarlı" });
  for (const [type, z] of [
    ["house", -8],
    ["house", -9],
    ["house", -10],
    ["fund", -11],
    ["bakery", -7],
  ])
    await host.session.send({
      type: "play",
      cmd: { type, at: { x: 9, z }, turn: 0 },
    });
  const p = await page(1200, 760, "http://127.0.0.1:4181/?city=" + code);
  await p.fill("#nick", "Elif");
  await p.click("#join");
  await p.click("#slot5");
  await p.fill("#lotName", "Kavaklı");
  await p.click("#lotJoin");
  await p.click("#online");
  for (const [i, target] of [
    [1, "#players"],
    [2, "#transfer"],
    [3, "#leave"],
    [0, "#government"],
  ]) {
    await p.click("#pane" + i);
    assert(await p.isVisible(target));
    assert.equal(await p.locator("[data-pane]:visible").count(), 1);
  }
  await p.click("#dismissOnline");
  await p.click("#catalog");
  await p.click("#unlocked");
  assert.equal(await p.locator(".lotCard button:disabled").count(), 0);
  await p.click("#unlocked");
  await p.fill("#findLot", "Kafe");
  assert(await p.isDisabled("#lot-cafe"));
  await p.fill("#findLot", "Ev");
  await p.click("#lot-house");
  const u = (760 / 12) * 0.78;
  let cuts;
  host.session.listen((r) => (cuts = ground(r.city)), console.error)();
  const y = (x, z) =>
    380 +
    (u * ((z + 7.5) * 45 - surface(x, z, cuts) * 40)) / Math.hypot(45, 40);
  for (const z of [-9, -10, -11]) {
    const old = await p.innerText("header small");
    await p.mouse.click(600 - 4 * u, y(11, z));
    await p.waitForFunction(
      (v) => document.querySelector("header small").innerText !== v,
      old,
    );
  }
  const donor = channel(host.db, host.uid, code);
  await donor.enter("Ada");
  let to;
  donor.listen(
    (r) => (to = Object.keys(r.players).find((id) => id !== host.uid)),
    console.error,
  )();
  await donor.send({ type: "pay", to, amount: 300 });
  await p.waitForFunction(() =>
    document.querySelector("header small").innerText.includes("2.000"),
  );
  await p.click("#catalog");
  await p.fill("#findLot", "Kafe");
  await p.click("#lot-cafe");
  await p.mouse.click(600 - 4 * u, y(11, -7));
  await p.waitForFunction(
    () => !document.querySelector("header small").textContent.includes("2.000"),
  );
  console.log("built");
  goOffline(host.db);
  await p.click("#catalog");
  await p.fill("#findLot", "Market");
  await p.click("#lot-market");
  console.log("market");
  const before = await p.innerText("header small");
  await p.mouse.click(600 - 4 * u, y(11, -8));
  await p.waitForFunction(
    (v) => document.querySelector("header small").innerText !== v,
    before,
    { timeout: 15000 },
  );
  console.log("second");
  await p.click('#move[data-cancel="true"]');
  await p.mouse.click(600 - 6 * u, y(9, -7));
  await p.waitForSelector("#propertyAction");
  assert.equal(await p.locator("#incident[open]").count(), 0);
  assert.match(await p.innerText(".metrics"), /Günlük kazanç/);
  for (const [width, height] of [
    [390, 844],
    [844, 390],
    [1200, 760],
  ]) {
    await p.setViewportSize({ width, height });
    await p.waitForTimeout(500);
    await p.screenshot({ path: "/tmp/card" + width + ".png" });
    assert(
      await p
        .locator("output")
        .evaluate((n) => n.scrollWidth <= n.clientWidth + 1),
    );
  }
  await p.click("#propertyAction");
  await p.waitForSelector("#incident[open]", { timeout: 40000 });
  console.log(await p.innerText("#incident"));
  assert.equal(await p.locator("#incident article").count(), 7);
  assert.match(await p.innerText("#scheme-festival"), /projeye/);
  for (const [width, height] of [
    [1200, 760],
    [390, 844],
    [844, 390],
  ]) {
    await p.setViewportSize({ width, height });
    await p
      .locator(
        "#scheme-" +
          (width === 390 ? "health" : width === 844 ? "festival" : "party"),
      )
      .scrollIntoViewIfNeeded();
    assert(
      await p
        .locator("#incident")
        .evaluate((n) => n.scrollWidth <= n.clientWidth + 1),
    );
    await p.screenshot({ path: "/tmp/event" + width + ".png" });
    console.log(width, "PASS");
  }
  await p.tap("#try-party");
  await p.tap("#confirmIncident");
  await p.waitForSelector("#incidentResult");
  console.log(await p.innerText("#incidentResult"));
  assert.match(await p.innerText("#incidentResult"), /Başar/);
  await p.tap("#closeIncident");
  await p.tap("#stats");
  await p.tap("#incidentLog");
  assert.match(await p.innerText("#incident"), /Ada/);
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  for (const app of apps) goOffline(getDatabase(app));
  await Promise.all(apps.map(deleteApp));
}
process.exit(0);
