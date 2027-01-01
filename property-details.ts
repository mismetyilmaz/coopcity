import { advice, breakdown, groupNames, limitOf } from "./advice";
import type { City, Piece } from "./city";
import { config, building, home, service, shop, plant } from "./config";
import { needGroups, type budget } from "./economy";
import { facilities, load, services } from "./infrastructure";
import { key } from "./network";
import { capacity, residents } from "./families";
import { range } from "./reach";
import {
  ix,
  bazaarText,
  census as ct,
  eco,
  propertyText as t,
  supplyText as st,
  town62,
  ui,
} from "./tr";

type Report = ReturnType<typeof budget>;
const section = (title: string, body: string, value = "") =>
  `<section class="fact"><h4>${title}<b>${value}</b></h4>${body}</section>`;
const row = (label: string, value: string | number, tone = "") =>
  `<div class="factRow"><span>${label}</span><b class="${tone}">${value}</b></div>`;
const bar = (value: number, max: number, tone = "") =>
  `<div class="factBar ${tone}"><i style="width:${max ? Math.min(100, (100 * value) / max) : 0}%"></i></div>`;
const hint = (s: string) => `<p>${s}</p>`;

// Only game labels and computed figures belong in this markup. Player names
// and custom building names are assigned separately with textContent.
export function propertyDetails(
  city: City,
  report: Report,
  p: Piece,
  active: boolean,
) {
  const k = p.kind;
  const grid = report.utilities;
  const usage = load(p);
  const utilities = grid
    ? section(
        t.network,
        (active ? hint(t.gridHint) : "") +
          services
            .map((kind) => {
              if (kind === "waste")
                return row(
                  t.waste,
                  (grid.stock[key(p)] ?? 0) + " " + t.unit,
                  grid.warning(p) ? "bad" : "",
                );
              if (!active) return row(facilities[kind].name, "—");
              const share = Math.floor(grid.share(kind) * 100);
              return (
                row(
                  facilities[kind].name,
                  usage[kind] + " " + t.unit + " · %" + share,
                  share < 100 ? "bad" : "",
                ) + bar(share, 100, share < 100 ? "low" : "")
              );
            })
            .join(""),
        active ? t.connected : p.incident?.kind === "blaze" ? t.fire : t.noRoad,
      )
    : "";
  if (!active)
    return (
      section(
        home(k) ? ct.open : t.network,
        hint(home(k) ? t.empty : t.closed),
      ) + utilities
    );
  const h = report.houses.get(p);
  if (h) {
    const limit = Math.max(0, limitOf(h.parts));
    const tips = advice(city, report, p);
    const points = breakdown(h.parts)
      .map(
        ([label, n]) =>
          `<span class="${n < 0 ? "bad" : ""}">${label} <b>${n > 0 ? "+" : ""}${n}</b></span>`,
      )
      .join("");
    const groups = [...needGroups.public, ...needGroups.shops];
    let met = 0;
    const needs = groups
      .map((group) => {
        const found = group.filter((kind) => h.covered.has(kind));
        const title = groupNames[group[0]];
        if (found.length) {
          met++;
          return row(
            "✓ " + title,
            found.map((kind) => ui[kind]).join(", "),
            "good",
          );
        }
        const tip = tips.find((v) => v.id === "need-" + group[0]);
        return row(title, t.missing, "bad") + (tip ? hint(tip.detail) : "");
      })
      .join("");
    const best = tips.find((v) => v.gain > 0);
    const people = residents(
      p,
      city.seed ?? 0,
      report.labor.jobs.get(p) ?? [],
      h.covered,
    );
    const list = people
      .map((r, i) => {
        const job = r.job?.kind;
        const work =
          job && building(job)
            ? (ct.roles[job] ?? ct.clerk) + " · " + ui[job]
            : ct.seeking;
        return (
          (i % 4 ? "" : `<h5>${ct.surnames[r.surname]} ${ct.family}</h5>`) +
          `<div class="citizen"><i>${r.child ? "🎒" : "👤"}</i><div><b>${ct.names[r.name]}</b>
        <small>${r.child ? t.school : t.degree} · ${ct[r.school]}</small>
        <small class="${r.child ? (r.attends ? "good" : "bad") : job ? "" : "bad"}">${r.child ? (r.attends ? ct.students : ct.unplaced) : work}</small></div></div>`
        );
      })
      .join("");
    return (
      section(
        t.score,
        bar(h.happy, 100, h.happy < 45 ? "low" : "") +
          (limit < 100 ? row(t.cap, "%" + limit) : "") +
          `<div class="points">${points}</div>` +
          row(t.tax, "+%" + h.bonus) +
          (city.steady === 2 && h.bonus
            ? hint(
                t.scaledTax +
                  " %" +
                  Number((h.bonus / 2.2).toFixed(1)).toLocaleString("tr-TR"),
              )
            : "") +
          (best
            ? `<div class="nextStep">${row(best.title, t.gain + " +" + best.gain, "good")}${hint(best.detail)}</div>`
            : ""),
        "%" + h.happy,
      ) +
      section(
        t.covered,
        bar(met, groups.length) + needs,
        met + " / " + groups.length,
      ) +
      section(ct.open, list, people.length + " " + t.person) +
      utilities
    );
  }
  let content = "";
  const distance = range(k);
  if (distance)
    content += section(
      t.access,
      row(t.distance, distance + " " + eco.radius) + hint(t.route),
    );
  if (service(k)) {
    const support = report.support.get(p);
    const fee = config.services[k].fee;
    content += section(
      t.costs,
      (support
        ? row(t.grant, support.homes.length) +
          row(town62.credit, "+" + support.credit + " 🪙", "good") +
          row(t.net, fee - support.credit + " 🪙")
        : row(ix.maintenance, fee + " 🪙")) +
        (config.services[k].bonus ? hint(t.benefit) : ""),
    );
  }
  const sale = report.commerce?.records.get(p);
  if (shop(k) && city.competition)
    content += section(
      t.price,
      '<div class="priceOptions"></div>' +
        row(t.level, p.level) +
        (sale ? row(t.rivals, sale.rivals.size) : "") +
        hint(bazaarText.hint),
      bazaarText[p.price ?? "normal"],
    );
  const chain = report.commerce?.totals.find(
    (c) => c.farm === k || c.mill === k || c.store === k,
  );
  if (chain && sale && (plant(k) || shop(k))) {
    if (chain.farm !== k) {
      const gap = sale.demand - sale.local - sale.imported;
      content += section(
        t.source,
        row(t.demand, sale.demand + " " + t.unit) +
          bar(sale.local, sale.demand, gap || !sale.demand ? "" : "split") +
          row(st.local, sale.local + " " + t.unit, "good") +
          row(st.imported, sale.imported + " " + t.unit, "imported") +
          (gap ? row(t.short, gap, "bad") : "") +
          row(st.bonus, "+%" + Math.round(sale.bonus * 100), "good") +
          hint(t.supplyHint),
      );
    }
    content += section(
      t.chain,
      '<ol class="supplyPath">' +
        [chain.farm, chain.mill, chain.store]
          .map(
            (kind, i) =>
              `<li ${k === kind ? 'aria-current="step"' : ""}><span>${[st.raw, t.processing, t.store][i]}</span><b>${ui[kind]}</b></li>`,
          )
          .join("") +
        "</ol>",
    );
  }
  const slots = capacity(p);
  const filled = report.labor.employers.get(p) ?? 0;
  if (slots)
    content += section(
      t.staff,
      bar(filled, slots) +
        (slots > filled ? row(t.vacancy, slots - filled, "bad") : hint(t.full)),
      filled + " / " + slots,
    );
  return content + utilities;
}
