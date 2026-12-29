import assert from "node:assert/strict";
import { initializeApp, deleteApp } from "firebase/app";
import { getAuth, connectAuthEmulator, signInAnonymously } from "firebase/auth";
import {
  getFunctions,
  connectFunctionsEmulator,
  httpsCallable,
} from "firebase/functions";
import {
  getFirestore,
  connectFirestoreEmulator,
  getDoc,
  setDoc,
  doc,
} from "firebase/firestore";
const apps = [];
async function user(i) {
  const app = initializeApp(
    { apiKey: "demo", projectId: "demo-ciykent" },
    "p" + i,
  );
  apps.push(app);
  const auth = getAuth(app),
    fn = getFunctions(app, "europe-west1"),
    db = getFirestore(app);
  connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true });
  connectFunctionsEmulator(fn, "127.0.0.1", 5001);
  connectFirestoreEmulator(db, "127.0.0.1", 8080);
  const uid = (await signInAnonymously(auth)).user.uid;
  return { uid, db, call: httpsCallable(fn, "city") };
}
try {
  const players = await Promise.all(
    Array.from({ length: 11 }, (_, i) => user(i)),
  );
  const [a, b] = players;
  const { code } = (
    await a.call({ action: { type: "create", title: "Vadi", name: "Ada" } })
  ).data;
  const ref = (p) => doc(p.db, "towns", code);
  await assert.rejects(getDoc(ref(b)), { code: "permission-denied" });
  await assert.rejects(setDoc(ref(a), { state: "test" }), {
    code: "permission-denied",
  });
  for (let i = 1; i <= 9; i++)
    await players[i].call({ code, action: { type: "join", name: "P" + i } });
  await assert.rejects(
    players[10].call({ code, action: { type: "join", name: "X" } }),
    /full/,
  );
  const play = (p, type, seq = 1, x = 14, z = 1) =>
    p.call({
      code,
      seq,
      action: { type: "play", cmd: { type, turn: 0, at: { x, z } } },
    });
  const results = await Promise.allSettled([
    play(a, "house"),
    play(b, "house"),
  ]);
  assert.equal(results.filter((r) => r.status === "fulfilled").length, 1);
  const [winner, loser] = results[0].status === "fulfilled" ? [a, b] : [b, a];
  await assert.rejects(play(loser, "remove"), /owner/);
  const read = async () => JSON.parse((await getDoc(ref(a))).data().state);
  const r = await read();
  assert.equal(r.players[winner.uid].cash, 2900);
  assert.equal(r.players[loser.uid].cash, 3000);
  assert.equal(r.city.board["14,1"].owner, winner.uid);
  await play(winner, "fund", 2, 13, 0);
  const transfer = (to) =>
    winner.call({ code, seq: 3, action: { type: "pay", amount: 2000, to } });
  const both = await Promise.allSettled([
    transfer(loser.uid),
    transfer(players[3].uid),
  ]);
  assert.equal(both.filter((r) => r.status === "fulfilled").length, 1);
  assert.equal((await read()).players[winner.uid].cash, 600);
  console.log(
    "PASS rules, 10 players, 11th rejected, placement race, ownership, transfer race",
  );
} finally {
  await Promise.all(apps.map(deleteApp));
}
