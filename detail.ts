import * as T from "three";
import { photoMap } from "./district.ts";

// Photographed surfaces for boxes of any size. Texture coordinates follow the
// real size of each instance, so a wall and a chimney share the same grain.
const online = typeof document !== "undefined";
const photo = (id: string) => ({
  value: online ? photoMap(id + "_diff") : null,
});
export const relief = `
 vec3 reliefNormal(vec3 n,float h,float hx,float hy,float k){
  vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);
  vec3 a=cross(sy,n),b=cross(n,sx);
  float det=dot(sx,a);
  vec3 grad=sign(det)*((hx-h)*a+(hy-h)*b)*k;
  return normalize(abs(det)*n-grad);
 }
 float grain(sampler2D m,vec2 p){return dot(texture2D(m,p).rgb,vec3(.3,.6,.1));}
`;
const coordinates = `
 vec3 faceSize=vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
 vFaceSize=faceSize;vSite=position*faceSize;vSide=normal;
 vShift=fract(instanceMatrix[3].xz*vec2(.371,.593));
`;
const varyings =
  "varying vec3 vSite,vSide,vFaceSize;varying vec2 vShift;\n";
export function photoWalls(material: T.MeshStandardMaterial) {
  if (!online) return;
  material.onBeforeCompile = (s) => {
    s.uniforms.wallMap = photo("concrete_wall_008");
    s.vertexShader =
      varyings +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\n#ifdef USE_INSTANCING\n" +
          coordinates +
          "\n#else\n vSite=position;vSide=normal;vFaceSize=vec3(1.);vShift=vec2(0.);\n#endif",
      );
    s.fragmentShader =
      "uniform sampler2D wallMap;\n" +
      varyings +
      s.fragmentShader
        .replace("void main() {", relief + "void main() {")
        .replace(
          "#include <map_fragment>",
          `vec3 sideA=abs(vSide);
   vec2 wallAt=(sideA.y>.6?vSite.xz:sideA.x>sideA.z?vSite.zy:vSite.xy)*1.7+vShift;
   float big=smoothstep(.05,.3,max(max(vFaceSize.x,vFaceSize.y),vFaceSize.z));
   float even=dot(textureLod(wallMap,wallAt,9.).rgb,vec3(.3,.6,.1));
   float fineGrain=grain(wallMap,wallAt)/even;
   float stain=grain(wallMap,wallAt*.31+.37)/even;
   diffuseColor.rgb*=.86*mix(1.,clamp(.1+fineGrain*.9,.5,1.4)*clamp(stain,.72,1.2),big);`,
        )
        .replace(
          "#include <normal_fragment_maps>",
          `#include <normal_fragment_maps>
   normal=reliefNormal(normal,fineGrain,grain(wallMap,wallAt+dFdx(wallAt))/even,grain(wallMap,wallAt+dFdy(wallAt))/even,.006*big);`,
        );
  };
}
export function photoRoofs(material: T.MeshStandardMaterial) {
  if (!online) return;
  material.onBeforeCompile = (s) => {
    s.uniforms.clayMap = photo("clay_roof_tiles_02");
    s.uniforms.slateMap = photo("roof_slates_03");
    s.vertexShader =
      varyings +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\n" + coordinates,
      );
    s.fragmentShader =
      "uniform sampler2D clayMap,slateMap;\n" +
      varyings +
      s.fragmentShader
        .replace("void main() {", relief + "void main() {")
        .replace("#include <map_fragment>", "")
        .replace(
          "#include <color_fragment>",
          `vec3 tint=vColor.rgb;
   // Warm roofs are clay, every other colour is slate.
   float clay=step(tint.b*1.35,tint.r);
   vec2 roofAt=vec2(vSite.z,vSite.x)*mix(1.9,1.5,clay)+vShift;
   vec3 tileA=texture2D(slateMap,roofAt).rgb/textureLod(slateMap,roofAt,9.).rgb;
   vec3 tileB=texture2D(clayMap,roofAt).rgb/textureLod(clayMap,roofAt,9.).rgb;
   vec3 tiles=mix(tileA,tileB,clay);
   float roofHeight=dot(tiles,vec3(.3,.6,.1));
   diffuseColor.rgb*=tint*mix(vec3(1.),clamp(tiles,.25,2.1),step(.4,abs(vSide.y)));`,
        )
        .replace(
          "#include <normal_fragment_maps>",
          `vec2 rx=roofAt+dFdx(roofAt),ry=roofAt+dFdy(roofAt);
   float hx=mix(grain(slateMap,rx)/grain(slateMap,roofAt),grain(clayMap,rx)/grain(clayMap,roofAt),clay)*roofHeight;
   float hy=mix(grain(slateMap,ry)/grain(slateMap,roofAt),grain(clayMap,ry)/grain(clayMap,roofAt),clay)*roofHeight;
   normal=reliefNormal(normal,roofHeight,hx,hy,.008*step(.4,abs(vSide.y)));`,
        );
  };
}
