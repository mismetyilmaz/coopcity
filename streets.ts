import { position, distance, sampleEdge, smoothPoint } from "./alignment.ts";
import { rampLinks } from "./viaduct.ts";
import { roads, carFree } from "./config.ts";
import { key, joined, fixed, neighbors } from "./network.ts";
import { waterDistance, elevation, type Cuts } from "./world.ts";
import type { Board, Point, Piece } from "./city.ts";
export const directions = [
  [1, 0],
  [0, 1],
  [-1, 0],
  [0, -1],
];
export const cycleColor = "#268f94",
  walkColor = "#dbb68a";
export const asphaltColor = "#45484a";
export const roadHeight = (x: number, z: number, cuts: Cuts) =>
  Math.max(0, elevation(x, z, cuts)) + 0.057;
// Keep the original road ports, including diagonal connections across water.
export function riverSpan(p:Piece,cuts:Cuts){
  const a=position(p);
  return !!p.spoke && !!cuts[0]?.openRivers && waterDistance(a.x,a.z,cuts)<1.95;
}
export function links(board: Board, p: Piece) {
  if (p.deck) return rampLinks(board, p);
  return neighbors(board, p)
    .map((q) => board[key(q)])
    .filter(
      (q) =>
        q &&
        (q.kind === "bridge" || q.kind === "road") &&
        !(
          !p.ports &&
          !q.ports &&
          roads[p.road ?? "street"].one &&
          roads[q.road ?? "street"].one &&
          (p.dir ?? 0) % 2 === (q.dir ?? 0) % 2 &&
          ((p.dir ?? 0) % 2 === 0 ? p.x === q.x : p.z === q.z)
        ) &&
        joined(p, q) &&
        (p.z === q.z || !(fixed(p) && fixed(q))),
    )
    .concat(rampLinks(board, p));
}
// A cycleway may continue straight through a single shared crossing.
export function cycleExits(board: Board, p: Piece, previous?: Piece) {
  const next = links(board, p);
  if (p.road !== "cycle")
    return previous
      ? next.filter(
          (q) =>
            q.road === "cycle" &&
            q.x === 2 * p.x - previous.x &&
            q.z === 2 * p.z - previous.z,
        )
      : [];
  return next.filter(
    (q) =>
      q.road === "cycle" ||
      (!q.circle &&
        !q.span &&
        !q.trace &&
        q.kind === "road" &&
        links(board, q).some(
          (r) =>
            r.road === "cycle" &&
            r.x === 2 * q.x - p.x &&
            r.z === 2 * q.z - p.z,
        )),
  );
}
export function exits(board: Board, p: Piece) {
  if (carFree(p.road)) return [];
  return links(board, p).filter((q) => {
    if (carFree(q.road)) return false;
    if(p.hubRing && q.hubRing)
      return (p.x-10)*q.z-p.z*(q.x-10)<0;
    if (p.circle && q.circle)
      return (
        (p.x - p.circle.x) * (q.z - p.circle.z) -
          (p.z - p.circle.z) * (q.x - p.circle.x) <
        0
      );
    const i = directions.findIndex(
      ([x, z]) => q.x === x + p.x && q.z === z + p.z,
    );
    if (i === -1 && (p.trace || q.trace)) {
      const dx = q.x - p.x,
        dz = q.z - p.z;
      const pointsForward = (r: Piece) => {
        const [x, z] = directions[r.dir ?? 0];
        return x * dx + z * dz > 0;
      };
      return (
        (!roads[p.road ?? "street"].one || pointsForward(p)) &&
        (!roads[q.road ?? "street"].one || pointsForward(q))
      );
    }
    return (
      (!roads[p.road ?? "street"].one || p.dir === i) &&
      (!roads[q.road ?? "street"].one || (i + 2) % 4 !== q.dir)
    );
  });
}
export type Box = (
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  color: string,
  slant?: number,
  yaw?: number,
) => void;
// One half-edge on each side of the node shares its tangent with the next tile.
export function motion(board: Board, from: Piece, to: Piece, t: number) {
  const first = t < 0.5,
    p = first ? from : to;
  if (
    p.kind === "road" &&
    p.round !== false &&
    !p.trace &&
    !p.deck &&
    !p.circle
  ) {
    const near = links(board, p);
    if (
      near.length === 2 &&
      near.every((q) => !q.trace) &&
      near[0].x !== near[1].x &&
      near[0].z !== near[1].z
    ) {
      const prev = first ? near.find((q) => q !== to)! : from,
        next = first ? to : near.find((q) => q !== from)!;
      // Follow the quarter circle between the two tile edges.
      const theta = ((first ? t + 0.5 : t - 0.5) * Math.PI) / 2;
      const a = prev.x - p.x,
        b = prev.z - p.z,
        c = next.x - p.x,
        d = next.z - p.z;
      const sin = Math.sin(theta),
        cos = Math.cos(theta);
      return {
        x: p.x + 0.5 * (a * (1 - sin) + c * (1 - cos)),
        z: p.z + 0.5 * (b * (1 - sin) + d * (1 - cos)),
        dx: -a * cos + c * sin,
        dz: -b * cos + d * sin,
      };
    }
  }
  if (!p.circle && !p.hubRing && !p.deck && (from.trace || to.trace)) {
    const near = links(board, p);
    if (near.length === 2) {
      const prev = first ? near.find((q) => q !== to)! : from;
      const next = first ? to : near.find((q) => q !== from)!;
      return smoothPoint(
        sampleEdge(p, prev, 0.5),
        position(p),
        sampleEdge(p, next, 0.5),
        first ? t + 0.5 : t - 0.5,
      );
    }
  }
  return sampleEdge(from, to, t);
}
function ribbon(board: Board, p: Piece, near: Piece[], box: Box) {
  const center = position(p);
  const spec = roads[p.road ?? "street"],
    width = spec.width;
  const surface =
    p.road === "walkway"
      ? walkColor
      : p.road === "cycle"
        ? cycleColor
        : asphaltColor;
  function slice(a: Point, b: Point, arc = false, open = false, mark = true) {
    const len = distance(a, b);
    if (len < 0.00001) return;
    const dx = (b.x - a.x) / len,
      dz = (b.z - a.z) / len;
    function bar(
      offset: number,
      y: number,
      h: number,
      w: number,
      col: string,
      extra: number,
    ) {
      box(
        (a.x + b.x) / 2 - p.x - dz * offset,
        y,
        (a.z + b.z) / 2 - p.z + dx * offset,
        len + extra,
        h,
        w,
        col,
        0,
        -Math.atan2(dz, dx),
      );
    }
    const overlap = arc ? 0.034 : 0.022;
    bar(0, 0.003, 0.082, width, surface, overlap);
    if (!arc && mark && p.road !== "walkway") {
      const lanes = p.road === "cycle" ? 2 : spec.lanes;
      for (let lane = 1; lane < lanes; lane++) {
        const center = !spec.one && 2 * lane === lanes;
        const median = center && p.road === "median";
        bar(
          width * (lane / lanes - 0.5),
          median ? 0.052 : 0.045,
          median ? 0.022 : 0.0016,
          median ? 0.081 : center ? 0.013 : 0.009,
          median ? "#6e8b5d" : center ? "#dbd3b8" : "#e9e8df",
          center ? 0.009 : -len * 0.38,
        );
      }
    }
    for (const sign of [-1, 1]) {
      if (open && sign > 0) continue;
      const path = carFree(p.road);
      if (mark || arc) {
        const walk = path ? 0.044 : Math.min(0.103, (1.08 - width) / 2);
        bar(
          (width / 2 + walk / 2) * sign,
          0.016,
          0.089,
          walk,
          "#bcb9b0",
          overlap + 0.01,
        );
        bar(
          (width / 2 + 0.009) * sign,
          0.058,
          0.013,
          0.019,
          "#d0cabe",
          overlap + 0.012,
        );
      }
      if (!path && mark)
        bar(
          (width / 2 - 0.029) * sign,
          0.045,
          0.0016,
          0.009,
          "#eeeadd",
          overlap,
        );
    }
  }
  const c = p.hubRing?{x:10,z:0}:p.circle;
  if (c) {
    const access = near.filter((n) => !n.circle && !n.hubRing);
    for (const q of near.filter((n) => n.circle || n.hubRing)) {
      let a: Point = center;
      for (let i = 1; i <= 5; i++) {
        const b = sampleEdge(p, q, i / 10);
        // The outside edge is on the right when following the traffic direction.
        if (b.dx * (center.z - c.z) - b.dz * (center.x - c.x) > 0)
          slice(a, b, true, !!access.length);
        else slice(b, a, true, !!access.length);
        a = b;
      }
    }
    for (const q of access)
      slice(center, sampleEdge(p, q, 0.5), false, false, false);
    if (p.x !== c.x && p.z !== c.z) {
      const dx = (center.z - c.z)/(p.hubRing?3:1),
        dz = (c.x - center.x)/(p.hubRing?3:1);
      for (const s of [-1, 1])
        box(
          center.x - p.x + dz * s * 0.048,
          0.053,
          center.z - p.z - dx * s * 0.048,
          0.166,
          0.012,
          0.036,
          "#fff9db",
          0,
          -Math.atan2(dz, dx) - s * 0.68,
        );
    }
    return;
  }
  if (!near.length) {
    box(center.x - p.x, 0.003, center.z - p.z, width, 0.082, width, surface);
    return;
  }
  if (near.length === 2) {
    const throat = near.map((q) => links(board, q).length >= 3);
    const a = sampleEdge(p, near[0], 0.5),
      b = sampleEdge(p, near[1], 0.5);
    const n = Math.abs(a.dx * b.dz - a.dz * b.dx) < 0.001 ? 1 : 8;
    let prev: Point = a;
    for (let i = 1; i <= n; i++) {
      const next = smoothPoint(a, center, b, i / n);
      const clear =
        (!throat[0] || distance(prev, position(near[0])) > 0.63) &&
        (!throat[1] || distance(next, position(near[1])) > 0.63);
      slice(prev, next, false, false, clear);
      prev = next;
    }
    return;
  }
  for (const q of near) {
    const b = sampleEdge(p, q, 0.5);
    const a =
      near.length === 1
        ? { x: center.x - b.dx * 0.34, z: center.z - b.dz * 0.34 }
        : center;
    slice(a, b, false, false, near.length === 1);
    if (near.length >= 3 && distance(a, b) > 0.38 && !carFree(p.road)) {
      const angle = -Math.atan2(b.dz, b.dx),
        off = Math.min(distance(a, b) - 0.04, width * 0.68);
      for (let j = -3; j <= 3; j++) {
        const s = j * width * 0.123;
        box(
          a.x + b.dx * off - b.dz * s - p.x,
          0.05,
          a.z + b.dz * off + b.dx * s - p.z,
          0.087,
          0.002,
          width * 0.054,
          "#e8e5d9",
          0,
          angle,
        );
      }
    }
  }
  if (near.length >= 3)
    for (let i = 0; i < 6; i++)
      box(
        center.x - p.x,
        0.025,
        center.z - p.z,
        width + 0.087,
        0.046,
        width * 0.68,
        surface,
        0,
        (i * Math.PI) / 6,
      );
}

export function pavement(p: Piece, board: Board, box: Box) {
  const spec = roads[p.road ?? "street"],
    w = spec.width;
  const near = links(board, p);
  if (p.trace || near.some((q) => q.trace || (q.x !== p.x && q.z !== p.z)))
    return ribbon(board, p, near, box);
  const horizontal = near.some((q) => p.x !== q.x),
    vertical = near.some((q) => p.z !== q.z);
  const axis = vertical && !horizontal ? 1 : horizontal ? 0 : (p.dir ?? 0) % 2;
  const crossing = horizontal && vertical;
  const plaza = p.road === "walkway",
    cycle = p.road === "cycle",
    median = p.road === "median";
  const asphalt = cycle ? cycleColor : plaza ? walkColor : asphaltColor,
    curb = "#c5beb0";
  function strip(
    a: number,
    b: number,
    length: number,
    width: number,
    y: number,
    h: number,
    c: string,
  ) {
    if (
      (c === "#f3eee1" ||
        c === "#ddd4b5" ||
        c === "#fffbed" ||
        c === "#ffffff") &&
      h <= 0.01
    ) {
      h = 0.0015;
      y = 0.0455;
    }
    box(
      axis ? b : a,
      y,
      axis ? a : b,
      axis ? width : length,
      h,
      axis ? length : width,
      c,
    );
  }
  if (crossing && near.length === 2 && p.round !== false) {
    const sx = near.find((q) => q.x !== p.x)!.x - p.x,
      sz = near.find((q) => q.z !== p.z)!.z - p.z;
    const step = Math.PI / 24;
    for (let i = 0; i < 12; i++) {
      const t = (i + 0.5) * step,
        c = Math.cos(t),
        s = Math.sin(t);
      function arc(r: number, d: number, y: number, h: number, color: string) {
        box(
          sx * (0.5 - r * c),
          y,
          sz * (0.5 - r * s),
          (r + d / 2) * 2 * Math.tan(step / 2) + 0.001,
          h,
          d,
          color,
          0,
          Math.atan2(sz * c, sx * s),
        );
      }
      arc(0.5, w, 0.003, 0.082, asphalt);
      for (const sign of [-1, 1]) {
        arc(0.5 + sign * (w / 2 + 0.02), 0.04, 0.02, 0.099, curb);
        arc(0.5 + sign * (w / 2 - 0.026), 0.014, 0.048, 0.008, "#f3eee1");
      }
      if (median) {
        arc(0.5, 0.12, 0.057, 0.032, "#e4d9c0");
        arc(0.5, 0.084, 0.077, 0.016, "#88ae5e");
      }
      if (cycle && i % 6 < 3) arc(0.5, 0.013, 0.049, 0.009, "#fffbed");
      for (let j = 1; j < spec.lanes; j++) {
        if (median && j === 2) continue;
        const center = !spec.one && j * 2 === spec.lanes;
        if (center || i % 6 < 3)
          arc(
            0.5 + w * (j / spec.lanes - 0.5),
            center ? 0.022 : 0.014,
            0.048,
            0.008,
            center ? "#ddd4b5" : "#fffbed",
          );
      }
    }
    return;
  }
  if (crossing) {
    if (near.length >= 3) {
      const corner = (1 - w) * 0.5;
      for (const dx of [-1, 1])
        for (const dz of [-1, 1]) {
          box(
            dx * (0.5 - corner / 2),
            0.024,
            dz * (0.5 - corner / 2),
            corner,
            0.083,
            corner,
            "#b6b4ad",
          );
        }
      for (const [dx, dz] of [
        [0, 1],
        [0, -1],
        [1, 0],
        [-1, 0],
      ]) {
        if (!near.some((n) => n.x === p.x + dx && n.z === p.z + dz))
          box(
            dx * (0.5 - corner / 2),
            0.024,
            dz * (0.5 - corner / 2),
            dx ? corner : w,
            0.083,
            dx ? w : corner,
            "#b6b4ad",
          );
      }
    }
    box(0, 0.003, 0, w, 0.082, w, asphalt);
    for (const q of near) {
      const dx = q.x - p.x,
        dz = q.z - p.z,
        offset = (1 + w) / 4,
        len = (1 - w) / 2;
      box(
        dx * offset,
        0.003,
        dz * offset,
        dx ? len : w,
        0.082,
        dx ? w : len,
        asphalt,
      );
      if (near.length >= 3 && len > 0.12)
        for (let j = -2; j <= 2; j++)
          box(
            dx * offset + (dz * j * w) / 6,
            0.0455,
            dz * offset + (dx * j * w) / 6,
            dx ? 0.09 : 0.035,
            0.0015,
            dx ? 0.035 : 0.09,
            "#ece9d9",
          );
    }
    return;
  } else {
    strip(0, 0, 1, w, 0.003, 0.082, asphalt);
    for (const s of [-1, 1]) {
      strip(0, s * (w / 2 - 0.026), 1, 0.009, 0.048, 0.008, "#f3eee1");
      strip(
        0,
        s * (w / 2 + 0.026),
        1,
        Math.min(0.08, 1 - w),
        0.02,
        0.099,
        curb,
      );
    }
    if (!plaza && !cycle && spec.lanes >= 2) {
      for (const q of near) {
        if (links(board, q).length < 3 || q.deck || q.trace) continue;
        const end = axis ? q.z - p.z : q.x - p.x;
        if (spec.one && end !== ((p.dir ?? 0) < 2 ? 1 : -1)) continue;
        const dir = axis ? -end : end;
        strip(
          0.461 * end,
          spec.one ? 0 : dir * w * 0.245,
          0.025,
          spec.one ? w - 0.08 : w * 0.43,
          0.045,
          0.0016,
          "#f3eee1",
        );
        const offset = spec.one ? 0 : dir * (w > 0.78 ? 0.134 : 0.106);
        strip(end * 0.263, offset, 0.148, 0.012, 0.045, 0.0016, "#fffbed");
        for (let j = 0; j < 4; j++)
          for (const s of [-1, 1])
            strip(
              end * (0.356 - j * 0.012),
              offset + s * (0.004 + j * 0.008),
              0.015,
              0.012,
              0.045,
              0.0016,
              "#fffbed",
            );
      }
    }
    if (!cycle && !plaza && w < 0.9) {
      const walk = (1 - w) * 0.5;
      for (const s of [-1, 1]) {
        strip(0, s * (w / 2 + walk / 2), 1, walk, 0.024, 0.083, "#aaa79e");
        strip(0, s * (w / 2 + 0.008), 1, 0.017, 0.062, 0.022, "#d3cec4");
        for (const t of [-0.375, -0.125, 0.125, 0.375])
          strip(
            t,
            s * (w / 2 + walk * 0.62),
            0.245,
            walk * 0.71,
            0.066,
            0.006,
            "#bcb9b0",
          );
        strip(0.34, s * (w / 2 - 0.055), 0.075, 0.031, 0.046, 0.005, "#292c2f");
      }
    }
    if (median) {
      strip(0, 0, 1, 0.115, 0.056, 0.03, "#e4d9c0");
      strip(0, 0, 1, 0.084, 0.076, 0.018, "#83aa5c");
      for (const s of [-1, 1]) {
        strip(0.24 * s, 0, 0.29, 0.074, 0.097, 0.044, "#629453");
        strip(
          0.25 * s,
          0,
          0.06,
          0.055,
          0.127,
          0.021,
          s > 0 ? "#ffc653" : "#ff9680",
        );
      }
    }
    if (plaza) {
      for (let i = 0; i < 4; i++)
        strip(
          -0.375 + i * 0.25,
          0,
          0.237,
          w - 0.08,
          0.047,
          0.008,
          i % 2 ? "#ebcfa4" : "#e4c096",
        );
      strip(0, 0, 1, 0.009, 0.052, 0.004, "#c9a37b");
    }
    if (cycle) {
      for (const s of [-1, 1])
        strip(0.25 * s, 0, 0.25, 0.014, 0.048, 0.008, "#fff9db");
    }
    for (let lane = 1; lane < spec.lanes; lane++) {
      if (median && lane === 2) continue;
      const off = w * (lane / spec.lanes - 0.5);
      if (!spec.one && off === 0)
        strip(0, 0, 1, 0.012, 0.048, 0.008, "#ddd4b5");
      else
        for (const t of [-0.25, 0.25])
          strip(t, off, 0.24, 0.014, 0.048, 0.008, "#fffbed");
    }
  }
  if (spec.one) {
    const s = (p.dir ?? 0) < 2 ? 1 : -1;
    const offset = spec.lanes === 1 ? 0 : w / 4;
    strip(-0.04 * s, offset, 0.21, 0.027, 0.055, 0.01, "#ffffff");
    for (let i = 0; i < 5; i++)
      strip(
        (0.045 + i * 0.025) * s,
        offset,
        0.027,
        0.17 - i * 0.032,
        0.055,
        0.01,
        "#ffffff",
      );
  }
}
