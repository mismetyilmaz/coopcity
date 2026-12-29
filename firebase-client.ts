import { initializeApp } from "firebase/app";
import { getAuth, connectAuthEmulator, signInAnonymously } from "firebase/auth";
import {
  getFirestore,
  connectFirestoreEmulator,
  doc,
  collection,
  onSnapshot,
  setDoc,
  serverTimestamp,
} from "firebase/firestore";
import {
  getFunctions,
  connectFunctionsEmulator,
  httpsCallable,
} from "firebase/functions";
import type { Room, Action } from "./room";
import type { Point } from "./city";
export async function connect() {
  const settings = await fetch("./firebase-config.json", {
    cache: "no-store",
  }).then((r) => r.json());
  if (!settings.projectId || !settings.apiKey) throw Error("setup");
  const app = initializeApp(settings),
    auth = getAuth(app),
    db = getFirestore(app),
    fn = getFunctions(app, "europe-west1");
  if (
    settings.projectId === "demo-ciykent" &&
    ["127.0.0.1", "localhost"].includes(location.hostname)
  ) {
    connectAuthEmulator(auth, "http://127.0.0.1:9099", {
      disableWarnings: true,
    });
    connectFirestoreEmulator(db, "127.0.0.1", 8080);
    connectFunctionsEmulator(fn, "127.0.0.1", 5001);
  }
  await auth.authStateReady();
  const uid = (auth.currentUser ?? (await signInAnonymously(auth)).user).uid;
  const call = httpsCallable<unknown, { code: string; seq: number }>(
    fn,
    "city",
  );
  let code = "",
    seq = 0;
  return {
    uid,
    async enter(roomCode: string, title: string, name: string) {
      const result = await call({
        code: roomCode,
        action: { type: roomCode ? "join" : "create", title, name },
      });
      code = result.data.code;
      seq = result.data.seq;
      return code;
    },
    async send(action: Action) {
      const reply = await call({ code, seq: seq + 1, action });
      seq = Math.max(seq, reply.data.seq);
    },
    signal(p: Point, tool: string) {
      return setDoc(doc(db, "towns", code, "signals", uid), {
        x: p.x,
        z: p.z,
        tool,
        time: serverTimestamp(),
      });
    },
    listen(
      update: (r: Room) => void,
      signals: (id: string, p: Point, tool: string, time: number) => void,
      error: (e: Error) => void,
    ) {
      onSnapshot(
        doc(db, "towns", code),
        (snap) => {
          if (!snap.exists()) return;
          const r = JSON.parse(snap.data().state) as Room;
          seq = Math.max(seq, r.players[uid].seq);
          update(r);
        },
        error,
      );
      onSnapshot(
        collection(db, "towns", code, "signals"),
        (snap) => {
          for (const change of snap.docChanges()) {
            const d = change.doc.data();
            if (change.doc.id !== uid && d.time)
              signals(
                change.doc.id,
                { x: d.x, z: d.z },
                d.tool,
                d.time.toMillis(),
              );
          }
        },
        error,
      );
    },
  };
}
