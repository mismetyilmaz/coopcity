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
  await a.session.enter("Ada", "Vadi");
  console.log("created");
  for (let i = 1; i <= 9; i++) await players[i].session.enter("P" + i);
  await assert.rejects(players[10].session.enter("X"), /full/);
  console.log("10 players");
  const root = ref(b.db, b.path);
  await assert.rejects(remove(root));
  await assert.rejects(set(ref(b.db, b.path + "/orders/e0/body"), "fake"));
  await assert.rejects(
    set(ref(b.db, b.path + "/orders/e10"), {
      n: 10,
      uid: a.uid,
      time: Date.now(),
      join: false,
      body: "{}",
    }),
  );
  await assert.rejects(
    set(ref(b.db, b.path + "/players/" + a.uid + "/cash"), 9000),
  );
  await assert.rejects(
    update(root, { size: 11, ["members/" + players[10].uid]: "e10" }),
  );
  await assert.rejects(get(ref(a.db, "towns")));
  const play = (p, type, x = 14, z = 1) =>
    p.session.send({ type: "play", cmd: { type, turn: 0, at: { x, z } } });
  const results = await Promise.allSettled([
    play(a, "house"),
    play(b, "house"),
  ]);
  assert.equal(results.filter((r) => r.status === "fulfilled").length, 1);
  const [winner, loser] = results[0].status === "fulfilled" ? [a, b] : [b, a];
  await assert.rejects(play(loser, "remove"), /owner/);
  const from = { x: 14, z: 1 },
    at = { x: 13, z: 0 };
  const move = { type: "play", cmd: { type: "house", from, at, turn: 0 } };
  await assert.rejects(loser.session.send(move), /owner/);
  await winner.session.send(move);
  await play(winner, "house");
  await winner.session.send({
    type: "play",
    cmd: { type: "remove", at, batch: [at, from], turn: 0 },
  });
  const retry = channel(winner.db, winner.uid, code);
  await retry.enter("back");
  for (let i = 0; i < 3; i++)
    await retry.send({ type: "play", cmd: { type: "undo" } });
  winner.session = retry;
  await retry.send({
    type: "play",
    cmd: { type: "decor", decor: "cherry", turn: 0, at: { x: 13, z: 0 } },
  });
  const visitor = channel(loser.db, loser.uid, code);
  await visitor.enter("back");
  await assert.rejects(
    visitor.send({
      type: "play",
      cmd: { type: "remove", turn: 0, at: { x: 13, z: 0 } },
    }),
    /owner/,
  );
  await retry.send({ type: "play", cmd: { type: "undo" } });
  await retry.send({
    type: "play",
    cmd: { type: "grade", sculpt: "lake", at: { x: 5, z: 0 }, turn: 0 },
  });
  await retry.send({ type: "play", cmd: { type: "undo" } });
  await play(winner, "fund", 13, 0);
  const twin = channel(winner.db, winner.uid, code);
  await twin.enter("back");
  const both = await Promise.allSettled([
    winner.session.send({ type: "pay", to: loser.uid, amount: 1590 }),
    twin.send({ type: "pay", to: players[3].uid, amount: 1590 }),
  ]);
  assert.equal(both.filter((r) => r.status === "fulfilled").length, 1);
  const fresh = channel(loser.db, loser.uid, code);
  await fresh.enter("back");
  let state;
  const stop = fresh.listen((r) => (state = r), console.error);
  assert.equal(state.players[winner.uid].cash, 10);
  assert.equal(state.city.board["14,1"].owner, winner.uid);
  const data = (await get(root)).val();
  const size = (value) => Buffer.byteLength(JSON.stringify(value));
  console.log(
    "Room bytes",
    size(data),
    "orders",
    size(data.orders),
    "last event",
    size(data.orders["e" + (Object.keys(data.orders).length - 1)]),
  );
  await winner.session.send({ type: "chat", text: "Merhaba" });
  for (let i = 0; i < 100 && state.log.at(-1)?.text !== "Merhaba"; i++)
    await new Promise((resolve) => setTimeout(resolve, 30));
  assert.equal(state.log.at(-1)?.text, "Merhaba");
  assert.equal(state.city.jobs, true);
  const id = state.city.board["14,1"].family;
  assert(Number.isInteger(id));
  await fresh.send({
    type: "play",
    cmd: { type: "market", at: { x: 14, z: -2 }, turn: 0 },
  });
  const before53 = channel(winner.db, winner.uid, code);
  await before53.enter("back");
  const close53 = before53.listen(({ city }) => {
    const market = city.board["14,-2"];
    const ledger = budget(
      city.board,
      city.rate,
      loser.uid,
      false,
      true,
      true,
      false,
      city.jobs,
      city.production,
    );
    assert.equal(ledger.commerce.records.get(market).clients, 0);
    assert.equal(ledger.gross, 0);
    assert.equal(ledger.houses.get(city.board["14,1"]).work, 5);
  }, console.error);
  close53();
  await fresh.send({
    type: "play",
    cmd: { type: "house", at: { x: 13, z: -1 }, turn: 0 },
  });
  const visitor52 = channel(winner.db, winner.uid, code);
  await visitor52.enter("back");
  const off52 = visitor52.listen(({ city }) => {
    const house = city.board["14,1"];
    assert.equal(house.family, id);
    const b = budget(
      city.board,
      city.rate,
      winner.uid,
      false,
      true,
      true,
      false,
      city.jobs,
      city.production,
    );
    assert.equal(city.production, true);
    assert.equal(b.commerce.records.get(city.board["14,-2"]).income, 8);
    assert.equal(b.labor.jobs.get(house)[0].owner, loser.uid);
    assert.equal(b.houses.get(house).work, 3);
  }, console.error);
  off52();
  console.log("PASS employment and family replay");
  const joinAgain = async (p) => {
    const session = channel(p.db, p.uid, code);
    await session.enter("return");
    return session;
  };
  const send54 = async (p, action) =>
    (await joinAgain(p)).send({ type: "civic", ...action });
  const at54 = Array.from({ length: 38 }, (_, i) => ({ x: i - 25, z: 4 })).find(
    (at) => !site(state.city, "bridge", at).error,
  );
  assert(at54);
  await send54(players[2], { op: "propose", kind: "bridge", at: at54 });
  for (const p of players.slice(3, 8))
    await send54(p, { op: "vote", id: 1, yes: true });
  await send54(players[2], { op: "give", id: 1, amount: 1400 });
  const racers = await Promise.all(players.slice(3, 5).map(joinAgain));
  const last = await Promise.allSettled(
    racers.map((s) =>
      s.send({ type: "civic", op: "give", id: 1, amount: 1000 }),
    ),
  );
  assert.equal(last.filter((x) => x.status === "fulfilled").length, 1);
  const observer = await joinAgain(players[8]);
  let snapshot;
  const done = observer.listen((r) => (snapshot = r), console.error);
  assert.equal(snapshot.council.projects[0].state, "built");
  assert.equal(snapshot.city.board[at54.x + "," + at54.z].shared, true);
  assert.equal(
    Object.values(snapshot.council.projects[0].paid).reduce((s, x) => s + x, 0),
    2400,
  );
  done();
  await send54(players[5], { op: "claim", at: { x: 11, z: 4 } });
  await send54(players[5], {
    op: "offer",
    at: { x: 11, z: 4 },
    mode: "land",
    amount: 120,
    buyer: players[6].uid,
  });
  const twins = await Promise.all([
    joinAgain(players[6]),
    joinAgain(players[6]),
  ]);
  const accepted = await Promise.allSettled(
    twins.map((s) => s.send({ type: "civic", op: "accept", id: 2 })),
  );
  assert.equal(accepted.filter((x) => x.status === "fulfilled").length, 1);
  const after = await joinAgain(players[7]);
  const end54 = after.listen((r) => (snapshot = r), console.error);
  assert.equal(snapshot.players[players[6].uid].cash, 1880);
  assert.equal(snapshot.players[players[5].uid].cash, 2020);
  assert.equal(snapshot.council.plots["11,4"], players[6].uid);
  end54();
  const editors = await Promise.all([
    joinAgain(players[4]),
    joinAgain(players[5]),
  ]);
  const results55 = await Promise.allSettled(
    editors.map((editor, i) =>
      editor.send({
        type: "play",
        cmd: {
          type: "ward",
          id: 0,
          mode: "create",
          name: i ? "Sahil" : "Kıyı",
          a: { x: 1, z: 1 },
          b: { x: 6, z: 4 },
        },
      }),
    ),
  );
  assert.equal(results55.filter((r) => r.status === "fulfilled").length, 1);
  const resumed = await joinAgain(players[8]);
  const end55 = resumed.listen((r) => (snapshot = r), console.error);
  assert.equal(snapshot.city.wards.length, 1);
  assert.equal(snapshot.city.wards[0].cells.length, 24);
  await assert.rejects(
    resumed.send({
      type: "play",
      cmd: { type: "ward", id: 1, mode: "delete" },
    }),
  );
  end55();
  const way = {
    type: "road",
    turn: 0,
    at: { x: 11, z: 3 },
    end: { x: 12, z: 3 },
    road: "street",
  };
  const upgrade = {
    type: "play",
    cmd: { ...way, road: "boulevard", widen: true },
  };
  await resumed.send({ type: "play", cmd: way });
  await assert.rejects((await joinAgain(players[9])).send(upgrade));
  await resumed.send(upgrade);
  const reload = await joinAgain(players[8]);
  const close56 = reload.listen((r) => (snapshot = r), console.error);
  assert.equal(snapshot.city.board["11,3"].road, "boulevard");
  await reload.send({ type: "play", cmd: { type: "undo" } });
  close56();
  const liftRoad = {
    ...way,
    at: { x: 5, z: 7 },
    end: { x: 12, z: 7 },
    lift: "raise",
  };
  await reload.send({ type: "play", cmd: liftRoad });
  const other = await joinAgain(players[9]);
  await assert.rejects(
    other.send({ type: "play", cmd: { ...liftRoad, lift: "dismantle" } }),
  );
  const back = await joinAgain(players[8]);
  const stopLift = back.listen((r) => (snapshot = r), console.error);
  assert.equal(snapshot.city.board["5,7"].span.x, 12);
  await back.send({ type: "play", cmd: { ...liftRoad, lift: "lower" } });
  await back.send({ type: "play", cmd: { type: "undo" } });
  stopLift();
  const tunnel = {
    ...liftRoad,
    at: { x: 5, z: 9 },
    end: { x: 13, z: 9 },
    lift: "bore",
  };
  await back.send({ type: "play", cmd: tunnel });
  const removeTunnel = { type: "play", cmd: { ...tunnel, lift: "unbore" } };
  await assert.rejects((await joinAgain(players[9])).send(removeTunnel));
  const tunnelVisitor = await joinAgain(players[8]);
  const endTunnel = tunnelVisitor.listen((r) => (snapshot = r), console.error);
  assert.equal(snapshot.city.board["5,9"].tunnel, true);
  await tunnelVisitor.send(removeTunnel);
  await tunnelVisitor.send({ type: "play", cmd: { type: "undo" } });
  endTunnel();
  const round = {
    type: "play",
    cmd: { type: "road", turn: 0, at: { x: 9, z: -6 }, alignment: "circle" },
  };
  const clients = await Promise.all([
    joinAgain(players[2]),
    joinAgain(players[9]),
  ]);
  const tries = await Promise.allSettled(clients.map((ch) => ch.send(round)));
  assert.equal(tries.filter((r) => r.status === "fulfilled").length, 1);
  const chosen = tries[0].status === "fulfilled" ? 0 : 1;
  await assert.rejects(
    clients[1 - chosen].send({
      type: "play",
      cmd: { type: "remove", turn: 0, at: round.cmd.at },
    }),
  );
  await clients[chosen].send({
    type: "play",
    cmd: {
      type: "road",
      turn: 0,
      at: { x: 9, z: -8 },
      end: { x: 13, z: -10 },
      alignment: "free",
    },
  });
  const restoreGraph = await joinAgain(players[1]);
  const stopGraph = restoreGraph.listen((r) => (snapshot = r), console.error);
  assert.equal(snapshot.city.board["9,-6"].decor, "fountain");
  assert.equal(snapshot.city.board["12,-9"].trace.z, -9.5);
  stopGraph();
  const greenCmd = (road, z, widen = false) => ({
    type: "play",
    cmd: { ...way, at: { x: 5, z }, end: { x: 11, z }, road, widen },
  });
  const gardener = await joinAgain(players[7]);
  await gardener.send(greenCmd("cycle", 12));
  await gardener.send(greenCmd("walkway", 13));
  await gardener.send(greenCmd("street", 14));
  await assert.rejects(
    (await joinAgain(players[1])).send(greenCmd("grove", 14, true)),
  );
  await gardener.send(greenCmd("grove", 14, true));
  await gardener.send(greenCmd("median", 15));
  const parkingAt = { x: 8, z: 16 };
  await gardener.send({
    type: "play",
    cmd: { type: "parking", at: parkingAt, turn: 0 },
  });
  const stopCmd = (bus) => ({
    type: "play",
    cmd: { type: "decor", decor: "stop", at: { x: 11, z: 16 }, turn: 0, bus },
  });
  await assert.rejects(gardener.send(stopCmd(9)));
  await gardener.send(stopCmd(3));
  const builder = await joinAgain(players[6]);
  const railBuild = (decor, x, z, end) => ({
    type: "play",
    cmd: { type: "decor", decor, at: { x, z }, end, turn: 0 },
  });
  await builder.send(railBuild("rail", 5, 10, { x: 10, z: 10 }));
  await builder.send(railBuild("depot", 5, 11));
  const conductor = await joinAgain(players[5]);
  await conductor.send(railBuild("depot", 10, 11));
  await assert.rejects(
    conductor.send({
      type: "play",
      cmd: { type: "remove", at: { x: 6, z: 10 }, turn: 0 },
    }),
  );
  const newView = await joinAgain(players[1]);
  await assert.rejects(
    newView.send({
      type: "play",
      cmd: { type: "remove", at: parkingAt, turn: 0 },
    }),
  );
  const finishWays = newView.listen((r) => (snapshot = r), console.error);
  assert.deepEqual(
    [12, 13, 14, 15].map((z) => snapshot.city.board["7," + z].road),
    ["cycle", "walkway", "grove", "median"],
  );
  assert.equal(snapshot.city.board["8,16"].kind, "parking");
  assert.equal(snapshot.city.board["11,16"].bus, 3);
  assert.equal(snapshot.city.board["11,16"].turn, 2);
  const { railNetwork } = await import("./rail.ts");
  assert.equal(railNetwork(snapshot.city.board).routes[0].stops.length, 2);
  console.log("PASS shared rail line, ownership and replay");
  finishWays();
  const storyCode = crypto.randomUUID().replaceAll("-", "").slice(0, 18);
  const session = (p) => channel(p.db, p.uid, storyCode);
  const author = session(a);
  await author.enter("Ada", "Yolçatı");
  const reader = session(b);
  await reader.enter("Bora");
  let cityRoom;
  const stopAuthor = author.listen((r) => (cityRoom = r), console.error);
  await author.send({
    type: "play",
    cmd: { type: "house", turn: 0, at: { x: 14, z: 1 } },
  });
  await author.send({
    type: "play",
    cmd: { type: "house", turn: 0, at: { x: 13, z: 0 } },
  });
  await new Promise((resolve) =>
    setTimeout(resolve, Math.max(0, cityRoom.clock + 30300 - author.clock())),
  );
  await Promise.allSettled([
    author.send({ type: "tick" }),
    reader.send({ type: "tick" }),
  ]);
  const loaded = session(b);
  await loaded.enter("Bora");
  const ended = loaded.listen((r) => (cityRoom = r), console.error);
  assert.equal(cityRoom.city.day, 2);
  assert.equal(cityRoom.city.story.paid[a.uid], 110);
  assert.equal(cityRoom.city.story.paid[b.uid], 60);
  stopAuthor();
  ended();
  console.log("PASS story concurrent day, private and shared awards, replay");
  console.log("PASS bus stop, invalid line rejection, replay");
  console.log("PASS urban paths, upgrade ownership and replay");
  console.log("PASS rotary race, ownership, diagonal replay");
  console.log("PASS tunnel, ownership, replay, refund, undo");
  console.log("PASS viaduct, replay, lower, undo and ownership");
  console.log("PASS widening, ownership, replay, undo");
  console.log("PASS neighborhood race, replay, ownership");
  console.log(
    "PASS civic contribution race, replay, duplicate sale acceptance",
  );
  stop();
  console.log(
    "PASS rules, membership, placement race, ownership, transfer race, replay",
  );
} finally {
  for (const app of apps) goOffline(getDatabase(app));
  await Promise.all(apps.map(deleteApp));
}
process.exit(0);
