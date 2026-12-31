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
