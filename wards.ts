import type { City, Point } from "./city.ts";
import { inside } from "./city.ts";
import { normalizeName } from "./names.ts";
import { key } from "./network.ts";
import { adults } from "./families.ts";
import { config, service } from "./config.ts";
import { groups } from "./architecture.ts";
import type { budget } from "./economy.ts";

export const palette = [
  "#117b61",
  "#c56235",
  "#496ab6",
  "#994f88",
  "#918029",
  "#247786",
];
export type Ward = {
  slot?: number; tier?: number;
  id: number;
  owner: string;
  name: string;
  cells: string[];
  color: number;
};
export type Boundary = {
  type: "ward";
  id: number;
  mode: "create" | "rename" | "add" | "trim" | "delete";
  name?: string;
  a?: Point;
  b?: Point;
};
export const parseCell = (s: string) => {
  const [x, z] = s.split(",").map(Number);
  return { x, z };
};
export function validCell(city: City, p: Point) {
  return (
    !!p &&
    Number.isSafeInteger(p.x) &&
    Number.isSafeInteger(p.z) &&
    inside(city, p)
  );
}
export function rectangle(city: City, a?: Point, b?: Point) {
  if (
    !a ||
    !b ||
    !validCell(city, a) ||
    !validCell(city, b) ||
    (1 + Math.abs(a.x - b.x)) * (1 + Math.abs(a.z - b.z)) > 4096
  )
    return [];
  const cells: string[] = [];
  for (let x = Math.min(a.x, b.x); x <= Math.max(a.x, b.x); x++)
    for (let z = Math.min(a.z, b.z); z <= Math.max(a.z, b.z); z++)
      cells.push(key({ x, z }));
  return cells;
}
const fold = (s: string) => s.toLocaleLowerCase("tr");
export function validWards(city: City, wards: Ward[]) {
  const ids = new Set<number>(),
    names = new Set<string>(),
    used = new Set<string>();
  for (const w of wards) {
    if (
      !w ||
      !Number.isSafeInteger(w.id) ||
      w.id < 1 ||
      ids.has(w.id) ||
      !Number.isInteger(w.color) ||
      !palette[w.color] ||
      !w.name ||
      typeof w.name !== "string" ||
      w.name !== normalizeName(w.name) ||
      w.name.length > 24 ||
      names.has(fold(w.name)) ||
      !Array.isArray(w.cells) ||
      !w.cells.length
    )
      return false;
    ids.add(w.id);
    names.add(fold(w.name));
    for (const id of w.cells) {
      if (typeof id !== "string" || used.has(id)) return false;
      const p = parseCell(id);
      if (key(p) !== id || !validCell(city, p)) return false;
      used.add(id);
    }
  }
  return true;
}
export function amend(city: City, c: Boundary, owner: string) {
  const wards = city.wards ?? [],
    old = wards.find((w) => w.id === c.id),
    serial = city.wardSerial ?? 0;
  const name = normalizeName(c.name ?? "");
  const cells = rectangle(city, c.a, c.b);
  let next: Ward | undefined;
  if (c.mode === "create") {
    if (c.id !== 0 || !name) return;
    next = {
      id: serial + 1,
      name,
      cells,
      color: serial % palette.length,
      owner,
    };
  } else {
    if (!old || old.owner !== owner) return;
    if (c.mode === "rename") {
      if (!name || name === old.name) return;
      next = { ...old, name };
    } else if (c.mode === "add" || c.mode === "trim") {
      const set = new Set(old.cells);
      for (const id of cells) c.mode === "add" ? set.add(id) : set.delete(id);
      if (set.size === old.cells.length) return;
      next = { ...old, cells: [...set] };
    } else if (c.mode !== "delete") return;
  }
  const result = wards.filter((w) => w !== old);
  if (next) result.push(next);
  result.sort((a, b) => a.id - b.id);
  if (!validWards(city, result)) return;
  return {
    wards: result,
    wardSerial: old ? serial : serial + 1,
    patch: { id: old?.id ?? serial + 1, old },
  };
}
export function middle(w: Ward) {
  const ps = w.cells.map(parseCell);
  let x = 0,
    z = 0;
  for (const p of ps) {
    x += p.x;
    z += p.z;
  }
  const distance = (p: Point) =>
    (p.x - x / ps.length) ** 2 + (p.z - z / ps.length) ** 2;
  return ps.reduce((a, b) => (distance(a) <= distance(b) ? a : b));
}
export function compareWards(city: City, b: ReturnType<typeof budget>) {
  const rows = (city.wards ?? []).map((w) => ({
    w,
    pop: 0,
    happy: 0,
    workers: 0,
    employed: 0,
    income: 0,
    education: 0,
    health: 0,
  }));
  const index = new Map<string, (typeof rows)[number]>();
  for (const row of rows) for (const id of row.w.cells) index.set(id, row);
  for (const [id, p] of Object.entries(city.board)) {
    const r = index.get(id);
    if (!r || !b.active.has(id)) continue;
    const h = b.houses.get(p);
    if (h) {
      r.pop += h.residents;
      r.happy += h.happy * h.residents;
      r.workers += adults(h.residents);
      r.employed += b.labor.jobs.get(p)?.length ?? 0;
      for (const type of ["education", "health"] as const)
        if (groups[type].some((k) => h.covered.has(k))) r[type] += h.residents;
    }
    r.income +=
      h?.tax ??
      b.commerce?.records.get(p)?.income ??
      (service(p.kind)
        ? -config.services[p.kind].fee + (b.support.get(p)?.credit ?? 0)
        : 0);
  }
  return rows;
}
