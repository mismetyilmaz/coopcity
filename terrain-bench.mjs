import { chromium } from "playwright";
import { createServer } from "vite";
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
    console.log(
      await page.evaluate(async () => {
        const { landscape } = await import("/terrain.ts");
        const { Scene } =
          await import("/node_modules/three/build/three.module.js");
        const scene = new Scene(),
          land = landscape(scene, innerWidth < 500);
        land.clearLots(
          new Set(),
          Object.assign([{ hub: true, x: 10, z: 0, openRivers: true }], {
            seed: 17,
          }),
        );
        const unit =
          Math.max(
            innerWidth / 23,
            innerHeight / 16,
            Math.min(innerWidth, innerHeight) / 12,
          ) * 0.65;
        const times = [];
        const move = (i) =>
          land.focus(
            i * 0.65,
            Math.sin(i * 0.035) * 21,
            innerWidth / (2 * unit),
            innerHeight / (2 * unit),
            i * 0.07,
            true,
          );
        move(0);
        for (let n = 0; n < 100 && land.pending; n++) move(0);
        for (let i = 1; i <= 400; i++) {
          const start = performance.now();
          move(200 - Math.abs(200 - i));
          times.push(performance.now() - start);
        }
        // Verify a jump, rotation and grid heights outside the timed loop.
        land.setGrid(true);
        const settle = (angle) => land.focus(-77, 38, 12, 9, angle, true);
        settle(0);
        for (let n = 0; n < 100 && land.pending; n++) settle(0);
        if (land.pending || settle(Math.PI))
          throw Error("Terrain did not settle");
        const grids = scene.children.filter((m) => m.isLineSegments);
        if (!grids.length || !grids.every((g) => g.visible))
          throw Error("Grid missing");
        const { surface } = await import("/world.ts");
        const cuts = Object.assign(
          [{ hub: true, x: 10, z: 0, openRivers: true }],
          { seed: 17 },
        );
        for (const grid of grids) {
          const v = grid.geometry.attributes.position;
          for (let i = 0; i < v.count; i += 67) {
            if (
              Math.abs(
                v.getY(i) - surface(v.getX(i), v.getZ(i), cuts) - 0.018,
              ) > 0.0001
            )
              throw Error("Misaligned grid");
          }
        }
        times.sort((a, b) => a - b);
        return {
          width: innerWidth,
          p95: times[379],
          p99: times[395],
          max: times.at(-1),
          over16: times.filter((t) => t > 16.67).length,
          total: times.reduce((a, b) => a + b, 0),
        };
      }),
    );
    await page.close();
  }
} finally {
  await browser.close();
  await server.close();
}
