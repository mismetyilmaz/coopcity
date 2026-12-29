import { onCall, HttpsError } from "firebase-functions/v2/https";
import { initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { randomBytes } from "node:crypto";
import { apply, createRoom } from "../room.ts";
initializeApp();
const db = getFirestore();
export const city = onCall(
  { region: "europe-west1", maxInstances: 5 },
  async ({ auth, data }) => {
    if (!auth) throw new HttpsError("unauthenticated", "member");
    const uid = auth.uid,
      create = data?.action?.type === "create";
    const code = create ? randomBytes(9).toString("hex") : data?.code;
    if (typeof code !== "string" || !/^[a-f0-9]{18}$/.test(code))
      throw new HttpsError("invalid-argument", "code");
    const ref = db.collection("towns").doc(code);
    return db.runTransaction(async (tx) => {
      const snap = await tx.get(ref);
      if (create === snap.exists)
        throw new HttpsError("failed-precondition", "code");
      let room,
        write = true;
      try {
        const now = Date.now();
        if (create)
          room = createRoom(data.action.title, uid, data.action.name, now);
        else {
          room = JSON.parse(snap.get("state"));
          write = apply(room, uid, data.action, now, data.seq);
        }
      } catch (e) {
        throw new HttpsError("failed-precondition", e.message);
      }
      if (write)
        tx.set(ref, {
          members: Object.keys(room.players),
          state: JSON.stringify(room),
        });
      return { code, seq: room.players[uid].seq };
    });
  },
);
