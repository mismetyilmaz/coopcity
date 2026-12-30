(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var oa={house:[1,1],cabin:[1,1],bungalow:[1,1],stone:[1,1],family:[1,1],terrace:[2,1],duplex:[2,1],villa:[2,2],mansion:[3,2],loft:[1,2],studio:[1,1],residence:[2,2],tower:[2,2],flats:[2,1],chalet:[1,2],nursery:[1,2],school:[2,2],middle:[3,2],high:[3,3],university:[4,4],library:[2,1],clinic:[1,1],hospital:[4,3],dental:[1,1],ambulance:[2,1],police:[2,2],guard:[1,1],fire:[2,2],rescue:[2,1],parking:[2,2],park:[1,1],garden:[2,2],sports:[3,2],pool:[2,3],museum:[3,2],theatre:[2,2],fund:[1,1],wheat:[3,2],mill:[2,2],pasture:[3,2],dairy:[2,2],orchard:[3,2],juice:[2,2],cotton:[3,2],textile:[3,2],timber:[3,2],sawmill:[3,2],plaza:[3,3],commons:[4,3],stadium:[4,4],station:[5,3],airport:[6,4],market:[1,1],pharmacy:[1,1],mall:[4,4],fashion:[1,2],book:[1,1],flower:[1,1],tech:[2,1],furniture:[3,2],toy:[1,1],cafe:[1,1],restaurant:[2,1],bakery:[1,1],ice:[1,1],pizza:[1,1],patisserie:[1,1],burger:[1,1],barber:[1,1],hotel:[2,3],cinema:[3,2],bank:[2,1],gym:[2,1],vet:[1,1],bike:[1,1],office:[2,2]},yo=e=>oa[e].join(`×`),sd=e=>e.plot?{x:e.plot.x+(e.plot.w-1)/2,z:e.plot.z+(e.plot.d-1)/2}:e;function md(e){let t=e.plot;return t?Array.from({length:t.w*t.d},(e,n)=>({x:t.x+n%t.w,z:t.z+Math.floor(n/t.w)})):[e]}var i=[[0,1],[1,0],[0,-1],[-1,0]];function a(e,t,n){let[r,a]=oa[t],[o,s]=i[n],c=o?a:r,l=o?r:a;return Array.from({length:r},(e,t)=>t).sort((e,t)=>Math.abs(e-(r-1)/2)-Math.abs(t-(r-1)/2)).map(t=>({x:e.x-(o?o>0?c-1:0:t),z:e.z-(s?s>0?l-1:0:t),w:c,d:l}))}var o=new WeakMap;function s(e){let t=o.get(e);if(!t){t={...e};for(let n of Object.values(e))if(n.plot)for(let e of md(n))t[e.x+`,`+e.z]=n;o.set(e,t)}return t}function c(e,t){let n=s(e)[t.x+`,`+t.z];return n?.plot?{x:n.x,z:n.z}:t}var l=e=>3*Math.sin(e*.32+.5)-4;function u(e,t,n){let r=Math.imul(e,374761393)^Math.imul(t,668265263)^n;return(((r=Math.imul(r^r>>>13,0x4bf19f61))^r>>>16)>>>0)/4294967296}function d(e,t,n){if(!n&&Math.abs(e)<24)return Math.abs(e-l(t));let r=n??0,i=Math.round((e+6)/54),a=u(i,0,r)*6.28,o=i*54-6+4*Math.sin(.135*t+a)+2*Math.sin(.21*t+u(i,1,r)*6.28)+4*u(i,2,r)-2;return Math.abs(e-o)}function f(e,t){return e>=21&&e<=26&&Math.abs(t)<=96}function p(e,t,n){let r=Math.floor(e/10),i=Math.floor(t/10),a=0;for(let o=r-1;o<=r+1;o++)for(let r=i-1;r<=i+1;r++){let i=u(o,r,n);if(i<.38)continue;let s=e-(o+.2+u(o,r,n^131)*.6)*10,c=t-(r+.2+u(o,r,n^897)*.6)*10,l=(s*s+c*c)/(18+26*i);l<1&&(a+=(.4+i*1.5)*(1-l)**2)}let o=Math.max(Math.abs(e-18)-6,Math.abs(t)-3),s=Math.max(Math.abs(e-23.5)-3.5,Math.abs(t)-97);return a*Math.max(0,Math.min(1,o/4,s/3))}var m=[[-10,-5],[5,-8],[9,4],[-4,10],[-14,12],[15,-12],[12,15],[-13,-15]];function h(e,t,n){let r=d(e,t,n.seed);for(let i of n)i.sculpt===`lake`&&(r=Math.min(r,Math.hypot(i.x-e,i.z-t)));return r}function g(e,t,n=[]){let r=h(e,t,n);if(r<1.62)return Math.max(-.48,(r-1.62)*.62);let i=n.seed?p(e,t,n.seed):0;if(!n.seed&&Math.max(Math.abs(e),Math.abs(t))>21&&(i=p(e,t,123456)*Math.min(1,(Math.max(Math.abs(e),Math.abs(t))-21)/4)),!n.seed)for(let[n,r]of m){let a=((e-n)**2+(t-r)**2)/32;a<1&&(i+=1.5*(1-a)**2)}for(let r of n){if(r.sculpt){let n=Math.hypot(e-r.x,t-r.z);if(n>=2.4||r.sculpt===`lake`)continue;let a=Math.min(1,(2.4-n)/(r.sculpt===`level`?1.3:2.4)),o=a*a*(3-2*a);r.sculpt===`raise`||r.sculpt===`lower`?i=Math.max(0,Math.min(3,i+(r.sculpt===`raise`?.42:-.42)*o)):i+=((r.target??0)-i)*o*(r.sculpt===`smooth`?.75:1);continue}let n=Math.max(0,Math.min(1,(Math.hypot(e-r.x,t-r.z)-1.5)/3));i*=n*n*(3-2*n)}let a=d(e,t,n.seed);return i*Math.min(1,(a-1.62)/1.6,r<a?(r-1.62)/.82:1)}var _=(e,t,n=[])=>Math.max(-.12,g(e,t,n));function v(e,t,n=[]){if(!Number.isSafeInteger(e)||!Number.isSafeInteger(t)||n.seed===void 0&&Math.max(Math.abs(e),Math.abs(t))>20)return null;let r=h(e,t,n)<1.5;return{x:e,z:t,water:r,y:r?-.12:Math.max(0,g(e,t,n))}}var y={x:0,z:0,angle:.57,scale:1,grid:!1,selected:null};function b(e,t,n={west:20,east:20,north:20,south:20},r=[]){let i=(e,t,n)=>Math.min(n+(r.seed===void 0?0:5),Math.max(-t-(r.seed===void 0?0:5),e));switch(t.type){case`pan`:return{...e,x:i(e.x+t.dx*Math.cos(e.angle)+t.dz*Math.sin(e.angle),n.west,n.east),z:i(e.z+t.dz*Math.cos(e.angle)-t.dx*Math.sin(e.angle),n.north,n.south)};case`rotate`:return{...e,angle:e.angle+t.value};case`zoom`:return{...e,scale:Math.min(3,Math.max(.65,e.scale*t.value))};case`grid`:return{...e,grid:!e.grid};case`reset`:return{...y,grid:e.grid};case`select`:return{...e,selected:v(t.x,t.z,r)};case`clear`:return{...e,selected:null}}}var x={rotary:220,viaduct:40,tunnel:66,cash:2e3,previousCash:450,milestones:{middle:32,high:64,university:150,hospital:90,museum:60,theatre:48,mall:120,hotel:72,office:96,cinema:56,bank:48,tech:28,restaurant:20},repeat:{shop:20,service:32},plaza:1200,commons:1800,stadium:3200,station:3600,airport:4800,walkRange:{plaza:24,commons:36,stadium:48,station:56,airport:80,parking:16,park:12,guard:23,clinic:16,dental:15,nursery:24,library:25,ambulance:32,rescue:31,school:33,garden:34,police:42,fire:40,theatre:36,middle:49,sports:45,museum:50,pool:44,high:60,hospital:120,university:144,fund:0,market:13,pharmacy:17,book:11,flower:8,toy:10,cafe:9,bakery:20,ice:6,pizza:14,patisserie:21,burger:22,barber:7,vet:18,bike:19,fashion:28,tech:30,restaurant:29,bank:26,gym:27,office:39,hotel:48,cinema:46,furniture:47,mall:96},commerce:{radius:4,points:5,max:20},startArea:{west:26,east:14,north:20,south:20},expansionStep:6,homeIncome:[{min:70,share:1,icon:`😄`},{min:50,share:.7,icon:`🙂`},{min:40,share:.5,icon:`😐`},{min:25,share:.2,icon:`😟`},{min:0,share:.1,icon:`😢`}],legacyCash:3e3,publicMultiplier:1.6,moodPerBonus:3.5,fund:300,playerLimit:10,road:10,bridge:40,refund:.5,daySeconds:30,house:100,family:250,flats:600,parking:300,park:250,school:800,clinic:900,fire:700,library:600,cabin:140,bungalow:160,stone:190,terrace:210,duplex:290,villa:390,mansion:490,loft:450,studio:500,residence:850,tower:1100,chalet:330,middle:950,high:1150,university:1900,nursery:380,hospital:1550,dental:550,ambulance:660,police:680,rescue:790,guard:470,garden:450,sports:650,museum:940,theatre:820,pool:580,wheat:320,mill:520,pasture:420,dairy:620,orchard:380,juice:680,cotton:480,textile:860,timber:550,sawmill:960,plants:{wheat:{tax:18,unlock:8},mill:{tax:31,unlock:12},pasture:{tax:23,unlock:16},dairy:{tax:37,unlock:20},orchard:{tax:21,unlock:24},juice:{tax:40,unlock:28},cotton:{tax:27,unlock:36},textile:{tax:51,unlock:44},timber:{tax:32,unlock:52},sawmill:{tax:57,unlock:60}},market:180,pharmacy:230,mall:1450,fashion:330,book:240,flower:120,tech:500,furniture:480,toy:220,cafe:160,restaurant:350,bakery:180,ice:140,pizza:260,patisserie:240,burger:280,barber:160,hotel:960,cinema:720,bank:800,gym:390,vet:320,bike:200,office:1200,grade:20,shops:{market:{tax:16,unlock:0},pharmacy:{tax:22,unlock:4},mall:{tax:130,unlock:48},fashion:{tax:30,unlock:8},book:{tax:22,unlock:6},flower:{tax:12,unlock:0},tech:{tax:46,unlock:16},furniture:{tax:44,unlock:16},toy:{tax:20,unlock:6},cafe:{tax:16,unlock:0},restaurant:{tax:34,unlock:10},bakery:{tax:18,unlock:0},ice:{tax:14,unlock:4},pizza:{tax:25,unlock:8},patisserie:{tax:23,unlock:6},burger:{tax:27,unlock:8},barber:{tax:16,unlock:0},hotel:{tax:89,unlock:32},cinema:{tax:66,unlock:24},bank:{tax:74,unlock:28},gym:{tax:36,unlock:12},vet:{tax:29,unlock:8},bike:{tax:19,unlock:4},office:{tax:110,unlock:40}},homes:{cabin:{tax:19,people:4,unlock:0},bungalow:{tax:21,people:4,unlock:0},stone:{tax:25,people:5,unlock:0},terrace:{tax:29,people:6,unlock:4},duplex:{tax:40,people:9,unlock:8},villa:{tax:54,people:7,unlock:12},mansion:{tax:65,people:12,unlock:16},loft:{tax:59,people:14,unlock:20},studio:{tax:68,people:16,unlock:24},residence:{tax:112,people:26,unlock:40},tower:{tax:145,people:36,unlock:52},chalet:{tax:46,people:8,unlock:10},house:{tax:15,people:4,unlock:0},family:{tax:35,people:8,unlock:8},flats:{tax:80,people:20,unlock:32}},services:{plaza:{unlock:0,bonus:10,fee:0,radius:24},commons:{unlock:0,bonus:16,fee:0,radius:36},stadium:{unlock:0,bonus:20,fee:0,radius:48},station:{unlock:0,bonus:21,fee:0,radius:56},airport:{unlock:0,bonus:24,fee:0,radius:80},middle:{fee:34,bonus:21,radius:5,unlock:18},high:{fee:40,bonus:22,radius:6,unlock:26},university:{fee:60,bonus:28,radius:8,unlock:52},nursery:{fee:12,bonus:11,radius:3,unlock:4},hospital:{fee:52,bonus:26,radius:7,unlock:40},dental:{fee:18,bonus:13,radius:4,unlock:10},ambulance:{fee:21,bonus:15,radius:5,unlock:16},police:{fee:23,bonus:16,radius:5,unlock:12},rescue:{fee:26,bonus:17,radius:5,unlock:22},guard:{fee:14,bonus:12,radius:4,unlock:6},garden:{fee:14,bonus:13,radius:4,unlock:6},sports:{fee:20,bonus:16,radius:5,unlock:14},museum:{fee:30,bonus:20,radius:6,unlock:26},theatre:{fee:25,bonus:18,radius:5,unlock:20},pool:{fee:18,bonus:14,radius:4,unlock:12},parking:{fee:8,bonus:6,radius:4,unlock:0},park:{fee:5,bonus:10,radius:3,unlock:0},school:{fee:30,bonus:20,radius:5,unlock:12},clinic:{fee:35,bonus:20,radius:5,unlock:24},fire:{fee:25,bonus:15,radius:4,unlock:20},library:{fee:20,bonus:15,radius:4,unlock:16},fund:{fee:0,bonus:0,radius:0,unlock:0}},rates:{low:{factor:.8,mood:10},normal:{factor:1,mood:0},high:{factor:1.25,mood:-20}},levels:[1,1.5,2],maxBonus:75,baseMood:35,minMood:70,growthDays:2,zones:[{people:0,size:14,price:0},{people:16,size:17,price:500},{people:40,size:20,price:1e3}]},S=e=>Object.hasOwn(x.plants,e),C={...x.plants,...x.homes,...x.services,...x.shops},w=e=>Object.hasOwn(C,e),T=e=>Object.hasOwn(x.services,e),E=e=>Object.hasOwn(x.homes,e),D=e=>Object.hasOwn(x.shops,e),O={median:{cost:32,lanes:4,one:!1,width:.92},grove:{cost:18,lanes:2,one:!1,width:.56},walkway:{cost:6,lanes:0,one:!1,width:.46},cycle:{cost:8,lanes:0,one:!1,width:.56},street:{cost:10,lanes:2,one:!1,width:.64},lane:{cost:6,lanes:1,one:!0,width:.4},avenue:{cost:14,lanes:2,one:!0,width:.64},boulevard:{cost:24,lanes:4,one:!1,width:.84},express:{cost:36,lanes:6,one:!1,width:.94}},k=e=>e===`walkway`||e===`cycle`,A=[`median`,`grove`,`walkway`,`cycle`];function j(e,t){let n=O[e],r=O[t];return k(e)||k(t)||n.one!==r.one||n.lanes>r.lanes||r.cost<n.cost?null:r.cost-n.cost}function M(e,t=!1){return!t&&!ie(e)&&T(e)&&e!==`fund`?Math.round(x[e]*x.publicMultiplier):x[e]}var N={oak:18,pine:16,palm:24,cherry:32,flowers:10,bush:10,forest:12,stop:65,bench:20,lamp:28,bin:12,sign:16,fountain:140,statue:120,square:90,gazebo:100,play:90,pier:70,sunbed:26,umbrella:30,beacon:180,fence:10,wall:16,path:8,clock:160,flag:30,monument:150},P={raise:30,lower:24,level:20,smooth:20,lake:120},ee={radius:3,points:2,max:8},F={mood:5,income:.08,jobsPerTile:2},te=[[`wheat`,`mill`,`bakery`],[`pasture`,`dairy`,`market`],[`orchard`,`juice`,`cafe`],[`cotton`,`textile`,`fashion`],[`timber`,`sawmill`,`furniture`]],ne={perWorker:8,clientsPerSlot:4,localBonus:.3,rawBonus:.15,baseStaff:.25},re=[`plaza`,`commons`,`stadium`,`station`,`airport`,`bridge`],ie=e=>re.includes(e),ae=e=>e===`bridge`?2400:x[e],I={x:14,z:-1};function oe(){let e={};for(let t=I.x;t<=20;t++)for(let n of[0,-1])e[t+`,`+n]={x:t,z:n,kind:`road`,turn:0,level:1,progress:0,road:`avenue`,dir:n===I.z?2:0};return e}var se=({x:e,z:t})=>(t===0||t===-1)&&e>=I.x&&e<=20,L=({x:e,z:t})=>e+`,`+t,ce=({x:e,z:t})=>[{x:e+1,z:t},{x:e-1,z:t},{x:e,z:t+1},{x:e,z:t-1}];function le(e,t,n=0){let r=[1,3,0,2],i=ce(t).flatMap((t,n)=>e[L(t)]?.kind===`road`?[r[n]]:[]);return i.includes(n)?n:i[0]??n}function ue(e,t){return e.kind===`road`&&t.kind===`road`?(!e.ports||e.ports.includes(L(t)))&&(!t.ports||t.ports.includes(L(e))):[e,t].every(n=>n.kind!==`bridge`||(n.axis===`z`?e.x===t.x:e.z===t.z))}function de(e,t){let n=ce(t);if(t.kind===`road`)for(let r of[-1,1])for(let i of[-1,1]){let a=e[t.x+r+`,`+(t.z+i)];a?.kind===`road`&&(t.ports||a.ports)&&ue(t,a)&&n.push({x:a.x,z:a.z})}return n}function fe(e,t=!1){let n=[{x:20,z:I.z}],r=s(e),i=new Set;if(e[L(n[0])]?.kind!==`road`)return i;i.add(L(n[0]));for(let a of n){let{kind:o,span:s}=e[L(a)];s&&!i.has(L(s))&&e[L(s)]?.span&&(i.add(L(s)),n.push(s));for(let s of de(e,e[L(a)])){let c=L(r[L(s)]??s),l=e[c]?.kind;t&&k(e[c]?.road)||l&&l!==`decor`&&!i.has(c)&&(o!==`road`||l!==`road`||ue(e[L(a)],e[c]))&&(o!==`bridge`&&l!==`bridge`||ue(e[L(a)],e[c])&&!w(l))&&(i.add(c),w(l)||n.push(s))}}return i}var pe=e=>e.trace??e,me=(e,t)=>Math.hypot(t.x-e.x,t.z-e.z),he=(e,t)=>e.x===t.x&&e.z===t.z;function ge(e){return Array.from({length:8},(t,n)=>{let r=Math.cos(-n*Math.PI/4),i=Math.sin(-n*Math.PI/4);return{x:e.x+Math.round(r),z:e.z+Math.round(i),trace:{x:e.x+r,z:e.z+i}}})}function _e(e){let t=s(e);for(let n of Object.values(e)){if(n.circle!==void 0){let t=n.circle;if(!t||!Number.isSafeInteger(t.x)||!Number.isSafeInteger(t.z)||Math.max(Math.abs(t.x-n.x),Math.abs(t.z-n.z))>1)return!1;let r=e[L(t)];if(r?.decor!==`fountain`||!r.circle||!he(r.circle,t))return!1;if(he(n,t)){if(n.kind!==`decor`||n.trace)return!1;let r=ge(t);if(r.some((n,i)=>{let a=e[L(n)];return!a?.circle||!he(a.circle,t)||!a.trace||me(a.trace,n.trace)>1e-4||!a.ports?.includes(L(r[(i+1)%8]))||!a.ports.includes(L(r[(i+7)%8]))||a.ports.some(e=>!r.some(t=>L(t)===e)&&(i%2==1||e!==L({x:n.x*2-t.x,z:n.z*2-t.z})))}))return!1}else if(!n.trace)return!1}if(n.trace!==void 0){if(!n.trace||n.kind!==`road`||n.road!==`street`||n.span||se(n)||!n.ports||![n.trace.x,n.trace.z].every(Number.isFinite)||Math.max(Math.abs(n.trace.x-n.x),Math.abs(n.trace.z-n.z))>.501)return!1;for(let t of n.ports){let r=e[t];if(!r||r.kind!==`road`||!ue(n,r))continue;let i=r.x-n.x,a=r.z-n.z;if(Math.max(Math.abs(i),Math.abs(a))!==1)return!1;if(i&&a){let t=e[n.x+`,`+r.z],i=e[r.x+`,`+n.z];if(t&&i&&t.ports?.includes(L(i))&&i.ports?.includes(L(t)))return!1}}if(!n.circle)for(let e of ce(n)){let r=t[L(e)];if(r&&w(r.kind)&&me(e,n.trace)<.8)return!1}}}return!0}function ve(e,t,n){let r=pe(e),i=pe(t),a=e.circle;if(a&&t.circle&&he(a,t.circle)){let e=Math.atan2(r.z-a.z,r.x-a.x),t=Math.sign((r.x-a.x)*(i.z-a.z)-(r.z-a.z)*(i.x-a.x)),o=e+t*n*Math.PI/4;return{x:a.x+Math.cos(o),z:a.z+Math.sin(o),dx:-t*Math.sin(o),dz:t*Math.cos(o)}}let o=i.x-r.x,s=i.z-r.z,c=Math.hypot(o,s)||1;return{x:r.x+o*n,z:r.z+s*n,dx:o/c,dz:s/c}}function ye(e){let t=[];for(let n of Object.values(e))if(n.trace)for(let e of ce(n))me(n.trace,e)<1.16&&t.push(L(e));return t}function be(e,t,n,r){let i=1-r,a=i*(t.x-e.x)+r*(n.x-t.x),o=i*(t.z-e.z)+r*(n.z-t.z),s=Math.hypot(a,o)||1;return{x:i*i*e.x+2*r*i*t.x+r*r*n.x,z:i*i*e.z+2*r*i*t.z+r*r*n.z,dx:a/s,dz:o/s}}var R=1e3,xe=1001,Se=1002,Ce=1003,we=1004,z=1005,Te=1006,Ee=1007,et=1008,tt=1009,nt=1010,rt=1011,it=1012,at=1013,ot=1014,st=1015,ct=1016,lt=1017,ut=1018,dt=1020,ft=35902,pt=35899,mt=1021,ht=1022,gt=1023,_t=1026,vt=1027,yt=1028,bt=1029,xt=1030,St=1031,Ct=1033,wt=33776,Tt=33777,Et=33778,en=33779,tn=35840,nn=35841,rn=35842,an=35843,on=36196,sn=37492,cn=37496,ln=37488,un=37489,dn=37490,fn=37491,pn=37808,mn=37809,hn=37810,gn=37811,_n=37812,vn=37813,yn=37814,bn=37815,xn=37816,Sn=37817,Cn=37818,wn=37819,Tn=37820,En=37821,er=36492,tr=36494,nr=36495,rr=36283,ir=36284,ar=36285,or=36286,sr=2300,cr=2301,lr=2302,ur=2303,dr=2400,fr=2401,pr=2402,mr=3200,hr=`srgb`,gr=`srgb-linear`,_r=`linear`,vr=`srgb`,yr=7680,br=35044,xr=2e3;function Sr(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var Cr={};function wr(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Tr(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function B(...e){e=Tr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function V(...e){e=Tr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Er(...e){let t=e.join(` `);t in Cr||(Cr[t]=!0,B(...e))}var ei={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ni=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ri=Math.PI/180,ii=180/Math.PI;function ai(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ni[e&255]+ni[e>>8&255]+ni[e>>16&255]+ni[e>>24&255]+`-`+ni[t&255]+ni[t>>8&255]+`-`+ni[t>>16&15|64]+ni[t>>24&255]+`-`+ni[n&63|128]+ni[n>>8&255]+`-`+ni[n>>16&255]+ni[n>>24&255]+ni[r&255]+ni[r>>8&255]+ni[r>>16&255]+ni[r>>24&255]).toLowerCase()}function oi(e,t,n){return Math.max(t,Math.min(n,e))}function si(e,t,n){return(1-n)*e+n*t}function ci(e){return 2**Math.floor(Math.log2(e))}function li(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var ui=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=oi(this.x,e.x,t.x),this.y=oi(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=oi(this.x,e,t),this.y=oi(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oi(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(oi(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},di=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:B(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(oi(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pi.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pi.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=oi(this.x,e.x,t.x),this.y=oi(this.y,e.y,t.y),this.z=oi(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=oi(this.x,e,t),this.y=oi(this.y,e,t),this.z=oi(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oi(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fi.copy(this).projectOnVector(e),this.sub(fi)}reflect(e){return this.sub(fi.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(oi(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fi=new H,pi=new di,mi=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Er(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(hi.makeScale(e,t)),this}rotate(e){return Er(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(hi.makeRotation(-e)),this}translate(e,t){return Er(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(hi.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},hi=new mi,gi=new mi().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_i=new mi().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),vi=function(){let e={enabled:!0,workingColorSpace:gr,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=yi(e.r),e.g=yi(e.g),e.b=yi(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=bi(e.r),e.g=bi(e.g),e.b=bi(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?_r:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[gr]:{primaries:t,whitePoint:r,transfer:_r,toXYZ:gi,fromXYZ:_i,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:hr},outputColorSpaceConfig:{drawingBufferColorSpace:hr}},[hr]:{primaries:t,whitePoint:r,transfer:vr,toXYZ:gi,fromXYZ:_i,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:hr}}}),e}();function yi(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function bi(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var xi,Si=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{xi===void 0&&(xi=Sr(`canvas`)),xi.width=e.width,xi.height=e.height;let t=xi.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=xi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Sr(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=yi(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(yi(t[e]/255)*255):t[e]=yi(t[e]);return{data:t,width:e.width,height:e.height}}return B(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Ci=0,wi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ci++}),this.uuid=ai(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Ti(r[t].image)):e.push(Ti(r[t]))}else e=Ti(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Ti(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Si.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(B(`Texture: Unable to serialize Texture.`),{})}var Ei=0,ea=new H,ta=class e extends ti{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=xe,i=xe,a=Te,o=et,s=gt,c=tt,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ei++}),this.uuid=ai(),this.name=``,this.source=new wi(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new ui(0,0),this.repeat=new ui(1,1),this.center=new ui(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mi,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ea).x}get height(){return this.source.getSize(ea).y}get depth(){return this.source.getSize(ea).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){B(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case R:e.x-=Math.floor(e.x);break;case xe:e.x=e.x<0?0:1;break;case Se:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case R:e.y-=Math.floor(e.y);break;case xe:e.y=e.y<0?0:1;break;case Se:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ta.DEFAULT_IMAGE=null,ta.DEFAULT_MAPPING=300,ta.DEFAULT_ANISOTROPY=1;var na=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=oi(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=oi(this.x,e.x,t.x),this.y=oi(this.y,e.y,t.y),this.z=oi(this.z,e.z,t.z),this.w=oi(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=oi(this.x,e,t),this.y=oi(this.y,e,t),this.z=oi(this.z,e,t),this.w=oi(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oi(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ra=class extends ti{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Te,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new na(0,0,e,t),this.scissorTest=!1,this.viewport=new na(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ta({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Te,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new wi(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ia=class extends ra{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},aa=class extends ta{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=xe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends ta{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=xe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},sa=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ca.setFromMatrixColumn(e,0).length(),i=1/ca.setFromMatrixColumn(e,1).length(),a=1/ca.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ua,e,da)}lookAt(e,t,n){let r=this.elements;return ma.subVectors(e,t),ma.lengthSq()===0&&(ma.z=1),ma.normalize(),fa.crossVectors(n,ma),fa.lengthSq()===0&&(Math.abs(n.z)===1?ma.x+=1e-4:ma.z+=1e-4,ma.normalize(),fa.crossVectors(n,ma)),fa.normalize(),pa.crossVectors(ma,fa),r[0]=fa.x,r[4]=pa.x,r[8]=ma.x,r[1]=fa.y,r[5]=pa.y,r[9]=ma.y,r[2]=fa.z,r[6]=pa.z,r[10]=ma.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],ee=r[11],F=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*ee,i[12]=a*w+o*O+s*M+c*F,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*ee,i[13]=l*w+u*O+d*M+f*F,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*ee,i[14]=p*w+m*O+h*M+g*F,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*ee,i[15]=_*w+v*O+y*M+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ca.set(r[0],r[1],r[2]).length(),o=ca.set(r[4],r[5],r[6]).length(),s=ca.set(r[8],r[9],r[10]).length();i<0&&(a=-a),la.copy(this);let c=1/a,l=1/o,u=1/s;return la.elements[0]*=c,la.elements[1]*=c,la.elements[2]*=c,la.elements[4]*=l,la.elements[5]*=l,la.elements[6]*=l,la.elements[8]*=u,la.elements[9]*=u,la.elements[10]*=u,t.setFromRotationMatrix(la),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=xr,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=xr,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ca=new H,la=new sa,ua=new H(0,0,0),da=new H(1,1,1),fa=new H,pa=new H,ma=new H,ha=new sa,ga=new di,_a=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(oi(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-oi(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(oi(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-oi(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(oi(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-oi(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:B(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ha.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ha,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ga.setFromEuler(this),this.setFromQuaternion(ga,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_a.DEFAULT_ORDER=`XYZ`;var va=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ya=0,ba=new H,xa=new di,Sa=new sa,Ca=new H,wa=new H,Ta=new H,Ea=new di,eo=new H(1,0,0),to=new H(0,1,0),no=new H(0,0,1),ro={type:`added`},io={type:`removed`},ao={type:`childadded`,child:null},oo={type:`childremoved`,child:null},so=!0,co=!0,lo=class e extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ya++}),this.uuid=ai(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new _a,r=new di,i=new H(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new sa},normalMatrix:{value:new mi}}),this.matrix=new sa,this.matrixWorld=new sa,this.matrixAutoUpdate=so,this.matrixWorldAutoUpdate=co,this.matrixWorldNeedsUpdate=!1,this.layers=new va,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xa.setFromAxisAngle(e,t),this.quaternion.multiply(xa),this}rotateOnWorldAxis(e,t){return xa.setFromAxisAngle(e,t),this.quaternion.premultiply(xa),this}rotateX(e){return this.rotateOnAxis(eo,e)}rotateY(e){return this.rotateOnAxis(to,e)}rotateZ(e){return this.rotateOnAxis(no,e)}translateOnAxis(e,t){return ba.copy(e).applyQuaternion(this.quaternion),this.position.add(ba.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(eo,e)}translateY(e){return this.translateOnAxis(to,e)}translateZ(e){return this.translateOnAxis(no,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Sa.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ca.copy(e):Ca.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),wa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sa.lookAt(wa,Ca,this.up):Sa.lookAt(Ca,wa,this.up),this.quaternion.setFromRotationMatrix(Sa),r&&(Sa.extractRotation(r.matrixWorld),xa.setFromRotationMatrix(Sa),this.quaternion.premultiply(xa.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?V(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ro),ao.child=e,this.dispatchEvent(ao),ao.child=null):V(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(io),oo.child=e,this.dispatchEvent(oo),oo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Sa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Sa.multiply(e.parent.matrixWorld)),e.applyMatrix4(Sa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ro),ao.child=e,this.dispatchEvent(ao),ao.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wa,e,Ta),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wa,Ea,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Er(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),so}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Er(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),so=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Er(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),co}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Er(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),co=e}};lo.DEFAULT_UP=new H(0,1,0);var uo=class extends lo{constructor(){super(),this.isGroup=!0,this.type=`Group`}},fo={type:`move`},po=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new uo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new uo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new uo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fo)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new uo;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},mo={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ho={h:0,s:0,l:0},go={h:0,s:0,l:0};function _o(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var U=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hr){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vi.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=vi.workingColorSpace){return this.r=e,this.g=t,this.b=n,vi.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=vi.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=oi(t,0,1),n=oi(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=_o(i,r,e+1/3),this.g=_o(i,r,e),this.b=_o(i,r,e-1/3)}return vi.colorSpaceToWorking(this,r),this}setStyle(e,t=hr){function n(t){t!==void 0&&parseFloat(t)<1&&B(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:B(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);B(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hr){let n=mo[e.toLowerCase()];return n===void 0?B(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yi(e.r),this.g=yi(e.g),this.b=yi(e.b),this}copyLinearToSRGB(e){return this.r=bi(e.r),this.g=bi(e.g),this.b=bi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hr){return vi.workingToColorSpace(vo.copy(this),e),Math.round(oi(vo.r*255,0,255))*65536+Math.round(oi(vo.g*255,0,255))*256+Math.round(oi(vo.b*255,0,255))}getHexString(e=hr){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vi.workingColorSpace){vi.workingToColorSpace(vo.copy(this),t);let n=vo.r,r=vo.g,i=vo.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=vi.workingColorSpace){return vi.workingToColorSpace(vo.copy(this),t),e.r=vo.r,e.g=vo.g,e.b=vo.b,e}getStyle(e=hr){vi.workingToColorSpace(vo.copy(this),e);let t=vo.r,n=vo.g,r=vo.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ho),this.setHSL(ho.h+e,ho.s+t,ho.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ho),e.getHSL(go),ho.s===0&&(ho.h=go.h),go.s===0&&(go.h=ho.h);let n=si(ho.h,go.h,t),r=si(ho.s,go.s,t),i=si(ho.l,go.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vo=new U;U.NAMES=mo;var t=class extends lo{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _a,this.environmentIntensity=1,this.environmentRotation=new _a,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},bo=new H,xo=new H,So=new H,Co=new H,wo=new H,To=new H,Eo=new H,es=new H,ts=new H,ns=new H,rs=new na,is=new na,as=new na,os=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),bo.subVectors(e,t),r.cross(bo);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){bo.subVectors(r,t),xo.subVectors(n,t),So.subVectors(e,t);let a=bo.dot(bo),o=bo.dot(xo),s=bo.dot(So),c=xo.dot(xo),l=xo.dot(So),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Co)!==null&&Co.x>=0&&Co.y>=0&&Co.x+Co.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Co)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Co.x),s.addScaledVector(a,Co.y),s.addScaledVector(o,Co.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return rs.setScalar(0),is.setScalar(0),as.setScalar(0),rs.fromBufferAttribute(e,t),is.fromBufferAttribute(e,n),as.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(rs,i.x),a.addScaledVector(is,i.y),a.addScaledVector(as,i.z),a}static isFrontFacing(e,t,n,r){return bo.subVectors(n,t),xo.subVectors(e,t),bo.cross(xo).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bo.subVectors(this.c,this.b),xo.subVectors(this.a,this.b),bo.cross(xo).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;wo.subVectors(r,n),To.subVectors(i,n),es.subVectors(e,n);let s=wo.dot(es),c=To.dot(es);if(s<=0&&c<=0)return t.copy(n);ts.subVectors(e,r);let l=wo.dot(ts),u=To.dot(ts);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(wo,a);ns.subVectors(e,i);let f=wo.dot(ns),p=To.dot(ns);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(To,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Eo.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Eo,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(wo,a).addScaledVector(To,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ss=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ls.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ls.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ls.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ls):ls.fromBufferAttribute(r,t),ls.applyMatrix4(e.matrixWorld),this.expandByPoint(ls);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),us.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),us.copy(e.boundingBox)),us.applyMatrix4(e.matrixWorld),this.union(us)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ls),ls.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(_s),vs.subVectors(this.max,_s),ds.subVectors(e.a,_s),fs.subVectors(e.b,_s),ps.subVectors(e.c,_s),!Ss(xs,ds,fs,ps,vs)))return!1;ms.subVectors(fs,ds),hs.subVectors(ps,fs),gs.subVectors(ds,ps);let t=[0,-ms.z,ms.y,0,-hs.z,hs.y,0,-gs.z,gs.y,ms.z,0,-ms.x,hs.z,0,-hs.x,gs.z,0,-gs.x,-ms.y,ms.x,0,-hs.y,hs.x,0,-gs.y,gs.x,0];return Ss(t,ds,fs,ps,vs)?(ys.crossVectors(ms,hs),t=[ys.x,ys.y,ys.z],Ss(t,ds,fs,ps,vs)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ls).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ls).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(cs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),cs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),cs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),cs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),cs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),cs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),cs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),cs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(cs)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},cs=[new H,new H,new H,new H,new H,new H,new H,new H],ls=new H,us=new ss,ds=new H,fs=new H,ps=new H,ms=new H,hs=new H,gs=new H,_s=new H,vs=new H,ys=new H,bs=new H,xs=[1,0,0,0,1,0,0,0,1];function Ss(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){bs.fromArray(e,a);let o=i.x*Math.abs(bs.x)+i.y*Math.abs(bs.y)+i.z*Math.abs(bs.z),s=t.dot(bs),c=n.dot(bs),l=r.dot(bs);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Cs=new H,ws=new ui,Ts=0,Es=class extends ti{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ts++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=br,this.updateRanges=[],this.gpuType=st,this.version=0,this._normalizationScale=e===void 0?void 0:li(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ws.fromBufferAttribute(this,t),ws.applyMatrix3(e),this.setXY(t,ws.x,ws.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Cs.fromBufferAttribute(this,t),Cs.applyMatrix3(e),this.setXYZ(t,Cs.x,Cs.y,Cs.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Cs.fromBufferAttribute(this,t),Cs.applyMatrix4(e),this.setXYZ(t,Cs.x,Cs.y,Cs.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Cs.fromBufferAttribute(this,t),Cs.applyNormalMatrix(e),this.setXYZ(t,Cs.x,Cs.y,Cs.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Cs.fromBufferAttribute(this,t),Cs.transformDirection(e),this.setXYZ(t,Cs.x,Cs.y,Cs.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=li(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=li(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},ec=class extends Es{constructor(e,t,n){super(new Uint16Array(e),t,n)}},tc=class extends Es{constructor(e,t,n){super(new Uint32Array(e),t,n)}},nc=class extends Es{constructor(e,t,n){super(new Float32Array(e),t,n)}},rc=new ss,ic=new H,ac=new H,oc=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?rc.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ic.subVectors(e,this.center);let t=ic.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ic,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ac.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ic.copy(e.center).add(ac)),this.expandByPoint(ic.copy(e.center).sub(ac)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},sc=0,cc=new sa,lc=new lo,uc=new H,dc=new ss,fc=new ss,pc=new H,mc=new H,hc=new H,gc=class e extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sc++}),this.uuid=ai(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?tc:ec)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new mi().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return cc.makeRotationFromQuaternion(e),this.applyMatrix4(cc),this}rotateX(e){return cc.makeRotationX(e),this.applyMatrix4(cc),this}rotateY(e){return cc.makeRotationY(e),this.applyMatrix4(cc),this}rotateZ(e){return cc.makeRotationZ(e),this.applyMatrix4(cc),this}translate(e,t,n){return cc.makeTranslation(e,t,n),this.applyMatrix4(cc),this}scale(e,t,n){return cc.makeScale(e,t,n),this.applyMatrix4(cc),this}lookAt(e){return lc.lookAt(e),lc.updateMatrix(),this.applyMatrix4(lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(uc).negate(),this.translate(uc.x,uc.y,uc.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new nc(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&B(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ss);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];dc.setFromBufferAttribute(n),this.morphTargetsRelative?(mc.addVectors(this.boundingBox.min,dc.min),hc.addVectors(this.boundingBox.max,dc.max),this.boundingBox.expandByPoint(mc),this.boundingBox.expandByPoint(hc)):(this.boundingBox.expandByPoint(dc.min),this.boundingBox.expandByPoint(dc.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&V(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oc);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(dc.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];fc.setFromBufferAttribute(n),this.morphTargetsRelative?(mc.addVectors(dc.min,fc.min),hc.addVectors(dc.max,fc.max),dc.expandByPoint(mc),dc.expandByPoint(hc)):(dc.expandByPoint(fc.min),dc.expandByPoint(fc.max))}dc.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)pc.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(pc));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)pc.fromBufferAttribute(a,t),o&&(uc.fromBufferAttribute(e,t),pc.add(uc)),r=Math.max(r,n.distanceToSquared(pc))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&V(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){V(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Es(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let l=new H,u=new H,d=new H,f=new ui,p=new ui,m=new ui,h=new H,g=new H;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new H,b=new H,x=new H,S=new H;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Es(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)pc.fromBufferAttribute(e,t),pc.normalize(),e.setXYZ(t,pc.x,pc.y,pc.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Es(a,r,i)}if(this.index===null)return B(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},_c=new H,vc=new H,yc=new mi,bc=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=_c.subVectors(n,t).cross(vc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(_c),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||yc.getNormalMatrix(e),r=this.coplanarPoint(_c).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},xc=0,Sc=class extends ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xc++}),this.uuid=ai(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new U(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yr,this.stencilZFail=yr,this.stencilZPass=yr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){B(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new U().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new bc().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new ui().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ui().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Cc=new H,wc=new H,Tc=new H,Ec=new H,el=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Cc)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Cc.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Cc.copy(this.origin).addScaledVector(this.direction,t),Cc.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){wc.copy(e).add(t).multiplyScalar(.5),Tc.copy(t).sub(e).normalize(),Ec.copy(this.origin).sub(wc);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Tc),o=Ec.dot(this.direction),s=-Ec.dot(Tc),c=Ec.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(wc).addScaledVector(Tc,d),f}intersectSphere(e,t){if(e.radius<0)return null;Cc.subVectors(e.center,this.origin);let n=Cc.dot(this.direction),r=Cc.dot(Cc)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Cc)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,ee=C/w,F=1/w,te=T-P*D,ne=E-ee*D,re=O-P*A,ie=k-ee*A,ae=j-P*N,I=M-ee*N,oe=ae*ie-I*re,se=te*I-ne*ae,L=re*ne-ie*te;if(r){if(oe<0||se<0||L<0)return null}else if((oe<0||se<0||L<0)&&(oe>0||se>0||L>0))return null;let ce=oe+se+L;if(ce===0)return null;let le=F*(oe*D+se*A+L*N);return(ce>0?le<0:le>0)?null:this.at(le/ce,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tl=class extends Sc{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _a,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},nl=new sa,rl=new el,il=new oc,al=new H,ol=new H,sl=new H,cl=new H,ll=new H,ul=new H,dl=new H,fl=new ui,pl=new ui,ml=new ui,hl=new na,gl=new na,_l=new H,vl=new H,yl=class extends lo{constructor(e=new gc,t=new tl){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){gl.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(hl.fromBufferAttribute(a[e],t),o?gl.addScaledVector(hl,r):gl.addScaledVector(hl.sub(n),r))}n.add(gl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),il.copy(n.boundingSphere),il.applyMatrix4(i),rl.copy(e.ray).recast(e.near),il.containsPoint(rl.origin)===!1&&(rl.intersectSphere(il,al)===null||rl.origin.distanceToSquared(al)>(e.far-e.near)**2)||(nl.copy(i).invert(),rl.copy(e.ray).applyMatrix4(nl),(n.boundingBox===null||rl.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,rl)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=bl(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=bl(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=bl(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=bl(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function bl(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,ol),e.getVertexAttribute(`position`,c,sl),e.getVertexAttribute(`position`,l,cl);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;vl.copy(s),vl.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(vl);return c<n.near||c>n.far?null:{distance:c,point:vl.clone(),object:e}}(e,t,n,r,ol,sl,cl,_l);if(u){let t=new H;os.getBarycoord(_l,ol,sl,cl,t),i&&(e.getVertexAttribute(`uv`,s,fl),e.getVertexAttribute(`uv`,c,pl),e.getVertexAttribute(`uv`,l,ml),u.uv=new ui().addScaledVector(fl,t.x).addScaledVector(pl,t.y).addScaledVector(ml,t.z)),a&&(e.getVertexAttribute(`uv1`,s,fl),e.getVertexAttribute(`uv1`,c,pl),e.getVertexAttribute(`uv1`,l,ml),u.uv1=new ui().addScaledVector(fl,t.x).addScaledVector(pl,t.y).addScaledVector(ml,t.z)),o&&(e.getVertexAttribute(`normal`,s,ll),e.getVertexAttribute(`normal`,c,ul),e.getVertexAttribute(`normal`,l,dl),u.normal=new H().addScaledVector(ll,t.x).addScaledVector(ul,t.y).addScaledVector(dl,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new H,materialIndex:0};os.getNormal(ol,sl,cl,n.normal),u.face=n,u.barycoord=t}return u}var xl=class extends ta{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Ce,l=Ce,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Sl=class extends Es{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Cl=new sa,wl=new sa,Tl=[],El=new ss,eu=new sa,tu=new yl,nu=new oc,ru=class extends yl{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Sl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,eu)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ss),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cl),El.copy(e.boundingBox).applyMatrix4(Cl),this.boundingBox.union(El)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new oc),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cl),nu.copy(e.boundingSphere).applyMatrix4(Cl),this.boundingSphere.union(nu)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(tu.geometry=this.geometry,tu.material=this.material,tu.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nu.copy(this.boundingSphere),nu.applyMatrix4(n),e.ray.intersectsSphere(nu)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Cl),wl.multiplyMatrices(n,Cl),tu.matrixWorld=wl,tu.raycast(e,Tl);for(let e=0,n=Tl.length;e<n;e++){let n=Tl[e];n.instanceId=i,n.object=this,t.push(n)}Tl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Sl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new xl(new Float32Array(r*this.count),r,this.count,yt,st));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},iu=new oc,au=new ui(.5,.5),ou=new H,su=class{constructor(e=new bc,t=new bc,n=new bc,r=new bc,i=new bc,a=new bc){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xr,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),iu.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),iu.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(iu)}intersectsSprite(e){return iu.center.set(0,0,0),iu.radius=.7071067811865476+au.distanceTo(e.center),iu.applyMatrix4(e.matrixWorld),this.intersectsSphere(iu)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ou.x=r.normal.x>0?e.max.x:e.min.x,ou.y=r.normal.y>0?e.max.y:e.min.y,ou.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ou)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cu=new sa,lu=class e{constructor(){this.coordinateSystem=xr,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];cu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new su),n[e].setFromProjectionMatrix(cu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new su),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},uu=class extends Sc{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new U(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},du=new H,fu=new H,pu=new sa,mu=new el,hu=new oc,gu=new H,_u=new H,vu=class extends lo{constructor(e=new gc,t=new uu){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)du.fromBufferAttribute(t,e-1),fu.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=du.distanceTo(fu);e.setAttribute(`lineDistance`,new nc(n,1))}else B(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hu.copy(n.boundingSphere),hu.applyMatrix4(r),hu.radius+=i,e.ray.intersectsSphere(hu)===!1)return;pu.copy(r).invert(),mu.copy(e.ray).applyMatrix4(pu);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=yu(this,e,mu,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=yu(this,e,mu,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=yu(this,e,mu,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=yu(this,e,mu,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function yu(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(du.fromBufferAttribute(s,i),fu.fromBufferAttribute(s,a),n.distanceSqToSegment(du,fu,gu,_u)>r)return;gu.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(gu);if(!(c<t.near||c>t.far))return{distance:c,point:_u.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var bu=new H,xu=new H,Su=class extends vu{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)bu.fromBufferAttribute(t,e),xu.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+bu.distanceTo(xu);e.setAttribute(`lineDistance`,new nc(n,1))}else B(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Cu=class extends ta{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},wu=class extends ta{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Tu=class extends ta{constructor(e,t,n=ot,r,i,a,o=Ce,s=Ce,c,l=_t,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new wi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Eu=class extends Tu{constructor(e,t=ot,n=301,r,i,a=Ce,o=Ce,s,c=_t){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ed=class extends ta{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},td=class e extends gc{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new nc(c,3)),this.setAttribute(`normal`,new nc(l,3)),this.setAttribute(`uv`,new nc(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},nd=class e extends gc{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new H,_=new H,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new nc(u,3)),this.setAttribute(`normal`,new nc(d,3)),this.setAttribute(`uv`,new nc(f,2));function _(n){let i=p,a=new ui,m=new H,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},rd=class e extends nd{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},id=class e extends gc{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new H,r=new H,i=new H;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new H;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new H;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new H,t=new H,n=new H,r=new H,o=new ui,s=new ui,c=new ui;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new nc(i,3)),this.setAttribute(`normal`,new nc(i.slice(),3)),this.setAttribute(`uv`,new nc(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},ad=class e extends id{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},od=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){B(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new ui:new H);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,r=[],i=[],a=[],o=new H,s=new sa;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new H)}i[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(oi(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(oi(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function n(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var cd=new H,ld=new H,ud=new n,dd=new n,fd=new n,pd=class extends od{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new H){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(ld.subVectors(n[0],n[1]).add(n[0]),s=ld);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(cd.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=cd),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ud.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),dd.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),fd.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(ud.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),dd.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),fd.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(ud.calc(o),dd.calc(o),fd.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},r=class extends od{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new H){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hd=class e extends gc{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new nc(p,3)),this.setAttribute(`normal`,new nc(m,3)),this.setAttribute(`uv`,new nc(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},gd=class e extends gc{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new H,f=new H,p=new H;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new nc(c,3)),this.setAttribute(`normal`,new nc(l,3)),this.setAttribute(`uv`,new nc(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function _d(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(yd(i))i.isRenderTargetTexture?(B(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(yd(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function vd(e){let t={};for(let n=0;n<e.length;n++){let r=_d(e[n]);for(let e in r)t[e]=r[e]}return t}function yd(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function bd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:vi.workingColorSpace}var xd={clone:_d,merge:vd},Sd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wd=class extends Sc{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sd,this.fragmentShader=Cd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_d(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new U().setHex(r.value);break;case`v2`:this.uniforms[n].value=new ui().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new na().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new mi().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new sa().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Td=class extends wd{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Ed=class extends Sc{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new U(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new U(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ui(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _a,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ef=class extends Sc{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=mr,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},tf=class extends Sc{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function nf(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function rf(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var af=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},of=class extends af{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dr,endingEnd:dr}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case fr:i=e,o=2*t-n;break;case pr:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case fr:a=e,s=2*n-t;break;case pr:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},sf=class extends af{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},cf=class extends af{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},lf=class extends af{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=ff(n,t,g,y,r);i[p]=uf(x,o,_,b,m)}return i}};function uf(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function df(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function ff(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=uf(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=df(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var pf=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=nf(t,this.TimeBufferType),this.values=nf(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:nf(e.times,Array),values:nf(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),rf(e.settings)&&(n.settings={inTangents:nf(e.settings.inTangents,Array),outTangents:nf(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new cf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new of(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new lf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case sr:t=this.InterpolantFactoryMethodDiscrete;break;case cr:t=this.InterpolantFactoryMethodLinear;break;case lr:t=this.InterpolantFactoryMethodSmooth;break;case ur:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return B(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sr;case this.InterpolantFactoryMethodLinear:return cr;case this.InterpolantFactoryMethodSmooth:return lr;case this.InterpolantFactoryMethodBezier:return ur}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;rf(this.settings)&&(mf(this.settings.inTangents,e),mf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;rf(this.settings)&&(hf(this.settings.inTangents,e),hf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(V(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(V(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){V(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){V(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){V(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===lr,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,rf(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function mf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function hf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}pf.prototype.ValueTypeName=``,pf.prototype.TimeBufferType=Float32Array,pf.prototype.ValueBufferType=Float32Array,pf.prototype.DefaultInterpolation=cr;var gf=class extends pf{constructor(e,t,n){super(e,t,n)}};gf.prototype.ValueTypeName=`bool`,gf.prototype.ValueBufferType=Array,gf.prototype.DefaultInterpolation=sr,gf.prototype.InterpolantFactoryMethodLinear=void 0,gf.prototype.InterpolantFactoryMethodSmooth=void 0;var _f=class extends pf{constructor(e,t,n,r){super(e,t,n,r)}};_f.prototype.ValueTypeName=`color`;var vf=class extends pf{constructor(e,t,n,r){super(e,t,n,r)}};vf.prototype.ValueTypeName=`number`;var yf=class extends af{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)di.slerpFlat(i,0,a,c-o,a,c,s);return i}},bf=class extends pf{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new yf(this.times,this.values,this.getValueSize(),e)}};bf.prototype.ValueTypeName=`quaternion`,bf.prototype.InterpolantFactoryMethodSmooth=void 0;var xf=class extends pf{constructor(e,t,n){super(e,t,n)}};xf.prototype.ValueTypeName=`string`,xf.prototype.ValueBufferType=Array,xf.prototype.DefaultInterpolation=sr,xf.prototype.InterpolantFactoryMethodLinear=void 0,xf.prototype.InterpolantFactoryMethodSmooth=void 0;var Sf=class extends pf{constructor(e,t,n,r){super(e,t,n,r)}};Sf.prototype.ValueTypeName=`vector`;var Cf=class extends lo{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new U(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},wf=class extends Cf{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(lo.DEFAULT_UP),this.updateMatrix(),this.groundColor=new U(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Tf=new sa,Ef=new H,ep=new H,tp=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ui(512,512),this.mapType=tt,this.map=null,this.mapPass=null,this.matrix=new sa,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new su,this._frameExtents=new ui(1,1),this._viewportCount=1,this._viewports=[new na(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ef.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ef),ep.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ep),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Tf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Tf,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Tf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},np=new H,rp=new di,ip=new H,ap=class extends lo{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new sa,this.projectionMatrix=new sa,this.projectionMatrixInverse=new sa,this.coordinateSystem=xr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(np,rp,ip),ip.x===1&&ip.y===1&&ip.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(np,rp,ip.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(np,rp,ip),ip.x===1&&ip.y===1&&ip.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(np,rp,ip.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},op=new H,sp=new ui,cp=new ui,lp=class extends ap{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ii*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ri*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ii*2*Math.atan(Math.tan(ri*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){op.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(op.x,op.y).multiplyScalar(-e/op.z),op.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(op.x,op.y).multiplyScalar(-e/op.z)}getViewSize(e,t){return this.getViewBounds(e,sp,cp),t.subVectors(cp,sp)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ri*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},up=class extends ap{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},dp=class extends tp{constructor(){super(new up(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fp=class extends Cf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(lo.DEFAULT_UP),this.updateMatrix(),this.target=new lo,this.shadow=new dp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},pp=-90,mp=1,hp=class extends lo{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new lp(pp,mp,e,t);r.layers=this.layers,this.add(r);let i=new lp(pp,mp,e,t);i.layers=this.layers,this.add(i);let a=new lp(pp,mp,e,t);a.layers=this.layers,this.add(a);let o=new lp(pp,mp,e,t);o.layers=this.layers,this.add(o);let s=new lp(pp,mp,e,t);s.layers=this.layers,this.add(s);let c=new lp(pp,mp,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},gp=class extends lp{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},_p=RegExp(`[\\[\\]\\.:\\/]`,`g`),vp=`[^\\[\\]\\.:\\/]`,yp=`((?:WC+[\\/:])*)`.replace(`WC`,vp),bp=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,vp),xp=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,vp),Sp=RegExp(`^`+yp+`([^\\[\\]:\\/]+)?`+bp+xp+`$`),Cp=[`material`,`materials`,`bones`,`map`],wp=[`__proto__`,`constructor`,`prototype`],Tp=class{constructor(e,t,n){let r=n||Ep.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ep=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(_p,``)}static parseTrackName(e){let t=Sp.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Cp.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){B(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(wp.includes(r)||wp.includes(n.objectIndex)||wp.includes(i)||wp.includes(a)){V(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){V(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){V(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){V(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){V(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){V(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){V(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){V(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ep.Composite=Tp,Ep.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ep.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ep.prototype.GetterByBindingType=[Ep.prototype._getValue_direct,Ep.prototype._getValue_array,Ep.prototype._getValue_arrayElement,Ep.prototype._getValue_toArray],Ep.prototype.SetterByBindingTypeAndVersioning=[[Ep.prototype._setValue_direct,Ep.prototype._setValue_direct_setNeedsUpdate,Ep.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ep.prototype._setValue_array,Ep.prototype._setValue_array_setNeedsUpdate,Ep.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ep.prototype._setValue_arrayElement,Ep.prototype._setValue_arrayElement_setNeedsUpdate,Ep.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ep.prototype._setValue_fromArray,Ep.prototype._setValue_fromArray_setNeedsUpdate,Ep.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var em=new sa,tm=class{constructor(e,t,n=0,r=1/0){this.ray=new el(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new va,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):V(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return em.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(em),this}intersectObject(e,t=!0,n=[]){return rm(e,this,n,t),n.sort(nm),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)rm(e[r],this,n,t);return n.sort(nm),n}};function nm(e,t){return e.distance-t.distance}function rm(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)rm(r[e],t,n,!0)}}function im(e,t,n,r){let i=function(e){switch(e){case tt:case nt:return{byteLength:1,components:1};case it:case rt:case ct:return{byteLength:2,components:1};case lt:case ut:return{byteLength:2,components:4};case ot:case at:case st:return{byteLength:4,components:1};case ft:case pt:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case mt:return e*t;case yt:case bt:return e*t/i.components*i.byteLength;case xt:case St:return e*t*2/i.components*i.byteLength;case ht:return e*t*3/i.components*i.byteLength;case gt:case Ct:return e*t*4/i.components*i.byteLength;case wt:case Tt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Et:case en:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case nn:case an:return Math.max(e,16)*Math.max(t,8)/4;case tn:case rn:return Math.max(e,8)*Math.max(t,8)/2;case on:case sn:case ln:case un:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case cn:case dn:case fn:case pn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case mn:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case hn:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case gn:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _n:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case vn:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case yn:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case bn:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case xn:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Sn:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Cn:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case wn:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Tn:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case En:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case er:case tr:case nr:return Math.ceil(e/4)*Math.ceil(t/4)*16;case rr:case ir:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ar:case or:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}}),typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?B(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function am(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function om(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var sm={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},cm=class extends ia{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Cu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new td(5,5,5),i=new wd({name:`CubemapFromEquirect`,uniforms:_d(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new yl(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Te),new hp(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},lm=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new hp(1,10,null),this._boxMesh=new yl(new td(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=pm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function um(e,t,n){return new cm(e,{minFilter:et,generateMipmaps:t,type:ct,colorSpace:gr,depthBuffer:n})}function dm(e,t,n){return new wd({name:e,uniforms:t,vertexShader:sm.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function fm(e){return dm(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function pm(e){return dm(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var mm=256,hm=256,gm=512,_m=class{constructor(e){this._cubeMapGenerator=new lm(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(ci(6/i),16),mm),o=Math.min(2*a,hm),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=um(a,!1,!1),n.texture.minFilter=Te);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=dm(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ci(n),hm),gm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=um(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},W={common:{diffuse:{value:new U(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new mi},alphaMap:{value:null},alphaMapTransform:{value:new mi},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mi}},envmap:{envMap:{value:null},envMapRotation:{value:new mi},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mi}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mi}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mi},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mi},normalScale:{value:new ui(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mi},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mi}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mi}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mi}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new U(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new U(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mi},alphaTest:{value:0},uvTransform:{value:new mi}},sprite:{diffuse:{value:new U(0xffffff)},opacity:{value:1},center:{value:new ui(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mi},alphaMap:{value:null},alphaMapTransform:{value:new mi},alphaTest:{value:0}}},vm={basic:{uniforms:vd([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.fog]),vertexShader:sm.meshbasic_vert,fragmentShader:sm.meshbasic_frag},lambert:{uniforms:vd([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new U(0)},envMapIntensity:{value:1}}]),vertexShader:sm.meshlambert_vert,fragmentShader:sm.meshlambert_frag},phong:{uniforms:vd([W.common,W.specularmap,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.fog,W.lights,{emissive:{value:new U(0)},specular:{value:new U(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:sm.meshphong_vert,fragmentShader:sm.meshphong_frag},standard:{uniforms:vd([W.common,W.envmap,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.roughnessmap,W.metalnessmap,W.fog,W.lights,{emissive:{value:new U(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:sm.meshphysical_vert,fragmentShader:sm.meshphysical_frag},toon:{uniforms:vd([W.common,W.aomap,W.lightmap,W.emissivemap,W.bumpmap,W.normalmap,W.displacementmap,W.gradientmap,W.fog,W.lights,{emissive:{value:new U(0)}}]),vertexShader:sm.meshtoon_vert,fragmentShader:sm.meshtoon_frag},matcap:{uniforms:vd([W.common,W.bumpmap,W.normalmap,W.displacementmap,W.fog,{matcap:{value:null}}]),vertexShader:sm.meshmatcap_vert,fragmentShader:sm.meshmatcap_frag},points:{uniforms:vd([W.points,W.fog]),vertexShader:sm.points_vert,fragmentShader:sm.points_frag},dashed:{uniforms:vd([W.common,W.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:sm.linedashed_vert,fragmentShader:sm.linedashed_frag},depth:{uniforms:vd([W.common,W.displacementmap]),vertexShader:sm.depth_vert,fragmentShader:sm.depth_frag},normal:{uniforms:vd([W.common,W.bumpmap,W.normalmap,W.displacementmap,{opacity:{value:1}}]),vertexShader:sm.meshnormal_vert,fragmentShader:sm.meshnormal_frag},sprite:{uniforms:vd([W.sprite,W.fog]),vertexShader:sm.sprite_vert,fragmentShader:sm.sprite_frag},background:{uniforms:{uvTransform:{value:new mi},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:sm.background_vert,fragmentShader:sm.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mi}},vertexShader:sm.backgroundCube_vert,fragmentShader:sm.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:sm.cube_vert,fragmentShader:sm.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:sm.equirect_vert,fragmentShader:sm.equirect_frag},distance:{uniforms:vd([W.common,W.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:sm.distance_vert,fragmentShader:sm.distance_frag},shadow:{uniforms:vd([W.lights,W.fog,{color:{value:new U(0)},opacity:{value:1}}]),vertexShader:sm.shadow_vert,fragmentShader:sm.shadow_frag}};vm.physical={uniforms:vd([vm.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mi},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mi},clearcoatNormalScale:{value:new ui(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mi},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new mi},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mi},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mi},sheen:{value:0},sheenColor:{value:new U(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mi},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mi},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mi},transmissionSamplerSize:{value:new ui},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mi},attenuationDistance:{value:0},attenuationColor:{value:new U(0)},specularColor:{value:new U(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mi},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mi},anisotropyVector:{value:new ui},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mi}}]),vertexShader:sm.meshphysical_vert,fragmentShader:sm.meshphysical_frag};var ym={r:0,b:0,g:0},bm=new sa,xm=new mi;xm.set(-1,0,0,0,1,0,0,0,1);function Sm(e,t,n,r,i,a){let o=new U(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new _m(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(ym,bd(e)),n.buffers.color.setClear(ym.r,ym.g,ym.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new yl(new td(1,1,1),new wd({name:`BackgroundCubeMaterial`,uniforms:_d(vm.backgroundCube.uniforms),vertexShader:vm.backgroundCube.vertexShader,fragmentShader:vm.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(bm.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(xm),l.material.toneMapped=vi.getTransfer(i.colorSpace)!==vr,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new yl(new hd(2,2),new wd({name:`BackgroundMaterial`,uniforms:_d(vm.background.uniforms),vertexShader:vm.background.vertexShader,fragmentShader:vm.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=vi.getTransfer(i.colorSpace)!==vr,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function Cm(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function wm(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Tm(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(B(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&B(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&B(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function Em(e){let t=this,n=null,r=0,i=!1,a=!1,o=new bc,s=new mi,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var eh=256,th=3,nh=20,rh=256,ih=16,ah=3,oh=new H,sh=new U,ch=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new lm(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=oh}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(sh));let h=new hp(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(eh,ci(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?eh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=um(e,!1,!1),n=Math.log2(e)-th;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=um(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=dm(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rh}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=dm(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ih}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/ih);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ah)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(rh*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=dm(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${nh}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function lh(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new ch(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new ch(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new cm(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function uh(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Er(`WebGLRenderer: `+e+` extension not supported.`),t}}}function dh(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?tc:ec)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function fh(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ph(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:V(`WebGLInfo: Unknown draw mode:`,r)}}}}function mh(e,t,n){let r=new WeakMap,i=new na;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new aa(h,p,m,u);g.type=st,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new ui(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function hh(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var gh={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function _h(e,t,n,r,i,a){let o=new ia(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new gc;u.setAttribute(`position`,new nc([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new nc([0,2,0,0,2,0],2));let d=new Td({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new yl(u,d),p=new up(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new ia(t,n,{type:ct,depthBuffer:!1,stencilBuffer:!1}),c=new ia(t,n,{type:ct,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Tu(t,n),a===!0&&(l.format=vt,l.type=dt)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},vi.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=gh[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var vh=new ta,yh=new Tu(1,1),bh=new Eu(1),xh=new aa,Sh=new e,Ch=new Cu,wh=[],Th=[],Eh=new Float32Array(16),eg=new Float32Array(9),tg=new Float32Array(4);function ng(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=wh[i];if(a===void 0&&(a=new Float32Array(i),wh[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function rg(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ig(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ag(e,t){let n=Th[t];n===void 0&&(n=new Int32Array(t),Th[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function og(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function sg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rg(n,t))return;e.uniform2fv(this.addr,t),ig(n,t)}}function cg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(rg(n,t))return;e.uniform3fv(this.addr,t),ig(n,t)}}function lg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rg(n,t))return;e.uniform4fv(this.addr,t),ig(n,t)}}function ug(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(rg(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ig(n,t)}else{if(rg(n,r))return;tg.set(r),e.uniformMatrix2fv(this.addr,!1,tg),ig(n,r)}}function dg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(rg(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ig(n,t)}else{if(rg(n,r))return;eg.set(r),e.uniformMatrix3fv(this.addr,!1,eg),ig(n,r)}}function fg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(rg(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ig(n,t)}else{if(rg(n,r))return;Eh.set(r),e.uniformMatrix4fv(this.addr,!1,Eh),ig(n,r)}}function pg(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function mg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rg(n,t))return;e.uniform2iv(this.addr,t),ig(n,t)}}function hg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(rg(n,t))return;e.uniform3iv(this.addr,t),ig(n,t)}}function gg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rg(n,t))return;e.uniform4iv(this.addr,t),ig(n,t)}}function _g(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function vg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(rg(n,t))return;e.uniform2uiv(this.addr,t),ig(n,t)}}function yg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(rg(n,t))return;e.uniform3uiv(this.addr,t),ig(n,t)}}function bg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(rg(n,t))return;e.uniform4uiv(this.addr,t),ig(n,t)}}function xg(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Sg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?xg(yh):vh,n.setTexture2D(t||a,i)}function Cg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Sh,i)}function wg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?xg(bh):Ch,n.setTextureCube(t||a,i)}function Tg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||xh,i)}function Eg(e,t){e.uniform1fv(this.addr,t)}function e_(e,t){let n=ng(t,this.size,2);e.uniform2fv(this.addr,n)}function t_(e,t){let n=ng(t,this.size,3);e.uniform3fv(this.addr,n)}function n_(e,t){let n=ng(t,this.size,4);e.uniform4fv(this.addr,n)}function r_(e,t){let n=ng(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function i_(e,t){let n=ng(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function a_(e,t){let n=ng(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function o_(e,t){e.uniform1iv(this.addr,t)}function s_(e,t){e.uniform2iv(this.addr,t)}function c_(e,t){e.uniform3iv(this.addr,t)}function l_(e,t){e.uniform4iv(this.addr,t)}function u_(e,t){e.uniform1uiv(this.addr,t)}function d_(e,t){e.uniform2uiv(this.addr,t)}function f_(e,t){e.uniform3uiv(this.addr,t)}function p_(e,t){e.uniform4uiv(this.addr,t)}function m_(e,t,n){let r=this.cache,i=t.length,a=ag(n,i),o;rg(r,a)||(e.uniform1iv(this.addr,a),ig(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?xg(yh):vh;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function h_(e,t,n){let r=this.cache,i=t.length,a=ag(n,i);rg(r,a)||(e.uniform1iv(this.addr,a),ig(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Sh,a[e])}function g_(e,t,n){let r=this.cache,i=t.length,a=ag(n,i),o;rg(r,a)||(e.uniform1iv(this.addr,a),ig(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?xg(bh):Ch;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function __(e,t,n){let r=this.cache,i=t.length,a=ag(n,i);rg(r,a)||(e.uniform1iv(this.addr,a),ig(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||xh,a[e])}var v_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return og;case 35664:return sg;case 35665:return cg;case 35666:return lg;case 35674:return ug;case 35675:return dg;case 35676:return fg;case 5124:case 35670:return pg;case 35667:case 35671:return mg;case 35668:case 35672:return hg;case 35669:case 35673:return gg;case 5125:return _g;case 36294:return vg;case 36295:return yg;case 36296:return bg;case 35678:case 36198:case 36298:case 36306:case 35682:return Sg;case 35679:case 36299:case 36307:return Cg;case 35680:case 36300:case 36308:case 36293:return wg;case 36289:case 36303:case 36311:case 36292:return Tg}}(t.type)}},y_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return Eg;case 35664:return e_;case 35665:return t_;case 35666:return n_;case 35674:return r_;case 35675:return i_;case 35676:return a_;case 5124:case 35670:return o_;case 35667:case 35671:return s_;case 35668:case 35672:return c_;case 35669:case 35673:return l_;case 5125:return u_;case 36294:return d_;case 36295:return f_;case 36296:return p_;case 35678:case 36198:case 36298:case 36306:case 35682:return m_;case 35679:case 36299:case 36307:return h_;case 35680:case 36300:case 36308:case 36293:return g_;case 36289:case 36303:case 36311:case 36292:return __}}(t.type)}},b_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},x_=/(\w+)(\])?(\[|\.)?/g;function S_(e,t){e.seq.push(t),e.map[t.id]=t}function C_(e,t,n){let r=e.name,i=r.length;for(x_.lastIndex=0;;){let a=x_.exec(r),o=x_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){S_(n,l===void 0?new v_(s,e,t):new y_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new b_(s),S_(n,e)),n=e}}}var w_=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);C_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function T_(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var E_=37297,e1=0,t1=new mi;function n1(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var r1={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},i1=new H;function a1(e){return e!==``}function o1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function s1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var c1=/^[ \t]*#include +<([\w\d./]+)>/gm;function l1(e){return e.replace(c1,u1)}function u1(e,t){let n=sm[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return l1(n)}var d1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function f1(e){return e.replace(d1,p1)}function p1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function m1(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var h1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},g1={302:`ENVMAP_MODE_REFRACTION`},_1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function v1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return h1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:g1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:_1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(a1).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(a1).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(a1).join(`
`)).length>0&&(g+=`
`)):(h=[m1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(a1).join(`
`),g=[m1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:sm.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=r1[t];return n===void 0?(B(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,sm.colorspace_pars_fragment,function(e,t){let n=function(e){vi._getMatrix(t1,vi.workingColorSpace,e);let t=`mat3( ${t1.elements.map(e=>e.toFixed(4))} )`;switch(vi.getTransfer(e)){case _r:return[t,`LinearTransferOETF`];case vr:return[t,`sRGBTransferOETF`];default:return B(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(vi.getLuminanceCoefficients(i1),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${i1.x.toFixed(4)}, ${i1.y.toFixed(4)}, ${i1.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(a1).join(`
`)),o=l1(o),o=o1(o,n),o=s1(o,n),s=l1(s),s=o1(s,n),s=s1(s,n),o=f1(o),s=f1(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=T_(i,i.VERTEX_SHADER,v),x=T_(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=n1(i,b,`vertex`),n=n1(i,x,`fragment`);V(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):B(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new w_(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,E_)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=e1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var y1=0,b1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new x1(e),t.set(e,n)),n}},x1=class{constructor(e){this.id=y1++,this.code=e,this.usedTimes=0}};function S1(e,t,n,r,i,a){let o=new va,s=new b1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&B(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=vm[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,ee=!!i.map,F=!!i.matcap,te=!!x,ne=te&&x.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,I=!!i.normalMap,oe=!!i.displacementMap,se=!!i.emissiveMap,L=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=le&&!!i.anisotropyMap,ve=ue&&!!i.clearcoatMap,ye=ue&&!!i.clearcoatNormalMap,be=ue&&!!i.clearcoatRoughnessMap,R=de&&!!i.diffuseRoughnessMap,xe=me&&!!i.iridescenceMap,Se=me&&!!i.iridescenceThicknessMap,Ce=he&&!!i.sheenColorMap,we=he&&!!i.sheenRoughnessMap,z=!!i.specularMap,Te=!!i.specularColorMap,Ee=!!i.specularIntensityMap,et=ge&&!!i.transmissionMap,tt=ge&&!!i.thicknessMap,nt=!!i.gradientMap,rt=!!i.alphaMap,it=i.alphaTest>0,at=!!i.alphaHash,ot=!!i.extensions,st=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(st=e.toneMapping);let ct=ne?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,lt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:vi.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ee,matcap:F,envMap:te,envMapMode:te&&x.mapping,envMapPMREM:ne,envMapMaxLod:ne?ct.length-1:null,envMapSize:ne?ct[0].width:null,aoMap:re,lightMap:ie,bumpMap:ae,normalMap:I,displacementMap:oe,emissiveMap:se,normalMapObjectSpace:I&&i.normalMapType===1,normalMapTangentSpace:I&&i.normalMapType===0,packedNormalMap:I&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:L,roughnessMap:ce,anisotropy:le,anisotropyMap:_e,clearcoat:ue,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,diffuseRoughness:de,diffuseRoughnessMap:R,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:xe,iridescenceThicknessMap:Se,sheen:he,sheenColorMap:Ce,sheenRoughnessMap:we,specularMap:z,specularColorMap:Te,specularIntensityMap:Ee,transmission:ge,transmissionMap:et,thicknessMap:tt,gradientMap:nt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:rt,alphaTest:it,alphaHash:at,combine:i.combine,mapUv:ee&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:I&&p(i.normalMap.channel),displacementMapUv:oe&&p(i.displacementMap.channel),emissiveMapUv:se&&p(i.emissiveMap.channel),metalnessMapUv:L&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:ve&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ye&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:R&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:xe&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:we&&p(i.sheenRoughnessMap.channel),specularMapUv:z&&p(i.specularMap.channel),specularColorMapUv:Te&&p(i.specularColorMap.channel),specularIntensityMapUv:Ee&&p(i.specularIntensityMap.channel),transmissionMapUv:et&&p(i.transmissionMap.channel),thicknessMapUv:tt&&p(i.thicknessMap.channel),alphaMapUv:rt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(I||le),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ee||rt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&I===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:st,decodeVideoTexture:ee&&i.map.isVideoTexture===!0&&vi.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&vi.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ot&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ot&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return lt.vertexUv1s=c.has(1),lt.vertexUv2s=c.has(2),lt.vertexUv3s=c.has(3),c.clear(),lt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=vm[t];n=xd.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new v1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function C1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function w1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function T1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function E1(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||w1),r.length>1&&r.sort(t||T1),i.length>1&&i.sort(t||T1)}}}function e0(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new E1,e.set(t,[i])):n>=r.length?(i=new E1,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function t0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new U};break;case`SpotLight`:n={position:new H,direction:new H,color:new U,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new U,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new U,groundColor:new U};break;case`RectAreaLight`:n={color:new U,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}var n0=0;function r0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function i0(e){let t=new t0,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ui};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ui,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new H,a=new sa,o=new sa;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(r0);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=W.LTC_FLOAT_1,r.rectAreaLTC2=W.LTC_FLOAT_2):(r.rectAreaLTC1=W.LTC_HALF_1,r.rectAreaLTC2=W.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=n0++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function a0(e){let t=new i0(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function o0(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new a0(e),t.set(n,[a])):r>=i.length?(a=new a0(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var s0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,l0=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],u0=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],d0=new sa,f0=new H,p0=new H;function m0(e,t,n){let r=new su,i=new ui,a=new ui,o=new na,s=new ef,c=new tf,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new wd({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ui},radius:{value:4}},vertexShader:s0,fragmentShader:c0}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new gc;m.setAttribute(`position`,new Es(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new yl(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(B(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){B(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){B(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ia(i.x,i.y,{format:xt,type:ct,minFilter:Te,magFilter:Te,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Tu(i.x,i.y,st),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=_t,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Ce,d.map.depthTexture.magFilter=Ce}else l.isPointLight?(d.map=new cm(i.x),d.map.depthTexture=new Eu(i.x,ot)):(d.map=new ia(i.x,i.y),d.map.depthTexture=new Tu(i.x,i.y,ot)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=_t,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=Te,d.map.depthTexture.magFilter=Te):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Ce,d.map.depthTexture.magFilter=Ce);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),f0.setFromMatrixPosition(l.matrixWorld),e.position.copy(f0),p0.copy(e.position),p0.add(l0[t]),e.up.copy(u0[t]),e.lookAt(p0),e.updateMatrixWorld(),n.makeTranslation(-f0.x,-f0.y,-f0.z),d0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(d0,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new ia(i.x,i.y,{format:xt,type:ct}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function h0(e,t){let n=new function(){let t=!1,n=new na,r=null,i=new na(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ae(e.DEPTH_TEST):I(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ei[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ae(e.STENCIL_TEST):I(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},ee=e.getParameter(e.SCISSOR_BOX),F=e.getParameter(e.VIEWPORT),te=new na().fromArray(ee),ne=new na().fromArray(F);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ie={};ie[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ae(e.DEPTH_TEST),r.setFunc(3),ce(!1),le(1),ae(e.CULL_FACE),L(0);function ae(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function I(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let oe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};oe[103]=e.MIN,oe[104]=e.MAX;let se={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function L(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(I(e.BLEND),p=!1);else if(p===!1&&(ae(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:V(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:V(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:V(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:V(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(oe[n],oe[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(se[r],se[i],se[o],se[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ce(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function le(t){t===0?I(e.CULL_FACE):(ae(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ue(t,n,i){t?(ae(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):I(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ae,disable:I,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:L,setMaterial:function(t,a){t.side===2?I(e.CULL_FACE):ae(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ce(o),t.blending===1&&t.transparent===!1?L(0):L(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ue(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ae(e.SAMPLE_ALPHA_TO_COVERAGE):I(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ce,setCullFace:le,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ue,setScissorTest:function(t){t?ae(e.SCISSOR_TEST):I(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ie[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}},scissor:function(t){te.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),te.copy(t))},viewport:function(t){ne.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ne.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new U(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,te.set(0,0,e.canvas.width,e.canvas.height),ne.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function g0(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ui,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):Sr(`canvas`)}function v(e,t,n){let r=1,i=fe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),B(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&B(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];B(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||B(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?_r:vi.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,B(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let M=0;function N(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)B(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)B(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ae(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function P(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=re(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=vi.getPrimaries(vi.workingColorSpace),r=o.colorSpace===``?null:vi.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=de(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ne(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===vt,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=fe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let ee={[R]:e.REPEAT,[xe]:e.CLAMP_TO_EDGE,[Se]:e.MIRRORED_REPEAT},F={[Ce]:e.NEAREST,[we]:e.NEAREST_MIPMAP_NEAREST,[z]:e.NEAREST_MIPMAP_LINEAR,[Te]:e.LINEAR,[Ee]:e.LINEAR_MIPMAP_NEAREST,[et]:e.LINEAR_MIPMAP_LINEAR},te={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ne(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&Er(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=Ce,s=s!==1003&&s!==1006&&a.mipmaps.length>0?we:Ce),e.texParameteri(n,e.TEXTURE_WRAP_S,ee[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ee[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ee[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,F[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,F[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,te[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function re(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ie(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ae(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=re(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=vi.getPrimaries(vi.workingColorSpace),r=o.colorSpace===``?null:vi.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=de(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ne(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===vt,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ie(n.start,r.width,4),c=ie(t.start,r.width,4);n.start<=i+1&&a===c&&ie(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=im(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=im(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=fe(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=fe(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function I(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ue(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,le(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function oe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ue(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,le(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,le(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);ue(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,le(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,le(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function se(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?P(i.depthTexture,0):N(i.depthTexture,0);let u=c.__webglTexture,d=le(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ue(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ue(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function L(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)se(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?se(i.__webglFramebuffer[0],t,0):se(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),oe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),oe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ce=[];function le(e){return Math.min(i.maxSamples,e.samples)}function ue(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function de(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(vi.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&B(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):V(`WebGLTextures: Unsupported texture color space:`,n)),t}function fe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=M;return e>=i.maxTextures&&B(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=N,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ae(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ae(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=P,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&I(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&L(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ue(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=le(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),oe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ne(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)I(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else I(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ne(c,a),I(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ne(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)I(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else I(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&L(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ue(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ce.length=0,ce.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ce.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ce))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=L,this.setupFrameBufferTexture=I,this.useMultisampledRTT=ue,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function _0(e,t){return{convert:function(n,r=``){let i,a=vi.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var v0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,b0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ed(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new wd({vertexShader:v0,fragmentShader:y0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yl(new hd(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},x0=class extends ti{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new b0,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new ui,C=null,w=null,T=new lp;T.viewport=new na;let E=new lp;E.viewport=new na;let D=[T,E],O=new gp,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,F.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new po,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new po,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new po,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?vt:_t,a=_.stencil?dt:ot);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ia(d.textureWidth,d.textureHeight,{format:gt,type:tt,depthTexture:new Tu(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ia(f.framebufferWidth,f.framebufferHeight,{format:gt,type:tt,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),F.setContext(r),F.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ii*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ee=null,F=new am;F.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new lp,o.layers.enable(n),o.viewport=new na,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new ed,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ee&&ee(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ee=e},this.dispose=function(){}}},S0=new sa,C0=new mi;C0.set(-1,0,0,0,1,0,0,0,1);function w0(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(S0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(C0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,bd(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function T0(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?B(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):B(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var E0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ev=null,tv=class{constructor(e={}){let{canvas:t=function(){let e=Sr(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=tt}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([Ct,St,bt]),g=new Set([tt,ot,it,dt,lt,ut]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=hr;let j=0,M=0,N=null,P=-1,ee=null,F=new na,te=new na,ne=null,re=new U(0),ie=0,ae=t.width,I=t.height,oe=1,se=null,L=null,ce=new na(0,0,ae,I),le=new na(0,0,ae,I),ue=!1,de=new su,fe=new lu,pe=!1,me=!1,he=new sa,ge=new H,_e=new na,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function be(){return N===null?oe:1}let R=n;function Se(e,n){return t.getContext(e,n)}let Ce,we,z,Ee,nt,rt,at,st,ft,pt,mt,ht,gt,_t,vt,yt,wt,Tt,Et,en,tn,nn,rn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,sn,!1),t.addEventListener(`webglcontextrestored`,cn,!1),t.addEventListener(`webglcontextcreationerror`,ln,!1),R===null){let t=`webgl2`;if((R=Se(t,e))===null)throw Se(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}an()}catch(e){throw t.removeEventListener(`webglcontextlost`,sn,!1),t.removeEventListener(`webglcontextrestored`,cn,!1),t.removeEventListener(`webglcontextcreationerror`,ln,!1),V(`WebGLRenderer: `+e.message),e}function an(){Ce=new uh(R),Ce.init(),tn=new _0(R,Ce),we=new Tm(R,Ce,e,tn),z=new h0(R,Ce),we.reversedDepthBuffer&&d&&z.buffers.depth.setReversed(!0),O=R.createFramebuffer(),k=R.createFramebuffer(),A=R.createFramebuffer(),Ee=new ph(R),nt=new C1,rt=new g0(R,Ce,z,nt,we,tn,Ee),at=new lh(T),st=new om(R),nn=new Cm(R,st),ft=new dh(R,st,Ee,nn),pt=new hh(R,ft,st,nn,Ee),Tt=new mh(R,we,rt),vt=new Em(nt),mt=new S1(T,at,Ce,we,nn,vt),ht=new w0(T,nt),gt=new e0,_t=new o0(Ce),wt=new Sm(T,at,z,pt,p,s),yt=new m0(T,pt,we),rn=new T0(R,Ee,we,z),Et=new wm(R,Ce,Ee),en=new fh(R,Ce,Ee),Ee.programs=mt.programs,T.capabilities=we,T.extensions=Ce,T.properties=nt,T.renderLists=gt,T.shadowMap=yt,T.state=z,T.info=Ee}m!==1009&&(w=new _h(m,t.width,t.height,o,r,i));let on=new x0(T,R);function sn(e){e.preventDefault(),wr(`WebGLRenderer: Context Lost.`),E=!0}function cn(){wr(`WebGLRenderer: Context Restored.`),E=!1;let e=Ee.autoReset,t=yt.enabled,n=yt.autoUpdate,r=yt.needsUpdate,i=yt.type;an(),Ee.autoReset=e,yt.enabled=t,yt.autoUpdate=n,yt.needsUpdate=r,yt.type=i}function ln(e){V(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function un(e){let t=e.target;t.removeEventListener(`dispose`,un),function(e){(function(e){let t=nt.get(e).programs;t!==void 0&&(t.forEach(function(e){mt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&mt.releaseShaderCache(e)})(e),nt.remove(e)}(t)}function dn(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),pe===!0&&vt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Sn(e,t,r),e.side=0,e.needsUpdate=!0,Sn(e,t,r),e.side=2):Sn(e,t,r)}this.xr=on,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=Ce.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ce.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(e){e!==void 0&&e!==oe&&(oe=e,this.setSize(ae,I,!1))},this.getSize=function(e){return e.set(ae,I)},this.setSize=function(e,n,r=!0){on.isPresenting?B(`WebGLRenderer: Can't change size while VR device is presenting.`):(ae=e,I=n,t.width=Math.floor(e*oe),t.height=Math.floor(n*oe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ae*oe,I*oe).floor()},this.setDrawingBufferSize=function(e,n,r){ae=e,I=n,oe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)V(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){B(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(F)},this.getViewport=function(e){return e.copy(ce)},this.setViewport=function(e,t,n,r){e.isVector4?ce.set(e.x,e.y,e.z,e.w):ce.set(e,t,n,r),z.viewport(F.copy(ce).multiplyScalar(be()).round())},this.getScissor=function(e){return e.copy(le)},this.setScissor=function(e,t,n,r){e.isVector4?le.set(e.x,e.y,e.z,e.w):le.set(e,t,n,r),z.scissor(te.copy(le).multiplyScalar(be()).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(e){z.setScissorTest(ue=e)},this.setOpaqueSort=function(e){se=e},this.setTransparentSort=function(e){L=e},this.getClearColor=function(e){return e.copy(wt.getClearColor())},this.setClearColor=function(){wt.setClearColor(...arguments)},this.getClearAlpha=function(){return wt.getClearAlpha()},this.setClearAlpha=function(){wt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=wt.getClearColor(),r=wt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,R.clearBufferuiv(R.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,R.clearBufferiv(R.COLOR,0,v))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,sn,!1),t.removeEventListener(`webglcontextrestored`,cn,!1),t.removeEventListener(`webglcontextcreationerror`,ln,!1),w!==null&&w.dispose(),wt.dispose(),gt.dispose(),_t.dispose(),rt.dispose(),nt.dispose(),at.dispose(),pt.dispose(),ft.dispose(),nn.dispose(),rn.dispose(),mt.dispose(),on.dispose(),on.removeEventListener(`sessionstart`,pn),on.removeEventListener(`sessionend`,mn),hn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ve);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=ve),rt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:vi.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=at.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=nt.get(r),b=x.state.lights;if(pe===!0&&(me===!0||e!==ee)){let t=e===ee&&r.id===P;vt.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==vt.numPlanes||v.numIntersection!==vt.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===xn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=nt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Sn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):Sn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(z.useProgram(w.program)&&(k=O=E=!0),r.id!==P&&(P=r.id,O=!0),E||ee!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(R,`projectionMatrix`,e.projectionMatrix),A.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(R,ge.setFromMatrixPosition(e.matrixWorld)),we.logarithmicDepthBuffer&&A.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),ee!==e&&(ee=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(R,`sunShadowMap`,b.state.sunShadowMap,rt),b.state.directionalShadowMap.length>0&&A.setValue(R,`directionalShadowMap`,b.state.directionalShadowMap,rt),b.state.spotShadowMap.length>0&&A.setValue(R,`spotShadowMap`,b.state.spotShadowMap,rt),b.state.pointShadowMap.length>0&&A.setValue(R,`pointShadowMap`,b.state.pointShadowMap,rt)),i.isSkinnedMesh){A.setOptional(R,i,`bindMatrix`),A.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(R,`boneTexture`,e.boneTexture,rt))}i.isBatchedMesh&&(A.setOptional(R,i,`batchingTexture`),A.setValue(R,`batchingTexture`,i._matricesTexture,rt),A.setOptional(R,i,`batchingIdTexture`),A.setValue(R,`batchingIdTexture`,i._indirectTexture,rt),A.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(R,`batchingColorTexture`,i._colorsTexture,rt));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&Tt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(ev===null&&(ev=new xl(E0,16,16,xt,ct),ev.name=`DFG_LUT`,ev.minFilter=Te,ev.magFilter=Te,ev.wrapS=xe,ev.wrapT=xe,ev.generateMipmaps=!1,ev.needsUpdate=!0),ev)),O){if(A.setValue(R,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&ht.refreshFogUniforms(j,a),ht.refreshMaterialUniforms(j,r,oe,I,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}w_.upload(R,Cn(v),j,rt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(w_.upload(R,Cn(v),j,rt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(R,`center`,i.center),A.setValue(R,`modelViewMatrix`,i.modelViewMatrix),A.setValue(R,`normalMatrix`,i.normalMatrix),A.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];rn.update(n,w),rn.bind(n,w)}}return w}(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=ft.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;nn.setup(i,r,s,n,c);let h,g=Et;if(c!==null&&(h=st.get(c),(g=en).setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*be()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*be()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(Ce.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?st.get(c).bytesPerElement:1,o=nt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=_t.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),me=this.localClippingEnabled,(pe=vt.init(this.clippingPlanes,me))===!0&&vt.setGlobalState(this.clippingPlanes,t),D!==null&&yt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];dn(o,n,t,e),r.add(o)}else dn(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=nt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ce.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let fn=null;function pn(){hn.stop()}function mn(){hn.start()}let hn=new am;function gn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?fe:de;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&_e.setFromMatrixPosition(e.matrixWorld).applyMatrix4(he);let i=pt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,_e.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?fe:de;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=pt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),_e.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),_e.copy(e.boundingSphere.center)),_e.applyMatrix4(e.matrixWorld).applyMatrix4(he)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,_e.z,s,t)}}else a.visible&&b.push(e,i,a,n,_e.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)gn(i[e],t,n,r)}function _n(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),pe===!0&&vt.setGlobalState(T.clippingPlanes,n),r&&z.viewport(F.copy(r)),i.length>0&&yn(i,t,n),a.length>0&&yn(a,t,n),o.length>0&&yn(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function vn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Ce.has(`EXT_color_buffer_half_float`)||Ce.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new ia(1,1,{generateMipmaps:!0,type:e?ct:tt,minFilter:et,samples:Math.max(4,we.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vi.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||F;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(re),(ie=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),ye&&wt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),pe===!0&&vt.setGlobalState(T.clippingPlanes,r),yn(e,n,r),rt.updateMultisampleRenderTarget(a),rt.updateRenderTargetMipmap(a),Ce.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,bn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(rt.updateMultisampleRenderTarget(a),rt.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(re,ie),d!==void 0&&(r.viewport=d),T.toneMapping=u}function yn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&bn(o,t,n,s,l,c)}}function bn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function xn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Sn(e,t,n){t.isScene!==!0&&(t=ve);let r=nt.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=mt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=mt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=at.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,un),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return wn(e,s),d}else s.uniforms=mt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=mt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=vt.uniform),wn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=xn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Cn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=w_.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function wn(e,t){let n=nt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Tn(e){let t=nt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=we.textureFormatReadable(e.format),t.__typeReadable=we.textureTypeReadable(e.type)),t}hn.setAnimationLoop(function(e){fn&&fn(e)}),typeof self<`u`&&hn.setContext(self),this.setAnimationLoop=function(e){fn=e,on.setAnimationLoop(e),e===null?hn.stop():hn.start()},on.addEventListener(`sessionstart`,pn),on.addEventListener(`sessionend`,mn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){V(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=on.enabled===!0&&on.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),on.enabled===!0&&on.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(on.cameraAutoUpdate===!0&&on.updateCamera(t),t=on.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=_t.get(e,C.length),x.init(t),x.state.textureUnits=rt.getTextureUnits(),C.push(x),he.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?fe.setFromArrayCamera(t):de.setFromProjectionMatrix(he,xr,t.reversedDepth),me=this.localClippingEnabled,pe=vt.init(this.clippingPlanes,me),b=gt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,on.enabled===!0&&on.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&gn(e,t,-1/0,T.sortObjects)}gn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(se,L),(ye=on.enabled===!1||on.isPresenting===!1||on.hasDepthSensing()===!1)&&wt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),pe===!0&&vt.beginShadows();let i=x.state.shadowsArray;if(yt.render(i,e,t),pe===!0&&vt.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)vn(n,r,e,i[t]);ye&&wt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];_n(b,e,n,n.viewport)}}else r.length>0&&vn(n,r,e,t),ye&&wt.render(e),_n(b,e,t)}N!==null&&M===0&&(rt.updateMultisampleRenderTarget(N),rt.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),nn.resetDefaultState(),P=-1,ee=null,C.pop(),C.length>0?(x=C[C.length-1],rt.setTextureUnits(x.state.textureUnits),pe===!0&&vt.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=nt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),nt.get(e.texture).__webglTexture=t,nt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=nt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=nt.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),F.copy(e.viewport),te.copy(e.scissor),ne=e.scissorTest,z.viewport(F),z.scissor(te),z.setScissorTest(ne),P=-1;return}if(o.__webglFramebuffer===void 0)rt.setupRenderTarget(e);else if(o.__hasExternalTextures)rt.rebindTextures(e,nt.get(e.texture).__webglTexture,nt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&nt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);rt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=nt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&rt.useMultisampledRTT(e)===!1?nt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,F.copy(e.viewport),te.copy(e.scissor),ne=e.scissorTest}else F.copy(ce).multiplyScalar(oe).round(),te.copy(le).multiplyScalar(oe).round(),ne=ue;if(n!==0&&(r=O),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(F),z.scissor(te),z.setScissorTest(ne),i){let r=nt.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=nt.get(e.textures[r]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=nt.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}P=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=nt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=Tn(o);if(u.__formatReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,tn.convert(c),tn.convert(l),a)}finally{z.bindFramebuffer(R.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=nt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let f=Tn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,tn.convert(u),tn.convert(d),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),z.bindFramebuffer(R.READ_FRAMEBUFFER,o);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(p),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;rt.setTexture2D(e,0),z.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=tn.convert(t.format),_=tn.convert(t.type),v;t.isData3DTexture?(rt.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(rt.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(rt.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=nt.get(e),r=nt.get(t),h=nt.get(n.__renderTarget),g=nt.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,nt.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,nt.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||nt.has(e)){let n=nt.get(e),r=nt.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,k),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){nt.get(e).__webglFramebuffer===void 0&&rt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?rt.setTextureCube(e,0):e.isData3DTexture?rt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?rt.setTexture2DArray(e,0):rt.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,z.reset(),nn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return xr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=vi._getDrawingBufferColorSpace(e),t.unpackColorSpace=vi._getUnpackColorSpace()}};function nv(e,t,n){function r(r,i,a,o,s,c,l){t?e(a,i,r*n,c,s,o,l):e(r*n,i,a,o,s,c,l)}let i=`#c6b797`,a=`#495e62`;r(.135,.235,0,.68,.47,.91,a),r(-.226,.225,0,.05,.42,.735,`#192934`),r(.06,.51,0,.86,.105,.99,i),r(.06,.58,0,.89,.05,1.02,a),r(.06,.625,0,.76,.055,.92,`#9aa59c`),r(.12,.663,0,.32,.038,.56,a);for(let e=-2;e<=2;e++)r(.12,.69,e*.1,.29,.02,.04,`#899b99`);for(let e=-3;e<=3;e++)r(-.352,.616,e*.115,.07,.025,.113,e%2?`#ffbc49`:`#324149`);for(let e of[-1,1])r(-.32,.673,e*.405,.095,.12,.09,a),r(-.32,.754,e*.405,.079,.063,.079,`#ffda75`);for(let e of[-1,1]){r(-.21,.23,e*.406,.37,.46,.123,i),r(-.312,.048,e*.41,.23,.096,.185,a),r(-.365,.377,e*.306,.065,.098,.095,i),r(-.395,.317,e*.271,.04,.052,.046,`#ffcb63`);for(let t=0;t<3;t++)r(-.404,.125+t*.069,e*.404,.024,.04,.084,t%2?`#374947`:`#ffbd50`);r(-.38,.481,e*.162,.023,.045,.092,`#fff1ba`)}r(-.373,.522,0,.03,.08,.135,`#efe4c8`)}function rv(e,t){let n=Math.abs(e.x-t.x)+Math.abs(e.z-t.z);return!Number.isSafeInteger(n)||n<6||n>31||e.x!==t.x&&e.z!==t.z?[]:Array.from({length:n+1},(n,r)=>({x:e.x+r*Math.sign(t.x-e.x),z:e.z+r*Math.sign(t.z-e.z)}))}function iv(e,t,n){let r=e.start.x===e.end.x?`z`:`x`,i=r===`x`?t:n;return .86*Math.max(0,Math.min(1,(Math.min(Math.abs(i-e.start[r]),Math.abs(i-e.end[r]))-.5)/2))}function av(e,t,n,r){let i=Math.max(0,g(t,n,r));if(!e)return i;if(!e.tunnel)return i+iv(e,t,n);let a=e.start.x===e.end.x?`z`:`x`,o=a===`x`?t:n,s=o-e.start[a]<e.end[a]-o,c=s?e.start:e.end,l=Math.max(0,Math.min(1,(Math.abs(o-c[a])-.85)/1.65));if(!l)return i;if(l===1)return-.8;let u=c[a]+(s?.85:-.85);return Math.max(0,g(a===`x`?u:t,a===`z`?u:n,r))*(1-l)-.8*l}function ov(e){let t=e.deck;return!!t?.tunnel&&Math.min(Math.abs(t.start.x-e.x)+Math.abs(t.start.z-e.z),Math.abs(t.end.x-e.x)+Math.abs(t.end.z-e.z))===1}function sv(e){let t=[];for(let[n,r]of lv(e))if(!r.deck?.tunnel)t.push(n);else if(ov(r))for(let e=-1;e<=1;e++)for(let n=-1;n<=1;n++)t.push(L({x:r.x+e,z:r.z+n}));return t}var cv=new WeakMap;function lv(e){let t=cv.get(e);if(t)return t;t=new Map;for(let n of Object.values(e)){if(!n.span||n.x>n.span.x||n.z>n.span.z)continue;let e={tunnel:n.tunnel,start:{x:n.x,z:n.z},end:n.span};for(let r of rv(n,n.span).slice(1,-1))t.set(L(r),{...r,kind:`road`,level:1,progress:0,turn:0,road:`street`,dir:+(n.x===n.span.x),deck:e})}return cv.set(e,t),t}function uv(e,t){let n=t.deck;if(n){let r=n.start.x===n.end.x?`z`:`x`;return[-1,1].map(n=>{let i=L({...t,[r]:t[r]+n});return lv(e).get(i)??e[i]}).filter(Boolean)}if(!t.span)return[];let r=rv(t,t.span)[1],i=r&&lv(e).get(L(r));return i?[i]:[]}function dv(e){let t=s(e),n=new Set;for(let r of Object.values(e)){if(r.deck||r.tunnel!==void 0&&(r.tunnel!==!0||!r.span))return!1;if(!r.span)continue;let i=e[L(r.span)],a=rv(r,r.span);if(!a.length||r.kind!==`road`||r.road!==`street`||!i?.span||L(i.span)!==L(r)||i.tunnel!==r.tunnel||se(r))return!1;if(!(r.x>i.x||r.z>i.z))for(let[e,i]of a.entries()){let o=L(i);if(n.has(o))return!1;if(n.add(o),!e||e===a.length-1||r.tunnel&&e>=3&&e<a.length-3)continue;let s=t[o];if(s&&(s.kind!==`road`||e<3||e>=a.length-3||s.span))return!1}}return!0}function fv(e,t=0){return e.family??(Math.imul(e.x,73856093)^Math.imul(e.z,19349663)^t)>>>0}var pv=e=>E(e.kind)?Math.round(x.homes[e.kind].people*x.levels[e.level-1]):0,mv=e=>S(e.kind)?4:(D(e.kind)||T(e.kind))&&e.kind!==`fund`?md(e).length*F.jobsPerTile:0,hv=e=>2*Math.floor(e/4)+Math.min(e%4,2),gv=new WeakMap,_v=new WeakMap;function vv(e,t,n=!1){let r=n?gv:_v,i=r.get(e);return i||(i=function(e,t){let n=new Map,r=new Map,i=0,a=0,o=0,s=[],c=[];for(let t of e)E(t.kind)&&s.push(t),mv(t)&&(c.push(t),i+=mv(t),n.set(t,0));let l=(e,t)=>e.x-t.x||e.z-t.z;s.sort(l),c.sort(l);let u=0,d=0;for(let e of s){let t=hv(pv(e));a+=t,u=Math.max(u,t),r.set(e,[])}for(let e=0;e<u&&o<i;e++)for(let i of s){let a=c[d];if(!a)break;if(e>=hv(pv(i)))continue;r.get(i).push(a);let s=n.get(a)+1;n.set(a,s),o++,t?(s===mv(a)?c.splice(d,1):d++,d>=c.length&&(d=0)):s===mv(a)&&d++}return{slots:i,workers:a,employed:o,jobs:r,employers:n}}(t,n),r.set(e,i)),i}function yv(e,t,n,r){let i=fv(e,t),a=0;return Array.from({length:pv(e)},(e,t)=>{let o=t%4>=2,s=[`school`,`middle`,`high`,`university`][(i+t)%4],c=o?void 0:n[a++],l=c&&[`school`,`middle`,`high`,`university`,`hospital`,`clinic`,`dental`,`vet`,`pharmacy`].includes(c.kind)?`university`:s;return{family:Math.floor(t/4),surname:(i+Math.floor(t/4)*7)%16,name:(Math.floor(i/17)+t*5)%24,child:o,school:l,attends:o&&r.has(s),job:c,workplace:c&&L(c)}})}function bv(e){if(typeof e!=`string`||/[\p{Cc}\p{Cf}<>]/u.test(e))return null;let t=e.normalize(`NFC`).trim().replace(/\s+/g,` `);return t.length<=40?t:null}function xv(e,t,n,r){let i=e[L({...t,[n]:t[n]+r})],a=e[L(t)];return i&&a&&!ue(a,i)?void 0:i}function Sv(e,t){if(t.kind!==`road`)return[`place`];let n=[`x`,`z`].filter(n=>t.names?.[n]||[-1,1].some(r=>xv(e,t,n,r)?.kind===`road`));return n.length?n:[`x`,`z`]}function Cv(e,t,n){let r=[t];if(n===`place`&&t.kind!==`bridge`)return r;let i=n===`place`?t.axis??`x`:n;for(let a of[-1,1]){let o=xv(e,t,i,a);for(;o?.kind===t.kind&&o.owner===t.owner&&o.axis===t.axis&&o.names?.[n]===t.names?.[n];)a<0?r.unshift(o):r.push(o),o=xv(e,o,i,a)}return r}var wv=[[1,0],[0,1],[-1,0],[0,-1]],Tv=`#535a60`,Ev=(e,t,n)=>Math.max(0,g(e,t,n))+.057;function ey(e,t){return t.deck?uv(e,t):de(e,t).map(t=>e[L(t)]).filter(e=>e&&(e.kind===`bridge`||e.kind===`road`)&&!(!t.ports&&!e.ports&&O[t.road??`street`].one&&O[e.road??`street`].one&&(t.dir??0)%2==(e.dir??0)%2&&((t.dir??0)%2==0?t.x===e.x:t.z===e.z))&&ue(t,e)&&(t.z===e.z||!(se(t)&&se(e)))).concat(uv(e,t))}function ty(e,t,n){let r=ey(e,t);return t.road===`cycle`?r.filter(n=>n.road===`cycle`||!n.circle&&!n.span&&!n.trace&&n.kind===`road`&&ey(e,n).some(e=>e.road===`cycle`&&e.x===2*n.x-t.x&&e.z===2*n.z-t.z)):n?r.filter(e=>e.road===`cycle`&&e.x===2*t.x-n.x&&e.z===2*t.z-n.z):[]}function ny(e,t){return k(t.road)?[]:ey(e,t).filter(e=>{if(k(e.road))return!1;if(t.circle&&e.circle)return(t.x-t.circle.x)*(e.z-t.circle.z)-(t.z-t.circle.z)*(e.x-t.circle.x)<0;let n=wv.findIndex(([n,r])=>e.x===n+t.x&&e.z===r+t.z);return(!O[t.road??`street`].one||t.dir===n)&&(!O[e.road??`street`].one||(n+2)%4!==e.dir)})}function ry(e,t,n,r){let i=r<.5,a=i?t:n;if(A.some(e=>e===a.road)&&a.round!==!1&&!a.trace&&!a.deck&&!a.circle){let o=ey(e,a);if(o.length===2&&o.every(e=>!e.trace)&&o[0].x!==o[1].x&&o[0].z!==o[1].z){let e=i?o.find(e=>e!==n):t,s=i?n:o.find(e=>e!==t),c=(i?r+.5:r-.5)*Math.PI/2,l=e.x-a.x,u=e.z-a.z,d=s.x-a.x,f=s.z-a.z,p=Math.sin(c),m=Math.cos(c);return{x:a.x+.5*(l*(1-p)+d*(1-m)),z:a.z+.5*(u*(1-p)+f*(1-m)),dx:-l*m+d*p,dz:-u*m+f*p}}}if(!a.circle&&!a.deck&&(t.trace||n.trace)){let o=ey(e,a);if(o.length===2){let e=i?o.find(e=>e!==n):t,s=i?n:o.find(e=>e!==t);return be(ve(a,e,.5),pe(a),ve(a,s,.5),i?r+.5:r-.5)}}return ve(t,n,r)}function iy(e,t,n){let r=O[e.road??`street`],i=r.width,a=ey(t,e);if(e.trace||a.some(t=>t.trace||t.x!==e.x&&t.z!==e.z))return function(e,t,n){let r=pe(e);function i(t,r,i=!1,a=!1,o=!0){let s=me(t,r);if(s<1e-5)return;let c=(r.x-t.x)/s,l=(r.z-t.z)/s;function u(i,a,o,u,d,f){n((t.x+r.x)/2-e.x-l*i,a,(t.z+r.z)/2-e.z+c*i,s+f,o,u,d,0,-Math.atan2(l,c))}u(0,.003,.082,.64,Tv,i?.036:.014),!i&&o&&u(0,.049,.009,.021,`#ffd588`,.006);for(let e of[-1,1])a&&e>0||(u(.34*e,.02,.099,.048,`#c5beb0`,i?.036:.012),u(.295*e,.048,.008,.012,`#fff7dd`,i?.033:.009))}let a=e.circle;if(a){let o=t.filter(e=>!e.circle);for(let n of t.filter(e=>e.circle)){let t=r;for(let s=1;s<=5;s++){let c=ve(e,n,s/10);c.dx*(r.z-a.z)-c.dz*(r.x-a.x)>0?i(t,c,!0,!!o.length):i(c,t,!0,!!o.length),t=c}}for(let t of o)i(r,ve(e,t,.5),!1,!1,!1);if(e.x!==a.x&&e.z!==a.z){let t=r.z-a.z,i=a.x-r.x;for(let a of[-1,1])n(r.x-e.x+i*a*.048,.053,r.z-e.z-t*a*.048,.166,.012,.036,`#fff9db`,0,-Math.atan2(i,t)-a*.68)}}else if(!t.length)n(r.x-e.x,.003,r.z-e.z,.64,.082,.64,Tv);else if(t.length===2){let n=ve(e,t[0],.5),a=ve(e,t[1],.5),o=Math.abs(n.dx*a.dz-n.dz*a.dx)<.001?1:8,s=n;for(let e=1;e<=o;e++){let t=be(n,r,a,e/o);i(s,t),s=t}}else{for(let n of t){let a=ve(e,n,.5);i(t.length===1?{x:r.x-a.dx*.34,z:r.z-a.dz*.34}:r,a,!1,!1,t.length===1)}if(t.length>=3)for(let t=0;t<6;t++)n(r.x-e.x,.025,r.z-e.z,.79,.096,.42,Tv,0,t*Math.PI/6)}}(e,a,n);let o=a.some(t=>e.x!==t.x),s=a.some(t=>e.z!==t.z),c=s&&!o?1:o?0:(e.dir??0)%2,l=o&&s,u=e.road===`walkway`,d=e.road===`cycle`,f=e.road===`median`,p=d?`#268f94`:u?`#dbb68a`:Tv,m=`#c5beb0`;function h(e,t,r,i,a,o,s){n(c?t:e,a,c?e:t,c?i:r,o,c?r:i,s)}if(l&&a.length===2&&e.round!==!1){let t=a.find(t=>t.x!==e.x).x-e.x,o=a.find(t=>t.z!==e.z).z-e.z,s=Math.PI/24;for(let e=0;e<12;e++){let a=(e+.5)*s,c=Math.cos(a),l=Math.sin(a);function u(e,r,i,a,u){n(t*(.5-e*c),i,o*(.5-e*l),(e+r/2)*2*Math.tan(s/2)+.001,a,r,u,0,Math.atan2(o*c,t*l))}u(.5,i,.003,.082,p);for(let e of[-1,1])u(.5+e*(i/2+.02),.04,.02,.099,m),u(.5+e*(i/2-.026),.014,.048,.008,`#f3eee1`);f&&(u(.5,.12,.057,.032,`#e4d9c0`),u(.5,.084,.077,.016,`#88ae5e`)),d&&e%6<3&&u(.5,.013,.049,.009,`#fffbed`);for(let t=1;t<r.lanes;t++){if(f&&t===2)continue;let n=!r.one&&t*2===r.lanes;(n||e%6<3)&&u(.5+i*(t/r.lanes-.5),n?.022:.014,.048,.008,n?`#ffd588`:`#fffbed`)}}}else if(l){n(0,.003,0,i,.082,i,p);for(let t of a){let r=t.x-e.x,o=t.z-e.z,s=(1+i)/4,c=(1-i)/2;if(n(r*s,.003,o*s,r?c:i,.082,r?i:c,p),a.length>=3&&c>.12)for(let e=-2;e<=2;e++)n(r*s+o*e*i/6,.049,o*s+r*e*i/6,r?.09:.035,.008,r?.035:.09,`#ece9d9`)}}else{h(0,0,1,i,.003,.082,p);for(let e of[-1,1])h(0,e*(i/2-.026),1,.013,.048,.008,`#f3eee1`),h(0,e*(i/2+.026),1,Math.min(.08,1-i),.02,.099,m);if(f){h(0,0,1,.115,.056,.03,`#e4d9c0`),h(0,0,1,.084,.076,.018,`#83aa5c`);for(let e of[-1,1])h(.24*e,0,.29,.074,.097,.044,`#629453`),h(.25*e,0,.06,.055,.127,.021,e>0?`#ffc653`:`#ff9680`)}if(u){for(let e=0;e<4;e++)h(-.375+e*.25,0,.237,i-.08,.047,.008,e%2?`#ebcfa4`:`#e4c096`);h(0,0,1,.009,.052,.004,`#c9a37b`)}if(d)for(let e of[-1,1])h(.25*e,0,.25,.014,.048,.008,`#fff9db`);for(let e=1;e<r.lanes;e++){if(f&&e===2)continue;let t=i*(e/r.lanes-.5);if(!r.one&&t===0)h(0,0,1,.022,.048,.008,`#ffd588`);else for(let e of[-.25,.25])h(e,t,.24,.014,.048,.008,`#fffbed`)}if(r.one){let t=(e.dir??0)<2?1:-1,n=r.lanes===1?0:i/4;h(-.04*t,n,.21,.027,.055,.01,`#ffffff`);for(let e=0;e<5;e++)h((.045+e*.025)*t,n,.027,.17-e*.032,.055,.01,`#ffffff`)}}}function ay(e){return T(e)||D(e)?x.walkRange[e]:0}function oy(e,t,n,r){let i=new Map,a=[];function o(e,t){let n=(e.deck?`^`:``)+L(e);!i.has(n)&&(e.deck||r.has(n))&&(i.set(n,t),a.push(e))}for(let n of t)for(let t of md(n))for(let n of ce(t)){let t=e[L(n)];t?.kind===`road`&&o(t,0)}for(let t=0;t<a.length;t++){let r=a[t],s=i.get((r.deck?`^`:``)+L(r));if(s<n)for(let t of ey(e,r))o(t,s+1)}for(let e of i.keys())e.startsWith(`^`)&&i.delete(e);return i}var sy=new WeakMap,cy=new WeakMap,ly=new WeakMap;function uy(e){let t=ly.get(e);if(t)return t;let n=new Map,r=s(e);for(let t of Object.values(e))if(t.kind===`decor`&&t.decor)for(let e=-ee.radius;e<=ee.radius;e++)for(let i=-ee.radius;i<=ee.radius;i++){if(e*e+i*i>ee.radius**2)continue;let a=r[t.x+e+`,`+(t.z+i)];a&&E(a.kind)&&(n.has(a)||n.set(a,new Set),n.get(a).add(t.decor))}let i=new Map;for(let[e,t]of n)i.set(e,Math.min(ee.max,t.size*ee.points));return ly.set(e,i),i}function dy(e){return x.homeIncome.find(t=>e>=t.min)}function fy(e,t,n,r=!1,i=!0,a=!0,o=!1,c=!1,l=!1){let u=fe(e),d=o?void 0:function(e,t){let n=sy.get(e);if(n)return n;let r=new Map,i=new Map,a=s(e);for(let n of Object.values(e))if(ay(n.kind)&&t.has(L(n))){if(n.contracts?.length)for(let r of Object.values(e))E(r.kind)&&r.owner&&n.contracts.includes(r.owner)&&t.has(L(r))&&(i.has(L(r))||i.set(L(r),new Set),i.get(L(r)).add(n.kind));r.has(n.kind)||r.set(n.kind,[]),r.get(n.kind).push(n)}for(let[n,o]of r)for(let r of oy(e,o,ay(n),t).keys()){let t=e[r];if(t.kind!==`bridge`)for(let e of ce(t)){let t=a[L(e)];if(!t||!E(t.kind))continue;let r=L(t);i.has(r)||i.set(r,new Set),i.get(r).add(n)}}return sy.set(e,i),i}(e,u),f=Object.values(e).filter(e=>u.has(L(e))),p=vv(e,f,l),m=l?function(e,t,n,r,i){let a=cy.get(e);a||(a=new Map,cy.set(e,a));let o=a.get(i);return o||(o=function(e,t,n,r,i){let a=s(e),o=new Map,c=new Map,l=t.filter(e=>D(e.kind)||S(e.kind)).sort((e,t)=>e.x-t.x||e.z-t.z);for(let t of l)if(o.set(t,{clients:0,output:0,demand:0,local:0,imported:0,income:0,bonus:0}),D(t.kind)){for(let[r,i]of oy(e,[t],ay(t.kind),n))if(e[r].kind===`road`)for(let o of ce(e[r])){let e=a[L(o)];if(!e||!E(e.kind)||!n.has(L(e)))continue;let r=t.kind+`:`+L(e);(c.get(r)?.distance??1/0)>i&&c.set(r,{distance:i,store:t,count:pv(e)})}}for(let{store:e,count:t}of c.values())o.get(e).clients+=t;let u=e=>r.get(e)??0,d=te.map(([e,t,n])=>{let r=l.filter(t=>t.kind===e),i=l.filter(e=>e.kind===t),a=l.filter(e=>e.kind===n);for(let e of r)o.get(e).output=u(e)*ne.perWorker;let s=e=>e.reduce((e,t)=>e+o.get(t).output,0),c=s(r),d=i.reduce((e,t)=>e+u(t)*ne.perWorker,0);function f(e,t,n,r){let i=t,a=n;for(let t of e){let e=o.get(t);e.demand=S(t.kind)?u(t)*ne.perWorker:e.clients,e.local=a?Math.min(e.demand,Math.round(i*e.demand/a)):0,i-=e.local,a-=e.demand,e.imported=e.demand-e.local,e.bonus=e.demand?r*e.local/e.demand:0,S(t.kind)&&(e.output=e.demand)}}f(i,c,d,ne.localBonus);let p=s(i),m=a.reduce((e,t)=>e+o.get(t).clients,0);return f(a,p,m,ne.localBonus+(d?ne.rawBonus*Math.min(1,c/d):0)),{farm:e,mill:t,store:n,raw:c,needed:d,output:p,demand:m,imports:Math.max(0,d-c)+Math.max(0,m-p)}});for(let[e,t]of o){let n=u(e)/mv(e);t.income=(S(e.kind)?x.plants[e.kind].tax*n:D(e.kind)?x.shops[e.kind].tax*(ne.baseStaff+(1-ne.baseStaff)*n)*Math.min(1,t.clients/(mv(e)*ne.clientsPerSlot)):0)*(1+t.bonus)*x.rates[i].factor}return{records:o,totals:d}}(e,t,n,r,i),a.set(i,o)),o}(e,f,u,p.employers,t):void 0,h=f.flatMap(e=>T(e.kind)?[{...e,...x.services[e.kind]}]:[]),g=a?f.filter(e=>D(e.kind)):[],_=h.filter(e=>!n||e.owner===n).reduce((e,t)=>e+t.fee,0),v=0,y=0,b=0,C=new Map;for(let o of f){if(n&&n!==o.owner||(m?y+=m.records.get(o)?.income??0:D(o.kind)&&(y+=x.shops[o.kind].tax*x.rates[t].factor)),!E(o.kind))continue;let s=new Map,l=d?.get(L(o));if(d)for(let e of l??[])T(e)&&s.set(e,x.services[e].bonus);else for(let e of h)Math.hypot(sd(e).x-sd(o).x,sd(e).z-sd(o).z)<=e.radius&&s.set(e.kind,e.bonus);let u=Math.min(x.maxBonus,[...s.values()].reduce((e,t)=>e+t,0)),f=new Set(d?a?[...l??[]].filter(D):[]:g.filter(e=>Math.hypot(sd(e).x-sd(o).x,sd(e).z-sd(o).z)<=x.commerce.radius).map(e=>e.kind)),_=Math.min(x.commerce.max,f.size*x.commerce.points),S=new Set([...s.keys(),...f]),w=uy(e).get(o)??0,O=c?(p.jobs.get(o)?.length??0)/hv(pv(o)):0,k=Math.round(O*F.mood),A=Math.min(100,(r?60+u:x.baseMood+Math.round(x.moodPerBonus*u))+x.rates[t].mood+_+w+k),j=x.homes[o.kind],M=x.levels[o.level-1],N=j.tax*(1+O*F.income)*M*(1+u/100)*x.rates[t].factor*(i?dy(A).share:1),P=Math.round(j.people*M);n&&n!==o.owner||(y+=N),v+=P,b+=A,C.set(o,{work:k,beauty:w,covered:S,shopMood:_,bonus:u,happy:A,tax:N,residents:P})}return{active:u,commerce:m,labor:p,houses:C,people:v,fees:_,gross:Math.round(y),net:Math.round(y)-_,happiness:C.size?Math.round(b/C.size):0}}function py(e){let t=fy(e.board,e.rate,void 0,e.legacy,e.seed!==void 0,!!e.districts,!!e.legacyRadius,!!e.jobs,!!e.production),n={...e.board};for(let[e,r]of Object.entries(n)){let i=t.houses.get(r);if(!i&&r.progress&&(n[e]={...r,progress:0}),!i||r.level>=x.levels.length)continue;let a=i.bonus&&i.happy>=x.minMood?r.progress+1:0;n[e]=a>=x.growthDays?{...r,level:r.level+1,progress:0}:{...r,progress:a}}return{...e,board:n,day:e.day+1,cash:Math.max(0,e.cash+t.net),peak:Math.max(e.peak,fy(n,e.rate).people)}}var my={education:[`nursery`,`school`,`middle`,`high`,`university`,`library`],health:[`clinic`,`hospital`,`dental`,`ambulance`],safety:[`police`,`fire`,`guard`,`rescue`],culture:[`plaza`,`commons`,`stadium`,`station`,`airport`,`parking`,`park`,`garden`,`sports`,`pool`,`theatre`,`museum`,`fund`],production:Object.keys(x.plants),retail:[`market`,`pharmacy`,`mall`,`fashion`,`book`,`flower`,`tech`,`furniture`,`toy`],food:[`cafe`,`restaurant`,`bakery`,`ice`,`pizza`,`patisserie`,`burger`],other:[`barber`,`hotel`,`cinema`,`bank`,`gym`,`vet`,`bike`,`office`]},hy={house:[1,.66,.6,0],family:[2,.77,.62,1],flats:[4,.84,.72,2],cabin:[1,.61,.53,3],bungalow:[1,.82,.57,4],stone:[1,.73,.67,5],terrace:[2,.88,.62,6],duplex:[2,.72,.69,7],villa:[2,.79,.55,8],mansion:[3,.85,.65,9],loft:[3,.81,.69,10],studio:[4,.73,.64,11],residence:[5,.81,.72,12],tower:[7,.74,.66,13],chalet:[2,.69,.62,14]};function gy(e,t){let n=D(e),r=Object.keys(n?x.shops:x.services).indexOf(e),i=my.food.includes(e),a=my.health.includes(e),o=my.education.includes(e),s=my.safety.includes(e),c=[`fund`,`bank`,`museum`,`university`,`theatre`].includes(e),l={mall:3,hotel:5,office:7,hospital:4,police:2,high:3,school:2,library:2,bank:2,theatre:2,museum:2,fire:2,sports:2,middle:2,university:3,gym:2,cinema:2,tech:2,furniture:2}[e]??1,u=l*.32+.27,d=a?`#138778`:s?e===`police`?`#24578c`:`#b63624`:[`#247f66`,`#50a067`,`#3c5576`,`#bb5772`,`#984835`,`#b87da8`,`#247997`,`#cf792c`,`#607bbc`,`#47624c`,`#a7492b`,`#c58644`,`#df8da5`,`#b84031`,`#bf706f`,`#e09928`][r%16],f=c?`#e9d9b6`:o?`#d78755`:a?`#f7f6e7`:[`#eadfc8`,`#bcac99`,`#cfcaaf`][r%3],p=`#315063`;if(e===`pool`||e===`garden`){t(0,.065,0,.94,.13,.92,e===`pool`?`#f2e8d2`:`#689944`),t(0,.133,0,.77,.012,.68,e===`pool`?`#48bed6`:`#88bab0`);for(let e=-2;e<=2;e++)t(e*.145,.149,0,.015,.013,.67,`#f7f2d7`);if(e===`garden`)for(let e of[-1,1]){t(e*.19,.33,0,.47,.04,.73,`#84bbae`,-e*.56);for(let n of[-.34,0,.34])t(e*.19,.36,n,.47,.028,.026,`#f4efe2`,-e*.56);t(e*.38,.19,0,.025,.19,.73,`#eae3cd`)}return 0}t(0,.034,0,.95,.066,.96,`#c2bdb1`),t(0,u/2,0,.82,u,.67,f),t(0,u,0,.89,.065,.73,d),t(0,u+.039,0,.8,.035,.63,`#938f82`);for(let e of[-1,1]){let n=e*.342;t(0,.258,n,.758,.337,.022,p),t(0,.47,n,.83,.118,.033,d);for(let r=-3;r<=3;r++)t(r*.12,.26,n+e*.018,.016,.34,.026,`#e4d7bb`);for(let r=0;r<l;r++){for(let n=-2;n<=2;n++)t(e*.413,.29+r*.329,n*.121,.019,.178,.085,p);if(r>0){for(let e=-3;e<=3;e++)t(e*.111,.322+r*.32,n,.087,.189,.02,p);t(0,.2+r*.32,n,.843,.026,.06,`#f9ebd3`)}}if(c){for(let r=-2;r<=2;r++)t(r*.179,u/2,n+e*.055,.052,u,.06,`#f4e6c7`);t(0,u,n,.9,.081,.198,`#e4c8a5`)}}for(let e of[-1,1]){t(e*.23,u+.119,-.14,.204,.127,.174,`#bcbab3`);for(let n=-1;n<=1;n++)t(e*.23+n*.047,u+.188,-.14,.027,.01,.103,`#52646a`)}if(e===`hospital`){let e=`#cf3927`;t(0,u+.18,.22,.108,.32,.072,e),t(0,u+.18,.22,.32,.108,.072,e)}else if(n&&!c&&e!==`hotel`){for(let n=-4;n<=4;n++){let r=n%2&&e!==`office`?`#fff6d6`:d;t(n*.09,.396,.408,.09,.035,.144,r),t(n*.09,.369,.472,.09,.061,.019,r)}if(i)for(let e of[-1,1])t(e*.302,.135,.426,.114,.026,.115,`#724836`),t(e*.302,.1,.426,.023,.081,.025,`#513d33`);[`office`,`mall`].includes(e)&&t(.232,u/2,.36,.155,u,.06,`#44778d`)}else if(s){t(.26,u+.196,0,.024,.36,.024,`#544e46`),t(.26,u+.387,0,.087,.067,.07,`#4b79ff`),t(0,.22,.381,.42,.297,.033,d);for(let e=0;e<5;e++)t(0,.114+e*.05,.403,.395,.015,.01,`#f1dfbc`)}else o&&(t(.22,u+.233,0,.027,.421,.027,`#65493c`),t(.32,u+.38,0,.18,.122,.023,`#df5747`));if(!s){t(0,.224,.378,.201,.304,.026,`#244155`);for(let e of[-1,1])t(.046*e,.238,.396,.071,.239,.017,`#67979b`),t(.018*e,.211,.411,.011,.059,.016,`#ffdc9d`),t(.364*e,.293,.362,.032,.465,.04,f);t(0,.079,.412,.303,.027,.136,`#f8ebce`)}if([`museum`,`theatre`,`bank`,`fund`].includes(e)&&t(0,.116,.456,.73,.045,.082,`#eee1c4`),[`middle`,`high`,`school`,`nursery`].includes(e))for(let e of[-1,1])t(.24*e,u+.037,0,.49,.051,.795,`#914832`,-e*.19);if(e===`office`||e===`hotel`)for(let e=-2;e<=2;e++)t(e*.159,u*.53,-.36,.023,u*.86,.044,`#d3dacb`);return u}var _y=[`#117b61`,`#c56235`,`#496ab6`,`#994f88`,`#918029`,`#247786`],vy=e=>{let[t,n]=e.split(`,`).map(Number);return{x:t,z:n}};function yy(e,t){return!!t&&Number.isSafeInteger(t.x)&&Number.isSafeInteger(t.z)&&t2(e,t)}function by(e,t,n){if(!t||!n||!yy(e,t)||!yy(e,n)||(1+Math.abs(t.x-n.x))*(1+Math.abs(t.z-n.z))>4096)return[];let r=[];for(let e=Math.min(t.x,n.x);e<=Math.max(t.x,n.x);e++)for(let i=Math.min(t.z,n.z);i<=Math.max(t.z,n.z);i++)r.push(L({x:e,z:i}));return r}var xy=e=>e.toLocaleLowerCase(`tr`);function Sy(e,t){let n=new Set,r=new Set,i=new Set;for(let a of t){if(!a||!Number.isSafeInteger(a.id)||a.id<1||n.has(a.id)||!Number.isInteger(a.color)||!_y[a.color]||!a.name||typeof a.name!=`string`||a.name!==bv(a.name)||a.name.length>24||r.has(xy(a.name))||!Array.isArray(a.cells)||!a.cells.length)return!1;n.add(a.id),r.add(xy(a.name));for(let t of a.cells){if(typeof t!=`string`||i.has(t))return!1;let n=vy(t);if(L(n)!==t||!yy(e,n))return!1;i.add(t)}}return!0}function Cy(e,t,n){let r=e.wards??[],i=r.find(e=>e.id===t.id),a=e.wardSerial??0,o=bv(t.name??``),s=by(e,t.a,t.b),c;if(t.mode===`create`){if(t.id!==0||!o)return;c={id:a+1,name:o,cells:s,color:a%_y.length,owner:n}}else{if(!i||i.owner!==n)return;if(t.mode===`rename`){if(!o||o===i.name)return;c={...i,name:o}}else if(t.mode===`add`||t.mode===`trim`){let e=new Set(i.cells);for(let n of s)t.mode===`add`?e.add(n):e.delete(n);if(e.size===i.cells.length)return;c={...i,cells:[...e]}}else if(t.mode!==`delete`)return}let l=r.filter(e=>e!==i);if(c&&l.push(c),l.sort((e,t)=>e.id-t.id),Sy(e,l))return{wards:l,wardSerial:i?a:a+1,patch:{id:i?.id??a+1,old:i}}}function wy(e){let t=e.cells.map(vy),n=0,r=0;for(let e of t)n+=e.x,r+=e.z;let i=e=>(e.x-n/t.length)**2+(e.z-r/t.length)**2;return t.reduce((e,t)=>i(e)<=i(t)?e:t)}var Ty=[`west`,`east`,`north`,`south`],Ey=e=>({west:e,east:e,north:e,south:e});function e2(e){return e.sides??Ey(h2(e))}function t2(e,t){let n=e2(e);return t.x>=-n.west&&t.x<=n.east&&t.z>=-n.north&&t.z<=n.south}function n2(e,t){if(e.seed!==void 0){let n=e2(e)[t],r=e.seed===0?14:x.startArea[t],i=Math.floor((n-r)/x.expansionStep),a=16+24*i;return{size:n+x.expansionStep,people:a,price:e.peak>=a?0:(i+1)*500}}let n=x.zones.find(n=>n.size>e2(e)[t]);return n&&{people:n.people,size:n.size,price:e.peak>=n.people?0:n.price}}var r2={sides:Ey(14),board:oe(),cuts:[],day:1,peak:0,purchased:0,rate:`normal`,cash:x.cash};function i2(e=crypto.getRandomValues(new Uint32Array(1))[0]||1){return{...r2,multiLot:!0,routes:!0,districts:!0,seed:e,sides:{...x.startArea},board:oe(),cuts:[]}}var a2=new WeakMap;function o2(e){if(e.seed===void 0)return e.cuts;let t=a2.get(e.cuts);if(t?.seed===e.seed)return t;let n=Object.assign(e.cuts.slice(),{seed:e.seed});return a2.set(e.cuts,n),n}function s2(e,t,n=!1){let{x:r,z:i}=e,a=[{x:r,z:i}];for(;r!==t.x||i!==t.z;)r!==t.x&&(!n||i===t.z)?r+=Math.sign(t.x-r):i+=Math.sign(t.z-i),a.push({x:r,z:i});return a}function c2({x:e,z:t},n){let r=e,i=e;for(;v(r-1,t,n)?.water;)r--;for(;v(i+1,t,n)?.water;)i++;return s2({x:r,z:t},{x:i,z:t})}var l2=new WeakMap;function u2(e,t){let n=C[t].unlock;if(!e.districts||Object.hasOwn(x.homes,t))return n;let r=x.milestones[t]??n;return r+function(e,t){let n=l2.get(e);if(!n){n=new Map;for(let t of Object.values(e))n.set(t.kind,(n.get(t.kind)??0)+1);l2.set(e,n)}return n.get(t)??0}(e.board,t)*Math.max(r,Object.hasOwn(x.shops,t)?x.repeat.shop:x.repeat.service)}function d2(e){return e===`forest`||e===`path`||e===`fence`||e===`wall`||e===`flowers`||e===`bush`}function f2(e){return e===`pier`||e===`beacon`}function p2(e,t){let{x:n,z:r}=e.at;if(!e.sculpt)return{x:n,z:r};let i=e.sculpt===`smooth`?ce(e.at).reduce((e,n)=>e+Math.max(0,g(n.x,n.z,t)),0)/4:0;return{x:n,z:r,sculpt:e.sculpt,target:i}}function m2(e,t,n){let{type:r}=t,o=r===`remove`?c(e.board,t.at):t.at,l=t.end??o,u=s(e.board),d=o2(e),p=e=>v(e.x,e.z,d),m={...e.board},h=[o],_=0,y=e=>({cells:h,cost:_,error:e,board:m});if(!p(o)||!p(l))return y(`bounds`);if(r===`decor`){let n=t.decor;if(!n||!Object.hasOwn(N,n)||!Number.isInteger(t.turn)||t.turn<0||t.turn>3)return y(`empty`);if(d2(n)){if(Math.abs(l.x-o.x)+Math.abs(l.z-o.z)>31)return y(`bounds`);let e=n===`wall`||n===`fence`||n===`path`,r=Math.abs(l.z-o.z)>Math.abs(l.x-o.x);h=s2(o,e?r?{x:o.x,z:l.z}:{x:l.x,z:o.z}:l,t.zFirst)}for(let i of h){if(!t2(e,i))return y(`area`);if(u[L(i)])return y(`occupied`);if(f(i.x,i.z))return y(`motorway`);if(p(i)?.water)return y(`flat`);let a=ce(i).findIndex(e=>p(e)?.water);if(f2(n)&&a<0)return y(`shore`);let s=n===`pier`?[1,3,0,2][a]:h.length>1?+(h[1].x===o.x):t.turn;m[L(i)]={x:i.x,z:i.z,kind:r,decor:n,turn:s,level:1,progress:0,paid:N[n]},_+=N[n]}return y(_>e.cash?`funds`:``)}if(r===`grade`&&t.sculpt){if(!Object.hasOwn(P,t.sculpt))return y(`empty`);h=[];let n=Object.assign([...d,p2(t,d)],{seed:d.seed}),r=!1;for(let i=o.x-2;i<=o.x+2;i++)for(let a=o.z-2;a<=o.z+2;a++){let s={x:i,z:a};if(!t2(e,s))return y(`area`);if(u[L(s)]||f(i,a))return y(`occupied`);if(Math.hypot(i-o.x,a-o.z)<2.4){if(h.push(s),p(s)?.water&&t.sculpt!==`lake`)return y(`flat`);Math.abs(g(i,a,n)-g(i,a,d))>.001&&(r=!0)}}return r?(_=P[t.sculpt],y(_>e.cash?`funds`:``)):y(`same`)}if(r===`grade`)return u[L(o)]?.plot?y(`occupied`):t2(e,o)?v(o.x,o.z,d).y<.01?y(`already`):(_=x.grade,y(e.cash<_?`funds`:``)):y(`area`);if(r===`road`&&t.road!==void 0&&!Object.hasOwn(O,t.road))return y(`bounds`);if(!t.from&&w(r)&&e.peak<u2(e,r))return y(`locked`);if(!t2(e,o)||!t2(e,l))return y(`area`);if(e.multiLot&&w(r)&&oa[r].some(e=>e>1)){let t=i.flatMap(([e,t],n)=>{let i=m[L({x:o.x+e,z:o.z+t})];return i?.kind===`road`&&(r!==`parking`||!k(i.road))?[n]:[]}),n;_=M(r,e.legacy);for(let i of t.length?t:[0])for(let s of a(o,r,i)){h=md({...o,plot:s});let a=t.length?h.some(t=>!t2(e,t))?`area`:h.some(e=>u[L(e)])?`occupied`:h.some(e=>f(e.x,e.z))?`motorway`:h.some(e=>p(e)?.water)?`flat`:h.some(e=>ce(e).some(t=>{let n=m[L(t)];return n?.kind===`bridge`&&(n.axis===`z`?n.x===e.x:n.z===e.z)}))?`shore`:``:`access`;if(a)n??=y(a);else return m[L(o)]={...o,plot:s,kind:r,level:1,progress:0,turn:i,paid:_},y(_>e.cash?`funds`:``)}return n}let b=r===`road`?t.alignment:void 0;if(b&&(t.lift||t.widen||t.road&&t.road!==`street`||![`free`,`arc`,`circle`].includes(b)))return y(`bounds`);let S=r===`remove`?m[L(o)]?.circle:void 0;if(b===`circle`||S){let t=S??{x:o.x,z:o.z};if(h=[t,...ge(t).map(({x:e,z:t})=>({x:e,z:t}))],S){for(let e of h){let t=m[L(e)];if(!t?.circle||t.owner&&t.owner!==n)return y(`roadOwner`);delete m[L(e)]}_=-x.rotary*x.refund}else{if(h.some(t=>!t2(e,t)||!p(t)||p(t)?.water||se(t)||f(t.x,t.z)||u[L(t)]?.plot))return y(`circleSpace`);let r=function(e,t,n){let r=ge(t),i=x.rotary;for(let a of[t,...r]){let r=e[L(a)];if(r){if(r.owner&&r.owner!==n)return`roadOwner`;if(r.kind!==`road`||r.span||r.trace||r.road!==`street`||r.names||a!==t&&a.x!==t.x&&a.z!==t.z)return`circleSpace`;i-=O.street.cost}}return e[L(t)]={owner:e[L(t)]?.owner,x:t.x,z:t.z,kind:`decor`,decor:`fountain`,paid:x.rotary-8*O.street.cost,level:1,progress:0,turn:0,circle:t},r.forEach((n,i)=>{let a=[L(r[(i+1)%8]),L(r[(i+7)%8])],o={x:2*n.x-t.x,z:2*n.z-t.z};i%2==0&&e[L(o)]?.kind===`road`&&!e[L(o)].circle&&(a.push(L(o)),function(e,t,n){let r=e[L(t)];r?.ports&&!r.ports.includes(L(n))&&(e[L(t)]={...r,ports:[...r.ports,L(n)]})}(e,o,n)),e[L(n)]={...n,owner:e[L(n)]?.owner,kind:`road`,road:`street`,turn:0,ports:a,level:1,progress:0,circle:t,dir:i%2||i%4==0?0:1}}),i}(m,t,n);if(typeof r!=`number`)return y(r);_=r}return function(e){return!Object.values(e).some(t=>w(t.kind)&&!md(t).some(t=>ce(t).some(t=>e[L(t)]?.kind===`road`)))}(m)?y(_>e.cash?`funds`:``):y(`access`)}if(r===`road`&&t.lift){if(t.widen||![`bore`,`unbore`,`raise`,`lower`,`dismantle`].includes(t.lift))return y(`bounds`);let r=e.board[L(o)],i=lv(e.board).get(L(o))?.deck,a=t.lift===`raise`||t.lift===`bore`,c=t.lift===`bore`||t.lift===`unbore`;if(!a&&(!r?.span&&!i||c!==!!(i?.tunnel||r?.tunnel)))return y(c?`tunnelPick`:`liftPick`);let u=a?rv(o,l):i?rv(i.start,i.end):rv(o,r.span);if(!u.length)return y(`liftLength`);if(h=u,u.some(t=>!t2(e,t)))return y(`area`);if(u.some(e=>f(e.x,e.z)))return y(`motorway`);if(u.some(e=>p(e)?.water))return y(c?`tunnelWater`:`flat`);let d=function(e,t,n,r){let i=n===`bore`||n===`unbore`,a=n===`bore`?`raise`:n===`unbore`?`dismantle`:n,o=t[0],c=t.at(-1),l={...e},u=s(l),d=lv(l),f=0,p=e=>e===0||e===t.length-1,m=o.x===c.x;for(let[n,s]of t.entries()){let h=L(s),g=e[h];if(i&&!p(n)){if(a===`dismantle`)continue;if(d.has(h)||g?.span||se(s))return`liftBusy`;if(u[h]&&(n<3||n>=t.length-3))return`tunnelMouth`;f+=x.tunnel+O.street.cost;continue}if(u[h]&&!g||g&&g.kind!==`road`)return`occupied`;if(se(s))return`entry`;if(a===`raise`&&(g?.span||d.has(h)))return`liftBusy`;if(!p(n)&&a===`dismantle`)continue;if(a===`raise`&&!p(n)){if(f+=x.viaduct,!g){f+=O.street.cost;continue}let i=ce(s).map(e=>l[L(e)]).filter(e=>e&&(e.kind===`road`||e.kind===`bridge`)&&ue(g,e)),a=i.some(e=>m?e.z!==s.z:e.x!==s.x);if(i.some(e=>m?e.x!==s.x:e.z!==s.z)||!a&&(g.dir??0)%2!==Number(m)){if(n<3||n>=t.length-3)return`liftRamp`;f+=O.street.cost;continue}if(g.owner&&g.owner!==r)return`roadOwner`;if(g.road!==`street`||g.names&&Object.keys(g.names).length)return`liftStreet`;delete e[h];continue}if(g?.owner&&g.owner!==r)return`roadOwner`;if(g&&g.road!==`street`)return`liftStreet`;let _=g?{...g}:{...s,kind:`road`,level:1,turn:0,progress:0,road:`street`,dir:+!!m,ports:[]};if(a===`raise`){if(!g){f+=O.street.cost;let r=t[n?n-1:1],i=L({x:2*s.x-r.x,z:2*s.z-r.z}),a=e[i];a?.kind===`road`&&(a.dir??0)%2===Number(m)&&(_.ports=[i],a.ports&&!a.ports.includes(h)&&(e[i]={...a,ports:[...a.ports,h]}))}let r=n?o:c;i&&(_.tunnel=!0),_.span={x:r.x,z:r.z},_.ports&&=_.ports.filter(e=>e!==L(t[n?n-1:1]))}else delete _.tunnel,delete _.span,p(n)||(f-=x.viaduct*x.refund),_.ports&&a===`lower`&&(_.ports=[...new Set([..._.ports,...[t[n-1],t[n+1]].filter(Boolean).map(L)])]);e[h]=_}return a===`dismantle`&&(f=-(t.length-2)*((i?x.tunnel:x.viaduct)+O.street.cost)*x.refund),a===`raise`&&Object.values(e).some(t=>w(t.kind)&&!md(t).some(t=>ce(t).some(t=>e[L(t)]?.kind===`road`)))?`access`:f}(m,u,t.lift,n);return typeof d==`string`?y(d):(_=d,y(_>e.cash?`funds`:``))}if(r===`road`){if(b){if(!(h=function(e,t,n){let r=t.x-e.x,i=t.z-e.z,a=Math.max(Math.abs(r),Math.abs(i));if(!a||a>128)return[];let o=[{x:e.x,z:e.z,trace:{x:e.x,z:e.z}}],s=t=>{let a=n?.88*t*(1-t):0,o=e.x+r*t-i*a,s=e.z+i*t+r*a;return{x:Math.round(o),z:Math.round(s),trace:{x:o,z:s}}};if(!n){for(let e=1;e<=a;e++)o.push(s(e/a));return o}let c=o[0];for(let e=1;e<=a*16;e++){let t=s(e/(a*16)),n=o.at(-1);(Math.max(Math.abs(t.x-n.x),Math.abs(t.z-n.z))>1||me(t.trace,n.trace)>1.22)&&(he(n,c)||o.push(c)),c=t}return he(o.at(-1),t)&&o.pop(),o.push(s(1)),o}(o,l,b===`arc`)).length||new Set(h.map(L)).size!==h.length)return y(`traceLength`);if(h.some(e=>!p(e)||p(e)?.water))return y(`traceWater`);if(h.some(e=>{let t=m[L(e)];return t&&(t.kind!==`road`||t.span||se(e)||t.road!==`street`)}))return y(`traceSpace`)}else h=s2(o,l,t.zFirst)}if(r===`road`&&t.widen){if(!t.road)return y(`roadOnly`);let r=O[t.road],i;for(let a of h){let o=L(a),s=e.board[o];if(se(a))return y(`entry`);if(s?.kind!==`road`)return y(`roadOnly`);if(s.owner&&s.owner!==n)return y(`roadOwner`);if(i&&!ue(i,s))return y(`roadGap`);i=s;let c=O[s.road??`street`];if(k(s.road)||k(t.road))return y(`pathUpgrade`);if(r.one!==c.one)return y(`roadDirection`);let l=j(s.road??`street`,t.road);if(l===null)return y(`roadNarrow`);l&&(_+=l,m[o]={...s,road:t.road})}return y(_?_>e.cash?`funds`:``:`roadSame`)}if(r!==`remove`&&h.some(e=>u[L(e)]?.plot))return y(`occupied`);if(r===`bridge`||r===`remove`&&m[L(o)]?.kind===`bridge`){if(!p(o)?.water)return y(`river`);if(m[L(o)]?.axis===`z`){let e=o.z,t=e;for(;m[o.x+`,`+(e-1)]?.axis===`z`;)e--;for(;m[o.x+`,`+(t+1)]?.axis===`z`;)t++;h=s2({x:o.x,z:e},{x:o.x,z:t})}else h=c2(o,d);if(r===`bridge`&&[h[0].x-1,h.at(-1).x+1].some(e=>!v(e,o.z,d)||w(m[L({x:e,z:o.z})]?.kind)))return y(`shore`)}let C=new Map;if(r===`road`&&!e.legacy)for(let e=0;e<h.length;e++){let t=h[e];if(!p(t)?.water)continue;let n=h[e-1],r=h[e+1];if(!n||!r||n.x!==r.x&&n.z!==r.z)return y(`flat`);C.set(L(t),n.x===r.x?`z`:`x`)}for(let n of h){let i=L(n),a=m[i];if(r===`remove`){if(se(n))return y(`entry`);if(a?.span)return y(`liftBusy`);if(!a)return y(`empty`);_-=(a.kind===`road`?O[a.road??`street`].cost:a.paid??(a.kind===`decor`?0:x[a.kind]))*x.refund,delete m[i];continue}if(!t2(e,n))return y(`area`);if(f(n.x,n.z)&&(r!==`road`||Math.abs(n.z)<16))return y(`motorway`);let s=C.get(i);if(s){if(a?.kind===`bridge`&&(a.axis??`x`)===s)continue;if(a)return y(`occupied`);m[i]={...n,kind:`bridge`,axis:s,turn:0,level:1,progress:0,road:t.road??`street`,dir:s===`x`?l.x>o.x?0:2:l.z>o.z?1:3},_+=x.bridge}else{if(r!==`bridge`&&p(n)?.water)return y(`flat`);if(r!==`road`||a?.kind!==`road`){if(a)return y(`occupied`);if(w(r)&&ce(n).some(e=>{let t=m[L(e)];return t?.kind===`bridge`&&(t.axis===`z`?n.x===t.x:n.z===t.z)}))return y(`shore`);if(m[i]={...n,turn:w(r)&&e.districts?le(m,n):t.turn,kind:r,level:1,progress:0},r===`road`){let r=t.road??`street`,a=h.indexOf(n),o=h[a+1]?n:h[a-1]??n,s=h[a+1]??n,c=h.length===1?t.turn%4:s.x>o.x?0:s.x<o.x?2:s.z>o.z?1:3;(e.routes||b)&&(m[i].ports=[]),m[i].round=e.routes||t.round!==!1,m[i].dir=c,m[i].road=r,_+=O[r].cost}else m[i].paid=M(r,e.legacy),_+=m[i].paid}}}let T=!1;if((e.routes||b)&&r===`road`){function t(e,t){let n=m[L(e)],r=m[L(t)];if(!(!n||!r||se(n)&&se(r)))for(let[e,t]of[[n,r],[r,n]])e.ports&&!e.ports.includes(L(t))&&(m[L(e)]={...e,ports:[...e.ports,L(t)],round:!0},T=!0)}for(let e=1;e<h.length;e++)t(h[e-1],h[e]);if(!b)for(let n of new Set([0,h.length-1])){let r=h[n];if(e.board[L(r)]||m[L(r)].kind!==`road`)continue;let i=h[n===0?1:n-1];for(let n of ce(r)){let a=e.board[L(n)];if(a?.kind!==`road`)continue;let o=n.z===r.z?0:1;(a.dir??0)%2===o&&(!i||n.x===2*r.x-i.x&&n.z===2*r.z-i.z)&&t(r,n)}}}if(b&&h.some((e,t)=>t>0&&e.x!==h[t-1].x&&e.z!==h[t-1].z&&!m[L(e)].ports&&!m[L(h[t-1])].ports))return y(`traceSpace`);if(!_&&!T)return y(`same`);if(r===`road`&&h.length>1){let n=h[0],r=h[1],i=e.board[L(n)];i?.kind===`road`&&!se(n)&&(!e.board[L(r)]||e.routes&&T)&&(i.ports?.filter(t=>e.board[t]?.kind===`road`).length??ce(n).filter(t=>e.board[L(t)]?.kind===`road`).length)<=1&&(m[L(n)]={...m[L(n)],round:e.routes||t.round!==!1,dir:r.x>n.x?0:r.x<n.x?2:r.z>n.z?1:3})}return r===`road`&&function(e,t){for(let n of[`x`,`z`]){let r=new Set;for(let i of t){if(r.has(i))continue;let t=Cv(e,i,n);t.forEach(e=>r.add(e));let a=[xv(e,t[0],n,-1),xv(e,t.at(-1),n,1)],o=new Set(a.map(e=>e?.names?.[n]).filter(Boolean));if(o.size===1)for(let r of t){let t=L(r);e[t]={...e[t],names:{...e[t].names,[n]:[...o][0]}}}}}}(m,h.filter(t=>!e.board[L(t)]&&m[L(t)].kind===`road`).map(e=>m[L(e)])),Object.values(m).some(e=>w(e.kind)&&!md(e).some(e=>ce(e).some(e=>m[L(e)]?.kind===`road`)))?y(`access`):y(_>e.cash?`funds`:``)}var h2=e=>Math.max(e.purchased,(e=>x.zones.filter(t=>e>=t.people).at(-1).size)(e.peak)),g2=e=>x.zones.find(t=>t.size>h2(e));function _2(e,t,n){let r=function(e,t,n){let r=t=>({cells:t,cost:0,error:`empty`,board:e.board});if(t.batch){if(t.type!==`remove`||!t.batch.length||t.batch.length>24||t.from)return r([]);let i=t.batch.map(t=>c(e.board,t)),a=t=>Number(e.board[L(t)]?.kind===`road`);i.sort((e,t)=>a(e)-a(t));let o=e.board,s=0,l=[];for(let t of i){let a=m2({...e,board:o},{type:`remove`,at:t,turn:0},n);if(a.error)return{...a,cells:i};if(a.cells.some(e=>o[L(e)].owner&&o[L(e)].owner!==n))return r(i);l.push(...a.cells),s+=a.cost,o=a.board}return{cells:l,cost:s,board:o,error:``}}if(!t.from)return m2(e,t,n);let i=L(c(e.board,t.from)),a=e.board[i];if(!a||!w(t.type)||a.kind!==t.type||a.owner&&a.owner!==n)return r([t.at]);if(i===L(t.at))return{...r([t.at]),error:`same`};let o={...e.board};delete o[i];let s=m2({...e,board:o,cash:1/0},t);if(!s.error){let n=s.board[L(t.at)];s.board[L(t.at)]={...n,...E(a.kind)?{family:fv(a,e.seed),arrived:a.arrived}:{},paid:a.paid,owner:a.owner,names:a.names,level:a.level,progress:a.progress}}return{...s,cost:0}}(e,t,n);if(!r.error){if(!_e(r.board))return{...r,error:`traceSpace`};let n=lv(e.board);if((n.size||t.lift)&&(!dv(r.board)||t.type===`grade`&&r.cells.some(e=>n.has(L(e)))))return{...r,error:`liftBusy`}}return r}function v2(e,t,n){let r=function(e,t,n){if(t.type===`ward`){let r=Cy(e,t,n);if(!r)return e;let{patch:i,...a}=r;return{...e,...a,last:{owner:n,ward:i,cost:0,before:e.board}}}if(t.type===`rename`)return function(e,t,n){let r=e.board[L(t.at)],i=bv(t.name);if(!r||r.owner!==void 0&&r.owner!==n||i===null||!Sv(e.board,r).includes(t.axis)||i===(r.names?.[t.axis]??``))return e;let a={...e.board};for(let e of Cv(a,r,t.axis)){let n={...e.names};i?n[t.axis]=i:delete n[t.axis],a[L(e)]={...e,names:n}}return{...e,board:a,last:{owner:n,before:e.board,cost:0}}}(e,{...t,at:c(e.board,t.at)},n);if(t.type===`expand`){if(!e.legacy){if(!t.side||!Ty.includes(t.side))return e;let r=n2(e,t.side);return!r||t.size!==r.size||e.cash<r.price?e:{...e,sides:{...e2(e),[t.side]:r.size},cash:e.cash-r.price,last:{owner:n,before:e.board,cost:r.price,sides:e2(e)}}}let r=g2(e);return!r||r.size!==t.size||e.cash<r.price?e:{...e,purchased:r.size,cash:e.cash-r.price,last:{owner:n,before:e.board,cost:r.price,purchased:e.purchased}}}if(t.type===`day`)return py(e);if(t.type===`rate`)return t.rate===e.rate?e:{...e,rate:t.rate,last:{owner:n,cost:0,before:e.board,rate:e.rate}};if(t.type===`undo`){let t=e.last;if(!t||t.owner!==n||e.cash+t.cost<0)return e;if(t.ward){let n=(e.wards??[]).filter(e=>e.id!==t.ward.id);return t.ward.old&&n.push(t.ward.old),Sy(e,n)?{...e,wards:n.sort((e,t)=>e.id-t.id),last:void 0}:e}let r=t.ids?{...e.board}:{...t.before};for(let e of t.ids??[])delete r[e];Object.assign(r,t.before);for(let n in t.before)e.board[n]&&(r[n]={...r[n],level:e.board[n].level,progress:e.board[n].progress});if(t.moved){let[n,i]=t.moved,a=e.board[i];if(!a||!r[n])return e;r[n]={...r[n],level:a.level,progress:a.progress}}if(t.ids){let n={...e,sides:t.sides??e.sides,purchased:t.purchased??e.purchased},i=new Set,a=t.cuts?o2({...e,cuts:t.cuts}):o2(e),o=t.cuts&&e.cuts.at(-1);for(let s of Object.values(r)){let c=md(s);for(let r of c){if(i.has(L(r))||!se(r)&&!t2(n,r)||o?.sculpt&&Math.abs(r.x-o.x)<=2&&Math.abs(r.z-o.z)<=2||t.before[L(s)]&&s.kind!==`bridge`&&v(r.x,r.z,a)?.water)return e;i.add(L(r))}if(w(s.kind)&&!c.some(e=>ce(e).some(e=>r[L(e)]?.kind===`road`)))return e}if(!dv(r)||!_e(r)||t.sides&&!Sy(n,e.wards??[])||t.sides&&e.cuts.some(e=>!t2(n,e)))return e}return{...e,board:r,last:void 0,cuts:t.cuts??e.cuts,sides:t.sides??e.sides,purchased:t.purchased??e.purchased,rate:t.rate??e.rate,cash:e.cash+t.cost}}let{board:r,cost:i,error:a}=_2(e,t,n);if(!a&&E(t.type)&&!t.from){let n=r[L(t.at)];n.family=fv(n,(e.seed??0)^Math.imul(e.day,65537)),n.arrived=e.day}return t.type===`grade`&&!a?{...e,cash:e.cash-i,cuts:[...e.cuts,p2(t,o2(e))],last:{owner:n,cost:i,before:e.board,cuts:e.cuts}}:a?e:{...e,board:r,peak:Math.max(e.peak,fy(r,e.rate).people),cash:e.cash-i,last:{before:e.board,cost:i,owner:n}}}(e,t,n);if(r===e||e.singleUndo||t.type===`day`)return r;let i=e.history??[];if(t.type===`undo`){let e=i.map(e=>e.owner).lastIndexOf(n),t=i.filter((t,n)=>n!==e);return{...r,history:t,last:t.slice().reverse().find(e=>e.owner===n)}}if(!r.last)return r;let a={},o=new Set;for(let t in e.board)e.board[t]!==r.board[t]&&(a[t]=e.board[t],o.add(t));for(let t in r.board)e.board[t]||o.add(t);let s={...r.last,before:a,ids:[...o]};`from`in t&&t.from&&(s.moved=[L(c(e.board,t.from)),L(t.at)]);let l=[],u=new Set,d=0;for(let e=i.length-1;e>=0;e--){let t=i[e];if(t.owner===n){if(++d>=20)continue}else(t.ids?.some(e=>o.has(e))||t.sides&&s.sides||t.cuts&&s.cuts||t.purchased&&s.purchased)&&u.add(t.owner);u.has(t.owner)||l.push(t)}return{...r,last:s,history:[...l.reverse(),s]}}var y2={title:`Çiykent`,dryLand:`Yapının tamamı karada olmalı`,mute:`Müziği ve efektleri kapat`,unmute:`Müziği ve efektleri aç`,needs:`Eksik hizmetler`,complete:`Temel ihtiyaçlar karşılandı`,shops:`Eksik işyerleri`,region:`Söğüt Vadisi`,chatButton:`Sohbet`,help:`Kontroller`,left:`Sola döndür`,right:`Sağa döndür`,home:`Merkezle`,plus:`Yaklaş`,minus:`Uzaklaş`,water:`Nehir`,hill:`Tepe`,land:`Çayır`,close:`Tamam`,hint:`Bir kare seçerek araziyi incele`,desktop:`WASD ile gezin. Sağ tuşu basılı tutup sürükleyerek döndürün. Fare tekerleğiyle yakınlaşın. Sol tıkla kare seçin, Esc ile seçimi kaldırın.`,mobile:`Tek parmakla kaydırın. İki parmağınızı açıp kapatarak yakınlaşın veya uzaklaşın. İki parmağınızı çevirerek döndürün. Bir kareye dokunarak araziyi inceleyin.`},G={plaza:`Şehir meydanı`,commons:`Büyük park`,stadium:`Stadyum`,station:`Tren garı`,airport:`Havalimanı`,decor:`Dekor`,grade:`Tesviye`,cabin:`Dağ evi`,bungalow:`Bungalov`,stone:`Taş ev`,terrace:`Sıra ev`,duplex:`Dubleks`,villa:`Bahçeli villa`,mansion:`Konak`,loft:`Loft daireler`,studio:`Stüdyo blok`,residence:`Rezidans`,tower:`Konut kulesi`,chalet:`Alp evi`,middle:`Ortaokul`,high:`Lise`,university:`Üniversite`,nursery:`Anaokulu`,hospital:`Hastane`,dental:`Diş kliniği`,ambulance:`Ambulans merkezi`,police:`Karakol`,rescue:`Arama kurtarma`,guard:`Zabıta merkezi`,garden:`Botanik bahçesi`,sports:`Spor salonu`,museum:`Müze`,theatre:`Tiyatro`,parking:`Otopark`,pool:`Yüzme havuzu`,wheat:`Buğday tarlası`,mill:`Un değirmeni`,pasture:`Süt çiftliği`,dairy:`Mandıra`,orchard:`Meyve bahçesi`,juice:`Meyve suyu tesisi`,cotton:`Pamuk tarlası`,textile:`Dokuma atölyesi`,timber:`Oduncu kampı`,sawmill:`Kereste fabrikası`,market:`Market`,pharmacy:`Eczane`,mall:`AVM`,fashion:`Giyim mağazası`,book:`Kitapçı`,flower:`Çiçekçi`,tech:`Elektronik mağazası`,furniture:`Mobilyacı`,toy:`Oyuncakçı`,cafe:`Kafe`,restaurant:`Restoran`,bakery:`Fırın`,ice:`Dondurmacı`,pizza:`Pizzacı`,patisserie:`Pastane`,burger:`Burgerci`,barber:`Kuaför`,hotel:`Otel`,cinema:`Sinema`,bank:`Banka`,gym:`Fitness merkezi`,vet:`Veteriner`,bike:`Bisikletçi`,office:`Ofis kulesi`,entry:`Şehir girişi korunuyor`,gate:`Şehir girişi`,isolated:`Dış bağlantı yok`,emptyHome:`Boş ev`,closed:`Hizmet kapalı`,linked:`Bağlı`,catalog:`Yapılar`,family:`Aile evi`,flats:`Apartman`,park:`Park`,clinic:`Sağlık ocağı`,fire:`İtfaiye`,library:`Kütüphane`,fund:`Ortak Fon`,school:`İlkokul`,locked:`Nüfus hedefi gerekli`,motorway:`Otoyol koridoru · Kavşaktan uzakta alt geçit için yol çiz`,area:`İnşa alanının dışında`,move:`Gez`,road:`Yol`,house:`Ev`,bridge:`Köprü`,remove:`Yık`,undo:`Geri al`,turn:`Döndür`,ok:`Onayla`,cancel:`İptal`,bounds:`Harita dışında`,flat:`Yolu iki kıyı arasında düz çiz`,river:`Nehri seç`,already:`Burada tepe yok`,shore:`Köprü girişini boş bırak`,liftLength:`Düz bir hat üzerinde 7–32 kare seç`,liftBusy:`Burada başka bir geçiş var`,circleSpace:`3×3 boş alan veya isimsiz 1 + 1 kavşak seç`,traceSpace:`Yolu binalardan ve diğer hatlardan uzaklaştır`,traceLength:`İki farklı nokta seç · En fazla 128 kare`,traceWater:`Su geçişi için standart yolu kullan`,tunnelPick:`Tünel ağzını veya hattını seç`,tunnelMouth:`Her iki uçta girişten sonraki iki kareyi boş bırak`,tunnelWater:`Tüneli karada çiz`,liftRamp:`Alt yolu iki uçtan en az 3 kare uzakta tut`,liftStreet:`İsimsiz çift yönlü 1 + 1 yol seç`,liftPick:`Üst geçide veya rampasına dokun`,roadOnly:`Yalnızca mevcut kara yollarını seç`,roadOwner:`Yalnızca kendi yolunu genişletebilirsin`,roadGap:`Seçilen yollar birbirine bağlı değil`,pathUpgrade:`Yaya ve bisiklet yolları genişletilemez`,roadDirection:`Tek ve çift yönlü yolları ayrı genişlet`,roadNarrow:`Daha geniş bir yol türü seç`,roadSame:`Yol zaten bu genişlikte`,occupied:`Kare dolu`,access:`Yapı yola bitişik olmalı`,empty:`Yıkılacak yapı yok`,funds:`Para yetersiz`,same:`Burada yol var`,tips:{decor:`Dekor seç`,grade:`Tepeyi düzleştir`,road:`Giriş yolunu uzat`,bridge:`Nehirde bir kare seç`,house:`Yol kenarını seç`,remove:`Yapı seç · %50 iade`},instructions:`Şehir girişinden yol çiz. Bağlantısı kopan evler boşalır ve kamu hizmetleri durur. Yeşil yollar hizmetin yaya erişimini gösterir. Giriş için yola komşu bir kare seç. Arsa ölçüsünde ilk sayı yol boyunca genişliği, ikincisi derinliği gösterir. Yolu bir kıyıdan diğerine çizerek köprü kur. Sınırdaki + ile alanı genişlet. Binalar yola döner. Gez modunda eve dokunarak eksikleri gör. Aynı yapıdan yenisini açmak için nüfusu artır. Dokunmatik ekranda Onayla ile işlemi tamamla.`},b2={day:`Gün`,catalog:`Yapılar`,budget:`Şehir bütçesi`,population:`Nüfus`,level:`Sv.`,tax:`Vergi`,fees:`Bakım`,net:`Günlük fark`,happy:`Mutluluk`,next:`Sonraki hedef`,people:`kişi`,radius:`yol karesi`,zone:`İnşa alanı`,low:`Düşük`,normal:`Normal`,high:`Yüksek`,growth:`Mutluluk %35 ile başlar. Ev vergisinin tahsil edilen payı 😢 %10 · 😟 %20 · 😐 %50 · 🙂 %70 · 😄 %100. Park +35 puan sağlar. Evler iki gün boyunca en az %70 mutluluk ve hizmetle gelişir.`,rate:`Vergi oranı`,max:`Tüm yapılar açık`,up:`Ev gelişti`,unlocked:`Yeni yapı`,daily:`Günlük`,range:`Etki`,seconds:`sn`},x2={west:`Batı`,east:`Doğu`,north:`Kuzey`,south:`Güney`,rows:`sıra`,zero:`Ücretsiz`,owned:`Şehir sınırı`,buy:`Alanı büyüt`,free:`kişide ücretsiz`,full:`Tüm vadi senin`,close:`Şehre dön`,added:`Yeni alan açıldı`,preview:`Sarı çizgi yeni sınırı gösterir.`,outside:`Sınır dışında`,inside:`Şehir içinde`,undo:`Geri al`},S2={add:`İsim ver`,edit:`İsmi değiştir`,save:`Kaydet`,clear:`İsmi kaldır`,invalid:`En fazla 40 karakter kullan. < ve > işaretleri kullanılamaz.`,x:`Doğu – Batı`,z:`Kuzey – Güney`,road:`Sokak`,bridge:`Köprü`,examples:{decor:`Lale`,cabin:`Dağ evi`,bungalow:`Bungalov`,stone:`Taş ev`,terrace:`Sıra ev`,duplex:`Dubleks`,villa:`Bahçeli villa`,mansion:`Konak`,loft:`Loft daireler`,studio:`Stüdyo blok`,residence:`Rezidans`,tower:`Konut kulesi`,chalet:`Alp evi`,middle:`Ortaokul`,high:`Lise`,university:`Üniversite`,nursery:`Anaokulu`,hospital:`Hastane`,dental:`Diş kliniği`,ambulance:`Ambulans merkezi`,police:`Karakol`,rescue:`Arama kurtarma`,guard:`Zabıta merkezi`,garden:`Botanik bahçesi`,sports:`Spor salonu`,museum:`Müze`,theatre:`Tiyatro`,parking:`Otopark`,pool:`Yüzme havuzu`,wheat:`Buğday tarlası`,mill:`Un değirmeni`,pasture:`Süt çiftliği`,dairy:`Mandıra`,orchard:`Meyve bahçesi`,juice:`Meyve suyu tesisi`,cotton:`Pamuk tarlası`,textile:`Dokuma atölyesi`,timber:`Oduncu kampı`,sawmill:`Kereste fabrikası`,market:`Market`,pharmacy:`Eczane`,mall:`AVM`,fashion:`Giyim mağazası`,book:`Kitapçı`,flower:`Çiçekçi`,tech:`Elektronik mağazası`,furniture:`Mobilyacı`,toy:`Oyuncakçı`,cafe:`Kafe`,restaurant:`Restoran`,bakery:`Fırın`,ice:`Dondurmacı`,pizza:`Pizzacı`,patisserie:`Pastane`,burger:`Burgerci`,barber:`Kuaför`,hotel:`Otel`,cinema:`Sinema`,bank:`Banka`,gym:`Fitness merkezi`,vet:`Veteriner`,bike:`Bisikletçi`,office:`Ofis kulesi`,house:`Menekşe Evi`,family:`Çınar Konağı`,flats:`Yıldız Apartmanı`,school:`Güneş İlkokulu`,clinic:`Umut Hastanesi`,library:`Çınar Kütüphanesi`,fund:`Ortak Fon Merkezi`,fire:`Vadi İtfaiyesi`,plaza:`Şehir meydanı`,commons:`Büyük park`,stadium:`Stadyum`,station:`Tren garı`,airport:`Havalimanı`,park:`Lale Parkı`,road:`Papatya Sokağı`,bridge:`Deniz Köprüsü`},hint:`Gez modunda bir yapı, köprü veya yol seçip İsim ver düğmesine dokun.`},C2={homes:`Evler`,public:`Kamu binaları`,shops:`İşyerleri`,education:`Eğitim`,health:`Sağlık`,safety:`Güvenlik`,culture:`Sosyal ve ulaşım`,production:`Üretim`,retail:`Mağazalar`,food:`Yeme içme`,other:`Hizmetler`,free:`Serbest açı`,arc:`Viraj`,circle:`Dönel kavşak`,alignHint:`1 + 1 · İki uç arasında sürükle`,tunnel:`Tünel`,bore:`Tünel aç`,unbore:`Tüneli sök`,tunnelHint:`7–32 kare düz çiz. İki uçta girişten sonraki ikişer kare boş olmalı. Orta bölüm tepelerin, yapıların ve yolların altından geçebilir.`,underground:`Yer altı`,portals:`Turuncu halkalar tünel ağızları`,emptyTunnel:`Henüz tünel yok`,tunnelRate:`İç kare başına`,fly:`Üst geçit`,raise:`Yükselt`,lower:`İndir`,dismantle:`Sök`,liftHint:`Düz bir hat çiz. İki uçta üçer kare rampa için ayrılır. İndirince alttaki yol kavşağa dönüşür. Sökünce alt yol ve iki uç kalır.`,liftRate:`Ek ücret / kare`,newRoad:`Yeni yol`,widen:`Genişlet`,widenHint:`Kendi yolunun üzerinde sürükle. Fiyat farkı önizlemede görünür. 1 + 1 yolu ağaçlandırabilir, 2 + 2 yola refüj ekleyebilirsin.`,roads:`Yollar ve arazi`,median:`Refüjlü bulvar`,grove:`Ağaçlı cadde`,walkway:`Yaya yolu`,cycle:`Bisiklet yolu`,quietHint:`Motorlu taşıtlara kapalı`,rideHint:`Şehre bağlı bisiklet yolunda en az iki kare çiz.`,street:`Çift yön · 1 + 1`,lane:`Tek yön · 1 şerit`,avenue:`Tek yön · 2 şerit`,boulevard:`Çift yön · 2 + 2`,express:`Çift yön · 3 + 3`,curve:`╭ Viraj`,square:`┌ Dik dönüş · 90°`,drag:`Serbest açı ve viraj için iki uç arasında sürükle. Ters viraj için diğer uçtan başla. Dönel kavşak için 3×3 alanın ortasına dokun.`,grade:`Tepeyi düzleştir`,income:`Günlük vergi`,already:`Burada tepe yok`,terrain:`Yol ve bina zemine otomatik uyum sağlar.`},w2={wait:`Önceki işlem sürüyor. Birazdan tekrar dene.`,button:`Çevrimiçi`,create:`Şehir kur`,join:`Katıl`,name:`Oyuncu adın`,title:`Şehir adı`,code:`Davet kodu veya bağlantı`,copy:`Daveti kopyala`,copied:`Davet bağlantısı kopyalandı`,players:`Oyuncu bütçeleri`,chat:`Sohbet`,send:`Gönder`,write:`Mesaj yaz`,money:`Tutar`,pay:`Transfer et`,leave:`Ana menüye dön`,build:`Ortak Fon kur`,connect:`Ortak Fon binasını dış yola bağla.`,hint:`10 oyuncuya kadar · Bu tarayıcıdaki misafir kimliğinle tekrar katılabilirsin.`,fund:`Ortak Fon`,partner:`Alıcı seç`,you:`(sen)`,pending:`Bağlanıyor…`,ping:`📍 İşaretle`,place:`Haritada bir noktaya dokun.`,offline:`Bağlantı kesildi. Yeniden bağlanılıyor…`,saved:`Şehir otomatik kaydediliyor`,close:`Kapat`,ok:`Transfer tamamlandı`,again:`Son şehrime dön`,access:`Ortak Fon’a git`,price:`Dış yola bağlı bir Ortak Fon kurarak herkese transfer aç.`,init:`Şehir kur veya katıl`,errors:{rules:`Şehre erişim reddedildi. Firebase Realtime Database kurallarını kontrol et.`,setup:`Çevrimiçi mod henüz yapılandırılmadı. Firebase kurulumunu README’den tamamla.`,code:`Şehir kodu bulunamadı.`,full:`Şehirdeki 10 yer dolu.`,taken:`Bu isim kullanılıyor.`,name:`1–24 karakterlik bir isim gir.`,host:`Vergi oranını şehir kurucusu değiştirebilir.`,owner:`Bu işlem yalnızca sahibine açık.`,fund:`Dış yola bağlı Ortak Fon gerekli.`,amount:`Alıcıyı ve kullanılabilir bütçeni kontrol et.`,rejected:`İşlem uygulanamadı. Alanı ve bütçeni kontrol et.`,stale:`Şehir güncellendi. Bütçeni kontrol edip tekrar dene.`,invalid:`Geçersiz işlem.`,network:`Bağlantı kurulamadı. İnternet ve Firebase ayarlarını kontrol et.`}},T2={newCity:`Yeni şehir`,resume:`Devam et`,multi:`Çok oyunculu`,history:`Geçmiş şehirler`,back:`Geri`,main:`Ana menü`,join:`Şehre katıl`,start:`Şehri kur`,solo:`Tek kişilik`,guest:`Davet bağlantısı hazır. Takma adını girip katıl.`,empty:`Bu cihazda henüz çevrimiçi şehir yok.`,save:`Bu tarayıcıya otomatik kaydedilir.`,replace:`Yeni şehir kurarsan önceki tek kişilik kaydın değişecek.`,confirm:`Kaydı değiştir ve kur`,nickname:`Takma adın`,recent:`Son çevrimiçi şehir`,failed:`Şehir kaydedilemedi. Tarayıcı depolama alanını kontrol et.`,tag:`Kendi köşeni kur, birlikte büyüt.`,day:`Gün`,welcome:`Şehrine hoş geldin`,local:`Henüz kayıt yok`,close:`Oyuna dön`},E2={off:`Normal görünüm`,happy:`Mutluluk`,health:`Sağlık`,education:`Eğitim`,trade:`Ticaret`,money:`Günlük gelir`,people:`Nüfus`,road:`Yol bağlantısı`,owner:`Mülkiyet`},e4={title:`Bilgi katmanları`,mine:`Ben`,access:`✓ Erişim var · × Yok · ◆ Hizmet`,road:`✓ Bağlı · × Kopuk`,people:`Ev başına kişi`,money:`Vergi ve bakım · 🪙`,happy:`Ev başına %`,owner:`Yapı sahibi`},t4={search:`Tüm yapılarda ara`,stars:`Favoriler`,recent:`Son seçilenler`,empty:`Eşleşen yapı yok`,star:`Favori`,camera:`Kamera ve fotoğraf`,save:`Konumu kaydet`,remove:`Sil`,slot:`Manzara`,photo:`Fotoğraf modu`,download:`PNG indir`,exit:`Çık`,failed:`Tarayıcı kaydedemedi`},n4={move:`Taşı`,copy:`Kopyala`,batch:`Çoklu seç`,single:`Tekli`,select:`Yıkılacak yapıları seç`,refund:`seçim · İade`,limit:`Seçim sınırı`,blocked:`Geri alınamadı. Bağlantıyı, alanı ve bütçeyi kontrol et.`,locked:`Nüfus gerekiyor`,undo:`Geri al`},r4={title:`Kayıtlar ve yedekler`,export:`Yedeği indir`,online:`Tek kişilik kopya indir`,import:`Dosyadan yükle`,restore:`Bu kayda dön`,confirm:`Yükle ve oyna`,hint:`Son beş yedek bu tarayıcıda saklanır. Her beş oyun gününde ve şehir değiştirirken yedek alınır.`,invalid:`Bu dosya geçerli bir Çiykent yedeği değil veya 8 MB sınırını aşıyor.`,failed:`Yedek için yeterli alan yok. Önce mevcut kaydı indir.`,warn:`Mevcut şehir önce yedeklenecek. Dosyadan yükleme tek kişilik bir şehir açar.`,empty:`Henüz otomatik yedek yok.`,save:`Şimdi yedekle`,auto:`Otomatik yedek alınamadı. Kayıtlar menüsünden bir kopya indir.`},i4={title:`Grafik kalitesi`,low:`Düşük`,medium:`Orta`,high:`Yüksek`,monitor:`Performans göstergesi`,idle:`Beklemede`,tri:`üçgen`,heap:`JS belleği`},a4={nature:`Doğa`,street:`Sokak`,park:`Park`,beach:`Sahil`,garden:`Bahçe`,terrain:`Arazi`,oak:`Meşe`,pine:`Çam`,palm:`Palmiye`,cherry:`Kiraz`,flowers:`Çiçeklik`,bush:`Çalı`,forest:`Orman fırçası`,stop:`Durak`,bench:`Bank`,lamp:`Sokak lambası`,bin:`Çöp kutusu`,sign:`Yön tabelası`,fountain:`Fıskiye`,statue:`Heykel`,square:`Meydan`,gazebo:`Kamelya`,play:`Oyun alanı`,pier:`İskele`,sunbed:`Şezlong`,umbrella:`Şemsiye`,beacon:`Deniz feneri`,fence:`Çit`,wall:`Taş duvar`,path:`Patika`,clock:`Saat kulesi`,flag:`Bayrak`,monument:`Anıt`,raise:`Yükselt`,lower:`Alçalt`,level:`Düzleştir`,smooth:`Yumuşat`,lake:`Göl oluştur`,title:`Dekorasyon ve arazi`,bonus:`Çevre`,shore:`Suyun yanındaki karayı seç`,dry:`Boş bir kara karesi seç`,brush:`Sürükleyerek çiz`,per:`kare`,open:`Yapılardan uzak, boş alan seç`,unchanged:`Burada arazi değişmiyor`,tips:`Evlerin 3 kare yakınında her farklı dekor +2 mutluluk verir. En fazla +8.`,max:`Bir seferde en fazla 32 kare çiz`,water:`Su`},o4={open:`Aileler`,family:`Ailesi`,students:`Öğrenci`,unplaced:`Okul bekliyor`,seeking:`İş arıyor`,jobs:`Dolu pozisyon / kapasite`,idle:`İş arayan`,unemployment:`İşsizlik`,effect:`İstihdam katkısı`,school:`İlkokul`,middle:`Ortaokul`,high:`Lise`,university:`Üniversite`,names:`Ece Deniz Barış Melis Eren Zeynep Arda İpek Mert Yağmur Can Ada Tuna Aslı Kerem Elif Ozan Duru Efe Defne Selin Alp Nil Bora`.split(` `),surnames:`Çınar Aydın Demir Kaya Şen Aksoy Kılıç Öztürk Deniz Sönmez Yıldız Doğan Ergin Güneş Aras Yalçın`.split(` `),roles:{school:`Öğretmen`,middle:`Öğretmen`,high:`Öğretmen`,university:`Akademisyen`,hospital:`Hekim`,clinic:`Hemşire`,dental:`Diş hekimi`,police:`Polis`,fire:`İtfaiyeci`,wheat:`Çiftçi`,mill:`Değirmenci`,pasture:`Hayvancı`,dairy:`Peynir ustası`,orchard:`Bahçıvan`,juice:`Gıda teknisyeni`,cotton:`Çiftçi`,textile:`Dokumacı`,timber:`Ormancı`,sawmill:`Marangoz`,market:`Kasiyer`,cafe:`Barista`,bakery:`Fırıncı`,park:`Bahçıvan`,garden:`Bahçıvan`,restaurant:`Aşçı`,barber:`Kuaför`,library:`Kütüphaneci`,pharmacy:`Eczacı`,hotel:`Resepsiyonist`,vet:`Veteriner`,flower:`Çiçekçi`,bank:`Bankacı`,ice:`Dondurmacı`,office:`Uzman`,museum:`Rehber`,gym:`Antrenör`,patisserie:`Pastacı`,tech:`Teknisyen`,ambulance:`Paramedik`,rescue:`Kurtarma görevlisi`,nursery:`Eğitmen`,guard:`Bekçi`,theatre:`Oyuncu`,sports:`Antrenör`,parking:`Otopark görevlisi`,pool:`Cankurtaran`,bike:`Tamirci`,pizza:`Pizzacı`,burger:`Aşçı`,cinema:`Gişe görevlisi`},clerk:`Satış danışmanı`},s4={title:`Üretim ve tedarik`,back:`Bütçeye dön`,customers:`Müşteri`,imported:`İthal`,local:`Yerel`,output:`Üretim`,bonus:`Yerel katkı`,units:`birim/gün`,base:`Taban`,work:`iş`,raw:`Ham madde`,goods:`Ürün`,auto:`Eksikler otomatik ithal edilir. Yerel ham madde ve işleme, mağaza gelirini %45’e kadar artırır.`,products:[`Buğday → Un`,`Süt → Süt ürünleri`,`Meyve → Meyve suyu`,`Pamuk → Kumaş`,`Odun → Kereste`],empty:`Talep yok`,demand:`Talep`},K={reserved:`Özel arsa veya ortak proje alanı`,newDeal:`Yeni teklif`,title:`Ortak projeler`,select:`Yer seç ve öner`,open:`Öneri`,built:`Tamamlandı`,cancelled:`İptal · iade edildi`,vote:`Oy`,yes:`Destekle`,no:`Reddet`,cancel:`İptal ve iade`,withdraw:`Katkımı çek`,contribute:`Katkı yap`,ledger:`Katkı defteri`,help:`Öneri sahibinin oyu evet sayılır. Üyelerin yarısından fazlası onayladığında katkı açılır. Bütçe tamamlanınca proje kalıcı olarak inşa edilir.`,target:`Gez modunda haritadan bir kare seçip bu menüyü aç.`,landTitle:`Harita notları ve teklifler`,save:`Kaydet`,note:`Harita notu · silmek için boş bırak`,claim:`Arsa al`,land:`Arsa satışı`,sale:`Bina satışı`,access:`Hizmet anlaşması`,offer:`Teklif gönder`,price:`Fiyat`,partner:`Oyuncu seç`,accept:`Kabul et`,decline:`Vazgeç`,done:`Ödendi`,void:`Kapatıldı`,public:`Ortak`,bridge:`Büyük asma köprü`,projectHint:`Kara projeleri için yol kenarını, köprü için suyu seç.`,details:`Hizmet bedeli tek seferliktir. Bina bağlıyken alıcının tüm bağlı evlerine hizmet verir. Bina satışına altındaki özel arsa da dahildir.`,release:`Hizmetten vazgeç`,released:`Sona erdi`,free:`Ödeme iade edilmez`,plot:`Arsa`,focus:`Göster`,proposed:`Yeni ortak proje`,closed:`Ortak proje kapandı`,refunded:`İptal edildi`,funding:`Katkıya açık`,amount:`Katkı tutarı`,selectFirst:`Gez ile bir kare seç`,single:`Şehirde aynı anda bir proje yürütülür.`,landHelp:`Boş bir kara karesini satın alabilir ve başka bir oyuncuya satabilirsin.`,noVote:`Oylama`,prompt:`Öner`,claimHint:`Özel arsa`,active:`Aktif`,check:`Alanı, katkı tutarını ve proje durumunu kontrol et.`},c4={title:`Mahalleler`,new:`Mahalle çiz`,name:`Mahalle adı`,start:`Sınır çiz`,edit:`Düzenle`,focus:`Göster`,add:`Alan ekle`,trim:`Alan çıkar`,rename:`Adı kaydet`,delete:`Mahalle sil`,sure:`Yalnızca mahalle sınırları silinir. Yapılar korunur.`,yes:`Silmeyi onayla`,back:`Geri`,close:`Kapat`,save:`Onayla`,cancel:`İptal`,finish:`Bitir`,invalid:`Adı ve alanı kontrol et. Mahalleler çakışamaz veya boş kalamaz.`,nameError:`Benzersiz bir mahalle adı gir. En fazla 24 karakter.`,big:`Şehir sınırları içinde tek seferde en fazla 4.096 kare seç.`,first:`İki köşeye dokun veya sürükle`,second:`Karşı köşeyi seç`,cells:`kare`,empty:`İlk mahallene bir ad ver ve haritada sınırlarını çiz.`,hint:`Gelir, günlük vergilerden bakımı düşer. Eğitim ve sağlık yüzdeleri hizmete ulaşan nüfusu gösterir.`,pop:`Nüfus`,happy:`Mutluluk`,idle:`İşsizlik`,income:`Net/gün`,school:`Eğitim`,clinic:`Sağlık`,local:`Mahalle`,retry:`Şehir değişti. Alanı kontrol edip tekrar dene.`,guide:`Alan ekleyip çıkararak sınırları şekillendirebilirsin.`,compare:`Mahalle karşılaştırması`,owner:`Çizen`,emptyStat:`—`,replace:`Yeniden seç`};function l4(e,t){let n=new gc,r=new yl(n,new tl({vertexColors:!0,transparent:!0,side:2,depthTest:!1,depthWrite:!1}));return r.frustumCulled=!1,r.renderOrder=t,r.visible=!1,e.add(r),{mesh:r,draw(e,t){let i=[],a=[],o=o2(e);for(let{color:e,cells:n}of t){let t=new Set(n),r=new U(e);function s(e,t,n,s,c){for(let[l,u]of[[e,n],[t,n],[e,s],[e,s],[t,n],[t,s]])i.push(l,_(l,u,o)+.026,u),a.push(r.r,r.g,r.b,c)}for(let e of n){let{x:n,z:r}=vy(e),i=n-.5,a=n+.5,o=r-.5,c=r+.5;s(i,a,o,c,.23),t.has(n-1+`,`+r)||s(i,i+.068,o,c,.95),t.has(n+1+`,`+r)||s(a-.068,a,o,c,.95),t.has(n+`,`+(r-1))||s(i,a,o,o+.068,.95),t.has(n+`,`+(r+1))||s(i,a,c-.068,c,.95)}}n.dispose(),n.setAttribute(`position`,new nc(i,3)),n.setAttribute(`color`,new nc(a,4)),r.visible=i.length>0}}}var u4=e=>({paid:Object.values(e.paid).reduce((e,t)=>e+t,0),yes:Object.values(e.votes).filter(Boolean).length,need:Math.floor(e.members.length/2)+1});function d4(e,t=`rejected`){if(!e)throw Error(t)}function f4(e,t,n){let r=_2({...e,cash:1/0,peak:1/0},{type:t,at:n,turn:0});return{...r,stamp:r.cells.map(L).join(`|`),cost:ae(t)}}var p4=e=>Number.isSafeInteger(e)&&e>0;function m4(e,t){return{...e,last:void 0,history:e.history?.filter(e=>!e.ids?.some(e=>t.includes(e)))}}function h4(e,t,n){d4(Number.isSafeInteger(e.players[t].cash+n),`amount`),e.players[t].cash+=n}function g4(e,t){for(let[n,r]of Object.entries(t.paid))h4(e,n,r);t.state=`cancelled`}function _4(e,t,n){let r=f4(e.city,n.kind,n.at);return!r.error&&r.stamp===n.site&&r.cells.every(e=>!t.plots[L(e)])?r:null}var v4={low:{ratio:.85,shadow:0,lod:1.15,interval:32},medium:{ratio:1.25,shadow:1024,lod:.85,interval:15},high:{ratio:1.6,shadow:2048,lod:.68,interval:15}},y4=e=>Math.floor((e+.5)/8);function b4(e,t,n){let r=`#206b60`,i=`#fff2d6`,a=`#386582`,o=`#cd5540`,s=`#4b575e`,c=`#e8cc9f`,l=[-1,1],u=(e,r)=>{t(e,.27,r,.1,.45,.1,`#966345`),n(`orb`,e,.63,r,.5,.61,.51,`#52904b`)};if(e===`plaza`||e===`commons`){let a=e===`commons`,o=a?3.95:2.95;t(0,.05,0,o,.05,2.95,a?`#84b84e`:c);for(let e of l){t(0,.087,0,o,.025,.245,i,0,e*.64);for(let n of l)u(e*(o/2-.36),n*1.07),t(.77*e,.15,n*.45,.36,.12,.11,`#975738`),a&&u(e*1.44,n*.41)}if(a){n(`orb`,-.35,.105,0,1.35,.06,1.5,`#50bccc`);for(let e of[-.58,-.32,-.06])t(e,.184,0,.246,.095,.42,`#af7748`);for(let e of l)for(let n of l)t(.94+e*.32,.445,.32*n,.065,.77,.065,i);n(`roof`,.94,1,0,1.36,.42,1.36,r)}else{for(let[e,t,r]of[[.16,1.35,i],[.24,1.2,`#52bbd0`],[.33,.73,i],[.4,.61,`#6ed5e9`],[.51,.29,i]])n(`drum`,0,e,0,t,.13,t,r);n(`orb`,0,.82,0,.44,.49,.44,`#f6bc54`);for(let e=0;e<12;e++)n(`orb`,.495*Math.cos(e*.524),.48,.495*Math.sin(e*.524),.062,.35,.062,`#b0eef3`)}}else if(e===`stadium`){t(0,.069,0,3.92,.07,3.92,r);for(let e=0;e<10;e++)t(0,.12,(e-4.5)*.278,1.79,.03,.278,e%2?`#6ab458`:`#75bf5a`);t(0,.15,0,1.8,.01,.03,i),n(`ring`,0,.15,0,.58,.58,.16,i,Math.PI/2);for(let e of l){t(.89*e,.15,0,.03,.02,2.8,i),t(0,.15,e*1.38,1.8,.02,.03,i),t(0,.28,e*1.36,.58,.255,.055,i);for(let n=0;n<5;n++)t(e*(1.02+.18*n),.2+n*.067,0,.2,.23+n*.15,3.51,n%2?i:r),t(0,.19+n*.044,e*(1.48+.094*n),1.9,.17+n*.1,.1,n%2?o:i);t(e*1.64,1.1,0,.61,.075,3.78,i,e*.16);for(let n of l)t(e*1.8,1.13,n*1.73,.065,1.98,.065,s),t(e*1.8,2.08,n*1.73,.38,.23,.12,`#ffdf95`)}}else if(e===`station`){for(let e of[-1.15,-.42]){for(let n=-12;n<=12;n++)t(n*.195,.085,e,.08,.06,.47,`#996641`);for(let n of l)t(0,.15,e+n*.145,4.92,.08,.05,s)}for(let e of[-1.52,0,1.52])t(e,.45,-1.15,1.45,.54,.53,o),t(e,.53,-1.15,1.47,.19,.55,a),t(e,.75,-1.15,1.46,.09,.53,i);t(0,.52,.64,4.48,.93,1.23,`#dc935f`);for(let e=-4;e<=4;e++)t(e*.477,.49,1.263,.34,.68,.04,a);for(let e of l)t(0,1.1,.64+.32*e,4.71,.13,.79,r,0,0);t(0,.95,.83,1.01,1.86,.97,c),n(`roof`,0,2.09,.83,1.73,.52,1.73,r),n(`drum`,0,1.5,1.35,.56,.09,.56,i,Math.PI/2),t(0,1.59,1.41,.035,.21,.03,s),t(.086,1.5,1.41,.19,.038,.03,s)}else if(e===`airport`){t(0,.07,-1.04,5.9,.065,1.23,s);for(let e=-6;e<=6;e++)t(e*.43,.11,-1.04,.23,.012,.041,i);for(let e of l)for(let n=-3;n<=3;n++)t(e*2.63,.11,-1.04+n*.136,.35,.012,.058,i);t(.55,.43,1,4.21,.8,1.26,a),t(.55,.88,1,4.42,.12,1.45,i);for(let e=-3;e<=4;e++)t(.28+e*.52,.47,1.65,.07,.81,.09,i);n(`drum`,-2.08,1.03,1,.44,2,.44,i),n(`drum`,-2.08,2.02,1,.86,.47,.86,a),n(`drum`,-2.08,2.31,1,.95,.12,.95,o),n(`orb`,0,.37,-1.04,2.45,.41,.44,i),t(-.23,.36,-1.04,.39,.105,1.89,i),t(-.88,.56,-1.04,.37,.49,.092,r,-.33),t(-.89,.4,-1.04,.26,.08,.84,r);for(let e of l)n(`drum`,0,.29,-1.04+e*.53,.17,.44,.17,o,0,Math.PI/2)}}function x4(e,t,n,r){let i=`#985936`,a=`#db9e5c`,o=`#334d51`,s=`#fff1d5`,c=`#b4aca0`,l=`#cb513c`,u=`#4ec4d2`,d=`#ffca50`,f=(e,t,r,i=.055,a=o)=>n(`drum`,e,r/2,t,i,r,i,a),p=(e,t,r,i)=>n(`drum`,0,e,0,t,r,t,i),m=(e,t,r,i,a)=>n(`orb`,e,t,r,i,i,i,a),h=[-1,1];switch(e){case`stop`:t(0,.035,0,.9,.07,.48,c);for(let e of[-.32,.32])f(e,-.13,.68,.045);t(0,.36,-.14,.62,.42,.03,`#9dcacb`),t(0,.7,0,.8,.065,.45,`#218679`),t(0,.21,.04,.61,.055,.16,a);for(let e of[-.24,.24])t(e,.13,.04,.045,.18,.08,o);f(.4,.17,.74,.026),t(.4,.69,.17,.13,.15,.045,u),t(.4,.69,.198,.085,.063,.02,s);return;case`forest`:case`cherry`:case`pine`:case`oak`:case`palm`:{let a=e===`pine`||e===`forest`&&r%2==0,o=.84+r%7*.047;if(f(0,0,o,.115,i),a)for(let e=0;e<3;e++)n(`cone`,0,o*(.58+.27*e),0,.86-.17*e,o*.72,.86-.17*e,[`#1e5a48`,`#317355`,`#529162`][e]);else if(e===`palm`){for(let e=0;e<8;e++){let n=e*Math.PI/4;t(Math.cos(n)*.21,o,-Math.sin(n)*.21,.52,.06,.14,e%2?`#4d964a`:`#72ad51`,-.28,n)}for(let e of h)m(e*.07,o-.11,.07,.14,i)}else{let t=e===`cherry`?[`#ed92a0`,`#ffb5b3`,`#ffd0bc`]:[`#4e8a46`,`#74a944`,`#96c457`];for(let e=0;e<5;e++)m(Math.cos(e*2.4)*.19,o*(.65+e*.095),Math.sin(e*2.4)*.18,.53,t[(r+e)%3])}break}case`flowers`:case`bush`:for(let t=0;t<7;t++){let n=Math.cos(t*2.4)*Math.sqrt(t)*.14,r=Math.sin(t*2.4)*Math.sqrt(t)*.14;m(n,.105,r,e===`flowers`?.21:.31,t%2?`#40864b`:`#719f3b`),e===`flowers`&&m(n,.225,r,.114,[d,`#fe8172`,s,`#bb81d5`][t%4])}break;case`bench`:case`sunbed`:for(let e of h)t(e*.26,.115,0,.046,.23,.32,o),t(e*.26,.29,-.12,.042,.32,.04,o);for(let n=0;n<4;n++){let r=e===`bench`?a:n%2?s:u;t(0,.215,-.09+n*.08,.71,.036,.073,r),n<2&&t(0,.33+n*.09,-.12,.71,.078,.036,r)}break;case`lamp`:p(.09,.15,.18,o),f(0,0,1.03),p(.92,.26,.055,o),p(1.06,.19,.24,`#ffe49a`),n(`roof`,0,1.25,0,.44,.15,.44,o),m(0,1.35,0,.075,d);break;case`bin`:p(.19,.31,.38,`#34685d`),p(.4,.345,.06,o),p(.436,.19,.02,`#172c30`),t(0,.22,.154,.13,.088,.02,s);break;case`sign`:case`flag`:if(f(0,0,1.12),m(0,1.14,0,.084,d),e===`flag`)t(.19,.91,0,.38,.27,.032,l),t(.37,.88,.026,.17,.26,.03,`#e76843`);else for(let e of h)t(e*.065,.81+e*.1,.05,.55,.16,.06,e>0?`#337566`:i),t(e*.15,.81+e*.1,.085,.23,.027,.008,s);break;case`square`:case`fountain`:case`statue`:case`monument`:case`clock`:t(0,.025,0,.99,.065,.99,`#e1ceac`);for(let e of h)for(let n of h)t(.29*e,.062,.29*n,.34,.015,.34,`#c69977`,0,.785);if(e===`square`){p(.075,.45,.03,`#ad765c`),p(.1,.32,.03,s);break}if(e===`fountain`){p(.14,.91,.16,c),p(.225,.81,.034,u),p(.33,.14,.36,s),p(.51,.49,.08,c),p(.56,.43,.028,u);for(let e=0;e<6;e++)t(0,.38,0,.024,.31,.52,`#a4edf1`,0,e*.52);p(.65,.065,.2,u),m(0,.78,0,.13,`#9be1e6`);break}if(t(0,.165,0,.54,.21,.54,c),t(0,.305,0,.43,.1,.43,s),e===`statue`&&(n(`cone`,0,.68,0,.35,.76,.35,`#478377`),m(0,1.03,0,.23,`#488274`),t(.15,.79,0,.32,.07,.08,`#427968`,.6)),e===`monument`&&(t(0,.77,0,.26,.85,.26,c),n(`roof`,0,1.33,0,.37,.28,.37,d),t(0,.57,.14,.18,.18,.02,d)),e===`clock`){t(0,.9,0,.39,1.14,.39,`#b86a48`);for(let e of h)n(`drum`,0,1.25,e*.21,.31,.04,.31,s,Math.PI/2),t(0,1.31,e*.235,.021,.12,.01,o),t(.04,1.25,e*.236,.09,.021,.01,o);n(`roof`,0,1.68,0,.8,.48,.8,`#367068`),m(0,1.95,0,.1,d)}break;case`gazebo`:p(.09,.9,.16,a);for(let e of h)for(let t of h)f(e*.28,t*.28,.82,.06,i);n(`roof`,0,1,0,1.31,.42,1.31,`#417b72`);break;case`play`:for(let e of h)f(.33*e,0,.73,.055,l),t(.135*e,.46,0,.018,.47,.018,o);t(0,.75,0,.82,.062,.065,d),t(0,.22,0,.34,.05,.19,u);break;case`umbrella`:f(0,0,.81,.04,i),n(`cone`,0,.85,0,.94,.29,.94,l),p(.704,.94,.049,s),m(0,1,0,.075,s);break;case`beacon`:for(let e=0;e<6;e++)p(.11+e*.21,.49-e*.04,.215,e%2?s:l);p(1.29,.47,.06,o),p(1.42,.25,.23,d),n(`cone`,0,1.65,0,.48,.24,.48,l);break;case`pier`:for(let e=0;e<10;e++)t(0,.12,-.33+e*.11,.62,.063,.104,e%2?a:`#c48752`);for(let e of h)for(let n=0;n<3;n++)t(.28*e,.02,-.3+n*.47,.066,.65,.066,i);break;case`fence`:for(let e of h)t(0,.245+e*.095,0,1,.065,.045,a);for(let e=-2;e<=2;e++)t(.2*e,.24,0,.094,.48,.061,s);break;case`wall`:for(let e=0;e<3;e++)for(let n=-1;n<=1;n++)t(.33*n,.075+.15*e,0,.319,.143,.22,(n+e)%2?c:`#9e9486`);break;case`path`:t(0,.024,0,1,.055,.55,`#ba9969`);for(let e=-1;e<=1;e++)t(e*.333,.059,0,.308,.035,.48,`#ead9b5`)}}var q=`#fff3da`,S4=`#f8bb4f`,C4=`#367789`,w4=`#284559`,T4=`#cf4938`,E4=`#277961`,e3=`#aa6540`,t3=`#70c9c1`,n3=`#ee8c98`,r3=[-1,1];function i3(e,t,n){let r=e===`university`,i=e===`hospital`,a=r?`#456b61`:i?`#138b92`:`#b6543c`,o=r?`#c47552`:i?`#f1efdf`:`#ebcba2`;t(0,.034,0,3.96,.068,(i?3:4)-.04,r?`#85af62`:`#cfbfaa`);function s(e,i,s,c,l){let u=.2+.38*l;t(e,u/2,i,s,u,c,o),t(e,u,i,s+.06,.11,c+.06,a),t(e,u+.06,i,s-.09,.025,c-.09,`#bcb7a7`);for(let n=0;n<l;n++){let a=.31+n*.38;for(let n of r3){let l=i+n*(c/2+.01),u=e+n*(s/2+.01);t(e,a,l,s-.08,.237,.023,C4),t(u,a,i,.023,.237,c-.1,C4),t(e,a-.13,l,s+.03,.042,.094,q),t(u,a-.13,i,.085,.042,c,q);for(let n=-s/2+.06;n<s/2;n+=r?.245:.29)t(e+n,a,l,.046,.29,.058,r?q:o);for(let e=-c/2+.06;e<c/2;e+=.285)t(u,a,i+e,.058,.29,.046,o)}}if(r)n(`roof`,e,u+.2,i,s*1.49,.37,c*1.49,a);else for(let r of r3)t(e+r*s*.24,u+.145,i-.14,.32,.14,.31,`#ece3cd`),n(`drum`,e+r*s*.24,u+.22,i-.14,.23,.02,.23,w4)}function c(e){for(let r of r3){t(1.23*r,.115,e,.88,.12,.28,q);for(let t=-1;t<=1;t++)n(`orb`,1.23*r+t*.28,.24,e,.29,.25,.26,t?`#498555`:`#799e48`);t(r*.62,.36,e,.035,.62,.035,w4),n(`orb`,r*.62,.7,e,.125,.15,.125,`#ffdf89`)}}if(r){t(0,.077,.37,.64,.025,3.22,`#e4cfa6`),t(0,.081,.3,3.56,.03,.46,`#e4cfa6`),s(0,-1.15,3.52,.94,3);for(let e of r3){s(1.4*e,.18,.74,1.92,2);for(let n=0;n<4;n++)t(e*(.14+n*.215),.68,-.38,.092,1.25,.11,q)}t(0,1.31,-.36,1.88,.135,.63,a),n(`roof`,0,1.55,-.37,2.65,.4,.96,a),t(0,1.87,-1.12,.64,1.04,.63,`#e7b17c`),t(0,2.38,-1.12,.77,.115,.76,q),n(`roof`,0,2.75,-1.12,1.08,.68,1.08,a),n(`orb`,0,3.11,-1.12,.115,.15,.115,S4),n(`drum`,0,2.08,-.79,.44,.04,.44,q,Math.PI/2),n(`ring`,0,2.08,-.76,.46,.46,.22,S4),t(0,2.15,-.747,.025,.16,.024,w4),t(.05,2.06,-.746,.13,.026,.025,w4,-.35);for(let e=0;e<4;e++)t(0,.089+e*.05,-.02-e*.087,1.78,.06,.115,q);n(`drum`,0,.11,1,.96,.12,.96,q),n(`drum`,0,.18,1,.82,.04,.82,t3),n(`drum`,0,.32,1,.13,.29,.13,q),n(`orb`,0,.57,1,.39,.39,.39,S4),c(1.65)}else if(i){s(-.5,-.64,2.54,1.28,5),s(1.2,-.22,1.18,1.89,3),s(-.59,.44,2.34,.86,2),t(-.26,1.46,.045,.76,1.41,.14,a);for(let[e,n]of[[.5,.15],[.15,.5]])t(-.26,1.68,.136,e,n,.046,q);n(`drum`,-.53,2.38,-.6,1.26,.1,1.26,`#446567`),n(`ring`,-.53,2.44,-.6,1.06,1.06,.25,S4,Math.PI/2);for(let e of r3)t(-.53+e*.165,2.45,-.6,.078,.03,.59,q);t(-.53,2.45,-.6,.31,.03,.08,q),t(-.4,.57,1.063,1.34,.105,.49,T4);for(let e of r3)t(-.4+e*.59,.312,1.23,.052,.51,.052,q);for(let e of[.92,1.44]){t(e,.231,1.08,.346,.24,.59,q),t(e,.284,1.347,.33,.114,.085,C4),t(e,.204,1.09,.355,.041,.58,T4),t(e,.377,1.19,.21,.05,.058,`#488cea`);for(let t of r3)for(let r of r3)n(`drum`,e+t*.168,.15,1.08+r*.18,.125,.048,.125,w4,0,Math.PI/2)}}else{s(0,-.35,3.64,2.6,3);for(let e of r3){s(1.35*e,.91,.95,1.04,2);for(let n=0;n<5;n++)t(e*(.95+.18*n),.74,1.46,.09,1.38,.075,[T4,S4,E4,n3,C4][n])}n(`orb`,0,1.37,-.32,2.4,1.06,1.91,`#73b9bf`);for(let e=-2;e<=2;e++)n(`ring`,0,1.37,-.32+e*.31,2.4*Math.sqrt(1-(e*.31/.955)**2),1.09*Math.sqrt(1-(e*.31/.955)**2),.37,q,0,0);n(`drum`,0,.75,.95,1.74,1.39,1.74,`#46899b`);for(let e=0;e<=12;e++){let n=e*Math.PI/12;t(.872*Math.cos(n),.76,.95+.872*Math.sin(n),.034,1.42,.035,q)}for(let e of[.53,1,1.47])n(`drum`,0,e,.95,1.843,.079,1.843,q);t(0,.31,1.821,.48,.44,.053,w4);for(let e of r3)t(.12*e,.31,1.86,.212,.4,.028,t3);t(0,1.72,1.12,.6,.46,.17,T4),n(`ring`,0,1.98,1.12,.33,.35,.36,S4);for(let e of r3)t(e*.176,1.72,1.218,.052,.34,.04,S4);c(1.76)}}function a3(e,t,n,r){let i=t+.26,a=(e,t,n,a,o=0)=>r(`orb`,e,i+t,.15+o,n,n,n,a),o=(e,t,n,a)=>r(`ring`,e,i+t,.15,n,n,n,a),s=(e,t,r,a,o,s=0)=>n(e,i+t,.15,r,a,.052,o,s),c=e=>{s(-.12,0,.022,.52,e3),s(.023,.16,.27,.15,e)};function l(){for(let e of r3)s(e*.117,0,.25,.147,q,.23*e),s(e*.117,-.074,.26,.026,T4,.23*e)}function u(){for(let e of r3)o(e*.151,-.11,.221,w4)}switch(e!==`pool`&&e!==`garden`&&e!==`park`&&(n(0,t+.083,.163,.49,.049,.29,`#ede3cb`),n(0,t+.138,.15,.057,.126,.06,w4)),e){case`ice`:r(`cone`,0,i+.045,.15,.222,.43,.222,`#d48f36`,Math.PI+.35);for(let e=0;e<3;e++)r(`drum`,0,i-.034+e*.074,.176-e*.025,.074+.035*e,.017,.074+.035*e,q,.35);a(0,.26,.238,n3,-.076),a(-.066,.388,.164,q,-.109),a(.018,.464,.061,T4,-.1);break;case`barber`:s(0,.104,.55,.074,S4,-.12);for(let e=-5;e<=5;e++)s(e*.047,-.003-e*.005,.024,e===-5?.33:.2,S4,-.12);for(let e of r3){r(`drum`,e*.342,.69,.37,.054,.41,.054,q);for(let t=0;t<4;t++)r(`drum`,e*.342,.555+t*.09,.37,.057,.043,.057,t%2?T4:C4)}break;case`cafe`:r(`drum`,0,i,.15,.305,.198,.305,q),r(`drum`,0,i+.102,.15,.254,.015,.254,`#6a3926`),r(`drum`,0,i-.113,.15,.433,.04,.433,q),o(.16,.006,.147,q);for(let e of r3)s(e*.052,.212,.016,.104,q,e*.23);break;case`police`:r(`roof`,0,i+.052,.15,.569,.43,.144,`#204480`,Math.PI),s(0,.229,.4,.12,`#204480`),r(`drum`,0,i+.099,.20199999999999999,.303,.041,.303,`#265ba1`,Math.PI/2),r(`ring`,0,i+.1,.23099999999999998,.302,.302,.16,S4);for(let e=0;e<3;e++)n(0,i+.1,.246,.212,.041,.041,S4,e*Math.PI/3);for(let e of r3)n(e*.151,.55,.389,.29,.041,.065,e===1?T4:`#60b5ff`),n(e*.323,.297,.363,.056,.463,.071,`#294b73`);break;case`hotel`:for(let e of r3)for(let t=0;t<4;t++){let r=.543+t*.319;n(-.088,r,e*.369,.467,.031,.074,q),n(-.088,r+.089,e*.402,.467,.088,.014,C4)}n(.33,t*.62,.395,.162,t*.79,.088,`#893648`);for(let e of r3)n(.33+e*.084,t*.62,.399,.012,t*.8,.1,S4);for(let e=-2;e<=2;e++)a(e*.09,0,.082,S4);break;case`market`:u(),s(0,.047,.407,.183,E4),s(-.22,.078,.045,.31,w4,.31);for(let e=-2;e<=2;e++)s(e*.073,.05,.014,.137,q);break;case`pharmacy`:case`clinic`:case`vet`:for(let[t,n]of[[.3,.087],[.087,.3]])s(0,0,t,n,e===`pharmacy`?`#20ae62`:T4);if(e===`vet`){a(.2,.024,.121,e3);for(let e=-1;e<=1;e++)a(.201+.068*e,.12-Math.abs(e)*.039,.055,e3)}e===`clinic`&&o(0,0,.403,q);break;case`dental`:for(let e of r3)a(e*.063,.086,.209,q),r(`cone`,e*.073,i-.061,.15,.123,.27,.121,q,Math.PI,e*.15);break;case`ambulance`:u(),s(0,.069,.48,.202,q),s(.167,.09,.103,.087,C4),s(-.059,.063,.122,.031,T4),s(-.059,.063,.031,.122,T4),s(.1,.202,.086,.055,T4);break;case`flower`:s(0,-.055,.024,.242,E4);for(let e=0;e<6;e++)a(.125*Math.cos(e*1.047),.108+.123*Math.sin(e*1.047),.139,n3);a(0,.106,.135,S4,.051);break;case`book`:l();break;case`library`:for(let e=-3;e<=3;e++)s(e*.063,0,.056,.217+e%3*.038,[E4,T4,S4,C4][e+3&3],e===3?-.18:0);break;case`fashion`:s(0,.02,.236,.29,n3);for(let e of r3)s(e*.134,.092,.127,.117,n3,-e*.54);a(0,.169,.09,q);break;case`tech`:s(0,.04,.42,.26,w4),n(0,i+.04,.18,.373,.202,.014,t3),s(0,-.132,.26,.036,w4);break;case`furniture`:s(0,.03,.459,.223,E4),n(0,i-.055,.24,.413,.092,.213,t3);for(let e of r3)n(e*.212,i,.214,.076,.2,.226,E4);break;case`toy`:a(0,.03,.318,`#c48243`);for(let e of r3)a(e*.13,.143,.127,e3),a(e*.065,.052,.039,w4,.142);a(0,-.012,.105,q,.131);break;case`bakery`:r(`orb`,0,i,.15,.51,.242,.2,`#d78133`);for(let e=-1;e<=1;e++)n(e*.104,i+.037,.235,.026,.126,.043,q,-.43);break;case`pizza`:r(`cone`,0,i,.15,.4,.321,.22,S4,Math.PI),s(0,.142,.429,.062,e3);for(let e=-1;e<=1;e++)a(.084*e,e===0?-.04:.065,.066,T4,.069);break;case`patisserie`:r(`drum`,0,i,.15,.32,.16,.32,n3),r(`drum`,0,i+.106,.15,.227,.101,.227,q),a(0,.197,.09,T4);break;case`burger`:for(let e=0;e<4;e++)r(`drum`,0,i-.093+e*.058,.15,.35,.053,.35,[S4,e3,E4,T4][e]);r(`orb`,0,i+.124,.15,.361,.16,.361,S4);break;case`restaurant`:o(0,0,.326,q);for(let e of r3)s(.216*e,0,.021,.329,S4);for(let e=-1;e<=1;e++)s(-.215+e*.029,.11,.013,.11,S4);a(.215,.102,.081,S4);break;case`bike`:u();for(let e of r3)s(e*.076,-.052,.19,.026,T4,e*-.72);s(.136,0,.024,.247,w4,.2),s(0,.015,.279,.026,T4);break;case`gym`:s(0,0,.48,.043,w4);for(let e of r3)s(.167*e,0,.073,.26,w4),s(.229*e,0,.043,.176,C4);break;case`cinema`:s(0,0,.466,.226,w4),s(0,.148,.452,.062,q,.19);for(let e=-2;e<=2;e++)s(e*.084,.068,.04,.051,q,-.31);for(let e=-4;e<=4;e++)r(`orb`,e*.091,.486,.37,.031,.046,.032,S4);break;case`bank`:case`fund`:if(r(`drum`,0,i,.15,.32,.08,.32,S4,Math.PI/2),o(0,0,.34,q),e===`fund`)for(let e=0;e<3;e++)r(`drum`,-.2,i-.108+e*.047,.15,.143,.039,.143,S4);else n(0,i,.201,.054,.239,.032,q);break;case`office`:for(let e=-1;e<=1;e++)s(e*.104,.01+e*.065,.087,.289+e*.132,t3);for(let e of r3)n(.35*e,t/2,.35,.027,t,.06,q);break;case`fire`:r(`cone`,0,i,.15,.322,.361,.26,T4,0,-.15),a(0,-.055,.165,S4,.074);for(let e=0;e<6;e++)n(-.315,.14+e*.105,.371,.104,.016,.033,q);break;case`guard`:c(`#314e91`),a(.013,.16,.085,S4,.033);break;case`rescue`:o(0,0,.354,T4);for(let e of r3)s(e*.171,0,.055,.08,q),s(0,e*.171,.08,.055,q);break;case`nursery`:for(let e=-1;e<=1;e++)s(e*.139,-.049,.122,.133,[T4,S4,t3][e+1]),r(`roof`,e*.139,i+.069,.15,.177,.105,.153,T4);break;case`school`:o(0,0,.302,q),s(.008,.06,.017,.145,w4),s(.053,.005,.12,.024,w4);break;case`middle`:l(),s(0,.147,.309,.037,S4,.65);break;case`high`:a(0,.042,.244,t3),o(0,.045,.31,S4),s(0,.025,.418,.017,q,.38);break;case`museum`:r(`roof`,0,i+.097,.15,.837,.263,.437,`#dbc29d`);for(let e=-2;e<=2;e++)s(e*.091,-.052,.047,.225,q);break;case`theatre`:for(let e of r3){a(.093*e,.01,.201,e===1?q:T4);for(let t of r3)a(.093*e+.037*t,.043,.025,w4,.093)}break;case`sports`:a(0,.02,.327,`#ea8439`),o(0,.02,.337,w4),n(0,i+.02,.311,.281,.014,.014,w4);break;case`pool`:for(let e of r3)n(e*.205,.18,-.38,.069,.14,.067,C4),n(e*.205,.262,-.33,.101,.028,.232,q);break;case`garden`:for(let e=-3;e<=3;e++)r(`orb`,e*.117,.19,.406,.105,.123,.091,e%2?n3:S4);break;case`park`:r(`drum`,0,.12,0,.334,.065,.334,q),r(`drum`,0,.156,0,.291,.021,.291,t3),r(`orb`,0,.245,0,.083,.182,.083,t3)}}function o3(e,t,n,r,i,a){let o=r/2+.046;function s(e,t,n,r){i(e,t,o,n,.031,.167,q),i(e,t+.104,o+.078,n,.023,.023,r);for(let a=-2;a<=2;a++)i(e+a*n*.218,t+.056,o+.078,.012,.109,.013,r)}function c(e,t,n,r){a(`drum`,e,t,n,.084,.069,.085,e3),a(`orb`,e,t+.068,n,.12,.112,.118,r)}switch(e){case`house`:i(-.211,.174,.392,.238,.06,.059,e3);for(let e=-1;e<=1;e++)a(`orb`,-.211+e*.075,.223,.398,.066,.066,.066,e?n3:S4);break;case`cabin`:for(let e=0;e<3;e++)a(`drum`,-.222,.114+e*.069,.319,.079,.254,.078,e3,0,Math.PI/2);break;case`bungalow`:for(let e of[-.24,.24])i(e,.217,.392,.039,.348,.033,q);i(0,.393,.37,.65,.031,.182,E4);break;case`stone`:for(let e=0;e<7;e++){let t=e*Math.PI/6;i(.109*Math.cos(t),.287+.109*Math.sin(t),.38,.052,.063,.062,`#a48f79`,t)}break;case`family`:s(0,.425,.63,e3),c(.25,.48,.39,E4);break;case`duplex`:for(let e of[-.176,.176])i(e,.204,.363,.113,.236,.037,e>0?E4:e3),i(e,.347,.398,.165,.028,.139,q);break;case`terrace`:for(let e of[-.31,0,.31])i(e,.22,.344,.115,.269,.026,e3),i(e,.363,.372,.18,.033,.096,E4),i(e,.566,.321,.18,.22,.022,C4);break;case`villa`:for(let e=-3;e<=3;e++)i(e*.084,.428,.37,.024,.041,.201,e3);for(let e of[-.25,.25])i(e,.229,.448,.029,.39,.033,e3);break;case`mansion`:for(let e=-2;e<=2;e++)a(`drum`,e*.123,.452,.39,.055,.775,.057,q);a(`roof`,0,.922,.381,1.013,.224,.293,q);break;case`chalet`:s(0,.403,n,e3);for(let e of[-.17,.17])i(e,.305,.383,.029,.47,.021,T4,e);break;case`loft`:for(let e=-2;e<=2;e++)i(e*.144,t/2,.367,.024,t,.047,e3);i(0,t+.086,0,.45,.153,.283,C4);break;case`flats`:for(let e=.413;e<t-.18;e+=.335)s(.21,e,.32,w4);break;case`studio`:for(let e=0;e<3;e++)s(e%2?.163:-.163,.41+e*.335,.323,E4);break;case`residence`:for(let e=-2;e<=2;e++)c(e*.136,t+.091,.24,E4);i(0,t+.296,.22,.716,.028,.169,e3);for(let e of r3)i(e*.328,t+.17,.22,.02,.262,.025,e3);break;case`tower`:i(0,t/2,.364,.166,t,.039,C4),a(`drum`,.18,t+.37,-.09,.024,.47,.028,w4),a(`orb`,.18,t+.61,-.09,.057,.065,.057,T4)}}var s3;function c3(e,t,n,r){let i=`#fff1cd`,a=`#935637`,o=`#b24533`,s=`#499246`,c=`#f4bd46`,l=`#305b69`,u=(e,n,r,o,s,c,u)=>{t(e,o/2+.04,n,r,o,s,c);for(let i of[-1,1])t(e+i*r*.255,o+.119,n,r*.57,.06,s+.055,u,-i*.46);t(e,.18,n+s/2,.112,.28,.02,a);for(let a of[-1,1])t(e+a*r*.31,o*.62,n+s/2,.065,.14,.02,l),t(e+a*r*.31,o*.62-.075,n+s/2,.08,.025,.033,i)},d=(r,i)=>{if(t(r,.21,i,.035,.34,.05,a),e===`timber`)for(let e=0;e<3;e++)n(`cone`,r,.4+e*.17,i,.23-e*.04,.5,.33-e*.05,`#286349`);else{n(`orb`,r,.4,i,.21,.4,.28,s);for(let e of[-1,1])n(`orb`,r+.049*e,.39+.05*e,i+.106,.045,.07,.06,`#ff7230`)}},f=[`pasture`,`orchard`,`wheat`,`cotton`,`timber`].includes(e);if(t(0,.047,0,.976,.032,.96,f?`#93b756`:`#d8c8ac`),f){u(-.278,-.22,.32,.4,.35,o,`#664238`);for(let e of[-.44,.455]){for(let n=0;n<7;n++)t(-.435+n*.145,.14,e,.018,.19,.022,i);t(0,.175,e,.9,.04,.016,i)}if(e===`wheat`||e===`cotton`)for(let a=0;a<6;a++){let o=-.4+a*.156,l=a<3?.335:.76,u=a<3?.23:0;if(t(o,.09,u,.139,.06,l,`#a5673e`),t(o,.151,u,.105,.12,l-.03,e===`cotton`?s:`#ce8b25`),!r)for(let t=0;t<Math.floor(l*10);t++)n(`orb`,o,.224,u-l/2+.085+t*.098,.09,.116,.096,e===`cotton`?i:c)}else if(e===`pasture`)for(let[e,n]of[[.18,-.21],[.3,.23],[-.18,.22]]){t(e,.216,n,.2,.17,.115,i),t(e,.245,n,.065,.115,.121,`#332e27`),t(e-.094,.295,n,.086,.118,.12,`#332e27`),t(e-.135,.254,n,.05,.05,.11,`#e49685`);for(let r of[-1,1])for(let i of[-1,1])t(e+r*.062,.115,n+i*.035,.028,.119,.025,a)}else{for(let e of[.07,.31])for(let t of[-.29,.03,.316])d(e,t);for(let t of[-.34,-.21])for(let r=0;r<3;r++)n(`drum`,t,.12+r*.097,.205,.077,.33,.104,e===`timber`?a:c,Math.PI/2)}return}if(e===`mill`){t(0,.06,0,.94,.05,.94,`#94b765`),t(0,.09,.33,.18,.02,.32,`#e4ca93`),n(`drum`,0,.53,-.05,.46,1,.46,i);for(let e of[.14,.66,1.01])n(`drum`,0,e,-.05,.475,.046,.475,a);for(let e of[-1,1]){t(.23*e,.5,-.05,.02,.18,.08,l),t(.23*e,.39,-.05,.04,.03,.11,i),t(0,.49,.177*e-.05,.085,.16,.1,l);for(let t=0;t<2;t++)n(`drum`,.328*e,.178,t*.156+.124,.13,.184,.13,c)}n(`cone`,0,1.19,-.05,.6,.4,.6,o),t(0,.25,.178,.12,.36,.04,a);for(let e=0;e<4;e++){let n=.45+e*Math.PI/2;t(Math.cos(n)*.22,.88+Math.sin(n)*.44,.24,.49,.06,.034,a,n),t(Math.cos(n)*.31,.88+Math.sin(n)*.62,.23,.26,.155,.025,c,n)}n(`drum`,0,.88,.27,.09,.1,.1,o,Math.PI/2);return}let p=e===`juice`?`#e48f38`:e===`dairy`?`#6ea5b4`:e===`textile`?`#b77283`:`#8f5940`;u(-.15,-.108,.55,.56,.56,i,p);for(let r=0;r<3;r++){let s=-.32+r*.17;if(e===`textile`){n(`drum`,s,.215,.31,.12,.28,.16,[o,l,c][r]);for(let e of[.09,.35])n(`drum`,s,e,.31,.14,.035,.19,a)}else if(e===`sawmill`)for(let e=0;e<3;e++)t(s,.1+e*.082,.31,.154,.063,.18,e===1?a:`#ce9659`);else{t(s,.135,.32,.14,.15,.17,a);for(let t of[-1,1])n(`orb`,s+t*.027,.223,.32,.068,.11,.103,e===`juice`?`#ff9025`:i)}}for(let e of[-.24,.11])n(`drum`,.313,.395,e,.217,.67,.31,`#90a9a7`),n(`orb`,.313,.73,e,.213,.17,.31,i),n(`drum`,.313,.51,e,.221,.14,.315,p);if(e===`sawmill`&&n(`ring`,.31,.39,.32,.26,.72,.15,l),e===`juice`&&d(.34,.326),e===`dairy`)for(let e of[-1,1])t(-.15,.77,.182,.067,.23,.055,`#4183aa`,e*Math.PI/2*(e+1)/2)}var l3=new ad(.5,0),u3={orb:new ad(.5,1),ring:new gd(.45,.05,6,20),drum:new nd(.5,.5,1,16),cone:new rd(.5,1,14),roof:new rd(.5,1,4).rotateY(Math.PI/4)},d3=new td,f3=new Map;function p3(e,t){let n=Math.ceil(e*8),r=Math.ceil(t*8),i=n*100+r;return f3.has(i)||f3.set(i,new td(1,1,1,n,1,r)),f3.get(i)}function m3(e,t=!1,n=!1){let r=new Ed({transparent:t,opacity:t?.78:1,depthTest:n||!t,depthWrite:!t}),i=r.clone();i.vertexColors=!0;let a,o=t?null:function(e){let t=[...Object.keys(x.services).filter(e=>!ie(e)),...Object.keys(x.shops)],n=new yl(new gc,s3??=function(){let e=[...Object.keys(x.services).filter(e=>!ie(e)),...Object.keys(x.shops)],t=document.createElement(`canvas`);t.width=1024,t.height=512;let n=t.getContext(`2d`);n.textAlign=`center`,n.textBaseline=`middle`,n.fillStyle=`#fff8de`,n.font=`bold 28px system-ui`,e.forEach((e,t)=>n.fillText(G[e].toLocaleUpperCase(`tr-TR`),t%4*256+128,Math.floor(t/4)*40+20,242)),`HOTEL`.split(``).forEach((e,t)=>n.fillText(e,32+t*48,484));let r=new wu(t);return r.colorSpace=hr,new tl({map:r,alphaTest:.3,transparent:!0,depthWrite:!1})}());e.add(n);let r=[],i=[];return{add:function(e,n,a=!1){let o=t.indexOf(e);function s(e,t,a,s,c,l,u=-1){for(let[d,f]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){let p=new H(e+(d-.5)*l*s,t+(f-.5)*c,a).applyMatrix4(n);r.push(p.x,p.y,p.z),u<0?i.push((o%4+d)*.25,1-(Math.floor(o/4)+1-f)*40/512):i.push((32+u*48+(d-.5)*36)/1024,1-(484+(.5-f)*38)/512)}}if(a)e===`mall`&&s(0,.76,1.835,.915,.218,1),e===`hospital`&&s(-.4,.57,1.314,1.03,.138,1),e===`university`&&s(0,1.31,-.036,1.36,.163,1);else{for(let e of[1,-1])s(0,.475,.383*e,.702,.11,e);if(e===`hotel`)for(let e=0;e<5;e++)s(.33,1.753-e*.275,.442,.132,.222,1,e)}},finish:function(){n.geometry.dispose(),n.geometry=new gc,n.geometry.setAttribute(`position`,new nc(r,3)),n.geometry.setAttribute(`uv`,new nc(i,2)),n.visible=r.length>0,r=[],i=[]}}}(e),s=[];return(c,l,u=!1,d=[],f=!1,p)=>{a&&=(e.remove(a),a.geometry.dispose(),void 0);let m=[],h=[],_=[],v=[],y=[],b={orb:y,ring:[],drum:[],cone:[],roof:[]},x=u?`#fa3841`:`#24ee84`;for(let e of l??Object.values(c)){let r=`deck`in e&&e.deck?e:c[L(e)],i=r?.deck,a=r?.axis===`z`?1:r?.kind===`decor`?r.turn:r&&w(r.kind)?r.plot?r.turn:le(c,r,r.turn):0,s=!1,l=(e,t)=>s?Math.max(0,g(e,t,d)):av(i,e,t,d),C=l(e.x,e.z),O=r?sd(r):e,[k,A]=r?.plot&&w(r.kind)?oa[r.kind]:[1,1],j=r&&w(r.kind)?md(r).flatMap(e=>[-.49,0,.49].flatMap(t=>[-.49,0,.49].map(n=>l(e.x+t,e.z+n)))):[C],M=Math.max(...j),N=new sa().makeRotationY(a*Math.PI/2).setPosition(O.x,r?.kind===`bridge`?0:M,O.z),P=(e,n,r,i,a,o,s,c,l=0,u=0)=>{if(f&&(e===`ring`||Math.max(a,o,s)<.18))return;let d=new sa().makeRotationFromEuler(new _a(l,0,u)).scale(new H(a,o,s)).setPosition(n,r,i).premultiply(N);b[e].push([d,t?x:c])},ee=r?.kind===`road`&&(!!i?.tunnel||[0,-.5,.5].some(t=>[0,-.5,.5].some(n=>l(e.x+t,e.z+n)>0)));function F(e,n,i,a,o,s,c,u=0,d=0){if(f&&r&&w(r.kind)&&Math.max(a*o,o*s,a*s)<.009)return;let p=new sa().makeRotationY(d).multiply(new sa().makeRotationZ(u)).scale(new H(a,o,s)).setPosition(e,n,i);if(p.premultiply(N),!ee){v.push([p,t?x:c]);return}let g=p3(a,s),y=g.attributes.position,b=m.length/3,S=new U(t?x:c),T=new H;for(let e=0;e<y.count;e++)T.fromBufferAttribute(y,e).applyMatrix4(p),m.push(T.x,T.y-C+l(T.x,T.z),T.z),h.push(S.r,S.g,S.b);for(let e of g.index.array)_.push(e+b)}if(n&&r)r.kind===`bridge`?F(0,.066,0,1,.006,.72,`#23ea89`):iy(r,c,(e,t,n,r,i,a,o,s,c)=>{(o===`#535a60`||o===`#268f94`||o===`#dbb68a`)&&F(e,.057,n,r,.005,a,o,s,c)});else if(t&&(u||r?.kind!==`road`)&&F(0,.04,0,k-.03,.05,A-.03,x),!(!r||u&&r.kind!==`house`)){if(r.kind===`decor`&&r.decor)x4(r.decor,F,P,Math.abs(e.x*31+e.z*17));else{if(w(r.kind)){let e=M-Math.min(...j)+.25;if(F(0,-e/2,0,k-.052,e+.046,A-.052,`#96816c`),F(0,.008,0,k-.027,.054,A-.027,`#d3c4ae`),r.plot&&(r.kind===`mall`||r.kind===`hospital`||r.kind===`university`)){i3(r.kind,F,P),f||o?.add(r.kind,N,!0);continue}if(r.kind===`parking`){r.plot||N.scale(new H(.5,1,.5)),F(0,.045,0,1.91,.034,1.91,`#586571`);for(let e of[-1,1]){F(e*.91,.113,0,.07,.115,1.88,`#e6dac1`),F(e*.65,.105,-.88,.48,.1,.11,`#60954c`);for(let t=0;t<6;t++){let n=-.78+t*.315;F(e*.6,.064,n,.51,.006,.016,`#fff2ca`),t===5||t===(e===1?1:3)||t===4&&e===-1||(F(e*.6,.121,n+.155,.373,.102,.186,[`#ffc15c`,`#488ab3`,`#fff5d9`,`#d45543`,`#87c6a3`][e===1?t:4-t]),F(e*.61,.193,n+.155,.213,.064,.162,`#28475b`),F(e*.61,.23,n+.155,.144,.019,.166,`#edf4e8`))}}F(-.42,.24,.87,.034,.38,.034,`#334456`),F(-.42,.474,.87,.253,.259,.036,`#2264af`);for(let[e,t,n,r]of[[-.055,0,.03,.18],[0,.078,.126,.03],[.051,.039,.029,.09],[0,0,.126,.028]])F(-.42+e,.474+t,.892,n,r,.01,`#fffefa`);F(.32,.16,.89,.085,.22,.09,`#ffc44d`);for(let e=0;e<6;e++)F(.265-e*.09,.247,.89,.09,.032,.033,e%2?`#fff5da`:`#e15542`);continue}if(ie(r.kind)){b4(r.kind,F,P);continue}N.scale(new H(k,1,A))}if(r.kind===`road`){if(iy(r,c,F),!t&&r.road===`grove`){let t=ey(c,r),n=t.some(e=>e.x!==r.x),i=t.some(e=>e.z!==r.z);if(!(n&&i)){let t=i||!n&&(r.dir??0)%2==1;for(let n of[-1,1]){let r=t?.429*n:0,i=t?0:.429*n,a=l(e.x+r,e.z+i)-C,o=[`#59985f`,`#7da957`,`#95b653`,`#4f9270`][Math.abs(e.x*3+e.z*5+n)%4];F(r,.046,i,t?.124:.32,.075,t?.32:.124,`#789a51`),F(r,.194,i,.04,.31,.04,`#84552f`),P(`orb`,r,a+.398,i,.303,.368,.303,o),f||P(`orb`,r+.02,a+.508,i,.215,.202,.216,`#9bc866`)}}}if(i){let t=i.start.x===i.end.x;if(i.tunnel){ov(r)&&(s=!0,nv(F,t,(t?e.z-i.start.z:e.x-i.start.x)===1?1:-1));continue}let n=(e,n,r,i,a,o,s)=>t?F(r,n,e,o,a,i,s):F(e,n,r,i,a,o,s),a=iv(i,e.x,e.z);n(0,-.065,0,1,.076,.74,`#92999c`);for(let e of[-1,1]){n(0,-.045,e*.365,1,.083,.045,`#466567`),n(0,.155,e*.347,1,.026,.032,`#f8d699`);for(let t of[-.35,0,.35])n(t,.115,e*.347,.026,.09,.026,`#53656b`)}if(!c[L(e)]&&a>.35){n(0,-.136,0,.24,.09,.67,`#b8b6aa`);for(let e of[-1,1])n(0,-a/2-.06,e*.205,.16,a-.09,.125,`#d6d3c6`),n(0,-a+.01,e*.205,.28,.09,.23,`#899494`)}}if(e.x===I.x&&e.z===I.z){for(let e of[-.43,.43])F(0,.345,e,.032,.69,.04,`#394845`);F(0,.69,0,.075,.24,.91,`#faf6dc`),F(0,.69,0,.087,.2,.86,`#126755`);for(let e of[-.2,.2])F(0,.69,e,.1,.12,.035,`#fff9df`)}}else if(r.kind===`bridge`){let t=t=>{let n=0;for(;;){let i=c[L({x:e.x+(a?0:(n+1)*t),z:e.z-(a?(n+1)*t:0)})];if(i?.kind!==`bridge`||i.axis!==r.axis)return n;n++}},n=t(-1),i=n+1+t(1),o=i===1?.2:.5;r.shared&&N.scale(new H(1,1.5,1.1));let s=r.shared?`#217a7a`:`#bc4938`,l=`#ffebbd`,u=`#384954`;F(0,.005,0,1,.09,.86,u),F(0,.052,0,1,.012,.72,`#626568`);for(let e of[-.25,.25])F(e,.061,0,.26,.006,.022,l);let d=e=>{let t=Math.min(e,i-e);return t<o?.18+.98*t/o:.4+.76*((2*e-i)/(i-2*o))**2};for(let e of[-.4,.4]){F(0,.068,e,1,.05,.1,l),F(0,.17,e,1,.032,.036,s);for(let t=0;t<10;t++){let r=t/10,i=d(n+r),a=d(n+r+.1);F(r-.45,(i+a)/2,e,Math.hypot(.1,a-i)+.01,.032,.032,s,Math.atan2(a-i,.1)),t%2==1&&F(r-.5,(i+.09)/2,e,.015,i-.09,.015,u)}}for(let e of[o,i-o]){let t=e-n-.5;if(!(Math.abs(t)>.49)){for(let e of[-.4,.4])F(t,-.16,e,.2,.38,.19,`#a7957d`),F(t,.59,e,.11,1.26,.1,s),F(t,1.24,e,.13,.05,.12,l);if(r.shared){F(t,1.32,0,.16,.08,1.02,`#edb745`);for(let e of[-1,1])F(t,1.413,.4*e,.095,.144,.095,`#fff0ac`)}for(let e of[.88,1.11])F(t,e,0,.1,.075,.8,s)}}}else if(r.kind===`park`){a3(r.kind,0,F,P),F(0,.04,0,.96,.08,.96,`#78bc54`),F(0,.09,0,.2,.03,.94,`#f4d594`);for(let e of[-1,1]){F(.28*e,.31,-.19,.09,.5,.09,`#955632`);let n=e===1?`#f3967b`:`#499758`;for(let r of[-1,0,1]){let i=r===0?.395:.27;y.push([new sa().makeScale(i,i*1.2,i).setPosition(.28*e+r*.093,.58-Math.abs(r)*.095,-.21+r*.077).premultiply(N),t?x:n])}for(let t of[-1,1])F(.28*e+.11*t,.135,.26,.025,.11,.092,`#604534`);for(let t=0;t<3;t++)F(.28*e,.19,.21+t*.045,.31,.025,.039,`#bb7948`);F(.28*e,.264,.2,.31,.093,.022,`#965132`);for(let n=0;n<4;n++)y.push([new sa().makeScale(.083,.078,.085).setPosition(.17*e+n*e*.08,.117,.42).premultiply(N),t?x:n%2?`#ffbc44`:`#fff3db`])}}else if(S(r.kind))c3(r.kind,F,P,f);else if(T(r.kind)||D(r.kind)){let e=gy(r.kind,F);f||a3(r.kind,e,F,P),[`pool`,`garden`,`fire`,`guard`,`police`,`rescue`].includes(r.kind)||f||o?.add(r.kind,N)}else if(E(r.kind)){let e=r.kind,[t,n,i,a]=hy[e],o=[`flats`,`residence`,`tower`,`studio`,`loft`].includes(e),s=t>=2,c=t+(o?r.level-1:+(r.level===3||t===1&&r.level>1)),l=[`#ffe9c7`,`#a7c3ba`,`#efe3cb`,`#af7846`,`#f5e7cf`,`#a09d92`,`#c67e5f`,`#ddb792`,`#faf6e9`,`#ead4ae`,`#ae6f53`,`#b7b9aa`,`#e9e1c9`,`#8caebb`,`#bc895b`][a],u=[`#ad4932`,`#40616e`,`#89513d`,`#5c473d`,`#8e6448`,`#684e46`][a%6];if(f){let e=c*.335+.07;F(0,e/2,0,n,e,i,l);for(let e of[-1,1])for(let t=0;t<c;t++){let r=.25+t*.335;for(let t of[-1,1])F(t*n*.29,r,e*(i/2+.006),.14,.16,.02,`#405f6b`);F(e*(n/2+.005),r,0,.018,.14,i*.52,`#547681`)}if(F(0,.17,i/2+.014,.125,.27,.025,`#715043`),o)F(0,e,0,n+.07,.08,i+.07,u);else{let t=n/2+.05,r=Math.atan2(.24,t);for(let n of[-1,1])F(n*t/2,e+.12,0,Math.hypot(t,.24)+.02,.065,i+.12,u,-n*r);F(0,e+.045,0,n*.64,.12,i,l),F(-.18,e+.19,-.12,.095,.3,.105,`#aa6549`)}continue}if([`cabin`,`chalet`,`stone`].includes(e))for(let e=0;e<5*t;e++)F(0,.12+e*.064,i/2+.004,n,.014,.016,`#78553c`),F(n/2+.004,.12+e*.064,0,.016,.014,i,`#78553c`);(e===`villa`||e===`bungalow`)&&F(0,.064,-.367,.631,.015,.14,`#40b3c5`),(e===`terrace`||e===`duplex`)&&F(0,.35,i/2+.007,.046,.69,.02,`#ffead2`);let d=c*.335+.07;o3(e,d,n,i,F,P);let m=p?.get(r)?.happy??0;if(!f&&m>=50){for(let e of[-1,1]){F(e*.31,.09,.405,.22,.09,.095,`#43865a`);for(let t=-1;t<=1;t++)F(e*.31+t*.068,.15,.405,.046,.046,.045,t===0?`#ffcc48`:`#ff7891`)}if(m>=70&&c>1){F(0,.422,i/2+.05,n*.73,.036,.145,`#fff0ca`),F(0,.532,i/2+.116,n*.73,.021,.018,`#36625c`);for(let e=-3;e<=3;e++)F(e*n*.11,.478,i/2+.116,.013,.118,.015,`#36625c`)}}F(0,.027,0,.94,.05,.91,`#c8b99b`),F(0,.075,0,n+.04,.11,i+.04,`#a08b75`),F(0,d/2+.05,0,n,d-.1,i,l);let h=`#365461`,g=`#fff3d8`;for(let e of[-1,1]){let t=e*(i/2+.009);for(let i=0;i<c;i++){let a=.25+i*.335;for(let i of[-1,1]){let c=i*n*.303;if(F(c,a,t,.154,.194,.023,g),F(c,a,t+e*.015,.126,.162,.012,h),F(c,a,t+e*.023,.012,.164,.009,g),F(c,a-.103,t,.18,.021,.08,`#d3c1a2`),(s||r.level>1)&&!o)for(let e of[-1,1])F(c+.096*e,a,t,.032,.19,.024,u);let l=e*(n/2+.005);F(l,a,i*.145,.026,.18,.13,g),F(l+.014*e,a,i*.145,.012,.15,.104,h)}if(i>0&&(F(0,a,t,.126,.2,.03,h),o||r.level===3||s)){F(0,a-.13,t+e*.045,n*.86,.034,.134,g),F(0,a-.032,t+e*.104,n*.86,.015,.015,`#47565a`);for(let r=-3;r<=3;r++)F(r*n*.138,a-.084,t+e*.104,.012,.106,.014,`#47565a`)}}F(e*(n/2-.018),d/2,i/2+.006,.026,d,.025,g),o||(F(e*.29,.116,.4,.23,.126,.112,`#488052`),F(e*.27,.187,.4,.08,.036,.07,r.level>1?`#ff9b76`:`#93b951`))}if(F(0,.211,i/2+.015,.132,.26,.037,`#74432c`),F(0,.255,i/2+.036,.079,.115,.01,`#9bc2c7`),F(0,.071,i/2+.079,.22,.061,.12,`#e2d6bf`),F(0,.357,i/2+.05,.22,.027,.125,u),o){F(0,d,0,n+.065,.045,i+.065,g),F(0,d+.035,0,n,.04,i,`#697577`),F(.18,d+.115,-.09,.257,.15,.29,l);for(let e=-1;e<2;e++)F(-.166,d+.075,e*.15,.23,.034,.123,`#304f66`)}else{let t=e===`chalet`?.85:e===`bungalow`?.28:.55,a=n/2+.062,o=a*Math.tan(t);for(let e=0;e<12;e++)F(0,d+e*o/12,0,n*(1-e/12),o/12+.006,i,l);for(let e of[-1,1])F(e*a/2,d+o/2,0,a/Math.cos(t)+.018,.052,i+.134,u,-e*t),F(e*a,d-.016,0,.032,.039,i+.133,`#66483e`);if(F(0,d+o+.019,0,.051,.042,i+.16,`#733f32`),F(-.19,d+o-.025,-.134,.09,.294,.108,`#aa6549`),F(-.19,d+o+.125,-.134,.113,.033,.14,`#66483e`),r.level>1||s)for(let e=0;e<(r.level===3?3:2);e++)F(a*.48,d+o*.52+.04,-.19+e*.195,.244,.02,.181,`#335570`,-t)}}}}}for(let t of s)e.remove(t),t.dispose();s.length=0;function C(n,i){if(!i.length)return;let a=new ru(n,r,i.length);i.forEach(([e,t],n)=>{a.setMatrixAt(n,e),a.setColorAt(n,new U(t))}),a.castShadow=a.receiveShadow=!t,a.renderOrder=t?10:0,e.add(a),s.push(a)}if(m.length){let n=new gc;n.setAttribute(`position`,new nc(m,3)),n.setAttribute(`color`,new nc(h,3)),n.setIndex(_),n.computeVertexNormals(),a=new yl(n,i),a.castShadow=a.receiveShadow=!t,a.renderOrder=t?10:0,e.add(a)}o?.finish(),C(d3,v);for(let e of Object.keys(b))C(f&&e===`orb`?l3:u3[e],b[e])}}function h3(e){return e>=70?2:+(e>=50)}function g3(e){if(!e)throw Error(`invalid`)}var _3=(e,t=0,n=2**53-1)=>Number.isSafeInteger(e)&&e>=t&&e<=n,v3=e=>_3(e.x,-1e6,1e6)&&_3(e.z,-1e6,1e6);function y3(e){g3(e.length<=8388608);let{format:t,version:n,title:r,city:i,camera:a}=JSON.parse(e);g3(t===`ciykent`&&n===1&&r&&bv(r)===r),g3(_3(i.seed,0,0xffffffff)&&_3(i.cash)&&_3(i.day,1)&&_3(i.peak)&&_3(i.purchased)&&typeof i.rate==`string`&&Object.hasOwn(x.rates,i.rate)),g3(typeof i.board==`object`&&!Array.isArray(i.board)&&Array.isArray(i.cuts));let o={...i2(i.seed),cash:i.cash,day:i.day,rate:i.rate,peak:i.peak,purchased:i.purchased,districts:!!i.districts,jobs:!0,production:!0,routes:!!i.routes};for(let e of[`west`,`east`,`north`,`south`])g3(_3(i.sides[e],14,1e6)),o.sides[e]=i.sides[e];i.wards!==void 0&&(g3(Array.isArray(i.wards)&&Sy(o,i.wards)),o.wards=i.wards.map(({id:e,name:t,color:n,cells:r})=>({id:e,name:t,color:n,cells:r,owner:`local`})),o.wardSerial=o.wards.reduce((e,t)=>Math.max(e,t.id),0)),o.cuts=i.cuts.map(e=>(g3(v3(e)&&t2(o,e)),e.sculpt===void 0?{x:e.x,z:e.z}:(g3(typeof e.sculpt==`string`&&Object.hasOwn(P,e.sculpt)&&typeof e.target==`number`&&e.target>=0&&e.target<=4),{x:e.x,z:e.z,sculpt:e.sculpt,target:e.target})));let s=new Set;o.board={};for(let[e,t]of Object.entries(i.board)){if(g3(v3(t)&&L(t)===e&&typeof t.kind==`string`&&(w(t.kind)||t.kind===`decor`&&typeof t.decor==`string`&&Object.hasOwn(N,t.decor)&&t.paid===N[t.decor]||t.kind===`road`||t.kind===`bridge`)),g3(_3(t.turn,0,3)&&(t.family===void 0||_3(t.family,0,0xffffffff))&&(t.arrived===void 0||_3(t.arrived))&&_3(t.level,1,3)&&_3(t.progress)&&t.owner===void 0),g3(t.paid===void 0||_3(t.paid,0,1e6)),g3(t.road===void 0||typeof t.road==`string`&&Object.hasOwn(O,t.road)),g3(t.dir===void 0||_3(t.dir,0,3)),g3(t.axis===void 0||t.axis===`x`||t.axis===`z`),g3(t.round===void 0||typeof t.round==`boolean`),g3(t.ports===void 0||Array.isArray(t.ports)&&t.ports.length<=8&&t.ports.every(e=>typeof e==`string`&&/^-?\d+,-?\d+$/.test(e))),t.names!==void 0&&g3(!Array.isArray(t.names)&&typeof t.names==`object`&&Object.entries(t.names).every(([e,t])=>[`x`,`z`,`place`].includes(e)&&bv(t)===t&&!!t)),t.plot!==void 0){g3(w(t.kind)&&v3(t.plot));let[n,r]=oa[t.kind],i=t.plot;g3(i.w===n&&i.d===r||i.d===n&&i.w===r),g3(md(t).some(t=>L(t)===e))}for(let e of md(t))g3(!s.has(L(e))&&(se(e)?t.kind===`road`:t2(o,e))),s.add(L(e));g3(t.span===void 0||!!t.span&&v3(t.span)&&t2(o,t.span)),o.board[e]=t}g3(dv(o.board)&&_e(o.board));for(let e in oe())g3(o.board[e]?.kind===`road`);return g3([a.x,a.z,a.angle,a.scale].every(Number.isFinite)&&Math.abs(a.x)<=0xf42a4&&Math.abs(a.z)<=0xf42a4&&a.scale>=.65&&a.scale<=3),{title:r,city:o,camera:{...y,x:a.x,z:a.z,angle:a.angle,scale:a.scale}}}function b3(){try{let e=JSON.parse(localStorage.getItem(`history50`)??`[]`);return Array.isArray(e)?e.filter(e=>e?.save?.city?.board).slice(0,5):[]}catch{return[]}}function x3(e){let t=b3(),n=JSON.stringify(e);if(t[0]&&JSON.stringify(t[0].save)===n)return;let r=[{time:Date.now(),save:e},...t].slice(0,5);for(;r.length;)try{localStorage.setItem(`history50`,JSON.stringify(r));return}catch{r.pop()}throw Error(`storage`)}function S3(e){let t=document.createElement(`a`);t.href=URL.createObjectURL(new Blob([function(e){let{history:t,last:n,singleUndo:r,...i}=e.city,a=Object.fromEntries(Object.entries(i.board).map(([e,{owner:t,contracts:n,...r}])=>[e,r]));return JSON.stringify({format:`ciykent`,version:1,title:e.title,city:{...i,wards:i.wards?.map(({owner:e,...t})=>t),seed:i.seed??0,board:a},camera:{...e.camera,selected:null}})}(e)],{type:`application/json`})),t.download=`Ciykent-`+e.city.day+`-`+Date.now()+`.json`,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),3e4)}function C3(e,t=!1){let n=JSON.stringify(e),r=b3();for(;;)try{localStorage.setItem(`solo45`,n);return}catch{if(r.length<=+!!t)throw Error(`storage`);r.pop(),localStorage.setItem(`history50`,JSON.stringify(r))}}var w3=e=>e.trim().toLocaleLowerCase(`tr`).normalize(`NFD`).replace(/\p{M}/gu,``).replaceAll(`ı`,`i`);function T3(e){try{let t=JSON.parse(localStorage.getItem(e)??`[]`);return Array.isArray(t)?t.filter(e=>typeof e==`string`&&w(e)):[]}catch{return[]}}function E3(e,t,n,r){let i=n.houses.get(t),a=n.active.has(L(t)),o=`#176649`,s=`#ad3e35`,c=`#315995`,l=(e,t)=>({text:e,color:t}),u=e=>e?l(`✓`,o):l(`×`,s);switch(e){case`road`:return u(a);case`health`:case`education`:case`trade`:{let n=t=>e===`trade`?D(t):my[e].includes(t);return n(t.kind)?a?l(`◆`,c):u(!1):Object.hasOwn(x.homes,t.kind)?u(!!i&&[...i.covered].some(n)):void 0}case`money`:{let e=a?n.commerce?.records.get(t)?.income??(T(t.kind)?-x.services[t.kind].fee:D(t.kind)?x.shops[t.kind].tax*x.rates[r].factor:i?.tax??0):0;return l(String(Math.round(e)),e<0?s:e>0?o:c)}case`happy`:case`people`:return Object.hasOwn(x.homes,t.kind)?i?e===`people`?l(String(i.residents),i.residents>=10?c:o):l(`%`+i.happy,i.happy>=70?o:i.happy>=45?`#96560c`:s):u(!1):void 0}}var e6=e=>e===`bridge`?K.bridge:G[e];function t6(e,t){try{return JSON.parse(localStorage.getItem(e)??`null`)??t}catch{return t}}function n6(){let e=t6(`visits`,[]),t=localStorage.getItem(`recentCity`);return t&&!e.some(e=>e.code===t)&&e.push({code:t,title:T2.recent}),e}function r6(e,t){let n=n6().filter(t=>t.code!==e);localStorage.setItem(`visits`,JSON.stringify([{code:e,title:t},...n])),localStorage.setItem(`recentCity`,e)}function i6(e,t=`invalid`){if(!e)throw Error(t)}function a6(e){let t=bv(e);return i6(t&&t.length<=24,`name`),t}function o6(e,t,n,r){return{title:a6(e),host:t,players:{[t]:{name:a6(n),cash:x.cash,seq:0}},city:structuredClone(r2),rev:0,clock:r,log:[]}}function s6(e,t){return{...e.city,cash:e.players[t].cash,last:e.city.history?.slice().reverse().find(e=>e.owner===t)??(e.city.last?.owner===t?e.city.last:void 0)}}function c6(e){let t=fy(e.board,e.rate).active;return Object.values(e.board).some(e=>e.kind===`fund`&&t.has(L(e)))}function l6(e){return i6(e&&Number.isInteger(e.x)&&Number.isInteger(e.z)&&Number.isSafeInteger(e.x)&&Number.isSafeInteger(e.z)),{x:e.x,z:e.z}}function u6(e,t,n,r,i){if(i6(n&&typeof n.type==`string`),n.type===`join`){if(!Object.hasOwn(e.players,t)){i6(Object.keys(e.players).length<x.playerLimit,`full`);let r=a6(n.name);i6(!Object.values(e.players).some(e=>e.name.toLocaleLowerCase(`tr`)===r.toLocaleLowerCase(`tr`)),`taken`),e.players[t]={name:r,cash:e.city.legacy?x.legacyCash:x.cash,seq:0}}}else i6(Object.hasOwn(e.players,t),`member`);let a=e.players[t];n.type!==`tick`&&n.type!==`join`&&i6(Number.isSafeInteger(i)&&i===a.seq+1,`stale`);let o=n.type===`join`,l=x.daySeconds*1e3;if(r-e.clock>=l){for(let[t,n]of Object.entries(e.players))n.cash=Math.max(0,n.cash+fy(e.city.board,e.city.rate,t,!1,e.city.seed!==void 0,!!e.city.districts,!!e.city.legacyRadius,!!e.city.jobs,!!e.city.production).net);e.city={...py(e.city),cash:0},e.rev++,e.clock=r-e.clock>=2*l?r:e.clock+l,o=!0}if(n.type===`tick`||n.type===`join`)return o;if(n.type===`civic`){let r=t,i=n,a=structuredClone(e.council??{serial:0,projects:[],notes:[],plots:{},deals:[]}),o=e.players[r];if(`at`in i){let t=function(e,t){return d4(t&&Number.isSafeInteger(t.x)&&Number.isSafeInteger(t.z)&&t2(e,t)),{x:t.x,z:t.z}}(e.city,i.at),n=L(t),c=e.city.board[n];if(i.op===`note`){let e=bv(i.text);d4(e!==null),a.notes=a.notes.filter(e=>e.uid!==r||L(e.at)!==n),e&&(d4(a.notes.filter(e=>e.uid===r).length<12),a.notes.push({uid:r,at:t,text:e}))}else if(i.op===`claim`)d4(!a.plots[n]&&!s(e.city.board)[n]&&!f(t.x,t.z)&&!se(t)&&!v(t.x,t.z,o2(e.city))?.water),d4(!a.projects.some(e=>e.state===`open`&&e.site.split(`|`).includes(n))),d4(o.cash>=100,`amount`),o.cash-=100,a.plots[n]=r;else if(i.op===`offer`)d4(typeof i.buyer==`string`&&i.buyer!==r&&Object.hasOwn(e.players,i.buyer)&&p4(i.amount)),d4(!a.deals.some(e=>e.state===`open`&&L(e.at)===n)),i.mode===`land`?d4(a.plots[n]===r&&!s(e.city.board)[n],`owner`):(d4(c&&c.owner===r&&w(c.kind),`owner`),i.mode===`access`?d4(T(c.kind)&&c.kind!==`fund`&&!c.contracts?.includes(i.buyer)&&fe(e.city.board).has(n)):d4(i.mode===`sale`&&!c.contracts?.length)),a.deals.push({id:++a.serial,mode:i.mode,seller:r,buyer:i.buyer,at:t,amount:i.amount,state:`open`,title:c?.kind??``});else{d4(i.op===`propose`&&ie(i.kind)&&!a.projects.some(e=>e.state===`open`));let n=f4(e.city,i.kind,t);d4(!n.error&&n.cells.every(e=>!a.plots[L(e)])),a.projects.push({id:++a.serial,kind:i.kind,at:t,site:n.stamp,author:r,members:Object.keys(e.players),votes:{[r]:!0},paid:{},state:`open`})}}else if(i.op===`release`){let t=a.deals.find(e=>e.id===i.id&&e.state===`done`&&e.mode===`access`&&e.buyer===r);d4(t);let n=L(t.at),o=e.city.board[n];d4(o?.contracts?.includes(r)),e.city={...m4(e.city,[n]),board:{...e.city.board,[n]:{...o,contracts:o.contracts.filter(e=>e!==r)}}},t.state=`released`}else if(i.op===`accept`||i.op===`decline`){let t=a.deals.find(e=>e.id===i.id&&e.state===`open`);if(d4(t&&(r===t.buyer||r===t.seller),`owner`),i.op===`decline`)t.state=`cancelled`;else{d4(r===t.buyer,`owner`),d4(o.cash>=t.amount,`amount`);let n=L(t.at),i=e.city.board[n];if(t.mode===`land`)d4(!s(e.city.board)[n]&&a.plots[n]===t.seller),a.plots[n]=r;else{d4(i?.owner===t.seller&&i.kind===t.title),t.mode===`access`&&d4(fe(e.city.board).has(n)&&!i.contracts?.includes(r));let o=t.mode===`sale`?{...i,owner:r}:{...i,contracts:[...i.contracts??[],r]};if(t.mode===`sale`)for(let e of md(i))a.plots[L(e)]===t.seller&&(a.plots[L(e)]=r);e.city={...m4(e.city,[n]),board:{...e.city.board,[n]:o}}}h4(e,t.seller,t.amount),o.cash-=t.amount,t.state=`done`}}else{let t=a.projects.find(e=>e.id===i.id&&e.state===`open`);d4(t);let{yes:n,need:s,paid:c}=u4(t);if(i.op===`cancel`)d4(r===t.author||r===e.host,`owner`),g4(e,t);else if(i.op===`vote`)d4(t.members.includes(r)&&typeof i.yes==`boolean`&&n<s),t.votes[r]=i.yes,Object.values(t.votes).filter(e=>!e).length>t.members.length-s&&g4(e,t);else if(i.op===`withdraw`)d4(t.paid[r]>0),h4(e,r,t.paid[r]),delete t.paid[r];else{d4(i.op===`give`&&n>=s),d4(p4(i.amount)&&i.amount<=o.cash&&c+i.amount<=ae(t.kind),`amount`);let l=_4(e,a,t);if(d4(l),o.cash-=i.amount,t.paid[r]=(t.paid[r]??0)+i.amount,c+i.amount===ae(t.kind)){let n=t.kind===`bridge`?l.cells.map(L):[L(t.at)];for(let e of n)l.board[e]={...l.board[e],shared:!0,paid:0};e.city={...m4(e.city,n),board:l.board},t.state=`built`}}}e.council=a,e.rev++}else if(n.type===`chat`)i6(typeof n.text==`string`&&n.text.trim()&&n.text.length<=240,`invalid`),e.log.push({uid:t,text:n.text.trim()});else if(n.type===`pay`)i6(c6(e.city),`fund`),i6(typeof n.to==`string`&&n.to!==t&&Object.hasOwn(e.players,n.to)&&Number.isSafeInteger(n.amount)&&n.amount>0&&n.amount<=a.cash&&Number.isSafeInteger(e.players[n.to].cash+n.amount),`amount`),a.cash-=n.amount,e.players[n.to].cash+=n.amount,e.log.push({uid:t,text:``,to:n.to,amount:n.amount});else if(n.type===`play`){let r=n.cmd,i=s6(e,t),a;switch(i6(r&&typeof r.type==`string`&&r.type!==`day`),i6(!ie(r.type)||r.type===`bridge`,`rejected`),r.type){case`ward`:a=r;break;case`undo`:i6(i.last,`owner`),a={type:`undo`};break;case`rate`:i6(t===e.host,`host`),i6(Object.hasOwn(x.rates,r.rate)),a={type:`rate`,rate:r.rate};break;case`expand`:a={type:`expand`,size:r.size,side:r.side};break;case`rename`:case`remove`:{if(r.type===`remove`&&r.batch){i6(!i.singleUndo&&Array.isArray(r.batch)&&r.batch.length>0&&r.batch.length<=24);let e=r.batch.map(e=>c(i.board,l6(e)));for(let n of e)i6(i.board[L(n)]?.owner===t,`owner`);a={type:`remove`,at:e[0],batch:e,turn:0};break}let e=c(i.board,l6(r.at));i6(i.board[L(e)]?.owner===t,`owner`),a=r.type===`rename`?{type:`rename`,at:e,name:r.name,axis:r.axis}:{type:`remove`,at:e,turn:0};break}default:i6(w(r.type)||[`road`,`bridge`,`grade`,`decor`].includes(r.type)),i6(Number.isInteger(r.turn)&&r.turn>=0&&r.turn<4),i6(r.road===void 0||typeof r.road==`string`),r.type===`decor`&&i6(typeof r.decor==`string`&&Object.hasOwn(N,r.decor)),r.sculpt!==void 0&&i6(r.type===`grade`&&typeof r.sculpt==`string`&&Object.hasOwn(P,r.sculpt)),r.from&&(i6(!i.singleUndo&&w(r.type)),i6(i.board[L(c(i.board,l6(r.from)))]?.owner===t,`owner`)),a={decor:r.type===`decor`?r.decor:void 0,sculpt:r.sculpt,from:r.from?l6(r.from):void 0,type:r.type,at:l6(r.at),end:r.end?l6(r.end):void 0,turn:r.turn,lift:r.type===`road`?r.lift:void 0,alignment:r.type===`road`?r.alignment:void 0,widen:r.type===`road`&&r.widen===!0,road:r.road,zFirst:!!r.zFirst,round:r.round!==!1}}e.strictLedger&&a.type===`road`&&a.end&&i6(Math.abs(a.at.x-a.end.x)+Math.abs(a.at.z-a.end.z)<=4096,`rejected`);let o=v2(i,a,t);if(i6(Number.isSafeInteger(o.cash)&&o.cash>=0,`funds`),i6(o!==i,`rejected`),a.type!==`undo`){for(let[e,n]of Object.entries(o.board))i.board[e]||(o.board[e]={...n,owner:t});for(let[e,n]of Object.entries(i.board))if(o.board[e]||i6(n.owner===t,`owner`),n.owner!==t&&o.board[e]!==n){let t=o.board[e]?.ports;o.board[e]=n.ports&&t&&t!==n.ports?{...n,ports:t}:n}}(function(e,t,n,r){if(!e.council)return;let i=e.council,a=s(n.board),o=lv(n.board);for(let[s,c]of Object.entries(i.plots)){let i=a[s];o.has(s)&&!lv(e.city.board).has(s)&&d4(c===t,`owner`),i&&!e.city.board[L(i)]&&d4(c===t,`owner`);let[l,u]=s.split(`,`).map(Number);d4(t2(n,{x:l,z:u})&&!v(l,u,o2(n))?.water),r.type===`grade`&&Math.abs(r.at.x-l)<=2&&Math.abs(r.at.z-u)<=2&&d4(c===t,`owner`)}for(let t of i.projects)t.state===`open`&&d4(_4({...e,city:n},i,t));for(let e of i.deals)if(e.state===`open`){let t=L(e.at);e.mode===`land`?d4(!a[t]):d4(n.board[t]?.owner===e.seller&&n.board[t]?.kind===e.title)}for(let[t,r]of Object.entries(e.city.board))(r.shared||r.contracts?.length)&&d4(n.board[t]?.kind===r.kind&&n.board[t]?.contracts===r.contracts&&n.board[t]?.shared===r.shared,`owner`)})(e,t,o,a),e.players[t].cash=o.cash,e.city={...o,board:{...o.board},cash:0},e.rev++}else throw Error(`invalid`);return a.seq++,e.log=e.log.slice(-50),!0}var d6=`modulepreload`,f6={},p6={},m6=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},h6=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e,t){return new URL(e,t).href}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return m6(f6,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?p6[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:d6,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete p6[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(p6[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},g6=20.5,_6=(e,t,n=.045)=>new H(e,n,t),v6=g6+2.7,y6=v6+1.2;function b6(e,t){let n=e?[_6(y6+.24,10),_6(y6+.24,9),_6(y6+.72,6),_6(y6+1,4),_6(y6+.75,2.6,.24),_6(y6+.05,1.65,.54),_6(v6,.78,.65),_6(g6+2.08,-.5,.58),_6(g6+1.45,-.8,.34),_6(g6+.55,-.84,.07),_6(g6,-.84)]:[_6(v6-.24,-10),_6(v6-.24,-9),_6(v6-.74,-6),_6(v6-.84,-4),_6(v6-1.02,-2.5),_6(g6+1.15,-1.46),_6(g6+.55,-1.16),_6(g6,-1.16)];if(!t){n.reverse();for(let t of n)t.z=-1-t.z,e&&(t.y=.045+(t.y-.045)*1.95)}return new pd(n)}var x6=[new r(_6(v6,-96),_6(v6,96)),new r(_6(y6,96),_6(y6,-96)),b6(!1,!0),b6(!1,!1),b6(!0,!0),b6(!0,!1)];function S6(e,t){let n=x6[e].getPointAt(t);return e>=2?n.y+=.002:n.y+=.68*Math.min(1,Math.max(0,(Math.abs(n.z)-11)/4)),n}function C6(e,t,n,r){let i=[],a=t=>md(t).flatMap(t=>ce(t).map(t=>e[L(t)]).filter(e=>e?.kind===`road`)),o=Object.values(e).filter(e=>t.active.has(L(e))||e.decor===`bench`||e.decor===`square`||e.decor===`stop`),s=o.filter(e=>e.decor===`stop`),c=o.filter(e=>e.kind===`park`||e.kind===`cafe`||e.decor===`bench`||e.decor===`square`);function l(t,n,r,o=1,s){if(!n.length||!t.length)return;let c=new Set(n.flatMap(a)),l=new Map,u=[...t];for(let e of u)l.set(e,null);for(let t=0;t<u.length&&t<768;t++){let n=u[t];if(c.has(n)){let t=[];for(let e=n;e;e=l.get(e)??null)t.unshift(e);if(t.length===1){if(r===`truck`)return;let i=ey(e,n)[0];if(!i)return;t.push(i,n)}i.push({path:t,kind:r,side:o,house:s});return}for(let t of(r===`truck`?ny:ey)(e,n))l.has(t)||(l.set(t,n),u.push(t))}}let u=0,d=t.houses.size,f=d?(n-1)*12%d:0,p=e[`20,-1`];for(let[e,m]of t.houses){if(e.arrived===n&&p&&i.length<48&&l([p],[e],`truck`,1,e),(u+++d-f)%d>=12)continue;let h=a(e),g=t.labor.jobs.get(e)??[];g.length&&l(h,[g[0]],`worker`);let _=yv(e,r,g,m.covered).find(e=>e.attends);_&&l(h,o.filter(e=>e.kind===_.school),`student`,-1),l(h,s,`stop`,-1),l(h,c,`social`,u%2?1:-1)}return i}function w6(e,t,n){let r=(n+(e.x===t.x?5e3:0))%1e4;return r<3800?2:+(r<4600)}function T6(e,t,n,r,i,a){return n<=.36&&a.has(t)&&w6(e,t,i)!==2?Math.min(.36,n+r):n+r}var E6=new Map,eb=[[50,57,61,66,69,73],[45,57,64,68,71,76],[47,54,62,66,69,74],[43,55,59,62,66,71],[42,54,57,62,66,69],[43,55,59,62,69,74],[45,52,59,62,64,69],[50,57,61,64,66,69]];function tb(e,t,n,r,i){let a=t+7.5,o=n+7.5,s=new hd(16,16,64,64).rotateX(-Math.PI/2).translate(a,0,o),c=new Es(new Float32Array(s.attributes.position.count*3),3);s.setAttribute(`color`,c);let l=new yl(s,new Ed({map:i,vertexColors:!0,roughness:1}));l.receiveShadow=!0,e.add(l);let d=new hd(16,16,48,48).rotateX(-Math.PI/2).translate(a,0,o),p=[];for(let e=0;e<d.attributes.position.count;e++){let t=d.attributes.position.getX(e),n=d.attributes.position.getZ(e),i=Math.min(1,h(t,n,r)*.68),a=new U(`#1c829a`).lerp(new U(`#7adacc`),i**2).multiplyScalar(.97+.05*Math.sin(t*7+n*16));p.push(a.r,a.g,a.b)}d.setAttribute(`color`,new nc(p,3));let m=new yl(d,new Ed({vertexColors:!0,roughness:.27}));m.position.y=-.12,m.receiveShadow=!0,e.add(m);let v=new Su(new gc,new uu({color:0xfffce0,transparent:!0,opacity:.24}));e.add(v);let y={trunk:new nd(.034,.068,1,6),pine:new rd(.48,1,9),ball:new ad(.5),rock:new ad(.5),wave:new td,tuft:new rd(.5,1,4)},b=new Ed({roughness:1}),x=[],S;return{clearLots:function(r,i){if(S!==i){S=i;let e=s.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),r=e.getZ(t),a=g(n,r,i);e.setY(t,a);let o=Math.sin(n*1.6+r*.8)*.14+Math.sin(r*2-n*.33)*.09+Math.cos(n*9+r*4)*.025+Math.sin(38*n+25*r)*.055,s=h(n,r,i),l=new U(`#78af63`).lerp(new U(`#bed67a`),.48+o*1.6).lerp(new U(`#8f9e53`),Math.max(a,0)*.34).lerp(new U(`#d6b781`),Math.max(0,Math.min(1,(1.99+o-s)*2.6)));c.setXYZ(t,l.r,l.g,l.b)}e.needsUpdate=c.needsUpdate=!0,s.computeVertexNormals(),s.computeBoundingSphere();let t=[],n=(e,n)=>t.push(e,_(e,n,i)+.018,n);for(let e=-8;e<8;e++)for(let t=-8;t<8;t+=.25){for(let r of[t,t+.25])n(a+e,o+r);for(let r of[t,t+.25])n(a+r,o+e)}v.geometry.dispose(),v.geometry=new gc().setAttribute(`position`,new nc(t,3))}for(let t of x)e.remove(t),t.dispose();x.length=0;let l=new Map,d=1267,p=()=>(d=d*16807%0x7fffffff)/0x7fffffff;for(let e=t;e<t+16;e++)for(let t=n;t<n+16;t++){d=1+Math.floor(u(e,t,i.seed??1267)*0x7ffffffd);let n=f(e,t)||r.has(e+`,`+t)||e>=13&&e<=15&&t===1,a=e+p()*.43-.215,o=t+p()*.43-.215,s=g(a,o,i);function c(e,t,r,i,a,o,s,c){let u=p()*6,d=.9+.2*p();n&&e!==`wave`||(l.has(e)||l.set(e,[]),l.get(e).push([new sa().makeRotationY(e===`wave`?0:u).scale(new H(a,o,s)).setPosition(t,r,i),new U(c).multiplyScalar(d)]))}if(s<-.12){for(let e=0;e<3;e++)c(`wave`,a+p()*.55-.3,-.114,o+p()*.6-.3,.08+p()*.27,.005,.009,`#ace8dc`);continue}if(h(a,o,i)<2.04){for(let e=0;e<4;e++){let t=a+p()*.36-.18,n=o+p()*.46-.23;c(`rock`,t,g(t,n,i),n,.11+p()*.25,.08+p()*.2,.18+p()*.17,e%2?`#989582`:`#c1ae90`)}continue}let m=Math.sin(a*.86+o*.45)+Math.cos(o*1.05-a*.67);if(p()<(m>.54?.67:.075)&&Math.hypot(e,t)>2.5){let e=.67+p()*.64;if(c(`trunk`,a,s+.32*e,o,e,.85*e,e,`#76523b`),p()<.54)for(let t=0;t<5;t++){let n=(.91-t*.126)*e;c(`pine`,a,s+(.63+t*.225)*e,o,n,(.8-t*.052)*e,n,[`#245744`,`#296745`,`#327750`,`#458950`,`#61a05a`][t])}else{let t=[`#699c41`,`#82ac49`,`#588b48`,`#b1bc48`,`#dc8e52`,`#d89985`][Math.floor(p()*6)];for(let n=0;n<6;n++){let r=n*1.257,i=n===5?0:.244*e;c(`ball`,a+Math.sin(r)*i,s+(n===5?1.22:.85+.19*p())*e,o+Math.cos(r)*i,.71*e,.79*e,.7*e,t)}}}else if(p()<.42)for(let e=0;e<6;e++){let t=a+p()*.33,n=o+p()*.3;c(`tuft`,t,g(t,n,i)+.045,n,.04,.12+p()*.07,.054,e===1?`#ffecc0`:`#62913d`)}}for(let[t,n]of l){let r=new ru(y[t],b,n.length);n.forEach(([e,t],n)=>{r.setMatrixAt(n,e),r.setColorAt(n,t)}),r.castShadow=t!==`wave`&&t!==`tuft`,r.receiveShadow=!0,e.add(r),x.push(r)}},grid:v,dispose(){e.remove(l,m,v,...x);for(let e of x)e.dispose();for(let e of[s,d,v.geometry,...Object.values(y)])e.dispose();for(let e of[l.material,m.material,v.material,b])e.dispose()}}}var nb={chatButton:`M4 4H20V16H11L5 21V16H4Z M8 9H16M8 12H13`,help:`M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12M9 9C9 5 16 6 15 10Q15 11 12 13V14M12 17v.1`,left:`M3 4V10H9M3 10A9 9 0 1 1 5 18`,right:`M21 4V10H15M21 10A9 9 0 1 0 19 18`,minus:`M5 12H19`,plus:`M5 12H19M12 5V19`,home:`M20 12A8 8 0 1 1 4 12A8 8 0 1 1 20 12M12 1V6M12 18V23M1 12H6M18 12H23M12 11V13`};function rb(e){return`<button id="${e}" title="${y2[e]}" aria-label="${y2[e]}"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="${nb[e]}"/></svg>${e===`chatButton`?`<span>`+y2.chatButton+`</span><b id=badge hidden></b>`:``}</button>`}document.body.innerHTML=`<header><svg width="54" height="54" viewBox="0 0 54 54"><clipPath id="disc"><circle cx="27" cy="27" r="27"/></clipPath><g clip-path="url(#disc)"><rect width="54" height="54" fill="#a5e3db"/><circle cx="35" cy="16" r="9" fill="#ffcf52"/><path d="M0 18Q21 18 54 49V54H0" fill="#78b54e"/><path d="M0 52Q28 23 54 24V54H0" fill="#267555"/><path d="M16 54Q44 41 30 34Q57 42 29 55" fill="#fffbee"/><path d="M14 10L5 28H10L4 36H24L18 28H23Z" fill="#195b46"/></g></svg><div><strong>${y2.title}</strong><small>${y2.region}</small></div></header><aside><button id="audio"></button>${rb(`chatButton`)}<i></i>${rb(`help`)}</aside><output></output><nav>${rb(`left`)}${rb(`right`)}<i></i>${rb(`home`)}<i></i>${rb(`minus`)}${rb(`plus`)}</nav><dialog>${y2.help}<p>${navigator.maxTouchPoints?y2.mobile:y2.desktop}</p><button>${y2.close}</button></dialog>`;var ib=`medium`;try{let e=localStorage.getItem(`quality`);e&&Object.hasOwn(v4,e)&&(ib=e)}catch{}var ab=new tv({antialias:!0}),ob=ab.domElement;document.body.append(ob),ab.shadowMap.enabled=!!v4[ib].shadow,ab.shadowMap.autoUpdate=!1,ab.shadowMap.needsUpdate=!0,ab.shadowMap.type=1;var sb=new t,cb=new up(-1,1,1,-1,.1,160);sb.background=new U(`#a6dedb`);var lb=new fp(0xffecc8,2.15);lb.position.set(-23,34,10),sb.add(lb.target),lb.castShadow=!0,Object.assign(lb.shadow.camera,{left:-31,right:31,bottom:-31,top:31,far:100}),lb.shadow.mapSize.setScalar(v4[ib].shadow||1024),lb.shadow.normalBias=.025,sb.add(new wf(0xfffaff,0xf4ded9,1.65),lb);var ub=function(e){let t=function(e){let t=new uo;e.add(t);let n=new td,r=new Ed({color:2441284}),i=new tl,a,o=-1,s=[],c=[0xff3933,0xffc334,3342228].map(e=>new U(e)),l=new U(1057571);return{reset:function(e,c){for(let e of t.children)e.dispose();t.clear(),s.length=0,o=-1;let l=new ru(n,r,e.size*8);a=new ru(n,i,e.size*12),l.count=a.count=0,t.add(l,a);for(let[t,n]of e)for(let e of n){s.push([e,t]);let n=e.x-t.x,r=e.z-t.z,i=O[e.road??`street`].width/2+.035,o=t.x+n*.538+r*i,u=t.z+r*.538-n*i,d=Ev(o,u,c),f=(e,t,n,r,i)=>e.setMatrixAt(e.count++,new sa().makeScale(n,r,i).setPosition(o,d+t,u));f(l,.17,.024,.39,.024),f(l,.41,n?.058:.103,.215,r?.058:.103);for(let e=0;e<3;e++)f(a,.475-e*.065,n?.067:.056,.048,r?.067:.056)}},update:function(e){let t=Math.floor(e/100);o!==t&&s.length&&(o=t,s.forEach(([t,n],r)=>{let i=w6(t,n,e);c.forEach((e,t)=>a.setColorAt(r*3+t,t===i?e:l))}),a.instanceColor.needsUpdate=!0)}}}(e),n=new Map,r=new WeakMap,i=new ru(new td,new Ed,2800);i.frustumCulled=!1,i.count=0,e.add(i);let a=[],o={},s=[],c=new sa,l=new sa,u=new U,d=new WeakMap,f=[],p=0,m=-1,h=0;function g(e,t,n,r,a,o,s,d=0){h>=i.instanceMatrix.count||(l.makeRotationZ(d).scale(new H(r,a,o)).setPosition(e,t,n).premultiply(c),i.setMatrixAt(h,l),i.setColorAt(h++,u.set(s)))}function _(e){g(0,.064,0,.378,.082,.171,e),g(-.021,.129,0,.217,.069,.153,`#2f444e`),g(-.022,.168,0,.19,.016,.154,e);for(let e of[-1,1]){for(let t of[-1,1])g(.115*t,.039,e*.083,.069,.068,.022,`#242932`);g(.19,.071,.052*e,.01,.027,.04,`#fff4b4`),g(-.19,.071,.052*e,.01,.024,.046,`#a51619`)}}let v=new ru(new gd(.051,.008,5,14),new Ed({color:`#273440`}),32);v.count=0,v.frustumCulled=!1,e.add(v);function y(e,t){let n=`#ffc05a`;function r(e,t,n,r,i,a,o){g((e+n)/2,(t+r)/2,i,Math.hypot(n-e,r-t),a,a,o,Math.atan2(r-t,n-e))}for(let e of[-1,1]){let i=.096*e;v.setMatrixAt(v.count++,l.makeRotationZ(t).setPosition(i,.059,0).premultiply(c)),g(i,.059,0,.091,.004,.004,`#d8e9df`,t),g(i,.059,0,.091,.004,.004,`#d8e9df`,t+Math.PI/2),r(i,.059,-.013,.062,0,.01,n)}r(-.096,.059,-.036,.143,0,.011,n),r(-.036,.143,-.013,.062,0,.011,n),r(-.036,.129,.067,.132,0,.012,n),r(.096,.059,.063,.176,0,.012,`#344554`),g(.063,.176,0,.021,.013,.096,`#344554`),g(-.034,.146,0,.054,.013,.036,`#4b4143`),g(-.014,.199,0,.069,.113,.082,e,-.34),g(.015,.274,0,.063,.064,.06,`#ffcf98`),g(.014,.303,0,.087,.036,.076,`#fce6ae`);for(let n of[-1,1]){let i=-.01+n*.031*Math.cos(t),a=.071+n*.031*Math.sin(t),o=.021+(a-.071)*.55,s=.125+n*.016*Math.sin(t);r(-.034,.165,o,s,.027*n,.027,`#354868`),r(o,s,i,a,.027*n,.021,`#354868`),g(i+.008,a,.027*n,.035,.013,.023,`#fff6e5`),r(.008,.226,.063,.176,.038*n,.02,e)}}let b=0;return{reset:function(e,r,i,c){f=i;for(let e of f)e.house&&!d.has(e.house)&&d.set(e.house,performance.now());m!==c&&(p=performance.now(),m=c),o=e,s=r;let l=fe(e),u=fe(e,!0),h=Object.values(e).filter(t=>t.kind===`road`&&l.has(L(t))&&ey(e,t).length).sort((e,t)=>e.x*e.x+e.z*e.z-t.x*t.x-t.z*t.z);n=function(e,t){let n=new Map;for(let r of t){if(r.kind!==`road`||r.circle||r.trace||r.deck||k(r.road))continue;let t=ey(e,r).filter(e=>!k(e.road));if(t.length<3||t.some(e=>e.deck||e.trace||e.circle||Math.abs(e.x-r.x)+Math.abs(e.z-r.z)!==1))continue;let i=t.filter(t=>ny(e,t).includes(r));i.some(e=>e.x===r.x)&&i.some(e=>e.z===r.z)&&n.set(r,i)}return n}(e,h),t.reset(n,r),a=[];for(let e of[!1,!0]){let t=0;for(let n of h){if(!e&&!u.has(L(n)))continue;let r=e?ey(o,n):ny(o,n);if(!(!r.length||t++%(e?2:4))&&(a.push({from:n,to:r[0],walk:e,t:.16+t%4*.15,side:t%3==1?1:-1,style:t}),a.length>=(e?64:24)))break}}let g=0;for(let t of h){if(t.road!==`cycle`)continue;let n=ty(e,t);if(!(!n.length||g++%4)&&(a.push({from:t,to:n[0],bike:!0,walk:!1,style:g,side:1,t:.27}),g>=61))break}},update:function(e){let l=Math.min(.18,(e-b)/1e3);b=e,t.update(e),h=0,v.count=0;let u=Math.min(1,Math.max(0,(e-p)/(x.daySeconds*1e3))),m=[];f.forEach(({path:t,kind:i,side:a,house:o},s)=>{let c=i===`social`,f=i===`truck`,p=(c?.61:0)+s%5*.018,h=f&&o?(e-d.get(o))/Math.min(14e3,t.length*800):(u-p)/(c?.21:i===`stop`?.19:.33);if(f&&o&&n.size){let i=t.length-1,a=r.get(o)??0,s=Math.min(i-1,Math.floor(a));if(a>=i)return;let c=s+T6(t[s],t[s+1],a-s,Math.min(.3,l*i/Math.min(14,t.length*.8)),e,n);r.set(o,c),h=c/i}if(h<0||h>(f?1:i===`stop`?2.5:1.4))return;let g=t.length-1,_=Math.min(1,h)*g,v=Math.min(g-1,Math.floor(_));m.push({from:t[v],to:t[v+1],walk:!f,style:s,side:a,kind:i,t:_-v,waiting:h>=1})});for(let t of[...a,...m]){let{walk:r,style:i,bike:a}=t;if(t.kind||(t.t=T6(t.from,t.to,t.t,l*(a?.72:r?.31:.99+i%4*.11)/Math.max(.5,me(pe(t.from),pe(t.to))),e,r||a?E6:n)),!t.kind&&t.t>=1){let e=t.to,n=a?ty(o,e,t.from):r?ey(o,e):ny(o,e),i=n.filter(e=>e!==t.from);if(n.length===0){if(a){t.to=t.from,t.from=e,--t.t;continue}let n=Object.values(o).find(e=>e.x===20&&e.z===-1);if(!n)continue;t.from=n,t.to=o[`19,-1`],t.t=0}else t.from=e,t.to=i.length?i[Math.floor(Math.random()*i.length)]:n[0],--t.t}let{from:u,to:d,t:f}=t,p=ry(o,u,d,f),{dx:m,dz:h}=p,v=O[u.road??`street`],b=a?.112:r?t.side*(u.kind===`bridge`?.316:u.road===`walkway`?.095:u.road===`cycle`?.238:v.width/2+.024):v.one?v.lanes===1?0:t.side*.14:u.road===`median`||d.road===`median`?.18:.13,x=t.waiting||a||u.road===`median`||d.road===`median`?1:Math.min(1,.48+Math.min(f,1-f)*3),S=p.x-h*b*x,C=p.z+m*b*x,w=u.deck??d.deck,T=(e,t)=>w?av(w,e,t,s)+.057:Ev(e,t,s),E=T(S,C)+(r?.021:0)+(u.kind===`bridge`||d.kind===`bridge`?.025:0),D=Math.atan2(T(S+m*.15,C+h*.15)-T(S-m*.15,C-h*.15),.3);c.makeRotationY(-Math.atan2(h,m)).multiply(new sa().makeRotationZ(D)).setPosition(S,E,C);let k=[`#ef9a38`,`#d34c38`,`#5383ad`,`#fff3d5`,`#438576`,`#9c6789`][i%6];if(a)y(k,e*.013+i);else if(r){t.kind===`student`&&(c.scale(new H(.81,.81,.81)),g(-.04,.14,0,.046,.09,.084,`#eeac37`));let n=t.waiting?0:Math.sin(e*.008+i)*.48;g(0,.132,0,.055,.087,.078,k),g(0,.201,0,.057,.061,.056,`#e2a276`),g(-.008,.23,0,.068,.026,.064,`#573928`);for(let e of[-1,1])g(0,.056,.019*e,.027,.096,.029,`#334558`,e*n),g(0,.132,.05*e,.023,.076,.02,k,-e*n)}else _(k),t.kind===`truck`&&(g(-.065,.175,0,.29,.226,.207,`#ffedcc`),g(-.065,.19,0,.293,.048,.21,`#398770`),g(.143,.14,0,.13,.087,.18,`#388877`))}(function(e,t){x6.forEach((n,r)=>{let i=r<2?24:1;for(let a=0;a<i;a++){let o=(e*.001*(r<2?2.6:1.6)/n.getLength()+(a+.23+r*.17)/i)%1,s=S6(r,o),c=S6(r,Math.min(1,o+.002)).sub(S6(r,Math.max(0,o-.002))).normalize();r<2&&(s.x+=a%2?.21:-.21),t(s,c,r*3+a)}})})(e,(e,t,n)=>{c.makeRotationY(-Math.atan2(t.z,t.x)).multiply(new sa().makeRotationZ(Math.asin(t.y))).setPosition(e),_([`#e75539`,`#ffeabf`,`#5992a6`,`#ece5d1`,`#e2a443`][n%5])}),v.instanceMatrix.needsUpdate=!0,i.count=h,i.instanceMatrix.needsUpdate=!0,i.instanceColor&&(i.instanceColor.needsUpdate=!0)}}}(sb);(function(e){let t=[],n=[];function r(e,r,i,a,o,s=!1,c=0){let l=new U(o),u=e<2?768:112,d=[];for(let o=0;o<=u;o++){let f=o/u,p=S6(e,f),m=x6[e].getTangentAt(f),h=[-1,1].map(e=>{let t=r+e*i/2;return p.clone().add(new H(-m.z*t,a-(e===1?c:0),m.x*t))}),g=e<2&&r>0&&Math.abs(p.z+.5)>(e?6.5:5.5)&&Math.abs(p.z+.5)<(e?10.5:9.5),_=e>=2&&(e%2?f>.69:f<.31);if(o&&!(e>=4&&(a>.05||c>0)&&p.y<.18)&&!(g&&c)&&!(_&&r<0&&a>0)&&(!(s||g)||o%4<2))for(let e of[d[0],d[1],h[0],h[0],d[1],h[1]])t.push(e.x,e.y,e.z),n.push(l.r,l.g,l.b);d=h}}x6.forEach((e,t)=>{let n=t<2?.96:.32;r(t,0,n,0,`#505862`);for(let e of[-1,1])r(t,e*(n/2-.035),.018,.006,`#fff6df`),r(t,e*n/2,0,.002,`#9b9588`,!1,.115),t>=4&&(r(t,e*n/2,0,.067,`#cfcabd`,!1,.07),r(t,e*n/2,.033,.067,`#efe8d5`));t<2&&r(t,0,.016,.006,`#fffdf0`,!0)});let i=new gc;i.setAttribute(`position`,new nc(t,3)),i.setAttribute(`color`,new nc(n,3)),i.computeVertexNormals();let a=new yl(i,new Ed({side:2,vertexColors:!0,flatShading:!0}));a.castShadow=a.receiveShadow=!0,e.add(a);let o=new ru(new td,new Ed({color:`#b8b1a2`}),2);for(let e=0;e<2;e++){let t=x6[4+e].getPoint(e?.2:.8);o.setMatrixAt(e,new sa().makeScale(.15,t.y,.19).setPosition(t.x,t.y/2,t.z))}e.add(o)})(sb);var db=matchMedia(`(prefers-reduced-motion: reduce)`),fb=0,{focus:pb,clearLots:mb,setGrid:hb}=function(e){let t=function(){let e=document.createElement(`canvas`);e.width=e.height=512;let t=e.getContext(`2d`);t.fillStyle=`#ebebeb`,t.fillRect(0,0,512,512);let n=345,r=()=>(n=n*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<47e3;e++)t.fillStyle=e%2?`#67593c22`:`#fffece51`,t.fillRect(r()*512,r()*512,.6+r()*1.7,1+r()*3);let i=new wu(e);return i.wrapS=i.wrapT=R,i.repeat.set(3,3),i}(),n=new Map,r=new Set,i=[],a=e=>Math.floor((e+.5)/16)*16,o=!0;return{clearLots:function(e,t){if(i!==t){for(let e of n.values())e.dispose();n.clear()}else{let i=new Set;for(let t of new Set([...r,...e]))r.has(t)!==e.has(t)&&i.add(t.split(`,`).map(Number).map(a).join(`,`));for(let r of i)n.get(r)?.clearLots(e,t)}i=t,r=e},focus:function(s,c,l,u,d){let f=Math.abs(Math.cos(d)),p=Math.abs(Math.sin(d)),m=f*l+p*u/.747+3,h=p*l+f*u/.747+3,g=new Set,_=!1;for(let l=a(s-m);l<=a(s+m);l+=16)for(let s=a(c-h);s<=a(c+h);s+=16){let a=l+`,`+s;if(g.add(a),n.has(a))continue;let c=tb(e,l,s,i,t);c.grid.visible=o,c.clearLots(r,i),n.set(a,c),_=!0}for(let[e,t]of n)g.has(e)||(t.dispose(),n.delete(e));return _},setGrid(e){o=e;for(let t of n.values())t.grid.visible=e}}}(sb),gb=new yl(new td(1,.045,1),new tl({color:0xfff5a1,transparent:!0,opacity:.8}));sb.add(gb);var _b={...y,x:16.7,z:-.5,angle:-Math.PI/2,scale:.65},vb={...y,x:-5},yb=1,bb=!0;function xb(e){vb=b(vb,e,e2(J),o2(J)),bb=!0}var Sb=document.querySelector(`output`),Cb=function(e,t,n){let r=document.createElement(`dialog`);r.id=`nameEditor`,document.body.append(r);let i=document.createElement(`button`);i.id=`rename`;let a=document.createElement(`b`),o=document.createElement(`div`),s=document.createElement(`div`);s.append(a,o);let c;return i.onclick=()=>{if(!c)return;let e=t().board,i=e[L(c)];if(!i)return;let a=Sv(e,i),o=a[0];r.innerHTML=`<form><div class="heading"><label for="placeName">${i.kind===`road`?S2.road:G[i.kind]}</label><button type="button" id="dismiss" aria-label="${G.cancel}">×</button></div><div class="directions"></div><input id="placeName" autocomplete="off" maxlength="40" placeholder="${S2.examples[i.kind]}"><div class="nameActions"><button id="erase" type="button">${S2.clear}</button><button id="saveName">${S2.save}</button></div></form>`;let s=r.querySelector(`input`),l=r.querySelector(`#erase`),u=r.querySelector(`#saveName`);function d(){let e=bv(s.value);s.setCustomValidity(e===null?S2.invalid:``),u.disabled=!e||e===i.names?.[o]}function f(e){o=e,s.value=i.names?.[o]??``,l.hidden=!s.value,r.querySelectorAll(`.directions button`).forEach(e=>e.setAttribute(`aria-pressed`,String(e.dataset.axis===o))),d()}if(i.kind===`road`)for(let t of a){if(t===`place`)continue;let n=document.createElement(`button`);n.type=`button`,n.dataset.axis=t,n.textContent=S2[t]+` · `+Cv(e,i,t).length,n.onclick=()=>f(t),r.querySelector(`.directions`).append(n)}function p(e){n({type:`rename`,at:{x:i.x,z:i.z},axis:o,name:e}),r.close()}s.oninput=d,l.onclick=()=>p(``),r.querySelector(`#dismiss`).onclick=()=>r.close(),r.querySelector(`form`).onsubmit=e=>{e.preventDefault(),u.disabled||p(s.value)},f(o),r.showModal(),s.focus(),s.select()},{modal:r,display:function(t,n){if(c=n,e.classList.toggle(`editable`,!!n),!n){(e.contains(i)||e.value!==t)&&(e.value=t);return}let r=Object.values(n.names??{}).join(` · `);e.contains(i)||e.replaceChildren(s,i),a.textContent=r,a.hidden=!r,o.textContent=t,i.textContent=`✎ `+(r?S2.edit:S2.add)}}}(Sb,()=>J,m5),wb=function(e){let t=new Map,n=[],r=new Map,i={},a=[],o=!1,s=new Set,c=new Map;return{reset:function(e,n,o){for(let[e,t]of o)h3(t.happy)!==h3(c.get(e)?.happy??0)&&s.add(y4(e.x)+`,`+y4(e.z));if(c=o,r.clear(),a!==n)for(let e of t.keys())s.add(e);for(let t of[...Object.values(e),...lv(e).values()]){let e=y4(t.x)+`,`+y4(t.z);r.has(e)||r.set(e,[]),r.get(e).push(t)}for(let n of new Set([...Object.keys(i),...Object.keys(e)])){let r=i[n],a=e[n];if(r===a)continue;let o=r??a;if(r?.span||a?.span||lv(e).has(n)||lv(i).has(n)||r?.kind===`bridge`||a?.kind===`bridge`){for(let e of t.keys())s.add(e);break}for(let e=y4(o.x-1);e<=y4(o.x+1);e++)for(let t=y4(o.z-1);t<=y4(o.z+1);t++)s.add(e+`,`+t)}i=e,a=n},display:function(l,u){let d=new Set(l.regions().filter(e=>r.has(e))),f=!1;for(let[e,r]of t)d.has(e)||(r({}),t.delete(e),n.push(r),f=!0);for(let l of d){let d=t.get(l);(!d||o!==u||s.has(l))&&(d||(d=n.pop()??m3(e),t.set(l,d)),d(i,r.get(l),!1,a,u,c),f=!0)}return o=u,s.clear(),f}}}(sb),Tb=m3(sb,!0),J=i2(),Y=`move`,Eb=0,e8=null,X=null,t8=!1,n8=``,r8,i8,a8={move:`<path d="M12 2v20M2 12h20M8 6l4-4 4 4M8 18l4 4 4-4M6 8l-4 4 4 4M18 8l4 4-4 4"/>`,road:`<path d="M7 3L3 21M17 3l4 18M12 4v3m0 4v3m0 4v3"/>`,catalog:`<path d="M2 21h20M4 21V9h7v12m0-16h9v16M7 13v1m8-5h1m-1 4h1m-1 4h1"/>`,decor:`<path d="M12 22V12M12 17C2 17 3 10 3 10Q12 9 12 17M12 13Q11 2 21 2Q22 13 12 13"/>`,remove:`<path d="M3 6h18M9 6V3h6v3M5 6l2 15h10l2-15M10 10v7m4-7v7"/>`,undo:`<path d="M8 4L2 10l6 6M3 10h12a6 6 0 0 1 0 12h-4"/>`};document.body.insertAdjacentHTML(`beforeend`,`<section>${Object.keys(a8).map(e=>`<button id="${e}"><svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${a8[e]}</svg>${G[e]}</button>`).join(``)}</section><div id="actions"><button id="multi" hidden></button><button id="turn">↻ ${G.turn}</button><button id="cancel">${G.cancel}</button><button id="ok">${G.ok}</button></div>`);var Z=e=>document.getElementById(e),o8=function(e){let t,n,r=0,i=0,a=localStorage.getItem(`quiet`)===`1`;function o(){e.textContent=a?`🔇`:`🎵`,e.title=a?y2.unmute:y2.mute,e.setAttribute(`aria-label`,e.title)}function s(e,r,i,o){if(t&&!a)for(let a of[1,2]){let s=t.createOscillator(),c=t.createGain();s.frequency.value=440*2**((e-69)/12)*a,c.gain.setValueAtTime(0,r),c.gain.linearRampToValueAtTime(o/(a===1?1:7),r+.024),c.gain.exponentialRampToValueAtTime(1e-5,r+i/a),s.connect(c).connect(n),s.start(r),s.stop(r+i/a+.02)}}function c(){if(!(!t||t.state!==`running`||a||document.hidden))for(r=Math.max(t.currentTime,r);r<t.currentTime+.45;){let e=Math.floor(i/8)%8,t=i%8,n=eb[e],a=e%2?[1,3,2,4,-1,3,5,-1]:[1,2,3,-1,5,4,2,-1];t||s(n[0],r,3.6,.045),a[t]>0&&s(n[a[t]],r,2.45,t%4==0?.052:.032),r+=.42,i++}}function l(){!a&&window.AudioContext&&(t||(t=new AudioContext,n=t.createGain(),n.connect(t.destination)),t.state===`suspended`&&t.resume(),c())}function u(e){if(!t||a||e===`day`)return;let n=e===`tap`?[76]:e===`remove`||e===`undo`?[66,59]:e===`error`?[50]:e===`road`?[62,69]:e===`expand`?[62,66,69,74]:[69,73,78],r=t.currentTime;n.forEach((t,n)=>s(t,r+n*.078,e===`tap`?.16:.51,e===`tap`?.028:.072))}return window.addEventListener(`pointerdown`,l),window.addEventListener(`keydown`,l),setInterval(c,180),document.addEventListener(`visibilitychange`,()=>{document.hidden?t?.suspend():t&&!a&&t.resume()}),document.addEventListener(`click`,e=>{e.target.closest(`button`)&&u(`tap`)}),e.onclick=()=>{a=!a,localStorage.setItem(`quiet`,a?`1`:`0`),o(),l(),t&&n.gain.setTargetAtTime(+!a,t.currentTime,.015)},o(),u}(Z(`audio`)),s8=document.querySelector(`small`);document.querySelector(`dialog p`).append(` `+G.instructions+` `+S2.hint);var c8=Object.keys(C).filter(e=>!ie(e)).sort((e,t)=>C[e].unlock-C[t].unlock||M(e)-M(t)),l8=`homes`,u8=`education`,d8,f8=!1,p8=`street`,m8=[`education`,`health`,`safety`,`culture`],h8=[`retail`,`food`,`other`,`production`],g8=T3(`stars5`),_8=T3(`recent5`),v8=`all`,y8=``;function b8(e,t=!1){let n=function(e,t,n){let r=e.filter(e=>e!==t);return n&&e.includes(t)?r:[t,...r].slice(0,n?1/0:8)}(t?g8:_8,e,t);t?g8=n:_8=n;try{localStorage.setItem(t?`stars5`:`recent5`,JSON.stringify(n))}catch{window.alert(t4.failed)}}function x8(){let e=l8===`homes`?[]:l8===`public`?m8:h8,t=(v8===`recent`?_8:v8===`stars`?g8:c8).filter(e=>!ie(e)&&(e!==`fund`||$.active)).filter(e=>w3(y8)?w3(G[e]).includes(w3(y8)):v8!==`all`||(l8===`homes`?E(e):my[u8].includes(e))),n=[`🏡`,`🏠`,`🏘️`,`🏢`,`🏛️`];Q.dataset.view=`catalog`;let r=[`homes`,`public`,`shops`],i=Q.querySelector(`#findLot`),a=i&&document.activeElement===i,o=Q.querySelector(`.lots`)?.scrollTop||0;i||(Q.innerHTML=`<div class="heading">${b2.catalog}<button id="hideMenu" aria-label="${y2.close}">×</button></div>
 <div class="quick"><input type="search" id="findLot" aria-label="${t4.search}" placeholder="${t4.search}"><button id="stars">★ ${t4.stars}</button><button id="recent">↺ ${t4.recent}</button></div><div id="results"></div>`);let s=Q.querySelector(`#findLot`);a||(s.value=y8),s.oninput=()=>{y8=s.value,v8=`all`,x8()};for(let e of[`stars`,`recent`])Z(e).setAttribute(`aria-pressed`,String(v8===e)),Z(e).onclick=()=>{v8=v8===e?`all`:e,y8=``,s.value=``,x8()};Z(`results`).innerHTML=`
 <div class="tabs">${r.map(e=>`<button id="cat-${e}" aria-pressed="${e===l8&&v8===`all`&&!y8}">${C2[e]}</button>`).join(``)}</div>
 <div class="tabs subs">${(y8||v8!==`all`?[]:e).map(e=>`<button id="sub-${e}" aria-pressed="${e===u8}">${C2[e]}</button>`).join(``)}</div>
 <div class="lots">${t.map((e,t)=>{let r=C[e],i=u2(J,e),a=i>J.peak,o=S(e)?s4.base+` `+x.plants[e].tax+` 🪙 · 4 `+s4.work:e===`fund`?w2.pay:`fee`in r?`−`+r.fee+` 🪙 · +%`+r.bonus+` · `+ay(e)+` `+b2.radius:(D(e)?s4.base+` `:`+`)+r.tax+` 🪙`+(`people`in r?` · `+r.people+` 👥`:` · +`+x.commerce.points+` 🙂 · `+ay(e)+` `+b2.radius);return`<div class="lotCard"><button id="lot-${e}" ${a?`disabled`:``}><div>${E(e)?n[t%5]:S(e)?`🌾`:D(e)?`🏪`:`🏛️`} ${G[e]}</div><em>${yo(e)} · ${M(e)} 🪙 ${a?` · 🔒 `+i+` 👥`:``}</em><em>${o}</em></button><button class="star" id="star-${e}" aria-label="${t4.star} · ${G[e]}" aria-pressed="${g8.includes(e)}">${g8.includes(e)?`★`:`☆`}</button></div>`}).join(``)}</div>`;let c=Q.querySelector(`.lots`);t.length||(c.textContent=t4.empty),a||(c.scrollTop=o);for(let e of t)Z(`star-`+e).onclick=()=>{b8(e,!0),x8()};Z(`hideMenu`).onclick=()=>Q.close();for(let e of r)Z(`cat-`+e).onclick=()=>{v8=`all`,y8=``,s.value=``,l8=e,u8=e===`public`?`education`:`retail`,x8()};if(!y8&&v8===`all`)for(let t of e)Z(`sub-`+t).onclick=()=>{u8=t,x8()};for(let e of t)Z(`lot-`+e).onclick=()=>{b8(e),Q.close(),p5(e)}}var S8,C8=!1,w8=!1,T8=!1,E8;function ex(e=!1,t=!1,n=!1){T8=n,w8=t,C8=e,Q.dataset.view=`roads`;let r=e=>Object.keys(O).map(t=>j(t,e)??0).filter(e=>e>0).sort((e,t)=>e-t),i={median:`<path d="M5 21V3M2 6L5 3L8 6M19 3V21M16 18L19 21L22 18"/><rect x="11" y="2" width="2" height="20" rx="1"/>`,grove:`<path d="M6 15v6M18 15v6M3 21h18M6 3L1 15h10ZM18 3l-5 12h10Z"/>`,walkway:`<circle cx="13" cy="4" r="2"/><path d="M6 11l5-4 4 4 4 1M11 7l-1 7 5 3 1 5M10 14l-5 8"/>`,cycle:`<circle cx="5" cy="16" r="4"/><circle cx="19" cy="16" r="4"/><path d="M5 16l4-8 4 8H5M9 8h7l-3 8M19 16l-4-12h4M6 5h4"/>`},a=t=>{let n=r(t);return e?n.length>1?n[0]+`–`+n.at(-1):n[0]:O[t].cost},o=Object.keys(O).filter(t=>!e||r(t).length);if(Q.innerHTML=`<div class="heading">${C2.roads}<button id="hideMenu" aria-label="${y2.close}">×</button></div><div class="tabs"><button id="newRoad" aria-pressed="${!e&&!t&&!n}">${C2.newRoad}</button><button id="widen" aria-pressed="${e}">${C2.widen}</button><button id="fly" aria-pressed="${t}">${C2.fly}</button><button id="tunnel" aria-pressed="${n}">${C2.tunnel}</button></div><div class="goal">${e?C2.widenHint:C2.drag}</div><div class="roadChoices">${!t&&!n?`<div class="greenWays">${A.filter(e=>o.includes(e)).map(e=>`<button id="way-${e}" class="${e}"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${i[e]}</svg><span>${C2[e]}<small>${e===`median`?`2 + 2 · `:e===`grove`?`1 + 1 · `:``}${a(e)} 🪙</small></span></button>`).join(``)}</div>`:``}${o.filter(e=>!Object.hasOwn(i,e)).map(e=>{let t=O[e];return`<button id="way-${e}"><b>${Array.from({length:t.lanes},(e,n)=>!t.one&&n<t.lanes/2?`←`:`→`).join(``)}</b>${C2[e]}<em>${a(e)} 🪙</em></button>`}).join(``)}<button id="grade">⛰ ${C2.grade}<em>${x.grade} 🪙</em></button></div><p>${C2.terrain}</p>`,!e&&!t&&!n){let e=[`free`,`arc`,`circle`];Q.querySelector(`.roadChoices`).insertAdjacentHTML(`afterbegin`,`<div class="alignments">${e.map((e,t)=>`<button id="path-${e}"><svg viewBox="0 0 46 26" width="46" height="26" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="${[`M6 21L40 5`,`M5 21Q8 -5 41 13`,`M23 4a9 9 0 1 0 .01 0M4 13H14M32 13H42M23 1V4M23 22V25`][t]}"/></svg>${C2[e]}<small>${e===`circle`?x.rotary:O.street.cost} 🪙</small></button>`).join(``)}</div>`);for(let t of e)Z(`path-`+t).onclick=()=>{d8=t,E8=void 0,f8=!1,p8=`street`,Eb=0,Q.close(),p5(`road`)}}if(Z(`hideMenu`).onclick=()=>Q.close(),Z(`newRoad`).onclick=()=>ex(),Z(`widen`).onclick=()=>ex(!0),Z(`fly`).onclick=()=>ex(!1,!0),Z(`tunnel`).onclick=()=>ex(!1,!1,!0),t||n){Q.querySelector(`.goal`).textContent=n?C2.tunnelHint:C2.liftHint,Q.querySelector(`p`).textContent=n?C2.tunnelRate+` · `+(x.tunnel+O.street.cost)+` 🪙`:C2.liftRate+` · `+x.viaduct+` 🪙`;let e=n?[`bore`,`unbore`]:[`raise`,`lower`,`dismantle`];Q.querySelector(`.roadChoices`).innerHTML=e.map((e,t)=>`<button id="lift-${e}"><b><svg width="50" height="16" viewBox="0 0 50 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="${n&&!t?`M3 13H12Q12 2 25 2Q38 2 38 13H47M18 13Q18 6 25 6Q32 6 32 13`:[`M2 13L15 4H35L48 13M17 4V13M33 4V13`,`M3 13H47M25 2V10M20 6L25 11L30 6`,`M19 2L31 14M31 2L19 14`][n?2:t]}"/></svg></b>${C2[e]}<em>${t?``:C2.street}</em></button>`).join(``);for(let t of e)Z(`lift-`+t).onclick=()=>{d8=void 0,E8=t,f8=!1,p8=`street`,Eb=0,Q.close(),p5(`road`)}}else{e&&(Z(`grade`).hidden=!0,Q.querySelector(`p`).hidden=!0);for(let t of o)Z(`way-`+t).onclick=()=>{d8=E8=void 0,f8=e,p8=t,Eb=0,Q.close(),p5(`road`)};Z(`grade`).onclick=()=>{Q.close(),ax=void 0,p5(`grade`)}}}var tx={nature:[`oak`,`pine`,`palm`,`cherry`,`flowers`,`bush`,`forest`],street:[`bench`,`stop`,`lamp`,`bin`,`sign`,`clock`,`flag`,`monument`],park:[`fountain`,`statue`,`square`,`gazebo`,`play`],beach:[`pier`,`sunbed`,`umbrella`,`beacon`],garden:[`fence`,`wall`,`path`],terrain:[`raise`,`lower`,`level`,`smooth`,`lake`]},nx={oak:`🌳`,pine:`🌲`,palm:`🌴`,cherry:`🌸`,flowers:`🌷`,bush:`🌿`,forest:`🌲🌳`,stop:`🚏`,bench:`🪑`,lamp:`💡`,bin:`🗑️`,sign:`🪧`,clock:`🕰️`,flag:`🚩`,monument:`🏛️`,fountain:`⛲`,statue:`🗿`,square:`🏘️`,gazebo:`🛖`,play:`🛝`,pier:`⚓`,sunbed:`🏖️`,umbrella:`⛱️`,beacon:`🌊`,fence:`🪵`,wall:`🧱`,path:`👣`,raise:`⛰️`,lower:`⛏️`,smooth:`〰️`,level:`🟩`,lake:`💧`},rx=`nature`,ix=`oak`,ax;function ox(){Q.dataset.view=`decor`;let e=Object.keys(tx),t={...N,...P};Q.innerHTML=`<div class="heading">${a4.title}<button id="hideMenu">×</button></div>
 <div class="greenTabs">${e.map(e=>`<button id="green-${e}" aria-pressed="${rx===e}">${a4[e]}</button>`).join(``)}</div>
 <div class="greenCards">${tx[rx].map(e=>`<button id="plant-${e}"><span>${nx[e]}</span>${a4[e]}<em>${t[e]} 🪙${d2(e)?` / `+a4.per:``}</em></button>`).join(``)}</div>
 <p>${rx===`terrain`?a4.open:rx===`beach`?a4.shore:a4.tips}</p>`,Z(`hideMenu`).onclick=()=>Q.close();for(let t of e)Z(`green-`+t).onclick=()=>{rx=t,ox()};for(let e of tx[rx])Z(`plant-`+e).onclick=()=>{Q.close(),Eb=0,Object.hasOwn(P,e)?(ax=e,p5(`grade`)):(ix=e,p5(`decor`))}}var Q=document.createElement(`dialog`);Q.id=`panel`,document.body.append(Q);var sx=document.createElement(`button`);sx.id=`stats`,document.body.append(sx);var cx=fy(J.board,J.rate),lx=`budget`,ux=e=>(e>=0?`+`:``)+e,dx=document.createElement(`div`);dx.id=`pins`,document.body.append(dx);var fx=[];function px(e,t,n,r=!1){let i=document.createElement(`div`);i.className=r?`gate`:`offline`,i.textContent=t,i.title=r?G.gate:G.isolated,dx.append(i),fx.push({node:i,point:sd(e),height:n})}var mx=function(e,t){let n=new uo,r=new hd().rotateX(-Math.PI/2);e.add(n);let i=(e,t)=>new tl({color:e,opacity:t,transparent:!0,depthWrite:!1,depthTest:!1}),a=i(1652805,.39),o=i(1464131,.77),s=i(0xfffddd,1);function c(e,t,i,a,o,s){if(!i||!a)return;let c=new yl(r,o);c.position.set(e,.04,t),c.scale.set(i,1,a),c.renderOrder=s,n.add(c)}let l,u,d=``,f=document.createElement(`dialog`);f.id=`parcel`;let p=document.createElement(`h3`),m=document.createElement(`p`),h=document.createElement(`button`),g=document.createElement(`button`);g.textContent=G.cancel,g.onclick=()=>f.close(),f.append(p,m,h,g),document.body.append(f);function _(e){let n=n2(l,e);n?(u=e,p.textContent=x2[e]+` · `+x2.buy,m.textContent=`+`+(n.size-e2(l)[e])+` `+x2.rows+` · `+(n.price?n.price+` 🪙 · `+n.people+` `+x2.free:x2.zero),h.disabled=l.cash<n.price,h.textContent=h.disabled?G.funds:x2.buy,h.onclick=()=>{f.close(),t(e,n.size)},f.open||f.showModal()):f.close()}let v=Ty.map(e=>{let t=document.createElement(`button`);return t.className=`expandEdge`,t.id=`expand-`+e,t.hidden=!0,t.title=x2[e]+` · `+x2.buy,t.setAttribute(`aria-label`,t.title),t.textContent=`+`,t.onclick=()=>_(e),document.body.append(t),{side:e,button:t}});return{update:function(e){l=e,f.open&&u&&_(u);let t=e2(e),r=JSON.stringify(t);if(d===r)return;d=r,n.clear();let i=-t.west-.5,p=t.east+.5,m=-t.north-.5,h=t.south+.5,g=(i+p)/2,v=(m+h)/2,y=Math.max(...Object.values(t))+60;c((i-y)/2,0,y+i,2*y,a,2),c((p+y)/2,0,y-p,2*y,a,2),c(g,(m-y)/2,p-i,y+m,a,2),c(g,(h+y)/2,p-i,y-h,a,2);for(let[e,t,n]of[[o,.26,3],[s,.116,4]]){for(let r of[i,p])c(r,v,t,h-m,e,n);for(let r of[m,h])c(g,r,p-i,t,e,n)}},draw:function(e,t,n,r,i=!1){let a=e2(l);for(let{side:o,button:s}of v){let c=o===`east`||o===`west`,u=(o===`west`||o===`north`?-1:1)*(a[o]+1.65),d=Math.min(a.east-2,Math.max(-a.west+2,t)),f=Math.min(a.south-2,Math.max(-a.north+2,n)),p=new H(c?u:d,0,c?o===`east`&&Math.abs(f+1)<92/r?-1+(f>0?92:-92)/r:f:u).project(e),m=(1+p.x)*innerWidth/2,h=(1-p.y)*innerHeight/2;s.hidden=i||!n2(l,o)||m<24||Math.abs(u-(c?t:n))>11||m>innerWidth-95||h<100||h>innerHeight-87,s.style.left=m+`px`,s.style.top=h+`px`}},modal:f,group:n}}(sb,(e,t)=>m5({type:`expand`,side:e,size:t})),hx=!1,gx=``,_x=0;function vx(){if(gx&&!$.active)try{C3({title:gx,city:J,camera:vb})}catch{Z(`online`).textContent=T2.failed,window.alert(T2.failed),clearInterval(_x)}}window.addEventListener(`pagehide`,vx);var $=function(e,t,n,r,i,a){let o=document.createElement(`dialog`),c=document.createElement(`button`),l=document.createElement(`div`);c.id=`online`,c.textContent=`☰ `+T2.main,o.id=`coop`,l.id=`notice`,l.hidden=!0,document.querySelector(`header div`).append(c),document.body.append(o,l);let u,d,p=``,m=!1,h=!1,g=0,_=0,b=new Map,S=[`#1d735c`,`#ae5237`,`#3f61a5`,`#934882`,`#725732`,`#077288`,`#bc355b`,`#616f29`,`#6455ab`,`#405c69`],C=e=>S[Object.keys(d.players).indexOf(e)],E=e=>o.querySelector(`#`+e),D=e=>o.querySelector(`#`+e);function O(e){let t=o.open?E(`feedback`):l;t.hidden=!1,t.textContent=e,clearTimeout(g),g=window.setTimeout(()=>t.hidden=!0,5e3)}function k(e){let t=e instanceof Error?e.message:`network`;/permission.denied/i.test(t)?O(w2.errors.rules):O(Object.hasOwn(w2.errors,t)?w2.errors[t]:w2.errors.network)}async function A(e){if(!d||!u)return!1;if(m)return e.type!==`tick`&&O(w2.wait),!1;m=!0;try{return await u.send(e),!0}catch(e){return k(e),!1}finally{m=!1}}let j=`<div class="heading"><b id="heading"></b><button id="dismissOnline" aria-label="`+w2.close+`">×</button></div><div id="feedback" hidden></div>`,M=new URL(location.href),N=M.searchParams.get(`city`)||``,P=-1;function ee(e,t){return e.players[t.uid].name+` · `+(t.to?`→ `+e.players[t.to].name+` · `+t.amount+` 🪙`:t.text)}let F=0,te=document.getElementById(`badge`);function ne(e){o.dataset.chat=String(e),e&&(F=0,te.hidden=!0)}let ie;function I(){o.innerHTML=j+`<div class="account"><div class="pair"><input id="invite" readonly><button id="copy">${w2.copy}</button></div>
 <h3>${w2.players}</h3><div id="players"></div>
 <details id="jointMenu"><summary>${K.title} · ${K.landTitle}</summary><div id="council"></div></details>
 <h3>🏛 ${w2.fund}</h3><div id="needFund"><p>${w2.price}</p><button id="buildFund">${w2.build} · ${x.fund} 🪙</button></div>
 <form id="transfer" class="pair"><select id="recipient" aria-label="${w2.partner}"></select><input id="amount" type="number" min="1" step="1" required placeholder="${w2.money}"><button>${w2.pay}</button></form>
 </div><div class="conversation"><h3>${w2.chat}</h3><div id="messages" aria-live="polite"></div>
 <form class="pair" id="chat"><input id="message" maxlength="240" required placeholder="${w2.write}"><button>${w2.send}</button></form>
 <div class="pair"><button id="ping">${w2.ping}</button>${[`👋`,`💚`,`👏`].map((e,t)=>`<button id="emo`+t+`">`+e+`</button>`).join(``)}</div>
 </div><div class="account"><p>${w2.saved}</p><button id="soloCopy">${r4.online}</button><button id="leave">${w2.leave}</button></div>`,ie=function(e,t,n,r,i){let a=``,o=``,c=(e,t,n=``)=>{let r=document.createElement(`button`);return r.type=`button`,r.textContent=e,r.onclick=t,n&&(r.id=n),r},l=(e,t=!1)=>{let n=document.createElement(`input`);return n.placeholder=e,n.setAttribute(`aria-label`,e),t&&(n.type=`number`,n.min=`1`,n.step=`1`,n.inputMode=`numeric`),n};return(u,d)=>{let p=u.council,m=Object.keys(u.players),h=e=>u.players[e]?.name??``,g=e=>[e.x+21,e.z+21].join(`, `),_=d&&L(d),y=_?u.city.board[_]:void 0,b=_&&p?.plots[_],x=e.querySelector(`#pledge`),S=p?.projects.find(e=>e.state===`open`);x&&S&&(x.max=String(Math.min(u.players[t].cash,ae(S.kind)-u4(S).paid)),x.valueAsNumber>Number(x.max)&&(x.value=x.max));let C=JSON.stringify([p,m,_,y?.owner,y?.kind,d&&t2(u.city,d)]);if(C===a)return;a=C;let E=e.querySelector(`#pledge`)?.value,D=p?.projects.find(e=>e.state===`open`),O=JSON.stringify([D?.id,_]),k=O===o;o=O,e.replaceChildren();let A=t=>{let n=document.createElement(`article`),r=document.createElement(`h3`);return r.textContent=t,n.append(r),e.append(n),n};function j(e,t){let n=document.createElement(`p`);n.textContent=t,e.append(n)}let M=A(K.title);if(j(M,K.help),!D){let e=document.createElement(`div`);e.className=`civicGrid`;for(let t of re)e.append(c(e6(t)+` · `+ae(t)+` 🪙`+(t===`bridge`?``:`
`+yo(t)),()=>r(t),`proposal-`+t));M.append(e),j(M,K.projectHint)}for(let e of[...p?.projects??[]].reverse()){let{yes:r,need:a,paid:o}=u4(e),s=ae(e.kind),d=e.id,f=A(e6(e.kind)+` · `+(e.state===`open`?r>=a?K.funding:K.noVote:K[e.state]));j(f,h(e.author)+` · `+g(e.at)+` · `+K.vote+` `+r+`/`+a),f.append(c(K.focus,()=>i(e.at)));let p=document.createElement(`progress`);p.max=s,p.value=o,f.append(p),j(f,K.ledger+` · `+o+` / `+s+` 🪙`);for(let[t,n]of Object.entries(e.paid))j(f,h(t)+` +`+n+` 🪙`);if(e.state===`open`){if(r<a){for(let t of e.members)j(f,(e.votes[t]===void 0?`○ `:e.votes[t]?`✓ `:`✕ `)+h(t));if(e.members.includes(t))for(let e of[!0,!1])f.append(c(e?K.yes:K.no,()=>n({type:`civic`,op:`vote`,id:d,yes:e}),e?`support`:`oppose`))}else{let r=l(K.amount,!0);r.id=`pledge`,r.max=String(Math.min(u.players[t].cash,s-o)),r.value=k&&E?String(Math.min(Number(E),Number(r.max))):r.max,f.append(r,c(K.contribute,()=>n({type:`civic`,op:`give`,id:d,amount:r.valueAsNumber}),`give`)),e.paid[t]&&f.append(c(K.withdraw,()=>n({type:`civic`,op:`withdraw`,id:d}),`withdraw`))}(e.author===t||u.host===t)&&f.append(c(K.cancel,()=>n({type:`civic`,op:`cancel`,id:d}),`voidProject`))}}let N=A(K.landTitle);if(d&&_&&t2(u.city,d)){let e={x:d.x,z:d.z};j(N,g(e)+(b?` · `+K.plot+` · `+h(b):``));let r=l(K.note);r.id=`mapNote`,r.maxLength=40,r.value=p?.notes.find(e=>e.uid===t&&L(e.at)===_)?.text??``,N.append(r,c(K.save,()=>n({type:`civic`,op:`note`,at:e,text:r.value}),`saveNote`));let i=!s(u.city.board)[_]&&!f(e.x,e.z)&&!v(e.x,e.z,o2(u.city))?.water;if(i&&!b&&N.append(c(K.claim+` · 100 🪙`,()=>n({type:`civic`,op:`claim`,at:e}),`buyPlot`)),i&&b===t||y?.owner===t&&w(y.kind)){j(N,K.details);let r=document.createElement(`select`);r.id=`offerBuyer`,r.add(new Option(K.partner,``));for(let e of m)e!==t&&r.add(new Option(h(e),e));let a=l(K.price,!0);a.id=`offerPrice`,N.append(r,a);let o=t=>N.append(c(K[t]+` · `+K.offer,()=>n({type:`civic`,op:`offer`,at:e,buyer:r.value,amount:a.valueAsNumber,mode:t}),`offer-`+t));i?o(`land`):y&&(y.contracts?.length||o(`sale`),T(y.kind)&&y.kind!==`fund`&&o(`access`))}}else j(N,K.target);j(N,K.landHelp);for(let e of p?.notes??[])N.append(c(`📌 `+h(e.uid)+` · `+e.text,()=>i(e.at)));for(let e of[...p?.deals??[]].reverse()){let r=e.id,a=A(K[e.mode]+` · `+(e.state===`open`?K.active:e.state===`done`?K.done:e.state===`released`?K.released:K.void));j(a,h(e.seller)+` → `+h(e.buyer)+` · `+e.amount+` 🪙`),j(a,(e.title&&w(e.title)?G[e.title]+` · `:``)+g(e.at)),a.append(c(K.focus,()=>i(e.at))),e.state===`done`&&e.mode===`access`&&t===e.buyer&&a.append(c(K.release+` · `+K.free,()=>n({type:`civic`,op:`release`,id:r}))),e.state===`open`&&(t===e.buyer&&a.append(c(K.accept,()=>n({type:`civic`,op:`accept`,id:r}),`accept-`+r)),t===e.buyer||t===e.seller)&&a.append(c(K.decline,()=>n({type:`civic`,op:`decline`,id:r})))}}}(E(`council`),p,A,e=>{o.close(),t(e)},e=>{o.close(),t(`move`),i(e)}),E(`heading`).textContent=d.title,E(`soloCopy`).onclick=()=>S3({title:d.title,city:s6(d,p),camera:y}),c.textContent=`● `+w2.button,E(`dismissOnline`).onclick=()=>o.close(),D(`invite`).value=M.href,E(`copy`).onclick=async()=>{D(`invite`).select();try{await navigator.clipboard.writeText(M.href),O(w2.copied)}catch{D(`invite`).focus(),D(`invite`).select()}},E(`buildFund`).onclick=()=>{o.close(),t(`fund`)},E(`ping`).onclick=()=>{o.close(),t(`move`),h=!0,O(w2.place)},E(`leave`).onclick=()=>{M.searchParams.delete(`city`),location.assign(M.href)},E(`chat`).onsubmit=async e=>{e.preventDefault();let t=D(`message`);await A({type:`chat`,text:t.value})&&(t.value=``)};for(let e=0;e<3;e++){let t=E(`emo`+e);t.onclick=()=>void A({type:`chat`,text:t.textContent})}E(`transfer`).onsubmit=async e=>{e.preventDefault(),await A({type:`pay`,to:D(`recipient`).value,amount:D(`amount`).valueAsNumber})&&(D(`amount`).value=``,O(w2.ok))}}function oe(){if(!d)return;let e=d,t=E(`recipient`),n=t.value;t.replaceChildren(new Option(w2.partner,``)),E(`players`).replaceChildren();for(let[n,r]of Object.entries(e.players)){let e=document.createElement(`div`),i=document.createElement(`b`);e.style.color=C(n),e.textContent=`● `+r.name+(n===p?` `+w2.you:``),i.textContent=r.cash.toLocaleString(`tr-TR`)+` 🪙`,e.append(i),E(`players`).append(e),n!==p&&t.add(new Option(r.name,n))}t.value=n,ie?.(e,r()),E(`needFund`).hidden=c6(e.city),E(`transfer`).hidden=!E(`needFund`).hidden,E(`messages`).replaceChildren(...e.log.map(t=>{let n=document.createElement(`div`);return n.textContent=ee(e,t),n.style.color=C(t.uid),n})),E(`messages`).scrollTop=E(`messages`).scrollHeight}c.onclick=()=>{d?(ne(!1),o.showModal(),oe()):se.show(`home`)};let se=function(e,t,n,r){let i,a=`home`,o=`home`,s=!1,c=document.querySelector(`header strong`),l=new URL(location.href);function u(t){c.textContent=t,c.setAttribute(`title`,t),document.body.classList.remove(`opening`),e.classList.remove(`lobby`),e.close(),e.oncancel=null}function d(c,l=``,p=``){if(r())return;a=c,e.classList.add(`lobby`),e.innerHTML=`<div class="brand"></div><h2></h2><div id="feedback" hidden></div><form></form>`;let m=e.querySelector(`form`);m.onsubmit=e=>e.preventDefault();let h=e.querySelector(`h2`),g=e.querySelector(`.brand`),_=document.querySelector(`header svg`).cloneNode(!0);_.querySelector(`clipPath`).id=`menuDisc`,_.querySelector(`g`).setAttribute(`clip-path`,`url(#menuDisc)`),g.append(_,y2.title);let v=(e,t,n,r=``)=>{let i=document.createElement(`button`);if(i.id=e,i.type=`button`,i.textContent=t,i.onclick=n,r){let e=document.createElement(`small`);e.textContent=r,i.append(e)}return m.append(i),i},y=(e,t,n=24)=>{let r=document.createElement(`input`);return r.id=e,r.placeholder=t,r.setAttribute(`aria-label`,t),r.maxLength=n,r.required=!0,m.append(r),r};function b(e){let t=document.createElement(`p`);t.textContent=e,m.append(t)}function x(e,t,n){let r=v(e,t,()=>{});r.type=`submit`,m.onsubmit=e=>{e.preventDefault(),n()}}let S=t6(`solo45`,void 0),C=t=>{let n=e.querySelector(`#feedback`);n.hidden=!1,n.textContent=t};function w(){try{return S&&x3(S),!0}catch{return C(r4.failed),!1}}if(c===`archive`){h.textContent=r4.title,b(r4.hint),S&&(v(`downloadCity`,r4.export,()=>S3(S),S.title+` · `+T2.day+` `+S.city.day),v(`backupNow`,r4.save,()=>{w()&&d(`archive`)}));let t=document.createElement(`input`);t.type=`file`,t.accept=`.json,application/json`,t.hidden=!0,t.id=`backupFile`,m.append(t),v(`importCity`,r4.import,()=>t.click()),t.onchange=async()=>{let n=t.files?.[0];if(n)try{if(n.size>8388608)throw Error();let r=y3(await n.text());if(!t.isConnected||!e.open)return;i=r,d(`review`)}catch{C(r4.invalid),t.value=``}};let n=b3();n.length||b(r4.empty),n.forEach(({save:e,time:t},n)=>v(`snapshot`+n,e.title+` · `+T2.day+` `+e.city.day,()=>{i=e,d(`review`)},new Date(t).toLocaleString(`tr-TR`)))}else if(c===`review`&&i){let e=i;h.textContent=e.title,b(T2.day+` `+e.city.day+` · 🪙 `+e.city.cash.toLocaleString(`tr-TR`)),b(r4.warn),v(`loadBackup`,r4.confirm,()=>{if(w()){try{C3(e,!!S)}catch{C(r4.failed);return}s=!0,u(e.title),t(e.title,e),i=void 0}}),v(`downloadSnapshot`,r4.export,()=>S3(e))}else if(c===`home`||c===`new`){if(c===`home`)h.textContent=T2.tag,v(`newCity`,`＋  `+T2.newCity,()=>d(`new`)),v(`continue`,T2.resume,()=>{S&&(s=!0,u(S.title),t(S.title,S))},S?S.title+` · `+T2.day+` `+S.city.day:T2.local).disabled=!S,v(`multiplayer`,T2.multi,()=>d(`multi`)),v(`archive`,r4.title,()=>d(`archive`));else{h.textContent=T2.newCity;let e=y(`soloTitle`,w2.title);b(S?S.title+` · `+T2.replace:T2.save),x(`startCity`,S?T2.confirm:T2.start,()=>{let n=bv(e.value);n?w()&&(s=!0,u(n),t(n)):(e.setCustomValidity(w2.errors.name),e.reportValidity())}),e.oninput=()=>e.setCustomValidity(``)}}else if(c===`multi`)h.textContent=T2.multi,v(`hostCity`,w2.create,()=>d(`create`)),v(`joinCity`,T2.join,()=>{o=`multi`,d(`join`)}),v(`past`,T2.history,()=>d(`history`)),b(w2.hint);else if(c===`history`){h.textContent=T2.history;let e=n6();e.length||b(T2.empty),e.forEach((e,t)=>v(`visit`+t,e.title,()=>{o=`history`,d(`join`,e.code,e.title)},e.code))}else{let e=c===`create`;h.textContent=e?w2.create:T2.join,l&&b(p||T2.guest);let t=y(`nick`,T2.nickname);t.value=localStorage.getItem(`cityNick`)||``;let r=e?y(`townTitle`,w2.title):void 0,i=!e&&!l?y(`joinCode`,w2.code,1024):void 0;x(c,e?w2.create:w2.join,()=>n(e,t.value.trim(),r?.value.trim()??``,l||i?.value.trim().split(`city=`).pop()?.split(/[&#]/)[0]||``))}c!==`home`&&v(`back`,`← `+T2.back,f),s&&v(`returnGame`,T2.close,()=>{r()||e.close()}),e.oncancel=e=>{e.preventDefault(),f()},e.open||e.showModal()}function f(){r()||(a===`home`?s&&e.close():(a===`join`&&l.searchParams.has(`city`)&&(l.searchParams.delete(`city`),history.replaceState(null,``,l)),d(a===`join`?o:a===`review`?`archive`:a===`archive`||a===`new`||a===`multi`?`home`:`multi`)))}document.body.classList.add(`opening`);let p=l.searchParams.get(`city`);return o=`multi`,p&&/^[a-f0-9]{18}$/.test(p)?d(`join`,p):d(`home`),{show:d,close:u}}(o,a,async function(r,i,a,s){if(!m){if(!i||r&&!a)return O(w2.errors.name);if(!r&&!/^[a-f0-9]{18}$/.test(s))return O(w2.errors.code);m=!0,O(w2.pending);try{u??=await(await h6(async()=>{let{connect:e}=await import(`./firebase-client-Dq8o4bkc.js`);return{connect:e}},[],import.meta.url)).connect(),N=await u.enter(r?``:s,a,i),p=u.uid,localStorage.setItem(`cityNick`,i),M.searchParams.set(`city`,N),history.replaceState(null,``,M),u.listen(n=>{let r=!d,i=r||n.rev!==d?.rev,a=n.city.day!==d?.city.day,s=n.log.at(-1);if(!r&&s&&n.log.length&&(!o.open||o.dataset.chat!==`true`)){let e=d.log,t=n.log.indexOf(e.at(-1)),r=n.log.length<50?n.log.slice(e.length):t>=0?n.log.slice(t+1):n.log,i=r.filter(e=>e.text&&e.uid!==p);i.length&&(F+=i.length,te.textContent=String(F),te.hidden=!1),r.length&&!o.open&&O(ee(n,s))}let c=n.council?.deals.at(-1);!r&&c?.buyer===p&&c.id!==d?.council?.deals.at(-1)?.id&&O(K.newDeal+` · `+n.players[c.seller].name+` · `+c.amount+` 🪙`);let l=n.council?.projects.at(-1);r||!l||o.open||l.id===d?.council?.projects.at(-1)?.id&&l.state===d?.council?.projects.at(-1)?.state||O(l.state===`open`?K.proposed:K[l.state]),d=n,r&&(r6(N,n.title),se.close(n.title),t(`move`),I(),o.open||o.showModal()),(i||a||n.players[p].cash!==P)&&e(s6(n,p),i||a),P=n.players[p].cash,oe()},(e,t,r,i)=>{if(!d||!Object.hasOwn(d.players,e)||Date.now()-i>6e3)return;let a=r===`ping`?`📍`:Object.hasOwn(G,r)&&typeof G[r]==`string`?String(G[r]):``;b.set(e,{point:t,text:d.players[e].name+` `+a,color:C(e),time:i}),n()},k),setInterval(()=>{d&&!document.hidden&&u.clock()-d.clock>=x.daySeconds*1e3&&A({type:`tick`})},5e3)}catch(e){k(e)}finally{m=!1}}},()=>m);return setInterval(()=>{for(let[e,t]of b)Date.now()-t.time>6e3&&(b.delete(e),n())},1e3),window.addEventListener(`offline`,()=>{d&&O(w2.offline)}),{get council(){return d?.council},async propose(e,t){return await A({type:`civic`,op:`propose`,kind:e,at:{x:t.x,z:t.z}})?(ne(!1),o.showModal(),oe(),E(`jointMenu`).setAttribute(`open`,``),E(`jointMenu`).scrollIntoView(),!0):!1},ready:()=>Date.now()-_>=1200,chat(){d?(ne(!0),o.showModal(),oe(),D(`message`).focus()):se.show(`multi`)},openFund(){d&&(ne(!1),o.showModal(),oe(),E(`transfer`).scrollIntoView({block:`center`}))},panel:o,marks:b,get uid(){return p},get active(){return!!d},get host(){return!d||p===d.host},ownerColor:e=>d&&e?C(e):void 0,owner:e=>e?d?.players[e]?.name:``,play:e=>A({type:`play`,cmd:e}),signal(e,t,n=!1){e&&d&&u&&(!h||n)&&(!h&&Date.now()-_<1200||(_=Date.now(),u.signal(e,h?`ping`:t).catch(k),h&&(_+=4e3),h=!1))}}}((e,t)=>{(gx||!hx)&&(vb={..._b},hx=!0,clearInterval(_x),gx=``),J={...e,multiLot:!0,legacyRadius:!1},r5(),t&&o7(),f5()},p5,()=>{r5(),bb=!0},()=>vb.selected??null,e=>{vb={...vb,x:e.x,z:e.z},xb({type:`select`,...e})},(e,t)=>{gx=e,J=t?{...t.city,multiLot:!0,legacyRadius:!1}:i2(),J.jobs=!0,J.production=!0,vb=t?.camera??{..._b},p5(`move`),r5(),o7(),f5(),vx(),clearInterval(_x),_x=window.setInterval(()=>{$.panel.open||m5({type:`day`})},x.daySeconds*1e3)}),yx=`off`,bx=function(){let e=document.createElement(`canvas`);e.id=`tunnelOverlay`,e.hidden=!0,document.body.append(e);let t=e.getContext(`2d`),n=[];return{draw:(r,i,a,o,s,c)=>{if(n.length=0,e.hidden=!s,!s)return;let l=Math.min(devicePixelRatio,2),u=innerWidth,d=innerHeight;(e.width!==Math.round(u*l)||e.height!==Math.round(d*l))&&(e.width=Math.round(u*l),e.height=Math.round(d*l)),t.setTransform(l,0,0,l,0,0),t.clearRect(0,0,u,d),t.fillStyle=s===`map`?`rgba(10,31,47,.68)`:`rgba(12,37,49,.28)`,t.fillRect(0,0,u,d);let f=e=>{let t=new H(e.x,_(e.x,e.z,a)+.08,e.z).project(r);return[(1+t.x)*u/2,(1-t.y)*d/2]},p=Math.max(5,o*.48);function m(e,r,i){let a=f(e),o=f(r);function s(e,n){t.strokeStyle=e,t.lineWidth=n,t.stroke()}i===`#74e4ed`&&n.push({x:a[0],y:a[1],dx:o[0]-a[0],dy:o[1]-a[1],at:e}),t.beginPath(),t.moveTo(...a),t.lineTo(...o),t.lineCap=`round`,s(`#14283b`,p+5),s(i,p),s(`#254557`,p*.7),t.setLineDash([p*.24,p*.42]),s(i,Math.max(1.6,p*.085)),t.setLineDash([]);for(let e of[a,o])t.beginPath(),t.arc(...e,p*.55,0,Math.PI*2),t.fillStyle=`#193548`,t.fill(),s(i===`#74e4ed`?`#ffc365`:i,Math.max(2,p*.19))}for(let e of Object.values(i))e.span&&e.tunnel&&e.x<=e.span.x&&e.z<=e.span.z&&m(e,e.span,`#74e4ed`);c?.cells.length&&m(c.cells[0],c.cells.at(-1),c.bad?`#ff8274`:`#56f3a9`)},pick:function(e,t,r){let i=Math.max(18,r*.42),a;for(let r of n){let n=e-r.x,o=t-r.y,s=Math.max(0,Math.min(1,(n*r.dx+o*r.dy)/(r.dx*r.dx+r.dy*r.dy||1))),c=Math.hypot(n-s*r.dx,o-s*r.dy);c<i&&(i=c,a=r.at)}return a&&{x:a.x,z:a.z}}}}(),xx=e=>e===`bore`||e===`unbore`,Sx=!1,Cx,wx=document.createElement(`button`);wx.id=`layers`,wx.title=e4.title,wx.setAttribute(`aria-label`,e4.title),wx.innerHTML=`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 7L12 2L22 7L12 12Z M2 12L12 17L22 12 M2 17L12 22L22 17"/></svg>`,document.querySelector(`nav`).prepend(wx);var Tx=document.createElement(`div`);Tx.id=`picker`,Tx.popover=`auto`,wx.popoverTargetElement=Tx;var Ex=document.createElement(`button`);Ex.id=`legend`,document.body.append(Tx,Ex),Ex.hidden=!0;for(let e of Object.keys(E2)){let t=document.createElement(`button`);t.id=`map-`+e,t.textContent=E2[e],Tx.append(t),t.onclick=()=>n5(e)}var e5=function(e,t,n,r,i,a,o,s){let c=l4(e,32),l=l4(e,33),u=document.createElement(`dialog`),d=document.createElement(`div`),f=document.createElement(`button`);u.id=`wards`,d.id=`wardBar`,d.hidden=!0,f.id=`map-wards`,f.textContent=c4.title,document.body.append(u,d);let p=!1,m,h,g,_=!1,v=!1,y,b,S=(e,t,n)=>{let r=document.createElement(`button`);return r.id=e,r.textContent=t,r.onclick=n,r},C=(e,t)=>{let n=document.createElement(e);return n.textContent=t,n};function w(){let e=t();p&&(y!==e.wards||b!==e.cuts)&&(y=e.wards,b=e.cuts,c.draw(e,(e.wards??[]).map(e=>({color:_y[e.color],cells:e.cells})))),u.open&&g===void 0&&k(),m&&j()}function E(){p=!1,m=h=void 0,d.hidden=!0,u.close(),y=void 0,b=void 0,c.mesh.visible=l.mesh.visible=!1,document.body.classList.remove(`wardMode`),s()}function D(){p=!0,document.body.classList.add(`wardMode`),m=h=void 0,l.mesh.visible=!1,d.hidden=!1,d.replaceChildren(S(`wardList`,c4.title,D),S(`wardExit`,c4.finish,E)),g=void 0,w(),k(),u.open||u.showModal(),s()}function O(e){let t=C(`div`,``);t.className=`heading`,t.append(C(`b`,e),S(`wardClose`,`×`,()=>u.close())),u.replaceChildren(t)}function k(){let e=u.scrollTop;O(c4.compare);let o=function(e,t){let n=(e.wards??[]).map(e=>({w:e,pop:0,happy:0,workers:0,employed:0,income:0,education:0,health:0})),r=new Map;for(let e of n)for(let t of e.w.cells)r.set(t,e);for(let[n,i]of Object.entries(e.board)){let e=r.get(n);if(!e||!t.active.has(n))continue;let a=t.houses.get(i);if(a){e.pop+=a.residents,e.happy+=a.happy*a.residents,e.workers+=hv(a.residents),e.employed+=t.labor.jobs.get(i)?.length??0;for(let t of[`education`,`health`])my[t].some(e=>a.covered.has(e))&&(e[t]+=a.residents)}e.income+=a?.tax??t.commerce?.records.get(i)?.income??(T(i.kind)?-x.services[i.kind].fee:0)}return n}(t(),n());u.append(S(`wardNew`,`＋ `+c4.new,()=>A()),C(`p`,o.length?c4.hint:c4.empty));let s=(e,t)=>t?`%`+Math.round(e/t*100):c4.emptyStat;for(let e of o){let{w:t}=e,n=C(`article`,``),o=C(`div`,``);n.style.setProperty(`--accent`,_y[t.color]),o.className=`wardActions`,o.append(C(`strong`,t.name),S(`wardFocus`+t.id,c4.focus,()=>{u.close(),a(wy(t))})),t.owner===r()&&o.append(S(`wardEdit`+t.id,c4.edit,()=>A(t)));let c=C(`div`,``);c.className=`wardMetrics`;for(let[t,n]of[[c4.pop,e.pop],[c4.happy,s(e.happy,e.pop*100)],[c4.idle,s(e.workers-e.employed,e.workers)],[c4.income,Math.round(e.income)+` 🪙`],[c4.school,s(e.education,e.pop)],[c4.clinic,s(e.health,e.pop)]]){let e=C(`div`,String(t));e.append(C(`b`,String(n))),c.append(e)}let l=i(t.owner);n.append(o,C(`small`,t.cells.length+` `+c4.cells+(l?` · `+c4.owner+` `+l:``)),c),u.append(n)}u.scrollTop=e}function A(e){g=e?.id??0,_=!1,O(e?.name??c4.new);let n=document.createElement(`input`);n.id=`wardName`,n.maxLength=24,n.placeholder=c4.name,n.setAttribute(`aria-label`,c4.name),n.value=e?.name??``;let i=C(`p`,``);i.role=`alert`;let a=a=>{let s=n.value.trim().normalize(`NFC`);if((a===`create`||a===`rename`)&&(!s||/[<>\p{Cf}\p{Cc}]/u.test(s)||t().wards?.some(t=>t.id!==e?.id&&t.name.toLocaleLowerCase(`tr`)===s.toLocaleLowerCase(`tr`)))){i.textContent=c4.nameError;return}let c={type:`ward`,id:e?.id??0,mode:a,name:e&&a!==`rename`?e.name:s};if(a===`rename`||a===`delete`){if(!Cy(t(),c,r())){i.textContent=c4.nameError;return}v||(v=!0,o(c))}else m=c,u.close(),j()};if(u.append(C(`p`,c4.guide),n,i,S(`wardStart`,e?c4.rename:c4.start,()=>a(e?`rename`:`create`))),e){u.append(S(`wardAdd`,c4.add,()=>a(`add`)),S(`wardTrim`,c4.trim,()=>a(`trim`)));let e=S(`wardDelete`,c4.delete,()=>{_?a(`delete`):(_=!0,i.textContent=c4.sure,e.textContent=c4.yes)});u.append(e)}u.append(S(`wardBack`,c4.back,D)),e||n.focus()}function j(){if(!m)return;let e=t(),n=by(e,m.a,m.b),i=!!Cy(e,m,r()),a=m.a?m.b?n.length?i?n.length+` `+c4.cells:c4.invalid:c4.big:c4.second:c4.first,c=m,u=S(`wardOK`,c4.save,()=>{!v&&i&&(v=!0,u.disabled=!0,o(c))});u.disabled=!i||v;let f=C(`b`,m.name+` · `+a);d.replaceChildren(f,S(`wardCancel`,c4.cancel,D)),m.a&&d.append(S(`wardReset`,`↺`,()=>{m&&(m.a=m.b=void 0,j())})),d.append(u),l.draw(e,[{cells:m.a&&!m.b?by(e,m.a,m.a):n,color:m.b&&!i?`#d72c42`:m.mode===`trim`?`#e58b29`:`#17a977`}]),s()}return{shortcut:f,menu:D,refresh:w,stop:E,modal:u,get active(){return p},get drawing(){return!!m},get dragging(){return!!h},down(e){h=e??void 0},move(e){e&&m&&h&&(m.b?.x!==e.x||m.b?.z!==e.z)&&(e.x!==h.x||e.z!==h.z)&&(m.a=h,m.b=e,j())},cancel(){h=void 0},up(e){let t=h;h=void 0,e&&t&&m&&(e.x!==t.x||e.z!==t.z?(m.a=t,m.b=e):!m.a||m.b?(m.a=e,m.b=void 0):m.b=e,j())},result(e){v=!1,e?D():m?(j(),d.querySelector(`b`).textContent=c4.retry):u.open&&(u.querySelector(`[role="alert"]`).textContent=c4.retry)}}}(sb,()=>J,()=>cx,()=>$.uid||`local`,e=>$.owner(e),e=>{vb={...vb,x:e.x,z:e.z,scale:.8},bb=!0},m5,()=>{bb=!0}),t5=document.createElement(`button`);function n5(e){e5.active&&e5.stop(),Sx=!1,yx=e,Tx.hidePopover();for(let t of Tx.children)t.setAttribute(`aria-pressed`,String(t.id===`map-`+e));wx.setAttribute(`aria-pressed`,String(e!==`off`)),Ex.hidden=e===`off`,e!==`off`&&(Ex.textContent=E2[e]+` · `+(e===`trade`||e===`health`||e===`education`?e4.access:e4[e])+`  ✕`,p5(`move`)),r5(),C5()}function r5(){mx.update(J),cx=fy(J.board,J.rate,$.uid||void 0,!1,!0,!0,!1,!!J.jobs,!!J.production),dx.replaceChildren(),fx=[],e5.refresh();for(let e of J.wards??[]){px(wy(e),e.name,.55,!0);let t=fx.at(-1).node;t.className=`placeTag wardLabel`,t.style.background=_y[e.color],t.title=e.name}for(let e of $.council?.notes??[])px(e.at,`📌 `+e.text,.82,!0);for(let e of $.council?.projects??[])e.state===`open`&&px(e.at,`🏗 `+(e.kind===`bridge`?K.bridge:G[e.kind]),1,!0);if(yx===`owner`)for(let[e,t]of Object.entries($.council?.plots??{})){let[n,r]=e.split(`,`).map(Number);px({x:n,z:r},K.plot+` · `+$.owner(t),.15,!0)}for(let e of $.marks.values())px(e.point,e.text,.6,!0),fx.at(-1).node.style.background=e.color;if(!J.board[L({x:I.x-1,z:I.z})]&&!J.board[L(I)]?.names?.x&&px(I,G.gate,1,!0),yx!==`off`)for(let e of Object.values(J.board)){if(!w(e.kind)&&(e.kind!==`decor`||yx!==`owner`))continue;let t=yx===`owner`?{text:$.owner(e.owner)||e4.mine,color:$.ownerColor(e.owner)||`#206450`}:E3(yx,e,cx,J.rate);if(!t)continue;px(e,t.text,.78,!0);let n=fx.at(-1).node;n.className=`mood metric`,n.style.background=t.color,n.title=E2[yx]+` · `+G[e.kind]+` · `+t.text}else{for(let e of Object.values(J.board))w(e.kind)&&!cx.active.has(L(e))&&px(e,`!`,e.kind===`flats`?1.4+e.level*.335:1.25);for(let[e,t]of cx.houses){let n=dy(t.happy),r=hy[e.kind][0]+e.level-1;px(e,n.icon,.75+.335*r,!0);let i=fx.at(-1).node;i.className=`mood`,i.title=n.icon+` %`+t.happy+` · 🪙 `+Math.round(t.tax),i.setAttribute(`aria-label`,i.title)}let e=new Set;for(let t of Object.values(J.board))for(let n of Object.keys(t.names??{})){if(e.has(L(t)+n))continue;let r=Cv(J.board,t,n);for(let t of r)e.add(L(t)+n);let i=r.find(e=>se(e)&&e.x===I.x)??r[Math.floor((r.length-1)/2)],a=t.kind===`road`?.12:t.kind===`bridge`?.44:t.kind===`flats`?1.55+t.level*.34:1.22;px(i,t.names[n],cx.houses.has(t)?.45:a);let o=fx.at(-1).node;o.className=`placeTag`,o.title=t.names[n]}}let e=cx;sx.innerHTML=`<b>☀️ ${b2.day} ${J.day}</b> <b>👥 ${e.people}</b> <b>🙂 %${e.happiness}</b> <b>🪙 ${ux(e.net)}</b> ▾`,sx.title=b2.budget,Q.open&&i5()}function i5(){if(lx===`supply`)return function(){Q.dataset.view=`supply`;let e=Q.scrollTop,t=cx.commerce?.totals.map((e,t)=>{let n=(e,t,n)=>`<div class="supplyLine"><b>${e}</b><span>${s4.output} ${t} · ${s4.demand} ${n}</span></div><progress max="${n||1}" value="${Math.min(t,n)}"></progress>`;return`<article><strong>${s4.products[t]} → ${G[e.store]}</strong><small>${G[e.farm]} · ${G[e.mill]}</small>${n(s4.raw,e.raw,e.needed)}${n(s4.goods,e.output,e.demand)}<div class="supplyLine"><b>${s4.imported} · ${e.imports} ${s4.units}</b><span>${e.demand?s4.local+` %`+Math.round(100*Math.min(e.output/e.demand,1)):s4.empty}</span></div></article>`}).join(``)??``;Q.innerHTML=`<div class="heading">${s4.title}<button aria-label="${y2.close}">×</button></div><div class="goal">${s4.auto}</div>${t}<button id="backBudget">${s4.back}</button>`,Q.querySelector(`button`).onclick=()=>Q.close(),Z(`backBudget`).onclick=()=>{lx=`budget`,i5(),Q.scrollTop=0},Q.scrollTop=e}();if(lx===`families`)return function(){let e=vb.selected&&J.board[L(vb.selected)],t=e&&cx.houses.get(e);if(!e||!t){Q.close();return}let n=cx.labor.jobs.get(e)??[];Q.dataset.view=`families`;let r=yv(e,J.seed??0,n,t.covered),i=r.map((e,t)=>{let n=e.job?.kind,r=n&&w(n)?(o4.roles[n]??o4.clerk)+` · `+G[n]:o4.seeking;return(t%4==0?`<h3>`+o4.surnames[e.surname]+` `+o4.family+`</h3>`:``)+`<div class="citizen"><b>`+(e.child?`🎒 `:`👤 `)+o4.names[e.name]+`</b><small>`+(e.child?o4[e.school]+` · `+(e.attends?o4.students:o4.unplaced):r+` · `+o4[e.school])+`</small></div>`}).join(``),a=Q.scrollTop;Q.innerHTML=`<div class="heading">${o4.open} · ${r.length}<button aria-label="${y2.close}">×</button></div><div class="goal">${o4.effect} +${t.work} 🙂 · ${t.tax.toFixed(2)} 🪙</div>${i}<p class="houseNeeds"></p>`,Q.querySelector(`.houseNeeds`).textContent=d5(e),Q.querySelector(`button`).onclick=()=>Q.close(),Q.scrollTop=a}();if(lx===`decor`)return ox();if(lx===`roads`)return ex(C8,w8,T8);if(lx===`catalog`)return x8();Q.dataset.view=`budget`;let e=cx,t=c8.filter(e=>u2(J,e)>J.peak&&(e!==`fund`||$.active)).sort((e,t)=>u2(J,e)-u2(J,t))[0],n=t?b2.next+` · `+G[t]+` · `+u2(J,t)+` `+b2.people:b2.max,r=e2(J),i=r.east+r.west+1,a=Object.keys(x.rates);Q.innerHTML=`<div class="heading">${b2[lx]}<button aria-label="${y2.close}">×</button></div>
 <div class="goal">${n}</div><button id="supplyBtn">🌾 ${s4.title} ›</button><div class="rows">${[[b2.tax,e.gross],[b2.fees,e.fees],[b2.net,ux(e.net)],[b2.population,e.people],[o4.jobs,e.labor.employed+` / `+e.labor.slots],[o4.idle,e.labor.workers-e.labor.employed],[o4.unemployment,`%`+(e.labor.workers?Math.round(100*(1-e.labor.employed/e.labor.workers)):0)],[b2.happy,`%`+e.happiness],[b2.zone,i+` × `+(r.north+r.south+1)]].map(([e,t])=>`<div>`+e+`<b>`+t+`</b></div>`).join(``)}</div>
 ${b2.rate}<div class="rates">${a.map(e=>`<button id="rate-`+e+`" aria-pressed="`+(e===J.rate)+`">`+b2[e]+`<em>×`+x.rates[e].factor+` · `+ux(x.rates[e].mood)+` 🙂</em></button>`).join(``)}</div><p>${b2.growth}</p>`,Q.querySelector(`button`).onclick=()=>Q.close(),Z(`supplyBtn`).onclick=()=>{lx=`supply`,i5(),Q.scrollTop=0};for(let e of a)Z(`rate-`+e).disabled=!$.host,Z(`rate-`+e).onclick=()=>m5({type:`rate`,rate:e})}function a5(e){lx=e,C8=w8=T8=!1,lx===`catalog`&&(y8=``,v8=`all`,Q.replaceChildren()),i5(),Q.showModal()}t5.id=`map-tunnel`,t5.textContent=C2.underground,t5.onclick=()=>{n5(`off`),p5(`move`),Sx=!0,wx.setAttribute(`aria-pressed`,`true`),t5.setAttribute(`aria-pressed`,`true`),Z(`map-off`).setAttribute(`aria-pressed`,`false`),Ex.hidden=!1,Ex.textContent=C2.underground+` · `+(Object.values(J.board).some(e=>e.tunnel)?C2.portals:C2.emptyTunnel)+`  ✕`,bb=!0},Tx.append(t5,e5.shortcut),e5.shortcut.onclick=()=>{n5(`off`),p5(`move`),e5.menu()},Ex.onclick=()=>n5(`off`),sx.onclick=()=>a5(`budget`);var o5=m3(sb,!0,!0),s5,c5,l5;function u5(e){return ay(e)?` · `+ay(e)+` `+b2.radius:``}function d5(e){let t=J.board[L(e)];if(!t)return t2(J,e)?``:x2.outside;let n=cx.houses.get(t),r=t.kind;if(r===`decor`)return t.decor?a4[t.decor]:G.decor;if(r===`road`)return(se(e)?G.gate+` · `:``)+C2[t.road??`street`];if(!cx.active.has(L(e)))return(w(r)?E(r)?G.emptyHome:G.closed:G[r])+` · `+G.isolated;let i=mv(t)?` · 💼 `+(cx.labor.employers.get(t)??0)+`/`+mv(t):``,a=cx.commerce?.records.get(t);if(a&&(D(r)||S(r))){let e=cx.commerce?.totals.find(e=>e.store===r||e.mill===r||e.farm===r),t=S(r)?s4.output+` `+a.output+` `+s4.units:s4.customers+` `+a.clients+u5(r),n=e?` · `+G[e.farm]+` → `+G[e.mill]+` → `+G[e.store]:``,o=e&&e.farm!==r?` · `+s4.local+` `+a.local+` · `+s4.imported+` `+a.imported+` · `+s4.bonus+` +%`+Math.round(a.bonus*100):``;return G[r]+i+` · +`+a.income.toFixed(2)+` 🪙 · `+t+o+n}if(D(r))return G[r]+i+` · +`+x.shops[r].tax+` 🪙`+u5(r);if(n){let e=function(e){let t=t=>t.filter(t=>!t.some(t=>e.has(t))).map(e=>e[0]);return{public:t([[`park`,`garden`,`sports`,`pool`,`plaza`,`commons`,`stadium`],[`school`,`nursery`,`middle`,`high`,`university`,`library`],[`clinic`,`hospital`,`dental`,`ambulance`],[`fire`,`police`,`guard`,`rescue`]]),shops:t([[`market`,`mall`],[`cafe`,`bakery`,`restaurant`,`ice`,`pizza`,`patisserie`,`burger`],[`pharmacy`]])}}(n.covered),i=e=>e.map(e=>G[e]+(J.peak<u2(J,e)?` 🔒`+u2(J,e):``)).join(`, `),a=[e.public.length?y2.needs+` · `+i(e.public):``,e.shops.length?y2.shops+` · `+i(e.shops):``].filter(Boolean);return G[r]+` · `+b2.level+` `+t.level+` · `+dy(n.happy).icon+` %`+n.happy+` · +%`+n.bonus+` · `+Number(n.tax.toFixed(2))+` 🪙`+(n.beauty?` · 🌿 `+a4.bonus+` +`+n.beauty:``)+(n.shopMood?` · 🏪 +`+n.shopMood:``)+`
`+(a.join(`
`)||y2.complete)}return r===`fund`?G.fund:T(r)?G[r]+` · −`+x.services[r].fee+` 🪙 · +%`+x.services[r].bonus+i+u5(r):G[r]+` · `+G.linked}mb(new Set([...Object.keys(s(J.board)),...ye(J.board),...sv(J.board)]),o2(J)),wb.reset(J.board,o2(J),cx.houses),ub.reset(J.board,o2(J),C6(J.board,cx,J.day,J.seed??0),J.day),ub.update(performance.now()),r5();function f5(){s5=Cx=void 0,bb=!0,s8.textContent=`🪙 `+J.cash.toLocaleString(`tr-TR`);for(let e of Object.keys(a8))Z(e).setAttribute(`aria-pressed`,String(e===Y||e===`decor`&&Y===`grade`&&!!ax||e===`catalog`&&w(Y)));if(Z(`undo`).title=n4.undo+` · `+(J.history?.filter(e=>e.owner===($.uid||`local`)).length??Number(!!J.last)),Z(`multi`).hidden=Y!==`remove`,Z(`multi`).textContent=i8?n4.single:n4.batch,Z(`undo`).disabled=!J.last||J.cash+J.last.cost<0,Z(`turn`).hidden=!(Y===`road`&&!f8&&O[p8].one)&&Y!==`decor`,Z(`cancel`).hidden=Y===`move`,Z(`ok`).hidden=!X||!t8&&!i8,i8){if(!i8.length){n8=n4.select,Tb({}),Z(`ok`).hidden=!0;return}let e=_2(J,{type:`remove`,batch:i8,turn:0,at:i8[0]},$.uid||`local`);Z(`ok`).hidden=!1,Z(`ok`).disabled=!!e.error,n8=e.error?G[e.error]:i8.length+` `+n4.refund+` +`+Math.abs(e.cost)+` 🪙`,Tb(J.board,e.cells,!0,o2(J));return}if(!X){if(Tb({}),Y===`decor`){n8=a4[ix]+` · `+N[ix]+` 🪙`+(d2(ix)?` · `+a4.brush:f2(ix)?` · `+a4.shore:``);return}if(Y===`grade`&&ax){n8=a4[ax]+` · `+P[ax]+` 🪙`;return}if($.active&&ie(Y)){n8=K.prompt+` · `+(Y===`bridge`?K.bridge:G[Y])+` · `+ae(Y)+` 🪙`;return}n8=r8?n4.move+` · `+G[Y]+` · 0 🪙`:Y===`road`?d8?C2[d8]+` · `+(d8===`circle`?x.rotary+` 🪙`:C2.alignHint):E8?(xx(E8)?C2.tunnel:C2.fly)+` · `+C2[E8]:f8?C2.widen+` · `+C2[p8]:C2[p8]+` · `+O[p8].cost+` 🪙`+(k(p8)?` · `+(p8===`cycle`?C2.rideHint:C2.quietHint):``):Y===`move`?``:(w(Y)?G[Y]+` · `+yo(Y):G.tips[Y])+(Y===`remove`?``:` · `+M(Y)+` 🪙`);return}if($.active&&X.type===`remove`&&J.board[L(X.at)]?.owner!==$.uid){n8=w2.errors.owner,Z(`ok`).disabled=!0,Tb(J.board,[X.at],!0,o2(J));return}let e=$.active&&ie(X.type)?f4(J,X.type,X.at):_2(J,X,$.uid||`local`);if($.active&&!e.error&&$.council){let t=$.council,n=t.projects.find(e=>e.state===`open`),r=new Set(n?.site.split(`|`)??[]);if(e.cells.some(e=>{let n=t.plots[L(e)];return r.has(L(e))||n&&(n!==$.uid||ie(X.type))&&!J.board[L(e)]})){n8=K.reserved,Z(`ok`).disabled=!0,Tb({},e.cells,!0,o2(J));return}}if(w(X.type)&&(!e.error||e.error===`funds`)&&(s5=e.board[L(X.at)]),Z(`ok`).disabled=!!e.error,n8=e.error?(e.error===`flat`&&w(X.type)?y2.dryLand:G[e.error])+(e.error===`locked`&&w(X.type)?` · `+u2(J,X.type)+` 👥`:``):(X.type===`road`&&X.road&&!X.widen&&!X.alignment&&!X.lift?C2[X.road]:X.alignment?C2[X.alignment]:X.lift?(xx(X.lift)?C2.tunnel:C2.fly)+` · `+C2[X.lift]:X.widen?C2.widen+` · `+C2[p8]:X.decor?a4[X.decor]:X.sculpt?a4[X.sculpt]:G[Y])+(w(Y)?` · `+yo(Y):``)+` · `+(e.cost<0?`+`:`−`)+Math.abs(e.cost)+` 🪙`,$.active&&ie(X.type)&&!e.error&&(n8=K.prompt+` · `+(X.type===`bridge`?K.bridge:G[X.type])+` · `+e.cost+` 🪙`),X.decor||X.sculpt?(e.error===`flat`&&(n8=a4.dry),e.error===`shore`&&(n8=a4.shore),e.error===`same`&&(n8=a4.unchanged),e.error===`bounds`&&(n8=a4.max),e.error===`occupied`&&X.sculpt&&(n8=a4.open),!e.error&&e.cells.length>1&&X.decor&&(n8+=` · `+e.cells.length+` `+a4.per)):!e.error&&X.type!==`remove`&&X.type!==`grade`&&!X.lift&&!fe(e.board).has(L(X.at))?n8+=` · `+G.isolated:s5&&!e.error&&(n8+=u5(s5.kind)),!e.error&&X.type===`road`){let t=e.cells.filter(t=>e.board[L(t)]?.kind===`bridge`&&!J.board[L(t)]).length;t&&(n8+=` · `+G.bridge+` × `+t)}xx(X.lift)?(Cx={cells:e.error===`liftLength`&&X.end?[X.at,X.end]:e.cells,bad:!!e.error||X.lift===`unbore`},Tb({})):Tb(X.type===`remove`?J.board:X.sculpt||e.error&&(w(X.type)||X.decor)?{}:e.board,!e.error&&X.lift===`raise`?e.cells.map(t=>lv(e.board).get(L(t))??t):!e.error&&w(X.type)?[X.at]:e.cells,!!e.error||X.type===`remove`,o2(J))}function p5(e){e5.active&&e5.stop(),(Sx||e!==`move`&&yx!==`off`)&&n5(`off`),i8=r8=void 0,Y=e,Z(`turn`).textContent=Y===`road`?[`→`,`↓`,`←`,`↑`][Eb]:`↻ `+G.turn,e8=X=null,xb({type:`clear`}),f5()}function m5(e){if($.active){if(`at`in e&&ie(e.type)){$.propose(e.type,e.at).then(e=>{o8(e?`fund`:`error`),e&&p5(`move`)});return}e.type!==`day`&&$.play(e).then(t=>{o8(t?e.type:`error`),e.type===`ward`&&e5.result(t),!t&&e.type===`undo`&&(n8=n4.blocked,bb=!0),t&&((`from`in e&&e.from||`batch`in e&&e.batch)&&p5(`move`),X=null,f5())});return}let t=v2(J,e,`local`);if(o8(t===J?`error`:e.type),t===J){e.type===`ward`&&e5.result(!1),e.type===`undo`&&(n8=n4.blocked,bb=!0),Sb.animate([{transform:`translateX(-53%)`},{transform:`translateX(-47%)`},{transform:`translateX(-50%)`}],180);return}let n=![`day`,`rename`,`expand`,`ward`].includes(e.type)||Object.keys(t.board).some(e=>t.board[e].level!==J.board[e].level);if(e.type===`day`&&J.day%5==0&&gx)try{x3({title:gx,city:J,camera:vb})}catch{window.alert(r4.auto)}J=t,e.type===`ward`&&e5.result(!0),(`from`in e&&e.from||`batch`in e&&e.batch)&&p5(`move`),vx(),r5(),n?o7():e.type===`day`&&ub.reset(J.board,o2(J),C6(J.board,cx,J.day,J.seed??0),J.day),e.type!==`day`&&(X=null),f5(),s8.animate([{transform:`scale(1.25)`},{transform:`scale(1)`}],300)}function h5(){Eb=(Eb+1)%4,X&&={...X,turn:Eb},f5(),Z(`turn`).textContent=Y===`road`?[`→`,`↓`,`←`,`↑`][Eb]:`↻ `+Eb*90+`°`}for(let e of Object.keys(a8))Z(e).onclick=()=>e===`undo`?m5({type:`undo`}):e===`decor`?a5(`decor`):e===`road`?a5(`roads`):e===`catalog`?a5(`catalog`):p5(e);Z(`online`).addEventListener(`click`,vx),Z(`turn`).onclick=h5,Z(`cancel`).onclick=()=>p5(`move`),Z(`multi`).onclick=()=>{i8=i8?void 0:[],X=null,f5()},Z(`ok`).onclick=()=>{i8?i8.length&&m5({type:`remove`,at:i8[0],turn:0,batch:i8}):X&&m5(X)},f5();function g5(e){let t=a7(e);t8=e.pointerType!==`mouse`,t&&e8&&S8===void 0&&(t.x!==e8.x||t.z!==e8.z)&&(S8=Math.abs(t.z-e8.z)>Math.abs(t.x-e8.x)),X=t&&Y!==`move`?{type:Y,decor:Y===`decor`?ix:void 0,sculpt:Y===`grade`?ax:void 0,from:r8,at:Y===`road`&&d8===`circle`?t:e8??t,alignment:Y===`road`?d8:void 0,end:t,road:p8,lift:Y===`road`?E8:void 0,widen:Y===`road`&&f8,turn:Eb,round:!0,zFirst:S8}:null,f5()}var _5=document.createElement(`button`);_5.id=`familyBtn`,_5.textContent=o4.open,_5.onclick=()=>a5(`families`);var v5=document.createElement(`div`);v5.id=`editTools`,v5.innerHTML=`<button id="moveLot">${n4.move}</button><button id="copyLot">${n4.copy}</button>`,v5.onclick=e=>{let t=vb.selected;if(!t)return;let n=J.board[L(t)];if(!n||!w(n.kind)||$.active&&n.owner!==$.uid)return;let r=e.target===Z(`moveLot`);(r||e.target===Z(`copyLot`))&&(p5(n.kind),r?r8={x:t.x,z:t.z}:b8(n.kind),f5())};var y5=document.createElement(`div`);y5.id=`meter`,y5.hidden=!0,document.body.append(y5);var b5=0,x5=0;function S5(){if(ab.render(sb,cb),y5.hidden)return;let e=performance.now();if(!b5)b5=e,x5=0;else if(x5++,e-b5>=1e3){let t=performance.memory;y5.textContent=Number((x5*1e3/(e-b5)).toFixed(1))+` FPS · `+ab.info.render.triangles.toLocaleString(`tr-TR`)+` `+i4.tri+(t?` · `+i4.heap+` `+Math.round(t.usedJSHeapSize/1048576)+` MiB`:``),x5=0,b5=e}}function C5(){let{x:e,z:t,angle:n,scale:r,selected:i}=vb;yb=Math.max(innerWidth/23,innerHeight/16,Math.min(innerWidth,innerHeight)/12)*r;let a=innerWidth/(2*yb),o=innerHeight/(2*yb);Object.assign(cb,{left:-a,right:a,top:o-0/(2*yb),bottom:-o-0/(2*yb)}),cb.position.set(e+40*Math.sin(n),45,t+40*Math.cos(n)),cb.lookAt(e,0,t),cb.updateProjectionMatrix();let s=function(e,t,n,r,i){let a=Math.cos(i),o=Math.sin(i),s=Math.abs(a),c=Math.abs(o),l=r/.747,u=n*s+l*c,d=n*c+l*s;function f(r,i,u=0){let d=r-e,f=i-t,p=u*(s+c);return Math.abs(d*a-f*o)<=n+p&&Math.abs(d*o+f*a)<=l+p}return{includes:f,regions:function(){let n=[];for(let r=y4(e-u-7);r<=y4(e+u+7);r++)for(let e=y4(t-d-7);e<=y4(t+d+7);e++)f((r+.5)*8-.5,(e+.5)*8-.5,11)&&n.push(r+`,`+e);return n}}}(e,t,a,o,n),c=wb.display(s,r<v4[ib].lod);(pb(e,t,a,o,n)||c)&&(lb.position.set(e-23,34,t+10),lb.target.position.set(e,0,t),ab.shadowMap.needsUpdate=!0),cb.updateMatrixWorld();let l=Y===`road`&&xx(E8);bx.draw(cb,J.board,o2(J),yb,Sx?`map`:l?`tool`:null,l?Cx:void 0),mx.draw(cb,e,t,yb,Sx||Y===`road`&&(!!d8||!!E8)),gb.visible=!!i,i&&gb.position.set(i.x,_(i.x,i.z,o2(J))+.08,i.z),function(e){if(e&&ay(e.kind)||(e=void 0),e===c5&&(!e||l5===J.board))return;c5=e,l5=J.board;let t=e?[...oy(J.board,[e],ay(e.kind),cx.active).keys()].map(e=>J.board[e]):[];o5(J.board,t,!1,o2(J))}(X?s5:Y===`move`&&i?J.board[L(i)]:void 0);let u=n8||i&&d5(i)||(i?[i.water?y2.water:_(i.x,i.z,o2(J))>.01?y2.hill:y2.land,i.x+21,i.z+21].join(` · `):y2.hint),d=i?J.board[L(i)]:void 0,f=d?.shared?K.public:$.owner(d?.owner),p=$.active&&d?.owner!==$.uid,m=p&&d?Object.values(d.names??{}).join(` · `):``;Sb.classList.toggle(`needs`,!!d&&(E(d.kind)||D(d.kind)||S(d.kind))&&Y===`move`),Cb.display(f&&Y===`move`?[m,u,f].filter(Boolean).join(` · `):u,i&&Y===`move`&&!se(i)&&!p?J.board[L(i)]:void 0),i&&d&&w(d.kind)&&!p&&Y===`move`?(Sb.contains(v5)||Sb.append(v5),Z(`copyLot`).disabled=u2(J,d.kind)>J.peak,Z(`copyLot`).title=Z(`copyLot`).disabled?n4.locked+` `+u2(J,d.kind):M(d.kind)+` 🪙`):v5.remove(),Y===`move`&&d&&cx.houses.has(d)?Sb.contains(_5)||Sb.append(_5):_5.remove(),S5();let h=[];for(let{node:e,point:t,height:n}of fx){if(e.classList.contains(`wardLabel`)&&!e5.active&&(r>.95||yx!==`off`)||!s.includes(t.x,t.z,6)){e.hidden||=!0;continue}!e.classList.contains(`mood`)&&!e.classList.contains(`placeTag`)&&(e.hidden=!1);let i=new H(t.x,n+_(t.x,t.z,o2(J)),t.z).project(cb),a=(1+i.x)*innerWidth/2,o=(1-i.y)*innerHeight/2;if(e.classList.contains(`mood`)&&(e.hidden=a<-20||o<-20||a>innerWidth+20||o>innerHeight+40,e.hidden))continue;let c=e.classList.contains(`placeTag`)?Math.min(92,14+(e.textContent?.length??0)*3.6):20;e.classList.contains(`placeTag`)&&(e.hidden=Y!==`move`||h.some(e=>Math.abs(e.x-a)<e.w+c&&Math.abs(e.y-o)<32),e.hidden)||(h.push({x:a,y:o,w:c}),e.style.left=(1+i.x)*innerWidth/2+`px`,e.style.top=(1-i.y)*innerHeight/2+`px`)}bb=!1}function w5(){ab.setPixelRatio(Math.min(devicePixelRatio,v4[ib].ratio)),ab.setSize(innerWidth,innerHeight),C5()}window.onresize=w5,w5();var T5=document.querySelector(`dialog`);T5.querySelector(`button`).onclick=()=>T5.close(),document.querySelectorAll(`nav button,aside button`).forEach(e=>e.addEventListener(`click`,()=>{let t=e.id;t!==`audio`&&t!==`layers`&&(t===`help`?T5.showModal():t===`chatButton`?$.chat():xb(t===`home`?{type:`reset`}:t===`left`||t===`right`?{type:`rotate`,value:t===`left`?-.3:.3}:{type:`zoom`,value:t===`plus`?1.24:1/1.24}))}));var E5=new Set;window.onkeydown=e=>{e5.modal.open||(mx.modal.open?e.code===`Escape`&&mx.modal.close():$.panel.open||T5.open||Q.open||Cb.modal.open||(s7&&e.code===`Escape`?d7(!1):(E5.add(e.code),e.code===`Escape`&&p5(`move`),e.code===`KeyR`&&(Y===`decor`||Y===`road`&&!f8&&O[p8].one)&&h5())))},window.onkeyup=e=>E5.delete(e.code);var e7=performance.now();function t7(e){let t=Math.min(.05,(e-e7)/1e3)*480/yb;e7=e;let n=+E5.has(`KeyD`)-E5.has(`KeyA`),r=+E5.has(`KeyS`)-E5.has(`KeyW`);!n&&!r||mx.modal.open||$.panel.open||T5.open||Q.open||Cb.modal.open||xb({type:`pan`,dx:n*t,dz:r*t});let i=!db.matches&&!mx.modal.open&&!Q.open&&!$.panel.open&&!T5.open&&!Cb.modal.open&&e-fb>v4[ib].interval;i&&(ub.update(e),fb=e),bb?C5():i&&S5(),!y5.hidden&&b5&&e-b5>3e3&&y5.textContent!==i4.idle&&(y5.textContent=i4.idle,b5=0),requestAnimationFrame(t7)}requestAnimationFrame(t7),ob.oncontextmenu=e=>e.preventDefault(),ob.onwheel=e=>{e.preventDefault(),xb({type:`zoom`,value:Math.exp(-.001*e.deltaY)})};var n7=new Map,r7=null;window.onblur=()=>{e8=null,E5.clear(),n7.clear(),r7=null};var i7=e=>new ui(e.clientX,e.clientY);ob.onpointerdown=e=>{ob.setPointerCapture(e.pointerId),n7.set(e.pointerId,i7(e)),e5.drawing&&!e.button&&n7.size===1?(e5.down(a7(e)),r7=null):(n7.size>1?(e5.cancel(),e8=X=null,f5()):!e.button&&(Y===`road`||Y===`decor`&&d2(ix))&&(S8=void 0,e8=a7(e),g5(e)),r7=!e.button&&n7.size===1?i7(e):null)},ob.onpointermove=e=>{if(e5.dragging){e5.move(a7(e));return}$.active&&$.ready()&&$.signal(a7(e),Y);let t=n7.get(e.pointerId);if(!t){!i8&&Y!==`move`&&e.pointerType===`mouse`&&!e.buttons&&g5(e);return}if(e8){g5(e);return}let n=i7(e);if(!(r7&&r7.distanceTo(n)<6)){if(r7=null,n7.set(e.pointerId,n),n7.size===2){let e=[...n7.values()].find(e=>e!==n),r=t.clone().sub(e),i=n.clone().sub(e);Math.min(r.length(),i.length())>5&&(xb({type:`zoom`,value:i.length()/r.length()}),xb({type:`rotate`,value:i.angle()-r.angle()}))}else e.buttons&2?xb({type:`rotate`,value:(n.x-t.x)*.008}):xb({type:`pan`,dx:(t.x-n.x)/yb,dz:(t.y-n.y)/yb/.7474})}},ob.onpointercancel=e=>{e5.cancel(),e8=X=null,f5(),n7.delete(e.pointerId),r7=null},ob.onpointerup=e=>{if(n7.delete(e.pointerId),e5.dragging){e5.up(a7(e));return}if(i8){if(!r7)return;r7=null;let t=a7(e);if(!t)return;let n=i8.findIndex(e=>L(e)===L(t)),r=J.board[L(t)];if(n>=0)i8.splice(n,1);else if(!r||se(t)||$.active&&r.owner!==$.uid||i8.length>=24){n8=r?se(t)?G.entry:i8.length>=24?n4.limit+` 24`:w2.errors.owner:G.empty,bb=!0;return}else i8.push(t);f5();return}if(e8||r7&&Y!==`move`){g5(e),e8=r7=null,X&&!t8&&m5(X);return}if(s7){r7=null;return}if(!r7)return;r7=null;let t=a7(e);$.signal(t,Y,!0),t?(xb({type:`select`,...t}),J.board[L(t)]?.kind===`fund`&&$.openFund()):xb({type:`clear`})};function a7(e){if(Y===`road`&&E8===`unbore`){let t=bx.pick(e.clientX,e.clientY,yb);if(t)return t}let t=new tm;t.setFromCamera(new ui(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),cb);let n=0,r=new H;for(let e=0;e<9;e++)t.ray.intersectPlane(new bc(new H(0,1,0),-n),r),n=_(r.x,r.z,o2(J));if(Y===`road`&&E8&&!xx(E8)&&E8!==`raise`){let e=new H;for(let r of[.91,.65,.35]){t.ray.intersectPlane(new bc(new H(0,1,0),-n-r),e);let i={x:Math.round(e.x),z:Math.round(e.z)};if(lv(J.board).has(L(i)))return i}}let i=Math.round(r.x),a=Math.round(r.z);return v(i,a,o2(J))?!e5.drawing&&(Y===`move`||Y===`remove`)?c(J.board,{x:i,z:a}):{x:i,z:a}:null}function o7(){mb(new Set([...Object.keys(s(J.board)),...ye(J.board),...sv(J.board)]),o2(J)),wb.reset(J.board,o2(J),cx.houses),ub.reset(J.board,o2(J),C6(J.board,cx,J.day,J.seed??0),J.day),ub.update(performance.now()),ab.shadowMap.needsUpdate=!0}var s7=!1,c7=document.createElement(`button`);c7.id=`cameraMenu`,c7.title=t4.camera,c7.setAttribute(`aria-label`,t4.camera),c7.innerHTML=`<svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"><path d="M2 7H7L9 4H15L17 7H22V20H2Z"/><circle cx="12" cy="13" r="4"/></svg>`,wx.after(c7);var l7=document.createElement(`dialog`);l7.id=`views`;var u7=document.createElement(`div`);function d7(e){s7=e,e&&p5(`move`),document.body.classList.toggle(`photo`,e),mx.group.visible=!e,hb(!e),C5()}function f7(){let e=`views5-`+($.active?new URL(location.href).searchParams.get(`city`):`solo-`+J.seed);l7.innerHTML=`<div class="heading">${t4.camera}<button id="closeViews">×</button></div><button id="photo">${t4.photo}</button>`,l7.insertAdjacentHTML(`beforeend`,`<fieldset id="quality"><legend>${i4.title}</legend>${Object.keys(v4).map(e=>`<button id="quality-${e}" aria-pressed="${e===ib}">${i4[e]}</button>`).join(``)}</fieldset><button id="monitor" aria-pressed="${!y5.hidden}">${i4.monitor}</button>`),Z(`monitor`).onclick=()=>{y5.hidden=!y5.hidden,b5=x5=0,y5.textContent=i4.idle,Z(`monitor`).setAttribute(`aria-pressed`,String(!y5.hidden))};for(let e of Object.keys(v4))Z(`quality-`+e).onclick=()=>{if(e===ib)return;ib=e;try{localStorage.setItem(`quality`,e)}catch{}let t=v4[e].shadow;ab.shadowMap.enabled=!!t,lb.shadow.map?.dispose(),lb.shadow.map=null,lb.shadow.mapSize.setScalar(t||1024),ab.shadowMap.needsUpdate=!0;for(let t of l7.querySelectorAll(`#quality button`))t.setAttribute(`aria-pressed`,String(t.id===`quality-`+e));w5()};Z(`closeViews`).onclick=()=>l7.close(),Z(`photo`).onclick=()=>{l7.close(),d7(!0)};for(let t=1;t<=3;t++){let n=e+`-`+t,r;try{r=JSON.parse(localStorage.getItem(n)||`null`)}catch{}let i=r&&[r.x,r.z,r.angle,r.scale].every(Number.isFinite)&&r.scale>0,a=document.createElement(`div`);a.innerHTML=`<button id="view${t}" ${i?``:`disabled`}>${t4.slot} ${t}</button><button id="save${t}" ${i?`class="remove"`:``}>${i?t4.remove:t4.save}</button>`,l7.append(a),i&&(Z(`view`+t).onclick=()=>{l7.close();let{x:e,z:t,angle:n,scale:i}=r;vb={...y,x:e,z:t,angle:n,scale:i},p5(`move`),C5(),vx()}),Z(`save`+t).onclick=()=>{let{x:e,z:t,angle:r,scale:a}=vb;try{i?localStorage.removeItem(n):localStorage.setItem(n,JSON.stringify({x:e,z:t,angle:r,scale:a}))}catch{window.alert(t4.failed)}f7()}}l7.open||l7.showModal()}u7.id=`photoTools`,u7.innerHTML=`<button id="snap">${t4.download}</button><button id="leavePhoto">${t4.exit} ×</button>`,document.body.append(l7,u7),Z(`leavePhoto`).onclick=()=>d7(!1),Z(`snap`).onclick=()=>{C5(),ob.toBlob(e=>{if(!e)return window.alert(t4.failed);let t=document.createElement(`a`);t.download=`Ciykent-`+Date.now()+`.png`,t.href=URL.createObjectURL(e),t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),3e4)})},c7.onclick=f7;export{h2 as a,Ey as i,o6 as n,x as o,i2 as r,u6 as t};