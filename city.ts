import { survey, layPath, validPath, type Stroke } from "./survey.ts";
import { allowed } from "./boulevard.ts";
import { landFor, onEstates } from "./estate.ts";
import { settle, type Story } from "./story.ts";
import { shop, progression } from "./config.ts";
import { isTrack, trackFor, boarding } from "./rail.ts";
import { platform } from "./transit.ts";
import {
  ring,
  rotary,
  trace,
  validAlignment,
  type Alignment,
} from "./alignment.ts";
import {
  decks,
  validDecks,
  planSpan,
  minOverpass,
  run,
  type Lift,
  type Deck,
} from "./viaduct.ts";
import { connected } from "./network.ts";
import { joint, plant, service } from "./config.ts";
import { identity, population } from "./families.ts";
import {
  home,
  decorCost,
  landCost,
  type Decor,
  type Sculpt,
} from "./config.ts";
import { elevation, type Stamp } from "./world.ts";
import {
  anchor,
  candidates,
  fronts,
  occupied,
  sizes,
  squares,
  type Plot,
} from "./plots.ts";
import { price, roads, type Road, carFree, upgradeCost } from "./config.ts";
import { extend, rename, type Rename, type Axis } from "./names.ts";
import { frontage, entrance, joined, fixed, key, adjacent } from "./network.ts";
export { key, adjacent } from "./network.ts";
import { motorway as oldCorridor, tile, type Cuts } from "./world.ts";
import { activePopulation, advance } from "./economy.ts";
import { config, building, lots, zone, type Lot, type Rate } from "./config.ts";
export type Point = { x: number; z: number };
export type Kind = "decor" | "road" | "bridge" | Lot;
export type Tool = Kind | "remove" | "grade";
export type Build = {
  bus?: number;
  decor?: Decor;
  sculpt?: Sculpt;
  from?: Point;
  batch?: Point[];
  type: Tool;
  at: Point;
  end?: Point;
  zFirst?: boolean;
  alignment?: Alignment;
  stroke?: Stroke;
  path?: number[];
  lift?: Lift;
  widen?: boolean;
  road?: Road;
  round?: boolean;
  turn: number;
};
export type Piece = Point & {
  spoke?: boolean;
  hubRing?: boolean;
  town?: "office" | "hall" | "dump" | "yard";
  signature?: import("./specialty.ts").Path;
  incident?: import("./incidents.ts").Incident;
  price?: Rate;
  stopOrder?: number;
  bus?: number;
  trace?: Point;
  circle?: Point;
  tunnel?: true;
  span?: Point;
  deck?: Deck;
  shared?: boolean;
  /** Member who ordered this from the common budget. */
  by?: string;
  contracts?: string[];
  family?: number;
  arrived?: number;
  decor?: Decor;
  plot?: Plot;
  ports?: string[];
  owner?: string;
  axis?: "x" | "z";
  paid?: number;
  kind: Kind;
  road?: Road;
  round?: boolean;
  dir?: number;
  turn: number;
  level: number;
  progress: number;
  names?: Partial<Record<Axis, string>>;
};
export type Board = Record<string, Piece>;
export const directions = ["west", "east", "north", "south"] as const;
export type Side = (typeof directions)[number];
export const square = (r: number) => ({ west: r, east: r, north: r, south: r });
export function bounds(c: City) {
  return c.sides ?? square(territory(c));
}
export function inside(c: City, p: Point) {
  const b = bounds(c);
  return p.x >= -b.west && p.x <= b.east && p.z >= -b.north && p.z <= b.south;
}
export function offer(c: City, side: Side) {
  if (c.boulevard || c.estates) return;
  if (c.seed !== undefined) {
    const size = bounds(c)[side],
      start = c.seed === 0 ? 14 : config.startArea[side];
    const tier = Math.floor((size - start) / config.expansionStep);
    const people = 16 + 24 * tier;
    return {
      size: size + config.expansionStep,
      people,
      price: c.peak >= people ? 0 : (tier + 1) * 500,
    };
  }
  const next = config.zones.find((z) => z.size > bounds(c)[side]);
  return (
    next && {
      people: next.people,
      size: next.size,
      price: c.peak >= next.people ? 0 : next.price,
    }
  );
}
import { amend, validWards, type Ward, type Boundary } from "./wards.ts";
type Change = {
  ward?: { id: number; old?: Ward };
  ids?: string[];
  moved?: [string, string];
  sides?: ReturnType<typeof square>;
  before: Board;
  cuts?: Stamp[];
  purchased?: number;
  rate?: Rate;
  cost: number;
  owner: string;
};
export type City = {
  zones?: import("./zoning.ts").Zone[];
  /** When each online member last let private builders in. */
  raised?: Record<string, number>;
  grid?: import("./infrastructure.ts").Grid;
  steady?: import("./config.ts").Steady;
  gov?: import("./government.ts").Government;
  specialties?: import("./specialty.ts").Specialties;
  pacts?: import("./pacts.ts").Pact[];
  pactSerial?: number;
  contributors?: string[];
  boulevard?: boolean;
  radial?: boolean;
  capacity?: number;
  attempts?: import("./incidents.ts").Attempt[];
  nextAttempt?: Record<string, number>;
  competition?: Record<string, { visits: number; star: boolean }>;
  localRates?: Record<string, Rate>;
  story?: Story;
  wards?: Ward[];
  wardSerial?: number;
  production?: boolean;
  jobs?: boolean;
  legacyRadius?: boolean;
  multiLot?: boolean;
  routes?: boolean;
  districts?: boolean;
  seed?: number;
  sides?: ReturnType<typeof square>;
  legacy?: boolean;
  board: Board;
  cuts: Stamp[];
  /** Free-play town: unlocked catalogue and a large plot. Never used online. */
  sandbox?: boolean;
  /** Opening balance of every member in rooms founded on ledger 30. */
  purse?: number;
  /** Set only while planning common buildings: everybody's residents count. */
  townWide?: boolean;
  /** Member blocks and the common budget of a shared town. */
  estates?: import("./estate.ts").Estates;
  cash: number;
  day: number;
  peak: number;
  purchased: number;
  rate: Rate;
  last?: Change;
  history?: Change[];
  singleUndo?: boolean;
};
export const initial: City = {
  sides: square(14),
  board: entrance(),
  cuts: [],
  day: 1,
  peak: 0,
  purchased: 0,
  rate: "normal",
  cash: config.cash,
};
export function fresh(
  seed = crypto.getRandomValues(new Uint32Array(1))[0] || 1,
): City {
  return {
    ...initial,
    multiLot: true,
    routes: true,
    districts: true,
    seed,
    sides: { ...config.startArea },
    board: entrance(),
    cuts: [],
  };
}
const samples = new WeakMap<Point[], Cuts>();
export function ground(c: City): Cuts {
  if (c.seed === undefined) return c.cuts;
  const old = samples.get(c.cuts);
  if (old?.seed === c.seed) return old;
  const cuts = Object.assign(c.cuts.slice(), { seed: c.seed });
  samples.set(c.cuts, cuts);
  return cuts;
}
function line(a: Point, b: Point, zFirst = false) {
  let { x, z } = a;
  const cells = [{ x, z }];
  while (x !== b.x || z !== b.z) {
    if (x !== b.x && (!zFirst || z === b.z)) x += Math.sign(b.x - x);
    else z += Math.sign(b.z - z);
    cells.push({ x, z });
  }
  return cells;
}
function span({ x, z }: Point, cuts: Cuts) {
  let l = x,
    r = x;
  while (tile(l - 1, z, cuts)?.water) l--;
  while (tile(r + 1, z, cuts)?.water) r++;
  return line({ x: l, z }, { x: r, z });
}
// Commands replace the board. Share one count across catalogue cards and previews.
const countsByBoard = new WeakMap<Board, Map<Kind, number>>();
function countOf(board: Board, k: Kind) {
  let counts = countsByBoard.get(board);
  if (!counts) {
    counts = new Map();
    for (const p of Object.values(board))
      counts.set(p.kind, (counts.get(p.kind) ?? 0) + 1);
    countsByBoard.set(board, counts);
  }
  return counts.get(k) ?? 0;
}
export function personalGate(city: City, k: Lot) {
  if (city.sandbox || !city.steady || k === "fund" || joint(k)) return 0;
  const d = config.development;
  return plant(k) ? d.plant : shop(k) ? d.shop : service(k) ? d.service : 0;
}
export function residentsOf(city: City, owner?: string) {
  const active = connected(city.board);
  return Object.values(city.board).reduce(
    (sum, p) =>
      sum +
      ((p.owner === owner || (!p.owner && !city.boulevard)) &&
      active.has(key(p))
        ? population(p)
        : 0),
    0,
  );
}
export function threshold(city: City, k: Lot) {
  if (city.sandbox) return 0;
  const base =
    (city.story?.modern
      ? (progression.homes as Partial<Record<Lot, number>>)[k]
      : undefined) ?? lots[k].unlock;
  if (!city.districts || Object.hasOwn(config.homes, k)) return base;
  const first = (config.milestones as Partial<Record<Lot, number>>)[k] ?? base;
  const count = countOf(city.board, k);
  return (
    first +
    count *
      Math.max(
        first,
        Object.hasOwn(config.shops, k)
          ? config.repeat.shop
          : config.repeat.service,
      )
  );
}
export function paintable(d?: Decor) {
  return (
    isTrack(d) ||
    d === "forest" ||
    d === "path" ||
    d === "fence" ||
    d === "wall" ||
    d === "flowers" ||
    d === "bush"
  );
}
export function coastal(d: Decor) {
  return d === "pier" || d === "beacon";
}
function stamp(c: Build, cuts: Cuts): Stamp {
  const { x, z } = c.at;
  if (!c.sculpt) return { x, z };
  const target =
    c.sculpt === "smooth"
      ? adjacent(c.at).reduce(
          (sum, p) => sum + Math.max(0, elevation(p.x, p.z, cuts)),
          0,
        ) / 4
      : 0;
  return { x, z, sculpt: c.sculpt, target };
}
function basePlan(city: City, c: Build, owner?: string) {
  const motorway = (x: number, z: number) => !city.steady && oldCorridor(x, z);
  const { type } = c,
    at = type === "remove" ? anchor(city.board, c.at) : c.at,
    end = c.end ?? at;
  const used = occupied(city.board);
  const cuts = ground(city),
    valid = (p: Point) => tile(p.x, p.z, cuts);
  const board = { ...city.board };
  let cells = [at],
    cost = 0;
  const result = (
    error:
      | ""
      | "circleSpace"
      | "traceSpace"
      | "traceLength"
      | "traceWater"
      | "tunnelPick"
      | "tunnelMouth"
      | "tunnelWater"
      | "liftLength"
      | "liftBusy"
      | "liftRamp"
      | "liftStreet"
      | "liftPick"
      | "roadOnly"
      | "roadOwner"
      | "pathUpgrade"
      | "roadDirection"
      | "roadNarrow"
      | "roadGap"
      | "roadSame"
      | "entry"
      | "motorway"
      | "bounds"
      | "flat"
      | "already"
      | "river"
      | "occupied"
      | "access"
      | "lastRoad"
      | "empty"
      | "funds"
      | "shore"
      | "same"
      | "locked"
      | "privateLot"
      | "estateForeign"
      | "estateCommon"
      | "estateMixed"
      | "estateFunds"
      | "area",
  ) => ({ cells, cost, error, board });
  if (!valid(at) || !valid(end)) return result("bounds");
  if (type === "decor") {
    const d = c.decor;
    if (
      !d ||
      !Object.hasOwn(decorCost, d) ||
      !Number.isInteger(c.turn) ||
      c.turn < 0 ||
      c.turn > 3
    )
      return result("empty");
    if (paintable(d)) {
      if (Math.abs(end.x - at.x) + Math.abs(end.z - at.z) > 31)
        return result("bounds");
      const straight = d === "wall" || d === "fence" || d === "path";
      const vertical = Math.abs(end.z - at.z) > Math.abs(end.x - at.x);
      const tip = !straight
        ? end
        : vertical
          ? { x: at.x, z: end.z }
          : { x: end.x, z: at.z };
      cells = line(at, tip, c.zFirst);
      if (isTrack(d)) {
        cells = cells.filter((p) => board[key(p)]?.decor !== d);
        if (!cells.length) return result("same");
      }
    }
    for (const p of cells) {
      if (!inside(city, p)) return result("area");
      if (used[key(p)]) return result("occupied");
      if (motorway(p.x, p.z)) return result("motorway");
      if (valid(p)?.water) return result("flat");
      const water = adjacent(p).findIndex((n) => valid(n)?.water);
      if (coastal(d) && water < 0) return result("shore");
      const bus = d === "stop" ? c.bus : undefined;
      if (bus !== undefined && (!Number.isInteger(bus) || bus < 1 || bus > 4))
        return result("empty");
      const track = trackFor(d);
      const turn = isTrack(d)
        ? 0
        : track
          ? fronts.findIndex((_, i) => boarding(board, p, i, track))
          : bus
            ? fronts.findIndex((_, i) => platform(board, p, i))
            : d === "pier"
              ? [1, 3, 0, 2][water]
              : cells.length > 1
                ? cells[1].x === at.x
                  ? 1
                  : 0
                : c.turn;
      if (turn < 0) return result("access");
      if (
        track &&
        Object.values(board).some(
          (q) =>
            q.decor === d &&
            boarding(board, q, q.turn, track) ===
              boarding(board, p, turn, track),
        )
      )
        return result("occupied");
      if (
        bus &&
        Object.values(board).some(
          (q) =>
            q.bus === bus &&
            platform(board, q, q.turn) === platform(board, p, turn),
        )
      )
        return result("occupied");
      board[key(p)] = {
        ...(track
          ? {
              stopOrder:
                Object.values(board).reduce(
                  (n, q) => (q.decor === d ? Math.max(n, q.stopOrder ?? 0) : n),
                  0,
                ) + 1,
            }
          : {}),
        ...(bus
          ? {
              bus,
              stopOrder:
                Object.values(board).reduce(
                  (n, q) => (q.bus === bus ? Math.max(n, q.stopOrder ?? 0) : n),
                  0,
                ) + 1,
            }
          : {}),
        x: p.x,
        z: p.z,
        kind: type,
        decor: d,
        turn,
        level: 1,
        progress: 0,
        paid: decorCost[d],
      };
      cost += decorCost[d];
    }
    return result(cost > city.cash ? "funds" : "");
  }
  if (type === "grade" && c.sculpt) {
    if (!Object.hasOwn(landCost, c.sculpt)) return result("empty");
    cells = [];
    const next = Object.assign([...cuts, stamp(c, cuts)], { seed: cuts.seed });
    let changed = false;
    for (let x = at.x - 2; x <= at.x + 2; x++)
      for (let z = at.z - 2; z <= at.z + 2; z++) {
        const p = { x, z };
        if (!inside(city, p)) return result("area");
        if (used[key(p)] || motorway(x, z)) return result("occupied");
        if (Math.hypot(x - at.x, z - at.z) < 2.4) {
          cells.push(p);
          if (valid(p)?.water && c.sculpt !== "lake") return result("flat");
          if (Math.abs(elevation(x, z, next) - elevation(x, z, cuts)) > 0.001)
            changed = true;
        }
      }
    if (!changed) return result("same");
    cost = landCost[c.sculpt];
    return result(cost > city.cash ? "funds" : "");
  }
  if (type === "grade") {
    if (used[key(at)]?.plot) return result("occupied");
    if (!inside(city, at)) return result("area");
    if (tile(at.x, at.z, cuts)!.y < 0.01) return result("already");
    cost = config.grade;
    return result(city.cash < cost ? "funds" : "");
  }
  if (type === "road" && c.road !== undefined && !Object.hasOwn(roads, c.road))
    return result("bounds");
  if (
    !c.from &&
    building(type) &&
    personalGate(city, type) &&
    (city.townWide
      ? activePopulation(city.board)
      : residentsOf(city, owner)) < personalGate(city, type)
  )
    return result("locked");
  if (!c.from && building(type) && city.peak < threshold(city, type))
    return result("locked");
  if (!inside(city, at) || !inside(city, end)) return result("area");
  if (city.multiLot && building(type) && sizes[type].some((n) => n > 1)) {
    const options = fronts.flatMap(([dx, dz], turn) => {
      const q = board[key({ x: at.x + dx, z: at.z + dz })];
      return q?.kind === "road" && (type !== "parking" || !carFree(q.road))
        ? [turn]
        : [];
    });
    cost = price(type, city.legacy, city.steady);
    let first: ReturnType<typeof result> | undefined;
    if (!options.length && type === "parking") return result("access");
    for (const turn of options.length ? options : [0, 1, 2, 3])
      for (const plot of candidates(at, type, turn)) {
        cells = squares({ ...at, plot });
        const error = cells.some((p) => !inside(city, p))
          ? "area"
          : cells.some((p) => used[key(p)])
            ? "occupied"
            : cells.some((p) => motorway(p.x, p.z))
              ? "motorway"
              : cells.some((p) => valid(p)?.water)
                ? "flat"
                : cells.some((p) =>
                      adjacent(p).some((n) => {
                        const q = board[key(n)];
                        return (
                          q?.kind === "bridge" &&
                          (q.axis === "z" ? q.x === p.x : q.z === p.z)
                        );
                      }),
                    )
                  ? "shore"
                  : "";
        if (error) {
          first ??= result(error);
          continue;
        }
        board[key(at)] = {
          ...at,
          plot,
          kind: type,
          level: 1,
          progress: 0,
          turn,
          paid: cost,
        };
        return result(cost > city.cash ? "funds" : "");
      }
    return first!;
  }
  const shape = type === "road" ? c.alignment : undefined;
  if (
    shape &&
    (c.lift ||
      c.widen ||
      (c.road && c.road !== "street" && ((!c.stroke && !c.path) || shape === "circle")) ||
      !["free", "arc", "circle"].includes(shape))
  )
    return result("bounds");
  const island = type === "remove" ? board[key(at)]?.circle : undefined;
  if (shape === "circle" || island) {
    const center = island ?? { x: at.x, z: at.z };
    cells = [center, ...ring(center).map(({ x, z }) => ({ x, z }))];
    if (island) {
      for (const q of cells) {
        const p = board[key(q)];
        if (!p?.circle || (p.owner && p.owner !== owner))
          return result("roadOwner");
        delete board[key(q)];
      }
      cost = -config.rotary * config.refund;
    } else {
      if (
        cells.some(
          (q) =>
            !inside(city, q) ||
            !valid(q) ||
            valid(q)?.water ||
            fixed(q) ||
            motorway(q.x, q.z) ||
            used[key(q)]?.plot,
        )
      )
        return result("circleSpace");
      const amount = rotary(board, center, owner);
      if (typeof amount !== "number") return result(amount);
      cost = amount;
    }
    return result(cost > city.cash ? "funds" : "");
  }
  if (type === "road" && c.lift) {
    if (
      c.widen ||
      !["bore", "unbore", "raise", "lower", "dismantle"].includes(c.lift)
    )
      return result("bounds");
    const p = city.board[key(at)],
      d = decks(city.board).get(key(at))?.deck;
    const create = c.lift === "raise" || c.lift === "bore";
    const below = c.lift === "bore" || c.lift === "unbore";
    if (!create && ((!p?.span && !d) || below !== !!(d?.tunnel || p?.tunnel)))
      return result(below ? "tunnelPick" : "liftPick");
    const path = create
      ? run(at, end, below)
      : d
        ? run(d.start, d.end)
        : run(at, p.span!);
    if (!path.length) {
      if (c.lift === "raise" && (at.x === end.x || at.z === end.z) &&
          Math.abs(at.x - end.x) + Math.abs(at.z - end.z) < minOverpass - 1)
        cells = line(at, end);
      return result("liftLength");
    }
    cells = path;
    if (path.some((q) => !inside(city, q))) return result("area");
    if (path.some((q) => motorway(q.x, q.z))) return result("motorway");
    if (path.some((q) => valid(q)?.water))
      return result(below ? "tunnelWater" : "flat");
    const amount = planSpan(board, path, c.lift, owner);
    if (typeof amount === "string") return result(amount);
    cost = amount;
    return result(cost > city.cash ? "funds" : "");
  }
  if (type === "road") {
    if (shape) {
      if (c.path && !validPath(c.path)) return result("traceLength");
      cells = c.path
        ? layPath(board, c.path, c.road ?? "street")
        : c.stroke
          ? survey(c.stroke, at, end)
          : trace(at, end, shape === "arc");
      if (
        !cells.length ||
        (!c.path && new Set(cells.map(key)).size !== cells.length)
      )
        return result("traceLength");
      if (cells.some((q) => !valid(q) || valid(q)?.water))
        return result("traceWater");
      if (
        cells.some((q) => {
          const p = board[key(q)];
          return (
            p &&
            (p.kind !== "road" ||
              p.span ||
              (c.stroke || c.path ? p.circle : fixed(q) || p.road !== "street"))
          );
        })
      )
        return result("traceSpace");
    } else cells = line(at, end, c.zFirst);
  }
  if (type === "road" && c.widen) {
    if (!c.road) return result("roadOnly");
    const target = roads[c.road];
    let previous: Piece | undefined;
    for (const p of cells) {
      const id = key(p),
        old = city.board[id];
      if (city.radial ? old?.spoke || old?.town : fixed(p)) return result("entry");
      if (old?.kind !== "road") return result("roadOnly");
      if (old.owner && old.owner !== owner) return result("roadOwner");
      if (previous && !joined(previous, old)) return result("roadGap");
      previous = old;
      const current = roads[old.road ?? "street"];
      if (carFree(old.road) || carFree(c.road)) return result("pathUpgrade");
      if (target.one !== current.one) return result("roadDirection");
      const priceGap = upgradeCost(old.road ?? "street", c.road);
      if (priceGap === null) return result("roadNarrow");
      if (!priceGap) continue;
      cost += priceGap;
      board[id] = { ...old, road: c.road };
    }
    return result(!cost ? "roadSame" : cost > city.cash ? "funds" : "");
  }
  if (type !== "remove" && cells.some((p) => used[key(p)]?.plot))
    return result("occupied");
  if (
    type === "bridge" ||
    (type === "remove" && board[key(at)]?.kind === "bridge")
  ) {
    if (!valid(at)?.water) return result("river");
    if (board[key(at)]?.axis === "z") {
      let lo = at.z,
        hi = lo;
      while (board[at.x + "," + (lo - 1)]?.axis === "z") lo--;
      while (board[at.x + "," + (hi + 1)]?.axis === "z") hi++;
      cells = line({ x: at.x, z: lo }, { x: at.x, z: hi });
    } else cells = span(at, cuts);
    if (
      type === "bridge" &&
      [cells[0].x - 1, cells.at(-1)!.x + 1].some(
        (x) =>
          !tile(x, at.z, cuts) || building(board[key({ x, z: at.z })]?.kind),
      )
    )
      return result("shore");
  }
  const spans = new Map<string, "x" | "z">();
  if (type === "road" && !city.legacy) {
    for (let i = 0; i < cells.length; i++) {
      const p = cells[i];
      if (!valid(p)?.water) continue;
      const a = cells[i - 1],
        b = cells[i + 1];
      if (!a || !b || (a.x !== b.x && a.z !== b.z)) return result("flat");
      spans.set(key(p), a.x === b.x ? "z" : "x");
    }
  }
  for (const p of cells) {
    const k = key(p),
      old = board[k];
    if (type === "remove") {
      if (city.radial ? old?.spoke || old?.town : fixed(p)) return result("entry");
      if (old?.span) {
        // Detach the entire elevated or underground link before deleting its ramp.
        const amount = planSpan(board, run(p, old.span), old.tunnel ? "unbore" : "dismantle", owner);
        if (typeof amount === "string") return result(amount);
        cost += amount;
      }
      if (!old) return result("empty");
      cost -=
        (old.kind === "road"
          ? roads[old.road ?? "street"].cost
          : (old.paid ?? (old.kind === "decor" ? 0 : config[old.kind]))) *
        config.refund;
      delete board[k];
      continue;
    }
    if (!inside(city, p)) return result("area");
    if (motorway(p.x, p.z) && (type !== "road" || Math.abs(p.z) < 16))
      return result("motorway");
    const axis = spans.get(k);
    if (axis) {
      if (old?.kind === "bridge" && (old.axis ?? "x") === axis) continue;
      if (old) return result("occupied");
      board[k] = {
        ...p,
        kind: "bridge",
        axis,
        turn: 0,
        level: 1,
        progress: 0,
        road: c.road ?? "street",
        dir: axis === "x" ? (end.x > at.x ? 0 : 2) : end.z > at.z ? 1 : 3,
      };
      cost += config.bridge;
      continue;
    }
    if (type !== "bridge" && valid(p)?.water) return result("flat");
    if (type === "road" && old?.kind === "road") continue;
    if (old) return result("occupied");
    if (
      building(type) &&
      adjacent(p).some((n) => {
        const q = board[key(n)];
        return (
          q?.kind === "bridge" && (q.axis === "z" ? p.x === q.x : p.z === q.z)
        );
      })
    )
      return result("shore");
    board[k] = {
      ...p,
      turn: building(type) && city.districts ? frontage(board, p) : c.turn,
      kind: type,
      level: 1,
      progress: 0,
    };
    if (type === "road") {
      const r = c.road ?? "street";
      const i = cells.indexOf(p),
        a = cells[i + 1] ? p : (cells[i - 1] ?? p),
        b = cells[i + 1] ?? p;
      const dir =
        cells.length === 1
          ? c.turn % 4
          : b.x > a.x
            ? 0
            : b.x < a.x
              ? 2
              : b.z > a.z
                ? 1
                : 3;
      if (city.routes || shape) board[k].ports = [];
      board[k].round = city.routes || c.round !== false;
      board[k].dir = dir;
      board[k].road = r;
      cost += roads[r].cost;
    } else {
      board[k].paid = price(type, city.legacy, city.steady);
      cost += board[k].paid!;
    }
  }
  let linked = false;
  if ((city.routes || shape) && type === "road") {
    // A stroke contributes edges only along the traced path. Aligned ends snap
    // to the next road so extending an existing street still takes one gesture.
    function connect(a: Point, b: Point) {
      const p = board[key(a)],
        q = board[key(b)];
      if (!p || !q || (fixed(p) && fixed(q))) return;
      for (const [from, to] of [
        [p, q],
        [q, p],
      ]) {
        if (from.ports && !from.ports.includes(key(to))) {
          board[key(from)] = {
            ...from,
            ports: [...from.ports, key(to)],
            round: true,
          };
          linked = true;
        }
      }
    }
    for (let i = 1; i < cells.length; i++) connect(cells[i - 1], cells[i]);
    if (!shape || (c.stroke && cells.length === 1))
      for (const i of new Set([0, cells.length - 1])) {
        const p = cells[i];
        if (city.board[key(p)] || board[key(p)].kind !== "road") continue;
        const prev = cells[i === 0 ? 1 : i - 1];
        for (const q of adjacent(p)) {
          const road = city.board[key(q)];
          if (road?.kind !== "road") continue;
          const axis = q.z === p.z ? 0 : 1;
          if (!road.spoke && (road.dir ?? 0) % 2 !== axis) continue;
          if (prev && (q.x !== 2 * p.x - prev.x || q.z !== 2 * p.z - prev.z))
            continue;
          connect(p, q);
        }
      }
  }
  if (
    shape &&
    cells.some(
      (p, i) =>
        i > 0 &&
        p.x !== cells[i - 1].x &&
        p.z !== cells[i - 1].z &&
        !board[key(p)].ports &&
        !board[key(cells[i - 1])].ports,
    )
  )
    return result("traceSpace");
  if (type !== "remove" && !cost && !linked) return result("same");
  if (type === "road" && cells.length > 1) {
    const a = cells[0],
      b = cells[1],
      old = city.board[key(a)];
    if (
      old?.kind === "road" &&
      !fixed(a) &&
      (!city.board[key(b)] || (city.routes && linked)) &&
      (old.ports?.filter((id) => city.board[id]?.kind === "road").length ??
        adjacent(a).filter((q) => city.board[key(q)]?.kind === "road")
          .length) <= 1
    )
      board[key(a)] = {
        ...board[key(a)],
        round: city.routes || c.round !== false,
        dir: b.x > a.x ? 0 : b.x < a.x ? 2 : b.z > a.z ? 1 : 3,
      };
  }
  if (type === "road")
    extend(
      board,
      cells
        .filter((p) => !city.board[key(p)] && board[key(p)].kind === "road")
        .map((p) => board[key(p)]),
    );
  return result(cost > city.cash ? "funds" : "");
}
export const territory = (city: City) =>
  Math.max(city.purchased, zone(city.peak));
export const expansion = (city: City) =>
  config.zones.find((z) => z.size > territory(city));
export const batchLimit = 24;
// Only protect existing frontage. Planned lots can wait for their first road.
function losesFrontage(before: Board, after: Board, undoOwner?: string) {
  const touches = (board: Board, p: Piece) =>
    squares(p).some((q) =>
      adjacent(q).some((n) => {
        const road = board[key(n)];
        return (
          road?.kind === "road" && (p.kind !== "parking" || !carFree(road.road))
        );
      }),
    );
  return Object.values(before).some(
    (p) =>
      (!undoOwner || (p.owner && p.owner !== undoOwner)) &&
      building(p.kind) &&
      after[key(p)]?.kind === p.kind &&
      !touches(after, p) &&
      touches(before, p),
  );
}
export function plan(
  city: City,
  c: Build,
  owner?: string,
): ReturnType<typeof basePlan> & { common?: number } {
  if (city.estates && owner) {
    // Judge the site first. The bill may go to the common budget instead.
    const { estates, ...open } = city;
    const r = onEstates(
      city,
      c,
      owner,
      plan(
        {
          ...open,
          cash: Number.MAX_SAFE_INTEGER,
          ...(landFor(city, owner, c.at) === "common" ? { townWide: true } : {}),
        },
        c,
        owner,
      ),
    );
    if (r.error) return r;
    if (r.common > estates.purse) return { ...r, error: "estateFunds" };
    return r.cost > city.cash ? { ...r, error: "funds" } : r;
  }
  const r = checkedPlan(city, c, owner);
  if (
    owner &&
    city.pacts?.some(
      (d) =>
        d.active &&
        d.kind === "lease" &&
        d.at &&
        r.cells.some((q) => key(q) === key(d.at!)) &&
        (owner !== d.to ||
          r.cells.length !== 1 ||
          (!shop(c.type) && c.type !== "remove")),
    )
  )
    return { ...r, error: "privateLot" };
  if (
    city.boulevard &&
    owner &&
    !allowed(city, owner, r.cells, c.type === "road" && !c.widen && !c.lift)
  )
    return { ...r, error: "privateLot" };
  if (!r.error) {
    if (
      c.type !== "remove" && (c.lift || c.alignment) &&
      losesFrontage(city.board, r.board)
    )
      return { ...r, error: "lastRoad" };
    if (!validAlignment(r.board)) return { ...r, error: "traceSpace" };
    const over = decks(city.board);
    if (
      (over.size || c.lift) &&
      (!validDecks(r.board) ||
        (c.type === "grade" && r.cells.some((p) => over.has(key(p)))))
    ) {
      return { ...r, error: "liftBusy" };
    }
  }
  return r;
}
function checkedPlan(
  city: City,
  c: Build,
  owner?: string,
): ReturnType<typeof basePlan> {
  const bad = (cells: Point[]) => ({
    cells,
    cost: 0,
    error: "empty" as const,
    board: city.board,
  });
  if (c.batch) {
    if (
      c.type !== "remove" ||
      !c.batch.length ||
      c.batch.length > batchLimit ||
      c.from
    )
      return bad([]);
    const points = c.batch.map((p) => anchor(city.board, p));
    const priority = (p: Point) => Number(city.board[key(p)]?.kind === "road");
    points.sort((a, b) => priority(a) - priority(b));
    let board = city.board,
      cost = 0;
    const cells: Point[] = [];
    for (const at of points) {
      const r = basePlan(
        { ...city, board },
        { type: "remove", at, turn: 0 },
        owner,
      );
      if (r.error) return { ...r, cells: points };
      if (
        r.cells.some(
          (q) => board[key(q)].owner && board[key(q)].owner !== owner,
        )
      )
        return bad(points);
      cells.push(...r.cells);
      cost += r.cost;
      board = r.board;
    }
    return { cells, cost, board, error: "" };
  }
  if (!c.from) return basePlan(city, c, owner);
  const id = key(anchor(city.board, c.from)),
    src = city.board[id];
  if (
    !src ||
    !building(c.type) ||
    src.kind !== c.type ||
    (src.owner && src.owner !== owner)
  )
    return bad([c.at]);
  if (id === key(c.at)) return { ...bad([c.at]), error: "same" };
  const board = { ...city.board };
  delete board[id];
  const r = basePlan({ ...city, board, cash: Infinity }, c);
  if (!r.error) {
    const dest = r.board[key(c.at)];
    r.board[key(c.at)] = {
      ...dest,
      ...(home(src.kind)
        ? { family: identity(src, city.seed), arrived: src.arrived }
        : {}),
      ...(src.signature ? { signature: src.signature } : {}),
      ...(src.price ? { price: src.price } : {}),
      paid: src.paid,
      owner: src.owner,
      names: src.names,
      level: src.level,
      progress: src.progress,
    };
  }
  return { ...r, cost: 0 };
}
function perform(
  city: City,
  c:
    | Boundary
    | Rename
    | Build
    | { type: "expand"; size: number; side?: Side }
    | { type: "undo" }
    | { type: "day" }
    | { type: "rate"; rate: Rate },
  owner: string,
  daily?: Parameters<typeof advance>[1],
): City {
  if (c.type === "ward") {
    const result = amend(city, c, owner);
    if (!result) return city;
    const { patch, ...updates } = result;
    return {
      ...city,
      ...updates,
      last: { owner, ward: patch, cost: 0, before: city.board },
    };
  }
  if (c.type === "rename")
    return rename(city, { ...c, at: anchor(city.board, c.at) }, owner);
  if (c.type === "expand") {
    if (!city.legacy) {
      if (!c.side || !directions.includes(c.side)) return city;
      const deal = offer(city, c.side);
      if (!deal || c.size !== deal.size || city.cash < deal.price) return city;
      return {
        ...city,
        sides: { ...bounds(city), [c.side]: deal.size },
        cash: city.cash - deal.price,
        last: {
          owner,
          before: city.board,
          cost: deal.price,
          sides: bounds(city),
        },
      };
    }
    const next = expansion(city);
    if (!next || next.size !== c.size || city.cash < next.price) return city;
    return {
      ...city,
      purchased: next.size,
      cash: city.cash - next.price,
      last: {
        owner,
        before: city.board,
        cost: next.price,
        purchased: city.purchased,
      },
    };
  }
  if (c.type === "day") return settle(advance(city, daily));
  if (c.type === "rate")
    return c.rate === city.rate
      ? city
      : {
          ...city,
          rate: c.rate,
          last: { owner, cost: 0, before: city.board, rate: city.rate },
        };
  if (c.type === "undo") {
    const last = city.last;
    if (!last || last.owner !== owner || city.cash + last.cost < 0) return city;
    if (last.ward) {
      const wards = (city.wards ?? []).filter((w) => w.id !== last.ward!.id);
      if (last.ward.old) wards.push(last.ward.old);
      if (!validWards(city, wards)) return city;
      return {
        ...city,
        wards: wards.sort((a, b) => a.id - b.id),
        last: undefined,
      };
    }
    // Retain daily progression of buildings that survived the action.
    const board = last.ids ? { ...city.board } : { ...last.before };
    for (const id of last.ids ?? []) delete board[id];
    Object.assign(board, last.before);
    for (const id in last.before)
      if (city.board[id])
        board[id] = {
          ...board[id],
          level: city.board[id].level,
          progress: city.board[id].progress,
          ...(city.board[id].price ? { price: city.board[id].price } : {}),
        };
    if (last.moved) {
      const [from, to] = last.moved;
      const dst = city.board[to];
      if (!dst || !board[from]) return city;
      board[from] = {
        ...board[from],
        level: dst.level,
        progress: dst.progress,
        ...(dst.price ? { price: dst.price } : {}),
      };
    }
    if (last.ids) {
      const space = {
        ...city,
        sides: last.sides ?? city.sides,
        purchased: last.purchased ?? city.purchased,
      };
      const used = new Set<string>();
      const prior = last.cuts
        ? ground({ ...city, cuts: last.cuts })
        : ground(city);
      const edit = last.cuts && city.cuts.at(-1);

      for (const p of Object.values(board)) {
        const cells = squares(p);
        for (const q of cells) {
          // Permanent boulevard tails extend beyond the playable area.
          const tail =
            city.localRates &&
            q.x === 10 &&
            p.kind === "road" &&
            !p.owner &&
            Math.abs(q.z) <= 116;
          if (used.has(key(q)) || (!tail && !fixed(q) && !inside(space, q)))
            return city;
          if (
            edit?.sculpt &&
            Math.abs(q.x - edit.x) <= 2 &&
            Math.abs(q.z - edit.z) <= 2
          )
            return city;
          if (
            last.before[key(p)] &&
            p.kind !== "bridge" &&
            tile(q.x, q.z, prior)?.water
          )
            return city;
          used.add(key(q));
        }
      }
      if (losesFrontage(city.board, board, owner)) return city;
      if (!validDecks(board) || !validAlignment(board)) return city;
      if (last.sides && !validWards(space, city.wards ?? [])) return city;
      if (last.sides && city.cuts.some((q) => !inside(space, q))) return city;
    }
    return {
      ...city,
      board,
      last: undefined,
      cuts: last.cuts ?? city.cuts,
      sides: last.sides ?? city.sides,
      purchased: last.purchased ?? city.purchased,
      rate: last.rate ?? city.rate,
      cash: city.cash + last.cost,
    };
  }
  const { board, cost, error, common } = plan(city, c, owner);
  if (!error && home(c.type) && !c.from) {
    const house = board[key(c.at)];
    house.family = identity(
      house,
      (city.seed ?? 0) ^ Math.imul(city.day, 65537),
    );
    house.arrived = city.day;
  }
  if (c.type === "grade" && !error)
    return {
      ...city,
      cash: city.cash - cost,
      cuts: [...city.cuts, stamp(c, ground(city))],
      last: { owner, cost, before: city.board, cuts: city.cuts },
    };
  return error
    ? city
    : {
        ...city,
        board,
        ...(common && city.estates
          ? {
              estates: {
                ...city.estates,
                purse: city.estates.purse - common,
              },
            }
          : {}),
        peak: Math.max(city.peak, activePopulation(board)),
        cash: city.cash - cost,
        last: { before: city.board, cost, owner },
      };
}

// Store inverse patches only. A foreign edit of the same cells forms an
// undo barrier, while independent edits remain reversible in either order.
export function execute(
  city: City,
  c: Parameters<typeof perform>[1],
  owner: string,
  daily?: Parameters<typeof advance>[1],
): City {
  const next = perform(city, c, owner, daily);
  if (next === city || city.singleUndo || c.type === "day") return next;
  const history = city.history ?? [];
  if (c.type === "undo") {
    const index = history.map((h) => h.owner).lastIndexOf(owner);
    const rest = history.filter((_, i) => i !== index);
    return {
      ...next,
      history: rest,
      last: rest
        .slice()
        .reverse()
        .find((h) => h.owner === owner),
    };
  }
  if (!next.last) return next;
  const before: Board = {},
    changed = new Set<string>();
  for (const id in city.board)
    if (city.board[id] !== next.board[id]) {
      before[id] = city.board[id];
      changed.add(id);
    }
  for (const id in next.board) if (!city.board[id]) changed.add(id);
  const last: Change = { ...next.last, before, ids: [...changed] };
  if ("from" in c && c.from)
    last.moved = [key(anchor(city.board, c.from)), key(c.at)];
  const rest: Change[] = [];
  const blocked = new Set<string>();
  let n = 0;
  for (let i = history.length - 1; i >= 0; i--) {
    const h = history[i];
    if (h.owner === owner) {
      if (++n >= 20) continue;
    } else if (
      h.ids?.some((id) => changed.has(id)) ||
      (h.sides && last.sides) ||
      (h.cuts && last.cuts) ||
      (h.purchased && last.purchased)
    )
      blocked.add(h.owner);
    if (!blocked.has(h.owner)) rest.push(h);
  }
  return { ...next, last, history: [...rest.reverse(), last] };
}
