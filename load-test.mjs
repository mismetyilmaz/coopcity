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
try {
  const clients = await Promise.all(
    Array.from({ length: 10 }, (_, i) => user(i)),
  );
  const rooms = [],
    stops = [];
  for (let i = 0; i < clients.length; i++) {
    const session = clients[i].session;
    await session.enter("Kişi" + i, i ? undefined : "Göl");
    stops.push(
      session.listen(
        (r) => (rooms[i] = r),
        (e) => {
          throw e;
        },
      ),
    );
  }
  async function until(fn) {
    for (let i = 0; i < 500; i++) {
      if (fn()) return;
      await new Promise((r) => setTimeout(r, 20));
    }
    assert.fail("Eşitleme zaman aşımı");
  }
  await until(() => rooms.every((r) => Object.keys(r.players).length === 10));
  const start = performance.now();
  const race = await Promise.allSettled(
    clients.map(({ session }) =>
      session.send({
        type: "play",
        cmd: { type: "house", at: { x: 14, z: 1 }, turn: 0 },
      }),
    ),
  );
  assert.equal(race.filter((r) => r.status === "fulfilled").length, 1);
  for (let wave = 1; wave <= 3; wave++) {
    await Promise.all(
      clients.map(({ session }, i) =>
        session.send({ type: "chat", text: wave + "-" + i }),
      ),
    );
    await until(() => rooms.every((r) => r.log.length === wave * 10));
  }
  for (const r of rooms) {
    assert.equal(
      Object.values(r.players).reduce((n, p) => n + p.cash, 0),
      19900,
    );
    assert.equal(new Set(r.log.map((m) => m.text)).size, 30);
    assert.deepEqual(r, rooms[0]);
  }
  console.log(
    "PASS 10 clients, 1 placement, 30 messages, consistent state",
    Math.round(performance.now() - start),
    "ms",
  );
  stops.forEach((stop) => stop());
} finally {
  for (const app of apps) goOffline(getDatabase(app));
  await Promise.all(apps.map(deleteApp));
}
process.exit(0);
