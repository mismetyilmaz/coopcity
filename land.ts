import * as T from "three";
import { limit, tile } from "./world";
import { territory, expansion, type City, type Point } from "./city";
import { landText as t, ui } from "./tr";
const width = (r: number) => 2 * r + 1;
const sizeText = (r: number) => width(r) + " × " + width(r);
export function land(
  scene: T.Scene,
  buy: (size: number) => void,
  exit: () => void,
) {
  const group = new T.Group();
  scene.add(group);
  const model = new T.PlaneGeometry().rotateX(-Math.PI / 2);
  const paint = (color: number, opacity: number) =>
    new T.MeshBasicMaterial({
      color,
      opacity,
      transparent: true,
      depthWrite: false,
      depthTest: false,
    });
  const potential = paint(0xffc444, 0.26);
  const fog = paint(0x193845, 0.39),
    edge = paint(0x165743, 0.77),
    cream = paint(0xfffddd, 1),
    gold = paint(0xffba24, 1);
  function rect(
    x: number,
    z: number,
    w: number,
    h: number,
    m: T.Material,
    order: number,
  ) {
    const obj = new T.Mesh(model, m);
    obj.scale.set(w, 1, h);
    obj.position.set(x, 0.04, z);
    obj.renderOrder = order;
    group.add(obj);
  }
  function border(r: number, next = false) {
    const side = width(r),
      a = side / 2;
    for (const sign of [-1, 1]) {
      const offset = a * sign;
      for (const [m, w, order] of [
        [edge, shown ? 0.57 : 0.26, 3],
        [next ? gold : cream, shown ? 0.32 : 0.116, 4],
      ] as const) {
        rect(0, offset, side, w, m, order);
        rect(offset, 0, w, side, m, order);
      }
    }
  }
  const mini = document.createElement("button");
  mini.id = "land";
  mini.title = t.title;
  mini.innerHTML = '<canvas width="164" height="164"></canvas><b></b>';
  const map = mini.querySelector("canvas")!;
  const ctx = map.getContext("2d")!;
  const area = document.createElement("div");
  area.id = "landPanel";
  area.hidden = true;
  const toast = document.createElement("div");
  toast.id = "landNotice";
  toast.hidden = true;
  document.body.append(mini, area, toast);
  let previous = 0,
    shown = false,
    city: City,
    timeout = 0;
  function update(s: City) {
    city = s;
    const r = territory(s),
      next = expansion(s);
    if (previous && r > previous) {
      toast.hidden = false;
      toast.textContent = t.added + " · " + sizeText(r);
      clearTimeout(timeout);
      timeout = window.setTimeout(() => (toast.hidden = true), 2600);
    }
    previous = r;
    group.clear();
    const gap = limit - r,
      c = (limit + r + 1) / 2;
    if (gap)
      for (const sign of [-1, 1]) {
        rect(sign * c, 0, gap, width(limit), fog, 1);
        rect(0, sign * c, width(r), gap, fog, 1);
      }
    border(r);
    if (shown && next) {
      const extra = next.size - r,
        mid = (next.size + r + 1) / 2;
      for (const sign of [-1, 1]) {
        rect(sign * mid, 0, extra, width(next.size), potential, 2);
        rect(0, sign * mid, width(r), extra, potential, 2);
      }
      border(next.size, true);
    }
    mini.querySelector("b")!.textContent = t.title + " ＋";
    area.innerHTML = `<div><strong>${t.owned} · ${sizeText(r)}</strong><div>${next ? t.preview + " " + next.people + " " + t.free : t.full}</div></div><div class="landButtons">${next ? '<button id="expand">' + t.buy + " · " + sizeText(next.size) + "<em>" + (city.cash < next.price ? ui.funds + " · " : "") + next.price + " 🪙</em></button>" : ""}<button id="backCity">${t.close}</button></div>`;
    area.querySelector<HTMLButtonElement>("#backCity")!.onclick = close;
    if (next) {
      const btn = area.querySelector<HTMLButtonElement>("#expand")!;
      btn.disabled = s.cash < next.price;
      btn.onclick = () => {
        buy(next.size);
        close();
      };
    }
  }
  function close() {
    shown = false;
    area.hidden = true;
    document.body.classList.remove("survey");
    update(city);
    exit();
  }
  mini.onclick = () => {
    exit();
    shown = true;
    area.hidden = false;
    document.body.classList.add("survey");
    update(city);
  };
  const base = document.createElement("canvas");
  base.width = base.height = 164;
  const g = base.getContext("2d")!;
  for (let x = -limit; x <= limit; x++)
    for (let z = -limit; z <= limit; z++) {
      const p = tile(x, z)!;
      g.fillStyle = p.water ? "#55c5da" : p.y ? "#699a56" : "#aed77a";
      g.fillRect(80 + x * 4, 80 + z * 4, 4, 4);
    }
  function draw(p: Point) {
    const r = territory(city);
    ctx.drawImage(base, 0, 0);
    for (const b of Object.values(city.board)) {
      ctx.fillStyle = b.kind === "road" ? "#706457" : "#b35936";
      ctx.fillRect(80 + b.x * 4, 80 + b.z * 4, 4, 4);
    }
    ctx.fillStyle = "#143b4b80";
    ctx.beginPath();
    ctx.rect(0, 0, 164, 164);
    ctx.rect(80 - 4 * r, 80 - 4 * r, 4 * width(r), 4 * width(r));
    ctx.fill("evenodd");
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#fffde3";
    ctx.strokeRect(80 - 4 * r, 80 - 4 * r, 4 * width(r), 4 * width(r));
    ctx.fillStyle = "#154839";
    ctx.beginPath();
    ctx.arc(82 + p.x * 4, 82 + p.z * 4, 7, 0, 2 * Math.PI);
    ctx.fill();
    ctx.stroke();
  }
  return {
    update,
    draw,
    close,
    get shown() {
      return shown;
    },
  };
}
