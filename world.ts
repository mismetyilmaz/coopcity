export const limit = 20;
export const riverX = (z: number) => 3 * Math.sin(z * 0.32 + 0.5) - 4;
export type Cuts = Array<{ x: number; z: number }> & { seed?: number };
export function hash(x: number, z: number, s: number) {
  let a = Math.imul(x, 374761393) ^ Math.imul(z, 668265263) ^ s;
  a = Math.imul(a ^ (a >>> 13), 1274126177);
  return ((a ^ (a >>> 16)) >>> 0) / 4294967296;
}
export function riverDistance(x: number, z: number, seed?: number) {
  if (!seed && Math.abs(x) < 24) return Math.abs(x - riverX(z));
  const s = seed ?? 0,
    band = Math.round((x + 6) / 54),
    phase = hash(band, 0, s) * 6.28;
  const center =
    band * 54 -
    6 +
    4 * Math.sin(0.135 * z + phase) +
    2 * Math.sin(0.21 * z + hash(band, 1, s) * 6.28) +
    4 * hash(band, 2, s) -
    2;
  return Math.abs(x - center);
}
export function motorway(x: number, z: number) {
  return x >= 21 && x <= 26 && Math.abs(z) <= 96;
}
function hillsAt(x: number, z: number, seed: number) {
  const ix = Math.floor(x / 10),
    iz = Math.floor(z / 10);
  let y = 0;
  for (let i = ix - 1; i <= ix + 1; i++)
    for (let j = iz - 1; j <= iz + 1; j++) {
      const h = hash(i, j, seed);
      if (h < 0.38) continue;
      const dx = x - (i + 0.2 + hash(i, j, seed ^ 131) * 0.6) * 10,
        dz = z - (j + 0.2 + hash(i, j, seed ^ 897) * 0.6) * 10;
      const d = (dx * dx + dz * dz) / (18 + 26 * h);
      if (d < 1) y += (0.4 + h * 1.5) * (1 - d) ** 2;
    }
  const flat = Math.max(Math.abs(x - 18) - 6, Math.abs(z) - 3);
  const verge = Math.max(Math.abs(x - 23.5) - 3.5, Math.abs(z) - 97);
  return y * Math.max(0, Math.min(1, flat / 4, verge / 3));
}
const hills = [
  [-10, -5],
  [5, -8],
  [9, 4],
  [-4, 10],
  [-14, 12],
  [15, -12],
  [12, 15],
  [-13, -15],
];
export function elevation(x: number, z: number, cuts: Cuts = []) {
  const shore = riverDistance(x, z, cuts.seed);
  if (shore < 1.62) return Math.max(-0.48, (shore - 1.62) * 0.62);
  let y = cuts.seed ? hillsAt(x, z, cuts.seed) : 0;
  if (!cuts.seed && Math.max(Math.abs(x), Math.abs(z)) > 21)
    y =
      hillsAt(x, z, 123456) *
      Math.min(1, (Math.max(Math.abs(x), Math.abs(z)) - 21) / 4);
  if (!cuts.seed)
    for (const [a, b] of hills) {
      const d = ((x - a) ** 2 + (z - b) ** 2) / 32;
      if (d < 1) y += 1.5 * (1 - d) ** 2;
    }
  y *= Math.min(1, (shore - 1.62) / 1.6);
  for (const p of cuts) {
    const t = Math.max(
      0,
      Math.min(1, (Math.hypot(x - p.x, z - p.z) - 1.5) / 3),
    );
    y *= t * t * (3 - 2 * t);
  }
  return y;
}
export const surface = (x: number, z: number, cuts: Cuts = []) =>
  Math.max(-0.12, elevation(x, z, cuts));
export function tile(x: number, z: number, cuts: Cuts = []) {
  if (
    !Number.isSafeInteger(x) ||
    !Number.isSafeInteger(z) ||
    (cuts.seed === undefined && Math.max(Math.abs(x), Math.abs(z)) > limit)
  )
    return null;
  const water = riverDistance(x, z, cuts.seed) < 1.5;
  return { x, z, water, y: water ? -0.12 : Math.max(0, elevation(x, z, cuts)) };
}
export const start = {
  x: 0,
  z: 0,
  angle: 0.57,
  scale: 1,
  grid: false,
  selected: null as ReturnType<typeof tile>,
};
type Command =
  | { type: "pan"; dx: number; dz: number }
  | { type: "zoom" | "rotate"; value: number }
  | { type: "select"; x: number; z: number }
  | { type: "grid" | "reset" | "clear" };
export function reduce(
  s: typeof start,
  c: Command,
  extent = { west: limit, east: limit, north: limit, south: limit },
  cuts: Cuts = [],
) {
  const bound = (a: number, l: number, r: number) =>
    Math.min(
      r + (cuts.seed === undefined ? 0 : 5),
      Math.max(-l - (cuts.seed === undefined ? 0 : 5), a),
    );
  switch (c.type) {
    case "pan":
      return {
        ...s,
        x: bound(
          s.x + c.dx * Math.cos(s.angle) + c.dz * Math.sin(s.angle),
          extent.west,
          extent.east,
        ),
        z: bound(
          s.z + c.dz * Math.cos(s.angle) - c.dx * Math.sin(s.angle),
          extent.north,
          extent.south,
        ),
      };
    case "rotate":
      return { ...s, angle: s.angle + c.value };
    case "zoom":
      return { ...s, scale: Math.min(3, Math.max(0.65, s.scale * c.value)) };
    case "grid":
      return { ...s, grid: !s.grid };
    case "reset":
      return { ...start, grid: s.grid };
    case "select":
      return { ...s, selected: tile(c.x, c.z, cuts) };
    case "clear":
      return { ...s, selected: null };
  }
}
