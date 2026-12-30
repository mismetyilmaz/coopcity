import { signals } from "./signals.ts";
import { advance, intersections } from "./traffic.ts";
const empty = new Map<Piece, Piece[]>();
import { position, distance } from "./alignment.ts";
import { roadSurface } from "./viaduct.ts";
import { freewayCars } from "./highway.ts";
import * as T from "three";
import type { Board, Piece } from "./city.ts";
import { connected, key } from "./network.ts";
import { links, exits, cycleExits, roadHeight, motion } from "./streets.ts";
import type { Outing } from "./routine.ts";
import { config, roads } from "./config.ts";
import type { Cuts } from "./world.ts";
type Trip = {
  from: Piece;
  to: Piece;
  t: number;
  bike?: boolean;
  walk: boolean;
  side: number;
  style: number;
  kind?: Outing["kind"];
  waiting?: boolean;
};
export function streetLife(scene: T.Scene) {
  const lights = signals(scene);
  let nodes = new Map<Piece, Piece[]>();
  const freight = new WeakMap<Piece, number>();
  const models = new T.InstancedMesh(
    new T.BoxGeometry(),
    new T.MeshStandardMaterial(),
    2800,
  );
  models.frustumCulled = false;
  models.count = 0;
  scene.add(models);
  let trips: Trip[] = [],
    board: Board = {},
    cuts: Cuts = [];
  const moving = new T.Matrix4(),
    work = new T.Matrix4(),
    color = new T.Color();
  const departures = new WeakMap<Piece, number>();
  let plans: Outing[] = [],
    epoch = 0,
    lastDay = -1;
  function reset(b: Board, c: Cuts, outings: Outing[], day: number) {
    plans = outings;
    for (const a of plans)
      if (a.house && !departures.has(a.house))
        departures.set(a.house, performance.now());
    if (lastDay !== day) {
      epoch = performance.now();
      lastDay = day;
    }
    board = b;
    cuts = c;
    const reached = connected(b),
      drivable = connected(b, true);
    const paths = Object.values(b).filter(
      (p) => p.kind === "road" && reached.has(key(p)) && links(b, p).length,
    );
    const central = paths.sort(
      (a, b) => a.x * a.x + a.z * a.z - b.x * b.x - b.z * b.z,
    );
    nodes = intersections(b, central);
    lights.reset(nodes, c);
    trips = [];
    for (const walk of [false, true]) {
      let i = 0;
      for (const p of central) {
        if (!walk && !drivable.has(key(p))) continue;
        const options = walk ? links(board, p) : exits(board, p);
        if (!options.length || i++ % (walk ? 2 : 4)) continue;
        trips.push({
          from: p,
          to: options[0],
          walk,
          t: 0.16 + (i % 4) * 0.15,
          side: i % 3 === 1 ? 1 : -1,
          style: i,
        });
        if (trips.length >= (walk ? 64 : 24)) break;
      }
    }
    let index = 0;
    for (const p of central) {
      if (p.road !== "cycle") continue;
      const choices = cycleExits(b, p);
      if (!choices.length || index++ % 4) continue;
      trips.push({
        from: p,
        to: choices[0],
        bike: true,
        walk: false,
        style: index,
        side: 1,
        t: 0.27,
      });
      if (index >= 61) break;
    }
  }
  let n = 0;
  function cube(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    c: string,
    tilt = 0,
  ) {
    if (n >= models.instanceMatrix.count) return;
    work
      .makeRotationZ(tilt)
      .scale(new T.Vector3(w, h, d))
      .setPosition(x, y, z)
      .premultiply(moving);
    models.setMatrixAt(n, work);
    models.setColorAt(n++, color.set(c));
  }
  function car(paint: string) {
    cube(0, 0.064, 0, 0.378, 0.082, 0.171, paint);
    cube(-0.021, 0.129, 0, 0.217, 0.069, 0.153, "#2f444e");
    cube(-0.022, 0.168, 0, 0.19, 0.016, 0.154, paint);
    for (const s of [-1, 1]) {
      for (const f of [-1, 1])
        cube(0.115 * f, 0.039, s * 0.083, 0.069, 0.068, 0.022, "#242932");
      cube(0.19, 0.071, 0.052 * s, 0.01, 0.027, 0.04, "#fff4b4");
      cube(-0.19, 0.071, 0.052 * s, 0.01, 0.024, 0.046, "#a51619");
    }
  }
  const wheels = new T.InstancedMesh(
    new T.TorusGeometry(0.051, 0.008, 5, 14),
    new T.MeshStandardMaterial({ color: "#273440" }),
    32,
  );
  wheels.count = 0;
  wheels.frustumCulled = false;
  scene.add(wheels);
  function bicycle(paint: string, phase: number) {
    const frame = "#ffc05a";
    function rod(
      x: number,
      y: number,
      a: number,
      b: number,
      z: number,
      w: number,
      c: string,
    ) {
      cube(
        (x + a) / 2,
        (y + b) / 2,
        z,
        Math.hypot(a - x, b - y),
        w,
        w,
        c,
        Math.atan2(b - y, a - x),
      );
    }
    for (const side of [-1, 1]) {
      const x = 0.096 * side;
      wheels.setMatrixAt(
        wheels.count++,
        work.makeRotationZ(phase).setPosition(x, 0.059, 0).premultiply(moving),
      );
      cube(x, 0.059, 0, 0.091, 0.004, 0.004, "#d8e9df", phase);
      cube(x, 0.059, 0, 0.091, 0.004, 0.004, "#d8e9df", phase + Math.PI / 2);
      rod(x, 0.059, -0.013, 0.062, 0, 0.01, frame);
    }
    rod(-0.096, 0.059, -0.036, 0.143, 0, 0.011, frame);
    rod(-0.036, 0.143, -0.013, 0.062, 0, 0.011, frame);
    rod(-0.036, 0.129, 0.067, 0.132, 0, 0.012, frame);
    rod(0.096, 0.059, 0.063, 0.176, 0, 0.012, "#344554");
    cube(0.063, 0.176, 0, 0.021, 0.013, 0.096, "#344554");
    cube(-0.034, 0.146, 0, 0.054, 0.013, 0.036, "#4b4143");
    cube(-0.014, 0.199, 0, 0.069, 0.113, 0.082, paint, -0.34);
    cube(0.015, 0.274, 0, 0.063, 0.064, 0.06, "#ffcf98");
    cube(0.014, 0.303, 0, 0.087, 0.036, 0.076, "#fce6ae");
    for (const side of [-1, 1]) {
      const x = -0.01 + side * 0.031 * Math.cos(phase),
        y = 0.071 + side * 0.031 * Math.sin(phase);
      const kx = 0.021 + (y - 0.071) * 0.55,
        ky = 0.125 + side * 0.016 * Math.sin(phase);
      rod(-0.034, 0.165, kx, ky, 0.027 * side, 0.027, "#354868");
      rod(kx, ky, x, y, 0.027 * side, 0.021, "#354868");
      cube(x + 0.008, y, 0.027 * side, 0.035, 0.013, 0.023, "#fff6e5");
      rod(0.008, 0.226, 0.063, 0.176, 0.038 * side, 0.02, paint);
    }
  }

  let last = 0;
  function update(now: number) {
    const dt = Math.min(0.18, (now - last) / 1000);
    last = now;
    lights.update(now);
    n = 0;
    wheels.count = 0;
    const phase = Math.min(
      1,
      Math.max(0, (now - epoch) / (config.daySeconds * 1000)),
    );
    const scheduled: Trip[] = [];
    plans.forEach(({ path, kind, side, house }, i) => {
      const evening = kind === "social",
        truck = kind === "truck";
      const start = (evening ? 0.61 : 0) + (i % 5) * 0.018;
      let progress =
        truck && house
          ? (now - departures.get(house)!) / Math.min(14000, path.length * 800)
          : (phase - start) / (evening ? 0.21 : kind === "stop" ? 0.19 : 0.33);
      if (truck && house && nodes.size) {
        const n = path.length - 1,
          old = freight.get(house) ?? 0,
          j = Math.min(n - 1, Math.floor(old));
        if (old >= n) return;
        const next =
          j +
          advance(
            path[j],
            path[j + 1],
            old - j,
            Math.min(0.3, (dt * n) / Math.min(14, path.length * 0.8)),
            now,
            nodes,
          );
        freight.set(house, next);
        progress = next / n;
      }
      if (progress < 0 || progress > (truck ? 1 : kind === "stop" ? 2.5 : 1.4))
        return;
      const n = path.length - 1,
        pos = Math.min(1, progress) * n;
      const j = Math.min(n - 1, Math.floor(pos));
      scheduled.push({
        from: path[j],
        to: path[j + 1],
        walk: !truck,
        style: i,
        side,
        kind,
        t: pos - j,
        waiting: progress >= 1,
      });
    });
    for (const trip of [...trips, ...scheduled]) {
      const { walk, style, bike } = trip;
      if (!trip.kind)
        trip.t = advance(
          trip.from,
          trip.to,
          trip.t,
          (dt * (bike ? 0.72 : walk ? 0.31 : 0.99 + (style % 4) * 0.11)) /
            Math.max(0.5, distance(position(trip.from), position(trip.to))),
          now,
          walk || bike ? empty : nodes,
        );
      if (!trip.kind && trip.t >= 1) {
        const from = trip.to,
          choices = bike
            ? cycleExits(board, from, trip.from)
            : walk
              ? links(board, from)
              : exits(board, from);
        const ahead = choices.filter((q) => q !== trip.from);
        if (choices.length === 0) {
          if (bike) {
            trip.to = trip.from;
            trip.from = from;
            trip.t -= 1;
            continue;
          }
          const start = Object.values(board).find(
            (q) => q.x === 20 && q.z === -1,
          );
          if (!start) continue;
          trip.from = start;
          trip.to = board["19,-1"];
          trip.t = 0;
        } else {
          trip.from = from;
          trip.to = ahead.length
            ? ahead[Math.floor(Math.random() * ahead.length)]
            : choices[0];
          trip.t -= 1;
        }
      }
      const { from, to, t } = trip;
      const path = motion(board, from, to, t),
        { dx, dz } = path;
      const spec = roads[from.road ?? "street"];
      const side = bike
        ? 0.112
        : walk
          ? trip.side *
            (from.kind === "bridge"
              ? 0.316
              : from.road === "walkway"
                ? 0.095
                : from.road === "cycle"
                  ? 0.238
                  : spec.width / 2 + 0.024)
          : spec.one
            ? spec.lanes === 1
              ? 0
              : trip.side * 0.14
            : from.road === "median" || to.road === "median"
              ? 0.18
              : 0.13;
      const fade =
        trip.waiting || bike || from.road === "median" || to.road === "median"
          ? 1
          : Math.min(1, 0.48 + Math.min(t, 1 - t) * 3);
      const x = path.x - dz * side * fade,
        z = path.z + dx * side * fade;
      const deck = from.deck ?? to.deck;
      const surface = (a: number, b: number) =>
        deck ? roadSurface(deck, a, b, cuts) + 0.057 : roadHeight(a, b, cuts);
      const h =
        surface(x, z) +
        (walk ? 0.021 : 0) +
        (from.kind === "bridge" || to.kind === "bridge" ? 0.025 : 0);
      const pitch = Math.atan2(
        surface(x + dx * 0.15, z + dz * 0.15) -
          surface(x - dx * 0.15, z - dz * 0.15),
        0.3,
      );
      moving
        .makeRotationY(-Math.atan2(dz, dx))
        .multiply(new T.Matrix4().makeRotationZ(pitch))
        .setPosition(x, h, z);
      const paint = [
        "#ef9a38",
        "#d34c38",
        "#5383ad",
        "#fff3d5",
        "#438576",
        "#9c6789",
      ][style % 6];
      if (bike) {
        bicycle(paint, now * 0.013 + style);
        continue;
      }
      if (walk) {
        if (trip.kind === "student") {
          moving.scale(new T.Vector3(0.81, 0.81, 0.81));
          cube(-0.04, 0.14, 0, 0.046, 0.09, 0.084, "#eeac37");
        }
        const stride = trip.waiting ? 0 : Math.sin(now * 0.008 + style) * 0.48;
        cube(0, 0.132, 0, 0.055, 0.087, 0.078, paint);
        cube(0, 0.201, 0, 0.057, 0.061, 0.056, "#e2a276");
        cube(-0.008, 0.23, 0, 0.068, 0.026, 0.064, "#573928");
        for (const s of [-1, 1]) {
          cube(0, 0.056, 0.019 * s, 0.027, 0.096, 0.029, "#334558", s * stride);
          cube(0, 0.132, 0.05 * s, 0.023, 0.076, 0.02, paint, -s * stride);
        }
      } else {
        car(paint);
        if (trip.kind === "truck") {
          cube(-0.065, 0.175, 0, 0.29, 0.226, 0.207, "#ffedcc");
          cube(-0.065, 0.19, 0, 0.293, 0.048, 0.21, "#398770");
          cube(0.143, 0.14, 0, 0.13, 0.087, 0.18, "#388877");
        }
      }
    }
    freewayCars(now, (p, d, style) => {
      moving
        .makeRotationY(-Math.atan2(d.z, d.x))
        .multiply(new T.Matrix4().makeRotationZ(Math.asin(d.y)))
        .setPosition(p);
      car(["#e75539", "#ffeabf", "#5992a6", "#ece5d1", "#e2a443"][style % 5]);
    });
    wheels.instanceMatrix.needsUpdate = true;
    models.count = n;
    models.instanceMatrix.needsUpdate = true;
    if (models.instanceColor) models.instanceColor.needsUpdate = true;
  }
  return { reset, update };
}
