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
import { connected, fixed, key } from "./network.ts";
import { config as c, shop, home, service, type Rate } from "./config.ts";
import type { Board, Piece, City } from "./city.ts";
export function mood(happy: number) {
  return c.homeIncome.find((t) => happy >= t.min)!;
}
export type MoodParts = {
  steady: import("./config.ts").Steady;
  legacy: boolean;
  bonus: number;
  missing: number;
  rate: number;
  shops: number;
  beauty: number;
  extra: number;
  waste: number;
  work: number;
  utilities: number;
  noise: number;
};
/** Starting point before services, taxes and neighbours count. */
export const moodBase = (m: MoodParts) =>
  m.steady ? (m.steady === 2 ? 42 : 38) : m.legacy ? 60 : c.baseMood;
export const moodServices = (m: MoodParts) =>
  m.steady
    ? Math.round(m.bonus * 0.85)
    : m.legacy
      ? m.bonus
      : Math.round(c.moodPerBonus * m.bonus);
/** Every missing kind of service lowers the highest reachable happiness. */
export const moodLimit = (m: MoodParts) =>
  100 - m.missing * 8 - (m.steady ? m.waste : 0);
export const moodScore = (m: MoodParts) =>
  Math.max(
    0,
    Math.min(
      moodLimit(m),
      moodBase(m) +
        moodServices(m) +
        m.rate +
        m.shops +
        m.beauty +
        m.extra -
        m.waste +
        m.work -
        m.utilities -
        m.noise,
    ),
  );
// Population gates do not require an employment, commerce or mood report.
export function activePopulation(board: Board) {
  let people = 0;
  for (const id of connected(board)) {
    const p = board[id];
    if (p.incident?.kind !== "blaze") people += population(p);
  }
  return people;
}

type Wallet = { net: number; receipts: Record<string, number> };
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
  steady: import("./config.ts").Steady = false,
  grid?: City["grid"],
  wallets?: Map<string, Wallet>,
) {
  const pieces = Object.values(board);
  const active = connected(board);
  const parties: Piece[] = [];
  for (const p of pieces) {
    if (p.incident?.kind === "blaze") active.delete(key(p));
    else if (p.incident?.kind === "party") parties.push(p);
  }
  const routes = legacyRadius ? undefined : served(board, active);
  const all = pieces.filter((p) => active.has(key(p)));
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
  const nearby = all.flatMap((p) =>
    service(p.kind) ? [{ ...p, ...c.services[p.kind] }] : [],
  );
  const stores = districts ? all.filter((p) => shop(p.kind)) : [];
  const utilities = grid ? utilityReport(board, active, grid) : undefined;
  let people = 0,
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
      parts: MoodParts;
      tax: number;
      residents: number;
    }
  >();
  for (const p of all) {
    const rate = localRate(p);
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
    const parts: MoodParts = {
      steady,
      legacy,
      bonus,
      missing,
      rate: c.rates[rate].mood,
      shops: shopMood,
      beauty: bonusDecor,
      extra: (gov?.programs.gardens ? 6 : 0) + strength(p, "green") * 4,
      waste: gov ? wastePenalty(gov) : 0,
      work,
      utilities: utilities?.penalty(p) ?? 0,
      noise: parties.some((q) => affected(p, q)) ? noiseLoss : 0,
    };
    const happy = moodScore(parts);
    const def = c.homes[p.kind],
      factor = c.levels[p.level - 1];
    const tax =
      def.tax *
      (1 + share * 0.1 * strength(p, "science")) *
      (1 + share * workforce.income) *
      (steady === 2 ? 1 + (factor - 1) * 0.6 : factor) *
      (1 + bonus / (steady === 2 ? 220 : 100)) *
      c.rates[rate].factor *
      (adjust ? mood(happy).share : 1);
    const residents = Math.round(def.people * factor);
    people += residents;
    totalMood += happy * residents;
    houses.set(p, {
      work,
      beauty: bonusDecor,
      covered,
      shopMood,
      bonus,
      happy,
      parts,
      tax,
      residents,
    });
  }
  const streetCounts = new Map<string | undefined, number>();
  if (steady === 2)
    for (const p of pieces) {
      if (
        (p.kind !== "road" && p.kind !== "bridge") ||
        fixed(p) ||
        p.spoke ||
        p.town
      )
        continue;
      streetCounts.set(undefined, (streetCounts.get(undefined) ?? 0) + 1);
      if (p.owner)
        streetCounts.set(p.owner, (streetCounts.get(p.owner) ?? 0) + 1);
    }
  // Preserve board traversal and cumulative rounding for every wallet.
  function ledger(owner?: string) {
    let total = 0;
    let credit = 0;
    for (const [p, g] of support)
      if (!owner || p.owner === owner) credit += g.credit;
    const streets = Math.round(
      (streetCounts.get(owner || undefined) ?? 0) * c.streetUpkeep,
    );
    const fees =
      streets +
      (utilities?.fee ?? 0) +
      nearby
        .filter((p) => !owner || p.owner === owner)
        .reduce((s, p) => s + p.fee, 0);
    // Record the actual share after leases and partnerships. Round cumulative
    // amounts so splitting the income never creates extra coins.
    const receipts: Record<string, number> = {};
    for (const p of all) {
      const before = total;
      const rate = localRate(p);
      if (owner && commerce && shop(p.kind) && pacts?.length) {
        const deal = pacts.find(
          (d) => d.active && d.at && key(d.at) === key(p),
        );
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
      if (owner && shop(p.kind) && Math.round(total) > Math.round(before))
        receipts[key(p)] = Math.round(total) - Math.round(before);
      const tax = houses.get(p)?.tax;
      if (tax === undefined) continue;
      if (!owner || owner === p.owner) {
        total += tax;
        if (owner)
          receipts.office =
            (receipts.office ?? 0) + Math.round(total) - Math.round(before);
      }
    }
    return {
      streets,
      fees,
      receipts,
      gross: Math.round(total),
      credit,
      net: Math.round(total) - fees + credit,
    };
  }
  if (wallets) for (const id of wallets.keys()) wallets.set(id, ledger(id));
  return {
    active,
    commerce,
    labor,
    houses,
    people,
    support,
    utilities,
    ...ledger(owner),
    happiness: people ? Math.round(totalMood / people) : 0,
  };
}
function reportFor(city: City, owner?: string, wallets?: Map<string, Wallet>) {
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
    wallets,
  );
}
export function cityBudget(city: City, owner?: string) {
  return reportFor(city, owner);
}
export function dailyAccounts(city: City, players: string[]) {
  const wallets = new Map<string, Wallet>();
  for (const id of players) wallets.set(id, { net: 0, receipts: {} });
  // Historical player payouts excluded legacy mood and shared grid fees.
  const report = reportFor(
    { ...city, legacy: false, grid: undefined },
    undefined,
    wallets,
  );
  return {
    wallets,
    report: city.legacy || city.grid ? cityBudget(city) : report,
  };
}
export function advance(city: City, b = cityBudget(city)): City {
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
    peak: Math.max(city.peak, activePopulation(board)),
  };
}
// Each need is met by any one of the alternatives within its own radius.
export const needGroups: {
  public: (keyof typeof c.services)[][];
  shops: (keyof typeof c.shops)[][];
} = {
  public: [
    ["park", "garden", "sports", "pool", "plaza", "commons", "stadium"],
    ["school", "nursery", "middle", "high", "university", "library"],
    ["clinic", "hospital", "dental", "ambulance"],
    ["fire", "police", "guard", "rescue"],
  ],
  shops: [
    ["market", "mall"],
    ["cafe", "bakery", "restaurant", "ice", "pizza", "patisserie", "burger"],
    ["pharmacy"],
  ],
};
export function needs(covered: Set<string>) {
  const missing = <K extends string>(groups: K[][]) =>
    groups.filter((g) => !g.some((k) => covered.has(k))).map((g) => g[0]);
  return {
    public: missing(needGroups.public),
    shops: missing(needGroups.shops),
  };
}
