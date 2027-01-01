import { chromium } from "playwright";
import { createServer } from "vite";
import assert from "node:assert/strict";

// Keep room and incident actions offline. Only the test server exposes these entry points.
const server = await createServer({
  plugins: [
    {
      name: "inspect-dialogs",
      enforce: "pre",
      transform(src, id) {
        if (id.endsWith("/online.ts"))
          return src.replace(
            "const lobby = menu",
            `window.roomPreview = (data) => {
  room=data;uid="a";dashboard();button.click();
 }; window.lobbyPreview = page => lobby.show(page);
 const lobby = menu`,
          );
        if (id.endsWith("/main.ts"))
          return (
            src +
            `
 import {createRoom as testRoom} from "./room";
 import {initialize as initializeTown} from "./government";
 import {boulevard as testRoad} from "./boulevard";
 // No GPU work is needed for the DOM contrast checks.
 renderer.render=()=>{};
 window.uiPreview = () => {
 const r=testRoom("Çınar","a","Ada",0);
 r.players.b={name:"Efe",cash:3000,seq:0};
 r.log=[{uid:"a",text:"Merhaba"},{uid:"b",text:"Selam"}];
 r.city=initializeTown(testRoad(fresh(21)));
 r.city.estates={host:"a",blocks:{},purse:100,trust:{}};
 r.city.competition={};r.city.specialties={};r.city.pacts=[];
 const store={kind:"market",x:14,z:1,level:1,turn:0,owner:"b"};
 r.city.board["14,1"]=store;
 return {namePreview(){namesUI.display("test",city.board["14,0"]);document.getElementById("rename").click()},openPanel,showViews,dialog,coop,r,store,incidents,loadCity(){city=r.city;},neighborhoods};
 };`
          );
      },
    },
  ],
});
const browser = await chromium.launch({
  executablePath: process.env.CHROME,
  args: ["--enable-unsafe-swiftshader"],
});
try {
  await server.listen();
  const errors = [];
  for (const [width, height] of [
    [390, 844],
    [1280, 720],
    [844, 390],
  ]) {
    const p = await browser.newPage({
      viewport: { width, height },
      hasTouch: width < 1000,
    });
    p.setDefaultTimeout(120000);
    p.on("pageerror", (e) => errors.push(e.message));
    await p.goto(server.resolvedUrls.local[0]);
    await p.waitForFunction(() => !!window.uiPreview);

    const result = await p.evaluate(() => {
      const el = (id) => document.getElementById(id);
      const failures = new Set(),
        names = [];
      const rgb = (s) => {
        const values = s.match(/[\d.]+/g).map(Number);
        if (s.startsWith("color(srgb "))
          for (let i = 0; i < 3; i++) values[i] *= 255;
        return values;
      };
      const blend = (a, b) =>
        a.slice(0, 3).map((v, i) => v * (a[3] ?? 1) + b[i] * (1 - (a[3] ?? 1)));
      const lum = (a) =>
        a.reduce(
          (s, v, i) =>
            s +
            [0.2126, 0.7152, 0.0722][i] *
              (v <= 10 ? v / 3294.6 : ((v / 255 + 0.055) / 1.055) ** 2.4),
          0,
        );
      function check(name, root = document.querySelector("dialog[open]")) {
        if (!root) throw Error(name);
        root.querySelectorAll("details").forEach((d) => (d.open = true));
        let count = 0;
        for (const n of [root, ...root.querySelectorAll("*:not(svg *)")]) {
          if (
            !n.offsetWidth ||
            !n.offsetHeight ||
            !n.checkVisibility({ visibilityProperty: true })
          )
            continue;
          const style = getComputedStyle(n);
          const label = name + " " + (n.id || n.className || n.tagName);
          const bg = rgb(style.backgroundColor);
          if (bg[3] !== 0 && (bg[3] ?? 1) > 0.8 && lum(bg.slice(0, 3)) > 0.6)
            failures.add("light " + label);
          if (
            ![...n.childNodes].some(
              (c) => c.nodeType === 3 && c.textContent.trim(),
            ) &&
            !n.matches("input,select")
          )
            continue;
          let stack = [],
            opacity = 1;
          for (let a = n; a; a = a.parentElement) {
            const s = getComputedStyle(a);
            stack.push(rgb(s.backgroundColor));
            opacity *= +s.opacity;
          }
          const back = stack
            .reverse()
            .reduce((b, a) => blend(a, b), [25, 35, 45]);
          const color = rgb(style.color);
          color[3] = (color[3] ?? 1) * opacity;
          const fg = lum(blend(color, back)),
            base = lum(back);
          const ratio =
            (Math.max(fg, base) + 0.05) / (Math.min(fg, base) + 0.05);
          if (ratio < 4.5)
            failures.add(
              label +
                " " +
                ratio.toFixed(1) +
                " " +
                n.textContent.trim().slice(0, 16),
            );
          count++;
        }
        names.push(name + ":" + count);
        if (root.tagName === "DIALOG") root.close();
        else if (root.matches(":popover-open")) root.hidePopover();
      }
      check("home");
      for (const k of [
        "multi",
        "create",
        "join",
        "history",
        "archive",
        "new",
      ]) {
        window.lobbyPreview(k);
        check(k);
      }
      window.lobbyPreview("new");
      el("soloTitle").value = "Çınar";
      el("startCity").click();
      window.preview = window.uiPreview();
      const a = window.preview;
      a.namePreview();
      check("name");
      el("expand-north").click();
      check("parcel");
      a.neighborhoods.menu();
      if (el("wardNew")) {
        el("wardNew").click();
        check("ward-editor");
        a.neighborhoods.menu();
      }
      check("wards");
      a.neighborhoods.stop();
      a.showViews();
      check("settings");
      a.dialog.showModal();
      check("help");
      for (const k of [
        "budget",
        "transit",
        "rail",
        "supply",
        "story",
        "decor",
        "catalog",
      ]) {
        a.openPanel(k);
        check(k);
      }
      for (const i of [1, 2]) {
        a.openPanel("story");
        el("journal-" + i).click();
        check("journal" + i);
      }
      for (const id of ["picker", "utilities"]) {
        const box = el(id);
        if (box) {
          box.showPopover();
          check(id, box);
        }
      }
      el("road").click();
      check("road", el("roadShelf"));
      el("move").click();
      el("zoning").click();
      check("zoning", el("zoneShelf"));
      el("move").click();
      window.roomPreview(a.r);
      check("city");
      for (let i = 1; i <= 3; i++) {
        el("online").click();
        el("pane" + i).click();
        check("pane" + i);
      }
      a.coop.chat();
      check("chat");
      a.loadCity();
      a.incidents.open(a.store);
      if (!el("scheme-blaze")) throw Error("No incident options");
      check("incident");
      a.store.incident = { kind: "blaze", until: 8, repair: 40 };
      a.store.owner = "a";
      a.incidents.open(a.store);
      check("repair");
      delete a.store.incident;
      a.store.owner = "b";
      return { names, failures: [...failures] };
    });
    if (process.env.QA_PATH && width === 390) {
      for (const id of ["coop", "incident"]) {
        await p.evaluate((id) => {
          const a = window.preview;
          if (id === "coop") document.getElementById("online").click();
          else a.incidents.open(a.store);
        }, id);
        await p
          .locator("#" + id)
          .screenshot({ path: process.env.QA_PATH + "/" + id + ".png" });
        await p.evaluate((id) => document.getElementById(id).close(), id);
      }
    }
    await p.close();
    console.log(
      width,
      result.names.join(" "),
      result.failures.length,
      result.failures.slice(0, 110),
    );
    errors.push(...result.failures);
  }
  assert.equal(errors.length, 0, errors.slice(0, 3).join(", "));
} finally {
  await browser.close();
  await server.close();
}
