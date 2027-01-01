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
    ["ice", -10],
    ["bakery", -7],
  ])
    await host.session.send({
      type: "play",
      cmd: { type, at: { x: 9, z }, turn: 0 },
    });
  await host.session.send({ type: "specialty", op: "choose", path: "bazaar" });
  await host.session.send({
    type: "specialty",
    op: "upgrade",
    path: "bazaar",
    at: { x: 9, z: -7 },
  });
  const p = await page(1200, 760, "http://127.0.0.1:4181/?city=" + code);
  await p.fill("#nick", "Elif");
  await p.click("#join");
  await p.click("#slot5");
  await p.fill("#lotName", "Kavaklı");
  await p.click("#lotJoin");
  let cuts;
  host.session.listen((r) => (cuts = ground(r.city)), console.error)();
  const unit = (760 / 12) * 0.78;
  for (const [kind, label, z] of [
    ["house", "Ev", -7],
    ["house", "Ev", -8],
    ["park", "Park", -9],
  ]) {
    await p.click("#catalog");
    await p.fill("#findLot", label);
    await p.click("#lot-" + kind);
    const before = await p.innerText("header small");
    await p.mouse.click(
      600 - 4 * unit,
      380 +
        (unit * ((z + 7.5) * 45 - surface(11, z, cuts) * 40)) /
          Math.hypot(45, 40),
    );
    await p.waitForFunction(
      (s) => document.querySelector("header small").innerText !== s,
      before,
    );
    await p.click('#move[data-cancel="true"]');
    console.log(kind, "built");
  }
  await p.click("#online");
  await p.click("#specialties summary");
  for (const [width, height] of [
    [1200, 760],
    [390, 844],
    [844, 390],
  ]) {
    await p.setViewportSize({ width, height });
    await p.locator("#choose-green").scrollIntoViewIfNeeded();
    assert(
      await p
        .locator("#coop")
        .evaluate((n) => n.scrollWidth <= n.clientWidth + 1),
    );
    await p.screenshot({ path: "/tmp/spec" + width + ".png" });
    console.log(width, "PASS");
  }
  await p.tap("#choose-green");
  await p.tap("#specConfirm");
  await p.tap("#upgrade-green");
  await p.tap("#specConfirm");
  await p.waitForSelector(
    "#specialties article button:has-text('Haritada gör')",
  );
  await p.tap("#specialties article button:has-text('Haritada gör')");
  await p.setViewportSize({ width: 1200, height: 760 });
  await p.screenshot({ path: "/tmp/spec-city.png" });
  const fresh = channel(host.db, host.uid, code);
  await fresh.enter("Ada");
  let city;
  fresh.listen((r) => (city = r.city), console.error)();
  assert.equal(city.board["11,-9"].signature, "green");
  assert.equal(city.board["9,-7"].signature, "bazaar");
  assert.deepEqual(errors, []);
  console.log("two specialties replay PASS");
} finally {
  await browser.close();
  for (const app of apps) goOffline(getDatabase(app));
  await Promise.all(apps.map(deleteApp));
}
process.exit(0);
