import {
  hash,
  channel,
  waterDistance,
  type Cuts,
} from "./world.ts";
import { building, plant } from "./config.ts";
import type { Board, Point } from "./city.ts";
import type { Quality } from "./graphics.ts";
export const looks = [
  "auto",
  "spring",
  "summer",
  "autumn",
  "winter",
  "night",
] as const;
export type Look = (typeof looks)[number];
export const particleLimit = { low: 60, medium: 240, high: 480, ultra: 480 };
export function climate(
  day: number,
  seed: number,
  phase: number,
  look: Look = "auto",
) {
  const season =
    look === "auto"
      ? Math.floor((day - 1) / 6) % 4
      : look === "night"
        ? 1
        : looks.indexOf(look) - 1;
  const wet =
    look === "auto"
      ? day % 6 === 2 ||
        day % 6 === 5 ||
        (day % 6 !== 1 && hash(day, 1, seed) < [0.32, 0.05, 0.35, 0.55][season])
      : look === "spring" || look === "winter";
  const weather = wet
    ? season === 3
      ? "snow"
      : "rain"
    : season === 2
      ? "leaves"
      : "clear";
  const night =
    look === "auto"
      ? Math.min(
          1,
          Math.max(
            0,
            (phase - 0.46) / 0.08,
            day === 1 ? 0 : (0.04 - phase) / 0.08,
          ),
          Math.max(0, (1.04 - phase) / 0.08),
        )
      : look === "night"
        ? 1
        : 0;
  return {
    season,
    weather,
    night,
    dusk: look === "autumn" ? 1 : Math.sin(night * Math.PI),
  };
}
export type Climate = ReturnType<typeof climate>;
export function ambience(board: Board, cuts: Cuts, p: Point) {
  const water = Math.max(0, 1 - waterDistance(p.x, p.z, cuts) / 7);
  let density = 0;
  for (let i = -4; i <= 4; i++)
    for (let j = -4; j <= 4; j++) {
      const q = board[Math.round(p.x) + i + "," + (Math.round(p.z) + j)];
      if (q && (q.kind === "road" || building(q.kind)))
        density += 1 / (1 + Math.abs(i) + Math.abs(j));
    }
  const town = Math.min(1, density / 6);
  return { town, water, nature: (1 - town) * (1 - water * 0.65) };
}
export function boatAt(x: number, z: number, seed?: number, cuts:Cuts=Object.assign([],{seed})) {
  const band = Math.round((x + 6) / 54);
  const center = (a: number) => channel(band, a, cuts);
  const a = center(z);
  return {
    x: a,
    z,
    yaw: Math.atan2(-0.2, center(z + 0.1) - center(z - 0.1)),
    wet: [-0.55,0,0.55].every(d=>waterDistance(a,z+d,cuts)<1.12),
  };
}
export function constructionStage(ms: number, quality: Quality) {
  return ms < 1200 ? 1 : ms < 2600 ? 2 : ms < 4100 && quality !== "low" ? 3 : 0;
}
export const canBuild = (k: string) =>
  building(k) &&
  ![
    "park",
    "garden",
    "sports",
    "parking",
    "pool",
    "commons",
    "plaza",
    "stadium",
  ].includes(k) &&
  !plant(k);
