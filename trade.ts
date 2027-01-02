import { allocate, consider, type Demand } from "./customers.ts";
import { retail } from "./config.ts";
import type { Board, Piece } from "./city.ts";
import {
  chains,
  config,
  home,
  plant,
  shop,
  tradeRules as rules,
  type Rate,
} from "./config.ts";
import { capacity, population } from "./families.ts";
import { walk, range, linked } from "./reach.ts";
import { adjacent, key } from "./network.ts";
import { occupied } from "./plots.ts";
export type Business = {
  potential: number;
  visitors: number;
  rivals: Set<Piece>;
  soloIncome: number;
  clients: number;
  output: number;
  demand: number;
  local: number;
  imported: number;
  income: number;
  bonus: number;
};
const cache = new WeakMap<Board, Map<string, ReturnType<typeof compute>>>();
export function trade(
  board: Board,
  all: Piece[],
  active: Set<string>,
  staff: Map<Piece, number>,
  rate: Rate,
  competition = false,
) {
  let rates = cache.get(board);
  if (!rates) {
    rates = new Map();
    cache.set(board, rates);
  }
  const id = rate + String(competition);
  let data = rates.get(id);
  if (!data) {
    data = compute(board, all, active, staff, rate, competition);
    rates.set(id, data);
  }
  return data;
}
function compute(
  board: Board,
  all: Piece[],
  active: Set<string>,
  staff: Map<Piece, number>,
  rate: Rate,
  competition: boolean,
) {
  const demand: Demand = new Map();
  const used = occupied(board),
    records = new Map<Piece, Business>();
  const near = linked(board);
  // Several stores can visit the same street. Resolve adjacent homes only once.
  const frontage = new Map<string, Piece[]>();
  function homesAt(id: string) {
    let homes = frontage.get(id);
    if (!homes) {
      homes = [];
      for (const q of adjacent(board[id])) {
        const h = used[key(q)];
        if (h && home(h.kind) && active.has(key(h))) homes.push(h);
      }
      frontage.set(id, homes);
    }
    return homes;
  }
  const closest = new Map<
    string,
    { distance: number; store: Piece; count: number }
  >();
  const places = all
    .filter((p) => shop(p.kind) || plant(p.kind))
    .sort((a, b) => a.x - b.x || a.z - b.z);
  for (const p of places) {
    records.set(p, {
      clients: 0,
      potential: 0,
      visitors: 0,
      rivals: new Set(),
      soloIncome: 0,
      output: 0,
      demand: 0,
      local: 0,
      imported: 0,
      income: 0,
      bonus: 0,
    });
    if (!shop(p.kind)) continue;
    // Each household chooses one nearest store of each kind. Ties use the stable coordinate order.
    for (const [id, distance] of walk(
      board,
      [p],
      range(p.kind),
      active,
      near,
    )) {
      if (board[id].kind !== "road") continue;
      for (const h of homesAt(id)) {
        if (competition) {
          consider(demand, h, p, distance);
          continue;
        }
        const household = p.kind + ":" + key(h);
        if ((closest.get(household)?.distance ?? Infinity) > distance)
          closest.set(household, { distance, store: p, count: population(h) });
      }
    }
  }
  if (competition) allocate(demand, records, staff);
  for (const { store, count } of closest.values())
    records.get(store)!.clients += count;
  const hosts = new Set<string>(),
    visitorsAway = new Set<string>();
  for (const p of all) {
    const effect = p.incident;
    if (effect?.kind === "festival" && effect.beneficiary && p.owner) {
      hosts.add(effect.beneficiary);
      visitorsAway.add(p.owner);
    }
    const r = records.get(p);
    if (r && effect?.kind === "neon") r.clients = Math.floor(r.clients * 0.6);
    if (r && effect?.kind === "cooler") r.clients = Math.floor(r.clients * 0.5);
  }
  const workers = (p: Piece) => staff.get(p) ?? 0;
  const totals = chains.map(([farm, mill, store]) => {
    const sources = places.filter((p) => p.kind === farm),
      processors = places.filter((p) => p.kind === mill),
      shops = places.filter((p) => p.kind === store);
    for (const p of sources)
      records.get(p)!.output = workers(p) * rules.perWorker;
    const sum = (ps: Piece[]) =>
      ps.reduce((n, p) => n + records.get(p)!.output, 0);
    const raw = sum(sources),
      needed = processors.reduce((n, p) => n + workers(p) * rules.perWorker, 0);
    function supply(
      ps: Piece[],
      available: number,
      required: number,
      bonus: number,
    ) {
      let left = available,
        remaining = required;
      for (const p of ps) {
        const r = records.get(p)!;
        r.demand = plant(p.kind) ? workers(p) * rules.perWorker : r.clients;
        r.local =
          p.incident?.kind === "delay"
            ? 0
            : remaining
              ? Math.min(r.demand, Math.round((left * r.demand) / remaining))
              : 0;
        left -= r.local;
        remaining -= r.demand;
        r.imported = r.demand - r.local;
        r.bonus = r.demand ? (bonus * r.local) / r.demand : 0;
        if (p.incident?.kind === "delay") r.imported = 0;
        if (plant(p.kind)) r.output = r.demand;
      }
    }
    supply(processors, raw, needed, rules.localBonus);
    const output = sum(processors),
      demand = shops.reduce((n, p) => n + records.get(p)!.clients, 0);
    supply(
      shops,
      output,
      demand,
      rules.localBonus +
        (needed ? rules.rawBonus * Math.min(1, raw / needed) : 0),
    );
    return {
      farm,
      mill,
      store,
      raw,
      needed,
      output,
      demand,
      imports:
        Math.max(0, needed - raw) +
        (shops.some((p) => p.incident?.kind === "delay")
          ? shops.reduce((n, p) => n + records.get(p)!.imported, 0)
          : Math.max(0, demand - output)),
    };
  });
  for (const [p, r] of records) {
    const ratio = workers(p) / capacity(p);
    const tax = plant(p.kind)
      ? config.plants[p.kind].tax * ratio
      : shop(p.kind)
        ? config.shops[p.kind].tax *
          (rules.baseStaff + (1 - rules.baseStaff) * ratio) *
          Math.min(1, r.clients / (capacity(p) * rules.clientsPerSlot))
        : 0;
    r.income = tax * (1 + r.bonus) * config.rates[rate].factor;
    if (competition && shop(p.kind)) {
      const modifier =
        retail.prices[p.price ?? "normal"].revenue *
        (1 + retail.levelBonus * (p.level - 1));
      r.income *= modifier;
      if (p.incident?.kind === "delay") r.income *= 0.5;
      if (p.owner)
        r.income *=
          1 +
          (hosts.has(p.owner) ? 0.25 : 0) -
          (visitorsAway.has(p.owner) ? 0.25 : 0);
      r.soloIncome =
        config.shops[p.kind].tax *
        (rules.baseStaff + (1 - rules.baseStaff) * ratio) *
        Math.min(1, r.potential / (capacity(p) * rules.clientsPerSlot)) *
        (1 + r.bonus) *
        config.rates[rate].factor *
        modifier;
    }
  }
  return { records, totals };
}
