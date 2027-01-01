import { tr, ui } from "./tr";
export const emblem = `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path fill="#0a2531" stroke="#ffc974" stroke-width="2.5" d="M32 2 59 17v29L32 62 5 46V17Z"/><circle cx="39" cy="21" r="9" fill="#ffca78"/><path fill="#68dec7" d="M12 39V28l7-4v12l4-1V17l7-5v22l4 1V25l6 3v9l5 1v-9l7-4v16Q35 30 12 39"/><path d="M10 42q15-8 39 1Q35 42 28 45q-6 3 9 5l-6 5Q10 49 25 43Q28 41 37 41Q24 38 10 42" fill="#fff9e5"/></svg>`;
const symbols: Record<string, string> = {
  chatButton: "M3 4h18v13H10l-5 4v-4H3ZM7 9h10M7 12h6",
  help: "M9 8c0-5 8-5 7 0 0 2-4 3-4 6m0 3v1M12 2a10 10 0 1 1-.01 0",
  left: "M2 10a10 7 0 1 1 2 6M2 4v6h6",
  right: "M22 10a10 7 0 1 0-2 6m2-12v6h-6",
  home: "M12 2l8 19-8-4-8 4Z M12 2v15",
  minus: "M5 12h14",
  plus: "M5 12h14M12 5v14",
  layers: "M2 8l10-5 10 5-10 5ZM2 12l10 5 10-5M2 16l10 5 10-5",
  cameraMenu: "M3 7h5l1-3h6l1 3h5v13H3ZM12 9a4 4 0 1 1-.01 0",
  people: "M8 4a3 3 0 1 1-.01 0M2 20v-3q6-8 12 0v3M15 4q6 3 0 6m1 3q6 1 6 7",
  happy: "M12 2a10 10 0 1 1-.01 0M8 9v1m8-1v1M7 14q5 7 10 0",
  net: "M2 18l7-8 5 4 8-10M15 4h7v7",
};
export function symbol(k: string) {
  return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9"><path d="${symbols[k]}"/></svg>`;
}
// Projected volumes for the construction palette. Each glyph has lit and shaded faces.
function tower(
  x: number,
  y: number,
  w: number,
  h: number,
  front: string,
  side: string,
  windows = true,
) {
  let faces = `<path fill="${front}" d="M${x} ${y}l${w} ${w * 0.42}v${-h}l${-w} ${-w * 0.42}Z"/><path fill="${side}" d="M${x + w} ${y + w * 0.42}l${w} ${-w * 0.42}v${-h}l${-w} ${w * 0.42}Z"/><path fill="#f4fcff" d="M${x} ${y - h}l${w} ${-w * 0.42} ${w} ${w * 0.42} ${-w} ${w * 0.42}Z"/>`;
  if (windows)
    for (let i = 4; i < h - 1; i += 5)
      faces += `<path d="M${x + 2} ${y - h + i + 1}l${w - 4} ${(w - 4) * 0.42}m4 0l${w - 4} -${(w - 4) * 0.42}" stroke="#18324b" opacity=".74" stroke-width="2.6" stroke-dasharray="3 1"/>`;
  return faces;
}
const drawings: Record<string, string> = {
  move: '<path fill="#b4d4eb" d="M11 6 46 29 29 31 20 46Z"/><path fill="#fff" d="M11 6 29 31 20 46Z"/><path d="M28 29l10 16" stroke="#9bbed7" stroke-width="6"/>',
  road: '<path fill="#819db4" d="M5 42 26 5 39 8 47 46 22 51Z"/><path fill="#354a60" d="M9 42 28 7 37 9 43 44 22 48Z"/><path stroke="#e7f1f5" stroke-width="2.4" d="M10 41 28 7M37 9l5 35"/><path stroke="#ffcf69" stroke-dasharray="7 4" stroke-width="3" d="M26 46 32 8"/>',
  catalog:
    tower(17, 39, 15, 26, "#78e6b2", "#328f73") +
    tower(3, 42, 11, 14, "#c2fad0", "#50b686") +
    '<path fill="#2b745d" d="M2 28 13 17 26 28 15 33Z"/><path fill="#93e7ac" d="m2 28 11-11 13 11Z"/>',
  "quick-shops":
    tower(5, 38, 11, 21, "#a8deff", "#5289c0") +
    tower(18, 40, 14, 32, "#67c6ff", "#3878bf") +
    tower(6, 44, 9, 9, "#8ac8fc", "#5591d3"),
  industry:
    tower(27, 32, 6, 24, "#f6e3be", "#b78a61", false) +
    '<path stroke="#c45736" stroke-width="4" d="m27 13 6 3 6-3m-12 8 6 3 6-3"/>' +
    tower(4, 39, 16, 12, "#ffd36c", "#b68136") +
    tower(18, 40, 13, 16, "#ffb64e", "#bc6c32"),
  "quick-public":
    '<path fill="#a092ed" d="M3 41h46v6H3zM5 20 26 6l21 14v4H5z"/><path fill="#ece9ff" d="m3 20 23-16 23 16ZM7 23h38v3H7zm0 15h38v4H7z"/><path stroke="#cfc6ff" stroke-width="5" d="M11 25v14m10-14v14m10-14v14m10-14v14"/><circle cx="26" cy="14" r="3" fill="#7465bc"/>',
  transit:
    '<path fill="#bfeff7" d="M10 35 4 49h6l2-5h28l3 5h6l-9-14ZM14 37h23l2 4H13Z" fill-rule="evenodd"/><rect x="9" y="5" width="34" height="34" rx="9" fill="#23b6cc"/><rect x="12" y="10" width="28" height="16" rx="5" fill="#0b384a"/><path fill="#a7f4fa" d="M13 12h19L13 24Z"/><path stroke="white" stroke-width="4" d="M14 32h6m12 0h6M19 6h14"/>',
  decor:
    '<path stroke="#a99272" stroke-width="4" d="M15 47V31m19 14V25"/><path fill="#55b885" d="m3 34 12-24 13 24Z"/><path fill="#b4e287" d="m15 10-1 24H3Z"/><path fill="#83c957" d="M19 37 34 3l15 34Z"/><path fill="#d5ee94" d="M34 3v34H19Z"/>',
  remove:
    '<path stroke="#afc3d6" stroke-width="9" stroke-linecap="round" d="M8 40h25"/><path stroke="#273649" stroke-width="4" stroke-dasharray="4 2" d="M7 40h27"/><path fill="#ffb957" d="M4 34V20h9l4-11h16l3 25Z"/><path fill="#24405a" d="m19 13-3 10h15l-2-10Z"/><path fill="#f28b3f" d="m34 36 7-10 5 14 5 3v3H38Z"/>',
  undo: '<path d="M23 9 4 24l19 14V28q16-3 22 14 4-24-22-24Z" fill="#c7ddec"/>',
};
const tools = [
  ["move", "Seç", "1"],
  ["road", "Yollar", "2"],
  ["catalog", "Konut", "3"],
  ["quick-shops", "Ticaret", "4"],
  ["industry", "Sanayi", "9"],
  ["quick-public", "Hizmet", "5"],
  ["transit", "Ulaşım", "0"],
  ["decor", "Peyzaj", "6"],
  ["remove", "Yıkım", "7"],
  ["undo", "Geri al", "8"],
];
export function commandCenter() {
  const control = (
    k: "help" | "chatButton" | "left" | "right" | "home" | "minus" | "plus",
  ) =>
    `<button id="${k}" title="${tr[k]}" aria-label="${tr[k]}">${symbol(k)}${k === "chatButton" ? '<b id="badge" hidden></b>' : ""}</button>`;
  document.body.innerHTML = `<div id="command"><header id="identity">${emblem}<div><strong>${tr.title}</strong><small>${tr.region}</small></div></header><aside id="system"><button id="audio"></button>${control("chatButton")}${control("help")}</aside>
 <nav id="cameraRail">${control("home")}${control("left")}${control("right")}${control("plus")}${control("minus")}</nav>
 <section id="tools" aria-label="Şehir araçları">${tools.map(([id, title, n]) => `<button type="button" id="${id}" aria-label="${title}" title="${title} [${n}]" data-key="${n}"><svg viewBox="0 0 52 52" aria-hidden="true">${drawings[id]}</svg><span>${title}</span></button>`).join("")}</section>
 <div id="actions"><input type="range" id="curvature" min="-62" max="62" aria-label="Viraj eğriliği" hidden><button id="multi" hidden></button><button id="turn">↻ ${ui.turn}</button><button id="cancel">${ui.cancel}</button><button id="ok">${ui.ok}</button></div></div>
 <output></output><dialog>${tr.help}<p>${navigator.maxTouchPoints ? tr.mobile : tr.desktop}</p><button>${tr.close}</button></dialog>`;
}
