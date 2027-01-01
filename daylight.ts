import * as T from "three";
import type {Quality} from "./graphics.ts";

// Reconstruct positions from the resolved depth buffer, so foliage, traffic,
// steep streets and the terrain all participate in the same contact shading.
export function daylight(renderer:T.WebGLRenderer){
 const size=new T.Vector2(),invSize=new T.Vector2(),projection=new T.Vector4();
 const ready=renderer.extensions.has("EXT_color_buffer_float");
 let buffer:T.WebGLRenderTarget|undefined;
 const shader=new T.ShaderMaterial({
   depthTest:false,depthWrite:false,
   uniforms:{sceneMap:{value:null},depthMap:{value:null},pixel:{value:invSize},lens:{value:projection},power:{value:1}},
   vertexShader:`varying vec2 coord;
    void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}`,
   fragmentShader:`
    uniform sampler2D sceneMap,depthMap;
    uniform vec2 pixel;
    uniform vec4 lens;
    uniform float power;
    varying vec2 coord;
    float depthAt(vec2 uv){
      float q=texture2D(depthMap,uv).r;
      return lens.z*lens.w/(lens.w-q*(lens.w-lens.z));
    }
    vec3 viewAt(vec2 uv,float d){
      return vec3((uv*2.-1.)/lens.xy,-1.)*d;
    }
    float shading(vec2 uv){
      float z=depthAt(uv);
      vec3 v=viewAt(uv,z);
      vec3 a=dFdx(v),b=dFdy(v);
      vec3 n=normalize(cross(a,b));
      if(z>90.||abs(a.z)+abs(b.z)>.49)return 1.;
      float scale=clamp(.24*lens.y/(2.*z*pixel.y),4.,54.);
      float phase=6.283185*fract(dot(mod(floor(gl_FragCoord.xy),4.),vec2(.25,.0625)));
      vec2 dir=vec2(cos(phase),sin(phase));
      float contact=0.;
      for(int i=0;i<16;i++){
        float f=(float(i)+.68)/16.;
        vec2 p=uv+pixel*dir*(1.4+scale*f*f);
        vec3 d=viewAt(p,depthAt(p))-v;
        float r=length(d);
        contact+=max(dot(n,d)-.002-r*.095,0.)/(r+.003)*(1.-smoothstep(.045,.42,r));
        dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
      }
      return clamp(1.-contact*.139*power,.43,1.);
    }
    void main(){
      vec3 color=texture2D(sceneMap,coord).rgb;
      float shade=shading(coord);
      vec3 scene=color*vec3(shade,shade,shade*.93+.07);
      // Photographic contrast around middle grey before the film curve.
      scene=pow(max(scene,vec3(0.))/.19,vec3(1.24))*.19;
      // Soft highlight diffusion, with no extra blur on darker geometry.
      vec3 light=vec3(0.);
      for(int k=0;k<4;k++){
        vec2 d=vec2((k==0||k==2)?1.:-1.,k<2?1.:-1.);
        light+=max(texture2D(sceneMap,coord+pixel*d*2.).rgb-.83,vec3(0.));
      }
      scene+=light*.05;
      float luma=dot(scene,vec3(.2126,.7152,.0722));
      scene=mix(vec3(luma),scene,1.13);
      scene=mix(scene*vec3(.95,1.,1.07),scene*vec3(1.02,1.,.975),smoothstep(.02,.53,luma));
      vec2 edge=coord-.5;
      scene*=1.02-dot(edge,edge)*.16;
      gl_FragColor=vec4(scene,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`
 });
 const screen=new T.Scene(),cam=new T.OrthographicCamera(-1,1,1,-1,0,1);
 const quad=new T.Mesh(new T.PlaneGeometry(2,2),shader);quad.frustumCulled=false;screen.add(quad);
 return (scene:T.Scene,camera:T.PerspectiveCamera,quality:Quality)=>{
   if(!ready||quality==="low"){
     if(buffer){buffer.dispose();buffer=undefined;shader.uniforms.sceneMap.value=shader.uniforms.depthMap.value=null;}
     renderer.render(scene,camera);return;
   }
   renderer.getDrawingBufferSize(size);
   if(!buffer){
     buffer=new T.WebGLRenderTarget(size.x,size.y,{
       type:T.HalfFloatType,depthTexture:new T.DepthTexture(size.x,size.y),
       samples:Math.min(4,renderer.capabilities.maxSamples),
     });
     shader.uniforms.sceneMap.value=buffer.texture;
     shader.uniforms.depthMap.value=buffer.depthTexture;
   }
   buffer.setSize(size.x,size.y);
   invSize.set(1/size.x,1/size.y);
   const proj=camera.projectionMatrix.elements;
   projection.set(proj[0],proj[5],camera.near,camera.far);
   shader.uniforms.power.value=quality==="medium"?.91:1;
   renderer.setRenderTarget(buffer);
   renderer.render(scene,camera);
   const total=renderer.info.render.triangles;
   renderer.setRenderTarget(null);
   renderer.render(screen,cam);
   renderer.info.render.triangles=total;
 };
}
