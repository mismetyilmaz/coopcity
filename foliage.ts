import * as T from "three";
import { photoMap } from "./district.ts";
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
    color: "#f4f6e6",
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
     diffuseColor.rgb *= mix(vec3(.75,.78,.8),mix(vec3(.21,.28,.25),vec3(1.16,1.34,.78),light),.62+.38*leaf);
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

// leaf-spray.webp holds photographed leaves. Cards built from it read as
// foliage at any angle, unlike a photograph of a whole tree.
// A crown of overlapping sprays. Normals point outwards from the crown, and
// the inside is darker, so the tree shades as one soft volume.
export const canopy = (() => {
  const points: number[] = [],
    uv: number[] = [],
    normals: number[] = [],
    colors: number[] = [];
  const count = 54,
    v = new T.Vector3(),
    out = new T.Vector3(),
    right = new T.Vector3(),
    up = new T.Vector3(),
    spin = new T.Quaternion();
  for (let i = 0; i < count; i++) {
    const h = 1 - (2 * (i + 0.5)) / count,
      a = i * 2.39996,
      ring = Math.sqrt(1 - h * h);
    out.set(Math.cos(a) * ring, h, Math.sin(a) * ring);
    const shell = i % 4 === 0 ? 0.48 : 0.8 + 0.16 * Math.sin(i * 4.1);
    const lobe = 1 + 0.16 * Math.sin(a * 3 + 1.3) * ring + 0.09 * Math.cos(h * 7 + a);
    const px = out.x * 0.315 * shell * lobe,
      py = 0.135 + out.y * (h > 0 ? 0.3 : 0.235) * shell,
      pz = out.z * 0.315 * shell * lobe;
    // Mostly face outwards, with enough variation to hide the card planes.
    const face = out
      .clone()
      .add(new T.Vector3(Math.sin(i * 7.7), Math.cos(i * 5.3) * 0.7 + 0.35, Math.sin(i * 3.9 + 1)).multiplyScalar(0.62))
      .normalize();
    spin.setFromUnitVectors(new T.Vector3(0, 0, 1), face);
    right.set(1, 0, 0).applyQuaternion(spin);
    up.set(0, 1, 0).applyQuaternion(spin);
    const size = 0.3 + 0.07 * Math.sin(i * 2.9),
      turn = i * 1.7,
      c = Math.cos(turn),
      s = Math.sin(turn);
    for (const [x, y] of [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]]) {
      const u = (x - 0.5) * size,
        w = (y - 0.5) * size;
      v.set(px, py, pz)
        .addScaledVector(right, u * c - w * s)
        .addScaledVector(up, u * s + w * c);
      points.push(v.x, v.y, v.z);
      uv.push(x, y);
      const n = new T.Vector3(v.x / 0.32, (v.y - 0.08) / 0.3, v.z / 0.32);
      const reach = Math.min(1, n.length());
      n.normalize();
      normals.push(n.x, n.y, n.z);
      const shade = (0.42 + 0.58 * reach ** 1.5) * (0.74 + 0.26 * Math.min(1, Math.max(0, (v.y + 0.12) / 0.45)));
      colors.push(shade, shade, shade);
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(points, 3));
  g.setAttribute("normal", new T.Float32BufferAttribute(normals, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  g.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  return g;
})();
export const canopyMat = new T.MeshStandardMaterial({
  map:
    typeof document === "undefined" ? null : photoMap("leaf-spray", false),
  vertexColors: true,
  alphaTest: 0.38,
  side: T.DoubleSide,
  roughness: 0.82,
  envMapIntensity: 0.5,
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
  map: typeof document === "undefined" ? null : photoMap("bark_diff"),
  color: "#b9a798",
  roughness: 1,
});

canopyMat.onBeforeCompile = (shader) => {
  shader.fragmentShader = shader.fragmentShader
    .replace(
      "#include <normal_fragment_begin>",
      `#include <normal_fragment_begin>
  // The crown decides the shading, never the side a card happens to show.
  normal=normalize(vNormal);`,
    )
    .replace(
      "#include <lights_physical_fragment>",
      "#include <lights_physical_fragment>\n // Leaves seen edge-on must not turn white.\n material.specularF90=.08;",
    )
    .replace(
      "#include <opaque_fragment>",
      `// Leaves pass a little warm light when the sun is behind them.
  #if NUM_DIR_LIGHTS > 0
  float through=pow(max(0.,dot(normalize(vViewPosition),-directionalLights[0].direction)),3.);
  outgoingLight+=diffuseColor.rgb*directionalLights[0].color*vec3(.30,.34,.06)*(.09+through*.2);
  #endif
  #include <opaque_fragment>`,
    );
};
