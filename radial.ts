import type { Board, City, Point } from "./city.ts";
import { squares } from "./plots.ts";
import { key } from "./network.ts";
import { normalizeName } from "./names.ts";
import { palette, validWards, type Ward } from "./wards.ts";
import { tile } from "./world.ts";

export const core = { x: 10, z: 0 };
export const firstRadius = 19;
export const radiusAt = (tier: number) => firstRadius + tier * 5;
const ray = (slot: number, r: number, count = 8) => {
  const angle = (slot * 2 * Math.PI) / count;
  return {
    x: 10 + Math.round(r * Math.cos(angle)),
    z: Math.round(r * Math.sin(angle)),
  };
};
export const offices = Array.from({ length: 8 }, (_, i) => {
  const a = ray(i + 0.5, 4);
  const vertical = Math.abs(a.x - core.x) === 4;
  const x = vertical ? a.x : a.x - Math.sign(a.x - core.x);
  const z = vertical ? a.z - Math.sign(a.z) : a.z;
  return {
    ...a,
    plot: {
      x: Math.min(x, a.x),
      z: Math.min(z, a.z),
      w: vertical ? 1 : 2,
      d: vertical ? 2 : 1,
    },
  };
});
export function officeLots(count = 8) {
  if (count === 8) return offices;
  return Array.from({ length: count }, (_, i) => {
    const a = ((i + 0.5) * 2 * Math.PI) / count,
      dx = Math.cos(a),
      dz = Math.sin(a);
    const vertical = Math.abs(dx) > Math.abs(dz);
    const x = 10 + Math.round(4.17 * dx - (vertical ? 0 : 0.5)),
      z = Math.round(4.17 * dz - (vertical ? 0.5 : 0));
    return { x, z, plot: { x, z, w: vertical ? 1 : 2, d: vertical ? 2 : 1 } };
  });
}
export const sector = (p: Point, count = 8) =>
  Math.floor(
    ((Math.atan2(p.z, p.x - 10) * count) / (2 * Math.PI) + count) % count,
  );
export function band(slot: number, inner: number, outer: number, c: City) {
  const cells: Point[] = [];
  for (let i = -outer; i <= outer; i++)
    for (let j = -outer; j <= outer; j++) {
      const r = Math.hypot(i, j),
        p = { x: 10 + i, z: j };
      if (
        r > inner &&
        r <= outer &&
        sector(p, c.capacity) === slot &&
        !c.board[key(p)]?.spoke &&
        !(Math.abs(i - 2) <= 1 && Math.abs(Math.abs(j) - 52) <= 1)
      )
        cells.push(p);
    }
  return cells;
}
// Explicit ports join adjacent diagonal tiles without joining neighbouring streets.
function roads(board: Board, extent: number, count = 8) {
  function connect(a: Point, b: Point) {
    for (const [p, q] of [
      [a, b],
      [b, a],
    ]) {
      const old = board[key(p)];
      if (old?.ports?.includes(key(q))) continue;
      board[key(p)] = {
        ...(old ?? {
          ...p,
          kind: "road",
          road: "street",
          turn: 0,
          progress: 0,
          level: 1,
          round: true,
          spoke: true,
        }),
        ports: [...(old?.ports ?? []), key(q)],
      };
    }
  }
  for (let i = 0; i < 16; i++) {
    const p = ray(i / 2, 3);
    connect(p, ray((i + 1) / 2, 3));
    const angle = (i * Math.PI) / 8;
    board[key(p)] = {
      ...board[key(p)],
      hubRing: true,
      trace: { x: 10 + 3 * Math.cos(angle), z: 3 * Math.sin(angle) },
    };
  }
  for (let i = 0; i < count; i++) {
    const a = (2 * Math.PI * i) / count,
      m = Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a))),
      dx = Math.cos(a) / m,
      dz = Math.sin(a) / m;
    let prev = ray(Math.round((i * 16) / count) / 2, 3);
    for (
      let j = Math.max(Math.abs(prev.x - 10), Math.abs(prev.z)) + 1;
      j <= extent;
      j++
    ) {
      const x = 10 + j * dx,
        z = j * dz,
        q = { x: Math.round(x), z: Math.round(z) };
      connect(prev, q);
      if (count !== 8 && Math.abs(dx * dz) > 1e-6)
        board[key(q)] = { ...board[key(q)], trace: { x, z } };
      prev = q;
    }
  }
}
export function radial(c: City, count = 8, openRivers = true): City {
  if (!Number.isInteger(count) || count < 2 || count > 8)
    throw Error("invalid");
  const board: Board = {};
  roads(board, 80, count);
  return {
    ...c,
    board,
    boulevard: true,
    radial: true,
    capacity: count,
    cuts: [{ ...core, hub: true, capacity: count, openRivers }],
    sides: { west: 12, east: 32, north: 22, south: 22 },
  };
}
export function take(
  c: City,
  owner: string,
  slot: number,
  title: string,
): City | undefined {
  if (
    !Number.isInteger(slot) ||
    slot < 0 ||
    slot >= (c.capacity ?? 8) ||
    typeof title !== "string" ||
    c.wards?.some((w) => w.slot === slot || w.owner === owner)
  )
    return;
  const p = officeLots(c.capacity)[slot],
    id = (c.wardSerial ?? 0) + 1;
  const ward: Ward = {
    id,
    owner,
    slot,
    tier: 0,
    name: normalizeName(title) ?? "",
    color: slot % palette.length,
    cells: [
      ...new Set([...squares(p), ...band(slot, 4.5, firstRadius, c)].map(key)),
    ],
  };
  const wards = [...(c.wards ?? []), ward];
  if (squares(p).some((q) => c.board[key(q)]) || !validWards(c, wards)) return;
  return {
    ...c,
    wards,
    wardSerial: id,
    board: {
      ...c.board,
      [key(p)]: {
        ...p,
        kind: "decor",
        decor: "fountain",
        town: "office",
        turn: Math.round(7 - ((slot + 0.5) * 4) / (c.capacity ?? 8)) % 4,
        level: 1,
        progress: 0,
      },
    },
  };
}
export function offerBand(c: City, w: Ward) {
  const tier = w.tier!,
    slot = w.slot!,
    r = radiusAt(tier);
  const cells = band(slot, r, r + 5, c),
    cuts = Object.assign(c.cuts.slice(), { seed: c.seed });
  const water = cells.filter((p) => tile(p.x, p.z, cuts)?.water).length,
    base = 250 * (tier + 1),
    discount = Math.round((base * water * 0.75) / cells.length);
  const p = ray(slot + 0.5, r + 2, c.capacity);
  return {
    side: p.x < 10 ? "west" : "east",
    tier,
    edge: p.x,
    z: p.z,
    cells,
    water,
    discount,
    price: base - discount,
    pass: false,
  } as const;
}
export function expandBand(c: City, owner: string, cells: Point[]) {
  const sides = { ...c.sides! };
  for (const p of cells) {
    sides.east = Math.max(sides.east, p.x + 2);
    sides.west = Math.max(sides.west, 2 - p.x);
    sides.south = Math.max(sides.south, p.z + 2);
    sides.north = Math.max(sides.north, 2 - p.z);
  }
  const board = { ...c.board },
    wards = c.wards!.map((w) =>
      w.owner === owner
        ? { ...w, tier: w.tier! + 1, cells: w.cells.concat(cells.map(key)) }
        : w,
    );
  roads(board, Math.max(...Object.values(sides)) + 60, c.capacity);
  const next = { ...c, sides, board, wards };
  return validWards(next, wards) ? next : undefined;
}
