import type { Box } from "./streets.ts";
export function scaffold(box: Box, w: number, d: number, stage: number) {
  const wood = "#db9556",
    iron = "#546978",
    gold = "#ffaf22";
  box(0, 0.095, 0, w * 0.83, 0.12, d * 0.81, "#cfc0ae");
  for (const x of [-1, 1])
    for (const z of [-1, 1]) {
      box(x * w * 0.396, 0.447, z * d * 0.39, 0.045, 0.8, 0.045, iron);
    }
  for (let i = 0; i < stage; i++) {
    const y = 0.23 + i * 0.256;
    for (const z of [-1, 1])
      box(0, y, z * d * 0.39, 0.84 * w, 0.042, 0.062, wood);
    for (const x of [-1, 1])
      box(x * w * 0.39, y, 0, 0.064, 0.04, d * 0.81, wood);
    if (i)
      box(
        0,
        y - 0.142,
        0,
        w * 0.667,
        0.228,
        d * 0.65,
        i === 1 ? "#ba6846" : "#e6d3a4",
      );
  }
  const x = -0.32 * w,
    z = -0.29 * d,
    h = 1.48 + 0.15 * (w - 1);
  for (const s of [-1, 1]) box(x + s * 0.06, h / 2, z, 0.03, h, 0.08, gold);
  for (let i = 0; i < 8; i++)
    box(x, (h * (i + 0.5)) / 8, z, 0.217, 0.024, 0.035, gold, i % 2 ? 1 : -1);
  box(0, h, z, w * 1.26, 0.073, 0.09, gold);
  box(-w * 0.55, h - 0.067, z, 0.155, 0.139, 0.144, iron);
  box(x + 0.12, h - 0.089, z, 0.16, 0.14, 0.151, "#edb446");
  box(x + 0.12, h - 0.073, z + 0.08, 0.115, 0.078, 0.016, "#29576c");
  const hook = w * (0.13 * stage - 0.06);
  box(hook, h - 0.19, z, 0.013, 0.38, 0.013, iron);
  box(hook, h - 0.395, z, 0.164, 0.076, 0.128, wood);
}
