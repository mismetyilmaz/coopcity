export const limit = 20;
export const riverX = (z: number) => 3 * Math.sin(z * 0.32 + 0.5) - 4;
export type Stamp = {
  hub?: boolean;
  openRivers?: boolean;
  capacity?: number;
  x: number;
  z: number;
  sculpt?: import("./config.ts").Sculpt;
  target?: number;
};
export type Cuts = Array<Stamp> & { seed?: number };
export function hash(x: number, z: number, s: number) {
  let a = Math.imul(x, 374761393) ^ Math.imul(z, 668265263) ^ s;
  a = Math.imul(a ^ (a >>> 13), 1274126177);
  return ((a ^ (a >>> 16)) >>> 0) / 4294967296;
}
export function riverDistance(x: number, z: number, seed?: number) {
  if (!seed && Math.abs(x) < 24) return Math.abs(x - riverX(z));
  return Math.abs(x - riverCenter(Math.round((x + 6) / 54), z, seed));
}
export function riverCenter(band: number, z: number, seed?: number) {
  if (!seed && band === 0) return riverX(z);
  const s = seed ?? 0,
    phase = hash(band, 0, s) * 6.28;
  const center =
    band * 54 -
    6 +
    4 * Math.sin(0.135 * z + phase) +
    2 * Math.sin(0.21 * z + hash(band, 1, s) * 6.28) +
    4 * hash(band, 2, s) -
    2;
  return center;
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
      if (d < 1) y += (0.1 + h * 0.36) * (1 - d) ** 2;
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
// Bend the central river west of the civic island without cutting its channel.
export function channel(band:number,z:number,cuts:Cuts){
  const x=riverCenter(band,z,cuts.seed);
  if(band!==0 || !cuts[0]?.openRivers)return x;
  const t=Math.max(0,Math.min(1,(Math.abs(z)-9)/10));
  return x-Math.max(0,x+1)*(1-t*t*(3-2*t));
}
export function waterDistance(x: number, z: number, cuts: Cuts) {
  let d = cuts[0]?.openRivers
    ? Math.abs(x-channel(Math.round((x+6)/54),z,cuts))
    : riverDistance(x, z, cuts.seed);
  if (cuts[0]?.hub && !cuts[0].openRivers) {
    const u = Math.abs(x - 10),
      v = Math.abs(z);
    const count=cuts[0].capacity??8,step=2*Math.PI/count,angle=Math.atan2(z,x-10);
    const distance=count===8?Math.min(u,v,Math.abs(u-v)*.707):Math.min(
      Math.hypot(u,v)*Math.abs(Math.sin(angle-Math.round(angle/step)*step)),
      Math.hypot(x-12,v-52));
    d = Math.max(
      d,
      23 - Math.hypot(u, v),
      3.6 - distance,
    );
  }
  for (const p of cuts)
    if (p.sculpt === "lake") d = Math.min(d, Math.hypot(p.x - x, p.z - z));
  return d;
}
export function elevation(x: number, z: number, cuts: Cuts = [], shore = waterDistance(x, z, cuts)) {
  if (shore < 1.62) return Math.max(-0.48, (shore - 1.62) * 0.62);
  let y = cuts.seed ? hillsAt(x, z, cuts.seed) : 0;
  if (cuts[0]?.hub)
    y *= Math.max(0, Math.min(1, (Math.hypot(x - 10, z) - 7) / 4));
  if (!cuts.seed && Math.max(Math.abs(x), Math.abs(z)) > 21)
    y =
      hillsAt(x, z, 123456) *
      Math.min(1, (Math.max(Math.abs(x), Math.abs(z)) - 21) / 4);
  if (!cuts.seed)
    for (const [a, b] of hills) {
      const d = ((x - a) ** 2 + (z - b) ** 2) / 32;
      if (d < 1) y += 1.5 * (1 - d) ** 2;
    }

  for (const p of cuts) {
    if (p.sculpt) {
      const r = Math.hypot(x - p.x, z - p.z);
      if (r >= 2.4 || p.sculpt === "lake") continue;
      const u = Math.min(1, (2.4 - r) / (p.sculpt === "level" ? 1.3 : 2.4)),
        weight = u * u * (3 - 2 * u);
      if (p.sculpt === "raise" || p.sculpt === "lower")
        y = Math.max(
          0,
          Math.min(3, y + (p.sculpt === "raise" ? 0.42 : -0.42) * weight),
        );
      else
        y +=
          ((p.target ?? 0) - y) * weight * (p.sculpt === "smooth" ? 0.75 : 1);
      continue;
    }
    const t = Math.max(
      0,
      Math.min(1, (Math.hypot(x - p.x, z - p.z) - 1.5) / 3),
    );
    y *= t * t * (3 - 2 * t);
  }
  const natural = cuts[0]?.hub ? shore : riverDistance(x, z, cuts.seed);
  return (
    y *
    Math.min(
      1,
      (natural - 1.62) / 1.6,
      shore < natural ? (shore - 1.62) / 0.82 : 1,
    )
  );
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
  const water = waterDistance(x, z, cuts) < 1.5;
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
      return { ...s, scale: Math.min(3, Math.max(0.42, s.scale * c.value)) };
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

// Terrain edits affect at most 4.5 tiles. Include a margin for off-grid foliage.
// Keep the hub first because it defines the river layout for the entire map.
export function terrainIndex(cuts: Cuts, size: number) {
  const buckets = new Map<string, Cuts>();
  const hub = cuts[0]?.hub ? [cuts[0]] : [];
  const empty = Object.assign(hub, {seed:cuts.seed});
  const origin = (v:number)=>Math.floor((v+.5)/size)*size;
  for(const p of cuts){
    if(p===hub[0])continue;
    for(let i=origin(p.x-6);i<=origin(p.x+6);i+=size)
      for(let j=origin(p.z-6);j<=origin(p.z+6);j+=size){
        const id=i+","+j;
        if(!buckets.has(id))buckets.set(id,Object.assign(hub.slice(),{seed:cuts.seed}));
        buckets.get(id)!.push(p);
      }
  }
  return (id:string)=>buckets.get(id)??empty;
}
