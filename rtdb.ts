import { radial } from "./radial.ts";
import { initialize, founderGovernment } from "./government.ts";
import { boulevard } from "./boulevard.ts";
import { begin } from "./story.ts";
import { ref, get, onValue, update, type Database } from "firebase/database";
import { fresh, square, territory } from "./city.ts";
import { config } from "./config.ts";
import { createRoom, apply, type Room, type Action } from "./room.ts";

type Event = {
  n: number;
  uid: string;
  time: number;
  body: string;
  join: boolean;
};
function current(r: Room): Room {
  return r.city.legacy
    ? {
        ...r,
        city: { ...r.city, legacy: false, sides: square(territory(r.city)) },
      }
    : r;
}
function upgraded(room: Room) {
  const r = current(room);
  return r.city.routes
    ? r
    : {
        ...r,
        city: {
          ...r.city,
          seed: r.city.seed ?? 0,
          districts: true,
          routes: true,
        },
      };
}
export function step(before: Room | undefined, e: Event) {
  const { action, title, seq, v: recorded, seed } = JSON.parse(e.body);
  // Preserve the ground beneath buildings in existing rooms.
  const raw = recorded === 34 ? 33 : recorded;
  // Municipal orders from v31 count collected waste. Do not fill sites retroactively.
  const ledger =
    raw === 29 || raw === 30 || raw === 31 || raw === 32 || raw === 33
      ? 28
      : raw;
  const wire = ledger === 28 || ledger === 27 ? 26 : ledger;
  const protocol =
    wire === 26 ||
    wire === 25 ||
    wire === 24 ||
    wire === 23 ||
    wire === 22 ||
    wire === 21 ||
    wire === 20 ||
    wire === 19 ||
    wire === 18 ||
    wire === 17 ||
    wire === 16 ||
    wire === 15 ||
    wire === 14
      ? 13
      : wire;
  // Landscape commands use the same ledger rules but require the new renderer and simulation.
  const version =
    protocol === 13 || protocol === 12 || protocol === 11 ? 10 : protocol;
  if (
    !Number.isFinite(e.time) ||
    !Number.isSafeInteger(e.n) ||
    e.n < 0 ||
    typeof e.uid !== "string" ||
    !e.uid ||
    Object.hasOwn(Object.prototype, e.uid)
  )
    throw Error("invalid");
  if (before?.strictLedger && version !== 10) throw Error("stale");
  if (
    version === 10 &&
    (!Number.isSafeInteger(seq) ||
      seq < 1 ||
      (e.join && before && Object.hasOwn(before.players, e.uid)))
  )
    throw Error("invalid");
  const v = version === 9 || version === 10 ? 8 : version;
  if (e.join !== (action.type === "join")) throw Error("invalid");
  if (!before) {
    if (!e.join || e.n !== 0) throw Error("code");
    const first = createRoom(title, e.uid, action.name, e.time);
    if (v === 3 || v === 4 || v === 5 || v === 6 || v === 7 || v === 8) {
      first.city = fresh(Number.isSafeInteger(seed) && seed > 0 ? seed : 1);
      first.city.districts = v >= 4;
      first.city.routes = v >= 5;
      first.city.multiLot = v >= 7;
    } else if (v !== 2) {
      first.city.legacy = true;
      first.city.sides = undefined;
      first.players[e.uid].cash = config.legacyCash;
    }
    if (!first.city.legacy && v !== 6 && v !== 7 && v !== 8)
      first.players[e.uid].cash = config.previousCash;
    first.city.legacyRadius = v !== 8;
    first.city.singleUndo = version !== 9 && version !== 10;
    first.city.jobs = protocol === 12 || protocol === 13;
    first.city.production = protocol === 13;
    first.strictLedger = version === 10;
    if (wire === 26 || wire === 24 || wire === 25)
      first.city = begin(first.city, true);
    if (
      (wire === 26 || wire === 24 || wire === 25) &&
      action.boulevard === true
    )
      first.city =
        raw === 32 || raw === 33 ? radial(first.city,raw===33?action.capacity:8,recorded===34) : boulevard(first.city);
    if (wire === 26 || wire === 25) {
      first.protectLinks = true;
      if (first.city.boulevard) first.city.localRates = {};
    }
    if (wire === 26 && first.city.boulevard) first.city.competition = {};
    if (ledger === 28) first.city.steady = raw === 28 ? true : 2;
    if (raw === 30 || raw === 32 || raw === 33)
      first.players[e.uid].cash = first.city.purse = config.openingCash;
    if (ledger === 27 || ledger === 28) first.city = initialize(first.city);
    if (raw === 33) first.city = founderGovernment(first.city, first.host);
    return first;
  }
  // The city reducer returns immutable boards. Copy only the mutable wallet and log data.
  const r = {
    ...before,
    players: structuredClone(before.players),
    log: before.log.slice(),
  };
  if (v === 2 || v === 3) r.city = current(r).city;
  if (v === 3 && r.city.seed === undefined) r.city = { ...r.city, seed: 0 };
  if (v === 4 && !r.city.districts)
    r.city = { ...upgraded(r).city, routes: false };
  if (v === 5 || v === 6 || v === 7 || v === 8) r.city = upgraded(r).city;
  if (v === 7 && !r.city.multiLot) r.city = { ...r.city, multiLot: true };
  if (v === 8 && (!r.city.multiLot || r.city.legacyRadius))
    r.city = { ...r.city, multiLot: true, legacyRadius: false };
  if (version === 10) r.strictLedger = true;
  if ((version === 9 || version === 10) && r.city.singleUndo)
    r.city = { ...r.city, singleUndo: false };
  if (protocol === 13 && !r.city.production)
    r.city = { ...r.city, jobs: true, production: true };
  if (protocol === 12 && !r.city.jobs) r.city = { ...r.city, jobs: true };
  if ((wire === 26 || wire === 25) && !r.protectLinks) {
    r.protectLinks = true;
    if (r.city.boulevard) r.city = { ...r.city, localRates: {} };
    r.rev++;
  }
  if (wire === 26 && r.city.boulevard && !r.city.competition) {
    r.city = { ...r.city, competition: {} };
    r.rev++;
  }
  if ((wire === 26 || wire === 25 || wire === 24) && !r.city.story)
    r.city = begin(r.city);
  if (ledger === 28 && !r.city.steady) {
    r.city = { ...r.city, steady: true };
    r.rev++;
  }
  if ((ledger === 27 || ledger === 28) && r.city.boulevard && !r.city.gov) {
    r.city = initialize(r.city);
    r.rev++;
  }
  if (raw === 33) r.city = founderGovernment(r.city, r.host);
  const changed = apply(
    r,
    e.uid,
    action,
    e.time,
    seq,
    raw !== 31 && raw !== 32 && raw !== 33,
  );
  // Keep the original allocation when replaying historical joins.
  if (
    e.join &&
    !Object.hasOwn(before.players, e.uid) &&
    !r.city.legacy &&
    v !== 6 &&
    v !== 7 &&
    v !== 8
  )
    r.players[e.uid].cash = config.previousCash;
  return changed ? r : before;
}
// Returning members can inspect the new economy before the first new event.
function liveView(room: Room) {
  const upgradedRoom = upgraded(room);
  const current = {
    ...upgradedRoom,
    city: initialize({
      ...upgradedRoom.city,
      steady: upgradedRoom.city.steady || true,
    }),
  };
  current.city = founderGovernment(current.city, current.host);
  return current.city.boulevard && !current.city.competition
    ? {
        ...current,
        city: {
          ...current.city,
          localRates: current.city.localRates ?? {},
          competition: {},
        },
      }
    : current;
}
// Keep ordered replay deterministic while giving input and paint a turn.
export async function loadHistory(orders:Record<string,Event>,sliceMs=6){
  let room:Room|undefined, next=0, start=performance.now();
  while(orders["e"+next]){
    try { room=step(room,orders["e"+next]); }
    catch { if(!next)throw Error("code"); }
    next++;
    if(orders["e"+next] && performance.now()-start>=sliceMs){
      await new Promise<void>(resolve=>setTimeout(resolve,0));
      start=performance.now();
    }
  }
  return {room,next};
}

export function channel(db: Database, uid: string, code: string, restore: (orders:Record<string,Event>)=>ReturnType<typeof loadHistory> = loadHistory) {
  if (!/^[a-f0-9]{18}$/.test(code)) throw Error("code");
  const root = ref(db, "towns/" + code);
  let room: Room | undefined,
    n = 0,
    offset = 0,
    pending = false;
  let unsubscribe: (() => void) | undefined,
    handleError: ((e: Error) => void) | undefined;
  const order = (i: number) => ref(db, "towns/" + code + "/orders/e" + i);
  // Orders are contiguous and immutable. Subscribe only to the next slot,
  // including after reconnect. Ignore speculative local events until acknowledgement.
  function watch() {
    unsubscribe?.();
    if (!handleError) return;
    const index = n;
    unsubscribe = onValue(
      order(index),
      (s) => {
        if (!s.exists()) return;
        queueMicrotask(() => {
          if (!handleError || pending || index !== n) return;
          replay({ ["e" + index]: s.val() });
          watch();
        });
      },
      handleError,
    );
  }
  let render: (r: Room) => void = () => {};
  const clock = () => Date.now() + offset;
  function replay(orders: Record<string, Event>) {
    const old = room;
    while (orders?.["e" + n]) {
      const event = orders["e" + n];
      try {
        room = step(room, event);
      } catch (e) {
        if (!n) throw Error("code");
      }
      n++;
    }
    if (room && room !== old) render(liveView(room));
  }
  async function refresh() {
    const orders=(await get(ref(db, "towns/" + code + "/orders"))).val();
    // Only initial history loading has no live listener or competing send.
    if(!n && !handleError && orders){
      const result=await restore(orders);
      room=result.room;
      n=result.next;
    }else replay(orders);
  }
  async function append(action: Action, title?: string) {
    if (pending) throw Error("stale");
    const join = action.type === "join",
      seq = (room?.players[uid]?.seq ?? 0) + 1;
    for (let tries = 0; tries < 12; tries++) {
      if (join && room?.players[uid]) return;
      const event: Event = {
        n,
        uid,
        time: clock(),
        join,
        body: JSON.stringify({
          action,
          title,
          seq,
          v:
            n === 0
              ? action.type === "join" && action.boulevard
                ? 34
                : 30
              : room?.city.boulevard
                ? 33
                : 28,
          seed:
            n === 0
              ? crypto.getRandomValues(new Uint32Array(1))[0] || 1
              : undefined,
        }),
      };
      const predicted = step(room, event);
      if (predicted === room) return;
      // Persist exactly the server-offset time used for validation. RTDB's
      // provisional serverTimestamp can differ between two pending writers.
      const patch: Record<string, unknown> = { ["orders/e" + n]: event };
      if (join) {
        patch["members/" + uid] = "e" + n;
        patch.size = Object.keys(room?.players ?? {}).length + 1;
      }
      pending = true;
      const expected = n;
      // Show our validated move immediately. Roll back below if it loses the slot.
      if (room && !join) render(liveView(predicted));
      let failure: unknown;
      try {
        await update(root, patch);
      } catch (e) {
        failure = e;
      } finally {
        pending = false;
      }
      // Only consume acknowledged writes. On a slot collision, replay the winner and validate again.
      if (!failure) {
        room = predicted;
        n = expected + 1;
        if (join) render(liveView(room));
        watch();
        return;
      }
      if (room && !join) render(liveView(room));
      // A rejected optimistic write may leave a cached null at this path.
      // Give the winning event time to arrive and stagger competing retries.
      await new Promise((resolve) =>
        setTimeout(
          resolve,
          20 + Math.random() * Math.min(160, 30 * (tries + 1)),
        ),
      );
      if (n !== expected) continue;
      const winner = await get(order(expected));
      if (n === expected && winner.exists())
        replay({ ["e" + expected]: winner.val() });
      if (n === expected || tries === 3) await refresh();
      watch();
      if (n === expected) throw Error("rules");
    }
    throw Error("stale");
  }
  return {
    clock,
    async enter(name: string, title?: string, boulevard = false,capacity?:number) {
      onValue(
        ref(db, ".info/serverTimeOffset"),
        (s) => {
          offset = s.val() ?? 0;
        },
        { onlyOnce: true },
      );
      await refresh();
      if ((title !== undefined) === !!room) throw Error("code");
      await append({ type: "join", name, boulevard,capacity }, title);
      if (!room?.players[uid]) throw Error("member");
    },
    send: append,
    listen(callback: (r: Room) => void, error: (e: Error) => void) {
      render = callback;
      if (room) render(liveView(room));
      const stopTime = onValue(ref(db, ".info/serverTimeOffset"), (s) => {
        offset = s.val() ?? 0;
      });
      handleError = error;
      watch();
      return () => {
        handleError = undefined;
        unsubscribe?.();
        stopTime();
        render = () => {};
      };
    },
  };
}
