import { type City, threshold } from "./city.ts";
import { progression as rules, lots, type Lot, joint } from "./config.ts";
import { chronicle as t, ui, tr } from "./tr.ts";
import { begin, census, rank } from "./story.ts";
export function journal(panel: HTMLDialogElement, back: () => void) {
  let tab = 0,
    day = 0;
  function show(c: City, id: string, solo: boolean, reset = false) {
    if (reset) {
      tab = 0;
      day = 0;
    }
    const s = c.story ?? begin(c).story!,
      level = rank(c.peak),
      target = rules.population[level + 1];
    const scroll = reset ? 0 : panel.scrollTop;
    panel.dataset.view = "journal";
    let content = "";
    if (tab === 0) {
      const city = { ...c, board: {} };
      const keys = (Object.keys(lots) as Lot[]).filter(
        (k) => !joint(k) && k !== "fund",
      );
      content = `<div class="storyHero"><small>${t.level} ${level + 1} / 9</small><h2>${t.names[level]}</h2><div>${t.peak} · ${c.peak} ${target ? "/ " + target : ""} 👥</div><progress value="${c.peak || 0}" max="${target || c.peak || 1}"></progress>${target ? t.next + " · " + t.names[level + 1] : t.top}</div>`;
      content +=
        rules.population
          .map((pop, i) => {
            const opened = keys.filter((k) => threshold(city, k) === pop);
            return `<div class="storyRow ${i === level ? "currentRank" : ""}"><b>${i <= level ? "✓" : i + 1}</b><div>${t.names[i]} · ${pop} 👥<small>${i === 0 ? t.firstHomes : opened.map((k) => ui[k]).join(" · ")}</small></div><em>${i === 0 ? "" : (i <= s.level ? "✓ " : "+") + rules.prizes[i] + " 🪙"}</em></div>`;
          })
          .join("") + `<p>${t.note}</p>`;
    } else if (tab === 1) {
      const data = census(c, [id], solo);
      content = `<p>${t.note}</p>`;
      for (const mine of [true, false]) {
        const done = mine ? (s.personal[id] ?? 0) : s.shared,
          values = mine ? data.personal[id] : data.shared;
        content +=
          `<h3>${mine ? t.personal : t.shared}</h3>` +
          (mine ? rules.personal : rules.shared)
            .map(([goal, prize], i) => {
              const paid = !!(done & (1 << i)),
                n = values[i];
              return `<div class="mission"><div>${(mine ? t.mine : t.all)[i]}<em>+${prize} 🪙</em></div><progress value="${paid ? goal : n}" max="${goal}"></progress><small>${paid ? "✓ " + t.paid : n >= goal ? t.pending : n + " / " + goal}</small></div>`;
            })
            .join("");
      }
    } else {
      const index = day ? s.news.findIndex((p) => p.day === day) : -1;
      const i = index < 0 ? s.news.length - 1 : index;
      const p = s.news[i] ?? s.sample,
        prev = s.news[i - 1];
      const events = s.log.flatMap((row, j) => {
        if (!j || row.day > p.day || row.day <= p.day - rules.editionDays)
          return [];
        const prior = s.log[j - 1];
        const additions = row.facilities.filter(
          (k) => !prior.facilities.includes(k),
        );
        const changes = (
          ["people", "homes", "shops", "services"] as const
        ).flatMap((k, h) => {
          const n = row[k] - prior[k];
          return n ? [(n > 0 ? "+" : "") + n + " " + t.changeLabel[h]] : [];
        });
        if (additions.length)
          changes.push(t.opened + additions.map((k) => ui[k]).join(", "));
        return changes.length
          ? [`<div><b>${t.day} ${row.day}</b> · ${changes.join(" · ")}</div>`]
          : [];
      });
      content = `<article class="gazette"><div class="dateline">${t.day} ${p.day} · ${t.issue} ${1 + (p.day - s.since) / rules.editionDays}</div><h2>${t.paper}</h2><b id="byline"></b>
 <h3>${prev && p.level > prev.level ? t.rise + " · " + t.names[p.level] : p.people ? t.headline(p.people) : t.opening}</h3>
 <p>${t.report(p.people, p.mood)} ${prev ? t.change(p.people - prev.people) : ""}</p>
 <div class="figures">${[
   [p.homes, t.homes],
   [p.shops, t.shops],
   [p.services, t.services],
 ]
   .map(([num, name]) => `<div><b>${num}</b>${name}</div>`)
   .join(
     "",
   )}</div><small>${t.active}</small>${p.day > s.since ? `<div class="dailyLog"><b>${t.events}</b>${events.join("") || "<div>" + t.steady + "</div>"}</div>` : ""}</article>
 <div class="issues"><button id="older" ${i <= 0 ? "disabled" : ""}>${t.older}</button><button id="newer" ${i >= s.news.length - 1 ? "disabled" : ""}>${t.newer}</button></div>
 <p>${t.nextIssue} · ${t.day} ${(s.news.at(-1)?.day ?? s.since) + rules.editionDays}</p>`;
    }
    panel.innerHTML = `<div class="heading">${t.title}<button aria-label="${tr.close}" id="hideMenu">×</button></div><div class="tabs">${t.tabs.map((name, i) => `<button id="journal-${i}" aria-pressed="${i === tab}">${name}</button>`).join("")}</div>${content}<button id="backBudget">${t.budget}</button>`;
    const el = (k: string) => panel.querySelector<HTMLButtonElement>("#" + k)!;
    el("hideMenu").onclick = () => panel.close();
    el("backBudget").onclick = back;
    const go = () => {
      panel.scrollTop = 0;
      show(c, id, solo);
    };
    t.tabs.forEach(
      (_, i) =>
        (el("journal-" + i).onclick = () => {
          tab = i;
          day = 0;
          go();
        }),
    );
    if (tab === 2) {
      el("byline").textContent =
        document.querySelector("header strong")!.textContent;
      for (const [k, delta] of [
        ["older", -1],
        ["newer", 1],
      ] as const)
        el(k).onclick = () => {
          const i = day
            ? s.news.findIndex((p) => p.day === day)
            : s.news.length - 1;
          day = s.news[i + delta].day;
          go();
        };
    }
    panel.scrollTop = scroll;
  }
  return show;
}
