import type { Board, Point } from "./city.ts";
import { surface, type Cuts } from "./world.ts";
import { Vector3, type Camera } from "three";
import type { Box } from "./streets.ts";

// Each mouth faces outward. The first lamp pair marks the clearance.
export function doorway(box: Box, vertical: boolean, sign: number) {
  function part(
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    c: string,
  ) {
    if (vertical) box(z, y, x * sign, d, h, w, c);
    else box(x * sign, y, z, w, h, d, c);
  }
  const stone = "#c6b797",
    trim = "#495e62";
  part(0.135, 0.235, 0, 0.68, 0.47, 0.91, trim);
  part(-0.226, 0.225, 0, 0.05, 0.42, 0.735, "#192934");
  part(0.06, 0.51, 0, 0.86, 0.105, 0.99, stone);
  part(0.06, 0.58, 0, 0.89, 0.05, 1.02, trim);
  part(0.06, 0.625, 0, 0.76, 0.055, 0.92, "#9aa59c");
  part(0.12, 0.663, 0, 0.32, 0.038, 0.56, trim);
  for (let j = -2; j <= 2; j++)
    part(0.12, 0.69, j * 0.1, 0.29, 0.02, 0.04, "#899b99");
  for (let j = -3; j <= 3; j++)
    part(
      -0.352,
      0.616,
      j * 0.115,
      0.07,
      0.025,
      0.113,
      j % 2 ? "#ffbc49" : "#324149",
    );
  for (const side of [-1, 1]) {
    part(-0.32, 0.673, side * 0.405, 0.095, 0.12, 0.09, trim);
    part(-0.32, 0.754, side * 0.405, 0.079, 0.063, 0.079, "#ffda75");
  }
  for (const s of [-1, 1]) {
    part(-0.21, 0.23, s * 0.406, 0.37, 0.46, 0.123, stone);
    part(-0.312, 0.048, s * 0.41, 0.23, 0.096, 0.185, trim);
    part(-0.365, 0.377, s * 0.306, 0.065, 0.098, 0.095, stone);
    part(-0.395, 0.317, s * 0.271, 0.04, 0.052, 0.046, "#ffcb63");
    for (let i = 0; i < 3; i++)
      part(
        -0.404,
        0.125 + i * 0.069,
        s * 0.404,
        0.024,
        0.04,
        0.084,
        i % 2 ? "#374947" : "#ffbd50",
      );
    part(-0.38, 0.481, s * 0.162, 0.023, 0.045, 0.092, "#fff1ba");
  }
  part(-0.373, 0.522, 0, 0.03, 0.08, 0.135, "#efe4c8");
}

export function tunnelOverlay() {
  const canvas = document.createElement("canvas");
  canvas.id = "tunnelOverlay";
  canvas.hidden = true;
  document.body.append(canvas);
  const ctx = canvas.getContext("2d")!;
  const segments: {
    x: number;
    y: number;
    dx: number;
    dy: number;
    at: Point;
  }[] = [];
  function pick(x: number, y: number, unit: number) {
    let distance = Math.max(18, unit * 0.42),
      hit: Point | undefined;
    for (const s of segments) {
      const a = x - s.x,
        b = y - s.y,
        t = Math.max(
          0,
          Math.min(1, (a * s.dx + b * s.dy) / (s.dx * s.dx + s.dy * s.dy || 1)),
        );
      const d = Math.hypot(a - t * s.dx, b - t * s.dy);
      if (d < distance) {
        distance = d;
        hit = s.at;
      }
    }
    return hit && { x: hit.x, z: hit.z };
  }
  const draw = (
    camera: Camera,
    board: Board,
    cuts: Cuts,
    unit: number,
    mode: "map" | "tool" | null,
    preview?: { cells: Point[]; bad: boolean },
  ) => {
    segments.length = 0;
    canvas.hidden = !mode;
    if (!mode) return;
    const ratio = Math.min(devicePixelRatio, 2);
    const w = innerWidth,
      h = innerHeight;
    if (
      canvas.width !== Math.round(w * ratio) ||
      canvas.height !== Math.round(h * ratio)
    ) {
      canvas.width = Math.round(w * ratio);
      canvas.height = Math.round(h * ratio);
    }
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle =
      mode === "map" ? "rgba(10,31,47,.68)" : "rgba(12,37,49,.28)";
    ctx.fillRect(0, 0, w, h);
    const pos = (p: Point) => {
      const v = new Vector3(p.x, surface(p.x, p.z, cuts) + 0.08, p.z).project(
        camera,
      );
      return [((1 + v.x) * w) / 2, ((1 - v.y) * h) / 2] as const;
    };
    const width = Math.max(5, unit * 0.48);
    function line(a: Point, b: Point, col: string) {
      const u = pos(a),
        v = pos(b);
      if (col === "#74e4ed")
        segments.push({
          x: u[0],
          y: u[1],
          dx: v[0] - u[0],
          dy: v[1] - u[1],
          at: a,
        });
      ctx.beginPath();
      ctx.moveTo(...u);
      ctx.lineTo(...v);
      ctx.lineCap = "round";
      function stroke(c: string, size: number) {
        ctx.strokeStyle = c;
        ctx.lineWidth = size;
        ctx.stroke();
      }
      stroke("#14283b", width + 5);
      stroke(col, width);
      stroke("#254557", width * 0.7);
      ctx.setLineDash([width * 0.24, width * 0.42]);
      stroke(col, Math.max(1.6, width * 0.085));
      ctx.setLineDash([]);
      for (const p of [u, v]) {
        ctx.beginPath();
        ctx.arc(...p, width * 0.55, 0, Math.PI * 2);
        ctx.fillStyle = "#193548";
        ctx.fill();
        stroke(col === "#74e4ed" ? "#ffc365" : col, Math.max(2, width * 0.19));
      }
    }
    for (const p of Object.values(board))
      if (p.span && p.tunnel && p.x <= p.span.x && p.z <= p.span.z)
        line(p, p.span, "#74e4ed");
    if (preview?.cells.length)
      line(
        preview.cells[0],
        preview.cells.at(-1)!,
        preview.bad ? "#ff8274" : "#56f3a9",
      );
  };
  return { draw, pick };
}
