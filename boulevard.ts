import { take, offerBand, expandBand } from "./radial.ts";
import type { City, Point } from "./city.ts";
import { key } from "./network.ts";
import { tile } from "./world.ts";
import { amend, validWards } from "./wards.ts";
export const lots = [-39, -26, -13, 2, 15, 28].flatMap((z) =>
  [0, 11].map((x) => ({ a: { x, z }, b: { x: x + 9, z: z + 11 } })),
);
export function boulevard(c: City): City {
  const board = { ...c.board };
  const road = (x: number, z: number) =>
    (board[key({ x, z })] = {
      x,
      z,
      kind: "road",
      road: "boulevard",
      level: 1,
      turn: 0,
      progress: 0,
    });
  for (let z = -116; z <= 116; z++) road(10, z);
  for (let x = 11; x < 14; x++) for (const z of [-1, 0]) road(x, z);
  return {
    ...c,
    board,
    boulevard: true,
    sides: { west: 1, east: 20, north: 42, south: 42 },
  };
}
export function claim(c: City, owner: string, slot: number, name: string) {
  if (c.radial) return take(c, owner, slot, name);
  const lot = lots[slot];
  if (
    !c.boulevard ||
    !Number.isInteger(slot) ||
    !lot ||
    typeof name !== "string" ||
    c.wards?.some((w) => w.owner === owner)
  )
    return;
  const result = amend(
    c,
    { type: "ward", mode: "create", id: 0, name, ...lot },
    owner,
  );
  if (result)
    return { ...c, wards: result.wards, wardSerial: result.wardSerial };
}
export function allowed(c: City, owner: string, cells: Point[], road = false) {
  const w = c.wards?.find((w) => w.owner === owner);
  if (!w) return false;
  const own = new Set(w.cells);
  for (const d of c.pacts ?? [])
    if (d.active && d.kind === "lease" && d.at) {
      if (d.to === owner) own.add(key(d.at));
      else own.delete(key(d.at));
    }
  return cells.every(
    (p) =>
      own.has(key(p)) ||
      (road && c.radial
        ? !!c.board[key(p)]?.spoke &&
          [-1, 0, 1].some((dx) =>
            [-1, 0, 1].some((dz) => own.has(key({ x: p.x + dx, z: p.z + dz }))),
          )
        : road && p.x === 10 && (own.has("9," + p.z) || own.has("11," + p.z))),
  );
}

export function rearOffer(c: City, owner: string) {
  if (!c.boulevard) return;
  const ward = c.wards?.find((w) => w.owner === owner);
  if (!ward) return;
  if (c.radial) return offerBand(c, ward);
  const lot = lots.find((l) => ward.cells.includes(key(l.a)));
  if (!lot) return;
  const side = lot.a.x === 0 ? "west" : "east";
  const tier = (ward.cells.length - 120) / 48;
  if (!Number.isSafeInteger(tier) || tier < 0) return;
  const gap =
    !c.steady ||
    (ward.cells.some((id) => Number(id.split(",")[0]) >= 27) &&
      !ward.cells.some((id) => id.startsWith("21,")));
  const edge =
    side === "west" ? -4 * tier : 20 + 4 * tier + (tier && gap ? 6 : 0);
  const left =
    side === "west" ? edge - 4 : edge + 1 + (tier === 0 && gap ? 6 : 0);
  const cells: Point[] = [];
  const cuts = Object.assign(c.cuts.slice(), { seed: c.seed });
  for (let x = left; x < left + 4; x++)
    for (let z = lot.a.z; z <= lot.b.z; z++) cells.push({ x, z });
  const water = cells.filter((p) => tile(p.x, p.z, cuts)?.water).length;
  const base = tier === 0 ? 250 : 200 * (tier + 1);
  const discount = Math.round(((base * water) / 48) * 0.75);
  return {
    side,
    tier,
    edge,
    cells,
    water,
    discount,
    price: base - discount,
    z: lot.a.z + 5,
    pass: gap && side === "east" && tier === 0,
  } as const;
}
export function extendRear(
  c: City,
  owner: string,
  tier: number,
  price: number,
) {
  const d = rearOffer(c, owner);
  if (!d || !c.sides || tier !== d.tier || price !== d.price) return;
  if (c.radial) return expandBand(c, owner, d.cells);
  const sides = { ...c.sides };
  for (const p of d.cells)
    sides[d.side] = Math.max(sides[d.side], Math.abs(p.x));
  const wards = c.wards!.map((w) =>
    w.owner === owner ? { ...w, cells: w.cells.concat(d.cells.map(key)) } : w,
  );
  const city = { ...c, sides, wards };
  if (!validWards(city, wards)) return;
  if (d.pass) {
    const z = d.z;
    city.board = { ...c.board };
    // An existing street may have been drawn before the tunnel was available.
    const end = key({ x: 20, z }),
      mouth = key({ x: 21, z }),
      street = c.board[end];
    if (
      street?.kind === "road" &&
      street.ports &&
      !street.ports.includes(mouth)
    ) {
      city.board[end] = { ...street, ports: [...street.ports, mouth] };
    }
    for (const x of [21, 27]) {
      const id = key({ x, z });
      if (city.board[id]) return;
      city.board[id] = {
        kind: "road",
        turn: 0,
        progress: 0,
        level: 1,
        road: "street",
        x,
        z,
        tunnel: true,
        span: { x: 48 - x, z },
      };
    }
  }
  return city;
}
