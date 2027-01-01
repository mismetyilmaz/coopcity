import { tr, ui } from "./tr";
export const emblem = `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path fill="#0a2531" stroke="#ffc974" stroke-width="2.5" d="M32 2 59 17v29L32 62 5 46V17Z"/><circle cx="39" cy="21" r="9" fill="#ffca78"/><path fill="#68dec7" d="M12 39V28l7-4v12l4-1V17l7-5v22l4 1V25l6 3v9l5 1v-9l7-4v16Q35 30 12 39"/><path d="M10 42q15-8 39 1Q35 42 28 45q-6 3 9 5l-6 5Q10 49 25 43Q28 41 37 41Q24 38 10 42" fill="#fff9e5"/></svg>`;
const symbols: Record<string, string> = {
  fullscreen: "M9 3H3v6m12-6h6v6M3 15v6h6m6 0h6v-6",
  shrink: "M3 9h6V3m6 0v6h6M3 15h6v6m6 0v-6h6",
  chatButton: "M3 4h18v13H10l-5 4v-4H3ZM7 9h10M7 12h6",
  help: "M9 8c0-5 8-5 7 0 0 2-4 3-4 6m0 3v1M12 2a10 10 0 1 1-.01 0",
  left: "M2 10a10 7 0 1 1 2 6M2 4v6h6",
  right: "M22 10a10 7 0 1 0-2 6m2-12v6h-6",
  home: "M12 2l8 19-8-4-8 4Z M12 2v15",
  minus: "M5 12h14",
  plus: "M5 12h14M12 5v14",
  layers: "M2 8l10-5 10 5-10 5ZM2 12l10 5 10-5M2 16l10 5 10-5",
  cameraMenu: "M10 2h4l.6 2.6 2.2 1.3 2.5-.8 2 3.5-2 1.9v3l2 1.9-2 3.5-2.5-.8-2.2 1.3L14 22h-4l-.6-2.6-2.2-1.3-2.5.8-2-3.5 2-1.9v-3l-2-1.9 2-3.5 2.5.8 2.2-1.3ZM12 8.5a3.5 3.5 0 1 0 .01 0Z",
  people: "M8 4a3 3 0 1 1-.01 0M2 20v-3q6-8 12 0v3M15 4q6 3 0 6m1 3q6 1 6 7",
  happy: "M12 2a10 10 0 1 1-.01 0M8 9v1m8-1v1M7 14q5 7 10 0",
  net: "M2 18l7-8 5 4 8-10M15 4h7v7",
};
export function symbol(k: string) {
  return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9"><path d="${symbols[k]}"/></svg>`;
}
// One icon family: a tinted body, white highlights and dark cut-outs.
const dark = 'fill="#101b26"';
const drawings: Record<string, string> = {
  zoning: '<path fill="#6fdc6a" d="M3 10.5 15 4.5v11L3 21.5z"/><path fill="#55b8ff" d="M17 4.5l12 6v11l-12-6z"/><path fill="#ffc94a" d="M16 17.5l12 6L16 29.5 4 23.5z"/>',
  move: '<path fill="#fff" d="M8 3.5 26 17.2l-8 1.4 4.3 8.5-3.9 1.9-4.2-8.6L8 26Z"/>',
  road: '<path class="t" d="M11.5 4h9L28 28H4Z"/><path stroke="#fff" stroke-width="2" stroke-dasharray="4.6 3.2" d="M16 5.5V28"/>',
  catalog: `<path class="t" d="M6.5 14h19v14h-19z"/><path fill="#fff" d="M16 3.5 2.8 15h4.4L16 7.4 24.8 15h4.400Z"/><path ${dark} d="M13.3 19h5.400v9h-5.400z"/>`,
  "quick-shops": `<path class="t" d="M4.5 13h23v15h-23z"/><path fill="#fff" d="M6 4.500h20l3 8.500H3Z"/><path class="t" d="M10.5 4.500h3.700L13.5 13H8.300ZM17.8 4.500h3.700l2.2 8.500h-5.200Z"/><path ${dark} d="M8 17h9v7H8zM20 17h4.600v11H20z"/>`,
  industry: `<path fill="#fff" d="M22 4h4.500l1 11h-6.500Z"/><path class="t" d="M3 28V14l8 5v-5l8 5v-5l10 5.500V28Z"/><path ${dark} d="M7 22h4v3H7zM14 22h4v3h-4zM21 22h4v3h-4z"/>`,
  "quick-public": '<path fill="#fff" d="M16 3 3 10v2.800h26V10Z"/><path class="t" d="M6 14.500h4v9H6zM14 14.500h4v9h-4zM22 14.500h4v9h-4zM3 25h26v3.500H3z"/>',
  transit: `<path class="t" d="M6 7q0-4 4-4h12q4 0 4 4v18H6Z"/><path ${dark} d="M9 7.500h14V16H9zM8.5 25h4.200v4H8.500zM19.3 25h4.200v4h-4.200z"/><path fill="#fff" d="M9 19h4v2.800H9zM19 19h4v2.800h-4z"/>`,
  decor: '<path fill="#c9a77c" d="M14.7 19h2.600v10h-2.600z"/><path class="t" d="M16 2.500a7 7 0 0 1 6.6 5.1 6.3 6.3 0 0 1-1.3 12.300H10.700A6.3 6.3 0 0 1 9.4 7.6 7 7 0 0 1 16 2.5"/><path fill="#fff" opacity=".55" d="M15 5.200a4.8 4.8 0 0 0-4.3 4.3 4 4 0 0 0-3.3 3.2 5 5 0 0 1 3.6-5 6 6 0 0 1 4-2.5"/>',
  remove: `<path class="t" d="M7 17V8h8l3.5 7H23v4H5Z"/><path ${dark} d="M9 10h5l2 5H9z"/><path fill="#fff" d="M25 11h3q-1.5 8 1 15h-4.500q-1.5-7 .5-15"/><path fill="#fff" fill-rule="evenodd" d="M6.5 20.500h13a4 4 0 0 1 0 8h-13a4 4 0 0 1 0-8m.5 2.500a1.5 1.5 0 1 0 .01 0m6 0a1.5 1.5 0 1 0 .01 0m6 0a1.5 1.5 0 1 0 .01 0"/>`,
  undo: '<path fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M11.5 6 5 12.500l6.5 6.500M6 12.500h12.500a7 7 0 0 1 0 14H12"/>',
};
const tools = [
  ["move", "Seç", "1"],
  ["road", "Yollar", "2"],
  ["zoning", "İmar", "3"],
  ["catalog", "Ev", ""],
  ["quick-shops", "Dükkân", "4"],
  ["industry", "Üretim", "9"],
  ["quick-public", "Hizmet", "5"],
  ["transit", "Ulaşım", "0"],
  ["decor", "Peyzaj", "6"],
  ["remove", "Yıkım", "7"],
  ["undo", "Geri al", "8"],
];
// Tools that belong together share a tray.
const trays = [
  ["move", "road"],
  ["zoning"],
  ["quick-public", "transit", "decor"],
  ["remove", "undo"],
];
export function commandCenter() {
  const control = (
    k: "help" | "chatButton" | "left" | "right" | "home" | "minus" | "plus",
  ) =>
    `<button id="${k}" title="${tr[k]}" aria-label="${tr[k]}">${symbol(k)}${k === "chatButton" ? '<b id="badge" hidden></b>' : ""}</button>`;
  // Hand-placed buildings live inside the zoning palette.
  const tool = (key: string) => {
    const [id, title, n] = tools.find((t) => t[0] === key)!;
    return `<button type="button" id="${id}" aria-label="${title}" title="${title}${n ? " [" + n + "]" : ""}" data-key="${n}"><svg viewBox="0 0 32 32" aria-hidden="true">${drawings[id]}</svg><span>${title}</span></button>`;
  };
  document.body.id = "city";
  document.body.innerHTML = `<div id="command"><header id="identity">${emblem}<div><strong>${tr.title}</strong><span id="tier"></span><i id="growth"><i></i></i></div></header>
 <aside id="system">${control("chatButton")}</aside>
 <nav id="infoRail" aria-label="Şehir bilgileri"></nav>
 <section id="settingsControls" hidden><div><button id="audio"></button>${control("help")}</div><div>${control("home")}${control("left")}${control("right")}${control("plus")}${control("minus")}</div></section>
 <section id="tools" aria-label="Şehir araçları">${trays.map((t) => `<div class="tray">${t.map(tool).join("")}</div>`).join("")}<div id="specialTools" hidden>${["catalog", "quick-shops", "industry"].map(tool).join("")}</div></section>
 <div id="statusBar"><div id="purse" title="Şehir kasası"><span>Kasa</span><small>${tr.region}</small></div></div>
 <div id="actions"><input type="range" id="curvature" min="-62" max="62" aria-label="Viraj eğriliği" hidden><button id="multi" hidden></button><button id="turn">↻ ${ui.turn}</button><button id="ok">${ui.ok}</button></div></div>
 <output></output><dialog>${tr.help}<p>${navigator.maxTouchPoints ? tr.mobile : tr.desktop}</p><button>${tr.close}</button></dialog>`;
}

export function updateMoveButton(cancel: boolean) {
  const button = document.getElementById("move")!;
  if (button.dataset.cancel === String(cancel)) return;
  button.dataset.cancel = String(cancel);
  const label = cancel ? ui.cancel : tools[0][1];
  button.title = label + " [1]";
  button.setAttribute("aria-label", label);
  button.querySelector("span")!.textContent = label;
  button.querySelector("svg")!.innerHTML = cancel
    ? '<path d="M7 7L25 25M25 7L7 25" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>'
    : drawings.move;
}
