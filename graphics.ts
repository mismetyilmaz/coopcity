export const presets = {
  low: { ratio: 0.85, shadow: 0, lod: 1.15 },
  medium: { ratio: 1.25, shadow: 2048, lod: 0.85 },
  high: { ratio: 1.75, shadow: 3072, lod: 0.68 },
  ultra: { ratio: 2, shadow: 4096, lod: 0.66 },
};
export type Quality = keyof typeof presets;
export const regionSize = 8;
export const region = (v: number) => Math.floor((v + 0.5) / regionSize);
export function viewport(
  x: number,
  z: number,
  w: number,
  h: number,
  angle: number,
) {
  const a = Math.cos(angle),
    b = Math.sin(angle),
    u = Math.abs(a),
    v = Math.abs(b);
  const depth = h / 0.747;
  const dx = w * u + depth * v,
    dz = w * v + depth * u;
  function includes(px: number, pz: number, r = 0) {
    const d = px - x,
      e = pz - z,
      pad = r * (u + v);
    return (
      Math.abs(d * a - e * b) <= w + pad &&
      Math.abs(d * b + e * a) <= depth + pad
    );
  }
  // Additional margin covers roofs, shadows and plots anchored at a corner.
  function regions() {
    const result: string[] = [];
    const margin = 7,
      s = regionSize;
    for (let i = region(x - dx - margin); i <= region(x + dx + margin); i++)
      for (let j = region(z - dz - margin); j <= region(z + dz + margin); j++)
        if (includes((i + 0.5) * s - 0.5, (j + 0.5) * s - 0.5, s / 2 + margin))
          result.push(i + "," + j);
    return result;
  }
  return { includes, regions };
}

// Keep the fractional remainder on high-refresh screens, but never replay missed frames.
export function frameGate(handheld: boolean) {
  const period = 1000 / (handheld ? 30 : 60);
  let next = -Infinity;
  // A higher rest means fewer frames while nobody touches the map.
  return (now: number, rest = 1) => {
    const wait = period * (handheld ? Math.max(1, rest / 2) : rest);
    if (now + 0.25 < next && next - now <= wait) return false;
    next = (now - next >= wait ? now : Math.min(next, now)) + wait;
    return true;
  };
}

export const paces = ["save", "auto", "full"] as const;
export type Pace = (typeof paces)[number];
/** How many screen frames one drawn frame may last. */
export function restFor(pace: Pace, idle: number, focused: boolean) {
  if (!focused) return 3;
  if (pace === "save") return 2;
  return pace === "auto" && idle > 2500 ? 2 : 1;
}

export const scales = [1, 0.86, 0.74, 0.62];
// Milliseconds of graphics time a frame may take before detail is traded away.
export const budgets: Record<Quality, number> = { low: 99, medium: 9, high: 10.5, ultra: 12.5 };
/** Pick the next resolution step from the measured graphics time. */
export function nextScale(step: number, ms: number, budget: number) {
  if (ms > budget * 1.12 && step < scales.length - 1) return step + 1;
  if (step > 0) {
    // Only go back up when the larger picture would still fit.
    const growth = (scales[step - 1] / scales[step]) ** 2;
    if (ms * growth < budget * 0.9) return step - 1;
  }
  return step;
}
