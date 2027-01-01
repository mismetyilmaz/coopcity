import { rearOffer } from "./boulevard";
import { radiusAt } from "./radial";
import { circularText, rearText } from "./tr";
import * as T from "three";
import { bounds, offer, directions, type City, type Side } from "./city";
import { landText as t, ui } from "./tr";

export function land(
  scene: T.Scene,
  buy: (side: Side, size: number) => void,
  grow: (tier: number, price: number) => Promise<boolean>,
) {
  let rear: ReturnType<typeof rearOffer>;
  const group = new T.Group(),
    model = new T.PlaneGeometry().rotateX(-Math.PI / 2);
  scene.add(group);
  const paint = (color: number, opacity: number) =>
    new T.MeshBasicMaterial({
      color,
      opacity,
      transparent: true,
      depthWrite: false,
      depthTest: false,
    });
  const fog = paint(0x193845, 0.39),
    edge = paint(0x165743, 0.77),
    cream = paint(0xfffddd, 1);
  function rect(
    x: number,
    z: number,
    w: number,
    h: number,
    m: T.Material,
    order: number,
  ) {
    if (!w || !h) return;
    const mesh = new T.Mesh(model, m);
    mesh.position.set(x, 0.04, z);
    mesh.scale.set(w, 1, h);
    mesh.renderOrder = order;
    group.add(mesh);
  }
  let city: City,
    selected: Side | undefined,
    previous = "";
  const modal = document.createElement("dialog");
  modal.id = "parcel";
  const title = document.createElement("h3"),
    detail = document.createElement("p"),
    yes = document.createElement("button"),
    no = document.createElement("button");
  no.textContent = ui.cancel;
  no.onclick = () => modal.close();
  modal.append(title, detail, yes, no);
  document.body.append(modal);
  function show(side: Side) {
    if (rear && side === rear.side) {
      const d = rear;
      selected = side;
      title.textContent = (city.radial ? "" : t[side] + " · ") + rearText.title;
      detail.textContent =
        (city.radial
          ? circularText.band + " · " + d.cells.length + rearText.unit
          : rearText.rows) +
        " · " +
        d.price +
        " 🪙" +
        (d.water ? "\n" + d.water + rearText.water + d.discount + " 🪙" : "") +
        (d.pass ? "\n" + rearText.tunnel : "") +
        "\n" +
        rearText.cash +
        city.cash +
        " 🪙";
      yes.disabled = city.cash < d.price;
      yes.textContent = yes.disabled ? ui.funds : t.buy;
      yes.onclick = async () => {
        yes.disabled = true;
        modal.close();
        await grow(d.tier, d.price);
      };
      if (!modal.open) modal.showModal();
      return;
    }
    const deal = offer(city, side);
    if (!deal) {
      modal.close();
      return;
    }
    selected = side;
    title.textContent = t[side] + " · " + t.buy;
    detail.textContent =
      "+" +
      (deal.size - bounds(city)[side]) +
      " " +
      t.rows +
      " · " +
      (deal.price
        ? deal.price + " 🪙 · " + deal.people + " " + t.free
        : t.zero);
    yes.disabled = city.cash < deal.price;
    yes.textContent = yes.disabled ? ui.funds : t.buy;
    yes.onclick = () => {
      modal.close();
      buy(side, deal.size);
    };
    if (!modal.open) modal.showModal();
  }
  const controls = directions.map((side) => {
    const button = document.createElement("button");
    button.className = "expandEdge";
    button.id = "expand-" + side;
    button.hidden = true;
    button.title = t[side] + " · " + t.buy;
    button.setAttribute("aria-label", button.title);
    button.textContent = "+";
    button.onclick = () => show(side);
    document.body.append(button);
    return { side, button };
  });
  function update(c: City, uid?: string) {
    city = c;
    rear = uid ? rearOffer(c, uid) : undefined;
    if (modal.open && selected) show(selected);
    const b = bounds(c),
      w = c.boulevard && c.wards?.find((w) => w.owner === uid),
      ps = w ? w.cells.map((k) => k.split(",").map(Number)) : [],
      id = JSON.stringify([
        b,
        w && w.id,
        rear?.tier,
        c.radial,c.capacity,
        c.wards?.map((w) => [w.slot, w.tier]),
      ]);
    if (previous === id) return;
    previous = id;
    for (const mesh of group.children)
      if (mesh instanceof T.Mesh && mesh.geometry !== model)
        mesh.geometry.dispose();
    group.clear();
    if (c.radial) {
      const count=c.capacity??8, step=2*Math.PI/count;
      for (let i = 0; i < count; i++) {
        const ward = c.wards?.find((item) => item.slot === i);
        const angle = i*step,
          r = radiusAt(ward?.tier ?? 0) + 0.5;
        const mine = !!ward && ward === w;
        function arc(
          inner: number,
          outer: number,
          m: T.Material,
          order: number,
        ) {
          const shape = new T.RingGeometry(
            inner,
            outer,
            40,
            1,
            -angle - step,
            step,
          );
          const mesh = new T.Mesh(shape.rotateX(-Math.PI / 2), m);
          mesh.position.set(10, 0.04, 0);
          mesh.renderOrder = order;
          group.add(mesh);
        }
        arc(r - 0.17, r + 0.17, edge, 3);
        arc(r - 0.065, r + 0.065, cream, 4);
        if (!mine && w) arc(3.45, r, fog, 2);
        if (mine) {
          for (const a of [angle, angle + step]) {
            const mid = (3.45 + r) / 2;
            rect(
              10 + mid * Math.cos(a),
              mid * Math.sin(a),
              r - 3.45,
              0.1,
              cream,
              4,
            );
            group.children.at(-1)!.rotation.y = -a;
          }
        }
      }
      return;
    }
    const l = (w ? Math.min(...ps.map((p) => p[0])) : -b.west) - 0.5,
      r = (w ? Math.max(...ps.map((p) => p[0])) : b.east) + 0.5,
      u = (w ? Math.min(...ps.map((p) => p[1])) : -b.north) - 0.5,
      d = (w ? Math.max(...ps.map((p) => p[1])) : b.south) + 0.5,
      mid = (l + r) / 2,
      z = (u + d) / 2,
      h = Math.max(...Object.values(b)) + 60;
    rect((l - h) / 2, 0, h + l, 2 * h, fog, 2);
    rect((r + h) / 2, 0, h - r, 2 * h, fog, 2);
    rect(mid, (u - h) / 2, r - l, h + u, fog, 2);
    rect(mid, (d + h) / 2, r - l, h - d, fog, 2);
    for (const [m, w, k] of [
      [edge, 0.26, 3],
      [cream, 0.116, 4],
    ] as const) {
      for (const x of [l, r]) rect(x, z, w, d - u, m, k);
      for (const y of [u, d]) rect(mid, y, r - l, w, m, k);
    }
  }
  function draw(
    camera: T.Camera,
    x: number,
    z: number,
    unit: number,
    hide = false,
  ) {
    const b = bounds(city);
    for (const { side, button } of controls) {
      const horizontal = side === "east" || side === "west",
        s = side === "west" || side === "north" ? -1 : 1;
      const out = rear
          ? rear.edge + (city.radial ? 0 : s * 1.25)
          : s * (b[side] + 1.65),
        a = Math.min(b.east - 2, Math.max(-b.west + 2, x)),
        f = Math.min(b.south - 2, Math.max(-b.north + 2, z));
      const v = new T.Vector3(
        horizontal ? out : a,
        0,
        horizontal
          ? rear
            ? rear.z + (city.radial ? 0 : 0.5)
            : side === "east" && Math.abs(f + 1) < 92 / unit
              ? -1 + (f > 0 ? 92 : -92) / unit
              : f
          : out,
      ).project(camera);
      const left = ((1 + v.x) * innerWidth) / 2,
        top = ((1 - v.y) * innerHeight) / 2;
      button.hidden =
        hide ||
        (rear ? rear.side !== side : !offer(city, side)) ||
        left < 24 ||
        (!city.radial && Math.abs(out - (horizontal ? x : z)) > 11) ||
        left > innerWidth - (rear ? 74 : 95) ||
        top < 100 ||
        top > innerHeight - 87;
      button.style.left = left + "px";
      button.style.top = top + "px";
    }
  }
  return { update, draw, modal, group };
}
