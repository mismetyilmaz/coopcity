import type { City, Point } from "./city.ts";
import type { Room } from "./room.ts";
import { ring, rotary } from "./alignment.ts";
import { key, connected } from "./network.ts";
import { decorCost, shop, plant, service } from "./config.ts";
import { population } from "./families.ts";

export const hall = { x: 10, z: 0 };
export const sites = { north: { x: 12, z: -52 }, south: { x: 12, z: 52 } };
export const costs = { landfill: 500, truck: 180, gardens: 250, recycle: 200 };
export type Site = keyof typeof sites;
export type Policy = "gardens" | "recycle";
export type Government = {
  balance: number;
  mayor?: string;
  term: number;
  until: number;
  votes: Record<string, string>;
  election: boolean;
  site?: Site;
  trucks: number;
  waste: number;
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
  rotary(board, hall);
  board["10,0"] = { ...board["10,0"], town: "hall", paid: decorCost.fountain };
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
function owners(c: City) {
  return (c.wards ?? []).map((w) => w.owner).filter((x): x is string => !!x);
}
function result(g: Government, c: City) {
  const ids = owners(c),
    votes = Object.values(g.votes);
  const counts = ids.map((id) => votes.filter((v) => v === id).length);
  const max = Math.max(0, ...counts);
  if (!max) {
    g.until = c.day + 3;
    return;
  }
  const tied = ids.filter((_, i) => counts[i] === max);
  g.mayor = tied[(g.term - 1) % tied.length];
  g.election = false;
  g.until = c.day + 14;
  log(g, c.day, "won", 0, g.mayor);
}
export function sanitation(c: City) {
  const g = c.gov!,
    live = connected(c.board);
  let people = 0,
    loads = 0;
  for (const p of Object.values(c.board)) {
    if (!live.has(key(p)) || p.incident?.kind === "blaze") continue;
    people += population(p);
    loads += plant(p.kind) ? 4 : shop(p.kind) ? 2 : service(p.kind) ? 1 : 0;
  }
  const generated = Math.ceil(
    (people / 4 + loads) * ((g.programs.recycle ?? 0) > c.day ? 0.6 : 1),
  );
  const capacity = g.trucks * 24;
  return {
    generated,
    capacity,
    grant: Math.ceil(people / 4),
    remaining: Math.max(0, g.waste + generated - capacity),
  };
}
export function dailyGovernment(c: City, next: City) {
  if (!c.gov) return next;
  const g = structuredClone(c.gov),
    s = sanitation(c);
  g.waste = s.remaining;
  if (s.grant) log(g, next.day, "grant", s.grant);
  for (const k of ["gardens", "recycle"] as const)
    if ((g.programs[k] ?? Infinity) <= next.day) delete g.programs[k];
  if (g.motion && next.day >= g.motion.until) {
    log(g, next.day, "expired");
    delete g.motion;
  }
  if (next.day >= g.until) {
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
  check(c.gov && ids.includes(id));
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
  if (a.op === "vote") {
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
      g.mayor === id && !g.site && (a.site === "north" || a.site === "south"),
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
    g.site = a.site;
    c = {
      ...c,
      board,
      cuts: [...c.cuts, site, { x: 10, z: site.z }],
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
