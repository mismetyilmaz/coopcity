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
  set,
  get,
  remove,
  update,
} from "firebase/database";
import { site } from "./council.ts";
import { budget } from "./economy.ts";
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
  const host = await user(0),
    guest = await user(1);
  await host.session.enter("Ada", "Güneş", true);
  await guest.session.enter("Bora");
  const build = (u, type, x, z) =>
    u.session.send({ type: "play", cmd: { type, at: { x, z }, turn: 0 } });
  await host.session.send({ type: "settle", slot: 4, name: "Çınarlı" });
  await guest.session.send({ type: "settle", slot: 5, name: "Kavaklı" });
  await build(host, "house", 9, -8);
  await build(guest, "house", 11, -8);
  await build(host, "park", 9, -7);
  console.log("two households");
  const p = await page(1200, 760, "http://127.0.0.1:4181/?city=" + code);
  await p.fill("#nick", "Elif");
  await p.click("#join");
  await p.click("#slot6");
  await p.fill("#lotName", "Elmalı");
  await p.click("#lotJoin");
  await p.click("#stats");
  await p.click("#rate-low");
  await p.waitForSelector('#rate-low[aria-pressed="true"]');
  await p.click("#publicLedger summary");
  const ledger = await p.innerText("#publicLedger");
  console.log(ledger);
  for (const word of ["Çınarlı", "Kavaklı", "Ada", "Bora", "+3"])
    assert(ledger.includes(word));
  for (const [width, height] of [
    [1200, 760],
    [390, 844],
    [844, 390],
  ]) {
    await p.setViewportSize({ width, height });
    await p.locator("#publicLedger article").scrollIntoViewIfNeeded();
    await p.screenshot({ path: "grant" + width + ".png" });
    assert(
      await p.evaluate(() => {
        const n = document.querySelector("#panel");
        return n.scrollWidth <= n.clientWidth + 1;
      }),
    );
    if (width !== 1200) {
      const rate = width === 390 ? "high" : "normal";
      await p.tap("#rate-" + rate);
      await p.waitForSelector("#rate-" + rate + '[aria-pressed="true"]');
    }
    console.log(width, "PASS");
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  for (const app of apps) goOffline(getDatabase(app));
  await Promise.all(apps.map(deleteApp));
}
process.exit(0);
