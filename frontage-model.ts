import type {Piece} from "./city.ts";
import type {Box} from "./streets.ts";
import {streetSeed, type Skin} from "./blocks.ts";
import {houseStyles} from "./architecture.ts";

type Tree=(x:number,y:number,z:number,size:number)=>void;

// A recessed entrance and a service core support independent wings. Structural
// bays carry balconies or curtain walls. All coordinates face the local street.
export function frontageModel(p:Piece,box:Box,tree:Tree,skin:Skin,lod:boolean){
 const seed=streetSeed(p);
 const office=["office","tower","bureau","skyscraper"].includes(p.kind), hotel=p.kind==="hotel";
 const mode=office?0:hotel?2:1+(seed>>>8)%3;
 const count=(p.kind==="skyscraper"?17:p.kind==="bureau"?3:office?6:hotel?5:houseStyles[p.kind as keyof typeof houseStyles][0]);
 const floors=Math.max(2,count-1+p.level+(seed>>>4)%2);
 const u=office?.246:.221,base=.278,top=base+floors*u;
 const side=(seed&1)?1:-1;
 const tint=["#ccc8b9","#c2bcac","#ccc4b6","#bfa78e","#aaa69f","#e0dace"][(seed>>>6)%6];
 const accent=["#766451","#835748","#686a6b","#715f53","#656159"][(seed>>>12)%5];
 const metal="#39474d",frame="#a1aaa9",glass="#365461",stone="#bcb9b0";
 const w=.844,d=.70,front=d/2;
 const baseX=office?-.058*side:0;
 box(0,.043,0,.99,.024,.988,stone);
 box(0,.154,0,w,.209,d,glass);
 for(const s of [-1,1]){
  box(0,.256,front*s,w+.03,.04,.11,metal);
  for(let j=-3;j<=3;j++){
   if(j!==0)box(j*.134,.151,(front+.018)*s,.018,.197,.047,Math.abs(j)===3?tint:metal);
   box(s*w*.503,.151,j*.106,.026,.197,.013,metal);
  }
  box(.082*s,.147,.374,.011,.194,.023,frame);
  box(.017*s,.143,.389,.005,.054,.01,"#c5b38c");
  box(0,.096-s*.018,.421+s*.031,.27,.038,.065,stone);
  box(.34*s,.087,.412,.137,.068,.095,accent);
  tree(.34*s,.12,.412,.187+(.04*s));
 }
 box(0,.249,.421,.38,.018,.143,metal);
 box(0,.26,0,w+.052,.036,d+.038,tint);
 // Tall lift shaft with brick infill and a recessed stairwell window.
 const shaft=side*.324;
 box(shaft,top/2+.08,-.045,.196,top-.043,.61,mode===2?"#9f6952":accent);
 box(shaft,top+.068,-.045,.207,.026,.624,metal);
 box(shaft+side*.101,top/2+.15,-.10,.009,top-.25,.124,glass);
 const backStyle=mode===2?1:mode===0?2:3;
 skin(-side*.116,base+u*floors/2,-.096,.605,u*floors,.55,backStyle,floors,1);
 const step=mode===1?.088:mode===3?.123:.041;
 for(let i=0;i<floors;i++){
   const y=base+u*i, last=i===floors-1;
   const x=last?baseX-side*.042:baseX;
   const width=last?w-.095:w;
   const z=front-(last?step:0);
   const shade=mode===0?metal:mode===2?accent:tint;
   box(x,y+u*.5,z-.085,width,u,.167,glass);
   box(x,y+.014,z-.072,width+.024,.028,.218,shade);
   // End walls use alternating narrow vent bands and corner glazing.
   for(const s of [-1,1]){
    const edge=x+s*(width*.5-.015);
    box(edge,y+u*.5,z-.092,.039,u,.216,shade);
    if(s===side){
     box(shaft+side*.102,y+.007,-.10,.018,.018,.135,metal);
     if(!lod)box(shaft+side*.102,y+.114,-.10,.019,.008,.135,frame);
    }
    if(office||mode===3){
      box(edge,y+.012,z-.328,.043,.023,.611,shade);
      if(!lod)for(const j of [1,2,3,4])box(edge,y+u/2,z-.127*j,.028,u,.009,frame);
    }
   }
   const n=office?7:6;
   for(let j=1;j<n;j++){
     const at=x+width*(j/n-.5);
     const full=mode!==0&&j%3===0;
     box(at,y+u*.5,z+.001,full?.052:.012,u,full?.064:.019,full?shade:metal);
     if(!lod&&((seed+i*13+j*7)%11)<3){
       const h=u*(.24+.1*((seed+i+j)%4));
       box(at-width/n*.5,y+u-h/2,z+.002,width/n-.011,h,.003,"#988f80");
     }
   }
   if(!lod)box(x,y+u*.77,z+.005,width,.008,.009,metal);
   if(mode===0||lod)continue;
   const sign=mode===3?(i%2===0?-1:1):side;
   const length=mode===2?width*.95:width*.474;
   const mid=mode===2?x:x+sign*width*.245;
   box(mid,y+.004,z+.059,length,.023,.137,tint);
   box(mid,y+.093,z+.116,length,.007,.011,metal);
   for(const s of [-1,1]){
     box(mid+s*(length/2-.008),y+.053,z+.06,.013,.091,.123,shade);
     box(mid+s*(length/2-.016),y+.061,z+.111,.011,.082,.011,metal);
   }
   for(let j=-3;j<=3;j++)box(mid+length*j*.125,y+.055,z+.116,.005,.079,.006,metal);
   if((seed+i)%3===1){
     box(mid-.068,y+.032,z+.08,.126,.038,.054,accent);
     tree(mid-.061,y+.042,z+.08,.101);
   }
 }
 // Roof deck: drainage upstands, penthouse, vents and two rows of framed PV modules.
 box(baseX,top+.008,-.047,w+.018,.026,d,tint);
 box(baseX,top+.022,-.047,w,.012,d-.01,"#747777");
 for(const s of [-1,1]){
   box(baseX+s*w*.49,top+.045,-.047,.014,.054,d,tint);
   box(baseX,top+.045,-.047+s*d*.49,w,.054,.014,tint);
 }
 box(.19*side,top+.098,-.164,.221,.155,.276,accent);
 box(.19*side,top+.182,-.164,.235,.016,.291,metal);
 if(!lod){
  for(const j of [-1,0,1]){
    const a=.147*j-.14*side;
    box(a,top+.062,.152,.126,.065,.117,frame);
    box(a,top+.096,.152,.089,.007,.088,metal);
    for(let k=-2;k<=2;k++)box(a+.016*k,top+.101,.152,.005,.005,.091,"#878d8b");
  }
  if(mode!==3)for(let row=0;row<2;row++){
    for(let j=0;j<3;j++){
      const a=-side*(.089+j*.124),z=-.257+row*.148;
      box(a,top+.053,z,.122,.014,.14,frame,-.14);
      box(a,top+.061,z,.113,.008,.131,"#293d50",-.14);
      for(const s of [-1,1])box(a+s*.021,top+.066-s*.003,z,.002,.003,.13,"#526176",-.14);
    }
  }
 }
}
