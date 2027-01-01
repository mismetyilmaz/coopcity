import { chromium } from "playwright";
import assert from "node:assert/strict";
import { createServer } from "vite";

const browser = await chromium.launch({
  executablePath: process.env.CHROME || undefined,
  args: ["--enable-unsafe-swiftshader"],
});
const server = await createServer({ server: { host: "127.0.0.1" } });
try {
  await server.listen();
  const errors = [];
  for (const mobile of [true, false]) {
    const p = await browser.newPage({
      viewport: mobile ? { width: 390, height: 844 } : { width: 1280, height: 720 },
      hasTouch: mobile, isMobile: mobile,
    });
    p.setDefaultTimeout(120000);
    p.on("pageerror", e => errors.push(e));
    p.on("dialog", async d => { errors.push(d.message()); await d.dismiss(); });
    await p.goto(server.resolvedUrls.local[0]);
    await p.dispatchEvent("#newCity", "click");
    await p.fill("#soloTitle", "Çınar");
    await p.dispatchEvent("#startCity", "click");
    const btn = p.locator("#fullscreen");
    await btn.waitFor({ state: "attached" });
    assert.ok(await btn.isVisible());
    await p.evaluate(() => {
      const get = id => document.getElementById(id);
      const check = (ok, msg) => { if (!ok) throw Error(msg); };
      check(!get("cameraRail"), "rail");
      const order = Array.from(get("system").children, b => b.id);
      check(order[0] === "fullscreen" && order.at(-1) === "cameraMenu", order);
      const settings = get("cameraMenu");
      check(settings.ariaLabel === "Ayarlar", "settings");
      settings.click();
      const dialog = get("views");
      const audio = get("audio");
      check(dialog.open && dialog.contains(audio) && audio.offsetWidth, "audio");
      check(dialog.scrollWidth <= dialog.clientWidth + 1, "overflow");
      const label = audio.ariaLabel;
      audio.click();
      check(audio.ariaLabel !== label, "mute");
      get("closeViews").click();
      settings.click();
      check(audio === get("audio") && audio.ariaLabel !== label, "reopen");
      audio.click();
      check(audio.ariaLabel === label, "restore");
      get("help").click();
      const help = document.querySelector("dialog[open]:not(#views)");
      check(help, "help");
      help.close();
      get("closeViews").click();
    });
    console.log(mobile ? "mobile settings OK" : "desktop settings OK");
    if (mobile) {
      await btn.tap();
      await p.waitForFunction(() => document.fullscreenElement === document.documentElement);
      await p.waitForSelector('#fullscreen[aria-label="Tam ekrandan çık"]');
      console.log("portrait enter OK");
      await p.setViewportSize({ width: 844, height: 390 });
      await btn.tap();
      await p.waitForFunction(() => !document.fullscreenElement);
      await p.waitForSelector('#fullscreen[aria-label="Tam ekran"]');
      console.log("landscape exit OK");
      await btn.tap();
      await p.waitForFunction(() => !!document.fullscreenElement);
      await p.evaluate(() => document.exitFullscreen());
      await p.waitForSelector('#fullscreen[aria-label="Tam ekran"]');
      console.log("browser exit OK");
    }
    await p.close();
  }
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
  await server.close();
}
