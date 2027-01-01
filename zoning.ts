import {
  key,
  inside,
  execute,
  plan,
  ground,
  type Board,
  type City,
  type Piece,
  type Point,
  type Build,
} from "./city.ts";
import { config, lots, plant, progression, shop, type Lot } from "./config.ts";
import { cityBudget } from "./economy.ts";
import { adjacent, connected } from "./network.ts";
import { candidates, fronts, occupied, sizes, squares, type Plot } from "./plots.ts";
import { tile } from "./world.ts";
import { landFor, landlord } from "./estate.ts";

export type Sector = "homes" | "shops" | "offices" | "industry";
export type ZoneKind = {
  sector: Sector;
  name: string;
  detail: string;
  color: string;
  lots: readonly Lot[];
};
/** Saved towns store the position in this list, so only ever add to the end. */
export const zoneKinds: readonly ZoneKind[] = [
  { sector: "homes", name: "Küçük ev", detail: "Tek katlı, bahçeli", color: "#86d957", lots: ["house", "cabin", "bungalow", "stone"] },
  { sector: "shops", name: "Mahalle dükkânı", detail: "Market, fırın, kafe", color: "#55c3ff", lots: ["market", "pharmacy", "cafe", "bakery", "book", "barber", "flower", "pizza", "toy", "burger", "patisserie", "bike", "ice", "vet"] },
  { sector: "industry", name: "Küçük atölye", detail: "Değirmen, süt, meyve suyu", color: "#ffd24a", lots: ["mill", "dairy", "juice"] },
  { sector: "homes", name: "Gecekondu", detail: "Ucuz, kalabalık, az vergi", color: "#c5e86c", lots: ["shack"] },
  { sector: "homes", name: "Müstakil", detail: "İki katlı aile evleri", color: "#4fc45f", lots: ["family", "terrace", "duplex", "chalet"] },
  { sector: "homes", name: "Villa", detail: "Geniş arsa, yüksek vergi", color: "#2fae83", lots: ["villa", "mansion"] },
  { sector: "homes", name: "Apartman", detail: "Orta yoğunluk", color: "#23914a", lots: ["flats", "studio", "loft"] },
  { sector: "homes", name: "Yüksek blok", detail: "Çok katlı konut kuleleri", color: "#136b3a", lots: ["residence", "tower"] },
  { sector: "shops", name: "Cadde mağazası", detail: "Moda, lokanta, banka", color: "#2f8dff", lots: ["fashion", "restaurant", "gym", "tech", "furniture", "bank"] },
  { sector: "shops", name: "Büyük merkez", detail: "AVM, sinema, otel", color: "#2257c9", lots: ["cinema", "hotel", "mall"] },
  { sector: "offices", name: "Küçük ofis", detail: "Az katlı iş yeri", color: "#c79bff", lots: ["bureau"] },
  { sector: "offices", name: "Ofis binası", detail: "Yedi katlı ofisler", color: "#9a63f0", lots: ["office"] },
  { sector: "offices", name: "Gökdelen", detail: "Finans kuleleri", color: "#6a35c9", lots: ["skyscraper"] },
  { sector: "industry", name: "Büyük fabrika", detail: "Tekstil ve kereste", color: "#f29a2e", lots: ["textile", "sawmill"] },
  { sector: "industry", name: "Tarım", detail: "Tarla, mera, bahçe", color: "#c8a24a", lots: ["wheat", "pasture", "orchard", "cotton", "timber"] },
];
export const zones = zoneKinds.map((z) => z.name);
export const zoneLimit = 6000;
/** One online event carries at most this many cells. */
export const zoneBatch = 150;
export type Zone = Point & { use: number; owner?: string };

export function restoreZones(city: City, value: unknown): Zone[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<string>(),
    used = occupied(city.board);
  const out: Zone[] = [];
  for (const p of value) {
    if (
      !p ||
      !Number.isSafeInteger(p.x) ||
      !Number.isSafeInteger(p.z) ||
      !Number.isInteger(p.use) ||
      !zoneKinds[p.use] ||
      !inside(city, p) ||
      seen.has(key(p)) ||
      used[key(p)]
    )
      continue;
    seen.add(key(p));
    out.push({
      x: p.x,
      z: p.z,
      use: p.use,
      ...(typeof p.owner === "string" ? { owner: p.owner } : {}),
    });
    if (out.length === zoneLimit) break;
  }
  return out;
}
export const zoneable = (city: City, p: Point) => {
  const land = tile(p.x, p.z, ground(city));
  return !!land && !land.water && inside(city, p) && !occupied(city.board)[key(p)];
};
/** Paint cells with a zone, or clear them with -1. Zoning itself is free. */
export function applyZones(
  city: City,
  cells: readonly Point[],
  use: number,
  owner?: string,
): City {
  const areas = new Map((city.zones ?? []).map((z) => [key(z), z]));
  let changed = false;
  for (const { x, z } of cells) {
    const id = x + "," + z,
      old = areas.get(id);
    // A landlord may clear any zone on their own block.
    const lord = !!owner && landlord(city, { x, z }) === owner;
    if (old?.owner && old.owner !== owner && !lord) continue;
    if (city.estates && owner && use !== -1 && landFor(city, owner, { x, z }) !== "own") continue;
    if (use === -1) changed = areas.delete(id) || changed;
    else if (old?.use !== use && zoneable(city, { x, z })) {
      areas.set(id, { x, z, use, ...(owner ? { owner } : {}) });
      changed = true;
    }
  }
  return changed
    ? { ...city, zones: restoreZones(city, [...areas.values()]) }
    : city;
}
export function zoneArea(city: City, p: Point, use: number) {
  const cells = [-1, 0, 1].flatMap((dx) =>
    [-1, 0, 1].map((dz) => ({ x: p.x + dx, z: p.z + dz })),
  );
  return { ...applyZones(city, cells, use), zones: applyZones(city, cells, use).zones ?? [] };
}
/** How far back from the street the buildings of a zone reach. */
export const zoneDepth = (use: number) =>
  use < 0 ? 3 : Math.max(...zoneKinds[use].lots.map((k) => sizes[k][1]));
/** Free land up to three cells from a street, where buildings can rise. */
export function frontier(city: City, depth = 3): Point[] {
  const found = new Map<string, Point>();
  let edge: Point[] = Object.values(city.board).filter((p) => p.kind === "road" && !p.deck);
  for (let i = 0; i < depth; i++) {
    const next: Point[] = [];
    for (const p of edge)
      for (const q of adjacent(p))
        if (!found.has(key(q)) && zoneable(city, q)) {
          const at = { x: q.x, z: q.z };
          found.set(key(q), at);
          next.push(at);
        }
    edge = next;
  }
  return [...found.values()];
}
/** The connected strip of street-side land around a cell, nearest first. */
export function fillFrom(city: City, p: Point, depth = 2, limit = zoneBatch): Point[] {
  const open = new Map(frontier(city, depth).map((q) => [key(q), q]));
  const start = open.get(key(p));
  if (!start) return [];
  const out = [start];
  open.delete(key(p));
  for (let i = 0; i < out.length && out.length < limit; i++)
    for (const q of adjacent(out[i])) {
      const next = open.get(key(q));
      if (!next || out.length >= limit) continue;
      open.delete(key(q));
      out.push(next);
    }
  return out;
}
/** Smallest buildings of a zone: every one of them has this footprint. */
export function smallest(use: number) {
  const kinds = zoneKinds[use].lots,
    area = (k: Lot) => sizes[k][0] * sizes[k][1],
    least = Math.min(...kinds.map(area));
  return { area: least, kinds: kinds.filter((k) => area(k) === least) };
}
export type Packing = { lots: Plot[]; waste: Point[] };
/** Cuts land into building sites. What is left over can never be built on. */
export function pack(city: City, cells: readonly Point[], use: number): Packing {
  const { area, kinds } = smallest(use);
  const sorted = [...cells].sort((a, b) => a.x - b.x || a.z - b.z),
    free = new Map(sorted.map((p) => [key(p), { x: p.x, z: p.z }])),
    lots: Plot[] = [];
  const road = (p: Point) => city.board[key(p)]?.kind === "road";
  const take = (plot: Plot) => {
    const at = squares({ x: plot.x, z: plot.z, plot });
    if (!at.every((q) => free.has(key(q)))) return false;
    for (const q of at) free.delete(key(q));
    lots.push(plot);
    return true;
  };
  const street = sorted.filter((p) => adjacent(p).some(road));
  if (area === 1) {
    // Single cells only have to lie within reach of the street.
    if (street.length) {
      let edge = street;
      for (let i = 0; i < zoneDepth(use); i++) {
        const next: Point[] = [];
        for (const p of edge)
          if (take({ x: p.x, z: p.z, w: 1, d: 1 }))
            next.push(...adjacent(p).filter((q) => free.has(key(q))));
        edge = next;
      }
    } else for (const p of sorted) take({ x: p.x, z: p.z, w: 1, d: 1 });
    return { lots, waste: [...free.values()] };
  }
  for (const p of street)
    site: for (const k of kinds)
      for (const turn of [0, 1, 2, 3]) {
        const [dx, dz] = fronts[turn];
        if (!road({ x: p.x + dx, z: p.z + dz })) continue;
        const plots = candidates(p, k, turn).sort((a, b) => b.x - a.x || b.z - a.z);
        if (plots.some(take)) break site;
      }
  // Land zoned before its street: any orientation may still come true.
  if (!street.length)
    for (const p of sorted)
      for (const [w, d] of kinds.flatMap((k) => [sizes[k], [sizes[k][1], sizes[k][0]] as const]))
        if (take({ x: p.x, z: p.z, w, d })) break;
  return { lots, waste: [...free.values()] };
}
/** Residents needed before private builders offer this building. */
export function unlockOf(city: City, k: Lot) {
  if (city.sandbox) return 0;
  return (
    (config.milestones as Partial<Record<Lot, number>>)[k] ??
    (city.story?.modern
      ? (progression.homes as Partial<Record<Lot, number>>)[k]
      : undefined) ??
    lots[k].unlock
  );
}
export const zoneUnlock = (city: City, use: number) =>
  Math.min(...zoneKinds[use].lots.map((k) => unlockOf(city, k)));

const offices = new Set<string>(zoneKinds.filter((z) => z.sector === "offices").flatMap((z) => z.lots));
type Report = ReturnType<typeof cityBudget>;
/** How strongly people ask for each kind of land, 0 to 100. */
export function demand(city: City, b: Report): Record<Sector, number> {
  let stores = 0,
    desks = 0,
    plants = 0;
  for (const p of Object.values(city.board)) {
    if (!b.active.has(key(p))) continue;
    if (offices.has(p.kind)) desks++;
    else if (shop(p.kind)) stores++;
    else if (plant(p.kind)) plants++;
  }
  const people = b.people,
    jobless = b.labor.workers - b.labor.employed,
    idle = jobless / Math.max(1, b.labor.workers);
  const level = (n: number) => Math.max(0, Math.min(100, Math.round(n)));
  return {
    homes: people < 24 ? 100 : level(34 + b.happiness * 0.9 - 24 * idle),
    shops: level((100 * (people + 16)) / (15 * (stores + 1))),
    offices: people < 20 ? 0 : level((100 * (jobless * 0.6 + people * 0.15)) / (16 * (desks + 1))),
    industry: level((100 * (jobless * 0.5 + 4 * stores + 12)) / (18 * (plants + 1))),
  };
}
const wanted = (sector: Sector, level: number) => level >= (sector === "homes" ? 30 : 45);

function scatter(x: number, z: number) {
  let n = Math.imul(x + 911, 73856093) ^ Math.imul(z - 577, 19349663);
  n = Math.imul(n ^ (n >>> 15), 0x45d9f3b);
  return (n ^ (n >>> 13)) >>> 0;
}
function raise(
  city: City,
  owner: string,
  levels: Record<Sector, number>,
  permit: (next: City, cmd: Build) => boolean,
): City {
  const active = connected(city.board),
    mine = city.zones!.filter((z) => (z.owner ?? "local") === owner),
    land = new Map(mine.map((z) => [key(z), z.use]));
  // Private builders pay for themselves and wait for demand, not for a unique slot.
  const market: City = { ...city, sandbox: true, cash: Number.MAX_SAFE_INTEGER };
  const ready = mine
    .filter(
      (p) =>
        zoneKinds[p.use].sector !== "industry" &&
        wanted(zoneKinds[p.use].sector, levels[zoneKinds[p.use].sector]) &&
        adjacent(p).some((q) => city.board[key(q)]?.kind === "road" && active.has(key(q))),
    )
    .map((p) => ({ p, order: scatter(p.x, p.z) - levels[zoneKinds[p.use].sector] * 2 ** 25 }))
    .sort((a, b) => a.order - b.order || a.p.x - b.p.x || a.p.z - b.p.z);
  const totals = new Map<string, number>();
  for (const p of Object.values(city.board)) totals.set(p.kind, (totals.get(p.kind) ?? 0) + 1);
  // Towns with an older ledger keep placing lots the way they always did.
  const tidy = owner === "local" || !!city.estates,
    plans = new Map<number, Packing>();
  const landOf = (use: number) => mine.filter((z) => z.use === use);
  const sites = (use: number) => {
    let r = plans.get(use);
    if (!r) plans.set(use, (r = pack(city, landOf(use), use)));
    return r;
  };
  /** Larger buildings may only rise where they leave no useless strip. */
  const neat = (piece: Piece, use: number) => {
    if (!tidy || smallest(use).area === 1) return true;
    const { lots, waste } = sites(use),
      own = piece.plot ?? { x: piece.x, z: piece.z, w: 1, d: 1 };
    if (lots.some((l) => l.x === own.x && l.z === own.z && l.w === own.w && l.d === own.d)) return true;
    const gone = new Set(squares(piece).map(key));
    return pack(city, landOf(use).filter((z) => !gone.has(key(z))), use).waste.length <= waste.length;
  };
  let tries = 0;
  for (const { p } of ready) {
    const { sector, lots: kinds } = zoneKinds[p.use],
      start = scatter(p.z, p.x);
    const open = kinds.filter((k) => unlockOf(city, k) <= city.peak);
    // Shops and plants fill gaps first, homes simply vary along the street.
    const options = open
      .map((k, i) => ({
        k,
        order: sector === "homes" ? (i + start) % open.length : (totals.get(k) ?? 0) * 100 + i,
      }))
      .sort((a, b) => a.order - b.order);
    for (const { k } of options)
      for (const turn of [0, 1, 2, 3]) {
        const fits = candidates(p, k, turn).some((plot) =>
          squares({ ...p, plot }).every((q) => land.get(key(q)) === p.use),
        );
        if (!fits) continue;
        if (++tries > 60) return city;
        const cmd: Build = { type: k, at: { x: p.x, z: p.z }, turn };
        const result = plan(market, cmd, owner);
        const piece = result.board[key(p)];
        if (
          result.error ||
          !piece ||
          !connected(result.board).has(key(p)) ||
          !squares(piece).every((q) => land.get(key(q)) === p.use) ||
          !neat(piece, p.use)
        )
          continue;
        const built = execute(market, cmd, owner);
        if (built === market) continue;
        const board: Board = { ...built.board };
        const lot: Piece = { ...board[key(p)], paid: 0 };
        if (owner !== "local") lot.owner = owner;
        board[key(p)] = lot;
        const next: City = {
          ...city,
          board,
          peak: built.peak,
        };
        next.zones = restoreZones(next, city.zones);
        if (permit(next, cmd)) return next;
      }
  }
  return city;
}
/** Let private builders raise up to `count` buildings on zoned land. */
export function develop(
  city: City,
  {
    owner = "local",
    count = 1,
    report,
    permit = () => true,
  }: {
    owner?: string;
    count?: number;
    report?: Report;
    permit?: (next: City, cmd: Build) => boolean;
  } = {},
) {
  let next = city;
  for (let i = 0; i < count; i++) {
    if (!next.zones?.some((z) => (z.owner ?? "local") === owner)) break;
    const levels = demand(next, i || !report ? cityBudget(next) : report);
    const grown = raise(next, owner, levels, permit);
    if (grown === next) break;
    next = grown;
  }
  return next;
}
/** Why zoned land stays empty, for the message under the palette. */
export function zoneStatus(city: City, b: Report, owner = "local") {
  const mine = (city.zones ?? []).filter((z) => (z.owner ?? "local") === owner);
  const levels = demand(city, b);
  let roadless = 0,
    cut = 0,
    locked = 0,
    quiet = 0;
  for (const p of mine) {
    const { sector } = zoneKinds[p.use];
    if (zoneUnlock(city, p.use) > city.peak) locked++;
    else if (!wanted(sector, levels[sector])) quiet++;
    else {
      const streets = adjacent(p).filter((q) => city.board[key(q)]?.kind === "road");
      if (!streets.length) roadless++;
      else if (!streets.some((q) => b.active.has(key(q)))) cut++;
    }
  }
  return { total: mine.length, cut, roadless, locked, quiet };
}
