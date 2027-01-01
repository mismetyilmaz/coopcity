import * as T from "three";
import type {Board,Point} from "./city.ts";
import {center,sizes} from "./plots.ts";
import {building,home,roads} from "./config.ts";
import {frontage} from "./network.ts";
import {streetPose} from "./survey.ts";
import {position} from "./alignment.ts";
import {links} from "./streets.ts";

// A single world-space mask shared by all terrain chunks. Red = hardscape,
// green = tended ground, blue = contact shade. Repaint only on construction.
export const landExtent = new T.Vector4(0,0,1,1);
const canvas=typeof document==="undefined"?null:document.createElement("canvas");
export const landMask=canvas?new T.CanvasTexture(canvas):null;
if(landMask){landMask.flipY=false;landMask.generateMipmaps=true;}
let signature="";
export function developGround(board:Board){
 if(!canvas||!landMask)return;
 const lots=Object.values(board).filter(p=>p.kind==="road"||building(p.kind));
 const stamp=lots.map(p=>[p.kind,p.x,p.z,p.turn,p.road,p.trace?.x,p.trace?.z,p.ports?.join("|")].join(":")).join(";");
 if(stamp===signature)return;
 signature=stamp;
 let x0=-2,z0=-2,x1=2,z1=2;
 for(const p of lots){
    x0=Math.min(x0,p.x-6);x1=Math.max(x1,p.x+6);
    z0=Math.min(z0,p.z-6);z1=Math.max(z1,p.z+6);
 }
 const w=x1-x0,h=z1-z0,scale=Math.min(36,2048/Math.max(w,h));
 const cw=Math.ceil(scale*w),ch=Math.ceil(scale*h);
 if(canvas.width!==cw||canvas.height!==ch){
   landMask.dispose();canvas.width=cw;canvas.height=ch;
 }
 landExtent.set(x0,z0,cw/scale,ch/scale);
 const ctx=canvas.getContext("2d")!;
 ctx.setTransform(1,0,0,1,0,0);ctx.globalCompositeOperation="source-over";
 ctx.fillStyle="black";ctx.fillRect(0,0,cw,ch);
 ctx.setTransform(scale,0,0,scale,-scale*x0,-scale*z0);
 ctx.globalCompositeOperation="lighten";ctx.lineCap="round";ctx.lineJoin="round";
 function strip(a:Point,b:Point,r:number,color:string){
   ctx.strokeStyle=color;ctx.lineWidth=r;ctx.beginPath();ctx.moveTo(a.x,a.z);ctx.lineTo(b.x,b.z);ctx.stroke();
 }
 for(const p of lots){
   if(p.kind==="road"&&!p.deck){
     const a=position(p),width=roads[p.road??"street"].width;
     for(const n of links(board,p)){
        const b=position(n);
        strip(a,b,width+.62,"#008400");
        strip(a,b,width+.388,"#9b0016");
        strip(a,b,width+.315,"#fd0032");
        strip(a,b,width+.226,"#ff0074");
     }
   }else if(building(p.kind)){
     const [a,b]=p.plot?sizes[p.kind]:[1,1],origin=center(p);
     const pose=streetPose(board,p,p.plot?p.turn:frontage(board,p,p.turn),a,b);
     const yard=home(p.kind)&&!["studio","flats","loft","tower","residence"].includes(p.kind);
     const u=a*pose.scale,v=b*pose.scale;
     ctx.save();ctx.translate(origin.x,origin.z);ctx.rotate(-pose.angle);
     ctx.translate(0,pose.offset);
     // Tended ground fades into the meadow instead of ending at a line.
     for(let i=7;i>=0;i--){
        const grow=.07*i;
        ctx.fillStyle="rgb(0,"+Math.round(223*(1-i/8))+",0)";
        ctx.beginPath();ctx.roundRect(-u*.66-grow,-v*.66-grow,u*1.32+2*grow,v*1.32+2*grow,.12+grow);ctx.fill();
     }
     const front=Math.max(v*.55,pose.clearance+.07);
     ctx.fillStyle=yard?"#00ff24":"#fc0013";
     ctx.fillRect(-u*.685,-v*.646,1.37*u,front+v*.646);
     ctx.fillStyle="#fd0040";ctx.fillRect(-u*.19,0,.38*u,front);
     for(let i=0;i<6;i++){
        const grow=.032*i;
        ctx.fillStyle="rgb(0,0,"+(164-i*27)+")";
        ctx.fillRect(-u*.49-grow,-v*.49-grow,u*.98+2*grow,v*.98+2*grow);
     }
     ctx.restore();
   }
 }
 landMask.needsUpdate=true;
}
