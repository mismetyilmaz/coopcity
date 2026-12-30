import { chromium } from "playwright";
import assert from "node:assert/strict";
import { fresh } from "./city.ts";
import { start } from "./world.ts";
const b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const p = await b.newPage({ viewport: { width: 640, height: 480 } });
  await p.addInitScript(
    (save) => {
      localStorage.solo45 = JSON.stringify(save);
      const original = window.setInterval;
      window.setInterval = (fn, ms, ...args) => {
        if (ms === 30000) window.finishDay = fn;
        return original(fn, ms, ...args);
      };
    },
    { title: "Sahil", city: { ...fresh(21), day: 5 }, camera: start },
  );
  await p.goto("http://127.0.0.1:4177");
  await p.click("#continue", { timeout: 60000 });
  const days = await p.evaluate(() => {
    window.finishDay();
    return [
      JSON.parse(localStorage.history50)[0].save.city.day,
      JSON.parse(localStorage.solo45).city.day,
    ];
  });
  assert.deepEqual(days, [5, 6]);
  console.log("PASS", days);
} finally {
  await b.close();
}
