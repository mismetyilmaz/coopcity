import { chromium } from "playwright";
import { fresh, ground } from "./city.ts";
import { start, tile } from "./world.ts";
import assert from "node:assert/strict";
const city = fresh(21);
city.sides.west = 54;
const cuts = ground(city);
for (let z = -12; z <= 12; z += 3)
  for (let x = -51; x <= 13; x++) {
    const water = tile(x, z, cuts).water;
    city.board[x + "," + z] = {
      x,
      z,
      kind: water ? "bridge" : "road",
      turn: 0,
      level: 1,
      progress: 0,
      ...(water ? { axis: "x" } : { road: "street" }),
    };
    for (const side of [-1, 1]) {
      const y = z + side;
      if (!water && !tile(x, y, cuts).water)
        city.board[x + "," + y] = {
          x,
          z: y,
          level: 1,
          progress: 0,
          kind: "house",
          turn: side === 1 ? 2 : 0,
        };
    }
  }
console.log(Object.keys(city.board).length, "pieces");
const browser = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--enable-unsafe-swiftshader", "--enable-precise-memory-info"],
});
try {
  const p = await browser.newPage({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    reducedMotion: "reduce",
  });
  const errors = [];
  p.on("pageerror", (e) => {
    errors.push(e);
    console.log(e);
  });
  await p.addInitScript(
    ({ save, quality }) => {
      localStorage.solo45 = JSON.stringify(save);
      localStorage.removeItem("quality");
      window.tris = 0;
      for (const k of [
        "drawElementsInstanced",
        "drawElements",
        "drawArrays",
        "drawArraysInstanced",
      ]) {
        const proto = WebGL2RenderingContext.prototype,
          original = proto[k];
        proto[k] = function (...args) {
          if (args[0] === 4)
            window.tris +=
              (args[k.includes("Elements") ? 1 : 2] *
                (k.includes("Instanced") ? args.at(-1) : 1)) /
              3;
          return original.apply(this, args);
        };
      }
    },
    {
      save: {
        city,
        title: "Çamlık",
        camera: { ...start, x: -12, z: 0, scale: 0.65, angle: 0 },
      },
      quality: process.argv[3] || "medium",
    },
  );
  await p.goto("http://127.0.0.1:" + (process.argv[2] || 4180));
  await p.click("#continue", { timeout: 90000 });
  console.log(
    await p.evaluate(async () => {
      const frame = () => new Promise(requestAnimationFrame);
      await frame();
      await frame();
      const rotate = document.querySelector("#right");
      const click = () => rotate.click();
      click();
      await frame();
      window.tris = 0;
      const t = performance.now();
      for (let i = 0; i < 12; i++) {
        click();
        await frame();
      }

      return {
        fps: 12000 / (performance.now() - t),
        triangles: Math.round(window.tris / 12),
        heapMiB: performance.memory.usedJSHeapSize / 1048576,
      };
    }),
  );
  await p.screenshot({
    path: "/tmp/rotation" + process.argv[2] + (process.argv[3] || "") + ".png",
  });
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
