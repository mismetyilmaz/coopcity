import { building, home, plant, shop } from "./config.ts";
import { population } from "./families.ts";
import { key } from "./network.ts";
import type { Board, City, Piece } from "./city.ts";

export const facilities = {
  power: { name: "Elektrik", base: 680, step: 360, cost: 1450, fee: 20 },
  water: { name: "Su", base: 650, step: 320, cost: 1100, fee: 14 },
  sewer: { name: "Kanalizasyon", base: 590, step: 290, cost: 980, fee: 12 },
  waste: { name: "Atık toplama", base: 125, step: 70, cost: 820, fee: 15 },
};
export type Utility = keyof typeof facilities;
export const services = Object.keys(facilities) as Utility[];
export type Grid = {
  levels: Record<Utility, number>;
  stock: Record<string, number>;
  previous?: number;
};
export function emptyGrid(): Grid {
  return { levels: { power: 0, water: 0, sewer: 0, waste: 0 }, stock: {} };
}
export function restoreGrid(value: unknown, board: Board) {
  const grid = emptyGrid();
  if (value && typeof value === "object") {
    const v = value as Partial<Grid>;
    for (const k of services) {
      const n = v.levels?.[k];
      if (typeof n === "number" && Number.isSafeInteger(n) && n > 0 && n <= 100)
        grid.levels[k] = n;
    }
    if (Number.isSafeInteger(v.previous) && v.previous! >= 0)
      grid.previous = v.previous;
    for (const [id, n] of Object.entries(v.stock ?? {}))
      if (
        board[id] &&
        building(board[id].kind) &&
        Number.isSafeInteger(n) &&
        n > 0 &&
        n < 1e8
      )
        grid.stock[id] = n;
  }
  return grid;
}
export function expand(city: City, k: Utility) {
  const g = city.grid,
    f = facilities[k];
  if (!g || city.cash < f.cost || g.levels[k] >= 100) return city;
  return {
    ...city,
    cash: city.cash - f.cost,
    grid: { ...g, levels: { ...g.levels, [k]: g.levels[k] + 1 } },
  };
}
export function load(p: Piece) {
  const n = home(p.kind)
    ? population(p)
    : plant(p.kind)
      ? 18
      : shop(p.kind)
        ? 5
        : 7;
  return {
    power: n * (plant(p.kind) ? 2 : 1),
    water: n,
    sewer: Math.ceil(n * 0.8),
    waste: Math.ceil(n / 6),
  };
}
export function utilityReport(board: Board, active: Set<string>, g: Grid) {
  const demand = emptyGrid().levels,
    limit = emptyGrid().levels;
  let fee = 0,
    total = 0;
  const queue = [] as { id: string; n: number }[];
  for (const k of services) {
    const f = facilities[k];
    limit[k] = f.base + g.levels[k] * f.step;
    fee += g.levels[k] * f.fee;
  }
  for (const p of Object.values(board)) {
    if (!building(p.kind)) continue;
    const id = key(p),
      stored = g.stock[id] ?? 0;
    total += stored;
    if (!active.has(id)) continue;
    const usage = load(p);
    for (const k of services) demand[k] += usage[k];
    queue.push({ id, n: stored + usage.waste });
  }
  const share = (k: Utility) => Math.min(1, limit[k] / Math.max(1, demand[k]));
  const shortage = Math.round(
    18 * (1 - share("power")) +
      22 * (1 - share("water")) +
      12 * (1 - share("sewer")),
  );
  const warning = (p: Piece) => (g.stock[key(p)] ?? 0) > load(p).waste * 2;
  function collect(previous: number) {
    const stock = { ...g.stock };
    let remaining = limit.waste;
    for (const { id, n } of queue.sort(
      (a, b) => b.n - a.n || a.id.localeCompare(b.id),
    )) {
      const amount = Math.min(n, remaining);
      remaining -= amount;
      if (n > amount) stock[id] = n - amount;
      else delete stock[id];
    }
    return { ...g, stock, previous };
  }
  return {
    demand,
    limit,
    share,
    fee,
    total,
    warning,
    collect,
    stock: g.stock,
    penalty: (p: Piece) => shortage + (warning(p) ? 12 : 0),
  };
}
