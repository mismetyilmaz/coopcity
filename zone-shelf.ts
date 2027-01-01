import type { City } from "./city.ts";
import type { cityBudget } from "./economy.ts";
import { sizes } from "./plots.ts";
import { smallest, demand, zoneKinds, zoneStatus, zoneUnlock, type Sector } from "./zoning.ts";

export type Brush = "paint" | "area" | "fill";
const sectors: Record<Sector, string> = {
  homes: "Konut",
  shops: "Ticaret",
  offices: "Ofis",
  industry: "Sanayi",
};
// Small skyline drawings: [x, width, height] of each block, plus a roof style.
const skyline: Record<number, string> = {
  0: '<path d="M30 40V27h22v13zM26 28l15-10 15 10z"/>',
  1: '<path d="M22 40V24h36v16zM20 24l3-7h34l3 7z"/>',
  2: '<path d="M16 40V24l12 6v-6l12 6v-6l14 7v9zM56 40V16h5v24z"/>',
  3: '<path d="M14 40V29h15v11zM12 29l18-3v3zM33 40V24h14v16zM31 24l18-2v2zM51 40V31h15v9zM49 31l18-3v3z"/>',
  4: '<path d="M14 40V22h22v18zM11 23l14-9 14 9zM44 40V22h22v18zM41 23l14-9 14 9z"/>',
  5: '<path d="M20 40V26h28v14zM17 26h34v-3H17zM26 23v-6h16v6zM54 40v-3h16v3z"/>',
  6: '<path d="M14 40V16h22v24zM42 40V11h24v29z"/>',
  7: '<path d="M14 40V13h15v27zM33 40V3h15v37zM52 40V9h15v31z"/>',
  8: '<path d="M10 40V20h28v20zM8 20h32v-3H8zM44 40V15h26v25z"/>',
  9: '<path d="M8 40V21h40v19zM13 21v-5h30v5zM53 40V8h17v32z"/>',
  10: '<path d="M26 40V16h28v24zM24 16h32v-2H24z"/>',
  11: '<path d="M16 40V9h22v31zM42 40V17h22v23z"/>',
  12: '<path d="M30 40V6l10-5 10 5v34zM14 40V18h12v22zM54 40V14h12v26z"/>',
  13: '<path d="M6 40V23l13 7v-7l13 7v-7l13 7v10zM50 40V9h6v31zM60 40V14h6v26z"/>',
  14: '<path d="M8 40v-4q10-5 20 0t20 0 24 0v4zM44 32V18l9-7 9 7v14zM12 30V20h3v10zM20 30V17h3v13zM28 30V21h3v9z"/>',
};
const modes: Record<Brush, [string, string]> = {
  paint: ["Fırça", "M4 16q4-9 10-5t10-6"],
  area: ["Alan", "M5 3h18v12H5z"],
  fill: ["Yol boyu", "M2 15h24M5 11V4h5v7M12 11V4h5v7M19 11V4h5v7"],
};
/** "2×2": the least land one building of this zone needs. */
export const least = (use: number) => {
  const [w, d] = sizes[smallest(use).kinds[0]];
  return w + "×" + d;
};
export function zoneShelf(
  pick: (use: number, brush: Brush, size: number) => void,
  special: HTMLElement[],
) {
  const root = document.createElement("div");
  root.id = "zoneShelf";
  root.hidden = true;
  root.setAttribute("aria-label", "İmar");
  document.body.append(root);
  root.innerHTML = `<nav class="roadNav"></nav><button id="endZone" aria-label="Kapat">×</button><div class="zoneList"></div><div class="geometryModes"><div class="zoneModes"></div><div class="zoneSizes" role="group" aria-label="Fırça boyu"></div><span class="zoneNote"></span><div class="special"><b>Tek yapı</b></div></div>`;
  const q = <E extends HTMLElement>(s: string) => root.querySelector<E>(s)!;
  q(".special").append(...special);
  q("#endZone").onclick = () => { root.hidden = true; };
  let sector: Sector = "homes",
    use = 0,
    brush: Brush = "paint",
    size = 1,
    stamp = "",
    said = "",
    hush = 0;
  const send = () => pick(use, brush, size);
  function select(n: number) {
    use = n;
    stamp = "";
    send();
  }
  function paint(city: City, report: ReturnType<typeof cityBudget>, owner: string) {
    const levels = demand(city, report),
      state = zoneStatus(city, report, owner);
    const next = JSON.stringify([sector, use, brush, size, levels, state, city.peak]);
    if (next === stamp) return;
    stamp = next;
    q(".roadNav").innerHTML =
      (Object.keys(sectors) as Sector[])
        .map(
          (k) =>
            `<button id="sector-${k}" aria-pressed="${k === sector && use >= 0}">${sectors[k]}<i style="--score:${levels[k]}%"></i></button>`,
        )
        .join("") +
      `<button id="zone-clear" aria-pressed="${use < 0}">İmarı sil</button>`;
    for (const k of Object.keys(sectors) as Sector[])
      q("#sector-" + k).onclick = () => {
        sector = k;
        const open = zoneKinds.findIndex((z, i) => z.sector === k && zoneUnlock(city, i) <= city.peak);
        select(open < 0 ? zoneKinds.findIndex((z) => z.sector === k) : open);
      };
    q("#zone-clear").onclick = () => select(-1);
    q(".zoneList").innerHTML = zoneKinds
      .map((z, i) => ({ z, i }))
      .filter(({ z }) => z.sector === sector)
      .sort((a, b) => zoneUnlock(city, a.i) - zoneUnlock(city, b.i) || a.i - b.i)
      .map(({ z, i }) => {
        const need = zoneUnlock(city, i),
          locked = need > city.peak;
        return `<button id="zone-${i}" aria-pressed="${use === i}" style="--zone:${z.color}" class="${locked ? "locked" : ""}"><svg viewBox="0 0 80 44" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 40h80v4H0z" opacity=".45"/>${skyline[i]}</svg><em>${least(i)}</em><span>${z.name}</span><small>${locked ? "Nüfus " + need + " olunca kurulur" : z.detail}</small></button>`;
      })
      .join("");
    for (const b of root.querySelectorAll<HTMLButtonElement>(".zoneList button"))
      b.onclick = () => select(Number(b.id.slice(5)));
    q(".zoneModes").innerHTML = (Object.keys(modes) as Brush[])
      .map(
        (k) =>
          `<button id="brush-${k}" aria-pressed="${brush === k}"><svg viewBox="0 0 28 18" aria-hidden="true"><path d="${modes[k][1]}"/></svg>${modes[k][0]}</button>`,
      )
      .join("");
    for (const k of Object.keys(modes) as Brush[])
      q("#brush-" + k).onclick = () => {
        brush = k;
        stamp = "";
        send();
      };
    const sizes = q(".zoneSizes");
    sizes.hidden = brush !== "paint";
    sizes.innerHTML = "<b>Boyut</b>" + [1, 2, 3]
      .map((n) => `<button data-size="${n}" aria-pressed="${size === n}" aria-label="${n * 2 - 1} kare">${n * 2 - 1}</button>`)
      .join("");
    for (const b of sizes.querySelectorAll<HTMLButtonElement>("button"))
      b.onclick = () => {
        size = Number(b.dataset.size);
        stamp = "";
        send();
      };
    q(".zoneNote").textContent = said || (state.cut
      ? "Bu yol şehir girişine bağlı değil"
      : state.roadless
      ? state.roadless + " kareye yol gerekli"
      : state.quiet
        ? "Talep düşük, yapılaşma bekliyor"
        : state.locked
          ? state.locked + " kare nüfus bekliyor"
          : state.total
            ? state.total + " kare yapılaşıyor"
            : brush === "fill"
              ? "Yol kenarına tıkla"
              : "Yol kenarına sürükleyerek boya");
  }
  return {
    paint,
    /** Short answer to the last stroke. */
    say(text: string) {
      said = text;
      q(".zoneNote").textContent = text;
      clearTimeout(hush);
      hush = window.setTimeout(() => {
        said = stamp = "";
      }, 4000);
    },
    /** Opens the palette on a given zone, or on the last one used. */
    open(n = use) {
      if (n >= 0) sector = zoneKinds[n].sector;
      root.hidden = false;
      select(n);
    },
    hide() {
      root.hidden = true;
    },
    get visible() {
      return !root.hidden;
    },
  };
}
