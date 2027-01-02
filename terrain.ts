import { landExtent, landMask } from "./groundcover.ts";
import { photoMap, textureSet, firParts } from "./district";
import { canopy, trunk, canopyMat, bark, linden, spruce } from "./foliage";
import { water as flow } from "./water";
import * as T from "three";
import {
  terrainIndex,
  elevation,
  waterDistance,
  hash,
  type Cuts,
} from "./world";
// Bake of the full-resolution fir carries fine needles omitted by mesh simplification.
const firCards = new T.MeshLambertMaterial({
  map:
    typeof document === "undefined"
      ? null
      : new T.TextureLoader().load("./district/fir-canopy.webp", () =>
          window.dispatchEvent(new Event("treesReady")),
        ),
  alphaTest: 0.26,
  side: T.DoubleSide,
  color: "#c3d8b4",
  emissive: "#141d10",
});
if (firCards.map) firCards.map.colorSpace = T.SRGBColorSpace;
const branches = new T.PlaneGeometry(1.27, 1);
// Soil has one roughness. Its packed map would cost three reads per pixel.
function matte(set: ReturnType<typeof textureSet>) {
  return {
    map: set.map,
    normalMap: set.normalMap,
    normalScale: set.normalScale,
  };
}
const size = 16;
function texture() {
  const t = new T.TextureLoader().load("./field.webp", () =>
    window.dispatchEvent(new Event("treesReady")),
  );
  t.colorSpace = T.SRGBColorSpace;
  t.repeat.setScalar(3);
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.anisotropy = 4;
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
    size * (compact ? 2 : 3),
    size * (compact ? 2 : 3),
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
      ...(season === 3
        ? {}
        : compact
          ? { map }
          : matte(textureSet("aerial_grass_rock", 3))),
      vertexColors: true,
      roughness: 1,
    }),
  );

  const sand = new T.Float32BufferAttribute(new Float32Array(colors.count), 1);
  ground.setAttribute("shore", sand);
  if (!compact && season !== 3) {
    const beach = textureSet("gravelly_sand", 3);
    earth.material.onBeforeCompile = (s) => {
      s.uniforms.urbanMask = { value: landMask };
      s.uniforms.landExtent = { value: landExtent };
      s.uniforms.courtMap = { value: textureSet("concrete_pavement").map };
      s.uniforms.beach = { value: beach.map };
      s.uniforms.bladeMap = { value: photoMap("leafy_grass_diff") };
      s.vertexShader =
        "attribute float shore;varying float mixSand;varying vec2 site;\n" +
        s.vertexShader.replace(
          "#include <begin_vertex>",
          "#include <begin_vertex>\n mixSand=shore;site=position.xz;",
        );
      s.fragmentShader =
        "uniform sampler2D beach,urbanMask,courtMap,bladeMap;uniform vec4 landExtent;varying float mixSand;varying vec2 site;\n" +
        s.fragmentShader
          .replace(
            "#include <map_fragment>",
            `vec3 coverage=texture2D(urbanMask,(site-landExtent.xy)/landExtent.zw).rgb;
          vec3 grass=texture2D(map,vMapUv).rgb;
          vec3 detail=texture2D(map,site*.84).rgb;
          float leaf=dot(grass,vec3(.3,.6,.1));
          float fine=dot(detail,vec3(.3,.6,.1));
          float patchy=.5+.5*sin(site.x*.53+sin(site.y*.71)*1.7)*cos(site.y*.47+sin(site.x*.39));
          float tone=clamp(.55+leaf*2.1+fine*1.9,.62,1.5);
          // Meadow outside town, mown and slightly cooler around buildings.
          grass=mix(vec3(.088,.138,.042),vec3(.142,.166,.064),patchy)*tone;
          float mown=.94+.1*step(.5,fract((site.x+site.y)*1.9));
          grass=mix(grass,vec3(.074,.142,.036)*tone*mown,coverage.g*.85);
          // Photographed blades up close, broken by a second scale further out.
          vec3 bladeMean=textureLod(bladeMap,site,9.).rgb;
          vec3 blades=texture2D(bladeMap,site*.9).rgb/bladeMean;
          vec3 clumps=texture2D(bladeMap,site*.23+.4).rgb/bladeMean;
          grass*=clamp(blades,.2,2.4)*mix(vec3(1.),clamp(clumps,.5,1.6),.6);
          float slab=dot(texture2D(courtMap,site*.704).rgb,vec3(.3,.6,.1));
          vec2 seam=abs(fract(site*4.)-.5);
          vec3 paving=vec3(.30,.292,.272)*(.62+slab*1.5)*(1.-.2*smoothstep(.465,.49,max(seam.x,seam.y)));
          // The meadow tint of the vertices must not colour the slabs.
          paving*=dot(vColor.rgb,vec3(.333))/max(vColor.rgb,vec3(.05))*.8;
          vec3 lawn=mix(grass*.84,paving,coverage.r);
          diffuseColor.rgb *= mix(lawn,texture2D(beach,vMapUv*2.).rgb,mixSand*(1.-coverage.r));
          diffuseColor.rgb *= 1.-.55*coverage.b;`,
          )
          .replace(
            "#include <lights_physical_fragment>",
            "#include <lights_physical_fragment>\n // Grass and asphalt do not mirror the sky at low angles.\n material.specularF90=.1;",
          );
    };
  }
  earth.receiveShadow = true;
  // Ground comes after the buildings that hide much of it.
  earth.renderOrder = 500;
  scene.add(earth);
  // Land, beach, grid and river use the same samples. Mobile water uses
  // every second vertex in both dimensions.
  const resolution = size * (compact ? 1 : 3);
  const vertices = ground.attributes.position;
  const shores = new Float32Array(vertices.count);
  let possible = false;
  for (let i = 0; i < vertices.count; i++) {
    const x = vertices.getX(i),
      z = vertices.getZ(i);
    const d = waterDistance(x, z, cuts);
    shores[i] = d;
    vertices.setY(i, elevation(x, z, cuts, d));
    if (d < 1.5) possible = true;
  }
  const river = possible
    ? new T.PlaneGeometry(size, size, resolution, resolution)
        .rotateX(-Math.PI / 2)
        .translate(cx, 0, cz)
    : new T.BufferGeometry();
  const waterColor = new T.Color(),
    deepBlue = new T.Color("#16343d"),
    shallow = new T.Color("#5d8178");
  const wc = [],
    deep: number[] = [];
  let wet = false;
  for (let i = 0; i < (river.attributes.position?.count ?? 0); i++) {
    const x = river.attributes.position.getX(i),
      z = river.attributes.position.getZ(i);
    const index = compact
      ? 2 *
        (Math.floor(i / (resolution + 1)) * (2 * resolution + 1) +
          (i % (resolution + 1)))
      : i;
    const d = shores[index],
      mix = Math.min(1, d * 0.68);
    if (mix < 1) wet = true;
    deep.push(-0.12 - vertices.getY(index));
    const col = waterColor
      .copy(deepBlue)
      .lerp(shallow, mix ** 3)
      .multiplyScalar(0.97 + 0.05 * Math.sin(x * 7 + z * 16));
    wc.push(col.r, col.g, col.b);
  }
  river.setAttribute("color", new T.Float32BufferAttribute(wc, 3));
  river.setAttribute("deep", new T.Float32BufferAttribute(deep, 1));
  const water = new T.Mesh(
    river,
    compact
      ? new T.MeshStandardMaterial({
          vertexColors: true,
          roughness: 0.09,
          metalness: 0.12,
          envMapIntensity: 1.25,
        })
      : flow(),
  );
  water.position.y = -0.12;
  water.receiveShadow = true;
  water.renderOrder = 501;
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
    pine: new T.PlaneGeometry(),
    ball: new T.PlaneGeometry(),
    rock: compact
      ? new T.IcosahedronGeometry(0.5)
      : new T.DodecahedronGeometry(0.5),

    tuft: new T.ConeGeometry(0.5, 1, 4),
  };
  const mat = new T.MeshStandardMaterial({
    roughness: 1,
  });
  const stone = new T.MeshStandardMaterial(
    compact ? {} : textureSet("stone", 1),
  );
  const forest: T.InstancedMesh[] = [];
  let deciduous: T.InstancedMesh | undefined;
  let pine: T.InstancedMesh | undefined,
    trees: T.InstancedMesh[] = [];
  function detail(near: boolean) {
    const parts = firParts();
    if (!pine || !parts || compact || season === 3 || near === !pine.visible)
      return false;
    if (near && !trees.length) {
      if (deciduous)
        for (const [g, material] of [
          [canopy, canopyMat],
          [trunk, bark],
        ] as const) {
          const mesh = new T.InstancedMesh(g, material, deciduous.count);
          mesh.instanceMatrix.copy(deciduous.instanceMatrix);
          if (deciduous.instanceColor)
            mesh.instanceColor = new T.InstancedBufferAttribute(
              deciduous.instanceColor.array.slice(),
              3,
            );
          mesh.castShadow = mesh.receiveShadow = true;
          forest.push(mesh);
          trees.push(mesh);
          scene.add(mesh);
        }
      for (const part of [
        ...parts,
        { geometry: branches, material: firCards },
      ]) {
        const cards = part.geometry === branches;
        const inst = new T.InstancedMesh(
          part.geometry,
          part.material,
          pine.count * (cards ? 4 : 1),
        );
        const m = new T.Matrix4();
        for (let i = 0; i < pine.count; i++) {
          pine.getMatrixAt(i, m);
          // Keep the original trunk base while normalizing the imported canopy.
          const h = m.elements[5];
          m.elements[13] += h * 0.08;
          m.scale(new T.Vector3(0.83, 1, 0.61));
          if (cards)
            for (let j = 0; j < 4; j++)
              inst.setMatrixAt(
                i * 4 + j,
                m
                  .clone()
                  .multiply(new T.Matrix4().makeRotationY((j * Math.PI) / 4)),
              );
          else inst.setMatrixAt(i, m);
        }
        inst.receiveShadow = true;
        inst.castShadow = true;
        forest.push(inst);
        trees.push(inst);
        scene.add(inst);
      }
    }
    if (deciduous) deciduous.visible = !near;
    pine.visible = !near;
    for (const t of trees) t.visible = near;
    return true;
  }
  let previous: Cuts | undefined;
  function clearLots(occupied: Set<string>, cuts: Cuts) {
    if (previous !== cuts) {
      previous = cuts;
      const col = new T.Color(),
        light = new T.Color(1.04, 1.16, 1.08),
        grass = new T.Color("#9aa48a"),
        pale = new T.Color("#d2d6c7"),
        hill = new T.Color("#abac8a"),
        beachTint = new T.Color("#d3c6a8"),
        winter = new T.Color("#d3e3ef"),
        fall = new T.Color("#d7a05c"),
        spring = new T.Color("#9fb850");
      const pos = ground.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i),
          z = pos.getZ(i),
          d = shores[i],
          y = pos.getY(i);
        const n =
          Math.sin(x * 1.6 + z * 0.8) * 0.14 +
          Math.sin(z * 2 - x * 0.33) * 0.09 +
          Math.cos(x * 9 + z * 4) * 0.025 +
          Math.sin(38 * x + 25 * z) * 0.055;
        col
          .copy(grass)
          .lerp(pale, 0.48 + n * 1.6)
          .lerp(hill, Math.max(y, 0) * 0.34)
          .lerp(beachTint, Math.max(0, Math.min(1, (1.99 + n - d) * 2.6)));
        if (season === 3) col.lerp(winter, 0.84);
        else if (season === 2) col.lerp(fall, 0.44);
        else if (season === 1) col.lerp(spring, 0.26);
        sand.setX(i, 1 - T.MathUtils.smoothstep(d + n, 1.18, 2.18));
        if (season !== 3) col.multiply(light).multiplyScalar(1.5);
        colors.setXYZ(i, col.r, col.g, col.b);
      }
      pos.needsUpdate = colors.needsUpdate = true;
      ground.computeVertexNormals();
      ground.computeBoundingSphere();
      // Grid vertices coincide with the ground lattice. Reuse the sampled heights.
      const subdivisions = compact ? 2 : 3,
        steps = size * subdivisions;
      const lines = new Float32Array(size * steps * 12);
      let offset = 0;
      function line(i: number, j: number) {
        const index = j * (steps + 1) + i;
        lines[offset++] = pos.getX(index);
        lines[offset++] = Math.max(-0.12, pos.getY(index)) + 0.018;
        lines[offset++] = pos.getZ(index);
      }
      for (let a = 0; a < steps; a += subdivisions)
        for (let i = 0; i < steps; i++) {
          line(a, i);
          line(a, i + 1);
          line(i, a);
          line(i + 1, a);
        }
      grid.geometry.dispose();
      grid.geometry = new T.BufferGeometry().setAttribute(
        "position",
        new T.BufferAttribute(lines, 3),
      );
    }
    for (const m of forest) {
      scene.remove(m);
      m.dispose();
    }
    forest.length = 0;
    pine = undefined;
    deciduous = undefined;
    trees = [];
    type Shape = keyof typeof shapes;
    const groups = new Map<Shape, [T.Matrix4, T.Color][]>();
    let seed = 1267;
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    for (let i = ox; i < ox + size; i++)
      for (let j = oz; j < oz + size; j++) {
        seed = 1 + Math.floor(hash(i, j, cuts.seed ?? 1267) * 2147483645);
        const hidden =
          occupied.has(i + "," + j) ||
          (cuts[0]?.hub
            ? Math.hypot(i - 10, j) < 6.7 ||
              ((cuts[0].capacity ?? 8) === 8 &&
                Math.abs(Math.abs(i - 10) - Math.abs(j)) <= 1)
            : i >= 13 && i <= 15 && j === 1);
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
          if (hidden) return;
          if (!groups.has(k)) groups.set(k, []);
          groups.get(k)!.push([
            new T.Matrix4()
              .makeRotationY(rot)
              .scale(new T.Vector3(w, h, d))
              .setPosition(a, b, c),
            new T.Color(color).multiplyScalar(tint),
          ]);
        }
        if (y < -0.12) continue;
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
        if (rand() < 0.055 && Math.hypot(i, j) > 2.5) {
          const pine = rand() < 0.41,
            s = 0.66 + rand() * 0.8;
          const tint =
            season === 3
              ? "#d3e1e6"
              : season === 2 && !pine
                ? ["#ff9849", "#eb793a", "#ffd85d"][Math.floor(rand() * 3)]
                : ["#a9c0a0", "#cfcba0", "#9dbba6", "#bccf9f"][
                    Math.floor(rand() * 4)
                  ];
          add(
            pine ? "pine" : "ball",
            x,
            y + s * (pine ? 0.52 : 0.42),
            z,
            s * (pine ? 0.72 : 0.83 + 0.21 * Math.sin(x * 13 + z)),
            s * (pine ? 1.24 : 1),
            s,
            tint,
          );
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
      const mesh = new T.InstancedMesh(
        shapes[k],
        k === "pine"
          ? spruce
          : k === "ball"
            ? linden
            : k === "rock"
              ? stone
              : mat,
        items.length,
      );
      items.forEach(([m, c], i) => {
        mesh.setMatrixAt(i, m);
        mesh.setColorAt(i, c);
      });
      if (k === "ball") deciduous = mesh;
      if (k === "pine") pine = mesh;
      mesh.castShadow = k !== "tuft";
      mesh.receiveShadow = k !== "pine" && k !== "ball";
      scene.add(mesh);
      forest.push(mesh);
    }
  }

  return {
    clearLots,
    grid,
    detail,
    dispose() {
      scene.remove(earth, water, grid, ...forest);
      for (const m of forest) m.dispose();
      for (const g of [ground, river, grid.geometry, ...Object.values(shapes)])
        g.dispose();
      for (const m of [
        earth.material,
        ...(compact ? [water.material] : []),
        grid.material,
        mat,
        stone,
      ])
        m.dispose();
    },
  };
}
export function landscape(scene: T.Scene, compact = false) {
  const map = texture(),
    chunks = new Map<string, ReturnType<typeof chunk>>();
  let occupied = new Set<string>(),
    cuts: Cuts = [];
  let localCuts = terrainIndex(cuts, size);
  const origin = (x: number) => Math.floor((x + 0.5) / size) * size;
  function clearLots(next: Set<string>, terrain: Cuts) {
    if (cuts !== terrain) {
      localCuts = terrainIndex(terrain, size);
      for (const m of chunks.values()) m.dispose();
      chunks.clear();
    } else {
      const dirty = new Set<string>();
      for (const id of new Set([...occupied, ...next]))
        if (occupied.has(id) !== next.has(id))
          dirty.add(id.split(",").map(Number).map(origin).join(","));
      for (const id of dirty) chunks.get(id)?.clearLots(next, localCuts(id));
    }
    cuts = terrain;
    occupied = next;
  }
  function focus(
    x: number,
    z: number,
    w: number,
    h: number,
    angle: number,
    near = false,
  ) {
    const span = Math.hypot(w, h / 0.747) + 3;
    // Keep the rotating view covered. Prepare the next strip before it enters view.
    const dx = x - lastX,
      dz = z - lastZ;
    lastX = x;
    lastZ = z;
    if (dx || dz) {
      const factor = 6 / Math.hypot(dx, dz);
      aheadX = dx * factor;
      aheadZ = dz * factor;
    }
    const keep = new Set<string>();
    const missing: {
      id: string;
      i: number;
      j: number;
      priority: number;
      required: boolean;
    }[] = [];
    let changed = false;
    if (stale) {
      for (const m of chunks.values()) m.dispose();
      chunks.clear();
      stale = false;
    }
    const edge = span + 7;
    for (let i = origin(x - edge); i <= origin(x + edge); i += size)
      for (let j = origin(z - edge); j <= origin(z + edge); j += size) {
        const id = i + "," + j;
        keep.add(id);
        const u = i + 7.5 - x,
          v = j + 7.5 - z;
        const current = chunks.get(id);
        if (current) {
          if (current.detail(near && Math.hypot(u, v) < 15)) changed = true;
          continue;
        }
        const required =
          Math.max(Math.abs(u), Math.abs(v)) <= span + size / 2 - 3;
        const priority = Math.hypot(u - aheadX, v - aheadZ);
        missing.push({ id, i, j, priority, required });
      }
    missing.sort(
      (a, b) =>
        Number(b.required) - Number(a.required) || a.priority - b.priority,
    );
    pending = false;
    let built = 0;
    for (const { id, i, j, required } of missing) {
      // Teleports and abrupt zoom changes must never expose empty ground.
      if (!required && built) {
        pending = true;
        break;
      }
      const sample = localCuts(id);
      const m = chunk(scene, i, j, sample, map, season, compact);
      m.grid.visible = showGrid;
      m.clearLots(occupied, sample);
      m.detail(near && Math.hypot(i + 7.5 - x, j + 7.5 - z) < 15);
      chunks.set(id, m);
      built++;
      changed = true;
    }
    // A small hysteresis band avoids disposal churn when reversing direction.
    for (const [id, m] of chunks) {
      if (keep.has(id)) continue;
      const [i, j] = id.split(",").map(Number);
      if (
        Math.max(Math.abs(i + 7.5 - x), Math.abs(j + 7.5 - z)) <=
        edge + size / 2 + 4
      )
        continue;
      m.dispose();
      chunks.delete(id);
      changed = true;
    }
    return changed;
  }
  let pending = false,
    lastX = 0,
    lastZ = 0,
    aheadX = 0,
    aheadZ = 0;
  let showGrid = false,
    season = 0,
    stale = false;
  return {
    get pending() {
      return pending;
    },
    clearLots,
    focus,
    setSeason(n: number) {
      if (n === season) return false;
      season = n;
      // Keep the old ground on screen until the caller draws the next frame.
      stale = true;
      return true;
    },
    setGrid(value: boolean) {
      showGrid = value;
      for (const m of chunks.values()) m.grid.visible = value;
    },
  };
}
