import * as T from "three";
import { elevation, surface, waterDistance, hash, type Cuts } from "./world";
const size = 16,
  half = size / 2;
function texture() {
  const c = document.createElement("canvas");
  c.width = c.height = 512;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#ebebeb";
  ctx.fillRect(0, 0, 512, 512);
  let seed = 345;
  const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 47000; i++) {
    ctx.fillStyle = i % 2 ? "#67593c22" : "#fffece51";
    ctx.fillRect(r() * 512, r() * 512, 0.6 + r() * 1.7, 1 + r() * 3);
  }
  const t = new T.CanvasTexture(c);
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.repeat.set(3, 3);
  return t;
}
function chunk(
  scene: T.Scene,
  ox: number,
  oz: number,
  cuts: Cuts,
  map: T.Texture,
  season: number,
  compact: boolean,
) {
  const cx = ox + 7.5,
    cz = oz + 7.5;
  const ground = new T.PlaneGeometry(
    size,
    size,
    size * (compact ? 2 : 4),
    size * (compact ? 2 : 4),
  )
    .rotateX(-Math.PI / 2)
    .translate(cx, 0, cz);
  const colors = new T.BufferAttribute(
    new Float32Array(ground.attributes.position.count * 3),
    3,
  );
  ground.setAttribute("color", colors);
  const earth = new T.Mesh(
    ground,
    new T.MeshStandardMaterial({
      map,
      vertexColors: true,
      roughness: 1,
    }),
  );
  earth.receiveShadow = true;
  scene.add(earth);
  const river = new T.PlaneGeometry(
    size,
    size,
    size * (compact ? 1 : 3),
    size * (compact ? 1 : 3),
  )
    .rotateX(-Math.PI / 2)
    .translate(cx, 0, cz);
  const wc = [];
  let wet = false;
  for (let i = 0; i < river.attributes.position.count; i++) {
    const x = river.attributes.position.getX(i),
      z = river.attributes.position.getZ(i);
    const mix = Math.min(1, waterDistance(x, z, cuts) * 0.68);
    if (mix < 1) wet = true;
    const col = new T.Color("#1c829a")
      .lerp(new T.Color("#7adacc"), mix ** 2)
      .multiplyScalar(0.97 + 0.05 * Math.sin(x * 7 + z * 16));
    wc.push(col.r, col.g, col.b);
  }
  river.setAttribute("color", new T.Float32BufferAttribute(wc, 3));
  const water = new T.Mesh(
    river,
    new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.27 }),
  );
  water.position.y = -0.12;
  water.receiveShadow = true;
  if (wet) scene.add(water);
  const grid = new T.LineSegments(
    new T.BufferGeometry(),
    new T.LineBasicMaterial({
      color: 0xfffce0,
      transparent: true,
      opacity: 0.24,
    }),
  );
  scene.add(grid);
  const shapes = {
    trunk: new T.CylinderGeometry(0.034, 0.068, 1, 6),
    pine: new T.ConeGeometry(0.48, 1, 9),
    ball: compact
      ? new T.IcosahedronGeometry(0.5)
      : new T.DodecahedronGeometry(0.5),
    rock: compact
      ? new T.IcosahedronGeometry(0.5)
      : new T.DodecahedronGeometry(0.5),
    wave: new T.BoxGeometry(),
    tuft: new T.ConeGeometry(0.5, 1, 4),
  };
  const mat = new T.MeshStandardMaterial({ roughness: 1 });
  const forest: T.InstancedMesh[] = [];
  let previous: Cuts | undefined;
  function clearLots(occupied: Set<string>, cuts: Cuts) {
    if (previous !== cuts) {
      previous = cuts;
      const pos = ground.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i),
          z = pos.getZ(i),
          y = elevation(x, z, cuts);
        pos.setY(i, y);
        const n =
          Math.sin(x * 1.6 + z * 0.8) * 0.14 +
          Math.sin(z * 2 - x * 0.33) * 0.09 +
          Math.cos(x * 9 + z * 4) * 0.025 +
          Math.sin(38 * x + 25 * z) * 0.055;
        const d = waterDistance(x, z, cuts);
        const col = new T.Color("#78af63")
          .lerp(new T.Color("#bed67a"), 0.48 + n * 1.6)
          .lerp(new T.Color("#8f9e53"), Math.max(y, 0) * 0.34)
          .lerp(
            new T.Color("#d6b781"),
            Math.max(0, Math.min(1, (1.99 + n - d) * 2.6)),
          );
        if (season === 3) col.lerp(new T.Color("#d3e3ef"), 0.84);
        else if (season === 2) col.lerp(new T.Color("#d7a05c"), 0.44);
        else if (season === 1) col.lerp(new T.Color("#9fb850"), 0.26);
        colors.setXYZ(i, col.r, col.g, col.b);
      }
      pos.needsUpdate = colors.needsUpdate = true;
      ground.computeVertexNormals();
      ground.computeBoundingSphere();
      const lines: number[] = [];
      const line = (x: number, z: number) =>
        lines.push(x, surface(x, z, cuts) + 0.018, z);
      for (let a = -half; a < half; a++)
        for (let i = -half; i < half; i += compact ? 0.5 : 0.25) {
          for (const u of [i, i + (compact ? 0.5 : 0.25)]) line(cx + a, cz + u);
          for (const u of [i, i + (compact ? 0.5 : 0.25)]) line(cx + u, cz + a);
        }
      grid.geometry.dispose();
      grid.geometry = new T.BufferGeometry().setAttribute(
        "position",
        new T.Float32BufferAttribute(lines, 3),
      );
    }
    for (const m of forest) {
      scene.remove(m);
      m.dispose();
    }
    forest.length = 0;
    type Shape = keyof typeof shapes;
    const groups = new Map<Shape, [T.Matrix4, T.Color][]>();
    let seed = 1267;
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = ox; i < ox + size; i++)
      for (let j = oz; j < oz + size; j++) {
        seed = 1 + Math.floor(hash(i, j, cuts.seed ?? 1267) * 2147483645);
        const hidden =
          occupied.has(i + "," + j) || (i >= 13 && i <= 15 && j === 1);
        const x = i + rand() * 0.43 - 0.215,
          z = j + rand() * 0.43 - 0.215,
          y = elevation(x, z, cuts);
        function add(
          k: Shape,
          a: number,
          b: number,
          c: number,
          w: number,
          h: number,
          d: number,
          color: string,
        ) {
          const rot = rand() * 6,
            tint = 0.9 + 0.2 * rand();
          if (hidden && k !== "wave") return;
          if (!groups.has(k)) groups.set(k, []);
          groups.get(k)!.push([
            new T.Matrix4()
              .makeRotationY(k === "wave" ? 0 : rot)
              .scale(new T.Vector3(w, h, d))
              .setPosition(a, b, c),
            new T.Color(color).multiplyScalar(tint),
          ]);
        }
        if (y < -0.12) {
          for (let n = 0; n < 3; n++)
            add(
              "wave",
              x + rand() * 0.55 - 0.3,
              -0.114,
              z + rand() * 0.6 - 0.3,
              0.08 + rand() * 0.27,
              0.005,
              0.009,
              "#ace8dc",
            );
          continue;
        }
        const shore = waterDistance(x, z, cuts);
        if (shore < 2.04) {
          for (let n = 0; n < 4; n++) {
            const a = x + rand() * 0.36 - 0.18,
              b = z + rand() * 0.46 - 0.23;
            add(
              "rock",
              a,
              elevation(a, b, cuts),
              b,
              0.11 + rand() * 0.25,
              0.08 + rand() * 0.2,
              0.18 + rand() * 0.17,
              n % 2 ? "#989582" : "#c1ae90",
            );
          }
          continue;
        }
        const forested =
          Math.sin(x * 0.86 + z * 0.45) + Math.cos(z * 1.05 - x * 0.67);
        if (
          rand() < (forested > 0.54 ? 0.67 : 0.075) &&
          Math.hypot(i, j) > 2.5
        ) {
          const s = 0.67 + rand() * 0.64;
          add("trunk", x, y + 0.32 * s, z, s, 0.85 * s, s, "#76523b");
          if (rand() < 0.54) {
            for (let n = 0; n < 5; n++) {
              const w = (0.91 - n * 0.126) * s;
              add(
                "pine",
                x,
                y + (0.63 + n * 0.225) * s,
                z,
                w,
                (0.8 - n * 0.052) * s,
                w,
                season === 3 && n >= 2
                  ? "#c2dce2"
                  : ["#245744", "#296745", "#327750", "#458950", "#61a05a"][n],
              );
            }
          } else {
            const color = [
              [
                "#85af51",
                "#8abc5b",
                "#ffadbb",
                "#b1bc48",
                "#f4baba",
                "#629b49",
              ],
              [
                "#508a43",
                "#629d47",
                "#3c8741",
                "#9bbd38",
                "#539245",
                "#82aa46",
              ],
              [
                "#ba4e26",
                "#ed9d34",
                "#dc7033",
                "#cd5033",
                "#eaaa44",
                "#ac4628",
              ],
              [
                "#bcd6e1",
                "#d8ebfa",
                "#a8c7c9",
                "#bedadf",
                "#adcbd2",
                "#d7e7e9",
              ],
            ][season][Math.floor(rand() * 6)];
            for (let n = 0; n < 6; n++) {
              const a = n * 1.257,
                r = n === 5 ? 0 : 0.244 * s;
              add(
                "ball",
                x + Math.sin(a) * r,
                y + (n === 5 ? 1.22 : 0.85 + 0.19 * rand()) * s,
                z + Math.cos(a) * r,
                0.71 * s,
                0.79 * s,
                0.7 * s,
                color,
              );
            }
          }
        } else if (rand() < 0.42) {
          for (let k = 0; k < (compact ? 2 : 6); k++) {
            const a = x + rand() * 0.33,
              b = z + rand() * 0.3;
            add(
              "tuft",
              a,
              elevation(a, b, cuts) + 0.045,
              b,
              0.04,
              0.12 + rand() * 0.07,
              0.054,
              k === 1 ? "#ffecc0" : "#62913d",
            );
          }
        }
      }
    for (const [k, items] of groups) {
      const mesh = new T.InstancedMesh(shapes[k], mat, items.length);
      items.forEach(([m, c], i) => {
        mesh.setMatrixAt(i, m);
        mesh.setColorAt(i, c);
      });
      mesh.castShadow = k !== "wave" && k !== "tuft";
      mesh.receiveShadow = true;
      scene.add(mesh);
      forest.push(mesh);
    }
  }

  return {
    clearLots,
    grid,
    dispose() {
      scene.remove(earth, water, grid, ...forest);
      for (const m of forest) m.dispose();
      for (const g of [ground, river, grid.geometry, ...Object.values(shapes)])
        g.dispose();
      for (const m of [earth.material, water.material, grid.material, mat])
        m.dispose();
    },
  };
}
export function landscape(scene: T.Scene, compact = false) {
  const map = texture(),
    chunks = new Map<string, ReturnType<typeof chunk>>();
  let occupied = new Set<string>(),
    cuts: Cuts = [];
  const origin = (x: number) => Math.floor((x + 0.5) / size) * size;
  function clearLots(next: Set<string>, terrain: Cuts) {
    if (cuts !== terrain) {
      for (const m of chunks.values()) m.dispose();
      chunks.clear();
    } else {
      const dirty = new Set<string>();
      for (const id of new Set([...occupied, ...next]))
        if (occupied.has(id) !== next.has(id))
          dirty.add(id.split(",").map(Number).map(origin).join(","));
      for (const id of dirty) chunks.get(id)?.clearLots(next, terrain);
    }
    cuts = terrain;
    occupied = next;
  }
  function focus(x: number, z: number, w: number, h: number, angle: number) {
    const span = Math.hypot(w, h / 0.747) + 3;
    // A rotation-invariant footprint avoids rebuilding terrain during a turn.
    const dx = span,
      dz = span;
    const keep = new Set<string>();
    let changed = false;
    for (let i = origin(x - dx); i <= origin(x + dx); i += size)
      for (let j = origin(z - dz); j <= origin(z + dz); j += size) {
        const id = i + "," + j;
        keep.add(id);
        if (chunks.has(id)) continue;
        const m = chunk(scene, i, j, cuts, map, season, compact);
        m.grid.visible = showGrid;
        m.clearLots(occupied, cuts);
        chunks.set(id, m);
        changed = true;
      }
    for (const [id, m] of chunks)
      if (!keep.has(id)) {
        m.dispose();
        chunks.delete(id);
      }
    return changed;
  }
  let showGrid = true,
    season = 0;
  return {
    clearLots,
    focus,
    setSeason(n: number) {
      if (n === season) return;
      season = n;
      for (const m of chunks.values()) m.dispose();
      chunks.clear();
    },
    setGrid(value: boolean) {
      showGrid = value;
      for (const m of chunks.values()) m.grid.visible = value;
    },
  };
}
