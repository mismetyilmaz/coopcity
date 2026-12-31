import { quote } from "./incidents.ts";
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
    ["market", -9],
    ["ice", -10],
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
  await p.click("#catalog");
  await p.fill("#findLot", "Kafe");
  await p.click("#lot-cafe");
  const u = (760 / 12) * 0.78;
  let cuts;
  host.session.listen((r) => (cuts = ground(r.city)), console.error)();
  const y = (x, z) =>
    380 +
    (u * ((z + 7.5) * 45 - surface(x, z, cuts) * 40)) / Math.hypot(45, 40);
  await p.mouse.click(600 - 4 * u, y(11, -7));
  await p.waitForFunction(
    () => !document.querySelector("header small").textContent.includes("2.000"),
  );
  console.log("built");
  await p.goto("about:blank");
  const fresh = channel(host.db, host.uid, code);
  await fresh.enter("Ada");
  let city;
  fresh.listen((r) => (city = r.city), console.error)();
  const d = quote(city, host.uid, city.board["11,-7"], "cooler");
  assert.equal(d.block, undefined);
  await fresh.send(d.action);
  await p.setViewportSize({ width: 390, height: 844 });
  await p.goto("http://127.0.0.1:4181/?city=" + code);
  await p.fill("#nick", "Elif");
  await p.click("#join");
  await p.waitForSelector("#awayReport");
  console.log(await p.innerText("#awayReport"));
  assert.match(await p.innerText("#awayReport"), /Soğutucu/);
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  for (const app of apps) goOffline(getDatabase(app));
  await Promise.all(apps.map(deleteApp));
}
process.exit(0);
