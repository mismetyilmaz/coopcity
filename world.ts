export const limit = 20;
export const riverX = (z: number) => 3 * Math.sin(z * 0.32 + 0.5) - 4;
export type Cuts = Array<{ x: number; z: number }>;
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
  const shore = Math.abs(x - riverX(z));
  if (shore < 1.62) return Math.max(-0.48, (shore - 1.62) * 0.62);
  let y = 0;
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
    !Number.isInteger(x) ||
    !Number.isInteger(z) ||
    Math.max(Math.abs(x), Math.abs(z)) > limit
  )
    return null;
  const water = Math.abs(x - Math.round(riverX(z))) <= 1;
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
export function reduce(s: typeof start, c: Command) {
  const bound = (a: number) => Math.min(limit, Math.max(-limit, a));
  switch (c.type) {
    case "pan":
      return {
        ...s,
        x: bound(s.x + c.dx * Math.cos(s.angle) + c.dz * Math.sin(s.angle)),
        z: bound(s.z + c.dz * Math.cos(s.angle) - c.dx * Math.sin(s.angle)),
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
      return { ...s, selected: tile(c.x, c.z) };
    case "clear":
      return { ...s, selected: null };
  }
}
