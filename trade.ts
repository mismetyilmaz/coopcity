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
import { walk, range } from "./reach.ts";
import { adjacent, key } from "./network.ts";
import { occupied } from "./plots.ts";
export type Business = {
  clients: number;
  output: number;
  demand: number;
  local: number;
  imported: number;
  income: number;
  bonus: number;
};
const cache = new WeakMap<Board, Map<Rate, ReturnType<typeof compute>>>();
export function trade(
  board: Board,
  all: Piece[],
  active: Set<string>,
  staff: Map<Piece, number>,
  rate: Rate,
) {
  let rates = cache.get(board);
  if (!rates) {
    rates = new Map();
    cache.set(board, rates);
  }
  let data = rates.get(rate);
  if (!data) {
    data = compute(board, all, active, staff, rate);
    rates.set(rate, data);
  }
  return data;
}
function compute(
  board: Board,
  all: Piece[],
  active: Set<string>,
  staff: Map<Piece, number>,
  rate: Rate,
) {
  const used = occupied(board),
    records = new Map<Piece, Business>();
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
      output: 0,
      demand: 0,
      local: 0,
      imported: 0,
      income: 0,
      bonus: 0,
    });
    if (!shop(p.kind)) continue;
    // Each household chooses one nearest store of each kind. Ties use the stable coordinate order.
    for (const [id, distance] of walk(board, [p], range(p.kind), active)) {
      if (board[id].kind !== "road") continue;
      for (const q of adjacent(board[id])) {
        const h = used[key(q)];
        if (!h || !home(h.kind) || !active.has(key(h))) continue;
        const id = p.kind + ":" + key(h);
        if ((closest.get(id)?.distance ?? Infinity) > distance)
          closest.set(id, { distance, store: p, count: population(h) });
      }
    }
  }
  for (const { store, count } of closest.values())
    records.get(store)!.clients += count;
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
        r.local = remaining
          ? Math.min(r.demand, Math.round((left * r.demand) / remaining))
          : 0;
        left -= r.local;
        remaining -= r.demand;
        r.imported = r.demand - r.local;
        r.bonus = r.demand ? (bonus * r.local) / r.demand : 0;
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
      imports: Math.max(0, needed - raw) + Math.max(0, demand - output),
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
  }
  return { records, totals };
}
