import { connected, key } from "./network.ts";
import { config as c, shop, home, service, type Rate } from "./config.ts";
import type { Board, Piece, City } from "./city.ts";
export function mood(happy: number) {
  return c.homeIncome.find((t) => happy >= t.min)!;
}
export function budget(
  board: Board,
  rate: Rate,
  owner?: string,
  legacy = false,
  adjust = true,
) {
  const active = connected(board);
  const all = Object.values(board).filter((p) => active.has(key(p)));
  const nearby = all.flatMap((p) =>
    service(p.kind) ? [{ ...p, ...c.services[p.kind] }] : [],
  );
  const fees = nearby
    .filter((p) => !owner || p.owner === owner)
    .reduce((s, p) => s + p.fee, 0);
  let people = 0,
    total = 0,
    totalMood = 0;
  const houses = new Map<
    Piece,
    { bonus: number; happy: number; tax: number; residents: number }
  >();
  for (const p of all) {
    if ((!owner || owner === p.owner) && shop(p.kind))
      total += c.shops[p.kind].tax * c.rates[rate].factor;
    if (!home(p.kind)) continue;
    const types = new Map<string, number>();
    for (const s of nearby)
      if (Math.hypot(s.x - p.x, s.z - p.z) <= s.radius)
        types.set(s.kind, s.bonus);
    const bonus = Math.min(
      c.maxBonus,
      [...types.values()].reduce((a, b) => a + b, 0),
    );
    const happy = Math.min(
      100,
      (legacy ? 60 + bonus : c.baseMood + Math.round(c.moodPerBonus * bonus)) +
        c.rates[rate].mood,
    );
    const def = c.homes[p.kind],
      factor = c.levels[p.level - 1];
    const tax =
      def.tax *
      factor *
      (1 + bonus / 100) *
      c.rates[rate].factor *
      (adjust ? mood(happy).share : 1);
    const residents = Math.round(def.people * factor);
    if (!owner || owner === p.owner) total += tax;
    people += residents;
    totalMood += happy;
    houses.set(p, { bonus, happy, tax, residents });
  }
  return {
    active,
    houses,
    people,
    fees,
    gross: Math.round(total),
    net: Math.round(total) - fees,
    happiness: houses.size ? Math.round(totalMood / houses.size) : 0,
  };
}
export function advance(city: City): City {
  const b = budget(
    city.board,
    city.rate,
    undefined,
    city.legacy,
    city.seed !== undefined,
  );
  const board = { ...city.board };
  for (const [id, p] of Object.entries(board)) {
    const info = b.houses.get(p);
    if (!info && p.progress) board[id] = { ...p, progress: 0 };
    if (!info || p.level >= c.levels.length) continue;
    const progress = info.bonus && info.happy >= c.minMood ? p.progress + 1 : 0;
    board[id] =
      progress >= c.growthDays
        ? { ...p, level: p.level + 1, progress: 0 }
        : { ...p, progress };
  }
  return {
    ...city,
    board,
    day: city.day + 1,
    cash: Math.max(0, city.cash + b.net),
    peak: Math.max(city.peak, budget(board, city.rate).people),
  };
}
