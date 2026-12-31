import { platform } from "./transit.ts";
import type { Board, Piece } from "./city.ts";
import type { budget } from "./economy.ts";
import { adjacent, key } from "./network.ts";
import { squares } from "./plots.ts";
import { links, exits } from "./streets.ts";
import { residents } from "./families.ts";
import { limit } from "./world.ts";

export type Outing = {
  vehicle?: "refuse" | "ambulance" | "police" | "fire";
  house?: Piece;
  station?: Piece;
  rider?: string;
  path: Piece[];
  kind: "truck" | "student" | "stop" | "worker" | "social";
  side: number;
};
export function routine(
  board: Board,
  report: ReturnType<typeof budget>,
  day: number,
  seed: number,
) {
  const plans: Outing[] = [];
  const streets = (p: Piece) =>
    squares(p).flatMap((c) =>
      adjacent(c)
        .map((q) => board[key(q)])
        .filter((r) => r?.kind === "road"),
    );
  const all = Object.values(board).filter(
    (p) =>
      report.active.has(key(p)) ||
      p.decor === "bench" ||
      p.decor === "square" ||
      p.decor === "stop",
  );
  const stops = all.filter((p) => p.decor === "stop");
  const leisure = all.filter(
    (p) =>
      p.kind === "park" ||
      p.kind === "cafe" ||
      p.decor === "bench" ||
      p.decor === "square",
  );
  function route(
    start: Piece[],
    ends: Piece[],
    kind: Outing["kind"],
    side = 1,
    house?: Piece,
    rider?: string,
    vehicle?: Outing["vehicle"],
  ) {
    if (!ends.length || !start.length) return;
    const targets = new Set(
      ends.flatMap((p) =>
        p.bus
          ? [platform(board, p, p.turn)].filter((q): q is Piece => !!q)
          : streets(p),
      ),
    );
    const prev = new Map<Piece, Piece | null>(),
      q = [...start];
    for (const a of q) prev.set(a, null);
    for (let i = 0; i < q.length && i < 768; i++) {
      const a = q[i];
      if (targets.has(a)) {
        const path: Piece[] = [];
        for (let b: Piece | null = a; b; b = prev.get(b) ?? null)
          path.unshift(b);
        if (path.length === 1) {
          if (kind === "truck") return;
          const next = links(board, a)[0];
          if (!next) return;
          path.push(next, a);
        }
        plans.push({
          path,
          kind,
          side,
          house,
          rider,
          vehicle,
          station:
            kind === "stop"
              ? ends.find((p) => p.bus && platform(board, p, p.turn) === a)
              : undefined,
        });
        return;
      }
      for (const b of (kind === "truck" ? exits : links)(board, a))
        if (!prev.has(b)) {
          prev.set(b, a);
          q.push(b);
        }
    }
  }
  let seen = 0;
  // Rotate the visual sample daily without changing the full census.
  const count = report.houses.size;
  const first = count ? ((day - 1) * 12) % count : 0;
  const gate = board[limit + ",-1"];
  for (const [p, info] of report.houses) {
    if (p.arrived === day && gate && plans.length < 48)
      route([gate], [p], "truck", 1, p);
    if ((seen++ + count - first) % count >= 12) continue;
    const start = streets(p),
      jobs = report.labor.jobs.get(p) ?? [];
    if (jobs.length) route(start, [jobs[0]], "worker");
    const child = residents(p, seed, jobs, info.covered).find((r) => r.attends);
    if (child)
      route(
        start,
        all.filter((q) => q.kind === child.school),
        "student",
        -1,
      );
    route(start, stops, "stop", -1, undefined, key(p));
    route(start, leisure, "social", seen % 2 ? 1 : -1);
  }
  if (report.utilities) {
    // Visual sample of connected facilities and actual backlog, not an extra collection event.
    const homes = [...report.houses.keys()];
    const stock = all.filter((p) => report.utilities!.stock[key(p)] > 0);
    if (gate && stock.length)
      route([gate], stock, "truck", 1, undefined, undefined, "refuse");
    for (const k of ["ambulance", "fire", "police"] as const) {
      const base = all.find((p) => p.kind === k);
      if (!base) continue;
      const calls =
        k === "fire"
          ? Object.values(board).filter((p) => p.incident?.kind === "blaze")
          : k === "police"
            ? all.filter((p) => p.incident?.kind === "party")
            : homes.filter((p) => report.houses.get(p)?.covered.has(k));
      if (calls.length)
        route(
          streets(base),
          [calls[day % calls.length]],
          "truck",
          1,
          undefined,
          undefined,
          k,
        );
    }
  }
  return plans;
}
