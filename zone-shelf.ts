import { zoningText } from "./tr.ts";
import type { City } from "./city.ts";
import type { cityBudget } from "./economy.ts";
import { sizes } from "./plots.ts";
import {
  smallest,
  demand,
  zoneKinds,
  zoneUnlock,
  type Sector,
} from "./zoning.ts";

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
/** "2×2": the least land one building of this zone needs. */
export const least = (use: number) => {
  const [w, d] = sizes[smallest(use).kinds[0]];
  return w + "×" + d;
};
export function zoneShelf(
  pick: (use: number | undefined) => void,
  showLots: (box: HTMLElement, sector: Exclude<Sector, "offices">) => void,
) {
  const root = document.createElement("div");
  root.id = "zoneShelf";
  root.hidden = true;
  root.setAttribute("aria-label", "İmar");
  document.body.append(root);
  root.innerHTML = `<nav class="roadNav"></nav><button id="endZone" aria-label="Kapat">×</button>
    <div class="zoneChoice" role="group" aria-label="${zoningText.method}">
      <button id="zoneRandom">${zoningText.random}</button>
      <button id="zoneCustom">${zoningText.custom}</button>
    </div><div class="zoneList"></div><div class="lots" hidden></div>`;
  const q = <E extends HTMLElement>(s: string) => root.querySelector<E>(s)!;
  let sector: Sector = "homes",
    use: number | undefined = 0,
    stamp = "";
  function select(n?: number) {
    use = n;
    stamp = "";
    pick(n);
  }
  function hide() {
    root.hidden = true;
    q(".lots").replaceChildren();
    if (use === undefined) document.body.classList.remove("zoning");
  }
  q("#endZone").onclick = hide;
  function paint(
    city: City,
    report: ReturnType<typeof cityBudget>,
    owner: string,
  ) {
    if (root.hidden) return;
    const levels = demand(city, report);
    const next = JSON.stringify([sector, use, levels, city.peak, owner]);
    if (next === stamp && city.board === lastBoard) return;
    const changedTab = !stamp;
    lastBoard = city.board;
    stamp = next;
    const custom = use === undefined;
    function change(k: Sector) {
      sector = k;
      if (k === "industry") return select();
      const open = zoneKinds.findIndex(
        (z, i) => z.sector === k && zoneUnlock(city, i) <= city.peak,
      );
      select(open < 0 ? zoneKinds.findIndex((z) => z.sector === k) : open);
    }
    q(".roadNav").innerHTML =
      (Object.keys(sectors) as Sector[])
        .map(
          (k) =>
            `<button id="sector-${k}" aria-pressed="${k === sector && use !== -1}">${sectors[k]}<i style="--score:${levels[k]}%"></i></button>`,
        )
        .join("") +
      `<button id="zone-clear" aria-pressed="${use === -1}">İmarı sil</button>`;
    for (const k of Object.keys(sectors) as Sector[])
      q("#sector-" + k).onclick = () => change(k);
    q("#zone-clear").onclick = () => {
      if (sector === "industry") sector = "homes";
      select(-1);
    };
    q(".zoneChoice").hidden = sector === "industry" || sector === "offices";
    q("#zoneRandom").setAttribute(
      "aria-pressed",
      String(!custom && use !== -1),
    );
    q("#zoneCustom").setAttribute("aria-pressed", String(custom));
    q("#zoneRandom").onclick = () => change(sector);
    q("#zoneCustom").onclick = () => select();
    q(".zoneList").hidden = custom || sector === "industry";
    const box = q(".lots");
    if (changedTab) box.scrollLeft = q(".zoneList").scrollLeft = 0;
    box.hidden = !custom;
    box.replaceChildren();
    if (custom && sector !== "offices") {
      q(".zoneList").replaceChildren();
      showLots(box, sector);
      return;
    }

    q(".zoneList").innerHTML = zoneKinds
      .map((z, i) => ({ z, i }))
      .filter(({ z }) => z.sector === sector)
      .sort(
        (a, b) => zoneUnlock(city, a.i) - zoneUnlock(city, b.i) || a.i - b.i,
      )
      .map(({ z, i }) => {
        const need = zoneUnlock(city, i),
          locked = need > city.peak;
        return `<button id="zone-${i}" aria-pressed="${use === i}" style="--zone:${z.color}" class="${locked ? "locked" : ""}"><svg viewBox="0 0 80 44" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 40h80v4H0z" opacity=".45"/>${skyline[i]}</svg><em>${least(i)}</em><span>${z.name}</span><small>${locked ? "Nüfus " + need + " olunca kurulur" : z.detail}</small></button>`;
      })
      .join("");
    for (const b of root.querySelectorAll<HTMLButtonElement>(
      ".zoneList button",
    ))
      b.onclick = () => select(Number(b.id.slice(5)));
  }
  let lastBoard: City["board"] | undefined;
  return {
    paint,
    hide,
    open(n = 0) {
      root.hidden = false;
      sector = zoneKinds[n]?.sector ?? "homes";
      select(sector === "industry" ? undefined : n);
    },
    get visible() {
      return !root.hidden;
    },
  };
}
