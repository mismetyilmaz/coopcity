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
try {
  const players = await Promise.all(
    Array.from({ length: 11 }, (_, i) => user(i)),
  );
  const [a, b] = players;
  await a.session.enter("Ada", "Vadi", true);
  console.log("created");
  for (let i = 1; i <= 9; i++) await players[i].session.enter("P" + i);
  await assert.rejects(players[10].session.enter("X"), /full/);
  console.log("10 players");

  const take = (player, slot) =>
    player.session.send({
      type: "settle",
      name: "Semt" + players.indexOf(player),
      slot,
    });
  const results = await Promise.allSettled([take(a, 4), take(b, 4)]);
  assert.equal(results.filter((r) => r.status === "fulfilled").length, 1);
  await take(results[0].status === "fulfilled" ? b : a, 5);
  for (let i = 2; i < 10; i++)
    await take(players[i], [0, 1, 2, 3, 6, 7, 8, 9][i - 2]);
  const east = results[0].status === "fulfilled" ? b : a;
  const purchase = { type: "grow", tier: 0, price: 250 };
  await east.session.send(purchase);
  await assert.rejects(east.session.send(purchase));
  const orders = (await get(ref(a.db, a.path + "/orders"))).val();
  const { step } = await import("./rtdb.ts");
  const r = Object.values(orders)
    .sort((a, b) => a.n - b.n)
    .reduce(step, undefined);
  assert.equal(r.city.wards.length, 10);
  assert.equal(new Set(r.city.wards.flatMap((w) => w.cells)).size, 1248);
  assert.equal(r.players[east.uid].cash, 1750);
  assert.equal(
    r.city.wards.find((w) => w.owner === east.uid).cells.length,
    168,
  );
  console.log("PASS race, 10 unique lots and replay");
} finally {
  for (const app of apps) goOffline(getDatabase(app));
  await Promise.all(apps.map(deleteApp));
}
process.exit(0);
