export const limit = 20;
export function tile(x: number, z: number) {
  if (
    !Number.isInteger(x) ||
    !Number.isInteger(z) ||
    Math.max(Math.abs(x), Math.abs(z)) > limit
  )
    return null;
  const river = Math.round(3 * Math.sin(z * 0.32 + 0.5) - 4);
  const water = Math.abs(x - river) <= 1;
  const h = Math.max(
    0,
    ...[
      [-10, -5],
      [5, -8],
      [9, 4],
      [-4, 10],
      [-14, 12],
      [15, -12],
    ].map(([a, b]) => 1.6 - 0.34 * Math.hypot(x - a, z - b)),
  );
  return {
    x,
    z,
    water,
    y: water ? -0.17 : Math.abs(x - river) <= 2 ? 0 : Math.floor(h * 4) / 4,
  };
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
