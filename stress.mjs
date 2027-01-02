// Run with node --expose-gc stress.mjs
import assert from "node:assert/strict";
import { Scene } from "three";
import { districts } from "./regions.ts";
import { viewport } from "./graphics.ts";
import { createHash } from "node:crypto";
assert(global.gc, "node --expose-gc stress.mjs");
function memory() {
  global.gc();
  const { heapUsed, arrayBuffers } = process.memoryUsage();
  return [heapUsed, arrayBuffers].map((v) => +(v / 1048576).toFixed(1));
}
function run(size, width, height) {
  const board = {},
    scene = new Scene(),
    layer = districts(scene);
  for (let x = -size / 2; x < size / 2; x++)
    for (let z = -size / 2; z < size / 2; z++)
      board[x + "," + z] = {
        x,
        z,
        kind: z % 3 ? "house" : "road",
        turn: 0,
        level: 1,
        progress: 0,
      };
  layer.reset(board, Object.assign([], { seed: 17 }), new Map());
  const times = [],
    mb = [],
    unit = Math.max(width / 23, height / 16, Math.min(width, height) / 12);
  let fingerprint;
  for (let lap = 0; lap < 3; lap++) {
    for (let i = 0; i <= 180; i++) {
      const angle = (i * Math.PI) / 90;
      const view = viewport(
        24 * Math.sin(angle),
        8 * Math.sin(2 * angle),
        width / (2 * unit),
        height / (2 * unit),
        angle,
      );
      const start = performance.now();
      layer.display(view, true);
      if (lap) times.push(performance.now() - start);
      if (i === 180) {
        for (let n = 0; layer.late; n++) {
          assert(n < 200);
          layer.display(view, true);
        }
        const hashes = [];
        scene.traverse((o) => {
          if (!o.isMesh) return;
          const h = createHash("sha256");
          for (const a of [
            o.instanceMatrix,
            o.instanceColor,
            ...Object.values(o.geometry.attributes),
            o.geometry.index,
          ])
            if (a) h.update(a.array);
          hashes.push(h.digest("hex"));
        });
        assert(hashes.length);
        const hash = createHash("sha256")
          .update(hashes.sort().join())
          .digest("hex");
        fingerprint ??= hash;
        assert.equal(hash, fingerprint);
      }
    }
    mb.push(memory());
  }
  times.sort((a, b) => a - b);
  console.log(
    JSON.stringify({
      width,
      size: size ** 2,
      p95: times[342],
      p99: times[356],
      over50: times.filter((t) => t > 50).length,
      mb,
      fingerprint,
    }),
  );
  return fingerprint;
}
for (const [w, h] of [
  [390, 844],
  [1280, 720],
])
  assert.equal(run(100, w, h), run(400, w, h));
