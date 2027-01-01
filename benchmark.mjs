import { chromium } from "playwright";
import { fresh, execute } from "./city.ts";
import { budget } from "./economy.ts";
import { portable, restore } from "./archive.ts";
import fs from "fs";
const sample = JSON.parse(fs.readFileSync("public/yolcati.json"));
const small = execute(
  fresh(21),
  { type: "house", at: { x: 14, z: 1 }, turn: 0 },
  "local",
);
// Synthetic, fully connected stress fixture loaded through the portable save validator.
const large = { ...fresh(21), cash: 500000, peak: 10000 };
large.sides = { ...large.sides, north: 55, south: 55 };
for (let z = -48; z <= 48; z++)
  for (let x = 3; x <= 13; x++) {
    const kind =
      z % 3 === 0 || x === 4 || x === 9
        ? "road"
        : (x * 7 + z) % 5 === 0
          ? "market"
          : (x + z) % 2 === 0
            ? "family"
            : "house";
    large.board[x + "," + z] = {
      x,
      z,
      kind,
      level: 1,
      progress: 0,
      turn: z % 3 === 1 ? 2 : 0,
    };
  }
const b = await chromium.launch({
  executablePath: process.env.CHROME || undefined,
  args: ["--enable-unsafe-swiftshader"],
});
try {
  for (const [name, city] of Object.entries({
    small,
    medium: sample.city,
    kiyipark: JSON.parse(fs.readFileSync("public/kiyipark.json")).city,
    large,
  })) {
    const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
    p.setDefaultTimeout(60000);
    p.on("pageerror", console.error);
    const data = restore(
      portable({
        ...sample,
        city,
        camera: { ...sample.camera, x: name === "small" ? 14 : 6, scale: 1.15 },
      }),
    );
    console.log(
      name,
      Object.keys(city.board).length,
      budget(city.board, city.rate).people,
    );
    await p.addInitScript((s) => {
      localStorage.solo45 = JSON.stringify(s);
      localStorage.quality = "medium";
      let proto = WebGL2RenderingContext.prototype,
        orig = proto.clear;
      window.results = [];
      const bind = proto.bindFramebuffer;
      let target = null;
      proto.bindFramebuffer = function (t, v) {
        if (t !== this.READ_FRAMEBUFFER) target = v;
        return bind.call(this, t, v);
      };
      proto.clear = function (bits) {
        if (bits & this.COLOR_BUFFER_BIT && !target)
          window.results.push(performance.now());
        return orig.call(this, bits);
      };
    }, data);
    await p.goto(process.env.CITY_URL || "http://127.0.0.1:4187/");
    await p.click("#continue");
    await p.waitForSelector("#stats");
    await p.waitForTimeout(2500);
    await p.click("#cameraMenu");
    await p.click("#monitor");
    await p.click("#closeViews");
    await p.waitForTimeout(1200);
    await p.evaluate(() => (window.results = []));
    await p.keyboard.down("a");
    await p.waitForTimeout(2400);
    await p.keyboard.up("a");
    await p.keyboard.down("d");
    await p.waitForTimeout(2400);
    await p.keyboard.up("d");
    console.log(
      await p.evaluate(() => {
        const r = window.results,
          d = r
            .slice(1)
            .map((v, i) => v - r[i])
            .sort((a, b) => a - b);
        const gl = document.querySelector("canvas").getContext("webgl2");
        return {
          gpu: gl.getParameter(
            gl.getExtension("WEBGL_debug_renderer_info")
              .UNMASKED_RENDERER_WEBGL,
          ),
          frames: r.length,
          fps: (1000 * d.length) / (r.at(-1) - r[0]),
          p95: d[Math.floor(0.95 * d.length)],
          text: document.querySelector("#meter").textContent,
        };
      }),
    );
    await p.close();
  }
} finally {
  await b.close();
}
