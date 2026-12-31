import { cityBudget } from "./economy";
import { ripples } from "./surfaces";
import { zones, restoreZones, zoneArea, develop } from "./zoning";

import { operations } from "./operations";
import { thematic } from "./thematic";
import { themes } from "./tr";
import {
  restoreGrid,
  facilities,
  expand,
  services as utilitiesList,
  load as usage,
} from "./infrastructure";
import { loadDistrict, glass } from "./district";
import { simulationClock } from "./simulation";
import { walking } from "./walking";
import { hall, sites } from "./government";
import { town } from "./tr";
import { paths } from "./specialty";
import { specialText } from "./tr";
import { treatyText } from "./tr";
import { symbols } from "./incidents";
import { incidentUI } from "./incident-ui";
import { clash } from "./tr";
import { bazaar } from "./bazaar";
import { bazaarText } from "./tr";
import { town62 } from "./tr";
import { climate, ambience, looks, type Look } from "./climate";
import { atmosphere } from "./atmosphere";
import { skies } from "./tr";
import { windowGlass } from "./buildings";
import type { City } from "./city.ts";
import { begin, rank } from "./story.ts";
import { chronicle as ct57 } from "./tr.ts";
import { journal } from "./story-ui.ts";
import { isTrack, trackFor, tracks } from "./rail.ts";
import { railText as rt } from "./tr.ts";
import { lines, type Line } from "./transit.ts";
import { transitText as busText } from "./tr.ts";
import { roadside } from "./alignment.ts";
import { tunnelOverlay } from "./tunnels.ts";
import { decks, surfaceCells, type Lift } from "./viaduct.ts";
import { wardUI } from "./ward-ui";
import { middle, palette } from "./wards";
import { joint, projectPrice } from "./config";
import { site } from "./council";
import { civicText as civic } from "./tr";
import { landscapeText as garden } from "./tr";
import { decorCost, landCost, type Decor, type Sculpt } from "./config";
import { paintable, coastal } from "./city";
import { districts } from "./regions";
import { viewport, presets, type Quality } from "./graphics";
import { graphicsText as gfx } from "./tr";
import { checkpoint, writeCurrent } from "./archive";
import { backups } from "./tr";
import { edits } from "./tr";
import { batchLimit } from "./city";
import { shortcuts as sc } from "./tr";
import { fold, readList, updateList } from "./shortcuts";
import { badge, type View } from "./layers";
import { maps, mapText } from "./tr";
import { range, walk } from "./reach";
import type { Piece, Board } from "./city";
import { occupied, center, anchor as plotAnchor, sizeText } from "./plots";
import { menuText } from "./tr";
import { online } from "./online";
import { onlineText } from "./tr";

import { census as ct } from "./tr";
import { capacity, residents } from "./families";
import { routine } from "./routine";
import { streetLife } from "./life";
import { surface, elevation } from "./world";
import {
  price,
  roads,
  home,
  shop,
  type Road,
  greenWays,
  carFree,
  upgradeCost,
} from "./config";
import { groups } from "./architecture";
import { tabs } from "./tr";
import { editor } from "./name-editor";
import { targets, type Axis } from "./names";
import { naming } from "./tr";
import { land } from "./land";
import { sound } from "./sound";
import { threshold, bounds, inside } from "./city";
import { landText } from "./tr";
import { entry, connected, fixed } from "./network";
import {
  fresh,
  ground,
  execute,
  plan,
  type Tool,
  type Point,
  type Build,
} from "./city";
import { key, personalGate, residentsOf } from "./city";
import { eco } from "./tr";
import { houseStyles } from "./architecture";
import { needs, budget, mood } from "./economy";
import { supplyText as st } from "./tr";
import {
  config,
  plant,
  building,
  service,
  lots,
  type Lot,
  type Rate,
} from "./config";
import { ui } from "./tr";
import { layer } from "./buildings";
import * as T from "three";
import { landscape } from "./terrain";
import { start, reduce, tile } from "./world";
import { tr } from "./tr";
import "./style.css";
import "./interface.css";
import "./hud.css";
import "./control.css";
import { ix } from "./tr";
const icons = {
  chatButton: "M4 4H20V16H11L5 21V16H4Z M8 9H16M8 12H13",
  help: "M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12M9 9C9 5 16 6 15 10Q15 11 12 13V14M12 17v.1",
  left: "M3 4V10H9M3 10A9 9 0 1 1 5 18",
  right: "M21 4V10H15M21 10A9 9 0 1 0 19 18",
  minus: "M5 12H19",
  plus: "M5 12H19M12 5V19",
  home: "M20 12A8 8 0 1 1 4 12A8 8 0 1 1 20 12M12 1V6M12 18V23M1 12H6M18 12H23M12 11V13",
};
function btn(k: keyof typeof icons) {
  return `<button id="${k}" title="${tr[k]}" aria-label="${tr[k]}"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[k]}"/></svg>${k === "chatButton" ? "<span>" + tr.chatButton + "</span><b id=badge hidden></b>" : ""}</button>`;
}
document.body.innerHTML = `<header><svg width="54" height="54" viewBox="0 0 54 54"><clipPath id="disc"><rect x="0" y="0" width="54" height="54" rx="5"/></clipPath><g clip-path="url(#disc)"><path fill="#70c8ee" d="M4 43V23l12-8v28zm16 0V10l14-7v40z"/><path fill="#b0d76c" d="M38 43V19l12 6v18zM4 47h46v4H4z"/></g></svg><div><strong>${tr.title}</strong><small>${tr.region}</small></div></header><aside><button id="audio"></button>${btn("chatButton")}<i></i>${btn("help")}</aside><output></output><nav>${btn("left")}${btn("right")}<i></i>${btn("home")}<i></i>${btn("minus")}${btn("plus")}</nav><dialog>${tr.help}<p>${navigator.maxTouchPoints ? tr.mobile : tr.desktop}</p><button>${tr.close}</button></dialog>`;
const handheld = matchMedia("(pointer:coarse)").matches;
let quality: Quality = handheld ? "low" : "medium";
try {
  const saved = localStorage.getItem("quality");
  if (saved && Object.hasOwn(presets, saved)) quality = saved as Quality;
} catch {}
const renderer = new T.WebGLRenderer({ antialias: !handheld });
const canvas = renderer.domElement;
document.body.append(canvas);
renderer.shadowMap.enabled = !!presets[quality].shadow;
renderer.shadowMap.autoUpdate = false;
renderer.shadowMap.needsUpdate = true;
renderer.shadowMap.type = T.PCFShadowMap;
const scene = new T.Scene(),
  camera = new T.PerspectiveCamera(31, 1, 0.025, 240);
let pitch = 0.84,
  wheel = 0;
let destination: Point | undefined;
renderer.toneMapping = T.NeutralToneMapping;
const mist = new T.Fog(0xbacddb, 20, 60);
scene.fog = mist;
scene.background = new T.Color("#a6dedb");
const sun = new T.DirectionalLight(0xffecc8, 2.15);
sun.position.set(-23, 34, 10);
scene.add(sun.target);
sun.castShadow = true;
Object.assign(sun.shadow.camera, {
  left: -31,
  right: 31,
  bottom: -31,
  top: 31,
  far: 100,
});
sun.shadow.mapSize.setScalar(presets[quality].shadow || 1024);
sun.shadow.normalBias = 0.013;
sun.shadow.bias = -0.00015;
const hemi = new T.HemisphereLight(0xfffaff, 0xc1b5a1, 1.65);
scene.add(hemi, sun);
const weatherFX = atmosphere(scene);
const clock = simulationClock();
let look: Look = "auto",
  lastWeatherDay = -1,
  lastSound = -1000;
const skyDay = new T.Color("#b5cddd"),
  skyDusk = new T.Color("#ecb288"),
  skyNight = new T.Color("#344774");
function updateAir(now: number) {
  if (lastWeatherDay !== city.day) {
    lastWeatherDay = city.day;
    if (!soloName) clock.next(now);
  }
  const c = climate(
    city.day,
    city.seed ?? 0,
    Math.min(
      1,
      Math.max(
        0,
        (coop.elapsed() ?? clock.elapsed(now)) / (config.daySeconds * 1000),
      ),
    ),
    look,
  );
  const rain = c.weather === "rain";
  ripples.offset.set((now * 0.000021) % 1, (now * 0.000035) % 1);
  setSeason(c.season);
  const badge = el("skyBadge");
  if (badge) {
    const icon =
      c.night > 0.5 ? "☾" : rain ? "☂" : c.weather === "snow" ? "❄" : "☼";
    if (badge.textContent !== icon) badge.textContent = icon;
    badge.title = skies.seasons[c.season];
  }
  const night = c.night;
  sun.intensity = (rain ? 1.3 : 2.72) * (1 - 0.87 * night);
  hemi.intensity = 0.86 - night * 0.32;
  scene.environmentIntensity = 0.34 * (1 - 0.94 * night);
  glass.emissiveIntensity = night * 0.74;
  hemi.color.set("#dfedff").lerp(skyNight, night * 0.64);
  sun.color.set("#fff1db").lerp(skyDusk, c.dusk).lerp(skyNight, night);
  (scene.background as T.Color)
    .copy(skyDay)
    .lerp(skyDusk, c.dusk)
    .lerp(skyNight, night);
  windowGlass.emissiveIntensity = night * 0.85;
  life.update(clock.motion(now), rain, night);
  const r = Math.min(
    40,
    Math.hypot(innerWidth, innerHeight / 0.7474) /
      (2 *
        state.scale *
        Math.max(
          innerWidth / 23,
          innerHeight / 16,
          Math.min(innerWidth, innerHeight) / 12,
        )),
  );
  weatherFX.update(
    reduced.matches ? 0 : clock.motion(now),
    c,
    walker.active ? walker.pos : state,
    ground(city),
    city.board,
    quality,
    r,
    cityLayer.stages,
    city.gov,
  );
  if (now - lastSound > 480) {
    lastSound = now;
    play.environment(ambience(city.board, ground(city), state), rain, night);
  }
}

const life = streetLife(scene);
const heat = thematic(scene);

const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let lastLife = 0;
const { focus, clearLots, setGrid, setSeason } = landscape(scene, handheld);
const marker = new T.Mesh(
  new T.BoxGeometry(1, 0.045, 1),
  new T.MeshBasicMaterial({ color: 0xfff5a1, transparent: true, opacity: 0.8 }),
);
scene.add(marker);
const arrival = {
  ...start,
  x: 16.7,
  z: -0.5,
  angle: -Math.PI / 2,
  scale: 0.65,
};
let state = { ...start, x: -5 },
  unit = 1,
  dirty = true;
window.addEventListener("treesReady", () => {
  renderer.shadowMap.needsUpdate = true;
  dirty = true;
});
function send(c: Parameters<typeof reduce>[1]) {
  if (c.type === "pan" || c.type === "clear") destination = undefined;
  state = reduce(state, c, bounds(city), ground(city));
  dirty = true;
}
const output = document.querySelector("output")!;
const namesUI = editor(output, () => city, commit);
const cityLayer = districts(scene),
  preview = layer(scene, true);
let city = fresh(),
  tool: Tool | "move" = "move",
  turn = 0,
  anchor: Point | null = null,
  draft: Build | null = null,
  touch = false,
  tip = "";
let moving: Point | undefined, batch: Point[] | undefined;
const buttons = {
  move: '<path d="M12 2v20M2 12h20M8 6l4-4 4 4M8 18l4 4 4-4M6 8l-4 4 4 4M18 8l4 4-4 4"/>',
  road: '<path d="M7 3L3 21M17 3l4 18M12 4v3m0 4v3m0 4v3"/>',
  catalog:
    '<path d="M2 21h20M4 21V9h7v12m0-16h9v16M7 13v1m8-5h1m-1 4h1m-1 4h1"/>',
  decor:
    '<path d="M12 22V12M12 17C2 17 3 10 3 10Q12 9 12 17M12 13Q11 2 21 2Q22 13 12 13"/>',
  remove:
    '<path d="M3 15V9h6l2-5h5l2 11M2 15h14a3 3 0 010 6H5a3 3 0 010-6M21 11v10l-3-2M5 18h10"/>',
  undo: '<path d="M8 4L2 10l6 6M3 10h12a6 6 0 0 1 0 12h-4"/>',
};
type Button = keyof typeof buttons;
document.body.insertAdjacentHTML(
  "beforeend",
  `<section>${(Object.keys(buttons) as Button[]).map((k) => `<button id="${k}"><svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${buttons[k]}</svg>${k === "catalog" ? '<span class="desktopCategory">Konut</span><span class="mobileCategory">Yapılar</span>' : ui[k]}</button>`).join("")}</section><div id="actions"><button id="multi" hidden></button><button id="turn">↻ ${ui.turn}</button><button id="cancel">${ui.cancel}</button><button id="ok">${ui.ok}</button></div>`,
);
const el = (id: string) => document.getElementById(id) as HTMLButtonElement;
const play = sound(el("audio"));
const money = document.querySelector("small")!;
document
  .querySelector("dialog p")!
  .append(" " + ui.instructions + " " + naming.hint);
const list = (Object.keys(lots) as Lot[])
  .filter((k) => !joint(k))
  .sort((a, b) => lots[a].unlock - lots[b].unlock || price(a) - price(b));
let group: "homes" | "public" | "shops" = "homes";
let sub: keyof typeof groups = "education";
let alignment: import("./alignment").Alignment | undefined;
let widening = false;
let road: Road = "street";
const publicGroups = ["education", "health", "safety", "culture"] as const;
const shopGroups = ["retail", "food", "other", "production"] as const;
let stars = readList("stars5"),
  recent = readList("recent5");
let unlockedOnly = false;
let filterBy = "all",
  query = "";
function rememberLot(k: Lot, star = false) {
  const next = updateList(star ? stars : recent, k, star);
  if (star) stars = next;
  else recent = next;
  try {
    localStorage.setItem(star ? "stars5" : "recent5", JSON.stringify(next));
  } catch {
    window.alert(sc.failed);
  }
}
function catalogue() {
  const population = residentsOf(city, coop.uid || "local");
  const sections =
    group === "homes" ? [] : group === "public" ? publicGroups : shopGroups;
  const items = (
    filterBy === "recent" ? recent : filterBy === "stars" ? stars : list
  )
    .filter(
      (k) =>
        !unlockedOnly ||
        (threshold(city, k) <= city.peak &&
          population >= personalGate(city, k)),
    )
    .filter((k) => !joint(k) && (k !== "fund" || coop.active))
    .filter((k) =>
      fold(query)
        ? fold(ui[k]).includes(fold(query))
        : filterBy !== "all" ||
          (group === "homes" ? home(k) : groups[sub].includes(k)),
    );
  const atlas = Object.keys(lots);
  panel.dataset.view = "catalog";
  const top = ["homes", "public", "shops"] as const;
  const search = panel.querySelector<HTMLInputElement>("#findLot");
  const typing = search && document.activeElement === search;
  const oldScroll = panel.querySelector(".lots")?.scrollTop || 0;
  if (!search)
    panel.innerHTML = `<div class="heading">${eco.catalog}<button id="hideMenu" aria-label="${tr.close}">×</button></div>
 <div class="quick"><input type="search" id="findLot" aria-label="${sc.search}" placeholder="${sc.search}"><button id="stars">★ ${sc.stars}</button><button id="recent">↺ ${sc.recent}</button><button id="unlocked">${ix.unlocked}</button></div><div id="results"></div>`;
  const input = panel.querySelector<HTMLInputElement>("#findLot")!;
  el("unlocked").setAttribute("aria-pressed", String(unlockedOnly));
  el("unlocked").onclick = () => {
    unlockedOnly = !unlockedOnly;
    catalogue();
  };
  if (!typing) input.value = query;
  input.oninput = () => {
    query = input.value;
    filterBy = "all";
    catalogue();
  };
  for (const k of ["stars", "recent"]) {
    el(k).setAttribute("aria-pressed", String(filterBy === k));
    el(k).onclick = () => {
      filterBy = filterBy === k ? "all" : k;
      query = "";
      input.value = "";
      catalogue();
    };
  }
  el("results").innerHTML = `
 <div class="tabs">${top.map((k) => `<button id="cat-${k}" aria-pressed="${k === group && filterBy === "all" && !query}">${tabs[k]}</button>`).join("")}</div>
 <div class="tabs subs">${(query || filterBy !== "all" ? [] : sections).map((k) => `<button id="sub-${k}" aria-pressed="${k === sub}">${tabs[k]}</button>`).join("")}</div>
 <div class="lots">${items
   .map((k) => {
     const index = atlas.indexOf(k);
     const data = lots[k],
       required = threshold(city, k),
       own = personalGate(city, k),
       locked = required > city.peak || population < own;
     const detail = plant(k)
       ? st.base + " " + config.plants[k].tax + " 🪙 · 4 " + st.work
       : k === "fund"
         ? onlineText.pay
         : "fee" in data
           ? "−" +
             data.fee +
             " 🪙 · +%" +
             data.bonus +
             " · " +
             range(k) +
             " " +
             eco.radius
           : (shop(k) ? st.base + " " : "+") +
             data.tax +
             " 🪙" +
             ("people" in data
               ? " · " + data.people + " kişi"
               : " · +" +
                 config.commerce.points +
                 " moral · " +
                 range(k) +
                 " " +
                 eco.radius);
     return `<div class="lotCard"><button id="lot-${k}" ${locked ? "disabled" : ""}><i class="model" style="background-position:${((index % 10) * 100) / 9}% ${(Math.floor(index / 10) * 100) / (Math.ceil(atlas.length / 10) - 1)}%"></i><div>${ui[k]}</div><em>${sizeText(k)} · ${price(k, false, city.steady)} 🪙 ${population < own ? " · Gerekli " + ix.localPeople + " " + population + "/" + own : locked ? " · Gerekli " + required + " kişi" : ""}</em><em>${detail}</em></button><button class="star" id="star-${k}" aria-label="${sc.star} · ${ui[k]}" aria-pressed="${stars.includes(k)}">${stars.includes(k) ? "★" : "☆"}</button></div>`;
   })
   .join("")}</div>`;
  const box = panel.querySelector<HTMLElement>(".lots")!;
  if (!items.length) box.textContent = sc.empty;
  if (!typing) box.scrollTop = oldScroll;
  for (const k of items)
    el("star-" + k).onclick = () => {
      rememberLot(k, true);
      catalogue();
    };
  el("hideMenu").onclick = () => panel.close();
  for (const k of top)
    el("cat-" + k).onclick = () => {
      filterBy = "all";
      query = "";
      input.value = "";
      group = k;
      sub = k === "public" ? "education" : "retail";
      catalogue();
    };
  if (!query && filterBy === "all")
    for (const k of sections)
      el("sub-" + k).onclick = () => {
        sub = k;
        catalogue();
      };
  for (const k of items)
    el("lot-" + k).onclick = () => {
      rememberLot(k);
      panel.close();
      choose(k);
    };
}
let zFirst: boolean | undefined;
let upgradeTab = false,
  flyTab = false,
  tunnelTab = false,
  lift: Lift | undefined;
let busId = 1;
function railPanel() {
  panel.dataset.view = "rail";
  const network = life.rail();
  panel.innerHTML = `<div class="heading">🚆 ${rt.menu}<button id="hideMenu" aria-label="${tr.close}">×</button></div>
 <p>${rt.intro}</p>${tracks
   .map((track) => {
     const train = track === "rail",
       stop = train ? "depot" : "tramStop";
     const routes = network.routes.filter((r) => r.track === track);
     const pending = [...network.unserved].filter(
       (p) => p.decor === stop,
     ).length;
     return `<article class="railCard ${track}"><b>${train ? "🚆 " + rt.train : "🚋 " + rt.tram}</b>
 <small>${routes.length} ${rt.routes} · ${routes.reduce((n, r) => n + r.stops.length, 0) + pending} ${rt.stops}${pending ? " · " + pending + " " + rt.unserved : routes.length ? " · " + rt.active : ""}</small>
 <div>${([track, stop] as const).map((k) => `<button id="build-${k}">${garden[k]}<small>${decorCost[k]} 🪙${isTrack(k) ? " / " + garden.per : ""}</small></button>`).join("")}</div></article>`;
   })
   .join("")}<button id="railBack">← ${busText.back}</button>`;
  panel.scrollTop = 0;
  el("hideMenu").onclick = () => panel.close();
  el("railBack").onclick = () => {
    mode = "roads";
    roadMenu();
  };
  for (const k of ["rail", "tram", "tramStop", "depot"] as const)
    el("build-" + k).onclick = () => {
      decoration = k;
      turn = 0;
      panel.close();
      choose("decor");
    };
}
function busPanel() {
  panel.scrollTop = 0;
  panel.dataset.view = "transit";
  panel.innerHTML = `<div class="heading">🚌 ${busText.title}<button id="hideMenu" aria-label="${tr.close}">×</button></div>
 <p>${busText.intro}</p><div class="busList">${life
   .routes()
   .map((l) => {
     const b = life.buses().find((v) => v.line.id === l.id);
     return `<button id="bus-${l.id}"><strong style="background:${l.color}">${l.id}</strong><div>${busText.names[l.id - 1]} · ${l.stations.length} ${busText.stop}<small>${busText[l.status]}${b ? " · " + l.path.length + " " + busText.length + "<br>" + b.onboard + " " + busText.onboard + " · " + [...b.waiting.values()].reduce((a, n) => a + n, 0) + " " + busText.waiting : ""}</small></div><em>+ ${decorCost.stop} 🪙</em></button>`;
   })
   .join("")}</div><button id="busBack">← ${busText.back}</button>`;
  el("hideMenu").onclick = () => panel.close();
  el("busBack").onclick = () => {
    mode = "roads";
    roadMenu();
  };
  for (let i = 1; i <= 4; i++)
    el("bus-" + i).onclick = () => {
      busId = i;
      decoration = "stop";
      turn = 0;
      panel.close();
      choose("decor");
    };
}
function roadMenu(upgrade = false, fly = false, tunnel = false) {
  tunnelTab = tunnel;
  flyTab = fly;
  upgradeTab = upgrade;
  panel.dataset.view = "roads";
  const differences = (k: Road) =>
    (Object.keys(roads) as Road[])
      .map((from) => upgradeCost(from, k) ?? 0)
      .filter((n) => n > 0)
      .sort((a, b) => a - b);
  const icons = {
    median:
      '<path d="M5 21V3M2 6L5 3L8 6M19 3V21M16 18L19 21L22 18"/><rect x="11" y="2" width="2" height="20" rx="1"/>',
    grove: '<path d="M6 15v6M18 15v6M3 21h18M6 3L1 15h10ZM18 3l-5 12h10Z"/>',
    walkway:
      '<circle cx="13" cy="4" r="2"/><path d="M6 11l5-4 4 4 4 1M11 7l-1 7 5 3 1 5M10 14l-5 8"/>',
    cycle:
      '<circle cx="5" cy="16" r="4"/><circle cx="19" cy="16" r="4"/><path d="M5 16l4-8 4 8H5M9 8h7l-3 8M19 16l-4-12h4M6 5h4"/>',
  };
  const prices = (k: Road) => {
    const d = differences(k);
    return upgrade
      ? d.length > 1
        ? d[0] + "–" + d.at(-1)
        : d[0]
      : roads[k].cost;
  };
  const keys = (Object.keys(roads) as Road[]).filter(
    (k) => !upgrade || differences(k).length,
  );
  panel.innerHTML = `<div class="heading">${tabs.roads}<button id="hideMenu" aria-label="${tr.close}">×</button></div><div class="tabs"><button id="newRoad" aria-pressed="${!upgrade && !fly && !tunnel}">${tabs.newRoad}</button><button id="widen" aria-pressed="${upgrade}">${tabs.widen}</button><button id="fly" aria-pressed="${fly}">${tabs.fly}</button><button id="tunnel" aria-pressed="${tunnel}">${tabs.tunnel}</button></div><div class="goal">${upgrade ? tabs.widenHint : tabs.drag}</div><div class="roadChoices">${
    !fly && !tunnel
      ? `<div class="greenWays">${greenWays
          .filter((k) => keys.includes(k))
          .map(
            (k) =>
              `<button id="way-${k}" class="${k}"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[k]}</svg><span>${tabs[k]}<small>${k === "median" ? "2 + 2 · " : k === "grove" ? "1 + 1 · " : ""}${prices(k)} 🪙</small></span></button>`,
          )
          .join("")}</div>`
      : ""
  }${keys
    .filter((k) => !Object.hasOwn(icons, k))
    .map((k) => {
      const r = roads[k];
      return `<button id="way-${k}"><b>${Array.from({ length: r.lanes }, (_, i) => (!r.one && i < r.lanes / 2 ? "←" : "→")).join("")}</b>${tabs[k]}<em>${prices(k)} 🪙</em></button>`;
    })
    .join(
      "",
    )}<button id="grade">⛰ ${tabs.grade}<em>${config.grade} 🪙</em></button></div><p>${tabs.terrain}</p>`;
  if (!upgrade && !fly && !tunnel) {
    const kinds = ["free", "arc", "circle"] as const;
    panel
      .querySelector(".roadChoices")!
      .insertAdjacentHTML(
        "afterbegin",
        `<div class="alignments">${kinds.map((k, i) => `<button id="path-${k}"><svg viewBox="0 0 46 26" width="46" height="26" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="${["M6 21L40 5", "M5 21Q8 -5 41 13", "M23 4a9 9 0 1 0 .01 0M4 13H14M32 13H42M23 1V4M23 22V25"][i]}"/></svg>${tabs[k]}<small>${k === "circle" ? config.rotary : roads.street.cost} 🪙</small></button>`).join("")}</div>`,
      );
    for (const k of kinds)
      el("path-" + k).onclick = () => {
        alignment = k;
        lift = undefined;
        widening = false;
        road = "street";
        turn = 0;
        panel.close();
        choose("road");
      };
  }
  el("hideMenu").onclick = () => panel.close();
  panel
    .querySelector(".goal")!
    .insertAdjacentHTML(
      "beforebegin",
      `<div class="transport"><button id="transit">🚌 ${busText.title}</button><button id="railMenu">🚋 ${rt.menu}</button></div>`,
    );
  el("railMenu").onclick = () => {
    mode = "rail";
    railPanel();
  };
  el("transit").onclick = () => {
    mode = "transit";
    busPanel();
  };
  el("newRoad").onclick = () => roadMenu();
  el("widen").onclick = () => roadMenu(true);
  el("fly").onclick = () => roadMenu(false, true);
  el("tunnel").onclick = () => roadMenu(false, false, true);
  if (fly || tunnel) {
    panel.querySelector(".goal")!.textContent = tunnel
      ? tabs.tunnelHint
      : tabs.liftHint;
    panel.querySelector("p")!.textContent = tunnel
      ? tabs.tunnelRate + " · " + (config.tunnel + roads.street.cost) + " 🪙"
      : tabs.liftRate + " · " + config.viaduct + " 🪙";
    const choices: Lift[] = tunnel
      ? ["bore", "unbore"]
      : ["raise", "lower", "dismantle"];
    panel.querySelector(".roadChoices")!.innerHTML = choices
      .map(
        (k, i) =>
          `<button id="lift-${k}"><b><svg width="50" height="16" viewBox="0 0 50 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="${tunnel && !i ? "M3 13H12Q12 2 25 2Q38 2 38 13H47M18 13Q18 6 25 6Q32 6 32 13" : ["M2 13L15 4H35L48 13M17 4V13M33 4V13", "M3 13H47M25 2V10M20 6L25 11L30 6", "M19 2L31 14M31 2L19 14"][tunnel ? 2 : i]}"/></svg></b>${tabs[k]}<em>${i ? "" : tabs.street}</em></button>`,
      )
      .join("");
    for (const k of choices)
      el("lift-" + k).onclick = () => {
        alignment = undefined;
        lift = k;
        widening = false;
        road = "street";
        turn = 0;
        panel.close();
        choose("road");
      };
    return;
  }
  if (upgrade) {
    el("grade").hidden = true;
    panel.querySelector("p")!.hidden = true;
  }
  for (const k of keys)
    el("way-" + k).onclick = () => {
      lift = undefined;
      alignment = undefined;
      widening = upgrade;
      road = k;
      turn = 0;
      panel.close();
      choose("road");
    };
  el("grade").onclick = () => {
    panel.close();
    sculpt = undefined;
    choose("grade");
  };
}
const decorGroups = {
  nature: ["oak", "pine", "palm", "cherry", "flowers", "bush", "forest"],
  street: ["bench", "stop", "lamp", "bin", "sign", "clock", "flag", "monument"],
  park: ["fountain", "statue", "square", "gazebo", "play"],
  beach: ["pier", "sunbed", "umbrella", "beacon"],
  garden: ["fence", "wall", "path"],
  terrain: ["raise", "lower", "level", "smooth", "lake"],
} as const;
const art = {
  oak: "🌳",
  pine: "🌲",
  palm: "🌴",
  cherry: "🌸",
  flowers: "🌷",
  bush: "🌿",
  forest: "🌲🌳",
  stop: "🚏",
  bench: "🪑",
  lamp: "💡",
  bin: "🗑️",
  sign: "🪧",
  clock: "🕰️",
  flag: "🚩",
  monument: "🏛️",
  fountain: "⛲",
  statue: "🗿",
  square: "🏘️",
  gazebo: "🛖",
  play: "🛝",
  pier: "⚓",
  sunbed: "🏖️",
  umbrella: "⛱️",
  beacon: "🌊",
  fence: "🪵",
  wall: "🧱",
  path: "👣",
  raise: "⛰️",
  lower: "⛏️",
  smooth: "〰️",
  level: "🟩",
  lake: "💧",
};
let category: keyof typeof decorGroups = "nature",
  decoration: Decor = "oak",
  sculpt: Sculpt | undefined;
function decorPanel() {
  panel.dataset.view = "decor";
  const cats = Object.keys(decorGroups) as (keyof typeof decorGroups)[];
  const cost = { ...decorCost, ...landCost };
  panel.innerHTML = `<div class="heading">${garden.title}<button id="hideMenu">×</button></div>
 <div class="greenTabs">${cats.map((k) => `<button id="green-${k}" aria-pressed="${category === k}">${garden[k]}</button>`).join("")}</div>
 <div class="greenCards">${decorGroups[category].map((k) => `<button id="plant-${k}"><span>${art[k]}</span>${garden[k]}<em>${cost[k]} 🪙${paintable(k as Decor) ? " / " + garden.per : ""}</em></button>`).join("")}</div>
 <p>${category === "terrain" ? garden.open : category === "beach" ? garden.shore : garden.tips}</p>`;
  el("hideMenu").onclick = () => panel.close();
  for (const k of cats)
    el("green-" + k).onclick = () => {
      category = k;
      decorPanel();
    };
  for (const k of decorGroups[category])
    el("plant-" + k).onclick = () => {
      if (k === "stop") {
        mode = "transit";
        busPanel();
        return;
      }
      panel.close();
      turn = 0;
      if (Object.hasOwn(landCost, k)) {
        sculpt = k as Sculpt;
        choose("grade");
      } else {
        decoration = k as Decor;
        choose("decor");
      }
    };
}
const panel = document.createElement("dialog");
panel.id = "panel";
document.body.append(panel);
const stats = document.createElement("button");
stats.id = "stats";
document.body.append(stats);
const crest = document.createElement("button");
crest.id = "crest";
const logo = document.querySelector("header svg")!;
logo.replaceWith(crest);
crest.append(logo);
crest.onclick = () => {
  mode = "story";
  showStory(city, coop.uid || "local", !coop.active, true);
  panel.showModal();
};
let report = budget(city.board, city.rate);
let mode:
  | "story"
  | "rail"
  | "transit"
  | "supply"
  | "families"
  | "decor"
  | "catalog"
  | "budget"
  | "roads" = "budget";
const signed = (n: number) => (n >= 0 ? "+" : "") + n;
const pins = document.createElement("div");
pins.id = "pins";
document.body.append(pins);
let labels: { node: HTMLElement; point: Point; height: number }[] = [];
function label(point: Point, txt: string, height: number, isGate = false) {
  const node = document.createElement("div");
  node.className = isGate ? "gate" : "offline";
  node.textContent = txt;
  node.title = isGate ? ui.gate : ui.isolated;
  pins.append(node);
  const pos = center(point);
  labels.push({
    node,
    point: pos,
    height: height + surface(pos.x, pos.z, ground(city)),
  });
}
const parcel = land(
  scene,
  (side, size) => commit({ type: "expand", side, size }),
  (tier, price) => coop.grow(tier, price),
);
let onlineStarted = false,
  soloName = "",
  demoCity = false,
  timer = 0;
function saveGame() {
  if (!soloName || coop.active || demoCity) return;
  try {
    writeCurrent({
      title: soloName,
      city,
      camera: state,
      elapsed:
        lastWeatherDay === city.day ? clock.elapsed(performance.now()) : 0,
    });
  } catch {
    el("online").textContent = menuText.failed;
    window.alert(menuText.failed);
    clearInterval(timer);
  }
}
window.addEventListener("pagehide", saveGame);
const coop = online(
  (next, changed) => {
    if (changed)
      cityLayer.track(
        !soloName && onlineStarted && !reduced.matches ? city.board : undefined,
        next.board,
        performance.now(),
      );
    if (!soloName && onlineStarted) celebrate(city, next, coop.uid);
    if (soloName || !onlineStarted) {
      state = { ...arrival };
      onlineStarted = true;
      clearInterval(timer);
      soloName = "";
      demoCity = false;
      clock.reset(0, false);
    }
    const mine =
      next.boulevard && next.wards?.find((w) => w.owner === coop.uid);
    if (
      next.boulevard &&
      (!city.boulevard || !city.wards?.some((w) => w.owner === coop.uid))
    )
      state = {
        ...arrival,
        ...(mine
          ? { x: middle(mine).x < 10 ? 5 : 15, z: middle(mine).z + 0.5 }
          : { x: 10, z: 0 }),
        angle: 0,
        scale: innerWidth < innerHeight ? 0.65 : 0.78,
      };
    const previousLot =
      city.boulevard && city.wards?.find((w) => w.owner === coop.uid);
    if (mine && previousLot && mine.cells.length > previousLot.cells.length) {
      const [x, z] = mine.cells.at(-48)!.split(",").map(Number);
      state = { ...state, x: x + 1.5, z: z + 5.5, selected: null };
      play("expand");
    }
    if (utilitiesList.some((k) => k === view)) {
      view = "off";
      legend.hidden = true;
      mapBtn.setAttribute("aria-pressed", "false");
    }
    city = { ...next, multiLot: true, legacyRadius: false };
    hud();
    if (changed) rebuild();
    refresh();
  },
  choose,
  () => {
    hud();
    dirty = true;
  },
  () => state.selected ?? null,
  (p) => {
    state = { ...state, x: p.x, z: p.z };
    send({ type: "select", ...p });
  },
  (title, save) => {
    cityLayer.track(undefined, {}, 0);
    lastWeatherDay = -1;
    look = "auto";
    soloName = title;
    demoCity = !!save?.demo;
    city = save
      ? { ...save.city, multiLot: true, legacyRadius: false }
      : fresh();
    if (city.zones) city.zones = restoreZones(city, city.zones);
    city.steady = true;
    city.grid = restoreGrid(city.grid, city.board);
    clock.reset(Number(save?.elapsed) || 0, true);
    lastWeatherDay = city.day;
    city.jobs = true;
    city.production = true;
    city = begin(city, !save);
    pitch = 0.84;
    wheel = 0;
    destination = undefined;
    state = save?.camera ?? { ...arrival };
    choose("move");
    hud();
    rebuild();
    refresh();
    saveGame();
    clearInterval(timer);
    timer = window.setInterval(() => {
      const now = performance.now();
      clock.update(now);
      if (
        clock.speed &&
        !coop.panel.open &&
        clock.elapsed(now) >= config.daySeconds * 1000
      ) {
        clock.next(now);
        commit({ type: "day" });
      }
    }, 500);
  },
);

let zoning: number | undefined;
const zoneMenu = document.createElement("div");
zoneMenu.id = "zoneMenu";
zoneMenu.popover = "auto";
document.body.append(zoneMenu);
zoneMenu.innerHTML =
  "<h3>Bölgelendirme</h3><p>Haritada bir kare seç. Çevresindeki 3 × 3 alan ayrılır. Yol gelince günde en fazla bir yapı kurulur. Yapı maliyeti bütçeden düşer. 1.000 ₺ rezerv korunur.</p>";
const zoneButton = document.createElement("button");
zoneButton.id = "zoneButton";
zoneButton.textContent = "Bölgeler";
zoneButton.popoverTargetElement = zoneMenu;
for (const [i, title] of [...zones, "Bölgeyi sil"].entries()) {
  const btn = document.createElement("button");
  btn.textContent = title;
  btn.onclick = () => {
    zoneMenu.hidePopover();
    choose("move");
    selectMap("off");
    zoning = i === 3 ? -1 : i;
    tip = title + " · 3 × 3 alan seç · Esc iptal";
    setGrid(true);
    dirty = true;
  };
  zoneMenu.append(btn);
}
let view: View = "off";
const updateOperations = operations(
  (k) => {
    if (!soloName || coop.active) return;
    city = expand(city, k);
    saveGame();
    hud();
    refresh();
  },
  selectMap,
  (i) => {
    if (i < 2) openGroup(i ? "shops" : "homes");
    else {
      group = "shops";
      sub = "production";
      openPanel("catalog");
    }
  },
);
el("network").after(zoneButton);
const overlay = tunnelOverlay();
const isBore = (k?: Lift) => k === "bore" || k === "unbore";
let underground = false,
  tunnelDraft: { cells: Point[]; bad: boolean } | undefined;
const mapBtn = document.createElement("button");
mapBtn.id = "layers";
mapBtn.title = mapText.title;
mapBtn.setAttribute("aria-label", mapText.title);
mapBtn.innerHTML =
  '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 7L12 2L22 7L12 12Z M2 12L12 17L22 12 M2 17L12 22L22 17"/></svg>';
document.querySelector("nav")!.prepend(mapBtn);
const picker = document.createElement("div");
picker.id = "picker";
picker.popover = "auto";
mapBtn.popoverTargetElement = picker;
const legend = document.createElement("button");
legend.id = "legend";
document.body.append(picker, legend);
legend.hidden = true;
for (const k of Object.keys(maps) as View[]) {
  const b = document.createElement("button");
  b.id = "map-" + k;
  b.textContent = maps[k];
  picker.append(b);
  b.onclick = () => selectMap(k);
}
const incidents = incidentUI(
  () => city,
  () => coop.uid,
  (id) => coop.owner(id),
  (a) => coop.incident(a),
);
const neighborhoods = wardUI(
  scene,
  () => city,
  () => report,
  () => coop.uid || "local",
  (id) => coop.owner(id),
  (p) => {
    state = { ...state, x: p.x, z: p.z, scale: 0.8 };
    dirty = true;
  },
  commit,
  () => {
    dirty = true;
  },
);
const belowBtn = document.createElement("button");
belowBtn.id = "map-tunnel";
belowBtn.textContent = tabs.underground;
belowBtn.onclick = () => {
  selectMap("off");
  choose("move");
  underground = true;
  mapBtn.setAttribute("aria-pressed", "true");
  belowBtn.setAttribute("aria-pressed", "true");
  el("map-off").setAttribute("aria-pressed", "false");
  legend.hidden = false;
  legend.textContent =
    tabs.underground +
    " · " +
    (Object.values(city.board).some((p) => p.tunnel)
      ? tabs.portals
      : tabs.emptyTunnel) +
    "  ✕";
  dirty = true;
};
picker.append(belowBtn, neighborhoods.shortcut);
neighborhoods.shortcut.onclick = () => {
  selectMap("off");
  choose("move");
  neighborhoods.menu();
};
legend.onclick = () => selectMap("off");
function selectMap(k: View) {
  if (neighborhoods.active) neighborhoods.stop();
  underground = false;
  view = k;
  picker.hidePopover();
  for (const b of picker.children)
    b.setAttribute("aria-pressed", String(b.id === "map-" + k));
  mapBtn.setAttribute("aria-pressed", String(k !== "off"));
  legend.hidden = k === "off";
  legend.classList.toggle("scale", Object.hasOwn(themes, k));
  if (k !== "off") {
    legend.textContent =
      maps[k] +
      " · " +
      (k === "trade" || k === "health" || k === "education"
        ? mapText.access
        : mapText[k]) +
      "  ✕";
    choose("move");
  }
  hud();
  draw();
}
function hud() {
  incidents.refresh();
  crest.dataset.level = String(rank(city.peak) + 1);
  crest.title = ct57.title + " · " + ct57.names[rank(city.peak)];
  crest.setAttribute("aria-label", crest.title);
  parcel.update(city, coop.uid);
  report = cityBudget(city, coop.uid || undefined);
  updateOperations(city, report);
  heat(view, city, report, life.flow, true);
  for (const k of utilitiesList) el("map-" + k).hidden = !report.utilities;
  pins.replaceChildren();
  labels = [];
  if (view === "off")
    for (const q of city.zones ?? []) {
      label(q, zones[q.use][0], 0.13, true);
      const n = labels.at(-1)!.node;
      n.className = "mood metric";
      n.style.background = ["#20654c", "#245e8a", "#8d6323"][q.use];
      n.title = zones[q.use];
    }
  neighborhoods.refresh();
  if (city.gov) {
    label(
      hall,
      city.gov.waste ? town.title + " · Atık " + city.gov.waste : town.title,
      1.58,
      true,
    );
    labels.at(-1)!.node.title = city.gov.waste
      ? ix.trash + " · " + city.gov.waste
      : town.title;
    if (city.gov.site) label(sites[city.gov.site], town.landfill, 1.3, true);
  }
  for (const d of city.pacts ?? [])
    if (d.active && d.at && (d.from === coop.uid || d.to === coop.uid)) {
      label(
        d.at,
        d.kind === "lease" ? "🌱" : "🤝",
        city.board[key(d.at)] ? 1.7 : 0.36,
        true,
      );
      labels.at(-1)!.node.title = treatyText[d.kind];
    }
  for (const p of Object.values(city.board))
    if (p.incident) label(p, symbols[p.incident.kind], 1.35, true);
  for (const w of city.wards ?? []) {
    const path = w.owner && city.specialties?.[w.owner]?.path;
    label(middle(w), (path ? paths[path].icon + " " : "") + w.name, 0.55, true);
    const n = labels.at(-1)!.node;
    n.className = "placeTag wardLabel";
    n.style.background = palette[w.color];
    n.title = w.name;
  }
  for (const n of coop.council?.notes ?? [])
    label(n.at, "📌 " + n.text, 0.82, true);
  for (const p of coop.council?.projects ?? [])
    if (p.state === "open")
      label(
        p.at,
        "🏗 " + (p.kind === "bridge" ? civic.bridge : ui[p.kind]),
        1,
        true,
      );
  if (view === "owner")
    for (const [id, u] of Object.entries(coop.council?.plots ?? {})) {
      const [x, z] = id.split(",").map(Number);
      label({ x, z }, civic.plot + " · " + coop.owner(u), 0.15, true);
    }
  for (const mark of coop.marks.values()) {
    label(mark.point, mark.text, 0.6, true);
    labels.at(-1)!.node.style.background = mark.color;
  }
  if (
    !city.board[key({ x: entry.x - 1, z: entry.z })] &&
    !city.board[key(entry)]?.names?.x
  )
    label(entry, ui.gate, 1, true);
  if (view !== "off") {
    if (!Object.hasOwn(themes, view))
      for (const p of Object.values(city.board)) {
        if (!building(p.kind) && !(p.kind === "decor" && view === "owner"))
          continue;
        const info =
          view === "owner"
            ? {
                text: coop.owner(p.owner) || mapText.mine,
                color: coop.ownerColor(p.owner) || "#206450",
              }
            : badge(view, p, report, city.rate);
        if (!info) continue;
        const house = report.houses.get(p);
        label(
          p,
          view === "happy" && house
            ? mood(house.happy).icon + " " + info.text
            : info.text,
          0.78,
          true,
        );
        const node = labels.at(-1)!.node;
        node.className = "mood metric";
        node.style.background = info.color;
        node.title = maps[view] + " · " + ui[p.kind] + " · " + info.text;
      }
  } else {
    for (const p of Object.values(city.board))
      if (building(p.kind) && report.utilities?.warning(p)) {
        label(p, "Atık " + report.utilities.stock[key(p)], 1.7, true);
        labels.at(-1)!.node.className = "waste offline";
      } else if (!p.incident && building(p.kind) && !report.active.has(key(p)))
        label(p, "!", p.kind === "flats" ? 1.4 + p.level * 0.335 : 1.25);

    for (const [p, h] of report.houses) {
      const status = mood(h.happy);
      const floors =
        houseStyles[p.kind as keyof typeof houseStyles][0] + p.level - 1;
      label(p, "%" + h.happy, 0.75 + 0.335 * floors, true);
      const node = labels.at(-1)!.node;
      node.className = "mood";
      node.dataset.calm = String(h.happy >= 40);

      node.title = status.icon + " %" + h.happy + " · 🪙 " + Math.round(h.tax);
      node.setAttribute("aria-label", node.title);
    }
    const marked = new Set<string>();
    for (const p of Object.values(city.board)) {
      for (const a of Object.keys(p.names ?? {}) as Axis[]) {
        if (marked.has(key(p) + a)) continue;
        const run = targets(city.board, p, a);
        for (const q of run) marked.add(key(q) + a);
        const anchor =
          run.find((q) => fixed(q) && q.x === entry.x) ??
          run[Math.floor((run.length - 1) / 2)];
        const height =
          p.kind === "road"
            ? 0.12
            : p.kind === "bridge"
              ? 0.44
              : p.kind === "flats"
                ? 1.55 + p.level * 0.34
                : 1.22;
        label(anchor, p.names![a]!, report.houses.has(p) ? 0.45 : height);
        const node = labels.at(-1)!.node;
        node.className = "placeTag";
        node.title = p.names![a]!;
      }
    }
  }
  wasteAlert.hidden = !city.gov?.waste;
  wasteAlert.textContent = "Atık stoku · " + (city.gov?.waste ?? 0) + " ↗";
  const b = report;
  stats.innerHTML = `<b><i id="skyBadge">☼</i> ${eco.day} ${city.day}</b>
   <b><span>Nüfus</span> ${b.people.toLocaleString("tr-TR")}</b>
   <b><span>Mutluluk</span> %${b.happiness}</b>
   <b class="${b.net < 0 ? "loss" : "gain"}"><span>Günlük net</span> ${signed(b.net)}</b> ▾`;
  stats.title =
    eco.budget + " · " + ct57.title + " · " + ct57.names[rank(city.peak)];
  if (panel.open) renderPanel();
}
function familyPanel() {
  const p = state.selected && city.board[key(state.selected)];
  const info = p && report.houses.get(p);
  if (!p || !info) {
    panel.close();
    return;
  }
  const jobs = report.labor.jobs.get(p) ?? [];
  panel.dataset.view = "families";
  const people = residents(p, city.seed ?? 0, jobs, info.covered);
  const list = people
    .map((r, i) => {
      const k = r.job?.kind;
      const job =
        k && building(k)
          ? (ct.roles[k] ?? ct.clerk) + " · " + ui[k]
          : ct.seeking;
      return (
        (i % 4 === 0
          ? "<h3>" + ct.surnames[r.surname] + " " + ct.family + "</h3>"
          : "") +
        '<div class="citizen"><b>' +
        (r.child ? "🎒 " : "👤 ") +
        ct.names[r.name] +
        "</b><small>" +
        (r.child
          ? ct[r.school] + " · " + (r.attends ? ct.students : ct.unplaced)
          : job + " · " + ct[r.school]) +
        "</small></div>"
      );
    })
    .join("");
  const scroll = panel.scrollTop;
  panel.innerHTML = `<div class="heading">${ct.open} · ${people.length}<button aria-label="${tr.close}">×</button></div><div class="goal">${ct.effect} +${info.work} 🙂 · ${info.tax.toFixed(2)} 🪙</div>${list}<p class="houseNeeds"></p>`;
  panel.querySelector(".houseNeeds")!.textContent = inspect(p);
  panel.querySelector("button")!.onclick = () => panel.close();
  panel.scrollTop = scroll;
}
function supplyPanel() {
  panel.dataset.view = "supply";
  const scroll = panel.scrollTop;
  const rows =
    report.commerce?.totals
      .map((r, i) => {
        const step = (label: string, n: number, d: number) =>
          `<div class="supplyLine"><b>${label}</b><span>${st.output} ${n} · ${st.demand} ${d}</span></div><progress max="${d || 1}" value="${Math.min(n, d)}"></progress>`;
        return `<article><strong>${st.products[i]} → ${ui[r.store]}</strong><small>${ui[r.farm]} · ${ui[r.mill]}</small>${step(st.raw, r.raw, r.needed)}${step(st.goods, r.output, r.demand)}<div class="supplyLine"><b>${st.imported} · ${r.imports} ${st.units}</b><span>${r.demand ? st.local + " %" + Math.round(100 * Math.min(r.output / r.demand, 1)) : st.empty}</span></div></article>`;
      })
      .join("") ?? "";
  panel.innerHTML = `<div class="heading">${st.title}<button aria-label="${tr.close}">×</button></div><div class="goal">${st.auto}</div>${rows}<button id="backBudget">${st.back}</button>`;
  panel.querySelector("button")!.onclick = () => panel.close();
  el("backBudget").onclick = () => {
    mode = "budget";
    renderPanel();
    panel.scrollTop = 0;
  };
  panel.scrollTop = scroll;
}
const showStory = journal(panel, () => {
  mode = "budget";
  renderPanel();
  panel.scrollTop = 0;
});
const prizeToast = document.createElement("div");
prizeToast.id = "prizeToast";
prizeToast.setAttribute("role", "status");
document.body.append(prizeToast);
let hidePrize = 0;
function celebrate(old: City, next: City, id: string) {
  const event = next.attempts?.at(-1);
  if (event && event.target === id && event !== old.attempts?.at(-1)) {
    prizeToast.textContent = [
      clash.news,
      event.kind === "blaze" ? clash.fireEvent : clash[event.kind],
      key(event.at),
      event.success ? clash.ok : clash.fail,
    ].join(" · ");
    prizeToast.hidden = false;
    clearTimeout(hidePrize);
    hidePrize = window.setTimeout(() => (prizeToast.hidden = true), 5000);
    return;
  }
  const s = next.story;
  if (!s || next.day === old.day) return;
  const coins = s.paid[id] ?? 0;
  const up = s.level > (old.story?.level ?? rank(old.peak));
  const issue = s.news.at(-1)?.day === next.day;
  if (!coins && !issue && !up) return;
  const text = [
    up ? "🎉 " + ct57.names[s.level] : "",
    coins ? "+" + coins + " 🪙" : "",
    issue ? "📰 " + ct57.recent : "",
  ]
    .filter(Boolean)
    .join(" · ");
  prizeToast.textContent = text;
  prizeToast.hidden = false;
  if (up || coins) play("expand");
  if (!reduced.matches)
    prizeToast.animate(
      [{ opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1.06 }, { scale: 1 }],
      440,
    );
  clearTimeout(hidePrize);
  hidePrize = window.setTimeout(() => (prizeToast.hidden = true), 4200);
}
function renderPanel() {
  if (mode === "story")
    return showStory(city, coop.uid || "local", !coop.active);
  if (mode === "rail") return railPanel();
  if (mode === "transit") return busPanel();
  if (mode === "supply") return supplyPanel();
  if (mode === "families") return familyPanel();
  if (mode === "decor") return decorPanel();
  if (mode === "roads") return roadMenu(upgradeTab, flyTab, tunnelTab);
  if (mode === "catalog") return catalogue();
  panel.dataset.view = "budget";

  const b = report;
  const next = list
    .filter(
      (k) => threshold(city, k) > city.peak && (k !== "fund" || coop.active),
    )
    .sort((a, b) => threshold(city, a) - threshold(city, b))[0];
  const target = next
    ? eco.next +
      " · " +
      ui[next] +
      " · " +
      threshold(city, next) +
      " " +
      eco.people
    : eco.max;
  const extent = bounds(city),
    width = extent.east + extent.west + 1;
  const rates = Object.keys(config.rates) as Rate[];
  const local = city.localRates;
  const myRate = local?.[coop.uid] ?? city.rate;
  const mine = city.wards?.find((w) => w.owner === coop.uid);
  const shopOpen =
    panel.querySelector<HTMLDetailsElement>("#bazaar")?.open ?? false;
  const opened = panel.querySelector<HTMLDetailsElement>("#publicLedger")?.open;
  const wardName = (id?: string) =>
    [city.wards?.find((w) => w.owner === id)?.name, coop.owner(id)]
      .filter(Boolean)
      .join(" · ") || town62.player;
  panel.innerHTML =
    `<div class="heading">${local ? town62.title : eco[mode]}<button aria-label="${tr.close}">×</button></div>
 <button id="storyOpen">🏅 ${ct57.names[rank(city.peak)]} · ${ct57.title} ›<small>📰 ${ct57.paper} · ${ct57.tabs[1]}</small></button><div class="goal">${target}</div><button id="supplyBtn">🌾 ${st.title} ›</button>` +
    `<div class="rows">${[
      [eco.tax, b.gross],
      [
        eco.fees +
          (b.utilities ? " (altyapı dahil " + b.utilities.fee + ")" : ""),
        b.fees,
      ],
      ...(local ? [[town62.credit, signed(b.credit)]] : []),
      [eco.net, signed(b.net)],
      ...(local ? [[town62.city, ""]] : []),
      [eco.population, b.people],
      [ct.jobs, b.labor.employed + " / " + b.labor.slots],
      [ct.idle, b.labor.workers - b.labor.employed],
      [
        ct.unemployment,
        "%" +
          (b.labor.workers
            ? Math.round(100 * (1 - b.labor.employed / b.labor.workers))
            : 0),
      ],
      [eco.happy, "%" + b.happiness],
      [eco.zone, width + " × " + (extent.north + extent.south + 1)],
    ]
      .map(([k, v]) => "<div>" + k + "<b>" + v + "</b></div>")
      .join("")}</div>
 ${local ? town62.rate : eco.rate}<div class="rates">${rates.map((k) => '<button id="rate-' + k + '" aria-pressed="' + (k === myRate) + '">' + eco[k] + "<em>×" + config.rates[k].factor + " · " + signed(config.rates[k].mood) + " 🙂</em></button>").join("")}</div><div id="municipal"></div><p>${eco.growth}</p>`;
  panel.querySelector("button")!.onclick = () => panel.close();
  const rows = panel.querySelector(".rows")!;
  if (local) rows.children[4].remove();
  const split = rows.children[local ? 4 : 3];
  const heading = document.createElement("h3");
  heading.textContent = ix.residents;
  split.before(heading);
  const finance = document.createElement("h3");
  finance.textContent = ix.finance;
  rows.before(finance);
  const links = document.createElement("div");
  links.className = "reportLinks";
  links.append(el("storyOpen"), el("supplyBtn"));
  panel.querySelector(".heading")!.after(links);
  panel.append(panel.querySelector(".goal")!);
  el("storyOpen").onclick = () => {
    mode = "story";
    showStory(city, coop.uid || "local", !coop.active, true);
  };
  el("supplyBtn").onclick = () => {
    mode = "supply";
    renderPanel();
    panel.scrollTop = 0;
  };
  for (const rate of rates) {
    el("rate-" + rate).disabled = local ? !mine : !coop.host;
    el("rate-" + rate).onclick = () => commit({ type: "rate", rate });
  }
  if (local) {
    const wrap = el("municipal");
    if (!mine) wrap.textContent = town62.choose;
    const details = document.createElement("details");
    details.id = "publicLedger";
    details.open = !!opened;
    const summary = document.createElement("summary");
    summary.textContent = town62.shared + " · " + b.support.size;
    const hint = document.createElement("p");
    hint.textContent = town62.hint;
    details.append(summary, hint);
    for (const [p, g] of b.support) {
      const row = document.createElement("article"),
        title = document.createElement("strong");
      title.textContent =
        ui[p.kind] +
        " (" +
        key(p) +
        ") · " +
        wardName(p.owner) +
        " · +" +
        g.credit +
        " 🪙";
      row.append(title);
      const users = new Map<string, Piece[]>();
      for (const h of g.homes) {
        const id = h.owner ?? "";
        if (!users.has(id)) users.set(id, []);
        users.get(id)!.push(h);
      }
      if (!users.size) row.append(document.createTextNode(town62.none));
      for (const [id, homes] of users) {
        const line = document.createElement("div");
        line.textContent =
          wardName(id) +
          " · " +
          homes.length +
          " " +
          town62.home +
          " · " +
          homes.map((h) => "(" + key(h) + ")").join(", ");
        row.append(line);
      }
      details.append(row);
    }
    if (city.competition && b.commerce)
      wrap.append(bazaar(city, b, coop.uid, wardName, shopOpen, coop.pricing));
    wrap.append(details);
    if (city.competition) {
      const log = document.createElement("button");
      log.id = "incidentLog";
      log.textContent =
        "📋 " + clash.log + " · " + (city.attempts?.length ?? 0);
      log.onclick = () => {
        panel.close();
        incidents.open();
      };
      links.after(log);
    }
  }
}
function openPanel(which: typeof mode) {
  mode = which;
  upgradeTab = flyTab = tunnelTab = false;
  if (mode === "catalog") {
    query = "";
    unlockedOnly = false;
    filterBy = "all";
    panel.replaceChildren();
  }
  renderPanel();
  panel.showModal();
}
stats.onclick = () => openPanel("budget");
const shortcuts = [
  [
    "shops",
    "Ticaret",
    "M3 10l2-7h14l2 7M3 10q3 5 6 0 3 5 6 0 3 5 6 0M5 13v8h14v-8M10 21v-6h4v6",
  ],
  ["public", "Hizmetler", "M2 9l10-6 10 6H2M5 12v6m5-6v6m4-6v6m5-6v6M2 21h20"],
] as const;
function openGroup(value: typeof group) {
  group = value;
  sub = value === "public" ? "education" : "retail";
  openPanel("catalog");
}
for (const [id, title, path] of shortcuts) {
  const shortcut = document.createElement("button");
  shortcut.id = "quick-" + id;
  shortcut.innerHTML = `<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="${path}"/></svg>${title}`;
  shortcut.onclick = () => openGroup(id);
  el("decor").before(shortcut);
}
for (const [index, b] of Array.from(
  document.querySelectorAll<HTMLButtonElement>("section button"),
).entries()) {
  b.dataset.key = String(index + 1);
  b.title = b.innerText.trim() + "  [" + (index + 1) + "]";
}

const utilitiesDock = document.createElement("div");
utilitiesDock.id = "quickDock";
for (const [title, groupName, target, icon] of [
  [
    "Toplu taşıma",
    null,
    "transit",
    "M5 16V5Q5 3 12 3T19 5V16H5M5 11H19M7 16V20M17 16V20M8 13H9M15 13H16",
  ],
  ["Sağlık", "health", "", "M9 3H15V9H21V15H15V21H9V15H3V9H9Z"],
  [
    "Eğitim",
    "education",
    "",
    "M2 9L12 4L22 9L12 14ZM6 12V17Q12 21 18 17V12M22 9V16",
  ],
  [
    "Polis",
    "safety",
    "police",
    "M12 2L20 6V12Q20 17 12 22Q4 17 4 12V6ZM9 12L11 14L16 9",
  ],
  [
    "İtfaiye",
    "safety",
    "fire",
    "M12 2Q20 10 19 15A7 7 0 0 1 5 15Q5 10 8 8L10 12Q13 9 12 2Z",
  ],
  ["Parklar", "culture", "park", "M12 2L5 11H8L3 17H21L16 11H19ZM12 17V22"],
  ["Arazi", null, "grade", "M2 19L10 5L15 13L18 9L22 19ZM8 9L10 11L12 9"],
] as const) {
  const b = document.createElement("button");
  b.title = title;
  b.setAttribute("aria-label", title);
  b.innerHTML =
    '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="' +
    icon +
    '"/></svg>';
  b.onclick = () => {
    if (groupName) {
      group = "public";
      sub = groupName;
      openPanel("catalog");
      if (target) {
        query = ui[target];
        catalogue();
      }
    } else if (target === "grade") {
      sculpt = undefined;
      choose("grade");
    } else openPanel("transit");
  };
  utilitiesDock.append(b);
}
document.body.append(utilitiesDock);
const wasteAlert = document.createElement("button");
wasteAlert.id = "wasteAlert";
wasteAlert.hidden = true;
wasteAlert.onclick = () => coop.government();
document.body.append(wasteAlert);

const greenRoads = layer(scene, true, true);
let suggested: Piece | undefined,
  shown: Piece | undefined,
  shownBoard: Board | undefined;
let busPreview: Line | undefined, lastBus: Line | undefined;
function coverage(source?: Piece) {
  const l =
    busPreview ??
    (source?.bus
      ? life.buses().find((b) => b.line.id === source?.bus)?.line
      : undefined);
  if (l || lastBus) {
    if (l === lastBus) return;
    lastBus = l;
    shown = undefined;
    greenRoads(
      city.board,
      l?.status === "active" ? [...new Set(l.path)] : [],
      false,
      ground(city),
    );
    if (l) return;
  }
  if (!source || !range(source.kind)) source = undefined;
  if (source === shown && (!source || shownBoard === city.board)) return;
  shown = source;
  shownBoard = city.board;
  const roads = source
    ? [
        ...walk(city.board, [source], range(source.kind), report.active).keys(),
      ].map((id) => city.board[id])
    : [];
  greenRoads(city.board, roads, false, ground(city));
}
function reachText(k: string) {
  return range(k) ? " · " + range(k) + " " + eco.radius : "";
}
function inspect(p: Point) {
  const item = city.board[key(p)];
  if (!item) return !inside(city, p) ? landText.outside : "";
  const h = report.houses.get(item);
  const k = item.kind;
  if (item.decor && trackFor(item.decor))
    return (
      garden[item.decor] +
      " · " +
      (life.rail().unserved.has(item) ? rt.idle : rt.active)
    );
  if (item.bus)
    return (
      busText.names[item.bus - 1] +
      " · " +
      busText.stop +
      " · " +
      busText[life.routes()[item.bus - 1].status]
    );
  if (item.town) return item.town === "hall" ? town.title : town.landfill;
  if (k === "decor") return item.decor ? garden[item.decor] : ui.decor;
  if (k === "road")
    return (fixed(p) ? ui.gate + " · " : "") + tabs[item.road ?? "street"];
  if (item.incident?.kind === "blaze") return clash.damage;
  if (!report.active.has(key(p)))
    return (
      (building(k) ? (!home(k) ? ui.closed : ui.emptyHome) : ui[k]) +
      " · " +
      ui.isolated
    );
  const display = item.signature ? specialText[item.signature].name : ui[k];
  const staff = capacity(item)
    ? " · 💼 " + (report.labor.employers.get(item) ?? 0) + "/" + capacity(item)
    : "";
  const sale = report.commerce?.records.get(item);
  if (sale && (shop(k) || plant(k))) {
    const link = report.commerce?.totals.find(
      (r) => r.store === k || r.mill === k || r.farm === k,
    );
    const line = plant(k)
      ? st.output + " " + sale.output + " " + st.units
      : st.customers +
        " " +
        sale.clients +
        reachText(k) +
        (city.competition
          ? "\n" +
            bazaarText.level +
            " " +
            item.level +
            " · " +
            bazaarText[item.price ?? "normal"] +
            " · " +
            bazaarText.rivals +
            " " +
            sale.rivals.size
          : "");
    const chain = link
      ? " · " + ui[link.farm] + " → " + ui[link.mill] + " → " + ui[link.store]
      : "";
    const supply =
      link && link.farm !== k
        ? " · " +
          st.local +
          " " +
          sale.local +
          " · " +
          st.imported +
          " " +
          sale.imported +
          " · " +
          st.bonus +
          " +%" +
          Math.round(sale.bonus * 100)
        : "";
    return (
      display +
      staff +
      " · +" +
      sale.income.toFixed(2) +
      " 🪙 · " +
      line +
      supply +
      chain
    );
  }
  if (shop(k))
    return ui[k] + staff + " · +" + config.shops[k].tax + " 🪙" + reachText(k);
  if (h) {
    const missing = needs(h.covered);
    const names = (items: Lot[]) =>
      items
        .map(
          (k) =>
            ui[k] +
            (city.peak < threshold(city, k) ? " 🔒" + threshold(city, k) : ""),
        )
        .join(", ");
    const lines = [
      missing.public.length ? tr.needs + " · " + names(missing.public) : "",
      missing.shops.length ? tr.shops + " · " + names(missing.shops) : "",
    ].filter(Boolean);
    return (
      ui[k] +
      " · " +
      eco.level +
      " " +
      item.level +
      " · " +
      mood(h.happy).icon +
      " %" +
      h.happy +
      " · +%" +
      h.bonus +
      " · " +
      Number(h.tax.toFixed(2)) +
      " 🪙" +
      (h.beauty ? " · 🌿 " + garden.bonus + " +" + h.beauty : "") +
      (h.shopMood ? " · 🏪 +" + h.shopMood : "") +
      "\n" +
      (lines.join("\n") || tr.complete)
    );
  }
  if (k === "fund") return ui.fund;
  if (service(k))
    return (
      display +
      " · −" +
      config.services[k].fee +
      " 🪙 · +%" +
      config.services[k].bonus +
      staff +
      reachText(k) +
      (report.support.has(item)
        ? "\n" +
          report.support.get(item)!.homes.length +
          " " +
          town62.home +
          " · " +
          town62.credit +
          " +" +
          report.support.get(item)!.credit +
          " 🪙"
        : "")
    );
  return ui[k] + " · " + ui.linked;
}
clearLots(
  new Set([
    ...Object.keys(occupied(city.board)),
    ...roadside(city.board),
    ...surfaceCells(city.board),
  ]),
  ground(city),
);
cityLayer.reset(city.board, ground(city), report.houses);
life.reset(
  city.board,
  ground(city),
  routine(city.board, report, city.day, city.seed ?? 0),
  city.day,
);
life.update(clock.motion(performance.now()));
hud();

function refresh() {
  tunnelDraft = undefined;
  suggested = undefined;
  busPreview = undefined;
  dirty = true;
  money.textContent = "🪙 " + city.cash.toLocaleString("tr-TR");
  for (const [id] of shortcuts)
    el("quick-" + id).setAttribute(
      "aria-pressed",
      String(
        building(tool) &&
          (id === "shops"
            ? shop(tool) || plant(tool)
            : !home(tool) && !shop(tool) && !plant(tool)),
      ),
    );
  for (const k of Object.keys(buttons))
    el(k).setAttribute(
      "aria-pressed",
      String(
        k === tool ||
          (k === "decor" && tool === "grade" && !!sculpt) ||
          (k === "catalog" && home(tool)),
      ),
    );
  el("undo").title =
    edits.undo +
    " · " +
    (city.history?.filter((h) => h.owner === (coop.uid || "local")).length ??
      Number(!!city.last));
  el("multi").hidden = tool !== "remove";
  el("multi").textContent = batch ? edits.single : edits.batch;
  el("undo").disabled = !city.last || city.cash + city.last.cost < 0;
  el("turn").hidden =
    !(tool === "road" && !widening && roads[road].one) &&
    (tool !== "decor" ||
      decoration === "stop" ||
      isTrack(decoration) ||
      !!trackFor(decoration));
  el("cancel").hidden = tool === "move";
  el("ok").hidden = !draft || (!touch && !batch);
  if (batch) {
    if (!batch.length) {
      tip = edits.select;
      preview({});
      el("ok").hidden = true;
      return;
    }
    const r = plan(
      city,
      { type: "remove", batch, turn: 0, at: batch[0] },
      coop.uid || "local",
    );
    el("ok").hidden = false;
    el("ok").disabled = !!r.error;
    tip = r.error
      ? ui[r.error]
      : batch.length + " " + edits.refund + " +" + Math.abs(r.cost) + " 🪙";
    preview(city.board, r.cells, true, ground(city));
    return;
  }
  if (!draft) {
    preview({});
    if (tool === "decor") {
      tip =
        (decoration === "stop"
          ? busText.names[busId - 1] + " · " + busText.hint
          : garden[decoration]) +
        " · " +
        decorCost[decoration] +
        " 🪙" +
        (isTrack(decoration)
          ? " · " + rt.trackHint
          : trackFor(decoration)
            ? " · " + rt.access
            : paintable(decoration)
              ? " · " + garden.brush
              : coastal(decoration)
                ? " · " + garden.shore
                : "");
      return;
    }
    if (tool === "grade" && sculpt) {
      tip = garden[sculpt] + " · " + landCost[sculpt] + " 🪙";
      return;
    }
    if (coop.active && joint(tool)) {
      tip =
        civic.prompt +
        " · " +
        (tool === "bridge" ? civic.bridge : ui[tool]) +
        " · " +
        projectPrice(tool) +
        " 🪙";
      return;
    }
    tip = moving
      ? edits.move + " · " + ui[tool] + " · 0 🪙"
      : tool === "road"
        ? alignment
          ? tabs[alignment] +
            " · " +
            (alignment === "circle" ? config.rotary + " 🪙" : tabs.alignHint)
          : lift
            ? (isBore(lift) ? tabs.tunnel : tabs.fly) + " · " + tabs[lift]
            : widening
              ? tabs.widen + " · " + tabs[road]
              : tabs[road] +
                " · " +
                roads[road].cost +
                " 🪙" +
                (carFree(road)
                  ? " · " + (road === "cycle" ? tabs.rideHint : tabs.quietHint)
                  : "")
        : tool === "move"
          ? ""
          : (building(tool)
              ? ui[tool] + " · " + sizeText(tool)
              : ui.tips[tool]) +
            (tool === "remove"
              ? ""
              : " · " + price(tool, false, city.steady) + " 🪙");
    return;
  }
  if (
    coop.active &&
    draft.type === "remove" &&
    city.board[key(draft.at)]?.owner !== coop.uid
  ) {
    tip = onlineText.errors.owner;
    el("ok").disabled = true;
    preview(city.board, [draft.at], true, ground(city));
    return;
  }
  const r =
    coop.active && joint(draft.type)
      ? site(city, draft.type, draft.at)
      : plan(city, draft, coop.uid || "local");
  if (coop.active && !r.error && coop.council) {
    const shared = coop.council,
      open = shared.projects.find((p) => p.state === "open");
    const reserved = new Set(open?.site.split("|") ?? []);
    if (
      r.cells.some((p) => {
        const landlord = shared.plots[key(p)];
        return (
          reserved.has(key(p)) ||
          (landlord &&
            (landlord !== coop.uid || joint(draft!.type)) &&
            !city.board[key(p)])
        );
      })
    ) {
      tip = civic.reserved;
      el("ok").disabled = true;
      preview({}, r.cells, true, ground(city));
      return;
    }
  }
  if (building(draft.type) && (!r.error || r.error === "funds"))
    suggested = r.board[key(draft.at)];
  el("ok").disabled = !!r.error;
  tip = r.error
    ? (r.error === "flat" && building(draft.type) ? tr.dryLand : ui[r.error]) +
      (r.error === "locked" && building(draft.type)
        ? personalGate(city, draft.type) >
          residentsOf(city, coop.uid || "local")
          ? " · " + ix.localPeople + " " + personalGate(city, draft.type)
          : " · " + threshold(city, draft.type) + " 👥"
        : "")
    : (draft.type === "road" &&
      draft.road &&
      !draft.widen &&
      !draft.alignment &&
      !draft.lift
        ? tabs[draft.road]
        : draft.alignment
          ? tabs[draft.alignment]
          : draft.lift
            ? (isBore(draft.lift) ? tabs.tunnel : tabs.fly) +
              " · " +
              tabs[draft.lift]
            : draft.widen
              ? tabs.widen + " · " + tabs[road]
              : draft.decor
                ? garden[draft.decor]
                : draft.sculpt
                  ? garden[draft.sculpt]
                  : ui[tool]) +
      (building(tool) ? " · " + sizeText(tool) : "") +
      " · " +
      (r.cost < 0 ? "+" : "−") +
      Math.abs(r.cost) +
      " 🪙";
  if (coop.active && joint(draft.type) && !r.error)
    tip =
      civic.prompt +
      " · " +
      (draft.type === "bridge" ? civic.bridge : ui[draft.type]) +
      " · " +
      r.cost +
      " 🪙";
  if (draft.decor || draft.sculpt) {
    if (draft.bus) {
      if (r.error === "access") tip = busText.access;
      if (!r.error) {
        busPreview = lines(r.board)[draft.bus - 1];
        tip =
          busText.names[draft.bus - 1] +
          " · " +
          busText[busPreview.status] +
          " · " +
          r.cost +
          " 🪙";
      }
    }
    if (r.error === "flat") tip = garden.dry;
    if (r.error === "shore") tip = garden.shore;
    if (r.error === "same")
      tip = isTrack(draft.decor) ? rt.overlap : garden.unchanged;
    if (trackFor(draft.decor) && r.error === "access") tip = rt.access;
    if (r.error === "bounds") tip = garden.max;
    if (r.error === "occupied" && draft.sculpt) tip = garden.open;
    if (!r.error && r.cells.length > 1 && draft.decor)
      tip += " · " + r.cells.length + " " + garden.per;
  } else if (
    !r.error &&
    draft.type !== "remove" &&
    draft.type !== "grade" &&
    !draft.lift &&
    !connected(r.board).has(key(draft.at))
  )
    tip += " · " + ui.isolated;
  else if (suggested && !r.error) tip += reachText(suggested.kind);
  if (!r.error && draft.type === "road") {
    const count = r.cells.filter(
      (p) => r.board[key(p)]?.kind === "bridge" && !city.board[key(p)],
    ).length;
    if (count) tip += " · " + ui.bridge + " × " + count;
  }
  if (isBore(draft.lift)) {
    tunnelDraft = {
      cells:
        r.error === "liftLength" && draft.end ? [draft.at, draft.end] : r.cells,
      bad: !!r.error || draft.lift === "unbore",
    };
    preview({});
    return;
  }
  preview(
    draft.type === "remove"
      ? city.board
      : draft.sculpt || (r.error && (building(draft.type) || draft.decor))
        ? {}
        : r.board,
    !r.error && draft.lift === "raise"
      ? r.cells.map((p) => decks(r.board).get(key(p)) ?? p)
      : !r.error && building(draft.type)
        ? [draft.at]
        : r.cells,
    !!r.error || draft.type === "remove",
    ground(city),
  );
}
function choose(k: Tool | "move") {
  zoning = undefined;
  if (neighborhoods.active) neighborhoods.stop();
  if (underground || (k !== "move" && view !== "off")) selectMap("off");
  moving = undefined;
  batch = undefined;
  tool = k;
  setGrid(k !== "move");
  el("turn").textContent =
    tool === "road" ? ["→", "↓", "←", "↑"][turn] : "↻ " + ui.turn;
  anchor = draft = null;
  send({ type: "clear" });
  refresh();
}
function commit(cmd: Parameters<typeof execute>[1]) {
  if (coop.active) {
    if ("at" in cmd && joint(cmd.type)) {
      void coop.propose(cmd.type, cmd.at).then((ok) => {
        play(ok ? "fund" : "error");
        if (ok) choose("move");
      });
      return;
    }
    if (cmd.type !== "day") {
      void coop.play(cmd).then((ok) => {
        play(ok ? cmd.type : "error");
        if (cmd.type === "ward") neighborhoods.result(ok);
        if (!ok && cmd.type === "undo") {
          tip = edits.blocked;
          dirty = true;
        }
        if (ok) {
          if (("from" in cmd && cmd.from) || ("batch" in cmd && cmd.batch))
            choose("move");
          draft = null;
          refresh();
        }
      });
    }
    return;
  }
  const advanced = execute(city, cmd, "local");
  const next =
    cmd.type === "day" && advanced.grid ? develop(advanced) : advanced;
  play(next === city ? "error" : cmd.type);
  if (next === city) {
    if (cmd.type === "ward") neighborhoods.result(false);
    if (cmd.type === "undo") {
      tip = edits.blocked;
      dirty = true;
    }
    output.animate(
      [
        { transform: "translateX(-53%)" },
        { transform: "translateX(-47%)" },
        { transform: "translateX(-50%)" },
      ],
      180,
    );
    return;
  }
  const changed =
    !["day", "rename", "expand", "ward"].includes(cmd.type) ||
    Object.keys(next.board).some(
      (k) =>
        next.board[k].level !== city.board[k]?.level ||
        next.board[k].incident !== city.board[k]?.incident,
    );
  if (cmd.type === "day" && city.day % 5 === 0 && soloName && !demoCity) {
    try {
      checkpoint({ title: soloName, city, camera: state });
    } catch {
      window.alert(backups.auto);
    }
  }
  if (changed)
    cityLayer.track(
      !reduced.matches && "at" in cmd && !("from" in cmd && cmd.from)
        ? city.board
        : undefined,
      next.board,
      performance.now(),
    );
  celebrate(city, next, "local");
  city = next;
  if (changed && city.zones) city.zones = restoreZones(city, city.zones);
  if (changed && city.grid) city.grid = restoreGrid(city.grid, city.board);
  if (cmd.type === "ward") neighborhoods.result(true);
  if (("from" in cmd && cmd.from) || ("batch" in cmd && cmd.batch))
    choose("move");
  saveGame();
  hud();
  if (changed) rebuild();
  else if (cmd.type === "day")
    life.reset(
      city.board,
      ground(city),
      routine(city.board, report, city.day, city.seed ?? 0),
      city.day,
      clock.motion(performance.now()),
    );
  if (cmd.type !== "day") draft = null;
  refresh();
  money.animate([{ transform: "scale(1.25)" }, { transform: "scale(1)" }], 300);
}
function spin() {
  turn = (turn + 1) % 4;
  if (draft) draft = { ...draft, turn };
  refresh();
  el("turn").textContent =
    tool === "road" ? ["→", "↓", "←", "↑"][turn] : "↻ " + turn * 90 + "°";
}
for (const k of Object.keys(buttons) as Button[])
  el(k).onclick = () =>
    k === "undo"
      ? commit({ type: "undo" })
      : k === "decor"
        ? openPanel("decor")
        : k === "road"
          ? openPanel("roads")
          : k === "catalog"
            ? openGroup("homes")
            : choose(k);
el("online").addEventListener("click", saveGame);
el("turn").onclick = spin;
el("cancel").onclick = () => choose("move");
el("multi").onclick = () => {
  batch = batch ? undefined : [];
  draft = null;
  refresh();
};
el("ok").onclick = () => {
  if (batch) {
    if (batch.length) commit({ type: "remove", at: batch[0], turn: 0, batch });
    return;
  }
  if (draft) commit(draft);
};
refresh();

function propose(e: PointerEvent) {
  const p = pick(e);
  touch = e.pointerType !== "mouse";
  if (
    p &&
    anchor &&
    zFirst === undefined &&
    (p.x !== anchor.x || p.z !== anchor.z)
  )
    zFirst = Math.abs(p.z - anchor.z) > Math.abs(p.x - anchor.x);
  draft =
    p && tool !== "move"
      ? {
          type: tool,
          bus: tool === "decor" && decoration === "stop" ? busId : undefined,
          decor: tool === "decor" ? decoration : undefined,
          sculpt: tool === "grade" ? sculpt : undefined,
          from: moving,
          at: tool === "road" && alignment === "circle" ? p : (anchor ?? p),
          alignment: tool === "road" ? alignment : undefined,
          end: p,
          road,
          lift: tool === "road" ? lift : undefined,
          widen: tool === "road" && widening,
          turn,
          round: true,
          zFirst,
        }
      : null;
  refresh();
}

const familyBtn = document.createElement("button");
familyBtn.id = "familyBtn";
familyBtn.textContent = ct.open;
familyBtn.onclick = () => openPanel("families");
const editTools = document.createElement("div");
editTools.id = "editTools";
editTools.innerHTML = `<button id="moveLot">${edits.move}</button><button id="copyLot">${edits.copy}</button>`;
editTools.onclick = (e) => {
  const p = state.selected;
  if (!p) return;
  const item = city.board[key(p)];
  if (!item || !building(item.kind) || (coop.active && item.owner !== coop.uid))
    return;
  const relocate = e.target === el("moveLot");
  if (!relocate && e.target !== el("copyLot")) return;
  choose(item.kind);
  if (relocate) moving = { x: p.x, z: p.z };
  else rememberLot(item.kind);
  refresh();
};
const meter = document.createElement("div");
meter.id = "meter";
meter.hidden = true;
document.body.append(meter);
let measureStart = 0,
  frames = 0;
function render() {
  heat(view, city, report, life.flow);
  const bg = scene.background;
  if (walker.active && scene.environment) {
    scene.background = scene.environment;
    scene.backgroundIntensity =
      0.68 * (1 - (0.96 * glass.emissiveIntensity) / 0.74);
  }
  renderer.render(scene, walker.active ? walker.camera : camera);
  scene.background = bg;
  if (meter.hidden) return;
  const now = performance.now();
  if (!measureStart) {
    measureStart = now;
    frames = 0;
    return;
  }
  frames++;
  if (now - measureStart >= 1000) {
    const memory = (
      performance as Performance & { memory?: { usedJSHeapSize: number } }
    ).memory;
    meter.textContent =
      Number(((frames * 1000) / (now - measureStart)).toFixed(1)) +
      " FPS · " +
      renderer.info.render.triangles.toLocaleString("tr-TR") +
      " " +
      gfx.tri +
      (memory
        ? " · " +
          gfx.heap +
          " " +
          Math.round(memory.usedJSHeapSize / 1048576) +
          " MiB"
        : "");
    frames = 0;
    measureStart = now;
  }
}
const card = document.createElement("div");
card.id = "propertyCard";
const incidentButton = document.createElement("button");
incidentButton.id = "propertyAction";
incidentButton.onclick = () => {
  const current = state.selected && city.board[key(state.selected)];
  if (current && shop(current.kind)) incidents.open(current);
};
let cardStamp = "";
function property(p: Piece, owner: string, msg: string) {
  output.classList.add("property");
  const k = p.kind,
    h = report.houses.get(p),
    sale = report.commerce?.records.get(p);
  const title = p.signature ? specialText[p.signature].name : ui[k];
  const name = Object.values(p.names ?? {}).join(" · ");
  const stats: [string, string | number][] = [];
  const active = report.active.has(key(p)) && p.incident?.kind !== "blaze";
  if (shop(k) || plant(k)) {
    const amount = active
      ? (sale?.income ?? (shop(k) ? config.shops[k].tax : 0))
      : 0;
    stats.push(
      [
        shop(k) ? st.customers : st.output,
        active ? ((shop(k) ? sale?.clients : sale?.output) ?? 0) : 0,
      ],
      [ix.earnings, amount.toFixed(2) + " 🪙"],
    );
  } else if (h)
    stats.push(
      [eco.happy, "%" + h.happy],
      [ix.daily, h.tax.toFixed(2) + " 🪙"],
      [eco.level, p.level],
      ["Sakinler", h.residents],
    );
  else if (service(k))
    stats.push(
      [ix.maintenance, (active ? config.services[k].fee : 0) + " 🪙"],
      [ix.benefit, active ? "+%" + config.services[k].bonus : "—"],
    );
  if (capacity(p))
    stats.push([
      ix.staff,
      (report.labor.employers.get(p) ?? 0) + "/" + capacity(p),
    ]);
  const id = key(p);
  const grid = report.utilities;
  if (grid) {
    stats.push([
      "Şebeke",
      active ? "Bağlı" : p.incident?.kind === "blaze" ? "Yangın" : "Yol yok",
    ]);
    for (const k of utilitiesList) {
      stats.push([
        facilities[k].name,
        k === "waste"
          ? (grid.stock[id] ?? 0) + " br"
          : active
            ? usage(p)[k] + " br · %" + Math.floor(100 * grid.share(k))
            : "—",
      ]);
    }
  }
  const stamp = JSON.stringify([
    id,
    name,
    title,
    owner,
    msg,
    stats,
    p.price,
    p.owner,
    coop.uid,
  ]);
  if (stamp !== cardStamp || card.dataset.id !== id) {
    const same = card.dataset.id === id;
    const open = same && card.querySelector("details")?.open;
    if (!same) output.scrollTop = 0;
    cardStamp = stamp;
    card.dataset.id = id;
    card.innerHTML =
      '<div class="propertyHead"><div><strong></strong><small></small></div><button aria-label="' +
      tr.close +
      '">×</button></div><div class="metrics"></div>';
    card.querySelector("strong")!.textContent = name || title;
    card.querySelector("small")!.textContent = [
      name && title,
      owner,
      !active && (p.incident?.kind === "blaze" ? clash.damage : ui.isolated),
    ]
      .filter(Boolean)
      .join(" · ");
    const focusButton = document.createElement("button");
    focusButton.textContent = "Odakla";
    focusButton.onclick = () => {
      destination = center(p);
      wheel = Math.log(2.6 / state.scale);
      dirty = true;
    };
    card.querySelector(".propertyHead")!.prepend(focusButton);
    card
      .querySelector(".propertyHead button:last-child")!
      .addEventListener("click", () => send({ type: "clear" }));
    for (const [label, value] of stats) {
      const cell = document.createElement("div"),
        number = document.createElement("b");
      number.textContent = String(value);
      cell.append(label, number);
      card.querySelector(".metrics")!.append(cell);
    }
    const more = document.createElement("details"),
      summary = document.createElement("summary"),
      text = document.createElement("div");
    summary.textContent = ix.details;
    text.textContent = msg;
    if (
      shop(k) &&
      city.competition &&
      coop.active &&
      p.owner === coop.uid &&
      active
    ) {
      const choices = document.createElement("div");
      choices.className = "rates";
      for (const value of ["low", "normal", "high"] as const) {
        const option = document.createElement("button");
        option.textContent = bazaarText[value];
        option.setAttribute(
          "aria-pressed",
          String((p.price ?? "normal") === value),
        );
        option.onclick = () => {
          if (value !== (p.price ?? "normal")) void coop.pricing(p, value);
        };
        choices.append(option);
      }
      text.append(choices);
    }
    more.append(summary, text);
    more.open = !!open;
    card.append(more);
  }
  return card;
}
const pinPosition = new T.Vector3();
function draw() {
  if (walker.active) return;
  const { x, z, angle, scale, selected: t } = state;
  unit =
    Math.max(
      innerWidth / 23,
      innerHeight / 16,
      Math.min(innerWidth, innerHeight) / 12,
    ) * scale;

  const w = innerWidth / (2 * unit),
    h = innerHeight / (2 * unit);

  camera.aspect = innerWidth / innerHeight;
  const tangent = Math.tan((camera.fov * Math.PI) / 360),
    distance = h / tangent,
    range = distance * Math.cos(pitch);
  camera.position.set(
    x + range * Math.sin(angle),
    distance * Math.sin(pitch),
    z + range * Math.cos(angle),
  );
  camera.lookAt(x, 0, z);
  camera.updateProjectionMatrix();
  const stretch =
    1 / Math.max(0.29, Math.sin(pitch) - tangent * Math.cos(pitch));
  const extent = Math.min(41, h * stretch),
    wide = Math.min(50, w * stretch * Math.sin(pitch));
  mist.near = distance + Math.min(4, extent * 0.55);
  mist.far = distance + Math.max(13, extent * 1.8);
  mist.color.copy(scene.background as T.Color);
  const viewPort = viewport(x, z, wide, extent * 0.747, angle);
  const radius = Math.hypot(wide, extent);
  const changed = cityLayer.display(
    handheld ? viewport(x, z, radius, radius * 0.747, 0) : viewPort,
    scale < presets[quality].lod,
  );
  if (
    focus(
      x,
      z,
      wide,
      extent * 0.747,
      angle,
      quality === "ultra" || (quality === "high" && scale > 1.25),
    ) ||
    changed
  ) {
    sun.position.set(x - 27, 27, z + 16);
    sun.target.position.set(x, 0, z);
    renderer.shadowMap.needsUpdate = true;
  }
  camera.updateMatrixWorld();
  const boring = tool === "road" && isBore(lift);
  overlay.draw(
    camera,
    city.board,
    ground(city),
    unit,
    underground ? "map" : boring ? "tool" : null,
    boring ? tunnelDraft : undefined,
  );
  parcel.draw(
    camera,
    x,
    z,
    unit,
    underground || (tool === "road" && (!!alignment || !!lift)),
  );
  marker.visible = !!t;
  if (t) marker.position.set(t.x, surface(t.x, t.z, ground(city)) + 0.08, t.z);
  coverage(
    draft ? suggested : tool === "move" && t ? city.board[key(t)] : undefined,
  );
  const msg =
    tip ||
    (t && inspect(t)) ||
    (t
      ? [
          t.water
            ? tr.water
            : surface(t.x, t.z, ground(city)) > 0.01
              ? tr.hill
              : tr.land,
          t.x + 21,
          t.z + 21,
        ].join(" · ")
      : tr.hint);
  output.classList.toggle("idle", tool === "move" && !t && !tip);
  const item = t ? city.board[key(t)] : undefined;
  const owner = item?.shared ? civic.public : coop.owner(item?.owner);
  const foreign = coop.active && item?.owner !== coop.uid;
  const name =
    foreign && item ? Object.values(item.names ?? {}).join(" · ") : "";
  output.classList.toggle(
    "needs",
    !!item &&
      (home(item.kind) || shop(item.kind) || plant(item.kind)) &&
      tool === "move",
  );
  if (!item || tool !== "move") card.dataset.id = "";
  const showProperty =
    tool === "move" && item && building(item.kind) && !item.town && !tip;
  namesUI.display(
    owner && tool === "move"
      ? [name, msg, owner].filter(Boolean).join(" · ")
      : msg,
    t && tool === "move" && !fixed(t) && !foreign
      ? city.board[key(t)]
      : undefined,
    showProperty ? property(item, owner || "", msg) : undefined,
  );
  if (
    showProperty &&
    city.competition &&
    coop.active &&
    shop(item.kind) &&
    item.owner &&
    (foreign || item.incident)
  ) {
    incidentButton.textContent = foreign ? ix.sabotage : ix.repair;
    if (!output.contains(incidentButton)) output.append(incidentButton);
  } else incidentButton.remove();
  if (t && item && building(item.kind) && !foreign && tool === "move") {
    if (!output.contains(editTools)) output.append(editTools);
    el("copyLot").disabled = threshold(city, item.kind) > city.peak;
    el("copyLot").title = el("copyLot").disabled
      ? edits.locked + " " + threshold(city, item.kind)
      : price(item.kind, false, city.steady) + " 🪙";
  } else editTools.remove();
  if (tool === "move" && item && report.houses.has(item)) {
    if (!output.contains(familyBtn)) output.append(familyBtn);
  } else familyBtn.remove();
  render();
  const placed: { x: number; y: number; w: number }[] = [];
  for (const { node, point, height } of labels) {
    if (
      node.dataset.calm === "true" ||
      (node.classList.contains("wardLabel") &&
        !neighborhoods.active &&
        (scale > 0.95 || view !== "off")) ||
      !viewPort.includes(point.x, point.z, 6)
    ) {
      if (!node.hidden) node.hidden = true;
      continue;
    }
    if (
      !node.classList.contains("mood") &&
      !node.classList.contains("placeTag")
    )
      node.hidden = false;
    if (
      handheld &&
      unit < 38 &&
      (node.className === "mood" || node.className === "offline") &&
      (Math.round(point.x) % 3 !== 0 || Math.round(point.z) % 2 !== 0)
    ) {
      if (!node.hidden) node.hidden = true;
      continue;
    }
    const v = pinPosition.set(point.x, height, point.z).project(camera);
    if (v.z > 1 || v.z < -1) {
      node.hidden = true;
      continue;
    }
    const px = ((1 + v.x) * innerWidth) / 2,
      py = ((1 - v.y) * innerHeight) / 2;
    if (node.classList.contains("mood")) {
      node.hidden =
        px < -20 || py < -20 || px > innerWidth + 20 || py > innerHeight + 40;
      if (node.hidden) continue;
    }
    const half = node.classList.contains("placeTag")
      ? Math.min(92, 14 + (node.textContent?.length ?? 0) * 3.6)
      : 20;
    if (node.classList.contains("placeTag")) {
      node.hidden =
        tool !== "move" ||
        placed.some(
          (r) => Math.abs(r.x - px) < r.w + half && Math.abs(r.y - py) < 32,
        );
      if (node.hidden) continue;
    }
    placed.push({ x: px, y: py, w: half });
    node.style.translate = Math.round(px) + "px " + Math.round(py) + "px";
  }
  dirty = false;
}
const walker = walking(
  canvas,
  () => city,
  () => {
    scene.fog = mist;
    parcel.group.visible = true;
    setGrid(tool !== "move");
    keys.clear();
    dirty = true;
  },
);
const haze = new T.Fog(0xa6dedb, 5, 17);
function resize() {
  renderer.setPixelRatio(Math.min(devicePixelRatio, presets[quality].ratio));
  renderer.setSize(innerWidth, innerHeight);
  draw();
}
window.onresize = resize;
resize();
const dialog = document.querySelector("dialog")!;
dialog.querySelector("button")!.onclick = () => dialog.close();
document.querySelectorAll("nav button,aside button").forEach((b) =>
  b.addEventListener("click", () => {
    const k = b.id;
    if (k === "audio" || k === "layers") return;
    if (k === "help") dialog.showModal();
    else if (k === "chatButton") coop.chat();
    else if (k === "home") send({ type: "reset" });
    else if (k === "left" || k === "right")
      send({ type: "rotate", value: k === "left" ? -0.3 : 0.3 });
    else send({ type: "zoom", value: k === "plus" ? 1.24 : 1 / 1.24 });
  }),
);
const keys = new Set<string>();
window.onkeydown = (e) => {
  if (walker.active) {
    if (e.code === "Escape") walker.exit();
    else keys.add(e.code);
    return;
  }
  if (neighborhoods.modal.open) return;
  if (parcel.modal.open) {
    if (e.code === "Escape") parcel.modal.close();
    return;
  }
  if (
    incidents.modal.open ||
    coop.panel.open ||
    dialog.open ||
    panel.open ||
    namesUI.modal.open
  )
    return;
  if (
    document.querySelector("dialog[open]") ||
    e.target instanceof HTMLInputElement ||
    e.target instanceof HTMLTextAreaElement
  )
    return;
  if (
    !photo &&
    !e.ctrlKey &&
    !e.altKey &&
    !e.metaKey &&
    !e.repeat &&
    /^Digit[1-8]$/.test(e.code)
  ) {
    const button = document.querySelector<HTMLButtonElement>(
      'section button[data-key="' + e.code.slice(-1) + '"]',
    );
    if (button?.offsetWidth) button.click();
    return;
  }
  if (e.code === "Space" && soloName && !coop.active && !photo) {
    e.preventDefault();
    if (!e.repeat) clock.toggle();
    return;
  }
  if (zoning !== undefined && e.code === "Escape") {
    choose("move");
    return;
  }
  if (photo && e.code === "Escape") {
    setPhoto(false);
    return;
  }
  keys.add(e.code);
  if (e.code === "Escape") choose("move");
  if (
    e.code === "KeyR" &&
    (tool === "decor" || (tool === "road" && !widening && roads[road].one))
  )
    spin();
};
window.onkeyup = (e) => keys.delete(e.code);
let last = performance.now();
function frame(now: number) {
  if (walker.active) {
    requestAnimationFrame(frame);
    if (now - last < presets[quality].interval) return;
    last = now;
    walker.step(now, keys);
    const { x, z } = walker.pos;
    const changed = cityLayer.display(viewport(x, z, 15, 11, 0), false);
    if (focus(x, z, 11, 8, 0, quality !== "low") || changed) {
      sun.position.set(x - 23, 34, z + 10);
      sun.target.position.set(x, 0, z);
      renderer.shadowMap.needsUpdate = true;
    }
    updateAir(now);
    haze.color.copy(scene.background as T.Color);
    render();
    return;
  }
  const dt = Math.min(0.08, (now - last) / 1000);
  if (destination) {
    const a = 1 - Math.exp(-10 * dt);
    state = {
      ...state,
      x: state.x + (destination.x - state.x) * a,
      z: state.z + (destination.z - state.z) * a,
    };
    dirty = true;
    if (Math.hypot(state.x - destination.x, state.z - destination.z) < 0.002)
      destination = undefined;
  }
  if (Math.abs(wheel) > 0.0001) {
    const n = wheel * (1 - Math.exp(-18 * dt));
    send({ type: "zoom", value: Math.exp(n) });
    wheel -= n;
  }
  if (keys.has("KeyQ") || keys.has("KeyE")) {
    pitch = T.MathUtils.clamp(
      pitch + dt * (keys.has("KeyE") ? 1 : -1),
      0.44,
      1.49,
    );
    dirty = true;
  }
  const step = (Math.min(0.05, (now - last) / 1000) * 480) / unit;
  last = now;
  if (photo && orbit) send({ type: "rotate", value: dt * 0.105 });
  const dx = +keys.has("KeyD") - +keys.has("KeyA"),
    dz = +keys.has("KeyS") - +keys.has("KeyW");
  if (
    (dx || dz) &&
    !parcel.modal.open &&
    !incidents.modal.open &&
    !coop.panel.open &&
    !dialog.open &&
    !panel.open &&
    !namesUI.modal.open
  )
    send({ type: "pan", dx: dx * step, dz: dz * step });
  const animate =
    !parcel.modal.open &&
    !panel.open &&
    !incidents.modal.open &&
    !coop.panel.open &&
    !dialog.open &&
    !namesUI.modal.open &&
    now - lastLife > (reduced.matches ? 5000 : presets[quality].interval);
  if (cityLayer.progress(now, quality, reduced.matches)) {
    dirty = true;
    renderer.shadowMap.needsUpdate = true;
  }
  if (animate) {
    updateAir(now);
    lastLife = now;
  }
  if (dirty && !animate && now - lastLife >= presets[quality].interval) {
    updateAir(now);
    lastLife = now;
  }
  if (dirty) draw();
  else if (animate) render();
  if (
    !meter.hidden &&
    measureStart &&
    now - measureStart > 3000 &&
    meter.textContent !== gfx.idle
  ) {
    meter.textContent = gfx.idle;
    measureStart = 0;
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
canvas.oncontextmenu = (e) => e.preventDefault();
loadDistrict(scene, () => {
  cityLayer.invalidate();
  dirty = true;
  renderer.shadowMap.needsUpdate = true;
});
canvas.onwheel = (e) => {
  if (walker.active) return;
  e.preventDefault();
  wheel = T.MathUtils.clamp(wheel - 0.001 * e.deltaY, -2, 2);
};
const pointers = new Map<number, T.Vector2>();
let tap: T.Vector2 | null = null;
window.onblur = () => {
  anchor = null;
  keys.clear();
  pointers.clear();
  tap = null;
};
const point = (e: PointerEvent) => new T.Vector2(e.clientX, e.clientY);
canvas.onpointerdown = (e) => {
  if (walker.active) return;
  canvas.setPointerCapture(e.pointerId);
  pointers.set(e.pointerId, point(e));
  if (neighborhoods.drawing && !e.button && pointers.size === 1) {
    neighborhoods.down(pick(e));
    tap = null;
    return;
  }
  if (pointers.size > 1) {
    neighborhoods.cancel();
    anchor = draft = null;
    refresh();
  } else if (
    !e.button &&
    (tool === "road" || (tool === "decor" && paintable(decoration)))
  ) {
    zFirst = undefined;
    anchor = pick(e);
    propose(e);
  }
  tap = !e.button && pointers.size === 1 ? point(e) : null;
};
canvas.onpointermove = (e) => {
  if (walker.active) return;
  if (neighborhoods.dragging) {
    neighborhoods.move(pick(e));
    return;
  }
  if (coop.active && coop.ready() && pointers.size < 2 && !(e.buttons & 2))
    coop.signal(pick(e), tool);
  const prev = pointers.get(e.pointerId);
  if (!prev) {
    if (!batch && tool !== "move" && e.pointerType === "mouse" && !e.buttons)
      propose(e);
    return;
  }
  if (anchor) {
    propose(e);
    return;
  }
  const p = point(e);
  if (tap && tap.distanceTo(p) < 6) return;
  tap = null;
  pointers.set(e.pointerId, p);
  if (pointers.size === 2) {
    const other = [...pointers.values()].find((v) => v !== p)!;
    const a = prev.clone().sub(other),
      b = p.clone().sub(other);
    if (Math.min(a.length(), b.length()) > 5) {
      send({ type: "zoom", value: b.length() / a.length() });
      send({ type: "rotate", value: b.angle() - a.angle() });
    }
  } else if (e.buttons & 2) {
    pitch = T.MathUtils.clamp(pitch + (p.y - prev.y) * 0.004, 0.44, 1.49);
    send({ type: "rotate", value: (p.x - prev.x) * 0.008 });
  } else
    send({
      type: "pan",
      dx: (prev.x - p.x) / unit,
      dz: (prev.y - p.y) / unit / Math.sin(pitch),
    });
};
canvas.onpointercancel = (e) => {
  if (walker.active) return;
  neighborhoods.cancel();
  anchor = draft = null;
  refresh();
  pointers.delete(e.pointerId);
  tap = null;
};
canvas.onpointerup = (e) => {
  if (walker.active) return;
  pointers.delete(e.pointerId);
  if (neighborhoods.dragging) {
    neighborhoods.up(pick(e));
    return;
  }
  if (batch) {
    if (!tap) return;
    tap = null;
    const p = pick(e);
    if (!p) return;
    const i = batch.findIndex((q) => key(q) === key(p));
    const piece = city.board[key(p)];
    if (i >= 0) batch.splice(i, 1);
    else if (
      !piece ||
      fixed(p) ||
      (coop.active && piece.owner !== coop.uid) ||
      batch.length >= batchLimit
    ) {
      tip = !piece
        ? ui.empty
        : fixed(p)
          ? ui.entry
          : batch.length >= batchLimit
            ? edits.limit + " " + batchLimit
            : onlineText.errors.owner;
      dirty = true;
      return;
    } else batch.push(p);
    refresh();
    return;
  }
  if (anchor || (tap && tool !== "move")) {
    propose(e);
    anchor = tap = null;
    if (draft && !touch) commit(draft);
    return;
  }
  if (photo) {
    tap = null;
    return;
  }
  if (!tap) return;
  tap = null;
  const selected = pick(e);
  if (zoning !== undefined && selected && soloName && !coop.active) {
    city = zoneArea(city, selected, zoning);
    choose("move");
    saveGame();
    hud();
    dirty = true;
    return;
  }
  coop.signal(selected, tool, true);
  if (selected) {
    send({ type: "select", ...selected });
    if (city.board[key(selected)]?.town && coop.active) {
      coop.government();
      return;
    }
    if (city.board[key(selected)]?.kind === "fund") coop.openFund();
  } else send({ type: "clear" });
};
function pickRoof(ray: T.Ray, surfaceHit: T.Vector3) {
  const hit = new T.Vector3(),
    box = new T.Box3();
  let closest = ray.origin.distanceToSquared(surfaceHit),
    target: Piece | undefined;
  for (const p of Object.values(city.board)) {
    if (!building(p.kind)) continue;
    const c = center(p),
      w = p.plot?.w ?? 1,
      d = p.plot?.d ?? 1;
    if (
      Math.abs(c.x - surfaceHit.x) > w + 8 ||
      Math.abs(c.z - surfaceHit.z) > d + 8
    )
      continue;
    const h = home(p.kind)
      ? 0.065 + (houseStyles[p.kind][0] + p.level - 1) * 0.29
      : p.kind === "office"
        ? 2.51
        : p.kind === "hotel"
          ? 1.87
          : p.kind === "hospital"
            ? 1.55
            : shop(p.kind) || plant(p.kind)
              ? 0.58
              : 0;
    if (!h) continue;
    const y = surface(c.x, c.z, ground(city));
    box.min.set(c.x - w * 0.36, y, c.z - d * 0.31);
    box.max.set(c.x + w * 0.36, y + h, c.z + d * 0.31);
    if (
      ray.intersectBox(box, hit) &&
      ray.origin.distanceToSquared(hit) < closest
    ) {
      target = p;
      closest = ray.origin.distanceToSquared(hit);
    }
  }
  return target;
}
function pick(e: PointerEvent) {
  if (tool === "road" && lift === "unbore") {
    const hit = overlay.pick(e.clientX, e.clientY, unit);
    if (hit) return hit;
  }
  const ray = new T.Raycaster();
  ray.setFromCamera(
    new T.Vector2(
      (e.clientX / innerWidth) * 2 - 1,
      1 - (e.clientY / innerHeight) * 2,
    ),
    camera,
  );
  let y = 0;
  const v = new T.Vector3();
  for (let i = 0; i < 9; i++) {
    ray.ray.intersectPlane(new T.Plane(new T.Vector3(0, 1, 0), -y), v);
    y = surface(v.x, v.z, ground(city));
  }
  if (tool === "road" && lift && !isBore(lift) && lift !== "raise") {
    const above = new T.Vector3();
    for (const offset of [0.91, 0.65, 0.35]) {
      ray.ray.intersectPlane(
        new T.Plane(new T.Vector3(0, 1, 0), -y - offset),
        above,
      );
      const q = { x: Math.round(above.x), z: Math.round(above.z) };
      if (decks(city.board).has(key(q))) return q;
    }
  }
  if (tool === "move" && !neighborhoods.drawing && zoning === undefined) {
    const target = pickRoof(ray.ray, v);
    if (target) return { x: target.x, z: target.z };
  }
  const x = Math.round(v.x),
    z = Math.round(v.z);
  return tile(x, z, ground(city))
    ? !neighborhoods.drawing && (tool === "move" || tool === "remove")
      ? plotAnchor(city.board, { x, z })
      : { x, z }
    : null;
}

function rebuild() {
  weatherFX.reset(city.board);
  clearLots(
    new Set([
      ...Object.keys(occupied(city.board)),
      ...roadside(city.board),
      ...surfaceCells(city.board),
    ]),
    ground(city),
  );
  cityLayer.reset(city.board, ground(city), report.houses);
  life.reset(
    city.board,
    ground(city),
    routine(city.board, report, city.day, city.seed ?? 0),
    city.day,
    clock.motion(performance.now()),
  );
  life.update(clock.motion(performance.now()));
  renderer.shadowMap.needsUpdate = true;
}

let photo = false,
  orbit = false;
const cameraBtn = document.createElement("button");
cameraBtn.id = "cameraMenu";
cameraBtn.title = sc.camera;
cameraBtn.setAttribute("aria-label", sc.camera);
cameraBtn.innerHTML =
  '<svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"><path d="M2 7H7L9 4H15L17 7H22V20H2Z"/><circle cx="12" cy="13" r="4"/></svg>';
mapBtn.after(cameraBtn);
const views = document.createElement("dialog");
views.id = "views";
const controls = document.createElement("div");
controls.id = "photoTools";
controls.innerHTML = `<button id="snap">${sc.download}</button><button id="leavePhoto">${sc.exit} ×</button>`;
document.body.append(views, controls);
function setPhoto(on: boolean) {
  photo = on;
  if (!on) orbit = false;
  if (on) choose("move");
  document.body.classList.toggle("photo", on);
  parcel.group.visible = !on;
  setGrid(!on && tool !== "move");
  draw();
}
el("leavePhoto").onclick = () => setPhoto(false);
el("snap").onclick = () => {
  draw();
  canvas.toBlob((blob) => {
    if (!blob) return window.alert(sc.failed);
    const a = document.createElement("a");
    a.download = "Ciykent-" + Date.now() + ".png";
    a.href = URL.createObjectURL(blob);
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 30000);
  });
};
function showViews() {
  const key =
    "views5-" +
    (coop.active
      ? new URL(location.href).searchParams.get("city")
      : "solo-" + city.seed);
  views.innerHTML = `<div class="heading">${sc.camera}<button id="closeViews">×</button></div><button id="walk">${ix.walk}</button><button id="photo">${sc.photo}</button><div class="lensTools"><button id="orbit">Sinematik tur</button><button id="lowView">Sokak açısı</button><button id="planView">Plan görünümü</button></div><small>Q / E · Eğim &nbsp; WASD · Hareket &nbsp; Sağ sürükle · Döndür</small>`;
  views.insertAdjacentHTML(
    "beforeend",
    `<fieldset id="quality"><legend>${gfx.title}</legend>${(Object.keys(presets) as Quality[]).map((k) => `<button id="quality-${k}" aria-pressed="${k === quality}">${gfx[k]}</button>`).join("")}</fieldset><button id="monitor" aria-pressed="${!meter.hidden}">${gfx.monitor}</button>`,
  );
  views.insertAdjacentHTML(
    "beforeend",
    `<fieldset id="skyOptions"><legend>${skies.title}</legend>${looks.map((k, i) => `<button id="sky-${k}" aria-pressed="${look === k}">${["📅", "🌧️", "☀️", "🍂", "❄️", "🌙"][i]} ${skies[k]}</button>`).join("")}<small>${skies.hint}</small></fieldset>`,
  );
  for (const k of looks)
    el("sky-" + k).onclick = () => {
      look = k;
      lastSound = -1000;
      dirty = true;
      views.close();
    };
  el("monitor").onclick = () => {
    meter.hidden = !meter.hidden;
    measureStart = frames = 0;
    meter.textContent = gfx.idle;
    el("monitor").setAttribute("aria-pressed", String(!meter.hidden));
  };
  for (const k of Object.keys(presets) as Quality[])
    el("quality-" + k).onclick = () => {
      if (k === quality) return;
      quality = k;
      try {
        localStorage.setItem("quality", k);
      } catch {}
      const shadow = presets[k].shadow;
      renderer.shadowMap.enabled = !!shadow;
      sun.shadow.map?.dispose();
      sun.shadow.map = null;
      sun.shadow.mapSize.setScalar(shadow || 1024);
      renderer.shadowMap.needsUpdate = true;
      for (const btn of views.querySelectorAll("#quality button"))
        btn.setAttribute("aria-pressed", String(btn.id === "quality-" + k));
      resize();
    };
  el("closeViews").onclick = () => views.close();
  el("orbit").onclick = () => {
    views.close();
    orbit = true;
    setPhoto(true);
  };
  el("lowView").onclick = () => {
    pitch = 0.44;
    wheel = Math.log(3 / state.scale);
    dirty = true;
    views.close();
  };
  el("planView").onclick = () => {
    pitch = 1.36;
    dirty = true;
    views.close();
  };
  el("photo").onclick = () => {
    views.close();
    setPhoto(true);
  };
  for (let i = 1; i <= 3; i++) {
    const id = key + "-" + i;
    let saved: typeof start | undefined;
    try {
      saved = JSON.parse(localStorage.getItem(id) || "null");
    } catch {}
    const ready =
      saved &&
      [saved.x, saved.z, saved.angle, saved.scale].every(Number.isFinite) &&
      saved.scale > 0;
    const row = document.createElement("div");
    row.innerHTML = `<button id="view${i}" ${ready ? "" : "disabled"}>${sc.slot} ${i}</button><button id="save${i}" ${ready ? 'class="remove"' : ""}>${ready ? sc.remove : sc.save}</button>`;
    views.append(row);
    if (ready)
      el("view" + i).onclick = () => {
        views.close();
        const { x, z, angle, scale } = saved!;
        state = { ...start, x, z, angle, scale };
        choose("move");
        draw();
        saveGame();
      };
    el("save" + i).onclick = () => {
      const { x, z, angle, scale } = state;
      try {
        if (ready) localStorage.removeItem(id);
        else localStorage.setItem(id, JSON.stringify({ x, z, angle, scale }));
      } catch {
        window.alert(sc.failed);
      }
      showViews();
    };
  }
  el("walk").onclick = () => {
    const at = state.selected ?? state;
    views.close();
    keys.clear();
    pointers.clear();
    choose("move");
    selectMap("off");
    walker.enter(at);
    if (walker.active) {
      marker.visible = false;
      setGrid(false);
      parcel.group.visible = false;
      scene.fog = haze;
    }
  };
  if (!views.open) views.showModal();
}
cameraBtn.onclick = showViews;
