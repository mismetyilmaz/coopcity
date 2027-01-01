import { advice, breakdown, cityAdvice, limitOf, type Tip } from "./advice.ts";
import type { City, Piece } from "./city.ts";
import { mood, type budget } from "./economy.ts";
import { ui } from "./tr.ts";

type Report = ReturnType<typeof budget>;
const face = (n: number) => (n >= 70 ? "good" : n >= 45 ? "fair" : "poor");
/** Explains a happiness figure: where it comes from and how to raise it. */
export function moodCard(act: (t: Tip) => void) {
  const card = document.createElement("div");
  card.id = "moodCard";
  card.hidden = true;
  card.setAttribute("role", "tooltip");
  document.body.append(card);
  let timer = 0,
    owner = "";
  const hide = () => {
    card.hidden = true;
    owner = "";
  };
  const leave = () => {
    clearTimeout(timer);
    timer = window.setTimeout(hide, 260);
  };
  card.onpointerenter = () => clearTimeout(timer);
  card.onpointerleave = leave;
  function paint(
    title: string,
    score: number,
    limit: number | undefined,
    rows: [string, number][],
    tips: (Tip & { homes?: number })[],
  ) {
    card.className = face(score);
    card.innerHTML = `<div class="moodHead"><i>${mood(score).icon}</i><div><b>${title}</b><span>Mutluluk</span></div><strong>%${score}</strong></div><div class="moodBar"><i style="width:${score}%"></i>${limit !== undefined && limit < 100 ? `<u style="left:${limit}%"></u>` : ""}</div>${limit !== undefined && limit < 100 ? `<p class="moodLimit">Eksikler yüzünden en çok <b>%${Math.max(0, limit)}</b> olabilir</p>` : ""}${rows.length ? `<dl>${rows.map(([k, v]) => `<div class="${v < 0 ? "minus" : v ? "plus" : ""}"><dt>${k}</dt><dd>${v > 0 ? "+" : ""}${v}</dd></div>`).join("")}</dl>` : ""}<h4>${tips.length ? "Nasıl artar?" : "Her şey yolunda"}</h4>${tips
      .slice(0, 4)
      .map(
        (t, i) =>
          `<button data-tip="${i}" ${t.action ? "" : "disabled"}><em>+${t.gain}</em><span><b>${t.title}</b><small>${t.detail}${t.homes ? " · " + t.homes + " ev" : ""}</small></span></button>`,
      )
      .join("")}${tips.length ? "" : "<p>Bu ev bütün ihtiyaçlarına ulaşıyor.</p>"}`;
    for (const b of card.querySelectorAll<HTMLButtonElement>("[data-tip]"))
      b.onclick = () => {
        hide();
        act(tips[Number(b.dataset.tip)]);
      };
  }
  function place(x: number, y: number) {
    card.hidden = false;
    const { width, height } = card.getBoundingClientRect();
    const left = Math.max(8, Math.min(innerWidth - width - 8, x - width / 2));
    const above = y - height - 16;
    card.style.left = left + "px";
    card.style.top =
      (above >= 8 ? above : Math.min(innerHeight - height - 8, y + 26)) + "px";
  }
  return {
    hide,
    leave,
    home(city: City, report: Report, p: Piece, x: number, y: number) {
      const h = report.houses.get(p);
      if (!h) return;
      clearTimeout(timer);
      const id = p.x + "," + p.z + ":" + h.happy;
      if (owner === id && !card.hidden) return;
      owner = id;
      paint(
        ui[p.kind],
        h.happy,
        limitOf(h.parts),
        breakdown(h.parts),
        advice(city, report, p),
      );
      place(x, y);
    },
    town(city: City, report: Report, x: number, y: number) {
      clearTimeout(timer);
      if (!report.houses.size) return;
      owner = "town";
      paint("Şehir ortalaması", report.happiness, undefined, [], cityAdvice(city, report));
      place(x, y);
    },
  };
}
