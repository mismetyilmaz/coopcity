import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
export const foliagePlane = new T.PlaneGeometry();
function treeMaterial(file: string) {
  const map =
    typeof document === "undefined"
      ? null
      : new T.TextureLoader().load("./" + file + ".webp", () =>
          window.dispatchEvent(new Event("treesReady")),
        );
  if (map) map.colorSpace = T.SRGBColorSpace;
  const material = new T.MeshStandardMaterial({
    map,
    alphaTest: 0.21,
    color: "#fff8cb",
    roughness: 1,
    side: T.DoubleSide,
  });
  // Face the canopy towards the camera without changing the trunk's ground position.
  material.onBeforeCompile = (shader) => {
    // Soft canopy normals keep crowns shaded at distant mip levels. Preserve bark at the base.
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <map_fragment>",
      `
     #include <map_fragment>
     vec2 crown=(vMapUv-vec2(.51,.62))*vec2(2.55,2.7);
     float leaf=clamp((diffuseColor.g-diffuseColor.b)*8.,0.,1.);
     float noise=sin(crown.x*19.+sin(crown.y*22.))*cos(crown.y*16.);
     float light=clamp(.68+crown.y*.74-crown.x*.83+noise*.22,0.,1.55);
     diffuseColor.rgb *= mix(vec3(.75,.78,.8),mix(vec3(.21,.28,.25),vec3(2.45,1.95,1.48),light),.62+.38*leaf);
    `,
    );
    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <begin_vertex>",
        `
 vec3 scaleTree=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
 vec3 rightTree=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);
 vec3 upTree=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);
 vec3 localTree=rightTree*position.x*scaleTree.x+upTree*position.y*scaleTree.y;
 vec3 transformed=transpose(mat3(instanceMatrix))*localTree/(scaleTree*scaleTree);
 `,
      )
      .replace(
        "#include <defaultnormal_vertex>",
        "vec3 transformedNormal=mat3(viewMatrix)*vec3(0.,1.,0.);",
      );
  };
  return material;
}
export const linden = treeMaterial("linden"),
  spruce = treeMaterial("spruce");

// Intersecting leaf clusters sit on a branched trunk. Local geometry stays
// fixed in world space during orbit, including its projected shadow.
export const canopy = (() => {
  const points: number[] = [],
    uv: number[] = [],
    normals: number[] = [];
  for (let i = 0; i < 19; i++) {
    const angle = i * 2.39996,
      y = i / 18;
    const c = Math.cos(angle),
      s = Math.sin(angle);
    const r = (0.19 + 0.046 * Math.cos(7 * i)) * Math.sin(0.82 + y * 2.1),
      tilt = i % 4 === 0 ? 1.05 : 0.24 + 0.49 * Math.sin(i * 7.2);
    const w = 0.645 + 0.092 * Math.sin(5 * i),
      h = 0.47 + 0.08 * Math.cos(i * 7);
    for (const [u, v] of [
      [0, 0],
      [1, 1],
      [1, 0],
      [0, 0],
      [0, 1],
      [1, 1],
    ]) {
      const a = (u - 0.5) * w,
        b = (v - 0.5) * h;
      points.push(
        (r - b * Math.sin(tilt)) * c - a * s,
        -0.015 + y * 0.292 + 0.046 * Math.cos(i * 5.5) + b * Math.cos(tilt),
        (r - b * Math.sin(tilt)) * s + a * c,
      );
      uv.push(i % 2 ? 1 - u : u, 0.305 + v * 0.695);
      const radial = 0.74 - 0.26 * y;
      normals.push(
        radial * c - a * s,
        0.42 + 0.47 * y + 0.22 * v,
        radial * s + a * c,
      );
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(points, 3));
  g.setAttribute("normal", new T.Float32BufferAttribute(normals, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  return g;
})();
export const canopyMat = new T.MeshStandardMaterial({
  map: linden.map,
  alphaTest: 0.245,
  side: T.DoubleSide,
  roughness: 0.94,
});
export const trunk = (() => {
  const wood = [
    new T.CylinderGeometry(0.006, 0.021, 0.59, 7).translate(0, -0.145, 0),
  ];
  for (let i = 0; i < 6; i++) {
    const h = 0.228 + 0.043 * Math.sin(i * 2.7);
    wood.push(
      new T.CylinderGeometry(0.003, 0.011, h, 4)
        .translate(0, h / 2, 0)
        .rotateZ(-0.59 - 0.34 * Math.sin(i * 5.9))
        .rotateY(i * 2.4)
        .translate(0, -0.247 + 0.048 * i, 0),
    );
  }
  return mergeGeometries(wood);
})();
export const bark = new T.MeshStandardMaterial({
  color: "#574639",
  roughness: 1,
});

canopyMat.onBeforeCompile = (shader) => {
  shader.fragmentShader = shader.fragmentShader
    .replace(
      "#include <map_fragment>",
      `#include <map_fragment>
  vec2 leafUv=vMapUv*vec2(113.,96.);
  float clusters=cos(leafUv.x+sin(leafUv.y*1.8))*sin(leafUv.y-.47*leafUv.x);
  float edge=length((vMapUv-vec2(.463,.648))*vec2(2.96,2.88));
  diffuseColor.a*=1.-smoothstep(.77,1.01,edge+.102*clusters);
  float glow=.51+.72*vMapUv.y+.09*clusters;
  diffuseColor.rgb*=vec3(2.28,2.14,1.64)*glow;
  `,
    )
    .replace(
      "#include <normal_fragment_begin>",
      `#include <normal_fragment_begin>
  normal=normalize(mix(normal*faceDirection,mat3(viewMatrix)*vec3(0.,1.,0.),.34));`,
    );
};
