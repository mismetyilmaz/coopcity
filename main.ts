import {
  initial,
  execute,
  plan,
  type Tool,
  type Point,
  type Build,
} from "./city";
import { config } from "./config";
import { ui } from "./tr";
import { layer } from "./buildings";
import * as T from "three";
import { landscape } from "./terrain";
import { start, reduce, tile } from "./world";
import { tr } from "./tr";
import "./style.css";
const icons = {
  grid: "M3 3H21V21H3Z M9 3V21M15 3V21M3 9H21M3 15H21",
  help: "M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12M9 9C9 5 16 6 15 10Q15 11 12 13V14M12 17v.1",
  left: "M3 4V10H9M3 10A9 9 0 1 1 5 18",
  right: "M21 4V10H15M21 10A9 9 0 1 0 19 18",
  minus: "M5 12H19",
  plus: "M5 12H19M12 5V19",
  home: "M20 12A8 8 0 1 1 4 12A8 8 0 1 1 20 12M12 1V6M12 18V23M1 12H6M18 12H23M12 11V13",
};
function btn(k: keyof typeof icons) {
  return `<button id="${k}" title="${tr[k]}" aria-label="${tr[k]}"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[k]}"/></svg>${k === "grid" ? "<span>" + tr.grid + "</span>" : ""}</button>`;
}
document.body.innerHTML = `<header><svg width="54" height="54" viewBox="0 0 54 54"><clipPath id="disc"><circle cx="27" cy="27" r="27"/></clipPath><g clip-path="url(#disc)"><rect width="54" height="54" fill="#a5e3db"/><circle cx="35" cy="16" r="9" fill="#ffcf52"/><path d="M0 18Q21 18 54 49V54H0" fill="#78b54e"/><path d="M0 52Q28 23 54 24V54H0" fill="#267555"/><path d="M16 54Q44 41 30 34Q57 42 29 55" fill="#fffbee"/><path d="M14 10L5 28H10L4 36H24L18 28H23Z" fill="#195b46"/></g></svg><div><strong>${tr.title}</strong><small>${tr.region}</small></div></header><aside>${btn("grid")}<i></i>${btn("help")}</aside><output></output><nav>${btn("left")}${btn("right")}<i></i>${btn("home")}<i></i>${btn("minus")}${btn("plus")}</nav><dialog>${tr.help}<p>${navigator.maxTouchPoints ? tr.mobile : tr.desktop}</p><button>${tr.close}</button></dialog>`;
const renderer = new T.WebGLRenderer({ antialias: true });
const canvas = renderer.domElement;
document.body.append(canvas);
renderer.shadowMap.enabled = true;
renderer.shadowMap.autoUpdate = false;
renderer.shadowMap.needsUpdate = true;
renderer.shadowMap.type = T.PCFShadowMap;
const scene = new T.Scene(),
  camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 160);
scene.background = new T.Color("#a6dedb");
const sun = new T.DirectionalLight(0xffecc8, 2.15);
sun.position.set(-23, 34, 10);
sun.castShadow = true;
Object.assign(sun.shadow.camera, {
  left: -31,
  right: 31,
  bottom: -31,
  top: 31,
  far: 100,
});
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.normalBias = 0.025;
scene.add(new T.HemisphereLight(0xfffaff, 0xf4ded9, 1.65), sun);
const { grid, clearLots } = landscape(scene);
const marker = new T.Mesh(
  new T.BoxGeometry(1, 0.045, 1),
  new T.MeshBasicMaterial({ color: 0xfff5a1, transparent: true, opacity: 0.8 }),
);
scene.add(marker);
let state = start,
  unit = 1,
  dirty = true;
function send(c: Parameters<typeof reduce>[1]) {
  state = reduce(state, c);
  dirty = true;
}
const output = document.querySelector("output")!;
const cityLayer = layer(scene),
  preview = layer(scene, true);
let city = initial,
  tool: Tool | "move" = "move",
  turn = 0,
  anchor: Point | null = null,
  draft: Build | null = null,
  touch = false,
  tip = "";
const buttons = {
  move: '<path d="M12 2v20M2 12h20M8 6l4-4 4 4M8 18l4 4 4-4M6 8l-4 4 4 4M18 8l4 4-4 4"/>',
  road: '<path d="M7 3L3 21M17 3l4 18M12 4v3m0 4v3m0 4v3"/>',
  house:
    '<path fill="#ffc574" d="M4 10v11h16V10L12 3Z"/><path d="M2 11L12 2l10 9M10 21v-7h4v7"/>',
  bridge:
    '<path d="M2 8h20M4 5v13M20 5v13M4 17a8 7 0 0 1 16 0M2 21q3-2 5 0t5 0t5 0t5 0"/>',
  remove: '<path d="M3 6h18M9 6V3h6v3M5 6l2 15h10l2-15M10 10v7m4-7v7"/>',
  undo: '<path d="M8 4L2 10l6 6M3 10h12a6 6 0 0 1 0 12h-4"/>',
};
type Button = keyof typeof buttons;
document.body.insertAdjacentHTML(
  "beforeend",
  `<section>${(Object.keys(buttons) as Button[]).map((k) => `<button id="${k}"><svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${buttons[k]}</svg>${ui[k]}</button>`).join("")}</section><div id="actions"><button id="turn">↻ ${ui.turn}</button><button id="cancel">${ui.cancel}</button><button id="ok">${ui.ok}</button></div>`,
);
const el = (id: string) => document.getElementById(id) as HTMLButtonElement;
const money = document.querySelector("small")!;
document.querySelector("dialog p")!.append(" " + ui.instructions);
function refresh() {
  dirty = true;
  money.textContent = "🪙 " + city.cash.toLocaleString("tr-TR");
  for (const k of Object.keys(buttons))
    el(k).setAttribute("aria-pressed", String(k === tool));
  el("undo").disabled = !city.last;
  el("turn").hidden = tool !== "house";
  el("cancel").hidden = tool === "move";
  el("ok").hidden = !draft || !touch;
  if (!draft) {
    preview({});
    tip =
      tool === "move"
        ? ""
        : ui.tips[tool] +
          (tool === "remove" ? "" : " · " + config[tool] + " 🪙");
    return;
  }
  const r = plan(city, draft);
  el("ok").disabled = !!r.error;
  tip = r.error
    ? ui[r.error]
    : ui[tool] + " · " + (r.cost < 0 ? "+" : "−") + Math.abs(r.cost) + " 🪙";
  preview(
    draft.type === "remove" ? city.board : r.board,
    r.cells,
    !!r.error || draft.type === "remove",
  );
}
function choose(k: Tool | "move") {
  tool = k;
  anchor = draft = null;
  send({ type: "clear" });
  refresh();
}
function commit(cmd: Build | { type: "undo" }) {
  const next = execute(city, cmd, "local");
  if (next === city) {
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
  city = next;
  clearLots(new Set(Object.keys(city.board)));
  cityLayer(city.board);
  renderer.shadowMap.needsUpdate = true;
  draft = null;
  refresh();
  money.animate([{ transform: "scale(1.25)" }, { transform: "scale(1)" }], 300);
}
function spin() {
  turn = (turn + 1) % 4;
  if (draft) draft = { ...draft, turn };
  refresh();
  el("turn").textContent = "↻ " + turn * 90 + "°";
}
for (const k of Object.keys(buttons) as Button[])
  el(k).onclick = () => (k === "undo" ? commit({ type: "undo" }) : choose(k));
el("turn").onclick = spin;
el("cancel").onclick = () => choose("move");
el("ok").onclick = () => {
  if (draft) commit(draft);
};
refresh();
function propose(e: PointerEvent) {
  const p = pick(e);
  touch = e.pointerType !== "mouse";
  draft =
    p && tool !== "move" ? { type: tool, at: anchor ?? p, end: p, turn } : null;
  refresh();
}

function draw() {
  const { x, z, angle, scale, selected: t } = state;
  unit =
    Math.max(
      innerWidth / 23,
      innerHeight / 16,
      Math.min(innerWidth, innerHeight) / 12,
    ) * scale;
  const w = innerWidth / (2 * unit),
    h = innerHeight / (2 * unit);
  Object.assign(camera, { left: -w, right: w, top: h, bottom: -h });
  camera.position.set(x + 40 * Math.sin(angle), 45, z + 40 * Math.cos(angle));
  camera.lookAt(x, 0, z);
  camera.updateProjectionMatrix();
  grid.visible = state.grid;
  document
    .querySelector("#grid")!
    .setAttribute("aria-pressed", String(state.grid));
  marker.visible = !!t;
  if (t) marker.position.set(t.x, t.y + 0.025, t.z);
  const msg =
    tip ||
    (t
      ? [t.water ? tr.water : t.y ? tr.hill : tr.land, t.x + 21, t.z + 21].join(
          " · ",
        )
      : tr.hint);
  if (output.value !== msg) output.value = msg;
  renderer.render(scene, camera);
  dirty = false;
}
function resize() {
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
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
    if (k === "help") dialog.showModal();
    else if (k === "grid" || k === "home")
      send({ type: k === "grid" ? "grid" : "reset" });
    else if (k === "left" || k === "right")
      send({ type: "rotate", value: k === "left" ? -0.3 : 0.3 });
    else send({ type: "zoom", value: k === "plus" ? 1.24 : 1 / 1.24 });
  }),
);
const keys = new Set<string>();
window.onkeydown = (e) => {
  if (dialog.open) return;
  keys.add(e.code);
  if (e.code === "Escape") choose("move");
  if (e.code === "KeyR" && tool === "house") spin();
};
window.onkeyup = (e) => keys.delete(e.code);
let last = performance.now();
function frame(now: number) {
  const step = (Math.min(0.05, (now - last) / 1000) * 480) / unit;
  last = now;
  const dx = +keys.has("KeyD") - +keys.has("KeyA"),
    dz = +keys.has("KeyS") - +keys.has("KeyW");
  if ((dx || dz) && !dialog.open)
    send({ type: "pan", dx: dx * step, dz: dz * step });
  if (dirty) draw();
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
canvas.oncontextmenu = (e) => e.preventDefault();
canvas.onwheel = (e) => {
  e.preventDefault();
  send({ type: "zoom", value: Math.exp(-0.001 * e.deltaY) });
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
  canvas.setPointerCapture(e.pointerId);
  pointers.set(e.pointerId, point(e));
  if (pointers.size > 1) {
    anchor = draft = null;
    refresh();
  } else if (!e.button && tool === "road") {
    anchor = pick(e);
    propose(e);
  }
  tap = !e.button && pointers.size === 1 ? point(e) : null;
};
canvas.onpointermove = (e) => {
  const prev = pointers.get(e.pointerId);
  if (!prev) {
    if (tool !== "move" && e.pointerType === "mouse" && !e.buttons) propose(e);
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
  } else if (e.buttons & 2)
    send({ type: "rotate", value: (p.x - prev.x) * 0.008 });
  else
    send({
      type: "pan",
      dx: (prev.x - p.x) / unit,
      dz: (prev.y - p.y) / unit / 0.7474,
    });
};
canvas.onpointercancel = (e) => {
  anchor = draft = null;
  refresh();
  pointers.delete(e.pointerId);
  tap = null;
};
canvas.onpointerup = (e) => {
  pointers.delete(e.pointerId);
  if (anchor || (tap && tool !== "move")) {
    propose(e);
    anchor = tap = null;
    if (draft && !touch) commit(draft);
    return;
  }
  if (!tap) return;
  tap = null;
  const selected = pick(e);
  if (selected) send({ type: "select", ...selected });
  else send({ type: "clear" });
};
function pick(e: PointerEvent) {
  const ray = new T.Raycaster();
  ray.setFromCamera(
    new T.Vector2(
      (e.clientX / innerWidth) * 2 - 1,
      1 - (e.clientY / innerHeight) * 2,
    ),
    camera,
  );
  for (let i = 7; i >= -1; i--) {
    const v = ray.ray.intersectPlane(
      new T.Plane(new T.Vector3(0, 1, 0), i < 0 ? 0.17 : -i / 4),
      new T.Vector3(),
    );
    if (!v) continue;
    const x = Math.round(v.x),
      z = Math.round(v.z);
    if (tile(x, z)?.y === (i < 0 ? -0.17 : i / 4)) {
      return { x, z };
    }
  }
  return null;
}
