import * as T from "three";
import { relief } from "./detail.ts";
import { photoMap } from "./district.ts";
import { houseStyles } from "./architecture.ts";
import type { Piece } from "./city.ts";
import type { Box } from "./streets.ts";

const atlas =
  typeof document === "undefined"
    ? null
    : new T.TextureLoader().load("./district/facades.png", () =>
        window.dispatchEvent(new Event("treesReady")),
      );
if (atlas) {
  atlas.colorSpace = T.SRGBColorSpace;
  atlas.anisotropy = 8;
}
export const blockMaterial = new T.MeshStandardMaterial({
  map: atlas,
  roughness: 0.78,
  emissive: "#ffbd73",
  emissiveIntensity: 0,
});
// Encode facade index, floor count and bay count in the per-instance RGB attribute.
// Address cells before sampling to keep the atlas edges out of the neighbouring style.
blockMaterial.onBeforeCompile = (s) => {
  const vars =
    "varying vec3 vBlock; varying vec3 vFace; varying float vSeed;\n";
  s.vertexShader =
    vars +
    s.vertexShader.replace(
      "#include <color_vertex>",
      `
 vBlock=instanceColor;vFace=normal;vSeed=dot(instanceMatrix[3].xz,vec2(7.13,17.93));
 `,
    );
  s.fragmentShader =
    vars +
    s.fragmentShader
      .replace("void main() {", relief + "void main() {")
      .replace("#include <color_fragment>", "")
      .replace(
        "#include <map_fragment>",
        `
 vec2 tile=vec2(mod(vBlock.x,2.),1.-floor(vBlock.x*.5));
 vec2 wallUV=vMapUv*vec2(abs(vFace.z)>.5?vBlock.z:1.,vBlock.y/3.);
 vec2 loc=fract(wallUV);
 vec2 uvA=tile*.5+.003+.494*loc;
 vec4 skin=textureGrad(map,uvA,.494*dFdx(wallUV),.494*dFdy(wallUV));
 vec2 cell=wallUV*3.;
 vec2 r=abs(fract(cell)-.5);
 float randomPane=fract(sin(dot(floor(cell),vec2(72.9,35.2))+vSeed)*8317.);
 float pane=(1.-smoothstep(.21,.29,r.x))*(1.-smoothstep(.29,.37,r.y))*(1.-smoothstep(.13,.36,skin.r));
 float exposure=.8+fract(sin(vSeed)*345.)*.39;
 // Gravel and concrete on the roof, weathered concrete over the facades.
 vec3 wallMean=textureLod(wallMap,vMapUv,9.).rgb;
 vec3 weather=texture2D(wallMap,abs(vFace.y)>.5?vMapUv*2.3:wallUV*.47+vSeed).rgb/wallMean;
 float skinH=dot(skin.rgb,vec3(.3,.6,.1));
 diffuseColor.rgb*=mix(weather,vec3(1.),pane);
 diffuseColor.rgb*=abs(vFace.y)>.5?vec3(.24):skin.rgb*exposure*(.76+.24*smoothstep(0.,.14,vMapUv.y));
 `,
      )
      .replace(
        "#include <normal_fragment_maps>",
        `#include <normal_fragment_maps>
 if(abs(vFace.y)<.5){
  vec2 gx=.494*dFdx(wallUV),gy=.494*dFdy(wallUV);
  float ax=dot(textureGrad(map,uvA+gx,gx,gy).rgb,vec3(.3,.6,.1)),ay=dot(textureGrad(map,uvA+gy,gx,gy).rgb,vec3(.3,.6,.1));
  normal=reliefNormal(normal,skinH,ax,ay,.012);
 }`,
      )
      .replace(
        "#include <emissivemap_fragment>",
        `
 totalEmissiveRadiance*=pane*step(.64,randomPane)*(.3+.7*randomPane);
 `,
      )
      .replace(
        "#include <roughnessmap_fragment>",
        `#include <roughnessmap_fragment>
 roughnessFactor=mix(roughnessFactor,.1,pane);`,
      )
      .replace(
        "#include <metalnessmap_fragment>",
        `#include <metalnessmap_fragment>
 metalnessFactor=mix(metalnessFactor,.5,pane);`,
      );
  s.uniforms.wallMap = { value: atlas ? photoMap("concrete_wall_008_diff") : null };
  s.fragmentShader = "uniform sampler2D wallMap;\n" + s.fragmentShader;
};
export function streetSeed(p: Pick<Piece, "x" | "z">) {
  let n = Math.imul(p.x + 197, 74531) ^ Math.imul(p.z - 29, 192847);
  n = Math.imul(n ^ (n >>> 16), 0x45d9f3b);
  return (n ^ (n >>> 16)) >>> 0;
}
export type Skin = (
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  d: number,
  style: number,
  floors: number,
  bays: number,
) => void;
export function cityBlock(
  p: Piece,
  box: Box,
  tree: (x: number, y: number, z: number, size: number) => void,
  skin: Skin,
  lod: boolean,
  width: number,
  depth: number,
  insert?: import("./district.ts").Insert,
) {
  const retail = [
    "bank",
    "fashion",
    "cafe",
    "book",
    "market",
    "bakery",
    "restaurant",
    "pharmacy",
    "flower",
    "barber",
  ].includes(p.kind);
  const seed = streetSeed(p),
    office = p.kind === "office",
    hotel = p.kind === "hotel";
  const style = office
    ? seed % 3 === 1
      ? 1
      : 2
    : p.kind === "bank"
      ? (seed % 2) * 2
      : hotel
        ? (seed % 2) * 2
        : p.kind === "loft"
          ? 1
          : p.kind === "tower"
            ? [2, 3, 2, 0][seed % 4]
            : [0, 1, 3, 3, 1, 0, 2][seed % 7];
  const form = (seed >>> 6) % 5;
  const height = retail
    ? p.kind === "bank"
      ? 3
      : 2
    : office
      ? 7
      : hotel
        ? 5
        : houseStyles[p.kind as keyof typeof houseStyles][0];
  const count = Math.max(
    retail ? 1 : 2,
    height + p.level - 2 + ((seed >>> 12) % (height > 5 ? 4 : 3)),
  );
  const unit = office ? 0.292 : 0.246 + (seed % 5) * 0.009;
  const w = 0.73 + ((seed >>> 8) % 5) * 0.038,
    d = 0.61 + ((seed >>> 10) % 4) * 0.041;
  const edge = ["#d4c3a6", "#5b5550", "#454e54", "#ded5c3"][style];
  const wall = ["#b8a184", "#9f6952", "#525b62", "#c2beaf"][style];
  const dark = "#363c3e",
    glass = "#365461",
    side = seed % 2 ? 1 : -1;
  const base = retail ? 0.54 : 0.36;
  box(0, 0.044, 0, 0.988, 0.02, 0.986, "#b6b4ad");
  box(0, 0.197, 0, w, 0.302, d, wall);
  for (const s of [-1, 1]) {
    if (s === 1 && insert) {
      for (let j = -1; j <= 1; j++) {
        const width = w * 0.299,
          offset = j * w * 0.313;
        const unit =
          j === 0 ? (retail ? "store" : "entry") : retail ? "mill" : "bay";
        if (!insert(unit, offset, 0.19, d * 0.5 + 0.017, width, 0.23, 0))
          box(offset, 0.19, d * 0.5 + 0.005, width, 0.235, 0.012, glass);
      }
    } else box(0, 0.195, s * (d * 0.5 + 0.005), w * 0.93, 0.248, 0.014, glass);
    for (let i = -3; i <= 3; i += s === 1 ? 2 : 1)
      box(
        i * w * 0.155,
        0.193,
        s * (d * 0.5 + 0.019),
        0.018,
        0.29,
        0.024,
        i % 3 ? dark : edge,
      );
    box(s * (w * 0.5 + 0.003), 0.189, 0, 0.013, 0.19, d * 0.78, glass);
    for (const i of [-1, 0, 1])
      box(
        s * (w * 0.5 + 0.013),
        0.184,
        i * d * 0.293,
        0.023,
        0.267,
        0.021,
        wall,
      );
  }
  box(0, 0.339, 0, w + 0.042, 0.044, d + 0.059, edge);
  box(0, 0.073, d * 0.5 + 0.068, 0.287, 0.029, 0.137, "#a8a49c");
  box(0, 0.305, d * 0.5 + 0.059, 0.32, 0.022, 0.154, dark);
  for (const s of [-1, 1])
    box(s * 0.113, 0.18, d * 0.5 + 0.043, 0.026, 0.245, 0.071, edge);
  if (retail) {
    const accent = ["#2e5354", "#4e514b", "#304961", "#783f35", "#806644"][
      seed % 5
    ];
    for (const s of [-1, 1]) {
      box(0, 0.418, s * 0.34, w, 0.18, 0.069, accent);
      box(0, 0.34, s * 0.369, w + 0.018, 0.013, 0.044, edge);
      box(0, 0.533, s * 0.369, w + 0.02, 0.013, 0.047, edge);
      box(s * (w / 2 - 0.023), 0.258, 0, 0.052, 0.45, d + 0.01, wall);
    }
    box(0, 0.421, 0, w, 0.21, d * 0.9, wall);
    if (p.kind !== "bank" && seed % 2) {
      box(0, 0.38, 0.421, w * 0.94, 0.022, 0.122, accent);
      box(0, 0.357, 0.48, w * 0.94, 0.041, 0.009, accent);
    }
  }
  const split = form === 1 || form === 3;
  const setback = form === 0 || form === 4;
  const n = split
    ? Math.max(1, Math.floor(count * 0.48))
    : setback
      ? count - 1
      : count;
  const top = base + count * unit;
  function stack(
    x: number,
    z: number,
    b: number,
    t: number,
    a: number,
    y: number,
    num: number,
  ) {
    const h = unit * num;
    skin(
      x,
      y + h / 2,
      z,
      b,
      h,
      t,
      a,
      num,
      Math.max(1, Math.round(b * width * 1.23)),
    );
    const cap = y + h;
    box(x, cap + 0.006, z, b + 0.025, 0.019, t + 0.026, edge);
    box(x, cap + 0.017, z, b, 0.01, t, "#656566");
    for (const s of [-1, 1]) {
      box(x, cap + 0.04, z + s * t * 0.5, b, 0.048, 0.012, edge);
      box(x + s * b * 0.5, cap + 0.04, z, 0.013, 0.048, t, edge);
    }
    if (a === 0 || a === 3) {
      for (let i = 0; i < num; i++) {
        const fy = y + i * unit;
        if (a === 0 && (i % 3 !== 1 || lod)) continue;
        const size = b * (a === 0 ? 0.99 : 0.344),
          cx = x + (a === 0 ? 0 : side * b * 0.31);
        box(cx, fy + 0.007, z + t / 2 + 0.038, size, 0.017, 0.094, edge);
        box(cx, fy + 0.092, z + t / 2 + 0.078, size, 0.008, 0.009, dark);
        if (!lod)
          for (let j = -3; j <= 3; j++)
            box(
              cx + (size * j) / 6.2,
              fy + 0.056,
              z + t / 2 + 0.078,
              0.005,
              0.086,
              0.005,
              dark,
            );
      }
    }
    if (a === 2)
      for (const s of [-1, 1]) {
        for (const j of [-1, 1])
          box(
            x + s * b * 0.46,
            y + h / 2,
            z + j * t * 0.5,
            0.019,
            h,
            0.023,
            "#767e82",
          );
      }
  }
  stack(0, 0, w, d, style, base, n);
  const tx = split ? side * w * 0.134 : 0,
    tz = setback ? -0.059 : 0,
    tw = split ? w * 0.698 : setback ? w * 0.862 : w,
    td = setback ? d * 0.72 : split ? d * 0.87 : d;
  if (n < count)
    stack(tx, tz, tw, td, form === 4 ? 2 : style, base + n * unit, count - n);
  if (form === 2 || split) {
    const cx = -side * (w * 0.5 - 0.061),
      high = base + n * unit;
    box(cx, high / 2, -0.074, 0.164, high + 0.09, d * 0.56, wall);
    box(cx, high + 0.049, -0.074, 0.181, 0.026, d * 0.589, dark);
    for (let i = 0; i < n; i++)
      box(
        cx - side * 0.084,
        base + unit * (i + 0.54),
        -0.089,
        0.012,
        0.114,
        0.122,
        glass,
      );
  }
  if (style === 0 && form !== 4) {
    for (const s of [-1, 1]) {
      box(
        tx + s * tw * 0.375,
        top + 0.105,
        tz,
        tw * 0.33,
        0.026,
        td + 0.02,
        "#474d51",
        -s * 0.71,
      );
      box(
        tx,
        top + 0.103,
        tz + s * td * 0.491,
        tw * 0.61,
        0.164,
        0.02,
        "#55595b",
      );
    }
    box(tx, top + 0.18, tz, tw * 0.54, 0.03, td, "#535558");
    for (let k = 0; k < 8; k++)
      box(
        tx,
        top + 0.045 + 0.017 * k,
        tz,
        tw * (0.98 - k * 0.063),
        0.018,
        td - 0.008,
        "#464d52",
      );
    for (const s of [-1, 1])
      box(
        tx + s * tw * 0.168,
        top + 0.107,
        tz + td * 0.508,
        0.075,
        0.105,
        0.026,
        glass,
      );
  } else {
    const ax = tx + side * tw * 0.19;
    box(ax, top + 0.097, tz - td * 0.21, tw * 0.31, 0.146, td * 0.341, wall);
    box(ax, top + 0.175, tz - td * 0.21, tw * 0.334, 0.018, td * 0.377, dark);
    for (let i = 0; i < 1 + ((seed >>> 4) % 3); i++) {
      const z = tz + td * (i * 0.23 - 0.26),
        x = tx - side * tw * 0.243;
      box(x, top + 0.065, z, 0.103, 0.073, 0.093, "#a8a59e");
      box(x, top + 0.104, z, 0.073, 0.008, 0.072, dark);
      if (!lod)
        for (let j = -2; j <= 2; j++)
          box(x + j * 0.014, top + 0.11, z, 0.004, 0.005, 0.073, "#acb0af");
    }
    if (!lod && seed % 3 === 1)
      box(ax, top + 0.266, tz - td * 0.21, 0.006, 0.233, 0.006, dark);
  }
  if ((seed >>> 7) % 3) {
    for (const s of [-1, 1]) {
      box(s * 0.344, 0.068, 0.43, 0.205, 0.039, 0.096, "#5b6347");
      tree(s * 0.345, 0.086, 0.425, 0.29 + ((seed >>> 5) % 4) * 0.05);
    }
  }
}
