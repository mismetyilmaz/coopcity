import type { City } from "./city.ts";
import {
  type Lot,
  home,
  shop,
  service,
  progression as rules,
} from "./config.ts";
import { budget } from "./economy.ts";
import { key } from "./network.ts";
export type Edition = {
  facilities: Lot[];
  day: number;
  people: number;
  mood: number;
  homes: number;
  shops: number;
  services: number;
  level: number;
};
export type Story = {
  modern: boolean;
  level: number;
  shared: number;
  personal: Record<string, number>;
  paid: Record<string, number>;
  news: Edition[];
  log: Edition[];
  sample: Edition;
  since: number;
};
export const rank = (peak: number) =>
  rules.population.filter((n) => n <= peak).length - 1;
export function census(c: City, players: string[], solo: boolean) {
  const b = budget(
    c.board,
    c.rate,
    undefined,
    c.legacy,
    c.seed !== undefined,
    !!c.districts,
    !!c.legacyRadius,
    !!c.jobs,
    !!c.production,
    c.localRates,
    !!c.competition,
    c.pacts,
    c.specialties,
    c.gov,
    c.steady,
  );
  const personal: Record<string, number[]> = Object.fromEntries(
    players.map((id) => [id, [0, 0, 0]]),
  );
  const facilities = new Set<Lot>();
  const sample: Edition = {
    facilities: [],
    day: c.day,
    people: b.people,
    mood: b.happiness,
    homes: 0,
    shops: 0,
    services: 0,
    level: rank(c.peak),
  };
  for (const p of Object.values(c.board)) {
    if (!b.active.has(key(p))) continue;
    if (shop(p.kind) || service(p.kind)) facilities.add(p.kind);
    const mine = personal[solo ? "local" : (p.owner ?? "")];
    if (home(p.kind)) {
      sample.homes++;
      if (mine) {
        mine[0]++;
        if (p.level >= 2) mine[2]++;
      }
    } else if (shop(p.kind)) {
      sample.shops++;
      if (mine) mine[1]++;
    } else if (service(p.kind)) sample.services++;
  }
  sample.facilities = [...facilities];
  return {
    sample,
    personal,
    shared: [
      sample.services,
      sample.shops,
      sample.homes >= 3 ? sample.mood : 0,
    ],
  };
}
export function begin(c: City, modern = false): City {
  if (c.story) return c;
  const { sample } = census(c, [], false);
  return {
    ...c,
    story: {
      modern,
      level: rank(c.peak),
      shared: 0,
      personal: {},
      paid: {},
      news: [sample],
      log: [sample],
      sample,
      since: c.day,
    },
  };
}
function tasks(values: number[], goals: number[][], done: number) {
  let amount = 0;
  goals.forEach(([target, reward], i) => {
    if (values[i] >= target && !(done & (1 << i))) {
      done |= 1 << i;
      amount += reward;
    }
  });
  return { amount, done };
}
export function settle(c: City, players = ["local"], solo = true): City {
  const prev = c.story;
  if (!prev || prev.sample.day >= c.day) return c;
  const { sample, personal, shared } = census(c, players, solo);
  const common = tasks(shared, rules.shared, prev.shared);
  const prize = rules.prizes
    .slice(prev.level + 1, sample.level + 1)
    .reduce((a, n) => a + n, 0);
  const s: Story = {
    ...prev,
    log: [...prev.log, sample].slice(-21),
    level: sample.level,
    shared: common.done,
    personal: { ...prev.personal },
    paid: {},
    sample,
  };
  for (const id of players) {
    const result = tasks(personal[id], rules.personal, prev.personal[id] ?? 0);
    s.personal[id] = result.done;
    s.paid[id] = result.amount + common.amount + prize;
  }
  if ((c.day - prev.since) % rules.editionDays === 0)
    s.news = [...prev.news, sample].slice(-6);
  return { ...c, story: s, cash: c.cash + (solo ? s.paid.local : 0) };
}
export function localStory(s: Story, id = "local"): Story {
  return {
    ...s,
    personal: { local: s.personal[id] ?? 0 },
    paid: { local: s.paid[id] ?? 0 },
  };
}
export function validStory(s: Story, day: number) {
  const num = (n: number, max = Number.MAX_SAFE_INTEGER) =>
    Number.isSafeInteger(n) && n >= 0 && n <= max;
  const sample = (p: Edition) =>
    p &&
    Array.isArray(p.facilities) &&
    p.facilities.every(
      (k) => typeof k === "string" && (shop(k) || service(k)),
    ) &&
    num(p.day, day) &&
    num(p.people) &&
    num(p.mood, 100) &&
    num(p.level, 8) &&
    num(p.homes) &&
    num(p.shops) &&
    num(p.services);
  return (
    s &&
    typeof s.modern === "boolean" &&
    num(s.level, 8) &&
    num(s.since, day) &&
    num(s.shared, 7) &&
    num(s.personal?.local ?? 0, 7) &&
    num(s.paid?.local ?? 0) &&
    sample(s.sample) &&
    Array.isArray(s.news) &&
    s.news.length > 0 &&
    s.news.length <= 6 &&
    Array.isArray(s.log) &&
    s.log.length <= 21 &&
    s.log.every(sample) &&
    s.news.every(sample)
  );
}
