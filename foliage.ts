import * as T from "three";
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
  for (let i = 0; i < 15; i++) {
    const angle = i * 2.39996,
      y = i / 14;
    const c = Math.cos(angle),
      s = Math.sin(angle);
    const r = 0.2 * Math.sin(0.75 + y * 2.3),
      tilt = i % 4 === 0 ? 0.94 : 0.06 + y * 0.53;
    const w = 0.55 + 0.072 * Math.sin(5 * i),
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
        -0.015 + y * 0.292 + b * Math.cos(tilt),
        (r - b * Math.sin(tilt)) * s + a * c,
      );
      uv.push(u, 0.186 + v * 0.814);
      normals.push(0.55 * c, 0.83, 0.55 * s);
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
export const trunk = new T.CylinderGeometry(0.009, 0.023, 0.586, 6).translate(
  0,
  -0.146,
  0,
);
export const bark = new T.MeshStandardMaterial({
  color: "#574639",
  roughness: 1,
});

canopyMat.onBeforeCompile = (shader) => {
  shader.fragmentShader = shader.fragmentShader
    .replace(
      "#include <map_fragment>",
      `#include <map_fragment>
  float glow=.67+vMapUv.y*.52;
  diffuseColor.rgb*=vec3(2.8,2.44,1.78)*glow;
  `,
    )
    .replace(
      "#include <normal_fragment_begin>",
      `#include <normal_fragment_begin>
  normal=normalize(mix(normal*faceDirection,mat3(viewMatrix)*vec3(0.,1.,0.),.34));`,
    );
};
