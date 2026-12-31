for (const k of ["http_proxy", "https_proxy", "HTTP_PROXY", "HTTPS_PROXY"])
  delete process.env[k];
import assert from "node:assert/strict";
import { initializeApp, deleteApp } from "firebase/app";
import { getAuth, connectAuthEmulator, signInAnonymously } from "firebase/auth";
import {
  getDatabase,
  goOffline,
  goOnline,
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
import { quote } from "./incidents.ts";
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
  const b = await user(1);
  await b.session.enter("Elif");
  await b.session.send({ type: "settle", slot: 5, name: "Kavaklı" });
  for (const [type, z] of [
    ["cafe", -7],
    ["market", -8],
  ])
    await b.session.send({
      type: "play",
      cmd: { type, at: { x: 11, z }, turn: 0 },
    });
  const snapshot = (session) => {
    let value;
    session.listen((r) => (value = r), console.error)();
    return value;
  };
  const duplicate = channel(b.db, b.uid, code);
  await duplicate.enter("Elif");
  const before = snapshot(b.session);
  const { action } = quote(
    before.city,
    b.uid,
    before.city.board["9,-7"],
    "party",
  );
  goOffline(host.db);
  const results = await Promise.allSettled([
    duplicate.send(action),
    b.session.send(action),
  ]);
  const winner = results.findIndex((r) => r.status === "fulfilled");
  assert(winner >= 0);
  const live = snapshot([duplicate, b.session][winner]);
  goOnline(host.db);
  const reload = channel(host.db, host.uid, code);
  await reload.enter("Ada");
  const saved = snapshot(reload);
  assert.equal(saved.city.attempts.length, 1);
  assert.deepEqual(saved.city.attempts, live.city.attempts);
  assert.equal(
    saved.players[b.uid].cash,
    before.players[b.uid].cash - action.fee,
  );
  console.log(
    "Single charge & replay PASS",
    results.map((r) => r.status),
  );
} finally {
  for (const app of apps) goOffline(getDatabase(app));
  await Promise.all(apps.map(deleteApp));
}
process.exit(0);
