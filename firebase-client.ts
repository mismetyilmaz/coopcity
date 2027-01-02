import {restoreRoom} from "./history-loader";
import { initializeApp } from "firebase/app";
import { getAuth, connectAuthEmulator, signInAnonymously } from "firebase/auth";
import {
  getDatabase,
  connectDatabaseEmulator,
  onValue,
  ref,
  onChildAdded,
  onChildChanged,
  onDisconnect,
  set,
  serverTimestamp,
  type DataSnapshot,
} from "firebase/database";
import { channel } from "./rtdb";
import type { Room, Action } from "./room";
import type { Point } from "./city";
// Keep transient cursors within the original RTDB coordinate range.
const pack = (x: number) => (20 * x) / (1 + Math.abs(x));
const unpack = (x: number) =>
  Math.abs(x) < 20 ? Math.round(x / (20 - Math.abs(x))) : 0;
export async function connect() {
  const settings = await fetch("./firebase-config.json", {
    cache: "no-store",
  }).then((r) => r.json());
  if (!settings.databaseURL || !settings.apiKey) throw Error("setup");
  const app = initializeApp(settings),
    auth = getAuth(app),
    db = getDatabase(app);
  if (
    settings.projectId === "demo-ciykent" &&
    ["127.0.0.1", "localhost"].includes(location.hostname)
  ) {
    connectAuthEmulator(auth, "http://127.0.0.1:9099", {
      disableWarnings: true,
    });
    connectDatabaseEmulator(db, "127.0.0.1", 9000);
  }
  await auth.authStateReady();
  const uid = (auth.currentUser ?? (await signInAnonymously(auth)).user).uid;
  let code = "",
    session: ReturnType<typeof channel>;
  return {
    uid,
    clock: () => session.clock(),
    async enter(
      roomCode: string,
      title: string,
      name: string,
      boulevard = false,capacity?:number,
    ) {
      code =
        roomCode ||
        Array.from(crypto.getRandomValues(new Uint8Array(9)), (b) =>
          b.toString(16).padStart(2, "0"),
        ).join("");
      session = channel(db, uid, code, restoreRoom);
      await session.enter(name, roomCode ? undefined : title, boulevard,capacity);
      return code;
    },
    send: (action: Action) => session.send(action),
    signal(p: Point, tool: string) {
      return set(ref(db, "signals/" + code + "/" + uid), {
        x: pack(p.x),
        z: pack(p.z),
        tool: "~" + tool,
        time: serverTimestamp(),
      });
    },
    listen(
      update: (r: Room) => void,
      signals: (id: string, p: Point, tool: string, time: number) => void,
      error: (e: Error) => void,
    ) {
      session.listen(update, error);
      const cursor = ref(db, "signals/" + code);
      function show(s: DataSnapshot) {
        const d = s.val();
        if (s.key && s.key !== uid && d?.time)
          signals(
            s.key,
            d.tool.startsWith("~")
              ? { x: unpack(d.x), z: unpack(d.z) }
              : { x: d.x, z: d.z },
            d.tool.replace(/^~/, ""),
            d.time - session.clock() + Date.now(),
          );
      }
      onChildAdded(cursor, show, error);
      onChildChanged(cursor, show, error);
      onValue(ref(db, ".info/connected"), (s) => {
        if (s.val())
          onDisconnect(ref(db, "signals/" + code + "/" + uid))
            .remove()
            .catch(error);
      });
    },
  };
}
