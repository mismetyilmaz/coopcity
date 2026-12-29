import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const p = await browser.newPage({ viewport: { width: 1366, height: 768 } });
  await p.goto("http://127.0.0.1:4173");
  await p.click("#newCity");
  await p.fill("#soloTitle", "Bahar");
  await p.click("#startCity");
  await p.waitForSelector("#stats", { state: "attached" });
  const time = Date.now();
  await p.waitForFunction(
    () => document.querySelector("#stats").innerText.includes("Gün 2"),
    null,
    { timeout: 45000 },
  );
  console.log(Date.now() - time, await p.locator("#stats").innerText());
  await p.click("#catalog");
  await p.screenshot({ path: "catalog.png" });
  await p.locator(".heading button").click();
  await p.click("#stats");
  await p.screenshot({ path: "budget.png" });
  assert.equal(await p.locator("small").innerText(), "🪙 3.000");
} finally {
  await browser.close();
}
