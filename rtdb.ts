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
  const { action, title, seq, v: version, seed } = JSON.parse(e.body);
  const v = version === 9 ? 8 : version;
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
    first.city.singleUndo = version !== 9;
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
  if (version === 9 && r.city.singleUndo)
    r.city = { ...r.city, singleUndo: false };
  const changed = apply(r, e.uid, action, e.time, seq);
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
export function channel(db: Database, uid: string, code: string) {
  if (!/^[a-f0-9]{18}$/.test(code)) throw Error("code");
  const root = ref(db, "towns/" + code);
  let room: Room | undefined,
    n = 0,
    offset = 0,
    pending = false;
  let buffered: Record<string, Event> | null = null;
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
    if (room && room !== old) render(upgraded(room));
  }
  async function refresh() {
    replay((await get(root)).child("orders").val());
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
          v: 9,
          seed:
            n === 0
              ? crypto.getRandomValues(new Uint32Array(1))[0] || 1
              : undefined,
        }),
      };
      if (step(room, event) === room) return;
      const patch: Record<string, unknown> = { ["orders/e" + n]: event };
      if (join) {
        patch["members/" + uid] = "e" + n;
        patch.size = Object.keys(room?.players ?? {}).length + 1;
      }
      pending = true;
      const expected = n;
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
        replay({ ["e" + expected]: event });
        if (buffered) replay(buffered);
        buffered = null;
        return;
      }
      buffered = null;
      await refresh();
      if (n === expected) throw Error("rules");
    }
    throw Error("stale");
  }
  return {
    clock,
    async enter(name: string, title?: string) {
      onValue(
        ref(db, ".info/serverTimeOffset"),
        (s) => {
          offset = s.val() ?? 0;
        },
        { onlyOnce: true },
      );
      await refresh();
      if ((title !== undefined) === !!room) throw Error("code");
      await append({ type: "join", name }, title);
      if (!room?.players[uid]) throw Error("member");
    },
    send: append,
    listen(callback: (r: Room) => void, error: (e: Error) => void) {
      render = callback;
      if (room) render(upgraded(room));
      onValue(ref(db, ".info/serverTimeOffset"), (s) => {
        offset = s.val() ?? 0;
      });
      return onValue(
        root,
        (s) => {
          const orders = s.child("orders").val();
          if (pending) buffered = orders;
          else replay(orders);
        },
        error,
      );
    },
  };
}
