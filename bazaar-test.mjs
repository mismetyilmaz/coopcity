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
  const host = await user(0);
  await host.session.enter("Ada", "Güneş", true);
  await host.session.send({ type: "settle", slot: 4, name: "Çınarlı" });
  for (const [type, z] of [
    ["house", -8],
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
  await p.mouse.click(600 - 4 * u, 380 + 0.5 * u * 0.7474);
  await p.waitForFunction(
    () => !document.querySelector("header small").textContent.includes("2.000"),
  );
  console.log("built");
  await p.click("#stats");
  await p.click("#bazaar summary");
  const text = await p.innerText("#bazaar");
  console.log(text);
  for (const name of ["Kavaklı", "Elif", "Çınarlı", "Ada", "Rakip"])
    assert(text.includes(name));
  assert.equal(await p.locator("#bazaar .rates").count(), 1);
  for (const [width, height, price] of [
    [1200, 760, "low"],
    [390, 844, "high"],
    [844, 390, "normal"],
  ]) {
    await p.setViewportSize({ width, height });
    const selector = '#bazaar [data-price="' + price + '"]';
    if (width === 1200) await p.click(selector);
    else await p.tap(selector);
    await p.waitForSelector(selector + '[aria-pressed="true"]');
    await p.locator("#bazaar article").first().scrollIntoViewIfNeeded();
    const counts = await p
      .locator("#bazaar progress")
      .evaluateAll((bars) => bars.map((b) => b.value));
    assert.deepEqual(
      counts,
      price === "low" ? [3, 1] : price === "high" ? [1, 3] : [2, 2],
    );
    await p.screenshot({ path: "bazaar" + width + ".png" });
    assert(
      await p.evaluate(() => {
        const n = document.querySelector("#panel");
        return n.scrollWidth <= n.clientWidth + 1;
      }),
    );
    console.log(width, "PASS");
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  for (const app of apps) goOffline(getDatabase(app));
  await Promise.all(apps.map(deleteApp));
}
process.exit(0);
