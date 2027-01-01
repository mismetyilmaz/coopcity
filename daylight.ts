import * as T from "three";
import { budgets, nextScale, scales, type Quality } from "./graphics.ts";
import { gpuMeter } from "./gpu-meter.ts";

// Contact shading is soft, so it is worked out on a quarter of the pixels and
// joined to the full picture along depth edges.
const lensCode=`
    float depthAt(vec2 uv){
      float q=texture2D(depthMap,uv).r;
      return lens.z*lens.w/(lens.w-q*(lens.w-lens.z));
    }`;
export function daylight(renderer:T.WebGLRenderer){
 const size=new T.Vector2(),invSize=new T.Vector2(),invHalf=new T.Vector2(),projection=new T.Vector4();
 const ready=renderer.extensions.has("EXT_color_buffer_float");
 let buffer:T.WebGLRenderTarget|undefined,contact:T.WebGLRenderTarget|undefined;
 const meter=gpuMeter(renderer);
 let step=0,settled=0,late=0,lastFrame=0,asked:Quality="low",lastMs=0;
 const vertexShader=`varying vec2 coord;
    void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}`;
 const shade=new T.ShaderMaterial({
   depthTest:false,depthWrite:false,vertexShader,
   uniforms:{depthMap:{value:null},pixel:{value:invHalf},lens:{value:projection},power:{value:1}},
   fragmentShader:`
    uniform sampler2D depthMap;
    uniform vec2 pixel;
    uniform vec4 lens;
    uniform float power;
    varying vec2 coord;
    ${lensCode}
    vec3 viewAt(vec2 uv,float d){
      return vec3((uv*2.-1.)/lens.xy,-1.)*d;
    }
    float shading(float z){
      vec3 v=viewAt(coord,z);
      vec3 a=dFdx(v),b=dFdy(v);
      vec3 n=normalize(cross(a,b));
      if(z>90.||abs(a.z)+abs(b.z)>.9)return 1.;
      float scale=clamp(.24*lens.y/(2.*z*pixel.y),2.,27.);
      // Four rotations in a 2x2 tile. The join averages exactly one tile.
      vec2 tile=mod(floor(gl_FragCoord.xy),2.);
      float phase=6.283185*(tile.x*.25+tile.y*.5+.1)*.5;
      vec2 dir=vec2(cos(phase),sin(phase));
      float contact=0.;
      for(int i=0;i<8;i++){
        float f=(float(i)+.45+.2*tile.x)/8.;
        vec2 p=coord+pixel*dir*(.8+scale*f*f);
        vec3 d=viewAt(p,depthAt(p))-v;
        float r=length(d);
        contact+=max(dot(n,d)-.002-r*.095,0.)/(r+.003)*(1.-smoothstep(.045,.42,r));
        dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
      }
      return clamp(1.-contact*.278*power,.43,1.);
    }
    void main(){
      float z=depthAt(coord),d=clamp(z/120.,0.,.9999)*255.;
      gl_FragColor=vec4(shading(z),floor(d)/255.,fract(d),1.);
    }`,
 });
 const shader=new T.ShaderMaterial({
   depthTest:false,depthWrite:false,vertexShader,
   uniforms:{sceneMap:{value:null},depthMap:{value:null},contactMap:{value:null},pixel:{value:invSize},half_:{value:invHalf},lens:{value:projection}},
   fragmentShader:`
    uniform sampler2D sceneMap,depthMap,contactMap;
    uniform vec2 pixel,half_;
    uniform vec4 lens;
    varying vec2 coord;
    ${lensCode}
    float shading(vec2 uv){
      float z=depthAt(uv),sum=0.,all=0.;
      vec2 base=(floor(uv/half_-.5)+.5)*half_,f=fract(uv/half_-.5);
      for(int k=0;k<4;k++){
        vec2 o=vec2(k==1||k==3?1.:0.,k>1?1.:0.);
        vec3 c=texture2D(contactMap,base+o*half_).rgb;
        float d=(floor(c.g*255.+.5)+c.b)/255.*120.;
        vec2 near=mix(1.-f,f,o)*.6+.2;
        float w=near.x*near.y/(.0015+abs(d-z)/z);
        sum+=c.r*w;all+=w;
      }
      return sum/all;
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
 const quad=new T.Mesh<T.PlaneGeometry,T.ShaderMaterial>(new T.PlaneGeometry(2,2),shader);quad.frustumCulled=false;screen.add(quad);
 // Trade resolution for a cooler graphics card, in rare and small steps.
 function adapt(quality:Quality,rest:number,floor:number){
   const now=performance.now();
   if(quality!==asked){asked=quality;step=floor;settled=now;meter.clear();late=0;}
   const gap=now-lastFrame;lastFrame=now;
   const ms=meter.read();
   if(ms!==undefined)lastMs=ms;
   if(step<floor)step=floor;
   // A resting card lowers its own clock, which makes frames look expensive.
   if(rest>1){meter.clear();settled=Math.max(settled,now-1500);return;}
   if(now-settled<2500)return;
   let next=step;
   if(ms!==undefined)next=nextScale(step,ms,budgets[quality]);
   else if(!meter.supported){
     // Without a timer, only persistent missed frames tell us anything.
     late=gap>45&&gap<200?late+1:Math.max(0,late-.34);
     if(late>12&&step<scales.length-1)next=step+1;
   }
   next=Math.max(floor,next);
   if(next!==step){step=next;settled=now;late=0;meter.clear();}
 }
 function draw(scene:T.Scene,camera:T.PerspectiveCamera,quality:Quality,rest=1,floor=0){
   if(!ready||quality==="low"){
     if(buffer){
       buffer.dispose();contact?.dispose();buffer=contact=undefined;
       for(const u of [shade.uniforms.depthMap,shader.uniforms.sceneMap,shader.uniforms.depthMap,shader.uniforms.contactMap])u.value=null;
     }
     renderer.render(scene,camera);return;
   }
   adapt(quality,rest,floor);
   renderer.getDrawingBufferSize(size);
   size.multiplyScalar(scales[step]).floor();
   const samples=Math.min(quality==="medium"?2:4,renderer.capabilities.maxSamples);
   if(buffer&&buffer.samples!==samples){buffer.dispose();buffer=undefined;}
   if(!buffer){
     buffer=new T.WebGLRenderTarget(size.x,size.y,{
       type:T.HalfFloatType,depthTexture:new T.DepthTexture(size.x,size.y),samples,
     });
     contact??=new T.WebGLRenderTarget(1,1,{depthBuffer:false,minFilter:T.NearestFilter,magFilter:T.NearestFilter});
     shader.uniforms.sceneMap.value=buffer.texture;
     shader.uniforms.contactMap.value=contact.texture;
     shader.uniforms.depthMap.value=shade.uniforms.depthMap.value=buffer.depthTexture;
   }
   const hx=Math.ceil(size.x/2),hy=Math.ceil(size.y/2);
   buffer.setSize(size.x,size.y);
   contact!.setSize(hx,hy);
   invSize.set(1/size.x,1/size.y);
   invHalf.set(1/hx,1/hy);
   const proj=camera.projectionMatrix.elements;
   projection.set(proj[0],proj[5],camera.near,camera.far);
   shade.uniforms.power.value=quality==="medium"?.91:1;
   meter.begin();
   renderer.setRenderTarget(buffer);
   renderer.render(scene,camera);
   const total=renderer.info.render.triangles;
   quad.material=shade;
   renderer.setRenderTarget(contact!);
   renderer.render(screen,cam);
   quad.material=shader;
   renderer.setRenderTarget(null);
   renderer.render(screen,cam);
   meter.end();
   renderer.info.render.triangles=total;
 }
 return Object.assign(draw,{stats:()=>({ms:lastMs,scale:scales[step]})});
}
