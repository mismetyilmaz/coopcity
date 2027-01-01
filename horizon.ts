import * as T from "three";

/** Sky, clouds and two mountain ranges, drawn in one call behind everything.
 *  It comes last, at the far plane, so only uncovered pixels pay for it. */
export function horizon(scene: T.Scene, sunWay: T.Vector3) {
  const uniforms = {
    haze: { value: new T.Color() },
    night: { value: 0 },
    drift: { value: 0 },
    sunWay: { value: sunWay },
  };
  const material = new T.ShaderMaterial({
    side: T.BackSide,
    depthFunc: T.LessEqualDepth,
    depthWrite: false,
    fog: false,
    uniforms,
    vertexShader: `varying vec3 way;
void main(){way=position;gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position,1.)).xyww;}`,
    fragmentShader: `uniform vec3 haze,sunWay;uniform float night,drift;varying vec3 way;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float soft(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return soft(p)*.5+soft(p*2.03+7.)*.26+soft(p*4.1+3.)*.14+soft(p*8.3+1.)*.1;}
// Ridged noise on a circle joins up seamlessly all the way round.
float ridge(vec2 c,float k){float a=1.-abs(2.*soft(c*k+20.)-1.),b=1.-abs(2.*soft(c*k*2.3+9.)-1.),d=1.-abs(2.*soft(c*k*5.7+4.)-1.);
 return a*.56+b*.27+d*.12+soft(c*k*17.)*.05;}
void main(){
 vec3 v=normalize(way);float el=v.y/max(length(v.xz),.001);vec2 c=normalize(v.xz+vec2(1e-5));
 vec3 sky=mix(haze*1.06,mix(vec3(.13,.27,.53),vec3(.012,.018,.05),night),pow(clamp(v.y*1.5,0.,1.),.62));
 vec2 plane=v.xz/max(v.y+.08,.05);
 float cloud=smoothstep(.5,.78,fbm(plane*.62+drift))*smoothstep(.02,.2,v.y);
 sky=mix(sky,mix(vec3(.93,.92,.9),vec3(.05,.06,.1),night),cloud*.72);
 float glow=max(0.,dot(v,normalize(sunWay)));
 sky+=vec3(1.,.72,.42)*(pow(glow,7.)*.2+pow(glow,90.)*.5)*(1.-night);
 float aa=max(fwidth(el),.0006);
 float far=.03+.115*ridge(c,2.2);
 float slope=ridge(c+vec2(.006,-.004),2.2)-ridge(c,2.2);
 float snow=smoothstep(.092,.112,el+.02*soft(c*60.+el*90.));
 vec3 rock=mix(vec3(.19,.24,.31),vec3(.72,.76,.82),snow)*(1.+clamp(slope*16.,-.32,.32))*mix(1.,.1,night);
 sky=mix(mix(haze,rock,.66+.2*smoothstep(.02,.1,el)),sky,smoothstep(far-aa,far+aa,el));
 float near=.008+.05*ridge(c+5.,4.1);
 vec3 wood=vec3(.065,.105,.07)*(.72+.6*soft(vec2(atan(c.x,c.y)*240.,el*700.)))*mix(1.,.12,night);
 sky=mix(mix(haze,wood,.5+.38*smoothstep(0.,.04,el)),sky,smoothstep(near-aa,near+aa,el));
 sky=mix(haze,sky,smoothstep(-.004,.016,el));
 gl_FragColor=vec4(sky,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}`,
  });
  const dome = new T.Mesh(new T.SphereGeometry(5, 32, 20), material);
  dome.frustumCulled = false;
  dome.renderOrder = 1000;
  scene.add(dome);
  return (now: number, night: number) => {
    uniforms.haze.value.copy(scene.background as T.Color);
    uniforms.night.value = night;
    uniforms.drift.value = (now * 0.0000045) % 1000;
  };
}
