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
  const read = async () => {
    const x = channel(host.db, host.uid, code);
    await x.enter("Ada");
    let r;
    x.listen((s) => (r = s), console.error)();
    return { x, r };
  };
  const { x, r } = await read();
  const id = Object.keys(r.players).find((k) => k !== host.uid);
  await x.send({
    type: "gov",
    op: "vote",
    term: r.city.gov.term,
    candidate: id,
  });
  await p.click("#government summary");
  await p
    .locator('#government button[id^="elect-"]')
    .filter({ hasText: "Elif" })
    .click();
  await p.click("#govConfirm");
  await p.waitForSelector("#dump-north");
  console.log("mayor elected");
  for (const [width, height] of [
    [1200, 760],
    [390, 844],
    [844, 390],
  ]) {
    await p.setViewportSize({ width, height });
    await p.locator("#dump-north").scrollIntoViewIfNeeded();
    assert(
      await p
        .locator("#coop")
        .evaluate((n) => n.scrollWidth <= n.clientWidth + 1),
    );
    await p.screenshot({ path: "/tmp/gov" + width + ".png" });
    console.log(width, "PASS");
  }
  await p.tap("#dump-north");
  await p.tap("#govConfirm");
  await p.tap("#addTruck");
  await p.tap("#govConfirm");
  await p.waitForFunction(() =>
    document.querySelector("#government").innerText.includes("1 / 20"),
  );
  await p.setViewportSize({ width: 1200, height: 760 });
  await p.click("#visitHall");
  await p.click("#cameraMenu");
  for (let i = 0; i < 4; i++) await p.click("#plus");
  await p.click("#closeViews");
  await p.screenshot({ path: "/tmp/hall67.png" });
  await p.mouse.click(600, 380);
  await p.waitForSelector("#government[open] #visitDump");
  await p.click("#visitDump");
  await p.screenshot({ path: "/tmp/dump67.png" });
  await p.click("#cameraMenu");
  for (let i = 0; i < 8; i++) await p.click("#minus");
  await p.click("#closeViews");
  await p.screenshot({ path: "/tmp/zoom67.png" });
  const saved = (await read()).r.city.gov;
  assert.equal(saved.mayor, id);
  assert.equal(saved.site, "north");
  assert.equal(saved.trucks, 1);
  assert.deepEqual(errors, []);
  console.log("government replay PASS");
} finally {
  await browser.close();
  for (const app of apps) goOffline(getDatabase(app));
  await Promise.all(apps.map(deleteApp));
}
process.exit(0);
