import { price, service, shop, type Lot } from "./config.ts";
import { config } from "./config.ts";
import { threshold, type City, type Piece } from "./city.ts";
import {
  moodBase,
  moodLimit,
  moodScore,
  moodServices,
  needGroups,
  type budget,
  type MoodParts,
} from "./economy.ts";
import { range } from "./reach.ts";
import { ui } from "./tr.ts";

export type Tip = {
  id: string;
  title: string;
  detail: string;
  /** Points this home gains, computed with the same formula the game uses. */
  gain: number;
  action?: { tool: Lot; zone?: number } | { panel: "budget" | "utilities" | "decor" };
};
type Report = ReturnType<typeof budget>;
export const groupNames: Record<string, string> = {
  park: "Park veya eğlence",
  school: "Eğitim",
  clinic: "Sağlık",
  fire: "Güvenlik",
  market: "Market",
  cafe: "Yeme içme",
  pharmacy: "Eczane",
};
export function breakdown(m: MoodParts): [string, number][] {
  const rows: [string, number][] = [
    ["Başlangıç", moodBase(m)],
    ["Hizmetler", moodServices(m)],
    ["Dükkânlar", m.shops],
    ["İş", m.work],
    ["Peyzaj", m.beauty],
    ["Vergi", m.rate],
    ["Belediye", m.extra],
    ["Çöp", -m.waste],
    ["Altyapı eksiği", -m.utilities],
    ["Gürültü", -m.noise],
  ];
  return rows.filter(([, v], i) => i < 3 || v !== 0);
}
/** What would raise the happiness of this home, best first. */
export function advice(city: City, report: Report, p: Piece): Tip[] {
  const info = report.houses.get(p);
  if (!info) return [];
  const m = info.parts,
    now = moodScore(m),
    tips: Tip[] = [];
  const gain = (change: Partial<MoodParts>) =>
    moodScore({ ...m, ...change }) - now;
  const present = new Set(
    Object.values(city.board)
      .filter((q) => report.active.has(q.x + "," + q.z))
      .map((q) => q.kind as string),
  );
  const open = (k: Lot) => threshold(city, k) <= city.peak;
  const cost = (k: Lot) => price(k, false, city.steady);
  const effect = (k: Lot, fills: boolean) =>
    gain({
      missing: m.missing - (fills && m.steady ? 1 : 0),
      ...(service(k)
        ? {
            bonus: Math.min(
              config.maxBonus,
              m.bonus + config.services[k].bonus,
            ),
          }
        : {
            shops: Math.min(
              config.commerce.max,
              m.shops + config.commerce.points,
            ),
          }),
    });
  for (const group of [...needGroups.public, ...needGroups.shops] as Lot[][]) {
    if (group.some((k) => info.covered.has(k))) continue;
    const best =
      group.filter(open).sort((a, b) => cost(a) - cost(b))[0] ??
      [...group].sort((a, b) => threshold(city, a) - threshold(city, b))[0];
    const far = group.find((k) => present.has(k));
    tips.push({
      id: "need-" + group[0],
      title: groupNames[group[0]] + " eksik",
      detail: !open(best)
        ? `${ui[best]} nüfus ${threshold(city, best)} olunca açılır`
        : far
          ? `${ui[far]} var ama bu eve uzak. Yol üzerinden en çok ${range(far)} kare olmalı`
          : shop(best)
            ? `Yakınına ticaret imarı aç, en çok ${range(best)} kare uzağa`
            : `Yakınına ${ui[best]} kur · ${cost(best)} 🪙 · en çok ${range(best)} kare uzağa`,
      gain: effect(best, true),
      action: open(best)
        ? { tool: best, ...(shop(best) ? { zone: 1 } : {}) }
        : undefined,
    });
  }
  // Another kind of service still helps once the four basics are covered.
  if (!needGroups.public.some((g) => !g.some((k) => info.covered.has(k)))) {
    const extra = (Object.keys(config.services) as Lot[])
      .filter(
        (k) =>
          service(k) &&
          range(k) > 0 &&
          k !== "parking" &&
          config.services[k].fee > 0 &&
          open(k) &&
          !info.covered.has(k),
      )
      .sort((a, b) => effect(b, false) / cost(b) - effect(a, false) / cost(a))[0];
    if (extra)
      tips.push({
        id: "extra",
        title: "Farklı bir hizmet ekle",
        detail: `${ui[extra]} · ${cost(extra)} 🪙. Aynı türün ikincisi puan vermez`,
        gain: effect(extra, false),
        action: { tool: extra },
      });
  }
  if (m.utilities > 0)
    tips.push({
      id: "utilities",
      title: "Altyapı yetmiyor",
      detail: "Elektrik, su, kanalizasyon veya atık kapasitesini artır",
      gain: gain({ utilities: 0 }),
      action: { panel: "utilities" },
    });
  const low = config.rates.low.mood;
  if (m.rate < low)
    tips.push({
      id: "tax",
      title: "Vergiyi düşür",
      detail: m.rate < 0 ? "Yüksek vergi mutluluğu düşürüyor" : "Geliri %20 azaltır",
      gain: gain({ rate: low }),
      action: { panel: "budget" },
    });
  if (m.work < 5)
    tips.push({
      id: "work",
      title: "İş yeri aç",
      detail: "Ticaret, ofis veya sanayi imarı işsizlere iş verir",
      gain: gain({ work: 5 }),
      action: { tool: "market", zone: 1 },
    });
  if (m.beauty < 8)
    tips.push({
      id: "beauty",
      title: "Peyzaj ekle",
      detail: "3 kare içine ağaç, çiçek, bank gibi farklı süsler koy",
      gain: gain({ beauty: 8 }),
      action: { panel: "decor" },
    });
  if (m.waste > 0)
    tips.push({
      id: "waste",
      title: "Çöp birikti",
      detail: "Belediyeden çöp kamyonu al",
      gain: gain({ waste: 0 }),
    });
  return tips.filter((t) => t.gain > 0).sort((a, b) => b.gain - a.gain);
}
/** The same tips averaged over every resident. */
export function cityAdvice(city: City, report: Report): (Tip & { homes: number })[] {
  const all = new Map<string, Tip & { homes: number; sum: number }>();
  for (const [p, h] of report.houses)
    for (const t of advice(city, report, p)) {
      const old = all.get(t.id) ?? { ...t, homes: 0, sum: 0 };
      old.homes++;
      old.sum += t.gain * h.residents;
      all.set(t.id, old);
    }
  return [...all.values()]
    .map((t) => ({ ...t, gain: Math.round(t.sum / Math.max(1, report.people)) }))
    .filter((t) => t.gain > 0)
    .sort((a, b) => b.gain - a.gain);
}
export const limitOf = (m: MoodParts) => moodLimit(m);
