import { utilityReport } from "./infrastructure.ts";
import { wastePenalty } from "./government.ts";
import { grants, type Grant } from "./municipal.ts";
import { affected, noiseLoss } from "./incidents.ts";
import { retail } from "./config.ts";
import { isTrack } from "./rail.ts";
import { employment, adults, population } from "./families.ts";
import { workforce, beauty } from "./config.ts";
import { occupied } from "./plots.ts";
const cache = new WeakMap<Board, Map<Piece, number>>();
function surroundings(board: Board) {
  const known = cache.get(board);
  if (known) return known;
  const values = new Map<Piece, Set<string>>(),
    used = occupied(board);
  for (const d of Object.values(board)) {
    if (d.kind !== "decor" || !d.decor || isTrack(d.decor)) continue;
    for (let x = -beauty.radius; x <= beauty.radius; x++)
      for (let z = -beauty.radius; z <= beauty.radius; z++) {
        if (x * x + z * z > beauty.radius ** 2) continue;
        const p = used[d.x + x + "," + (d.z + z)];
        if (!p || !home(p.kind)) continue;
        if (!values.has(p)) values.set(p, new Set());
        values.get(p)!.add(d.decor);
      }
  }
  const result = new Map<Piece, number>();
  for (const [p, kinds] of values)
    result.set(p, Math.min(beauty.max, kinds.size * beauty.points));
  cache.set(board, result);
  return result;
}
import { trade } from "./trade.ts";
import { served } from "./reach.ts";
import { center } from "./plots.ts";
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
  districts = true,
  legacyRadius = false,
  jobs = false,
  production = false,
  localRates?: City["localRates"],
  competition = false,
  pacts?: City["pacts"],
  specialties?: City["specialties"],
  gov?: City["gov"],
  steady = false,
  grid?: City["grid"],
) {
  const active = connected(board);
  const parties: Piece[] = [];
  for (const p of Object.values(board)) {
    if (p.incident?.kind === "blaze") active.delete(key(p));
    else if (p.incident?.kind === "party") parties.push(p);
  }
  const routes = legacyRadius ? undefined : served(board, active);
  const all = Object.values(board).filter((p) => active.has(key(p)));
  const improved = new Set(
    all.filter((p) => p.signature && !p.incident).map((p) => p.owner),
  );
  const strength = (p: Piece, kind: import("./specialty").Path) =>
    p.owner && specialties?.[p.owner]?.path === kind
      ? improved.has(p.owner)
        ? 2
        : 1
      : 0;
  const marketFactor = (p: Piece) =>
    shop(p.kind) ? 1 + strength(p, "bazaar") * 0.12 : 1;
  const labor = employment(board, all, production);
  const support = localRates ? grants(board, active) : new Map<Piece, Grant>();
  const localRate = (p: Piece) =>
    p.owner ? (localRates?.[p.owner] ?? rate) : rate;
  const base = production
    ? trade(board, all, active, labor.employers, rate, competition)
    : undefined;
  const commerce =
    base && localRates
      ? {
          ...base,
          records: new Map(
            [...base.records].map(([p, r]) => [
              p,
              {
                ...r,
                soloIncome:
                  r.soloIncome *
                  marketFactor(p) *
                  (c.rates[localRate(p)].factor / c.rates[rate].factor),
                income:
                  r.income *
                  marketFactor(p) *
                  (c.rates[localRate(p)].factor / c.rates[rate].factor),
              },
            ]),
          ),
        }
      : base;
  let credit = 0;
  for (const [p, g] of support)
    if (!owner || p.owner === owner) credit += g.credit;
  const nearby = all.flatMap((p) =>
    service(p.kind) ? [{ ...p, ...c.services[p.kind] }] : [],
  );
  const stores = districts ? all.filter((p) => shop(p.kind)) : [];
  const utilities = grid ? utilityReport(board, active, grid) : undefined;
  const fees =
    (utilities?.fee ?? 0) +
    nearby
      .filter((p) => !owner || p.owner === owner)
      .reduce((s, p) => s + p.fee, 0);
  let people = 0,
    total = 0,
    totalMood = 0;
  const houses = new Map<
    Piece,
    {
      covered: Set<string>;
      shopMood: number;
      work: number;
      beauty: number;
      bonus: number;
      happy: number;
      tax: number;
      residents: number;
    }
  >();
  for (const p of all) {
    const rate = localRate(p);
    if (owner && commerce && shop(p.kind) && pacts?.length) {
      const deal = pacts.find((d) => d.active && d.at && key(d.at) === key(p));
      const revenue = commerce.records.get(p)?.income ?? 0;
      const amount = deal
        ? Math.floor(revenue * (deal.kind === "lease" ? 0.25 : 0.3))
        : 0;
      if (owner === p.owner) total += revenue - amount;
      if (deal && owner === (deal.kind === "lease" ? deal.from : deal.to))
        total += amount;
    } else if (!owner || owner === p.owner) {
      if (commerce) total += commerce.records.get(p)?.income ?? 0;
      else if (shop(p.kind))
        total += c.shops[p.kind].tax * c.rates[rate].factor;
    }
    if (!home(p.kind)) continue;
    const types = new Map<string, number>();
    const reach = routes?.get(key(p));
    if (routes) {
      for (const k of reach ?? [])
        if (service(k)) types.set(k, c.services[k].bonus);
    } else
      for (const s of nearby)
        if (
          Math.hypot(center(s).x - center(p).x, center(s).z - center(p).z) <=
          s.radius
        )
          types.set(s.kind, s.bonus);
    const bonus = Math.min(
      c.maxBonus,
      [...types.values()].reduce((a, b) => a + b, 0),
    );
    const local = routes
      ? new Set(districts ? [...(reach ?? [])].filter(shop) : [])
      : new Set(
          stores
            .filter(
              (s) =>
                Math.hypot(
                  center(s).x - center(p).x,
                  center(s).z - center(p).z,
                ) <= c.commerce.radius,
            )
            .map((s) => s.kind),
        );
    const shopMood = Math.min(c.commerce.max, local.size * c.commerce.points);
    const covered = new Set([...types.keys(), ...local]);
    const bonusDecor = surroundings(board).get(p) ?? 0;
    const share = jobs
      ? (labor.jobs.get(p)?.length ?? 0) / adults(population(p))
      : 0;
    const work = Math.round(share * workforce.mood);
    const gaps = steady ? needs(covered) : undefined;
    const missing = gaps ? gaps.public.length + gaps.shops.length : 0;
    const happy = Math.max(
      0,
      Math.min(
        100 - missing * 8 - (steady && gov ? wastePenalty(gov) : 0),
        (steady
          ? 38 + Math.round(bonus * 0.85)
          : legacy
            ? 60 + bonus
            : c.baseMood + Math.round(c.moodPerBonus * bonus)) +
          c.rates[rate].mood +
          shopMood +
          bonusDecor +
          (gov ? (gov.programs.gardens ? 6 : 0) - wastePenalty(gov) : 0) +
          strength(p, "green") * 4 +
          work -
          (utilities?.penalty(p) ?? 0) -
          (parties.some((q) => affected(p, q)) ? noiseLoss : 0),
      ),
    );
    const def = c.homes[p.kind],
      factor = c.levels[p.level - 1];
    const tax =
      def.tax *
      (1 + share * 0.1 * strength(p, "science")) *
      (1 + share * workforce.income) *
      factor *
      (1 + bonus / 100) *
      c.rates[rate].factor *
      (adjust ? mood(happy).share : 1);
    const residents = Math.round(def.people * factor);
    if (!owner || owner === p.owner) total += tax;
    people += residents;
    totalMood += happy * residents;
    houses.set(p, {
      work,
      beauty: bonusDecor,
      covered,
      shopMood,
      bonus,
      happy,
      tax,
      residents,
    });
  }
  return {
    active,
    commerce,
    labor,
    houses,
    people,
    fees,
    gross: Math.round(total),
    support,
    credit,
    net: Math.round(total) - fees + credit,
    utilities,
    happiness: people ? Math.round(totalMood / people) : 0,
  };
}
export function cityBudget(city: City, owner?: string) {
  return budget(
    city.board,
    city.rate,
    owner,
    city.legacy,
    city.seed !== undefined,
    !!city.districts,
    !!city.legacyRadius,
    !!city.jobs,
    !!city.production,
    city.localRates,
    !!city.competition,
    city.pacts,
    city.specialties,
    city.gov,
    city.steady,
    city.grid,
  );
}
export function advance(city: City): City {
  const b = cityBudget(city);
  const competition = city.competition ? { ...city.competition } : undefined;
  const board = { ...city.board };
  for (const [id, p] of Object.entries(board)) {
    if (competition && p.owner && shop(p.kind)) {
      const sales = b.commerce?.records.get(p);
      if (!sales || !sales.clients) continue;
      const score = competition[p.owner] ?? { visits: 0, star: false };
      const progress = p.progress + sales.clients;
      const goal = retail.targets[p.level - 1];
      if (goal)
        board[id] =
          progress >= goal
            ? { ...p, level: p.level + 1, progress: progress - goal }
            : { ...p, progress };
      competition[p.owner] = {
        visits: score.visits + sales.clients,
        star: score.star || board[id].level === 3,
      };
      continue;
    }
    const info = b.houses.get(p);
    if (!info && p.progress) board[id] = { ...p, progress: 0 };
    if (!info || p.level >= c.levels.length) continue;
    const progress = info.bonus && info.happy >= c.minMood ? p.progress + 1 : 0;
    board[id] =
      progress >= c.growthDays
        ? { ...p, level: p.level + 1, progress: 0 }
        : { ...p, progress };
  }
  for (const [id, p] of Object.entries(board)) {
    if (p.incident && p.incident.until <= city.day + 1) {
      const { incident, ...rest } = p;
      board[id] = rest;
    }
  }
  return {
    ...city,
    ...(competition ? { competition } : {}),
    board,
    ...(b.utilities ? { grid: b.utilities.collect(b.people) } : {}),
    day: city.day + 1,
    cash: Math.max(0, city.cash + b.net),
    peak: Math.max(city.peak, budget(board, city.rate).people),
  };
}
// Each need is met by any one of the alternatives within its own radius.
export function needs(covered: Set<string>) {
  const missing = <K extends string>(groups: K[][]) =>
    groups.filter((g) => !g.some((k) => covered.has(k))).map((g) => g[0]);
  return {
    public: missing<keyof typeof c.services>([
      ["park", "garden", "sports", "pool", "plaza", "commons", "stadium"],
      ["school", "nursery", "middle", "high", "university", "library"],
      ["clinic", "hospital", "dental", "ambulance"],
      ["fire", "police", "guard", "rescue"],
    ]),
    shops: missing<keyof typeof c.shops>([
      ["market", "mall"],
      ["cafe", "bakery", "restaurant", "ice", "pizza", "patisserie", "burger"],
      ["pharmacy"],
    ]),
  };
}
