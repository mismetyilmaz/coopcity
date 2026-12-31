import type { City } from "./city.ts";
import { facilities, services, type Utility } from "./infrastructure.ts";
import type { budget } from "./economy.ts";
import { shop, plant } from "./config.ts";
export function operations(
  buy: (k: Utility) => void,
  show: (k: Utility) => void,
  zone: (i: number) => void,
) {
  const bar = document.createElement("div"),
    panel = document.createElement("div");
  bar.id = "operations";
  panel.id = "utilities";
  panel.popover = "auto";
  document.body.append(bar, panel);
  const button = document.createElement("button");
  button.id = "network";
  button.popoverTargetElement = panel;
  button.innerHTML =
    '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M14 2 5 14h6l-1 8 9-12h-6z"/></svg>Altyapı';
  bar.append(button);
  const demand = ["Konut", "Ticaret", "Sanayi"].map((name, i) => {
    const b = document.createElement("button");
    b.onclick = () => zone(i);
    bar.append(b);
    b.innerHTML = name + "<i></i>";
    return b;
  });
  const summary = document.createElement("span");
  bar.append(summary);
  return (city: City, b: ReturnType<typeof budget>) => {
    const g = b.utilities;
    bar.hidden = !g;
    if (!g) {
      panel.hidePopover();
      return;
    }
    const { workers, employed, slots } = b.labor;
    const jobless = workers - employed;
    const lots = Object.values(city.board).filter((p) =>
      b.active.has(p.x + "," + p.z),
    );
    const shops = lots.filter((p) => shop(p.kind)).length,
      plants = lots.filter((p) => plant(p.kind)).length;
    const delta = b.people - (city.grid?.previous ?? b.people);
    summary.textContent =
      "Nüfus " +
      (delta >= 0 ? "+" : "") +
      delta +
      "   ·   İşsizlik %" +
      Math.round((100 * jobless) / Math.max(1, workers));
    const scores = [
      (slots + 8) / (workers + 8),
      b.people / (22 * (shops + 1)),
      (shops + jobless / 10) / (5 * (plants + 1)),
    ];
    demand.forEach((d, i) => {
      const score = Math.min(100, Math.round(65 * scores[i]));
      d.querySelector("i")!.style.setProperty("--score", score + "%");
      d.title =
        [
          "İş kapasitesi / iş gücü",
          "Nüfus / mağaza",
          "Mağaza ve iş arayanlar / sanayi",
        ][i] +
        " · Talep tahmini %" +
        score;
    });
    const alerts = services.filter((k) => g.demand[k] > g.limit[k]);
    button.classList.toggle("short", !!alerts.length);
    button.title = alerts.length
      ? "Kapasite yetersiz · " +
        alerts.map((k) => facilities[k].name).join(", ")
      : "Şebekeleri yönet";
    panel.innerHTML =
      "<h3>Altyapı ve dağıtım</h3><p>Yola bağlı binalar · Günlük talep / kapasite</p>";
    for (const k of services) {
      const f = facilities[k];
      const row = document.createElement("div");
      row.innerHTML =
        "<button>" +
        f.name +
        " ↗</button><span>" +
        g.demand[k] +
        " / " +
        g.limit[k] +
        '</span><meter max="' +
        g.limit[k] +
        '" value="' +
        g.demand[k] +
        '"></meter><button>+' +
        f.step +
        " br · " +
        f.cost +
        " ₺<small>Bakım +" +
        f.fee +
        " / gün</small></button>";
      if (g.demand[k] > g.limit[k]) row.className = "over";
      row.querySelector("button")!.onclick = () => {
        panel.hidePopover();
        show(k);
      };
      const add = row.querySelectorAll("button")[1];
      add.disabled = city.cash < f.cost || city.grid!.levels[k] >= 100;
      add.onclick = () => buy(k);
      panel.append(row);
    }
    const note = document.createElement("p");
    note.textContent =
      "Atık stoku " +
      g.total +
      " br · Toplam bakım " +
      g.fee +
      " ₺/gün. İki günlük üretimi aşan stok uyarı verir.";
    panel.append(note);
  };
}
