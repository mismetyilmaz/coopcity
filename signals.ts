import * as T from "three";
import type { Piece } from "./city.ts";
import type { Cuts } from "./world.ts";
import { roadHeight } from "./streets.ts";
import { roads } from "./config.ts";
import { light } from "./traffic.ts";
export function signals(scene: T.Scene) {
  const group = new T.Group();
  scene.add(group);
  const lens = new T.SphereGeometry(0.5, 12, 8);
  const geometry = new T.BoxGeometry(),
    dark = new T.MeshStandardMaterial({ color: 0x254044 }),
    glow = new T.MeshBasicMaterial();
  let lamps: T.InstancedMesh,
    last = -1;
  const heads: [Piece, Piece][] = [];
  function reset(nodes: Map<Piece, Piece[]>, cuts: Cuts) {
    for (const old of group.children) (old as T.InstancedMesh).dispose();
    group.clear();
    heads.length = 0;
    last = -1;
    const posts = new T.InstancedMesh(geometry, dark, nodes.size * 8);
    lamps = new T.InstancedMesh(lens, glow, nodes.size * 12);
    posts.count = lamps.count = 0;
    group.add(posts, lamps);
    for (const [p, arms] of nodes)
      for (const q of arms) {
        heads.push([q, p]);
        const dx = q.x - p.x,
          dz = q.z - p.z,
          r = roads[q.road ?? "street"].width / 2 + 0.035;
        const x = p.x + dx * 0.538 + dz * r,
          z = p.z + dz * 0.538 - dx * r,
          y = roadHeight(x, z, cuts);
        const put = (
          m: T.InstancedMesh,
          h: number,
          w: number,
          b: number,
          d: number,
        ) =>
          m.setMatrixAt(
            m.count++,
            new T.Matrix4().makeScale(w, b, d).setPosition(x, y + h, z),
          );
        put(posts, 0.17, 0.013, 0.39, 0.013);
        put(posts, 0.41, dx ? 0.034 : 0.065, 0.168, dz ? 0.034 : 0.065);
        for (let i = 0; i < 3; i++)
          put(lamps, 0.462 - i * 0.052, 0.048, 0.048, 0.048);
      }
  }
  const colors = [0xff3933, 0xffc334, 0x32ff94].map((c) => new T.Color(c)),
    off = new T.Color(0x102323);
  function update(now: number) {
    const state = Math.floor(now / 100);
    if (last === state || !heads.length) return;
    last = state;
    heads.forEach(([a, b], i) => {
      const active = light(a, b, now);
      colors.forEach((c, j) =>
        lamps.setColorAt(i * 3 + j, j === active ? c : off),
      );
    });
    lamps.instanceColor!.needsUpdate = true;
  }
  return { reset, update };
}
