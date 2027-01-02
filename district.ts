import * as T from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { HDRLoader } from "three/addons/loaders/HDRLoader.js";
const base = "./district/";
import { thin } from "./thin.ts";
type Part = T.Mesh<T.BufferGeometry, T.MeshStandardMaterial>;
const modules = new Map<string, Part[]>();
export const loadedModules = () => Array.from(modules.keys());
export const firParts = () => modules.get("BlackFir");
export async function loadDistrict(scene: T.Scene, refresh: () => void) {
  const loader = new GLTFLoader();
  const tasks = [
    "modular_urban_apartments_facade",
    "modular_factory_facade",
    "fire_hydrant",
    "fir",
  ].map(async (id) => {
    const { scene: model } = await loader.loadAsync(base + id + ".glb");
    if (id === "fire_hydrant") model.name = "hydrant";
    for (const unit of id === "fire_hydrant" ? [model] : model.children) {
      const bounds = new T.Box3().setFromObject(unit),
        size = bounds.getSize(new T.Vector3()),
        center = bounds.getCenter(new T.Vector3());
      const parts: Part[] = [];
      unit.traverse((object) => {
        if (!(object instanceof T.Mesh)) return;
        const part = object as Part;
        // The scans ask for the physical model. Its extra lobes cost a lot and
        // cannot be seen from a city camera.
        if (part.material instanceof T.MeshPhysicalMaterial)
          part.material = new T.MeshStandardMaterial().copy(part.material);
        part.geometry
          .applyMatrix4(part.matrixWorld)
          .translate(-center.x, -center.y, -center.z)
          .scale(1 / size.x, 1 / size.y, 1 / size.z);
        if (id === "fir") {
          part.material.side = T.DoubleSide;
          if (part.material.name.includes("twig"))
            part.geometry = thin(part.geometry, 0.12).geometry;
          else if (part.material.name.includes("trunk"))
            part.geometry = thin(part.geometry, 0.3).geometry;
          part.material.roughness = 0.92;
        } else if (
          part.material.transparent ||
          part.material.name.includes("glass")
        )
          part.material = glass;
        parts.push(part);
      });
      modules.set(unit.name, parts);
    }
    refresh();
  });
  tasks.push(
    new HDRLoader().loadAsync(base + "sky.hdr").then((t) => {
      t.mapping = T.EquirectangularReflectionMapping;
      scene.environment = t;
      refresh();
    }),
  );
  for (const r of await Promise.allSettled(tasks))
    if (r.status === "rejected") console.warn(r.reason);
}
export function interiorLighting(material: T.MeshStandardMaterial) {
  material.onBeforeCompile = (s) => {
    s.vertexShader =
      "varying float lit;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
 vec3 floorCell=floor(instanceMatrix[3].xyz*vec3(4.,3.6,4.));
 lit=step(.42,fract(sin(dot(floorCell,vec3(15.67,9.87,41.79)))*874.38));`,
      );
    s.fragmentShader =
      "varying float lit;\n" +
      s.fragmentShader.replace(
        "#include <emissivemap_fragment>",
        "#include <emissivemap_fragment>\n totalEmissiveRadiance*=mix(.028,1.,lit);",
      );
  };
}
export const glass = new T.MeshStandardMaterial({
  color: "#364654",
  roughness: 0.21,
  metalness: 0.55,
  emissive: "#ffc581",
  emissiveIntensity: 0,
});
interiorLighting(glass);
export type Insert = (
  name: string,
  x: number,
  y: number,
  z: number,
  width: number,
  height: number,
  yaw: number,
) => boolean;
export function catalog() {
  const groups = new Map<Part, T.Matrix4[]>();
  function attach(root: T.Matrix4): Insert {
    return (name, x, y, z, w, h, yaw) => {
      const parts = modules.get(name);
      if (!parts) return false;
      const m = new T.Matrix4()
        .makeRotationY(yaw)
        .scale(new T.Vector3(w, h, name === "hydrant" ? w : 0.031))
        .setPosition(x, y, z)
        .premultiply(root);
      for (const p of parts) {
        if (!groups.has(p)) groups.set(p, []);
        groups.get(p)!.push(m);
      }
      return true;
    };
  }
  function flush(scene: T.Scene, meshes: T.InstancedMesh[]) {
    for (const [p, transforms] of groups) {
      const inst = new T.InstancedMesh(
        p.geometry,
        p.material,
        transforms.length,
      );
      transforms.forEach((m, i) => inst.setMatrixAt(i, m));
      inst.receiveShadow = true;
      meshes.push(inst);
      scene.add(inst);
    }
  }
  return { attach, flush };
}
const cache = new Map<string, T.Texture>();
/** A single photographed colour map, without relief or roughness files. */
export function photoMap(id: string, repeating = true) {
  const path = base + id + ".webp";
  if (!cache.has(path)) {
    const map = new T.TextureLoader().load(path, () =>
      window.dispatchEvent(new Event("treesReady")),
    );
    if (repeating) map.wrapS = map.wrapT = T.RepeatWrapping;
    map.anisotropy = 8;
    map.colorSpace = T.SRGBColorSpace;
    cache.set(path, map);
  }
  return cache.get(path)!;
}
export function textureSet(id: string, repeat = 1) {
  function fetchMap(suffix: string) {
    const path = base + id + "_" + suffix + ".webp";
    if (!cache.has(path)) {
      const map = new T.TextureLoader().load(path, () =>
        window.dispatchEvent(new Event("treesReady")),
      );
      map.wrapS = map.wrapT = T.RepeatWrapping;
      map.repeat.setScalar(repeat);
      map.anisotropy = 4;
      if (suffix === "diff") map.colorSpace = T.SRGBColorSpace;
      cache.set(path, map);
    }
    return cache.get(path)!;
  }
  const arm = fetchMap("arm");
  return {
    map: fetchMap("diff"),
    normalMap: fetchMap("nor_gl"),
    normalScale: new T.Vector2(0.48, 0.48),
    roughnessMap: arm,
    metalnessMap: arm,
    metalness: 1,
    aoMap: arm,
  };
}
let walls: T.MeshStandardMaterial | undefined;
export function brick() {
  return (walls ??= new T.MeshStandardMaterial(textureSet("brick", 1.32)));
}
const streets = new Map<string, T.MeshStandardMaterial>();
export function paving(id: string) {
  if (!streets.has(id)) {
    const mat = new T.MeshStandardMaterial(textureSet(id));
    mat.onBeforeCompile = (shader) => {
      shader.vertexShader = shader.vertexShader.replace(
        "#include <uv_vertex>",
        `
 #include <uv_vertex>
 vec3 pavementWorld=(instanceMatrix*vec4(position,1.)).xyz;
 vec2 pavingUV=(pavementWorld.xz+abs(normal.xz)*pavementWorld.y)*2.2;
 vMapUv=pavingUV;
 vNormalMapUv=pavingUV;
 vRoughnessMapUv=pavingUV;
 vMetalnessMapUv=pavingUV;
 vAoMapUv=pavingUV;`,
      );
    };
    if (id === "asphalt_02") {
      const base = mat.onBeforeCompile;
      mat.customProgramCacheKey = () => "worn-asphalt";
      mat.onBeforeCompile = (shader, renderer) => {
        base.call(mat, shader, renderer);
        const vars = "varying vec3 vLane;\n";
        shader.vertexShader =
          vars +
          shader.vertexShader.replace(
            "#include <begin_vertex>",
            `#include <begin_vertex>
       vec2 sizeXZ=vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[2].xyz));
       vLane=vec3((sizeXZ.x>sizeXZ.y?position.z:position.x)*min(sizeXZ.x,sizeXZ.y),min(sizeXZ.x,sizeXZ.y),max(sizeXZ.x,sizeXZ.y));`,
          );
        shader.fragmentShader =
          vars +
          shader.fragmentShader.replace(
            "#include <map_fragment>",
            `#include <map_fragment>
       vec3 grain=texture2D(map,vMapUv*.22+vec2(.31,.82)).rgb;
       float lane=abs(vLane.x);
       float grooves=1.-smoothstep(.008,.041,abs(abs(lane-.097)-.055));
       float gutter=1.-smoothstep(.002,.066,.5*vLane.y-lane);
       float drive=step(.94,vLane.z)*step(.59,vLane.y);
       diffuseColor.rgb=mix(diffuseColor.rgb,grain,.27)*(1.53+drive*(.18-.38*grooves-.47*gutter));`,
          );
      };
    }
    streets.set(id, mat);
  }
  return streets.get(id)!;
}
