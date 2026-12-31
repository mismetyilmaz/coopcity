import * as T from "three";
import { ground, type City, type Point } from "./city";
import { key } from "./network";
import { links } from "./streets";
import { occupied } from "./plots";
import { roadSurface } from "./viaduct";
import { waterDistance } from "./world";
import { ix } from "./tr";

export function walking(
  canvas: HTMLCanvasElement,
  city: () => City,
  leave: () => void,
) {
  const camera = new T.PerspectiveCamera(72, 1, 0.012, 24);
  const pos = { x: 0, z: 0 };
  let yaw = 0,
    pitch = -0.05,
    active = false,
    last = 0;
  const pad = document.createElement("div");
  pad.id = "walkPad";
  pad.innerHTML =
    '<button id="walkExit">← ' +
    ix.leaveWalk +
    "</button><span>" +
    (navigator.maxTouchPoints ? ix.touchWalk : ix.walkHelp) +
    "</span><div></div>";
  document.body.append(pad);
  const held = new Map<number, string>();
  const drags = new Map<number, { x: number; y: number }>();
  const stop = () => {
    held.clear();
    drags.clear();
  };
  window.addEventListener("blur", stop);
  for (const [code, symbol] of [
    ["KeyW", "↑"],
    ["KeyA", "←"],
    ["KeyS", "↓"],
    ["KeyD", "→"],
  ]) {
    const b = document.createElement("button");
    b.textContent = symbol;
    b.id = "walk" + code;
    b.onpointerdown = (e) => {
      b.setPointerCapture(e.pointerId);
      held.set(e.pointerId, code);
    };
    b.onlostpointercapture =
      b.onpointercancel =
      b.onpointerup =
        (e) => held.delete(e.pointerId);
    pad.querySelector("div")!.append(b);
  }
  canvas.addEventListener(
    "pointerdown",
    (e) => {
      if (active) {
        canvas.setPointerCapture(e.pointerId);
        drags.set(e.pointerId, { x: e.clientX, y: e.clientY });
      }
    },
    true,
  );
  canvas.addEventListener(
    "pointermove",
    (e) => {
      const old = drags.get(e.pointerId);
      if (!active || !old) return;
      yaw -= (e.clientX - old.x) * 0.006;
      pitch = T.MathUtils.clamp(
        pitch - (e.clientY - old.y) * 0.005,
        -1.25,
        1.25,
      );
      old.x = e.clientX;
      old.y = e.clientY;
    },
    true,
  );
  canvas.addEventListener("lostpointercapture", (e) =>
    drags.delete(e.pointerId),
  );
  function exit() {
    active = false;
    stop();
    document.body.classList.remove("walking");
    leave();
  }
  pad.querySelector("button")!.onclick = exit;
  function enter(at: Point) {
    const board = city().board;
    const distance = (p: Point) => (p.x - at.x) ** 2 + (p.z - at.z) ** 2;
    const street = Object.values(board).reduce<
      (typeof board)[string] | undefined
    >(
      (best, p) =>
        p.kind === "road" && (!best || distance(p) < distance(best)) ? p : best,
      undefined,
    );
    if (!street) return;
    const next = links(board, street)[0];
    yaw = next ? Math.atan2(street.x - next.x, street.z - next.z) : 0;
    pos.x = street.x + 0.28 * Math.cos(yaw);
    pos.z = street.z - 0.28 * Math.sin(yaw);
    pitch = 0.058;
    active = true;
    last = performance.now();
    document.body.classList.add("walking");
  }
  function step(now: number, keys: Set<string>) {
    const dt = Math.min(0.09, Math.max(0, (now - last) / 1000));
    last = now;
    const pressed = (code: string) =>
      Number(keys.has(code) || [...held.values()].includes(code));
    yaw += dt * 1.8 * (pressed("ArrowLeft") - pressed("ArrowRight"));
    const f = pressed("KeyW") - pressed("KeyS"),
      r = pressed("KeyD") - pressed("KeyA"),
      speed = (dt * 1.55) / Math.max(1, Math.hypot(f, r));
    const c = city(),
      used = occupied(c.board),
      cuts = ground(c);
    const cell = (x: number, z: number) =>
      used[key({ x: Math.round(x), z: Math.round(z) })];
    function free(x: number, z: number) {
      const p = cell(x, z);
      if (p)
        return (
          p.kind === "road" ||
          p.kind === "bridge" ||
          (p.kind === "decor" && !p.town)
        );
      return (
        waterDistance(x, z, cuts) > 1.6 &&
        (!c.sides ||
          (x <= c.sides.east &&
            x >= -c.sides.west &&
            z <= c.sides.south &&
            z >= -c.sides.north))
      );
    }
    const x = pos.x + speed * (r * Math.cos(yaw) - f * Math.sin(yaw)),
      z = pos.z - speed * (f * Math.cos(yaw) + r * Math.sin(yaw));
    if (free(x, pos.z)) pos.x = x;
    if (free(pos.x, z)) pos.z = z;
    const p = cell(pos.x, pos.z);
    const eye =
      roadSurface(p?.deck, pos.x, pos.z, cuts) +
      (p?.kind === "bridge" ? 0.4 : 0.236);
    camera.position.set(pos.x, eye, pos.z);
    camera.rotation.set(pitch, yaw, 0, "YXZ");
    if (camera.aspect !== innerWidth / innerHeight) {
      camera.aspect = innerWidth / innerHeight;
      camera.updateProjectionMatrix();
    }
  }
  return {
    camera,
    pos,
    step,
    enter,
    exit,
    get active() {
      return active;
    },
  };
}
