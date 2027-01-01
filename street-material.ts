import * as T from "three";
import { textureSet } from "./district.ts";

// One physically based material for the whole carriageway, so junctions,
// curves and slopes share the same asphalt, kerbstone and slabs.
let shared: T.MeshStandardMaterial | undefined;
export function streetMaterial() {
  if (shared) return shared;
  const asphalt = textureSet("asphalt_02"),
    slabs = textureSet("concrete_pavement");
  const mat = (shared = new T.MeshStandardMaterial({ roughness: 1, side: T.DoubleSide }));
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, {
      roadMap: { value: asphalt.map },
      roadNormal: { value: asphalt.normalMap },
      slabMap: { value: slabs.map },
      slabNormal: { value: slabs.normalMap },
    });
    s.vertexShader =
      "attribute vec3 lane;varying vec3 vLane;varying vec3 vSite;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\n vLane=lane;vSite=position;",
      );
    s.fragmentShader =
      `uniform sampler2D roadMap,roadNormal,slabMap,slabNormal;
varying vec3 vLane;varying vec3 vSite;
float cellHash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float cellNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(cellHash(i),cellHash(i+vec2(1,0)),f.x),mix(cellHash(i+vec2(0,1)),cellHash(i+vec2(1,1)),f.x),f.y);}
float joint(vec2 g,float w){vec2 a=abs(fract(g)-.5);vec2 f=max(fwidth(g),vec2(.0001));
 vec2 l=smoothstep(.5-w-f,vec2(.5-w*.4),a);return max(l.x,l.y)*clamp(1.4-max(f.x,f.y)*3.,0.,1.);}
` +
      s.fragmentShader
        .replace(
          "#include <map_fragment>",
          `
 vec2 site=vSite.xz;int kind=int(vLane.x+.5);
 float broad=cellNoise(site*.9)*.6+cellNoise(site*3.1)*.4;
 vec3 relief=vec3(0.,0.,1.);float rough=.9;
 if(kind==0){
  vec3 a=texture2D(roadMap,site*1.35).rgb,b=texture2D(roadMap,site.yx*.37+.31).rgb;
  float l=dot(mix(a,b,.35),vec3(.3,.59,.11));
  diffuseColor.rgb=vec3(.056,.061,.07)*(.58+l*3.1)*(.84+.3*broad);
  float o=abs(vLane.y);
  if(vLane.z<2.){
   float lanes=vLane.z>.36?2.:1.,w=vLane.z/lanes;
   float q=abs(mod(o,w)-w*.5);
   float track=1.-smoothstep(.012,.05,abs(q-.052));
   diffuseColor.rgb*=1.-.15*track;
   diffuseColor.rgb*=1.-.28*smoothstep(vLane.z-.06,vLane.z,o);
   rough-=.1*track;
  }
  vec2 cell=floor(site*1.3);
  if(cellHash(cell)>.86){vec2 e=abs(fract(site*1.3)-.5);diffuseColor.rgb*=1.-.2*step(max(e.x*1.35,e.y),.3);}
  relief=texture2D(roadNormal,site*1.35).xyz*2.-1.;
 }else if(kind==1){
  vec3 a=texture2D(slabMap,site*1.1).rgb;
  float l=dot(a,vec3(.3,.59,.11));
  diffuseColor.rgb=vec3(.36,.35,.33)*(.6+l*1.5)*(.86+.24*broad);
  vec2 g=site*9.;
  diffuseColor.rgb*=(.92+.14*cellHash(floor(g+.5)))*(1.-.34*joint(g,.03));
  relief=texture2D(slabNormal,site*1.1).xyz*2.-1.;
  rough=.86;
 }else if(kind==2){
  diffuseColor.rgb=vec3(.46,.455,.435)*(.82+.25*broad);rough=.8;
 }else if(kind==3){
  float worn=cellNoise(site*41.)*.55+cellNoise(site*13.)*.45;
  diffuseColor.rgb=mix(vec3(.17),vec3(.84,.83,.79),smoothstep(.2,.42,worn));rough=.66;
 }else{
  diffuseColor.rgb=vec3(.085,.145,.045)*(.7+.7*cellNoise(site*27.));
 }
`,
        )
        .replace("#include <roughnessmap_fragment>", "float roughnessFactor=rough;")
        .replace("#include <lights_physical_fragment>","#include <lights_physical_fragment>\n // Grass and asphalt do not mirror the sky at low angles.\n material.specularF90=.25;")
        .replace(
          "#include <normal_fragment_maps>",
          `#include <normal_fragment_maps>
 if(kind<2)normal=normalize(normal+mat3(viewMatrix)*vec3(relief.x,0.,-relief.y)*.42);`,
        );
  };
  return mat;
}
