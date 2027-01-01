import type { City, Point } from "./city.ts";
import type { Room } from "./room.ts";
import { ring, rotary } from "./alignment.ts";
import { key, connected } from "./network.ts";
import { decorCost, shop, plant, service } from "./config.ts";
import { population } from "./families.ts";

export const hall = { x: 10, z: 0 };
export const sites = { north: { x: 12, z: -52 }, south: { x: 12, z: 52 } };
export const landfillLimit = 1200;
export const costs = { landfill: 500, truck: 180, gardens: 250, recycle: 200 };
export type Site = keyof typeof sites;
export type Policy = "gardens" | "recycle";
export type Government = {
  balance: number;
  mayor?: string;
  onRequest?: boolean;
  wasteFraction?: number;
  term: number;
  until: number;
  votes: Record<string, string>;
  election: boolean;
  site?: Site;
  trucks: number;
  waste: number;
  stored?: number;
  pending?: Record<string, number>;
  serial: number;
  motion?: {
    id: number;
    kind: Policy;
    by: string;
    until: number;
    voters: string[];
    ballots: Record<string, boolean>;
  };
  programs: Partial<Record<Policy, number>>;
  log: { day: number; event: string; uid?: string; amount: number }[];
};
export type GovAction = { type: "gov" } & (
  | { op: "requestElection"; term: number }
  | { op: "vote"; term: number; candidate: string }
  | { op: "landfill"; site: Site }
  | { op: "truck"; count: number }
  | { op: "give"; amount: number }
  | { op: "motion"; kind: Policy }
  | { op: "ballot"; id: number; yes: boolean }
);
export function initialize(c: City): City {
  if (!c.boulevard || c.gov) return c;
  const board = { ...c.board };
  for (const p of [hall, ...ring(hall)]) delete board[key(p)];
  if (!c.radial) rotary(board, hall);
  board["10,0"] = {
    ...(board["10,0"] ?? {
      ...hall,
      kind: "decor",
      decor: "fountain",
      turn: 0,
      level: 1,
      progress: 0,
    }),
    town: "hall",
    paid: decorCost.fountain,
  };
  return {
    ...c,
    board,
    cuts: [...c.cuts, hall],
    gov: {
      balance: 900,
      term: 1,
      until: c.day + 3,
      election: true,
      votes: {},
      waste: 0,
      trucks: 0,
      serial: 0,
      programs: {},
      log: [],
    },
  };
}
function log(
  g: Government,
  day: number,
  event: string,
  amount = 0,
  uid?: string,
) {
  g.balance += amount;
  g.log = [{ day, event, uid, amount }, ...g.log].slice(0, 20);
}
function check(v: unknown): asserts v {
  if (!v) throw Error("municipality");
}
// Install the new rules at the first v33 event, never while replaying prior days.
export function founderGovernment(c: City, host: string): City {
  const g = c.gov;
  if (!g || g.onRequest) return c;
  const election = g.election && Object.keys(g.votes).length > 0;
  return {
    ...c,
    gov: {
      ...g,
      onRequest: true,
      mayor: g.mayor ?? host,
      election,
      until: election ? g.until : 0,
      votes: election ? g.votes : {},
    },
  };
}
function owners(c: City) {
  return (c.wards ?? []).map((w) => w.owner).filter((x): x is string => !!x);
}
function result(g: Government, c: City) {
  const ids = owners(c),
    votes = Object.values(g.votes);
  const counts = ids.map((id) => votes.filter((v) => v === id).length);
  const max = Math.max(0, ...counts);
  if (g.onRequest && (!max || counts.filter((v) => v === max).length > 1)) {
    g.election = false;
    g.until = 0;
    log(g, c.day, "retained", 0, g.mayor);
    return;
  }
  if (!max) {
    g.until = c.day + 3;
    return;
  }
  const tied = ids.filter((_, i) => counts[i] === max);
  g.mayor = tied[(g.term - 1) % tied.length];
  g.election = false;
  g.until = g.onRequest ? 0 : c.day + 14;
  log(g, c.day, "won", 0, g.mayor);
}
// Allocate whole units without changing the city-wide production total.
function distribute(total: number, weights: Record<string, number>) {
  const sum = Object.values(weights).reduce((a, b) => a + b, 0);
  const amounts: Record<string, number> = {};
  let cumulative = 0,
    assigned = 0;
  for (const id of Object.keys(weights).sort()) {
    cumulative += weights[id];
    const target = Math.round((total * cumulative) / sum);
    if (target > assigned) amounts[id] = target - assigned;
    assigned = target;
  }
  return amounts;
}
function sources(c: City) {
  const live = connected(c.board);
  const weights: Record<string, number> = {};
  let people = 0,
    loads = 0;
  for (const p of Object.values(c.board)) {
    if (!live.has(key(p)) || p.incident?.kind === "blaze") continue;
    const residents = population(p);
    const load = plant(p.kind) ? 4 : shop(p.kind) ? 2 : service(p.kind) ? 1 : 0;
    people += residents;
    loads += load;
    if (residents || load) weights[key(p)] = residents + 4 * load;
  }
  return { people, loads, weights };
}
export function pendingWaste(c: City) {
  const g = c.gov;
  if (!g?.waste) return {};
  return g.pending ?? distribute(g.waste, sources(c).weights);
}
export function sanitation(c: City) {
  const g = c.gov!,
    { people, loads, weights } = sources(c);
  const daily =
    (people / 4 + loads) * ((g.programs.recycle ?? 0) > c.day ? 0.6 : 1);
  const units = c.day <= 2 ? 0 : daily / 2 + (g.wasteFraction ?? 0);
  const generated = g.onRequest ? Math.floor(units) : Math.ceil(daily);
  const fraction = units - Math.floor(units);
  const stored = g.stored ?? 0;
  const free = g.site ? Math.max(0, landfillLimit - stored) : 0;
  const capacity = Math.min(free, g.trucks * 24);
  const collected = Math.min(capacity, g.waste + generated);
  return {
    generated,
    fraction,
    stored,
    free,
    collected,
    weights,
    capacity,
    grant: Math.ceil(people / 4),
    remaining: Math.max(0, g.waste + generated - capacity),
  };
}
export function dailyGovernment(c: City, next: City, legacyWaste = false) {
  if (!c.gov) return next;
  const g = structuredClone(c.gov),
    s = sanitation(c);
  g.waste = s.remaining;
  if (g.onRequest) g.wasteFraction = s.fraction;
  if (!legacyWaste || g.stored !== undefined) {
    g.stored = s.stored + s.collected;
    // Keep uncollected loads at their address. Reassign orphaned stock after demolition.
    const queue: Record<string, number> = {};
    let units = c.gov.waste + s.generated;
    for (const [id, n] of Object.entries(c.gov.pending ?? {})) {
      if (!s.weights[id]) continue;
      queue[id] = n;
      units -= n;
    }
    for (const [id, n] of Object.entries(distribute(units, s.weights)))
      queue[id] = (queue[id] ?? 0) + n;
    let left = s.collected;
    for (const id of Object.keys(queue).sort(
      (a, b) => queue[b] - queue[a] || (a < b ? -1 : a > b ? 1 : 0),
    )) {
      if (!left) break;
      const n = Math.min(queue[id], left);
      left -= n;
      queue[id] -= n;
      if (!queue[id]) delete queue[id];
    }
    g.pending = queue;
    if (s.free > 0 && g.stored === landfillLimit) log(g, next.day, "fullSite");
  }
  if (s.grant) log(g, next.day, "grant", s.grant);
  for (const k of ["gardens", "recycle"] as const)
    if ((g.programs[k] ?? Infinity) <= next.day) delete g.programs[k];
  if (g.motion && next.day >= g.motion.until) {
    log(g, next.day, "expired");
    delete g.motion;
  }
  if ((!g.onRequest || g.election) && next.day >= g.until) {
    if (g.election) result(g, next);
    else {
      delete g.mayor;
      g.term++;
      g.votes = {};
      g.election = true;
      g.until = next.day + 3;
      log(g, next.day, "opened");
    }
  }
  return { ...next, gov: g };
}
export function govern(r: Room, id: string, a: GovAction) {
  let c = r.city;
  const ids = owners(c);
  check(
    c.gov &&
      (ids.includes(id) ||
        (c.gov.onRequest &&
          c.gov.mayor === id &&
          (a.op === "landfill" || a.op === "truck"))),
  );
  const g = structuredClone(c.gov),
    day = c.day,
    me = r.players[id];
  const spend = (event: keyof typeof costs) => {
    const fee = costs[event];
    check(
      g.balance >=
        fee + (g.motion && g.motion.kind !== event ? costs[g.motion.kind] : 0),
    );
    log(g, day, event, -fee, id);
  };
  if (a.op === "requestElection") {
    check(g.onRequest && !g.election && a.term === g.term && ids.length >= 2);
    g.term++;
    g.election = true;
    g.until = day + 1;
    g.votes = {};
    log(g, day, "opened", 0, id);
  } else if (a.op === "vote") {
    check(
      g.election &&
        a.term === g.term &&
        ids.includes(a.candidate) &&
        !Object.hasOwn(g.votes, id),
    );
    g.votes[id] = a.candidate;
    if (
      Object.values(g.votes).filter((v) => v === a.candidate).length >
      ids.length / 2
    )
      result(g, c);
  } else if (a.op === "give") {
    check(
      Number.isSafeInteger(a.amount) &&
        a.amount > 0 &&
        me.cash >= a.amount &&
        Number.isSafeInteger(g.balance + a.amount),
    );
    me.cash -= a.amount;
    log(g, day, "give", a.amount, id);
  } else if (a.op === "landfill") {
    check(
      g.mayor === id &&
        (a.site === "north" || a.site === "south") &&
        (!g.site || (g.site !== a.site && g.stored === landfillLimit)),
    );
    const site = sites[a.site],
      board = { ...c.board };
    for (let i = -1; i <= 1; i++)
      for (let j = -1; j <= 1; j++) {
        const x = site.x + i,
          z = site.z + j;
        check(!board[x + "," + z]);
        board[x + "," + z] = {
          x,
          z,
          kind: "decor",
          decor: "square",
          paid: decorCost.square,
          level: 1,
          turn: 0,
          progress: 0,
          town: i === 0 && j === 0 ? "dump" : "yard",
        };
      }
    spend("landfill");
    if (g.site) {
      const old = sites[g.site];
      for (let i = -1; i <= 1; i++)
        for (let j = -1; j <= 1; j++) {
          const id = key({ x: old.x + i, z: old.z + j });
          check(board[id]?.town === (i || j ? "yard" : "dump"));
          delete board[id];
        }
      log(g, day, "retired", 0, id);
      g.stored = 0;
    }
    g.site = a.site;
    c = {
      ...c,
      board,
      cuts: c.cuts.some((p) => key(p) === key(site))
        ? c.cuts
        : [...c.cuts, site, { x: 10, z: site.z }],
      sides: { ...c.sides!, [a.site]: Math.max(55, c.sides![a.site]) },
    };
  } else if (a.op === "truck") {
    check(g.mayor === id && g.site && g.trucks === a.count && g.trucks < 20);
    spend("truck");
    g.trucks++;
  } else {
    if (a.op === "motion") {
      check(
        !g.motion &&
          (a.kind === "gardens" || a.kind === "recycle") &&
          (g.programs[a.kind] ?? 0) <= day &&
          g.balance >= costs[a.kind],
      );
      g.motion = {
        kind: a.kind,
        until: day + 3,
        id: ++g.serial,
        voters: ids,
        ballots: { [id]: true },
        by: id,
      };
    } else {
      const m = g.motion;
      check(
        a.op === "ballot" &&
          m &&
          a.id === m.id &&
          typeof a.yes === "boolean" &&
          m.voters.includes(id) &&
          !Object.hasOwn(m.ballots, id),
      );
      m.ballots[id] = a.yes;
    }
    const m = g.motion!,
      yes = Object.values(m.ballots).filter(Boolean).length;
    if (yes > m.voters.length / 2) {
      spend(m.kind);
      g.programs[m.kind] = day + 7;
      delete g.motion;
    } else if (Object.keys(m.ballots).length - yes >= m.voters.length / 2) {
      log(g, day, "failed");
      delete g.motion;
    }
  }
  r.city = { ...c, gov: g };
  r.rev++;
}
export const wastePenalty = (g: Government) =>
  Math.min(15, Math.ceil(g.waste / 10));
