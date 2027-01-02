import { motorPool, uploadInstances } from "./fleet-model.ts";
import { railNetwork, stepRail } from "./rail.ts";
import { rollingStock } from "./rail-model.ts";
import { lines, fleet, drive, platform } from "./transit.ts";
import { signals } from "./signals.ts";
import { advance, intersections } from "./traffic.ts";
const empty = new Map<Piece, Piece[]>();
import { position, distance } from "./alignment.ts";
import { roadSurface } from "./viaduct.ts";

import * as T from "three";
import type { Board, Piece } from "./city.ts";
import { connected, key } from "./network.ts";
import { links, exits, cycleExits, roadHeight, motion } from "./streets.ts";
import type { Outing } from "./routine.ts";
import { roads } from "./config.ts";
import type { Cuts } from "./world.ts";
type Trip = {
  from: Piece;
  to: Piece;
  t: number;
  bike?: boolean;
  bus?: ReturnType<typeof fleet>[number];
  walk: boolean;
  side: number;
  style: number;
  kind?: Outing["kind"];
  vehicle?: Outing["vehicle"];
  waiting?: boolean;
};
export function streetLife(scene: T.Scene) {
  let network = railNetwork({});
  const trains = rollingStock(scene);
  const lights = signals(scene);
  let nodes = new Map<Piece, Piece[]>();
  const freight = new WeakMap<Piece, number>();
  const models = new T.InstancedMesh(
    new T.BoxGeometry(),
    new T.MeshStandardMaterial(),
    2800,
  );
  const peopleMesh = new T.InstancedMesh(
    new T.SphereGeometry(0.5, 8, 6),
    new T.MeshStandardMaterial(),
    4096,
  );
  peopleMesh.frustumCulled = false;
  peopleMesh.count = 0;
  scene.add(peopleMesh);
  function body(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    c: string,
    tilt = 0,
  ) {
    if (peopleMesh.count >= peopleMesh.instanceMatrix.count) return;
    work
      .makeRotationZ(tilt)
      .scale(new T.Vector3(w, h, d))
      .setPosition(x, y, z)
      .premultiply(moving);
    peopleMesh.setMatrixAt(peopleMesh.count, work);
    peopleMesh.setColorAt(peopleMesh.count++, color.set(c));
  }
  function pedestrian(
    style: number,
    paint: string,
    now: number,
    waiting = false,
  ) {
    const phase = now * 0.009 + style * 2.2;
    const step = waiting ? 0 : Math.sin(phase);
    const rise = step * step * 0.004;
    const skin = ["#c58c6b", "#d3a388", "#a46b53", "#875947"][style % 4],
      pants = ["#263347", "#404448", "#71645a", "#202632", "#364858"][
        style % 5
      ],
      hair = ["#40352d", "#362e29", "#927249", "#241c18", "#726762"][style % 5];
    function limb(
      x: number,
      y: number,
      u: number,
      v: number,
      z: number,
      w: number,
      c: string,
    ) {
      body(
        (x + u) / 2,
        (y + v) / 2,
        z,
        w,
        Math.hypot(x - u, y - v) + w * 0.52,
        w,
        c,
        Math.atan2(u - x, y - v),
      );
    }
    body(0, 0.113 - rise, 0, 0.041, 0.037, 0.055, pants);
    body(0.002, 0.144 - rise, 0, 0.043, 0.074, 0.056, paint);
    body(0.004, 0.171 - rise, 0, 0.046, 0.044, 0.068, paint);
    body(0.005, 0.195 - rise, 0, 0.021, 0.028, 0.022, skin);
    body(0.007, 0.214 - rise, 0, 0.032, 0.039, 0.031, skin);
    body(0.003, 0.225 - rise, 0, 0.037, 0.024, 0.034, hair);
    if (style % 4 === 2)
      body(-0.013, 0.205 - rise, 0, 0.018, 0.042, 0.034, hair);
    if (style % 3 === 0)
      body(-0.022, 0.157 - rise, 0, 0.028, 0.063, 0.05, "#534d43");
    for (const side of [-1, 1]) {
      const swing = side * step,
        lift = waiting ? 0 : Math.max(0, Math.cos(phase) * side);
      const knee = 0.024 * swing + 0.018 * lift,
        ankle = 0.042 * swing - 0.011 * lift,
        y = 0.011 + 0.022 * lift;
      const z = side * 0.015;
      limb(0, 0.109 - rise, knee, 0.062 + 0.004 * lift, z, 0.026, pants);
      limb(knee, 0.062 + 0.004 * lift, ankle, y, z, 0.019, pants);
      body(
        ankle + 0.008,
        y - 0.003,
        z,
        0.038,
        0.015,
        0.02,
        style % 4 === 3 ? "#dfded6" : "#21232a",
        -0.29 * lift,
      );
      const elbow = -0.017 * swing - 0.005,
        hand = 0.013 - 0.034 * swing;
      limb(
        0.003,
        0.177 - rise,
        elbow,
        0.139 - rise,
        side * 0.034,
        0.019,
        paint,
      );
      limb(
        elbow,
        0.139 - rise,
        hand,
        0.105 + 0.011 * Math.abs(swing),
        side * 0.035,
        0.015,
        style % 2 ? paint : skin,
      );
      body(
        hand,
        0.101 + 0.011 * Math.abs(swing),
        side * 0.035,
        0.014,
        0.018,
        0.013,
        skin,
      );
    }
  }
  models.frustumCulled = false;
  models.count = 0;
  scene.add(models);
  let routes = lines({}),
    buses = fleet([]);
  const arrived = new Set<string>();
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
  function reset(
    b: Board,
    c: Cuts,
    outings: Outing[] = [],
    day = 1,
    simulationTime = performance.now(),
  ) {
    const nextNetwork = railNetwork(b);
    for (const r of nextNetwork.routes) {
      const old = network.routes.find(
        (o) => o.track === r.track && key(r.path[0]) === key(o.path[0]),
      );
      if (
        old &&
        old.path.length === r.path.length &&
        old.path.every((p, i) => key(p) === key(r.path[i]))
      ) {
        r.index = old.index;
        r.progress = old.progress;
        r.wait = old.wait;
      }
    }
    network = nextNetwork;
    trains.reset(network.routes.length);
    routes = lines(b);
    const next = fleet(routes);
    for (const bus of next) {
      const prev = buses.find((v) => v.line.id === bus.line.id);
      if (
        prev &&
        prev.line.calls.size === bus.line.calls.size &&
        prev.line.path.length === bus.line.path.length &&
        prev.line.path.every((p, i) => key(p) === key(bus.line.path[i])) &&
        [...prev.line.calls].every(
          ([i, p]) =>
            bus.line.calls.has(i) && key(bus.line.calls.get(i)!) === key(p),
        )
      ) {
        Object.assign(bus, {
          index: prev.index,
          t: prev.t,
          dwell: prev.dwell,
          onboard: prev.onboard,
          waiting: prev.waiting,
        });
      }
    }
    buses = next;
    if (lastDay !== day) {
      arrived.clear();
      missions.clear();
    }
    // Keep scheduled pedestrians on their current path when destinations change.
    if (lastDay === day) {
      const retained: Outing[] = [];
      for (const o of plans) {
        if (o.vehicle) continue;
        const path = o.path.map((p) => b[key(p)]);
        if (
          path.some(
            (p, i) => !p || (i > 0 && !links(b, path[i - 1]).includes(p)),
          )
        )
          continue;
        retained.push({ ...o, path });
      }
      const ids = new Set(retained.map((o) => o.house && key(o.house)));
      plans = [
        ...retained,
        ...outings.filter(
          (o) => o.vehicle || (o.house && !ids.has(key(o.house))),
        ),
      ].slice(0, 96);
    } else plans = outings;
    for (const a of plans)
      if (a.house && !departures.has(a.house))
        departures.set(a.house, simulationTime);
    if (lastDay !== day) {
      epoch = simulationTime;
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
    const previous = trips;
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
    // Preserve the actual edge and progress, even if the board was cloned.
    const seeds = trips;
    trips = [];
    const group = (t: Trip) => (t.walk ? 0 : t.bike ? 1 : 2);
    for (const kind of [0, 1, 2]) {
      const pool = seeds.filter((t) => group(t) === kind);
      const live: Trip[] = [];
      for (const old of previous) {
        if (group(old) !== kind) continue;
        const from = b[key(old.from)],
          to = b[key(old.to)];
        if (
          !from ||
          !to ||
          !reached.has(key(from)) ||
          !["road", "bridge"].includes(from.kind)
        )
          continue;
        const edges = old.walk
          ? links(b, from)
          : old.bike
            ? cycleExits(b, from)
            : exits(b, from);
        if (!edges.includes(to)) continue;
        live.push({ ...old, from, to });
      }
      const busy = new Set(live.map((t) => key(t.from)));
      for (const seed of pool) {
        if (live.length >= pool.length) break;
        if (!busy.has(key(seed.from))) live.push(seed);
      }
      trips.push(...live);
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
  const covers = new T.InstancedMesh(
    new T.ConeGeometry(0.172, 0.102, 8),
    new T.MeshStandardMaterial({ side: T.DoubleSide }),
    160,
  );
  const beams = new T.InstancedMesh(
    new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2),
    new T.MeshBasicMaterial({
      color: "#ffe695",
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
    }),
    320,
  );
  // Edge samples reach just past the quad, so clamp before taking a power.
  // Fade headlights with distance instead of painting solid bars on the road.
  beams.material.onBeforeCompile = (s) => {
    s.vertexShader =
      "varying vec2 beamUV;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\n beamUV=uv;",
      );
    s.fragmentShader =
      "varying vec2 beamUV;\n" +
      s.fragmentShader.replace(
        "#include <opaque_fragment>",
        "float side=abs(beamUV.y-.5)*2./(.35+.65*beamUV.x);\n diffuseColor.a*=pow(clamp(1.-beamUV.x,0.,1.),1.4)*pow(max(0.,1.-side),1.3);\n#include <opaque_fragment>",
      );
  };
  for (const mesh of [covers, beams]) {
    mesh.frustumCulled = false;
    mesh.count = 0;
    scene.add(mesh);
  }
  const fleetModels = motorPool(scene);
  function car(paint: string, type: number) {
    fleetModels.add(type, moving, paint);
    for (const s of [-1, 1]) {
      if (beams.material.opacity > 0.01 && beams.count < 320) {
        work
          .makeScale(0.95, 1, 0.34)
          .setPosition(0.66, 0.05, 0.045 * s)
          .premultiply(moving);
        beams.setMatrixAt(beams.count++, work);
      }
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

  const traffic = new Map<string, number>();
  const missions = new Map<string, number>();
  let last = 0;
  const bounds=new T.Sphere(new T.Vector3(),1);
  function update(now: number, rain = false, night = 0, view?:T.Frustum, far=false) {
    covers.count = beams.count = 0;
    beams.material.opacity = night * 0.48;
    const dt = Math.max(0, Math.min(0.18, (now - last) / 1000));
    last = now;
    lights.update(now);
    for (const r of network.routes) stepRail(r, dt);
    trains.update(network.routes, cuts);
    n = 0;
    fleetModels.reset();
    peopleMesh.count = 0;
    wheels.count = 0;
    // Visual commutes repeat independently of the tax clock.
    const phase = (Math.max(0, now - epoch) % 30000) / 30000;
    const scheduled: Trip[] = [];
    for (const bus of buses) {
      drive(bus, dt, now, nodes);
      const { path } = bus.line;
      scheduled.push({
        bus,
        kind: "stop",
        from: path[bus.index],
        to: path[(bus.index + 1) % path.length],
        walk: false,
        style: 0,
        side: 1,
        t: bus.t,
      });
    }
    plans.forEach((outing, i) => {
      const { path, kind, side, house, station } = outing;
      const evening = kind === "social",
        truck = kind === "truck";
      const start = (evening ? 0.61 : 0) + (i % 5) * 0.018;
      let progress =
        truck && house
          ? (now - departures.get(house)!) / Math.min(14000, path.length * 800)
          : (phase - start) / (evening ? 0.21 : kind === "stop" ? 0.19 : 0.33);
      if (outing.vehicle) {
        const id =
          outing.vehicle +
          "-" +
          key(path[0]) +
          "-" +
          key(path[path.length - 1]);
        const n = path.length - 1,
          previous = missions.get(id) ?? 0,
          i = Math.min(n - 1, Math.floor(previous));
        if (previous >= n) return;
        const next =
          i +
          advance(path[i], path[i + 1], previous - i, dt * 0.86, now, nodes);
        missions.set(id, next);
        progress = next / n;
      }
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
      if (station && progress >= 1) {
        const bus = buses.find((v) => v.line.id === station.bus);
        if (bus) {
          const rider = outing.rider ?? String(i);
          if (!arrived.has(rider)) {
            const id = key(station);
            bus.waiting.set(id, Math.min(18, (bus.waiting.get(id) ?? 0) + 1));
            arrived.add(rider);
          }
          return;
        }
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
        vehicle: outing.vehicle,
        style: i,
        side,
        kind,
        t: pos - j,
        waiting: progress >= 1,
      });
    });
    traffic.clear();
    const headway = new Map<Piece, Map<Piece, number[]>>();
    for (const v of trips)
      if (!v.walk && !v.bike) {
        let lanes = headway.get(v.from);
        if (!lanes) {
          lanes = new Map();
          headway.set(v.from, lanes);
        }
        if (!lanes.has(v.to)) lanes.set(v.to, []);
        lanes.get(v.to)!.push(v.t);
      }
    for (const trip of [...trips, ...scheduled]) {
      const { walk, style, bike } = trip;
      if (!trip.kind) {
        const before = trip.t;
        trip.t = advance(
          trip.from,
          trip.to,
          trip.t,
          (dt * (bike ? 0.72 : walk ? 0.31 : 0.99 + (style % 4) * 0.11)) /
            Math.max(0.5, distance(position(trip.from), position(trip.to))),
          now,
          walk || bike ? empty : nodes,
        );
        if (!walk && !bike)
          for (const ahead of headway.get(trip.from)?.get(trip.to) ?? [])
            if (ahead > before)
              trip.t = Math.max(before, Math.min(trip.t, ahead - 0.39));
      }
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
          const lane = board["20,0"]?.spoke ? 0 : -1;
          const start = board["20," + lane], next = board["19," + lane];
          if (start?.kind !== "road" || next?.kind !== "road") continue;
          trip.from = start;
          trip.to = next;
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
      if (!walk && !bike) {
        const id = key(t < 0.5 ? from : to);
        traffic.set(id, (traffic.get(id) ?? 0) + 1);
      }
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
              : from.kind === "road" && (!from.road || from.road === "street")
                ? 0.094
                : 0.13;
      const fade =
        trip.waiting ||
        walk ||
        bike ||
        from.road === "median" ||
        to.road === "median" ||
        links(board, t < 0.5 ? from : to).length <= 2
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
      // Movement, headway and traffic counts stay independent of visibility.
      if(view){
        bounds.center.set(x,h+.12,z);
        if(!view.intersectsSphere(bounds))continue;
      }
      const pitch = far ? 0 : Math.atan2(
        surface(x + dx * 0.15, z + dz * 0.15) -
          surface(x - dx * 0.15, z - dz * 0.15),
        0.3,
      );
      moving
        .makeRotationY(-Math.atan2(dz, dx))
        .multiply(new T.Matrix4().makeRotationZ(pitch))
        .setPosition(x, h, z);
      const paint = [
        "#c8c5b7",
        "#7f302a",
        "#38546d",
        "#fff3d5",
        "#727a81",
        "#49525a",
      ][style % 6];
      if(far && !trip.bus && !trip.vehicle && trip.kind!=="truck"){
        if(walk||bike){
          cube(0,.072,0,.057,.135,.059,paint);
          cube(0,.161,0,.05,.05,.05,"#edbc91");
          if(bike)cube(0,.04,0,.2,.045,.035,"#313942");
          if(rain&&walk)cube(0,.2,0,.145,.024,.145,"#ed9354");
        }else{
          cube(0,.052,0,.29,.077,.132,paint);
          cube(-.015,.108,0,.157,.043,.116,"#374853");
          if(night>.25)cube(.146,.062,0,.009,.022,.108,"#ffefad");
        }
        continue;
      }
      if (trip.bus) {
        moving.scale(new T.Vector3(1, 1, 0.8));
        const bus = trip.bus,
          c = bus.line.color;
        // The line colour paints the body; passengers show behind the glass.
        moving.scale(new T.Vector3(0.84, 1.2, 1.28));
        fleetModels.add(5, moving, c);
        for (const s of [-1, 1])
          for (let j = 0; j < Math.min(6, bus.onboard); j++)
            cube(-0.27 + j * 0.088, 0.125, s * 0.0805, 0.03, 0.03, 0.004, "#ffd3a6");
        continue;
      }
      if (bike) {
        bicycle(paint, now * 0.013 + style);
        continue;
      }
      if (walk) {
        moving.scale(new T.Vector3(0.55, 0.67, 0.53));
        if (trip.kind === "student") {
          moving.scale(new T.Vector3(0.81, 0.81, 0.81));
          cube(-0.04, 0.14, 0, 0.046, 0.09, 0.084, "#eeac37");
        }
        if (rain && covers.count < 160) {
          cube(0.055, 0.252, 0.044, 0.01, 0.238, 0.01, "#493e3d");
          work.makeTranslation(0.054, 0.361, 0.044).premultiply(moving);
          covers.setMatrixAt(covers.count, work);
          covers.setColorAt(
            covers.count++,
            color.set(["#f56c4b", "#ffbf32", "#25a1bb", "#9055b4"][style % 4]),
          );
        }
        pedestrian(style, paint, now, trip.waiting);
      } else {
        moving.scale(new T.Vector3(0.83, 0.83, 0.79));
        if (trip.vehicle && trip.vehicle !== "police") {
          const refuse = trip.vehicle === "refuse",
            fire = trip.vehicle === "fire";
          car(refuse ? "#276958" : fire ? "#bb3431" : "#e39d40", 3);
          cube(
            0.106,
            0.195,
            0,
            0.032,
            0.017,
            0.105,
            refuse ? "#efb13d" : "#3773aa",
          );
          if (fire)
            for (const s of [-1, 1])
              cube(-0.098, 0.22, 0.043 * s, 0.268, 0.012, 0.01, "#7d898f");
        } else if (trip.vehicle === "police") {
          car("#d6dde1", 1);
          cube(-0.023, 0.08, 0, 0.269, 0.019, 0.178, "#26538b");
          cube(0.011, 0.172, 0, 0.032, 0.016, 0.102, "#33658f");
        } else if (trip.kind === "truck") {
          car(
            ["#456475", "#c8c8c0", "#567462", "#a98455", "#7f4142"][style % 5],
            3,
          );
        } else car(paint, [0, 2, 1, 0, 4, 2, 0][style % 7]);
      }
    }
    for (const bus of buses)
      for (const station of bus.line.stations) {
        if(view){
          bounds.center.set(station.x,roadHeight(station.x,station.z,cuts),station.z);
          if(!view.intersectsSphere(bounds))continue;
        }
        const q = platform(board, station, station.turn)!;
        const w = Math.min(4, bus.waiting.get(key(station)) ?? 0);
        for (let i = 0; i < w; i++) {
          const r = i * 0.136 - 0.21,
            dx = q.x - station.x,
            dz = q.z - station.z;
          const x = station.x + dx * 0.32 + dz * r,
            z = station.z + dz * 0.32 - dx * r;
          moving
            .makeRotationY(Math.atan2(dx, dz))
            .setPosition(x, roadHeight(x, z, cuts), z);
          moving.scale(new T.Vector3(0.55, 0.67, 0.53));
          if(far) cube(0,.13,0,.1,.26,.1,bus.line.color);
          else pedestrian(i, i % 2 ? "#ca9754" : bus.line.color, now, true);
        }
      }
    fleetModels.finish();
    models.count = n;
    for (const mesh of [covers, beams, peopleMesh, wheels, models])
      uploadInstances(mesh);
  }
  return {
    flow: () => traffic,
    positions: () => trips.map((t) => [key(t.from), key(t.to), t.t, t.style]),
    reset,
    update,
    rail: () => network,
    buses: () => buses,
    routes: () => routes,
  };
}
