// CPU cost of building and reusing city geometry. No GPU or simulation time.
import { Scene } from "three";
import { districts } from "./regions.ts";
import { viewport } from "./graphics.ts";
const board = {};
for (let x = -50; x < 50; x++)
  for (let z = -50; z < 50; z++)
    board[x + "," + z] = {
      x,
      z,
      kind: z % 3 ? "house" : "road",
      turn: 0,
      level: 1,
      progress: 0,
    };
for (const [width, height] of [
  [390, 844],
  [1280, 720],
]) {
  const scene = new Scene(),
    layer = districts(scene);
  layer.reset(board, Object.assign([], { seed: 17 }), new Map());
  const times = [];
  const unit = Math.max(width / 23, height / 16, Math.min(width, height) / 12);
  for (let i = 0; i < 120 || layer.late; i++) {
    if (i > 500) throw Error("queue stalled");
    const angle = (Math.min(i, 119) * Math.PI) / 30,
      x = 12 * Math.sin(angle);
    const view = viewport(x, 0, width / (2 * unit), height / (2 * unit), angle);
    const t = performance.now();
    layer.display(view, true);
    if (!i) while (layer.late) layer.display(view, true);
    times.push(performance.now() - t);
  }
  const first = times.shift();
  times.sort((a, b) => a - b);
  console.log({
    width,
    first,
    p95: times[Math.floor(times.length * 0.95)],
    max: times.at(-1),
    over16: times.filter((t) => t > 16.67).length,
    frames: times.length,
  });
}
