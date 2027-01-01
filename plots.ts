import type { Board, Point } from "./city.ts";
import type { Lot } from "./config.ts";
// Width runs along the street. Depth extends away from it.
export const sizes: Record<Lot, [number, number]> = {
  house: [1, 1],
  cabin: [1, 1],
  bungalow: [1, 1],
  stone: [1, 1],
  family: [1, 1],
  terrace: [2, 1],
  duplex: [2, 1],
  villa: [2, 2],
  mansion: [3, 2],
  loft: [1, 2],
  studio: [1, 1],
  residence: [2, 2],
  tower: [2, 2],
  flats: [2, 1],
  chalet: [1, 2],
  nursery: [1, 2],
  school: [2, 2],
  middle: [3, 2],
  high: [3, 3],
  university: [4, 4],
  library: [2, 1],
  clinic: [1, 1],
  hospital: [4, 3],
  dental: [1, 1],
  ambulance: [2, 1],
  police: [2, 2],
  guard: [1, 1],
  fire: [2, 2],
  rescue: [2, 1],
  parking: [2, 2],
  park: [1, 1],
  garden: [2, 2],
  sports: [3, 2],
  pool: [2, 3],
  museum: [3, 2],
  theatre: [2, 2],
  fund: [1, 1],
  wheat: [3, 2],
  mill: [2, 2],
  pasture: [3, 2],
  dairy: [2, 2],
  orchard: [3, 2],
  juice: [2, 2],
  cotton: [3, 2],
  textile: [3, 2],
  timber: [3, 2],
  sawmill: [3, 2],
  plaza: [3, 3],
  commons: [4, 3],
  stadium: [4, 4],
  station: [5, 3],
  airport: [6, 4],
  market: [1, 1],
  pharmacy: [1, 1],
  mall: [4, 4],
  fashion: [1, 2],
  book: [1, 1],
  flower: [1, 1],
  tech: [2, 1],
  furniture: [3, 2],
  toy: [1, 1],
  cafe: [1, 1],
  restaurant: [2, 1],
  bakery: [1, 1],
  ice: [1, 1],
  pizza: [1, 1],
  patisserie: [1, 1],
  burger: [1, 1],
  barber: [1, 1],
  hotel: [2, 3],
  cinema: [3, 2],
  bank: [2, 1],
  gym: [2, 1],
  vet: [1, 1],
  bike: [1, 1],
  office: [2, 2],
  bureau: [1, 1],
  skyscraper: [2, 2],
  shack: [1, 1],
};
export type Plot = { x: number; z: number; w: number; d: number };
export const sizeText = (k: Lot) => sizes[k].join("×");
export const center = (p: Point & { plot?: Plot }) =>
  p.plot
    ? { x: p.plot.x + (p.plot.w - 1) / 2, z: p.plot.z + (p.plot.d - 1) / 2 }
    : p;
export function squares(p: Point & { plot?: Plot }): Point[] {
  const r = p.plot;
  if (!r) return [p];
  return Array.from({ length: r.w * r.d }, (_, i) => ({
    x: r.x + (i % r.w),
    z: r.z + Math.floor(i / r.w),
  }));
}
export const fronts = [
  [0, 1],
  [1, 0],
  [0, -1],
  [-1, 0],
];
export function candidates(p: Point, k: Lot, turn: number) {
  const [width, depth] = sizes[k],
    [dx, dz] = fronts[turn];
  const w = dx ? depth : width,
    d = dx ? width : depth;
  return Array.from({ length: width }, (_, i) => i)
    .sort(
      (a, b) => Math.abs(a - (width - 1) / 2) - Math.abs(b - (width - 1) / 2),
    )
    .map((i) => ({
      x: p.x - (dx ? (dx > 0 ? w - 1 : 0) : i),
      z: p.z - (dz ? (dz > 0 ? d - 1 : 0) : i),
      w,
      d,
    }));
}
const cache = new WeakMap<Board, Board>();
export function occupied(board: Board) {
  let result = cache.get(board);
  if (!result) {
    result = { ...board };
    for (const p of Object.values(board))
      if (p.plot) for (const q of squares(p)) result[q.x + "," + q.z] = p;
    cache.set(board, result);
  }
  return result;
}
export function anchor(board: Board, p: Point) {
  const item = occupied(board)[p.x + "," + p.z];
  return item?.plot ? { x: item.x, z: item.z } : p;
}
