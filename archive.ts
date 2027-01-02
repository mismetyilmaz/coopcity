import { restoreZones } from "./zoning.ts";
import { restoreGrid } from "./infrastructure.ts";
import { localStory, validStory } from "./story.ts";
import { validAlignment } from "./alignment.ts";
import { validDecks } from "./viaduct.ts";
import { validWards, type Ward } from "./wards.ts";
import { decorCost, landCost } from "./config.ts";
import type { Stamp } from "./world.ts";
import { building, config, roads } from "./config.ts";
import {
  fresh,
  inside,
  key,
  type Point,
  type Piece,
  type City,
} from "./city.ts";
import { normalizeName } from "./names.ts";
import { entrance, fixed } from "./network.ts";
import { squares, sizes } from "./plots.ts";
import { start } from "./world.ts";
import type { Save } from "./menu.ts";

export const fileLimit = 8 * 1024 * 1024;
function valid(test: unknown): asserts test {
  if (!test) throw Error("invalid");
}
const int = (v: number, min = 0, max = Number.MAX_SAFE_INTEGER) =>
  Number.isSafeInteger(v) && v >= min && v <= max;
const point = (p: Point) =>
  int(p.x, -1000000, 1000000) && int(p.z, -1000000, 1000000);
export function portable(save: Save) {
  const {
    gov,
    specialties,
    pacts,
    pactSerial,
    contributors,
    attempts,
    nextAttempt,
    competition,
    localRates,
    estates,
    history,
    last,
    singleUndo,
    ...city
  } = save.city;
  const board = Object.fromEntries(
    Object.entries(city.board).map(
      ([
        id,
        { town, signature, incident, price, owner, contracts, by, ...piece },
      ]) => [
        id,
        town === "office" ? { ...piece, plot: undefined, paid: decorCost.fountain } : piece,
      ],
    ),
  );
  const soloSides = { ...city.sides! };
  if (city.radial)
    for (const p of Object.values(city.board)) {
      soloSides.west = Math.max(14, soloSides.west, -p.x);
      soloSides.east = Math.max(14, soloSides.east, p.x);
      soloSides.north = Math.max(14, soloSides.north, -p.z);
      soloSides.south = Math.max(14, soloSides.south, p.z);
    }
  return JSON.stringify({
    format: "ciykent",
    version: 1,
    title: save.title,
    city: {
      ...city,
      radial: city.radial || city.cuts[0]?.hub || undefined,
      // The shared boulevard extends past the playable limits. Include its
      // ends and the minimum solo bounds when converting a room to a save.
      ...(city.boulevard && city.sides
        ? {
            boulevard: undefined,
            sides: city.radial
              ? soloSides
              : {
                  ...city.sides,
                  west: Math.max(14, city.sides.west),
                  north: Math.max(116, city.sides.north),
                  south: Math.max(116, city.sides.south),
                },
          }
        : {}),
      story: city.story ? localStory(city.story) : undefined,
      wards: city.wards?.map(({ owner, ...w }) => w),
      seed: city.seed ?? 0,
      board,
    },
    camera: { ...save.camera, selected: null },
  });
}
// Only world state crosses the file boundary. Never import wallets, membership or commands.
export function restore(raw: string): Save {
  valid(raw.length <= fileLimit);
  const { format, version, title, city: c, camera: v } = JSON.parse(raw);
  valid(
    format === "ciykent" &&
      version === 1 &&
      title &&
      normalizeName(title) === title,
  );
  valid(
    int(c.seed, 0, 4294967295) &&
      int(c.cash) &&
      int(c.day, 1) &&
      int(c.peak) &&
      int(c.purchased) &&
      typeof c.rate === "string" &&
      Object.hasOwn(config.rates, c.rate),
  );
  valid(
    typeof c.board === "object" &&
      !Array.isArray(c.board) &&
      Array.isArray(c.cuts),
  );
  const city: City = {
    ...fresh(c.seed),
    cash: c.cash,
    day: c.day,
    rate: c.rate,
    peak: c.peak,
    purchased: c.purchased,
    districts: !!c.districts,
    jobs: true,
    production: true,
    ...(c.sandbox === true ? { sandbox: true } : {}),
    routes: !!c.routes,
  };
  if (c.story !== undefined) {
    valid(validStory(c.story, c.day));
    city.story = localStory(c.story);
  }
  for (const side of ["west", "east", "north", "south"] as const) {
    valid(int(c.sides[side], 14, 1000000));
    city.sides![side] = c.sides[side];
  }
  if (c.wards !== undefined) {
    valid(Array.isArray(c.wards) && validWards(city, c.wards));
    city.wards = (c.wards as Ward[]).map(({ id, name, color, cells }) => ({
      id,
      name,
      color,
      cells,
      owner: "local",
    }));
    city.wardSerial = city.wards.reduce((v, w) => Math.max(v, w.id), 0);
  }
  city.cuts = c.cuts.map((p: Stamp) => {
    valid(point(p) && inside(city, p));
    if (p.sculpt !== undefined) {
      valid(
        typeof p.sculpt === "string" &&
          Object.hasOwn(landCost, p.sculpt) &&
          typeof p.target === "number" &&
          p.target >= 0 &&
          p.target <= 4,
      );
      return { x: p.x, z: p.z, sculpt: p.sculpt, target: p.target };
    }
    return {
      x: p.x,
      z: p.z,
      ...(c.radial === true && p.hub && p.x === 10 && p.z === 0
        ? { hub: true, openRivers:p.openRivers===true, capacity: Number.isInteger(p.capacity) && p.capacity!>=2 && p.capacity!<=8 ? p.capacity : 8 }
        : {}),
    };
  });
  if(city.cuts[0]?.hub)city.capacity=city.cuts[0].capacity;
  const used = new Set<string>();
  city.board = {};
  for (const [id, p] of Object.entries(c.board as Record<string, Piece>)) {
    valid(
      point(p) &&
        key(p) === id &&
        typeof p.kind === "string" &&
        (building(p.kind) ||
          (p.kind === "decor" &&
            typeof p.decor === "string" &&
            Object.hasOwn(decorCost, p.decor) &&
            p.paid === decorCost[p.decor]) ||
          p.kind === "road" ||
          p.kind === "bridge"),
    );
    valid(
      (p.stopOrder === undefined || int(p.stopOrder, 1, 1000000000)) &&
        (p.bus === undefined || (p.decor === "stop" && int(p.bus, 1, 4))) &&
        int(p.turn, 0, 3) &&
        (p.family === undefined || int(p.family, 0, 4294967295)) &&
        (p.arrived === undefined || int(p.arrived)) &&
        int(p.level, 1, 3) &&
        int(p.progress) &&
        p.owner === undefined,
    );
    valid(p.paid === undefined || int(p.paid, 0, 1000000));
    valid(
      p.road === undefined ||
        (typeof p.road === "string" && Object.hasOwn(roads, p.road)),
    );
    valid(p.dir === undefined || int(p.dir, 0, 3));
    valid(p.axis === undefined || p.axis === "x" || p.axis === "z");
    if (p.spoke !== undefined || p.hubRing !== undefined) {
      valid(
        c.radial === true &&
          p.kind === "road" &&
          p.spoke === true &&
          (p.hubRing === undefined || p.hubRing === true),
      );
    }
    valid(p.round === undefined || typeof p.round === "boolean");
    valid(
      p.ports === undefined ||
        (Array.isArray(p.ports) &&
          p.ports.length <= 8 &&
          p.ports.every(
            (s) => typeof s === "string" && /^-?\d+,-?\d+$/.test(s),
          )),
    );
    if (p.names !== undefined)
      valid(
        !Array.isArray(p.names) &&
          typeof p.names === "object" &&
          Object.entries(p.names).every(
            ([k, s]) =>
              ["x", "z", "place"].includes(k) && normalizeName(s) === s && !!s,
          ),
      );
    if (p.plot !== undefined) {
      valid(building(p.kind) && point(p.plot));
      const [w, d] = sizes[p.kind],
        a = p.plot;
      valid((a.w === w && a.d === d) || (a.d === w && a.w === d));
      valid(squares(p).some((q) => key(q) === id));
    }
    for (const q of squares(p)) {
      valid(
        !used.has(key(q)) &&
          (c.radial !== true && fixed(q) ? p.kind === "road" : inside(city, q)),
      );
      used.add(key(q));
    }
    valid(
      p.span === undefined ||
        (!!p.span && point(p.span) && inside(city, p.span)),
    );
    valid(p.signature === undefined && p.town === undefined);
    city.board[id] = p;
  }
  if (c.zones) city.zones = restoreZones(city, c.zones);
  if (c.grid) city.grid = restoreGrid(c.grid, city.board);
  valid(validDecks(city.board) && validAlignment(city.board));
  if (c.radial === true) {
    valid(city.board["20,0"]?.spoke && city.cuts[0]?.hub);
  } else for (const id in entrance()) valid(city.board[id]?.kind === "road");
  valid(
    [v.x, v.z, v.angle, v.scale].every(Number.isFinite) &&
      Math.abs(v.x) <= 1000100 &&
      Math.abs(v.z) <= 1000100 &&
      v.scale >= 0.42 &&
      v.scale <= 3,
  );
  return {
    title,
    city,
    camera: { ...start, x: v.x, z: v.z, angle: v.angle, scale: v.scale },
  };
}
type Snapshot = { time: number; save: Save };
export function snapshots(): Snapshot[] {
  try {
    const a = JSON.parse(localStorage.getItem("history50") ?? "[]");
    return Array.isArray(a)
      ? a.filter((x) => x?.save?.city?.board).slice(0, 5)
      : [];
  } catch {
    return [];
  }
}
export function checkpoint(save: Save) {
  const list = snapshots();
  const data = JSON.stringify(save);
  if (list[0] && JSON.stringify(list[0].save) === data) return;
  const next = [{ time: Date.now(), save }, ...list].slice(0, 5);
  while (next.length) {
    try {
      localStorage.setItem("history50", JSON.stringify(next));
      return;
    } catch {
      next.pop();
    }
  }
  throw Error("storage");
}
export function download(save: Save) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([portable(save)], { type: "application/json" }),
  );
  a.download = "Ciykent-" + save.city.day + "-" + Date.now() + ".json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}

// Reserve the newest backup on replacement. Drop oldest snapshots first if storage fills.
export function writeCurrent(save: Save, protect = false) {
  const data = JSON.stringify(save);
  const old = snapshots();
  for (;;) {
    try {
      localStorage.setItem("solo45", data);
      return;
    } catch {
      if (old.length <= (protect ? 1 : 0)) throw Error("storage");
      old.pop();
      localStorage.setItem("history50", JSON.stringify(old));
    }
  }
}
