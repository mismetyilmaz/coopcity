import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const p = await browser.newPage({
    viewport: { width: 1000, height: 600 },
    reducedMotion: "reduce",
  });
  p.setDefaultTimeout(75000);
  await p.goto("http://127.0.0.1:4173");
  await p.waitForSelector("#land");
  const pos = (y) => [
    500 + 50 * (0.842 * 5 + 0.54 * 8),
    300 + 50 * (0.747 * (0.54 * 5 - 0.842 * 8) - 0.664 * y),
  ];
  await p.mouse.click(...pos(1.5));
  await p.getByText("Tepe · 26 · 13", { exact: true }).waitFor();
  await p.click("#decor");
  await p.click("#green-terrain");
  await p.click("#grade");
  await p.mouse.click(...pos(1.5));
  assert.equal(await p.locator("small").innerText(), "🪙 2.980");
  await p.click("#move");
  await p.mouse.click(...pos(0));
  await p.getByText("Çayır · 26 · 13", { exact: true }).waitFor();
  await p.click("#undo");
  await p.mouse.click(...pos(1.5));
  await p.getByText("Tepe · 26 · 13", { exact: true }).waitFor();
  console.log("hill ok");
  const before = await p.screenshot();
  await p.emulateMedia({ reducedMotion: "no-preference" });
  await p.evaluate(
    () =>
      new Promise((resolve) =>
        requestAnimationFrame(() =>
          requestAnimationFrame(() => requestAnimationFrame(resolve)),
        ),
      ),
  );
  await p.emulateMedia({ reducedMotion: "reduce" });
  assert(!before.equals(await p.screenshot()));
  console.log("motion ok");
} finally {
  await browser.close();
}
