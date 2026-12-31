import type { Board, Piece } from "./city.ts";
import { plant, config, home, shop, service, workforce } from "./config.ts";
import { key } from "./network.ts";
import { squares } from "./plots.ts";

export function identity(p: Piece, seed = 0) {
  return (
    p.family ??
    (Math.imul(p.x, 73856093) ^ Math.imul(p.z, 19349663) ^ seed) >>> 0
  );
}
export const population = (p: Piece) =>
  home(p.kind)
    ? Math.round(config.homes[p.kind].people * config.levels[p.level - 1])
    : 0;
export const capacity = (p: Piece) =>
  plant(p.kind)
    ? 4
    : (shop(p.kind) || service(p.kind)) && p.kind !== "fund"
      ? squares(p).length * workforce.jobsPerTile
      : 0;
export const adults = (n: number) => 2 * Math.floor(n / 4) + Math.min(n % 4, 2);
function allocate(all: Piece[], spread: boolean) {
  const employers = new Map<Piece, number>(),
    jobs = new Map<Piece, Piece[]>();
  let slots = 0,
    workers = 0,
    employed = 0;
  const homes: Piece[] = [],
    places: Piece[] = [];
  for (const p of all) {
    if (home(p.kind)) homes.push(p);
    if (capacity(p)) {
      places.push(p);
      slots += capacity(p);
      employers.set(p, 0);
    }
  }
  // Stable order across undo, exports and event replay. Give each home a first job before filling second jobs.
  const order = (a: Piece, b: Piece) => a.x - b.x || a.z - b.z;
  homes.sort(order);
  places.sort(order);
  const sick = new Set(
    all.filter((p) => p.incident?.kind === "health").map((p) => p.owner),
  );
  const available = (p: Piece) =>
    Math.floor(adults(population(p)) * (sick.has(p.owner) ? 0.75 : 1));
  let max = 0,
    index = 0;
  for (const p of homes) {
    const n = available(p);
    workers += n;
    max = Math.max(max, n);
    jobs.set(p, []);
  }
  for (let round = 0; round < max && employed < slots; round++)
    for (const p of homes) {
      const target = places[index];
      if (!target) break;
      if (round >= available(p)) continue;
      jobs.get(p)!.push(target);
      const used = employers.get(target)! + 1;
      employers.set(target, used);
      employed++;
      if (spread) {
        if (used === capacity(target)) places.splice(index, 1);
        else index++;
        if (index >= places.length) index = 0;
      } else if (used === capacity(target)) index++;
    }
  return { slots, workers, employed, jobs, employers };
}
const shared = new WeakMap<Board, ReturnType<typeof allocate>>();
const original = new WeakMap<Board, ReturnType<typeof allocate>>();
export function employment(board: Board, all: Piece[], spread = false) {
  const cache = spread ? shared : original;
  let result = cache.get(board);
  if (!result) {
    result = allocate(all, spread);
    cache.set(board, result);
  }
  return result;
}
export function residents(
  p: Piece,
  seed: number,
  jobs: Piece[],
  covered: Set<string>,
) {
  const id = identity(p, seed);
  let adult = 0;
  return Array.from({ length: population(p) }, (_, i) => {
    const child = i % 4 >= 2,
      school = (["school", "middle", "high", "university"] as const)[
        (id + i) % 4
      ];
    const job = child ? undefined : jobs[adult++];
    const diploma =
      job &&
      [
        "school",
        "middle",
        "high",
        "university",
        "hospital",
        "clinic",
        "dental",
        "vet",
        "pharmacy",
      ].includes(job.kind)
        ? "university"
        : school;
    return {
      family: Math.floor(i / 4),
      surname: (id + Math.floor(i / 4) * 7) % 16,
      name: (Math.floor(id / 17) + i * 5) % 24,
      child,
      school: diploma,
      attends: child && covered.has(school),
      job,
      workplace: job && key(job),
    };
  });
}
