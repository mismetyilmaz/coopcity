import { chromium } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
const server = await createServer({ server: { hmr: false } });
const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
});
try {
  await server.listen();
  for (const [width, height] of [
    [390, 844],
    [1280, 720],
  ]) {
    const page = await browser.newPage({ viewport: { width, height } });
    await page.route("**/bench.html", (r) =>
      r.fulfill({ contentType: "text/html", body: "<!doctype html>" }),
    );
    await page.goto(server.resolvedUrls.local[0] + "bench.html");
    const result = await page.evaluate(async () => {
      const { restoreRoom } = await import("/history-loader.ts");
      const { loadHistory } = await import("/rtdb.ts");
      const actions = [
        { type: "join", name: "Ada", boulevard: true, capacity: 8 },
        { type: "settle", slot: 0, name: "Gül" },
        ...[18, 19, 20, 21].map((x) => ({
          type: "play",
          cmd: { type: x === 21 ? "cafe" : "house", at: { x, z: 1 }, turn: 0 },
        })),
        ...Array.from({ length: 20 }, (_, i) => ({
          type: "chat",
          text: "Selam " + i,
        })),
        { type: "tick" },
      ];
      const orders = Object.fromEntries(
        actions.map((action, n) => [
          "e" + n,
          {
            n,
            uid: "a",
            join: n === 0,
            time: action.type === "tick" ? 600000 : n,
            body: JSON.stringify({
              v: n ? 33 : 34,
              title: "Kent",
              seed: 17,
              seq: n || 1,
              action,
            }),
          },
        ]),
      );
      const expected = await loadHistory(orders, Infinity);
      let replied = false;
      window.Worker = class extends Worker {
        constructor(...args) {
          super(...args);
          this.addEventListener("message", (e) => {
            replied = !!e.data;
          });
        }
      };
      const actual = await restoreRoom(orders);
      window.Worker = undefined;
      const fallback = await restoreRoom(orders);
      return {
        replied,
        match: [actual, fallback].every(
          (r) => JSON.stringify(r) === JSON.stringify(expected),
        ),
        day: actual.room.city.day,
        seq: actual.room.players.a.seq,
      };
    });
    console.log(width, result);
    assert.deepEqual(result, { replied: true, match: true, day: 2, seq: 25 });
    await page.close();
  }
} finally {
  await browser.close();
  await server.close();
}
