import { chromium } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";
import { readdirSync } from "node:fs";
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
    page.on("pageerror", (e) => console.error(e));
    page.on("console", (m) => {
      if (m.type() === "error") console.error(m.text());
    });
    await page.route("**/bench.html", (r) =>
      r.fulfill({ contentType: "text/html", body: "<!doctype html>" }),
    );
    await page.goto(server.resolvedUrls.local[0] + "bench.html");
    const workerPath = readdirSync("dist/assets").find((x) =>
      x.startsWith("geometry-worker-"),
    );
    assert(workerPath);
    await page.route("**/compiled-worker.js", (r) =>
      r.fulfill({
        path: "dist/assets/" + workerPath,
        contentType: "application/javascript",
      }),
    );
    console.log(
      width,
      await page.evaluate(async () => {
        const { Scene } =
          await import("/node_modules/three/build/three.module.js");
        const { districts } = await import("/regions.ts");
        const { viewport } = await import("/graphics.ts");
        const native = window.Worker;
        let received = 0,
          instance;
        window.Worker = class extends native {
          constructor(url, opts) {
            super("/compiled-worker.js", opts);
            instance ??= this;
            this.addEventListener("message", () => received++);
            this.addEventListener("error", (e) => console.error(e.message));
          }
        };
        const a = new Scene(),
          b = new Scene(),
          stream = districts(a),
          sync = districts(b);
        sync.stopWorker();
        const board = {};
        for (let x = -200; x < 200; x++)
          for (let z = -200; z < 200; z++) {
            const kind =
              z % 3 === 0
                ? "road"
                : x % 13 === 0
                  ? "market"
                  : x % 11 === 0
                    ? "office"
                    : "house";
            board[x + "," + z] = { x, z, kind, turn: 0, progress: 0, level: 1 };
          }
        const cuts = Object.assign([{ x: 1, z: 0, sculpt: "lake" }], {
          seed: 17,
        });
        const reset = () => {
          for (const d of [stream, sync])
            d.reset({ ...board }, cuts, new Map());
        };
        reset();
        const view = (x) =>
          viewport(x, 0, innerWidth / 100, innerHeight / 100, 0.35);
        stream.display(view(-12), false);
        delete board["-12,0"];
        reset();
        const fingerprint = (scene) => {
          const list = [];
          scene.traverse((m) => {
            if (!m.isMesh) return;
            let h = 1;
            for (const attr of [
              m.instanceMatrix,
              m.instanceColor,
              ...Object.values(m.geometry.attributes),
              m.geometry.index,
            ])
              if (attr) {
                for (const byte of new Uint8Array(attr.array.buffer))
                  h = Math.imul(h ^ byte, 16777619);
              }
            list.push(h);
          });
          return list.sort().join();
        };
        const wait = () => new Promise((r) => setTimeout(r, 4));
        const timings = [];
        for (const [x, lod] of [
          [-12, 0],
          [114, 1],
          [-106, 2],
        ]) {
          const args = [view(x), lod > 0, lod === 2];
          for (const d of [stream, sync]) {
            let cost = 0,
              n = 0;
            do {
              if (++n > 1000) throw Error("queue stalled");
              const t = performance.now();
              d.display(...args);
              cost += performance.now() - t;
              if (d.late && d === stream) await wait();
            } while (d.late);
            timings.push(Math.round(cost));
          }
          if (!stream.workerActive || !received)
            throw Error("worker unavailable");
          if (!fingerprint(a) || fingerprint(a) !== fingerprint(b))
            throw Error(
              "geometry mismatch " +
                lod +
                " " +
                a.children.length +
                " " +
                b.children.length,
            );
        }
        stream.invalidate();
        stream.display(view(5), true);
        instance.dispatchEvent(new Event("messageerror"));
        if (stream.workerActive) throw Error("expected fallback");
        for (const d of [stream, sync]) {
          let n = 0;
          do {
            if (++n > 300) throw Error("stalled fallback");
            d.display(view(5), true);
          } while (d.late);
        }
        if (fingerprint(a) !== fingerprint(b)) throw Error("fallback mismatch");
        stream.stopWorker();
        window.Worker = native;
        return { received, timings };
      }),
    );
    await page.close();
  }
} finally {
  await browser.close();
  await server.close();
}
