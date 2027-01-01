import { roads, type Road, config, upgradeCost } from "./config.ts";
import { tabs } from "./tr.ts";

const kinds = {
  local: ["street", "grove", "lane"],
  main: ["boulevard", "median", "avenue", "express"],
  paths: ["walkway", "cycle"],
} as const;
const labels = {
  local: "Sokak",
  main: "Ana yol",
  paths: "Yaya ve bisiklet",
  shape: "Kavşak",
  bridge: "Köprü",
  tunnel: "Tünel",
  edit: "Genişlet",
};
type Page = keyof typeof labels;
type Path = "free" | "arc" | "circle";
type Structure = "raise" | "lower" | "dismantle" | "bore" | "unbore";
export type Selection = {
  road: Road;
  alignment?: Path;
  hand?: boolean;
  lift?: Structure;
  upgrade?: boolean;
};
const names: Record<Road, string> = {
  street: "İki şeritli yol",
  lane: "Tek yönlü sokak",
  grove: "Ağaçlı yol",
  avenue: "Tek yönlü cadde",
  boulevard: "Dört şeritli yol",
  express: "Altı şeritli yol",
  median: "Refüjlü bulvar",
  walkway: "Yaya yolu",
  cycle: "Bisiklet yolu",
};
function thumbnail(k: Road) {
  const r = roads[k],
    n = r.lanes || 1,
    w = r.width * 61;
  const lines = Array.from(
    { length: n - 1 },
    (_, i) =>
      '<path d="M' +
      ((i + 1) * w) / n +
      ' 0v50" stroke="' +
      (k === "median" && i === 1
        ? "#79986a"
        : !r.one && i + 1 === n / 2
          ? "#c6b991"
          : "#e2e0d5") +
      '" stroke-width="' +
      (k === "median" && i === 1 ? 5 : 1) +
      '" stroke-dasharray="' +
      (!r.one && i + 1 === n / 2 ? "50" : "4 4") +
      '"/>',
  ).join("");
  return `<svg viewBox="0 0 80 44"><g transform="translate(${44 - w / 2},-3) skewX(-15)"><rect width="${w + 6}" x="-3" height="50" fill="#9e9f99"/><rect width="${w}" height="50" fill="${k === "cycle" ? "#377f80" : k === "walkway" ? "#c1ab90" : "#495056"}"/>${lines}${Array.from({ length: n }, (_, i) => `<path transform="translate(${((i + 0.5) * w) / n} 25) rotate(${!r.one && i < n / 2 && r.lanes ? 180 : 0})" d="M0 8V-7M-2.8 -3L0 -7L2.8 -3" stroke="#e9edef" fill="none" stroke-width="1.35"/>`).join("")}${k === "grove" ? [0, w].map((x) => [9, 26, 43].map((y) => `<circle cx="${x}" cy="${y}" r="5.8" fill="#72985a" stroke="#415f42"/>`).join("")).join("") : ""}</g></svg>`;
}
export function roadShelf(apply: (s: Selection) => void) {
  const root = document.createElement("div");
  root.id = "roadShelf";
  root.hidden = true;
  root.setAttribute("aria-label", "Yol yapımı");
  document.body.append(root);
  let current: Selection = { road: "street" };
  let mode: "hand" | "line" | "curve" = "line";
  const shape = (): Pick<Selection, "alignment" | "hand"> => ({
    alignment: mode === "curve" ? "arc" : mode === "hand" ? "free" : undefined,
    hand: mode === "hand",
  });
  function render(page: Page, activate = false) {
    const choices: {
      id: string;
      label: string;
      sub: string;
      svg: string;
      pick: Selection;
    }[] = [];
    const upgrade = page === "edit";
    const hint = {
      local: "Başlangıçtan bitişe sürükle",
      main: "Ana arterler ve tek yönlü caddeler",
      paths: "Motorlu taşıtlara kapalı",
      shape: "Dönel kavşak için merkez noktayı seç",
      bridge: "Düz hat çiz · Her iki uçta üçer kare rampa",
      tunnel: "7–32 kare düz çiz · Girişleri boş bırak",
      edit: "Mevcut yol üzerinde sürükle · Fiyat farkı alınır",
    };
    if (
      page === "local" ||
      page === "main" ||
      page === "paths" ||
      page === "edit"
    ) {
      const keys: readonly Road[] = upgrade
        ? ["street", "grove", "avenue", "boulevard", "median", "express"]
        : kinds[page];
      for (const k of keys) {
        const prices = Object.keys(roads)
          .map((a) => upgradeCost(a as Road, k) ?? 0)
          .filter((v) => v > 0);
        if (upgrade && !prices.length) continue;
        const rate = upgrade
          ? "+" +
            Math.min(...prices) +
            (Math.min(...prices) !== Math.max(...prices)
              ? "–" + Math.max(...prices)
              : "")
          : roads[k].cost;
        choices.push({
          id: "way-" + k,
          label: names[k],
          sub: rate + " 🪙 / birim",
          svg: thumbnail(k),
          pick: {
            road: k,
            upgrade,
            ...(upgrade ? {} : shape()),
          },
        });
      }
    } else {
      const entries: readonly (Path | Structure)[] =
        page === "shape"
          ? ["circle"]
          : page === "bridge"
            ? ["raise", "lower", "dismantle"]
            : ["bore", "unbore"];
      const icons = {
        free: "M12 36L68 8",
        arc: "M12 37Q13 1 68 12",
        circle: "M40 7a15 15 0 1 0 .01 0M8 22H25M55 22H72M40 1V7M40 37V43",
        raise: "M6 34L25 12H55L74 34M27 12V34M53 12V34",
        lower: "M6 36H74M40 4V29M32 21L40 29L48 21",
        bore: "M7 35H18A22 22 0 0 1 62 35H73M25 35A15 15 0 0 1 55 35",
        unbore: "M25 7L55 37M55 7L25 37",
        dismantle: "M25 7L55 37M55 7L25 37",
      };
      for (const k of entries) {
        const path = k === "free" || k === "arc" || k === "circle";
        choices.push({
          id: (path ? "path-" : "lift-") + k,
          label: tabs[k],
          sub: path
            ? k === "circle"
              ? config.rotary + " 🪙"
              : "10 🪙 / birim"
            : k === "bore"
              ? config.tunnel + roads.street.cost + " 🪙 / iç kare"
              : k === "raise"
                ? "+" + config.viaduct + " 🪙 / birim"
                : "Mevcut hat",
          svg: `<svg viewBox="0 0 80 44"><path d="${icons[k]}" stroke="currentColor" fill="none" stroke-width="3"/></svg>`,
          pick: path
            ? { road: "street", alignment: k }
            : { road: "street", lift: k },
        });
      }
    }
    if (activate && choices[0]) {
      current = choices[0].pick;
      apply(current);
    }
    root.innerHTML = `<div class="roadNav">${(Object.keys(labels) as Page[]).map((k) => `<button id="roads-${k}" aria-pressed="${page === k}">${labels[k]}</button>`).join("")}</div><button aria-label="Yol menüsünü kapat" id="endRoad">×</button><div class="roadList">${choices.map(({ id, svg, label, sub, pick }) => `<button id="${id}" aria-pressed="${current.road === pick.road && !!current.upgrade === !!pick.upgrade && current.alignment === pick.alignment && current.lift === pick.lift}">${svg}<span>${label}<small>${sub}</small></span></button>`).join("")}</div><div class="roadHint">${hint[page]}</div>`;
    const find = (id: string) =>
      root.querySelector<HTMLButtonElement>("#" + id)!;
    for (const p of Object.keys(labels) as Page[])
      find("roads-" + p).onclick = () => render(p, true);
    if (page === "local" || page === "main" || page === "paths") {
      root.querySelector(".roadHint")!.outerHTML =
        `<div class="geometryModes"><button id="lineMode" aria-pressed="${mode === "line"}"><svg viewBox="0 0 32 20"><path d="M3 17L29 3"/></svg>Düz</button><button id="curveMode" aria-pressed="${mode === "curve"}"><svg viewBox="0 0 32 20"><path d="M3 17Q9 -3 29 8"/></svg>Viraj</button><button id="handMode" aria-pressed="${mode === "hand"}"><svg viewBox="0 0 32 20"><path d="M3 16C9 2 13 4 16 10S24 18 29 4"/></svg>Serbest</button><span>${mode === "curve" ? "Çizerken tekerlekle kavisi değiştir" : mode === "hand" ? "İstediğin gibi çiz · Yol binaların önüne oturur · Shift: düz" : "Başlangıçtan bitişe sürükle"}</span></div>`;
      for (const id of ["handMode", "lineMode", "curveMode"])
        find(id).onclick = () => {
          mode = id.replace("Mode", "") as typeof mode;
          current = { ...current, ...shape() };
          apply(current);
          render(page);
        };
    }
    find("endRoad").onclick = () => { root.hidden = true; };
    for (const c of choices)
      find(c.id).onclick = () => {
        current = c.pick;
        apply(current);
        render(page);
      };
    find("roads-" + page).scrollIntoView({
      inline: "nearest",
      block: "nearest",
    });
    root
      .querySelector(".roadList [aria-pressed=true]")
      ?.scrollIntoView({ inline: "nearest", block: "nearest" });
  }
  return {
    hide() {
      root.hidden = true;
    },
    open() {
      mode = "line";
      current = { road: "street", ...shape() };
      apply(current);
      root.hidden = false;
      render("local");
    },
  };
}
