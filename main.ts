import { propertyDetails } from "./property-details";
import { propertyText as pt } from "./tr";
import { mountFullscreen } from "./fullscreen";
import {
  parcel as parcelIndex,
  snapRoad,
  sampleStroke,
  encodePath,
  decodePath,
} from "./survey.ts";
import { blockMaterial } from "./blocks";
import { cityBudget } from "./economy";
import { waterClock } from "./water";
import {
  restoreZones,
  applyZones,
  develop,
  frontier,
  zoneable,
  zoneDepth,
  pack,
  zoneKinds,
} from "./zoning";
import { zoneShelf } from "./zone-shelf";
import { zoneOverlay, type Patch } from "./zone-overlay";

import { operations } from "./operations";
import { thematic } from "./thematic";
import { themes } from "./tr";
import {
  restoreGrid,
  expand,
  services as utilitiesList,
} from "./infrastructure";
import { loadDistrict, glass } from "./district";
import { simulationClock } from "./simulation";
import { walking } from "./walking";
import { hall, sites, pendingWaste, landfillLimit } from "./government";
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
import { starter } from "./starter.ts";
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
import { decks, surfaceCells, minOverpass, type Lift } from "./viaduct.ts";
import { wardUI } from "./ward-ui";
import { middle, palette } from "./wards";
import { joint, projectPrice } from "./config";
import { site } from "./council";
import { blockMiddle, blockOf, clearable, landFor, landlord } from "./estate";
import { blockPatches, claimBar } from "./estate-ui";
import { civicText as civic } from "./tr";
import { landscapeText as garden } from "./tr";
import { decorCost, landCost, type Decor, type Sculpt } from "./config";
import { paintable, coastal } from "./city";
import { districts } from "./regions";
import { zoomDetail, spatialLabels, frameGate, paces, restFor, viewport, presets, type Pace, type Quality } from "./graphics";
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
import { routine } from "./routine";
import { streetLife } from "./life";
import { surface, elevation } from "./world";
import { price, roads, home, shop, type Road, carFree } from "./config";
import { groups } from "./architecture";
import { tabs } from "./tr";
import { editor } from "./name-editor";
import { targets, type Axis } from "./names";
import { naming } from "./tr";
import { land } from "./land";
import { sound } from "./sound";
import { threshold, bounds, inside } from "./city";
import { landText } from "./tr";
import {officeLots, offerBand} from "./radial";
import {circularText as ringText} from "./tr";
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
import { budget, mood } from "./economy";
import { supplyText as st } from "./tr";
import {
  config,
  zonedOnly,
  progression,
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
import {developGround} from "./groundcover";
import { landscape } from "./terrain";
import { start, reduce, tile } from "./world";
import { tr } from "./tr";
import "./style.css";
import "./interface.css";
import "./hud.css";
import "./control.css";
import "./construction.css";
import { roadShelf } from "./road-shelf";
import { ix, tiltHelp } from "./tr";
import { commandCenter, symbol, updateMoveButton } from "./command";
import "./metropolis.css";
import "./skin.css";
import "./dialogs.css";
import "./finish.css";
import { moodCard } from "./mood-card";
import { horizon } from "./horizon";
import {daylight} from "./daylight";
commandCenter();
const handheld = matchMedia("(pointer:coarse)").matches;
let pace: Pace = "auto",
  resting = 1,
  touched = performance.now();
let quality: Quality = handheld ? "low" : "medium";
try {
  const saved = localStorage.getItem("quality");
  if (saved && Object.hasOwn(presets, saved)) quality = saved as Quality;
} catch {}
const renderer = new T.WebGLRenderer({ antialias: !handheld });
const drawDaylight = daylight(renderer);
const canvas = renderer.domElement;
document.body.append(canvas);
renderer.shadowMap.enabled = !!presets[quality].shadow;
renderer.shadowMap.autoUpdate = false;
renderer.shadowMap.needsUpdate = true;
renderer.shadowMap.type = T.PCFShadowMap;
const scene = new T.Scene(),
  camera = new T.PerspectiveCamera(31, 1, 0.025, 240);
// Low enough to see the skyline against the mountains.
const lowest = 0.2;
let pitch = 0.84,
  wheel = 0;
let destination: Point | undefined;
// The light renderer has no grading pass, so its curve keeps the contrast.
function setFilm() {
  const light = quality === "low";
  renderer.toneMapping = light ? T.NeutralToneMapping : T.AgXToneMapping;
  renderer.toneMappingExposure = light ? 1.4 : 1.62;
}
setFilm();
const mist = new T.Fog(0xbacddb, 20, 60);
scene.fog = mist;
scene.background = new T.Color("#a6dedb");
const sun = new T.DirectionalLight(0xffecc8, 2.15);
sun.position.set(-27,27,16);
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
sun.shadow.normalBias = 0.0065;
sun.shadow.radius=1.65;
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
  skyNight = new T.Color("#3a5288");
// The sun crosses the sky in small steps; shadows are redrawn once per step.
// Its shadow volume hugs the visible ground to keep edges crisp up close.
const sunWay = new T.Vector3(-0.65, 0.65, 0.39);
let sunStep = -1,
  sunReach = 31;
function placeSun() {
  const at = walker.active ? walker.pos : state,
    texel = (2 * sunReach) / sun.shadow.mapSize.x;
  const x = Math.round(at.x / texel) * texel,
    z = Math.round(at.z / texel) * texel;
  sun.target.position.set(x, 0, z);
  sun.position.set(x, 0, z).addScaledVector(sunWay, 46);
  renderer.shadowMap.needsUpdate = true;
}
function reachSun(radius: number) {
  const next = Math.min(36, Math.max(8, 2 * Math.ceil((radius * 1.12 + 2) / 2)));
  if (next === sunReach) return;
  sunReach = next;
  const c = sun.shadow.camera;
  c.left = c.bottom = -next;
  c.right = c.top = next;
  c.updateProjectionMatrix();
  sun.shadow.normalBias = 0.0025 + next * 0.00022;
  placeSun();
}
function aimSun(phase: number) {
  const step = Math.round(Math.min(0.5, phase) * 400);
  if (step === sunStep) return;
  sunStep = step;
  const day = step / 200,
    height = T.MathUtils.degToRad(24 + 20 * Math.sin(day * Math.PI)),
    turn = T.MathUtils.degToRad(-112 + 92 * day);
  sunWay.set(
    Math.sin(turn) * Math.cos(height),
    Math.sin(height),
    Math.cos(turn) * Math.cos(height),
  );
  placeSun();
}
const paintSky = horizon(scene, sunWay);
function updateAir(now: number) {
  if (lastWeatherDay !== city.day) {
    lastWeatherDay = city.day;
    if (!soloName) clock.next(now);
  }
  const phase = Math.min(
    1,
    Math.max(
      0,
      (coop.elapsed() ?? clock.elapsed(now)) / (config.daySeconds * 1000),
    ),
  );
  const c = climate(city.day, city.seed ?? 0, phase, look);
  const rain = c.weather === "rain";
  waterClock.value = (now / 1000) % 10000;
  if (setSeason(c.season)) dirty = true;
  const badge = el("skyBadge");
  if (badge) {
    const icon =
      c.night > 0.5 ? "☾" : rain ? "☂" : c.weather === "snow" ? "❄" : "☼";
    if (badge.textContent !== icon) badge.textContent = icon;
    badge.title = skies.seasons[c.season];
  }
  const night = c.night;
  sun.intensity = (rain ? 1.35 : 4.3) * (1 - 0.82 * night);
  hemi.intensity = (rain ? 1.15 : 0.8) + night * 0.35;
  scene.environmentIntensity = 0.5 * (1 - 0.86 * night);
  aimSun(night > 0.5 ? 0.3 : phase);
  blockMaterial.emissiveIntensity = night * 0.86;
  glass.emissiveIntensity = night * 0.74;
  hemi.color.set("#dfedff").lerp(skyNight, night * 0.64);
  sun.color.set("#ffe5c2").lerp(skyDusk, c.dusk).lerp(skyNight, night);
  (scene.background as T.Color)
    .copy(skyDay)
    .lerp(skyDusk, c.dusk)
    .lerp(skyNight, night);
  paintSky(now, night);
  windowGlass.emissiveIntensity = night * 0.85;
  trafficFrame = {time:clock.motion(now),rain,night};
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
    clock.motion(now),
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

// Only interface flourishes follow this preference. Traffic and weather are
// the simulation itself; freezing them makes the city look broken.
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const terrainStream = landscape(scene, handheld);
const { focus, clearLots, setGrid, setSeason } = terrainStream;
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
const buttons = { move: 1, road: 2, catalog: 3, decor: 6, remove: 7, undo: 8 };
type Button = keyof typeof buttons;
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
let density = 0;
const homeBands = [
  ["house", "cabin", "bungalow", "stone", "family", "chalet"],
  ["terrace", "duplex", "villa", "mansion", "loft"],
  ["flats", "studio", "residence", "tower"],
];
function lotCards(items: Lot[], population: number) {
  const atlas = Object.keys(lots).filter((k) => !zonedOnly.has(k));
  return items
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
   }).join("");
}
function specialLots(box: HTMLElement, sector: "homes" | "shops" | "industry") {
  const items = list.filter(k => !zonedOnly.has(k) && (sector === "homes" ? home(k)
    : sector === "industry" ? plant(k) : shop(k) && !plant(k)));
  box.innerHTML = lotCards(items, residentsOf(city, coop.uid || "local"));
  box.onwheel = e => {
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault();
      box.scrollLeft += e.deltaY;
    }
  };
  for (const k of items) {
    const star = box.querySelector<HTMLButtonElement>("#star-" + k)!;
    star.onclick = () => {
      rememberLot(k, true);
      star.setAttribute("aria-pressed", String(stars.includes(k)));
      star.textContent = stars.includes(k) ? "★" : "☆";
    };
    box.querySelector<HTMLButtonElement>("#lot-" + k)!.onclick = () => {
      rememberLot(k);
      choose(k);
    };
  }
}
function catalogue() {
  const active =
    group === "homes"
      ? "catalog"
      : group === "public"
        ? "quick-public"
        : sub === "production"
          ? "industry"
          : "quick-shops";
  for (const btn of document.querySelectorAll<HTMLButtonElement>(
    "#tools button",
  ))
    btn.dataset.current = String(btn.id === active);
  const population = residentsOf(city, coop.uid || "local");
  const sections =
    group === "homes"
      ? []
      : group === "public"
        ? publicGroups
        : sub === "production"
          ? []
          : shopGroups.filter((k) => k !== "production");
  const items = (
    filterBy === "recent" ? recent : filterBy === "stars" ? stars : list
  )
    .filter(
      (k) =>
        !unlockedOnly ||
        (threshold(city, k) <= city.peak &&
          population >= personalGate(city, k)),
    )
    .filter((k) => !zonedOnly.has(k) && !joint(k) && (k !== "fund" || coop.active))
    .filter((k) =>
      fold(query)
        ? fold(ui[k]).includes(fold(query))
        : filterBy !== "all" ||
          (group === "homes"
            ? home(k) && homeBands[density].includes(k)
            : groups[sub].includes(k)),
    );
  panel.dataset.view = "catalog";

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
 <div class="tabs subs">${group === "homes" && !query && filterBy === "all" ? ["Müstakil", "Orta yoğunluk", "Apartmanlar"].map((t, i) => `<button id="density-${i}" aria-pressed="${density === i}">${t}</button>`).join("") : ""}${(query || filterBy !== "all" ? [] : sections).map((k) => `<button id="sub-${k}" aria-pressed="${k === sub}">${tabs[k]}</button>`).join("")}</div>
 <div class="lots">${lotCards(items, population)}</div>`;
  const box = panel.querySelector<HTMLElement>(".lots")!;
  if (!items.length) box.textContent = sc.empty;
  if (!typing) box.scrollTop = oldScroll;
  box.onwheel = (e) => {
    if (
      Math.abs(e.deltaY) > Math.abs(e.deltaX) &&
      box.scrollWidth > box.clientWidth
    ) {
      e.preventDefault();
      box.scrollLeft += e.deltaY;
    }
  };
  for (const k of items)
    el("star-" + k).onclick = () => {
      rememberLot(k, true);
      catalogue();
    };
  el("hideMenu").onclick = () => panel.close();
  panel.querySelector(".heading")!.firstChild!.textContent =
    query || filterBy !== "all"
      ? "Yapı ara"
      : group === "homes"
        ? "Konut"
        : group === "public"
          ? "Hizmetler"
          : sub === "production"
            ? "Sanayi"
            : "Ticaret";
  if (group === "homes" && !query && filterBy === "all")
    for (let i = 0; i < 3; i++)
      el("density-" + i).onclick = () => {
        density = i;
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
let pointerWorld: Point = { x: 0, z: 0 },
  roadStart: Point | undefined,
  curveBend = 0.22;
const curvature = document.querySelector<HTMLInputElement>("#curvature")!;
curvature.oninput = () => {
  if (draft?.stroke) {
    curveBend = curvature.valueAsNumber / 100;
    draft.stroke.bend = curveBend;
    refresh();
  }
};
const sketch = document.createElementNS("http://www.w3.org/2000/svg", "svg");
sketch.id = "roadSketch";
document.body.append(sketch);
const continuous = () =>
  tool === "road" &&
  (hand || !coop.active) &&
  (alignment === "free" || alignment === "arc") &&
  !widening &&
  !lift;
function sketchPath() {
  const path = draft?.stroke,
    drawn = draft?.path && decodePath(draft.path);
  if ((!path && !drawn) || !continuous()) {
    sketch.replaceChildren();
    return;
  }
  const project = (q: Point) => {
    const v = new T.Vector3(
      q.x,
      surface(q.x, q.z, ground(city)) + 0.078,
      q.z,
    ).project(camera);
    return [(v.x + 1) * innerWidth * 0.5, (1 - v.y) * innerHeight * 0.5].map(
      (n) => n.toFixed(1),
    );
  };
  const ends = (
    drawn ? [drawn[0], drawn.at(-1)!] : [path!.start, path!.finish]
  ).map(project);
  const points = (
    drawn ?? Array.from({ length: 33 }, (_, i) => sampleStroke(path!, i / 32))
  )
    .map((p) => project(p).join(","))
    .join(" ");
  const ink = el("ok").disabled ? "#ff8771" : "#b3fff2";
  sketch.innerHTML = `<polyline points="${points}" stroke="${ink}" stroke-width="2" fill="none" stroke-dasharray="5 5"/>${ends.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" stroke="${ink}" stroke-width="2.5" fill="#102639b0"/>`).join("")}`;
}

// Freehand drawing keeps every pointer sample until the stroke is committed.
let hand = true,
  scribble: Point[] = [],
  rawWorld: Point = { x: 0, z: 0 };
let lift: Lift | undefined;
const shelf = roadShelf(
  (s) => {
    hand = !!s.hand;
    alignment =
      s.alignment ??
      (!s.lift && !s.upgrade && !coop.active ? "free" : undefined);
    if (coop.active && !hand && s.road !== "street") alignment = undefined;
    lift = s.lift;
    widening = !!s.upgrade;
    road = s.road;
    turn = 0;
    choose("road");
  },
);
let busId = 1;
function railPanel() {
  panel.dataset.view = "rail";
  const network = life.rail();
  panel.innerHTML = `<div class="heading">Ulaşım<button id="hideMenu" aria-label="${tr.close}">×</button></div>
 <div class="tabs"><button id="railBack">Otobüs</button><button aria-pressed="true">Tren ve tramvay</button></div><p>${rt.intro}</p>${tracks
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
   .join("")}`;
  panel.scrollTop = 0;
  el("hideMenu").onclick = () => panel.close();
  el("railBack").onclick = () => {
    mode = "transit";
    busPanel();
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
  panel.innerHTML = `<div class="heading">Ulaşım<button id="hideMenu" aria-label="${tr.close}">×</button></div>
 <div class="tabs"><button aria-pressed="true">Otobüs</button><button id="busBack">Tren ve tramvay</button></div><p>${busText.intro}</p><div class="busList">${life
   .routes()
   .map((l) => {
     const b = life.buses().find((v) => v.line.id === l.id);
     return `<button id="bus-${l.id}"><strong style="--route:${l.color}">${l.id}</strong><div>${busText.names[l.id - 1]} · ${l.stations.length} ${busText.stop}<small>${busText[l.status]}${b ? " · " + l.path.length + " " + busText.length + "<br>" + b.onboard + " " + busText.onboard + " · " + [...b.waiting.values()].reduce((a, n) => a + n, 0) + " " + busText.waiting : ""}</small></div><em>+ ${decorCost.stop} 🪙</em></button>`;
   })
   .join("")}</div>`;
  el("hideMenu").onclick = () => panel.close();
  el("busBack").onclick = () => {
    mode = "rail";
    railPanel();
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
  for (const btn of document.querySelectorAll<HTMLButtonElement>(
    "#tools button",
  ))
    btn.dataset.current = String(btn.id === "decor");
  panel.dataset.view = "decor";
  const cats = Object.keys(decorGroups) as (keyof typeof decorGroups)[];
  const cost = { ...decorCost, ...landCost };
  panel.innerHTML = `<div class="heading">${garden.title}<button id="hideMenu">×</button></div>
 <div class="greenTabs">${cats.map((k) => `<button id="green-${k}" aria-pressed="${category === k}">${garden[k]}</button>`).join("")}</div>
 <div class="greenCards">${decorGroups[category].map((k) => `<button id="plant-${k}"><span>${art[k]}</span>${garden[k]}<em>${cost[k]} 🪙${paintable(k as Decor) ? " / " + garden.per : ""}</em></button>`).join("")}</div>
 <p>${category === "terrain" ? garden.open : category === "beach" ? garden.shore : garden.tips}</p>`;
  el("hideMenu").onclick = () => panel.close();
  if (category === "terrain") {
    const level = document.createElement("button");
    level.id = "grade";
    level.textContent = tabs.grade + " · " + config.grade + " 🪙";
    level.onclick = () => {
      panel.close();
      sculpt = undefined;
      choose("grade");
    };
    panel.querySelector(".greenCards")!.prepend(level);
  }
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
el("statusBar").prepend(stats);
const crest = document.createElement("button");
crest.id = "crest";
const logo = document.querySelector("header svg")!;
logo.replaceWith(crest);
crest.append(logo);
crest.onclick = () => {
  if (panel.open) panel.close();
  mode = "story";
  showStory(city, coop.uid || "local", !coop.active, true);
  panel.showModal();
};
let report = budget(city.board, city.rate);
let soloReportCity: City | undefined;
let mode:
  | "story"
  | "rail"
  | "transit"
  | "supply"
  | "decor"
  | "catalog"
  | "budget" = "budget";
const signed = (n: number) => (n >= 0 ? "+" : "") + n;
const pins = document.createElement("div");
pins.id = "pins";
document.body.append(pins);
let labels: { node: HTMLElement; point: Point; height: number }[] = [];
const nearbyLabels=spatialLabels<(typeof labels)[number]>();
const remoteLabels:typeof labels=[];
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
        !soloName && onlineStarted ? city.board : undefined,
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
          ? next.radial ? center(officeLots(next.capacity)[mine.slot!]) : { x: middle(mine).x < 10 ? 5 : 15, z: middle(mine).z + 0.5 }
          : { x: 10, z: 0 }),
        angle: 0,
        scale: innerWidth < innerHeight ? 0.65 : 0.78,
      };
    const previousLot =
      city.boulevard && city.wards?.find((w) => w.owner === coop.uid);
    if (mine && previousLot && mine.cells.length > previousLot.cells.length) {
      if(next.radial){
        const target=offerBand(next,previousLot);
        state={...state,x:target.edge,z:target.z,selected:null};
      }else{
        const [x, z] = mine.cells.at(-48)!.split(",").map(Number);
        state = { ...state, x: x + 1.5, z: z + 5.5, selected: null };
      }
      play("expand");
    }
    if (utilitiesList.some((k) => k === view)) {
      view = "off";
      legend.hidden = true;
      mapBtn.setAttribute("aria-pressed", "false");
    }
    city = { ...next, multiLot: true, legacyRadius: false };
    hud(!changed);
    if (changed) rebuild();
    refresh();
  },
  choose,
  () => {
    paintMarks();
    dirty = true;
  },
  () => state.selected ?? null,
  (p) => {
    state = { ...state, x: p.x, z: p.z };
    send({ type: "select", ...p });
  },
  () => claimLand(true),
  (title, save, sandbox) => {
    cityLayer.track(undefined, {}, 0);
    lastWeatherDay = -1;
    look = "auto";
    soloName = title;
    demoCity = !!save?.demo;
    city = save
      ? { ...save.city, multiLot: true, legacyRadius: false }
      : {
          ...fresh(),
          cash: sandbox ? config.sandboxCash : config.openingCash,
          ...(sandbox
            ? { sandbox: true, sides: { ...config.sandboxArea } }
            : {}),
        };
    if (city.zones) city.zones = restoreZones(city, city.zones);
    city.steady = 2;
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
      growTown(now);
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
let hover: Point | undefined;
const patches = zoneOverlay(scene),
  estateMap = zoneOverlay(scene);
let claiming = false,
  pickedBlock: string | undefined;
const claimTools = claimBar(
  (a) => coop.estate(a),
  () => claimLand(false),
);
/** Turns the block picker of a shared town on or off. */
function claimLand(on: boolean) {
  if (on) choose("move");
  claiming = on && !!city.estates;
  pickedBlock = undefined;
  document.body.classList.toggle("claiming", claiming);
  if (claiming) {
    pitch = 1.1;
    state = { ...state, scale: Math.min(state.scale, 0.42), selected: null };
  } else claimTools.hide();
  paintEstates();
  refresh();
}
let estateStamp = "";
function paintEstates() {
  const shown =
    !!city.estates &&
    (claiming || tool !== "move" || zoning !== undefined || view === "owner");
  if (claiming) claimTools.show(city, me(), pickedBlock);
  const stamp = shown
    ? JSON.stringify([claiming, pickedBlock, city.estates!.blocks, city.cuts.length, me()])
    : "";
  if (stamp === estateStamp) return;
  estateStamp = stamp;
  estateMap.show(
    shown
      ? blockPatches(city, me(), (id) => coop.ownerColor(id), claiming, pickedBlock)
      : [],
    ground(city),
  );
  dirty = true;
}
const me = () => (coop.active ? coop.uid || "local" : "local");
const zoneTools = zoneShelf((use) => {
  zoning = use;
  hover = undefined;
  updateMoveButton(use !== undefined);
  el("move").setAttribute("aria-pressed", String(use === undefined));
  paintZones();
}, specialLots);
function openZoning(use?: number) {
  choose("move");
  selectMap("off");
  send({ type: "clear" });
  document.body.classList.add("zoning");
  zoneTools.open(use);
}
el("zoning").onclick = () =>
  zoneTools.visible ? zoneTools.hide() : openZoning();
/** Repaint the coloured cells and the palette after any change. */
function paintZones() {
  if (zoneTools.visible) zoneTools.paint(city, report, me());
  paintEstates();
  const on = zoning !== undefined || (tool === "road" && !!city.zones?.length);
  if (!on) {
    patches.show([], ground(city));
    patches.preview([], ground(city));
    return;
  }
  const cells: Patch[] = (city.zones ?? []).map((z) => ({
    x: z.x,
    z: z.z,
    color: zoneKinds[z.use].color,
    alpha: z.owner && z.owner !== me() ? 0.2 : 0.46,
  }));
  // Zoned cells too narrow or too deep for any building turn red.
  const idle = new Set<string>();
  for (const use of new Set((city.zones ?? []).map((z) => z.use)))
    for (const p of pack(city, myZones(use), use).waste) idle.add(key(p));
  for (const c of cells) if (idle.has(key(c))) c.color = idleColor;
  if (zoning !== undefined) {
    const taken = new Set((city.zones ?? []).map(key));
    for (const p of frontier(city, zoneDepth(zoning)))
      if (!taken.has(key(p)) && mayZone(p)) cells.push({ ...p, color: "#ffffff", alpha: 0.13 });
  }
  patches.show(cells, ground(city));
  previewZone();
}
const idleColor = "#ff4b3e";
const mayZone = (p: Point) =>
  !city.estates || landFor(city, me(), p) === "own";
const myZones = (use: number) =>
  (city.zones ?? []).filter(
    (z) => z.use === use && (!z.owner || z.owner === me()),
  );
function previewZone() {
  const valid = hover && zoneable(city, hover) && mayZone(hover);
  patches.preview(zoning === undefined || !hover ? [] : [{
    ...hover, color: zoning < 0 || !valid ? "#ff5a4a" : zoneKinds[zoning].color, alpha: 0.66,
  }], ground(city));
  dirty = true;
}
function commitZone(at: Point) {
  const use = zoning!;
  const next = applyZones(city, [at], use, coop.active ? me() : undefined);
  if (next === city) {
    play("error");
    previewZone();
    return;
  }
  play("road");
  if (coop.active) {
    void coop.zone(use, [at.x, at.z]);
    previewZone();
    return;
  }
  city = next;
  saveGame();
  grownAt = clock.motion(performance.now());
  paintZones();
}
let grownAt = 0;
/** Private builders work while time runs, a building every couple of seconds. */
function growTown(now: number) {
  if (!city.zones?.length || demoCity || walker.active) return;
  if (coop.active) {
    if (now - grownAt < 5000) return;
    grownAt = now;
    if (coop.ready() && develop(city, { owner: me(), report }) !== city)
      void coop.develop();
    return;
  }
  const motion = clock.motion(now);
  if (!clock.speed || motion - grownAt < 2200) return;
  grownAt = motion;
  const next = develop(city, { report, count: clock.speed > 1 ? 2 : 1 });
  if (next === city) return;
  cityLayer.track(city.board, next.board, now);
  city = next;
  if (city.grid) city.grid = restoreGrid(city.grid, city.board);
  saveGame();
  hud();
  rebuild();
  refresh();
}
// The solo clock drives growTown itself; a shared town has no such timer.
setInterval(() => {
  if (coop.active) growTown(performance.now());
}, 1000);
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
  (i) => openZoning([0, 1, 10, 2][i]),
);
el("statusBar").prepend(el("simulation"));
el("purse").before(el("operations"));
el("infoRail").append(el("network"));
const overlay = tunnelOverlay();
const isBore = (k?: Lift) => k === "bore" || k === "unbore";
let underground = false,
  tunnelDraft: { cells: Point[]; bad: boolean } | undefined;
const mapBtn = document.createElement("button");
mapBtn.id = "layers";
mapBtn.title = mapText.title;
mapBtn.setAttribute("aria-label", mapText.title);
mapBtn.innerHTML = symbol("layers") + "<span>Haritalar</span>";
el("infoRail").prepend(mapBtn);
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
  dirty = true;
}
// Remote cursors change many times a minute. Refresh only their own labels.
function paintMarks() {
  for(const l of remoteLabels)l.node.remove();
  remoteLabels.length=0;
  for (const mark of coop.marks.values()) {
    label(mark.point, mark.text, 0.6, true);
    const remote=labels.pop()!;
    remoteLabels.push(remote);
    const {node}=remote;
    node.dataset.mark = "";
    node.style.background = mark.color;
  }
}
const moods = moodCard((t) => {
  if (!t.action) return;
  if ("tool" in t.action) {
    if (t.action.zone !== undefined) {
      openZoning(t.action.zone);
      return;
    }
    choose(t.action.tool);
    return;
  }
  if (t.action.panel === "utilities") el("network").click();
  else openPanel(t.action.panel);
});
stats.onpointerover = (e) => {
  const joy = (e.target as Element).closest(".joy");
  if (!joy || e.pointerType !== "mouse") return;
  const r = joy.getBoundingClientRect();
  moods.town(city, report, r.left + r.width / 2, r.top);
};
stats.onpointerleave = () => moods.leave();
// Resting the pointer on a home explains it, even while its badge is hidden.
let rest = 0;
canvas.addEventListener("pointermove", (e) => {
  clearTimeout(rest);
  moods.leave();
  if (tool !== "move" || zoning !== undefined || e.buttons || e.pointerType !== "mouse" || walker.active)
    return;
  const { clientX: x, clientY: y } = e;
  rest = window.setTimeout(() => {
    const at = pick(e),
      p = at && occupied(city.board)[key(at)];
    if (p && report.houses.has(p)) moods.home(city, report, p, x, y);
  }, 320);
});
canvas.addEventListener("pointerdown", () => {
  clearTimeout(rest);
  moods.hide();
});
canvas.addEventListener("pointerleave", () => clearTimeout(rest));
const firstSteps = starter((k) =>
  k.startsWith("zone-") ? openZoning(Number(k.slice(5))) : choose(k as Tool),
);
function hud(walletOnly=false) {
  firstSteps.update(city, !!soloName && !demoCity && !coop.active);
  incidents.refresh();
  crest.dataset.level = String(rank(city.peak) + 1);
  crest.title = ct57.title + " · " + ct57.names[rank(city.peak)];
  crest.setAttribute("aria-label", crest.title);
  parcel.update(city, coop.uid);
  if(!walletOnly) report = cityBudget(city, coop.uid || undefined);
  soloReportCity=coop.active?undefined:city;
  updateOperations(city, report);
  heat(view, city, report, life.flow, true);
  for (const k of utilitiesList) el("map-" + k).hidden = !report.utilities;
  pins.replaceChildren();
  labels = [];
  paintZones();
  neighborhoods.refresh();
  if(city.radial){
    const mine=city.wards?.find(w=>w.owner===coop.uid);
    if(mine?.slot!==undefined){
      const office=officeLots(city.capacity)[mine.slot];
      if((coop.dues.office??0)<config.collectionMinimum)label(office,ringText.office,1.55,true);
      for(const [source,amount] of Object.entries(coop.dues)){
        if(amount<config.collectionMinimum)continue;
        const building=source==="office"?office:city.board[source];
        if(!building)continue;
        const point=center(building);
        const node=document.createElement("button");
        node.className="coinPin";
        node.dataset.source=source;
        node.innerHTML='<i aria-hidden="true">◆</i>'+amount.toLocaleString("tr-TR");
        node.title=(source==="office"?ringText.office:ui[city.board[source].kind])+" · "+ringText.collect+" "+amount;
        node.setAttribute("aria-label",node.title);
        node.onclick=async()=>{
          node.disabled=true;
          if(await coop.collect(source)){play("expand");coop.note("+"+amount+" 🪙");}
          else node.disabled=false;
        };
        pins.append(node);
        labels.push({node,point,height:surface(point.x,point.z,ground(city))+(source==="office"?1.55:1.65)});
      }
    }
  }
  if (city.gov) {
    label(hall, town.title, city.radial?2.35:1.58, true);
    labels.at(-1)!.node.title = town.title;
    if (city.gov.site) {
      const percent = Math.floor(100 * (city.gov.stored ?? 0) / landfillLimit);
      label(sites[city.gov.site], town.landfill + " · %" + percent, 1.3, true);
      labels.at(-1)!.node.title = town.landfill;
    }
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
  if (city.estates)
    for (const [id, lord] of Object.entries(city.estates.blocks)) {
      label(blockMiddle(id), lord === me() ? "Alanım" : coop.owner(lord) || "", 0.3, true);
      const n = labels.at(-1)!.node;
      n.className = "placeTag wardLabel lordLabel";
      n.style.background = coop.ownerColor(lord) ?? "";
    }
  paintMarks();
  if (
    !city.radial && !city.board[key({ x: entry.x - 1, z: entry.z })] &&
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
    const pending = pendingWaste(city);
    const markedWaste = new Set<string>();
    for (const p of Object.values(city.board)) {
      if (!building(p.kind)) continue;
      const id = key(p);
      const units = city.gov ? pending[id] : report.utilities?.stock[id];
      const warn=city.gov ? (units ?? 0) >= (city.gov.onRequest?2:1) : report.utilities?.warning(p);
      if (warn && (home(p.kind) || shop(p.kind) || plant(p.kind) || service(p.kind))) {
        markedWaste.add(id);
        const node = document.createElement("button");
        node.className = "wastePin";
        node.type = "button";
        node.dataset.lot = id;
        node.title = ui[p.kind] + " · " + town.bin + " · " + units + " " + town.unit;
        node.setAttribute("aria-label", node.title + " · " + town.binAction);
        node.innerHTML = `<i aria-hidden="true"></i><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7"/></svg><b>!</b>`;
        node.onclick = () => {
          if (city.gov && coop.active) coop.government(true);
          else el("network").click();
        };
        pins.append(node);
        const pos = center(p);
        const floors = home(p.kind) ? houseStyles[p.kind as keyof typeof houseStyles][0] + p.level - 1 : 2;
        labels.push({node,point:pos,height:surface(pos.x,pos.z,ground(city)) + 0.78 + 0.335 * floors});
      } else if (!p.incident && !report.active.has(id))
        label(p, "!", p.kind === "flats" ? 1.4 + p.level * 0.335 : 1.25);
    }
    for (const [p, h] of report.houses) {
      if (markedWaste.has(key(p))) continue;
      const status = mood(h.happy);
      const floors =
        houseStyles[p.kind as keyof typeof houseStyles][0] + p.level - 1;
      label(p, "%" + h.happy, 0.75 + 0.335 * floors, true);
      const node = labels.at(-1)!.node;
      node.className = "mood";
      node.dataset.calm = String(h.happy >= 50);

      node.title = "";
      node.setAttribute(
        "aria-label",
        status.icon + " %" + h.happy + " · 🪙 " + Math.round(h.tax),
      );
      const explain = () => {
        const r = node.getBoundingClientRect();
        moods.home(city, report, p, r.left + r.width / 2, r.top);
      };
      node.onpointerenter = explain;
      node.onclick = explain;
      node.onpointerleave = (e) => {
        if (e.pointerType === "mouse") moods.leave();
      };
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
  const b = report;
  stats.innerHTML = `<b class="calendar"><i id="skyBadge">☼</i> Gün ${city.day}</b><b class="folk">${symbol("people")}<span>Nüfus</span>${b.people.toLocaleString("tr-TR")}</b><b class="joy">${symbol("happy")}<span>Mutluluk</span>%${b.happiness}</b><b class="net ${b.net < 0 ? "loss" : "gain"}">${symbol("net")}<span>Günlük net</span>${signed(b.net)}</b>`;
  const tier = rank(city.peak),
    from = progression.population[tier] ?? 0,
    to = progression.population[tier + 1];
  el("tier").textContent = ct57.names[tier];
  el("growth").title = to
    ? "Sonraki seviye: " + to + " nüfus"
    : "En yüksek seviye";
  (el("growth").firstElementChild as HTMLElement).style.width =
    (to ? Math.min(100, Math.max(0, (100 * (city.peak - from)) / (to - from))) : 100) + "%";
  stats.ariaLabel =
    eco.budget + " · " + ct57.title + " · " + ct57.names[rank(city.peak)];
  if (panel.open) renderPanel();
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
    prizeToast.classList.remove("rank");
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
  prizeToast.classList.toggle("rank", up);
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
  if (mode === "decor") return decorPanel();
  if (mode === "catalog") return catalogue();
  panel.dataset.view = "budget";

  const b = report;
  const next = list
    .filter(
      (k) => !zonedOnly.has(k) && threshold(city, k) > city.peak && (k !== "fund" || coop.active),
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
      ...(b.streets ? [["Yol bakımı (gidere dahil)", b.streets]] : []),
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
function toolPanelOpen() {
  return panel.open && (mode === "catalog" || mode === "decor");
}
function openPanel(which: typeof mode) {
  if (zoning !== undefined || zoneTools.visible) choose("move");
  if (panel.open) panel.close();
  mode = which;
  if (
    tool !== "move" &&
    (which === "catalog" || which === "transit" || which === "decor")
  )
    choose("move");
  if (mode === "catalog") {
    query = "";
    unlockedOnly = false;
    filterBy = "all";
    panel.replaceChildren();
  }
  renderPanel();
  if (mode === "catalog" || mode === "decor") {
    panel.show();
    panel
      .querySelector<HTMLButtonElement>("#hideMenu")
      ?.focus({ preventScroll: true });
  } else panel.showModal();
}
stats.onclick = () => openPanel("budget");
const shortcuts = [["shops"], ["public"]] as const;
function openGroup(value: typeof group) {
  density = 0;
  group = value;
  sub = value === "public" ? "education" : "retail";
  openPanel("catalog");
}
for (const [id] of shortcuts) el("quick-" + id).onclick = () => openGroup(id);
const industryButton = el("industry");
industryButton.onclick = () => {
  group = "shops";
  sub = "production";
  openPanel("catalog");
};
el("transit").onclick = () => openPanel("transit");
document.addEventListener(
  "pointerdown",
  (e) => {
    if (
      toolPanelOpen() &&
      e.target instanceof Element &&
      !panel.contains(e.target) &&
      e.target !== canvas
    )
      panel.close();
  },
  { capture: true },
);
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
  if(item.town==="office")return ringText.office;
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
  return item.signature ? specialText[item.signature].name : ui[k];
}
if(!handheld)developGround(city.board);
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
  output.classList.remove("shortSpan");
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
            ? shop(tool)
            : !home(tool) && !shop(tool) && !plant(tool)),
      ),
    );
  industryButton.setAttribute(
    "aria-pressed",
    String(building(tool) && plant(tool)),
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
  const canCancel = tool !== "move" || zoning !== undefined || claiming;
  updateMoveButton(canCancel);
  if (canCancel) el("move").setAttribute("aria-pressed", "false");
  curvature.hidden = !(touch && draft?.stroke && alignment === "arc");
  if (!curvature.hidden) curvature.value = String(Math.round(curveBend * 100));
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
            (alignment === "circle"
              ? config.rotary + " 🪙"
              : alignment === "arc"
                ? "Çizerken tekerlekle kavisi ayarla"
                : tabs[road])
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
    city.board[key(draft.at)]?.owner !== coop.uid &&
    !clearable(city, coop.uid, city.board[key(draft.at)] ?? { ...draft.at, kind: "road", turn: 0, level: 1, progress: 0 })
  ) {
    tip = city.estates ? ui.estateForeign : onlineText.errors.owner;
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
  const billed = "common" in r ? (r.common ?? 0) : 0;
  if (building(draft.type) && (!r.error || r.error === "funds"))
    suggested = r.board[key(draft.at)];
  el("ok").disabled = !!r.error;
  tip = r.error
    ? (r.error === "flat" && building(draft.type) ? tr.dryLand : ui[r.error]) +
      (r.error === "locked" && building(draft.type)
        ? !(city.estates && landFor(city, me(), draft.at) === "common") &&
          personalGate(city, draft.type) >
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
      (billed
        ? " · Ortak bütçe " + (billed < 0 ? "+" : "−") + Math.abs(billed) + " 🪙"
        : "") +
      " · " +
      (r.cost < 0 ? "+" : "−") +
      Math.abs(r.cost) +
      " 🪙";
  if (draft.path && !r.error)
    tip = tabs[road] + "  ·  " + r.cells.length + " birim  ·  " + (billed
        ? (r.cost ? r.cost + " 🪙 + " : "") + "Ortak bütçe " + billed + " 🪙"
        : r.cost + " 🪙");
  if (draft.stroke && !r.error) {
    const line = draft.stroke;
    const deg =
      (Math.atan2(line.finish.z - line.start.z, line.finish.x - line.start.x) *
        180) /
      Math.PI;
    tip = tabs[road] + "  ·  " + Math.round(deg) + "°  ·  " + (billed
        ? (r.cost ? r.cost + " 🪙 + " : "") + "Ortak bütçe " + billed + " 🪙"
        : r.cost + " 🪙");
    if (alignment === "arc")
      tip += "  ·  Kavis " + Math.round(line.bend * 100) + "%";
  }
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
  if (draft.lift === "raise" && draft.end) {
    const count = 1 + Math.abs(draft.at.x - draft.end.x) + Math.abs(draft.at.z - draft.end.z);
    if (r.error === "liftLength" && count < minOverpass) {
      output.classList.add("shortSpan");
      tip = tabs.flyShort + " · " + (minOverpass - count) + " " + tabs.flyMore + " (" + count + "/" + minOverpass + ")";
      preview({}, r.cells, true, ground(city));
      return;
    }
    if (r.error === "liftLength") tip = tabs.flyLength;
    else if (!r.error) tip += " · " + count + " " + tabs.flyCells;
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
let selectionId = 0;
function choose(k: Tool | "move") {
  selectionId++;
  if (claiming) claimLand(false);
  if (toolPanelOpen()) panel.close();
  if (k !== "road") shelf.hide();
  zoning = undefined;
  hover = undefined;
  document.body.classList.remove("zoning");
  zoneTools.hide();
  if (neighborhoods.active) neighborhoods.stop();
  if (underground || (k !== "move" && view !== "off")) selectMap("off");
  moving = undefined;
  batch = undefined;
  tool = k;
  paintZones();
  setGrid(k !== "move" && !continuous() && !building(k));
  document.body.classList.remove("surveying");
  el("turn").textContent =
    tool === "road" ? ["→", "↓", "←", "↑"][turn] : "↻ " + ui.turn;
  anchor = draft = null;
  send({ type: "clear" });
  refresh();
}
function commit(cmd: Parameters<typeof execute>[1]) {
  // A late multiplayer reply must not cancel a newer selection.
  const submitted = selectionId;
  function finishPlacement() {
    if (submitted !== selectionId) return;
    if (("at" in cmd && service(cmd.type) && tool === cmd.type) ||
        ("from" in cmd && cmd.from) || ("batch" in cmd && cmd.batch))
      choose("move");
  }
  if (coop.active) {
    if ("at" in cmd && joint(cmd.type)) {
      void coop.propose(cmd.type, cmd.at).then((ok) => {
        play(ok ? "fund" : "error");
        if (ok && submitted === selectionId) choose("move");
      });
      return;
    }
    if (cmd.type !== "day") {
      // The predicted city is drawn at once, so the ghost must not linger.
      if (!("from" in cmd && cmd.from) && !("batch" in cmd && cmd.batch)) {
        draft = null;
        refresh();
      }
      void coop.play(cmd).then((ok) => {
        play(ok ? cmd.type : "error");
        if (cmd.type === "ward") neighborhoods.result(ok);
        if (!ok && cmd.type === "undo") {
          tip = edits.blocked;
          dirty = true;
        }
        if (ok) finishPlacement();
      });
    }
    return;
  }
  const next = execute(city, cmd, "local",
    cmd.type==="day" && soloReportCity===city ? report : undefined);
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
      "at" in cmd && !("from" in cmd && cmd.from)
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
  finishPlacement();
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
          ? shelf.open()
          : k === "catalog"
            ? openGroup("homes")
            : choose(k);
el("online").addEventListener("click", saveGame);
el("turn").onclick = spin;
el("multi").onclick = () => {
  batch = batch ? undefined : [];
  draft = null;
  refresh();
};
// Chrome may suppress the compatibility click immediately after a map drag.
el("ok").addEventListener(
  "touchend",
  (e) => {
    const t = e.changedTouches[0],
      button = el("ok");
    if (e.touches.length || !t || button.disabled || button.hidden) return;
    e.preventDefault();
    if (button.contains(document.elementFromPoint(t.clientX, t.clientY)))
      button.click();
  },
  { passive: false },
);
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
  let path: number[] | undefined;
  if (p && anchor && roadStart && hand && continuous()) {
    const last = scribble.at(-1);
    if (e.shiftKey) scribble = [roadStart];
    else if (!last || Math.hypot(rawWorld.x - last.x, rawWorld.z - last.z) > 0.06)
      scribble.push({ ...rawWorld });
    const line = [...scribble];
    // The pointer may rest on an existing street; finish exactly on it.
    if (line.length > 1 && !e.shiftKey) line.pop();
    line.push(pointerWorld);
    if (
      line.some(
        (q) => Math.hypot(q.x - roadStart!.x, q.z - roadStart!.z) > 0.45,
      )
    )
      path = encodePath(line);
  }
  // A plain click in a shared town still places one ordinary road tile.
  const shaped = !(hand && coop.active && !path);
  draft =
    p && tool !== "move"
      ? {
          type: tool,
          bus: tool === "decor" && decoration === "stop" ? busId : undefined,
          decor: tool === "decor" ? decoration : undefined,
          sculpt: tool === "grade" ? sculpt : undefined,
          from: moving,
          at: tool === "road" && alignment === "circle" ? p : (anchor ?? p),
          alignment: tool === "road" && shaped ? alignment : undefined,
          path,
          stroke: continuous() && !path && shaped
            ? {
                start: anchor && roadStart ? roadStart : pointerWorld,
                finish: pointerWorld,
                bend: alignment === "arc" ? curveBend : 0,
              }
            : undefined,
          end: p,
          road,
          lift: tool === "road" ? lift : undefined,
          widen: tool === "road" && widening,
          turn,
          round: true,
          zFirst,
        }
      : null;
  if (draft?.lift === "raise" && draft.end) {
    const { at, end } = draft;
    draft.end = Math.abs(end.x - at.x) >= Math.abs(end.z - at.z)
      ? { x: end.x, z: at.z } : { x: at.x, z: end.z };
  }
  // Streets cross water on straight bridges. Follow the main direction there.
  if (
    draft?.end &&
    anchor &&
    (draft.path || draft.stroke) &&
    plan(city, draft, coop.uid || "local").error === "traceWater"
  ) {
    const { at, end } = draft,
      wide = Math.abs(end.x - at.x) >= Math.abs(end.z - at.z);
    const straight: Build = {
      ...draft,
      path: undefined,
      stroke: undefined,
      alignment: undefined,
      end: wide ? { x: end.x, z: at.z } : { x: at.x, z: end.z },
    };
    const error = plan(city, straight, coop.uid || "local").error;
    if (!error || error === "funds") draft = straight;
  }
  refresh();
}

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
const trafficView = new T.Frustum(), trafficMatrix = new T.Matrix4();
let trafficFrame:{time:number;rain:boolean;night:number}|undefined;
let detailLevel=0;
function render() {
  if(trafficFrame){
    const cam=walker.active?walker.camera:camera;
    cam.updateMatrixWorld();
    trafficView.setFromProjectionMatrix(trafficMatrix.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
    life.update(trafficFrame.time,trafficFrame.rain,trafficFrame.night,trafficView,!walker.active&&detailLevel===2);
    trafficFrame=undefined;
  }
  heat(view, city, report, life.flow);
  drawDaylight(scene,walker.active?walker.camera:camera,quality,resting,+(pace==="save"));
  if (draft?.stroke || draft?.path || sketch.childNodes.length) sketchPath();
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
let cardReport: typeof report | undefined;
const dailyMoney = new Intl.NumberFormat("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
function property(p: Piece, owner: string) {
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
        shop(k) ? st.customers : pt.daily,
        active ? ((shop(k) ? sale?.clients : sale?.output) ?? 0) : 0,
      ],
      [ix.earnings, dailyMoney.format(amount) + " 🪙"],
    );
  } else if (h)
    stats.push(
      [eco.happy, mood(h.happy).icon + " %" + h.happy],
      [ix.daily, dailyMoney.format(h.tax) + " 🪙"],
      [pt.level, p.level],
      [pt.people, h.residents],
    );
  else if (service(k))
    stats.push(
      [ix.maintenance, (active ? config.services[k].fee : 0) + " 🪙"],
      [ix.benefit, active ? "+%" + config.services[k].bonus : "—"],
    );
  const id = key(p);
  const stamp = JSON.stringify([
    id,
    name,
    title,
    owner,
    p.incident?.kind,
    stats,
    p.price,
    p.owner,
    coop.uid,
  ]);
  if (cardReport !== report || stamp !== cardStamp || card.dataset.id !== id) {
    const same = card.dataset.id === id;
    cardReport = report;
    const scroll = same ? output.scrollTop : 0;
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
    const text = document.createElement("div");
    text.className = "propertyFacts";
    text.innerHTML = propertyDetails(city, report, p, active);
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
      (text.querySelector(".priceOptions") ?? text).append(choices);
    }
    card.append(text);
    output.scrollTop = scroll;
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
  // A distant near plane keeps road markings from flickering.
  camera.near = Math.min(2, distance * 0.06);
  camera.updateProjectionMatrix();
  const stretch =
    1 / Math.max(0.29, Math.sin(pitch) - tangent * Math.cos(pitch));
  // Looking along the ground needs a longer view than looking down on it.
  const low = T.MathUtils.smoothstep(0.6 - pitch, 0, 0.3),
    reachOut = low * (quality === "low" || handheld ? 18 : 30);
  const extent = Math.max(reachOut, Math.min(41, h * stretch)),
    wide = Math.max(reachOut, Math.min(50, w * stretch * Math.sin(pitch)));
  mist.near = distance + Math.min(4 + reachOut * 0.3, extent * 0.55);
  mist.far = distance + Math.max(13, extent * (1.8 - low * 0.55));
  if (!document.body.classList.contains("photo"))
    parcel.group.visible = pitch > 0.42;
  mist.color.copy(scene.background as T.Color);
  const viewPort = viewport(x, z, wide, extent * 0.747, angle);
  const radius = Math.hypot(wide, extent);
  detailLevel=zoomDetail(scale,presets[quality].lod,detailLevel);
  const changed = cityLayer.display(
    handheld ? viewport(x, z, radius, radius * 0.747, 0) : viewPort,
    detailLevel>0, detailLevel===2,
  );
  if (
    focus(
      x,
      z,
      wide,
      extent * 0.747,
      angle,
      quality === "ultra" ||
        (quality === "high" && scale > 1) ||
        (quality === "medium" && scale > 1.5),
    ) ||
    changed
  ) {
    placeSun();
  } else if (Math.hypot(sun.target.position.x - x, sun.target.position.z - z) > 1.5)
    placeSun();
  reachSun(radius);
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
  const lord = t && city.estates ? landlord(city, t) : undefined;
  const owner = item?.shared
    ? civic.public
    : item
      ? coop.owner(item.owner)
      : lord
        ? coop.owner(lord) + " alanı"
        : "";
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
    showProperty ? property(item, owner || "") : undefined,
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
  render();
  const placed: { x: number; y: number; w: number }[] = [];
  const bins = new Set<string>();
  for (const { node, point, height } of [...nearbyLabels(labels,viewPort),...remoteLabels]) {
    if (
      node.dataset.calm === "true" ||
      (node.classList.contains("wardLabel") &&
        !neighborhoods.active &&
        (scale > 0.95 || view !== "off") &&
        !(
          node.classList.contains("lordLabel") &&
          (view === "owner" || tool !== "move" || zoning !== undefined)
        )) ||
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
    if(node.classList.contains("coinPin")){
      node.hidden=tool!=="move"||zoning!==undefined||view!=="off"||claiming;
      if(node.hidden)continue;
      if((city.gov?.pending?.[node.dataset.source!] ?? 0) >= (city.gov?.onRequest?2:1))node.style.marginLeft="38px";
    }
    if (node.classList.contains("wastePin")) {
      const cell = Math.floor(px / 36) + "," + Math.floor(py / 36);
      node.hidden = tool !== "move" || zoning !== undefined || claiming ||
        px < 0 || py < 0 || px > innerWidth || py > innerHeight + 36 || bins.has(cell);
      if (node.hidden) continue;
      bins.add(cell);
      node.classList.toggle("odor", unit >= 34 && bins.size <= (handheld ? 12 : 30));
    }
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
        (tool !== "move" && !node.classList.contains("lordLabel")) ||
        placed.some(
          (r) => Math.abs(r.x - px) < r.w + half && Math.abs(r.y - py) < 32,
        );
      if (node.hidden) continue;
    }
    placed.push({ x: px, y: py, w: half });
    node.style.translate = Math.round(px) + "px " + Math.round(py) + "px";
  }
  dirty = cityLayer.late || terrainStream.pending;
}
const walker = walking(
  canvas,
  () => city,
  () => {
    scene.fog = mist;
    parcel.group.visible = true;
    setGrid(tool !== "move" && !continuous() && !building(tool));
    keys.clear();
    dirty = true;
  },
);
const haze = new T.Fog(0xa6dedb, 5, 17);
function resize() {
  renderer.setPixelRatio(Math.min(devicePixelRatio, presets[quality].ratio));
  renderer.setSize(innerWidth, innerHeight);
  dirty = true;
}
window.onresize = resize;
resize();
const dialog = document.querySelector("dialog")!;
dialog.querySelector("button")!.onclick = () => dialog.close();
document.querySelectorAll("nav button,aside button,#settingsControls button").forEach((b) =>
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
const drive = new T.Vector2(),
  glide = new T.Vector2();
let flicked = 0;
window.onkeydown = (e) => {
  if (walker.active) {
    if (e.code === "Escape") walker.exit();
    else keys.add(e.code);
    return;
  }
  if (toolPanelOpen() && e.code === "Escape") {
    panel.close();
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
    /^Digit[0-9]$/.test(e.code)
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
const due = frameGate(handheld);
try {
  const saved = localStorage.getItem("pace") as Pace;
  if (paces.includes(saved)) pace = saved;
} catch {}
for (const e of ["pointerdown", "pointermove", "wheel", "keydown", "touchmove"])
  addEventListener(e, () => (touched = performance.now()), { passive: true, capture: true });
let focused = true;
addEventListener("blur", () => (focused = false));
addEventListener("focus", () => (focused = true));
let last = performance.now();
function frame(now: number) {
  requestAnimationFrame(frame);
  const moving = dirty || keys.size || drive.lengthSq() || glide.lengthSq() || destination || walker.active || Math.abs(wheel) > 0.0001 || (photo && orbit);
  const rest = restFor(pace, moving ? 0 : now - touched, focused);
  if (!due(now, rest)) return;
  resting = rest;
  if (walker.active) {
    last = now;
    walker.step(now, keys);
    const { x, z } = walker.pos;
    const changed = cityLayer.display(viewport(x, z, 15, 11, 0), false);
    if (focus(x, z, 11, 8, 0, quality !== "low") || changed) {
      placeSun();
    }
    reachSun(14);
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
      lowest,
      1.49,
    );
    dirty = true;
  }
  const step = (Math.min(0.05, (now - last) / 1000) * 480) / unit;
  last = now;
  if (photo && orbit) send({ type: "rotate", value: dt * 0.105 });
  // Keys ease in and out. A flicked map glides to a stop.
  const ease = 1 - Math.exp(-14 * dt);
  for (const [axis, more, less] of [["x", "KeyD", "KeyA"], ["y", "KeyS", "KeyW"]] as const) {
    drive[axis] += (+keys.has(more) - +keys.has(less) - drive[axis]) * ease;
    if (Math.abs(drive[axis]) < 0.01) drive[axis] = 0;
  }
  const dx = drive.x,
    dz = drive.y;
  if (glide.lengthSq() > 0.0004 && !pointers.size) {
    send({ type: "pan", dx: glide.x * dt, dz: glide.y * dt });
    glide.multiplyScalar(Math.exp(-5.5 * dt));
  } else if (!pointers.size) glide.set(0, 0);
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
    !namesUI.modal.open;
  if (cityLayer.progress(now, quality, false)) {
    dirty = true;
    renderer.shadowMap.needsUpdate = true;
  }
  if (animate || dirty) updateAir(now);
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
  if (continuous() && alignment === "arc" && anchor && draft?.stroke) {
    curveBend = T.MathUtils.clamp(
      curveBend - Math.sign(e.deltaY) * 0.045,
      -0.62,
      0.62,
    );
    draft.stroke.bend = curveBend;
    refresh();
    return;
  }
  wheel = T.MathUtils.clamp(wheel - 0.001 * e.deltaY, -2, 2);
};
const pointers = new Map<number, T.Vector2>();
// Sample both fingers together so one pointer event cannot twist a tilt.
let pair: T.Vector2[] = [];
let gesture: "tilt" | "transform" | undefined;
let pairFrame = 0;
function resetPair() {
  cancelAnimationFrame(pairFrame);
  pairFrame = 0;
  pair = pointers.size === 2 ? [...pointers.values()] : [];
  gesture = undefined;
}
function movePair() {
  pairFrame = 0;
  if (pointers.size !== 2 || pair.length !== 2) return;
  const [a, b] = pointers.values();
  const [first, second] = pair;
  const dy1 = a.y - first.y, dy2 = b.y - second.y;
  const dy = (dy1 + dy2) / 2;
  const before = second.clone().sub(first);
  const after = b.clone().sub(a);
  if (!gesture) {
    const spread = before.distanceTo(after);
    const dx = (a.x - first.x + b.x - second.x) / 2;
    if (dy1 * dy2 > 0 && Math.abs(dy) > Math.max(5, Math.abs(dx), spread * 0.75))
      gesture = "tilt";
    else if (spread > 7) gesture = "transform";
    else return;
  }
  if (gesture === "tilt") {
    pitch = T.MathUtils.clamp(pitch + dy * 0.005, lowest, 1.49);
    dirty = true;
  } else if (Math.min(before.length(), after.length()) > 5) {
    send({ type: "zoom", value: after.length() / before.length() });
    send({ type: "rotate", value: Math.atan2(before.cross(after), before.dot(after)) });
  }
  pair = [a, b];
}
let tap: T.Vector2 | null = null;
window.onblur = () => {
  anchor = null;
  keys.clear();
  document.body.classList.remove("surveying");
  pointers.clear();
  resetPair();
  tap = null;
};
const point = (e: PointerEvent) => new T.Vector2(e.clientX, e.clientY);
canvas.onpointerdown = (e) => {
  if (toolPanelOpen()) {
    panel.close();
    return;
  }
  if (walker.active) return;
  canvas.setPointerCapture(e.pointerId);
  pointers.set(e.pointerId, point(e));
  glide.set(0, 0);
  flicked = e.timeStamp;
  resetPair();
  if (neighborhoods.drawing && !e.button && pointers.size === 1) {
    neighborhoods.down(pick(e));
    tap = null;
    return;
  }
  if (pointers.size > 1) {
    neighborhoods.cancel();
    document.body.classList.remove("surveying");
    anchor = draft = null;
    refresh();
  } else if (
    !e.button &&
    (tool === "road" || (tool === "decor" && paintable(decoration)))
  ) {
    zFirst = undefined;
    anchor = pick(e);
    roadStart = anchor && continuous() ? pointerWorld : undefined;
    scribble = roadStart ? [roadStart] : [];
    document.body.classList.toggle("surveying", !!roadStart);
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
  if (zoning !== undefined && !e.buttons && e.pointerType === "mouse") {
    hover = pick(e) ?? undefined;
    previewZone();
    return;
  }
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
    if (!pairFrame) pairFrame = requestAnimationFrame(movePair);
  } else if (pointers.size > 2) {
    return;
  } else if (e.buttons & 2) {
    pitch = T.MathUtils.clamp(pitch + (p.y - prev.y) * 0.004, lowest, 1.49);
    send({ type: "rotate", value: (p.x - prev.x) * 0.008 });
  } else {
    const dx = (prev.x - p.x) / unit,
      dz = (prev.y - p.y) / unit / Math.max(0.36, Math.sin(pitch)),
      gap = Math.max(4, e.timeStamp - flicked);
    flicked = e.timeStamp;
    send({ type: "pan", dx, dz });
    glide.lerp(new T.Vector2(dx, dz).multiplyScalar(gap < 80 ? 1000 / gap : 0), 0.35).clampLength(0, 30);
  }
};
canvas.onpointercancel = (e) => {
  if (walker.active) return;
  hover = undefined;
  neighborhoods.cancel();
  anchor = draft = null;
  refresh();
  document.body.classList.remove("surveying");
  pointers.delete(e.pointerId);
  resetPair();
  tap = null;
};
canvas.onpointerup = (e) => {
  // A pause before letting go means the spot was chosen on purpose.
  if (reduced.matches || e.timeStamp - flicked > 60 || pointers.size > 1) glide.set(0, 0);
  if (pairFrame) {
    cancelAnimationFrame(pairFrame);
    movePair();
  }
  if (walker.active) return;
  document.body.classList.remove("surveying");
  pointers.delete(e.pointerId);
  resetPair();
  if (neighborhoods.dragging) {
    neighborhoods.up(pick(e));
    return;
  }
  if (claiming && tap) {
    tap = null;
    const at = pick(e);
    pickedBlock = at ? blockOf(at) : undefined;
    paintEstates();
    return;
  }
  if (zoning !== undefined) {
    const at = tap && tap.distanceTo(point(e)) < 6 ? pick(e) : null;
    if (at) commitZone(at);
    tap = null;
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
    if (draft && !touch && !(draft.lift === "raise" && el("ok").disabled)) commit(draft);
    return;
  }
  if (photo) {
    tap = null;
    return;
  }
  if (!tap) return;
  tap = null;
  const selected = pick(e);
  coop.signal(selected, tool, true);
  if (selected) {
    send({ type: "select", ...selected });
    if(city.board[key(selected)]?.town==="office"){
      const w=city.wards?.find(w=>w.slot!==undefined&&key(officeLots(city.capacity)[w.slot])===key(selected));
      if(w)coop.note(w.name+" · "+ringText.office+(w.owner===coop.uid?" · "+ringText.waiting+" "+(coop.dues.office??0)+" 🪙":""));
      return;
    }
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
    if (!building(p.kind) && p.town!=="office") continue;
    const c = center(p),
      w = p.plot?.w ?? 1,
      d = p.plot?.d ?? 1;
    if (
      Math.abs(c.x - surfaceHit.x) > w + 8 ||
      Math.abs(c.z - surfaceHit.z) > d + 8
    )
      continue;
    const h = p.town==="office" ? 1.15 : home(p.kind)
      ? 0.065 + (houseStyles[p.kind][0] + p.level - 1) * 0.29
      : p.kind === "skyscraper"
        ? 5.2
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
  if (continuous()) {
    rawWorld = { x: v.x, z: v.z };
    pointerWorld = snapRoad(city.board, rawWorld);
    const q = parcelIndex(pointerWorld);
    return tile(q.x, q.z, ground(city)) ? q : null;
  }
  const x = Math.round(v.x),
    z = Math.round(v.z);
  return tile(x, z, ground(city))
    ? !neighborhoods.drawing && zoning === undefined && (tool === "move" || tool === "remove")
      ? plotAnchor(city.board, { x, z })
      : { x, z }
    : null;
}

function rebuild() {
  weatherFX.reset(city.board);
  if(!handheld)developGround(city.board);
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
cameraBtn.innerHTML = symbol("cameraMenu");
cameraBtn.setAttribute("aria-haspopup", "dialog");
el("system").append(cameraBtn);
const settingsControls = el("settingsControls");
mountFullscreen(el("system"));
const views = document.createElement("dialog");
views.id = "views";
views.setAttribute("aria-label", sc.camera);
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
  setGrid(!on && tool !== "move" && !continuous() && !building(tool));
  dirty = true;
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
const paceText: Record<Pace, [string, string]> = {
  save: ["Tasarruf", "30 kare, biraz daha düşük çözünürlük. En serin ve sessiz seçenek."],
  auto: ["Dengeli", "Oynarken 60 kare. Haritaya dokunmadığında 30 kareye iner."],
  full: ["Tam hız", "Her zaman 60 kare. Ekran kartını en çok bu yorar."],
};
function showViews() {
  const key =
    "views5-" +
    (coop.active
      ? new URL(location.href).searchParams.get("city")
      : "solo-" + city.seed);
  views.innerHTML = `<div class="heading">${sc.camera}<button id="closeViews" aria-label="Kapat">×</button></div><h4>Gezinti</h4><div class="pairTools"><button id="walk">${ix.walk}</button><button id="photo">${sc.photo}</button></div><div class="lensTools"><button id="orbit">Sinematik tur</button><button id="lowView">Sokak açısı</button><button id="planView">Plan görünümü</button></div><small>${navigator.maxTouchPoints ? tiltHelp : "Q / E · Eğim &nbsp; WASD · Hareket &nbsp; Sağ sürükle · Döndür"}</small>`;
  views.querySelector(".heading")!.after(settingsControls);
  settingsControls.hidden = false;
  views.scrollTop = 0;
  views.insertAdjacentHTML(
    "beforeend",
    `<fieldset id="quality"><legend>${gfx.title}</legend>${(Object.keys(presets) as Quality[]).map((k) => `<button id="quality-${k}" aria-pressed="${k === quality}">${gfx[k]}</button>`).join("")}</fieldset><fieldset id="pace"><legend>Ekran kartı</legend>${paces.map((k) => `<button id="pace-${k}" aria-pressed="${k === pace}">${paceText[k][0]}</button>`).join("")}<small id="paceHint">${paceText[pace][1]}</small></fieldset><button id="monitor" aria-pressed="${!meter.hidden}">${gfx.monitor}</button>`,
  );
  views.insertAdjacentHTML(
    "beforeend",
    `<fieldset id="skyOptions"><legend>${skies.title}</legend>${looks.map((k) => `<button id="sky-${k}" aria-pressed="${look === k}"><i class="sky" data-sky="${k}"></i>${skies[k]}</button>`).join("")}<small>${skies.hint}</small></fieldset>`,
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
      setFilm();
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
  for (const k of paces)
    el("pace-" + k).onclick = () => {
      pace = k;
      try {
        localStorage.setItem("pace", k);
      } catch {}
      el("paceHint").textContent = paceText[k][1];
      for (const btn of views.querySelectorAll("#pace button"))
        btn.setAttribute("aria-pressed", String(btn.id === "pace-" + k));
      dirty = true;
    };
  el("closeViews").onclick = () => views.close();
  el("orbit").onclick = () => {
    views.close();
    orbit = true;
    setPhoto(true);
  };
  el("lowView").onclick = () => {
    pitch = 0.23;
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
        dirty = true;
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
    document.body.classList.remove("surveying");
    pointers.clear();
    resetPair();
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

// On short screens a chosen card folds its list (see .picked in skin.css);
// any tab or tool button opens it again.
document.addEventListener("click", (e) => {
  const at = e.target as Element | null;
  if (!at?.closest?.("button")) return;
  if (at.closest(".roadList, .zoneList, .greenCards, .geometryModes"))
    document.body.classList.add("picked");
  else if (at.closest(".roadNav, .greenWays, #tools"))
    document.body.classList.remove("picked");
});
