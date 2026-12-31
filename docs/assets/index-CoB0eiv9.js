(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var W={neighborSupport:.5,rotary:220,viaduct:40,tunnel:66,cash:2e3,previousCash:450,milestones:{middle:32,high:64,university:150,hospital:90,museum:60,theatre:48,mall:120,hotel:72,office:96,cinema:56,bank:48,tech:28,restaurant:20},repeat:{shop:20,service:32},plaza:1200,commons:1800,stadium:3200,station:3600,airport:4800,walkRange:{plaza:24,commons:36,stadium:48,station:56,airport:80,parking:16,park:12,guard:23,clinic:16,dental:15,nursery:24,library:25,ambulance:32,rescue:31,school:33,garden:34,police:42,fire:40,theatre:36,middle:49,sports:45,museum:50,pool:44,high:60,hospital:120,university:144,fund:0,market:13,pharmacy:17,book:11,flower:8,toy:10,cafe:9,bakery:20,ice:6,pizza:14,patisserie:21,burger:22,barber:7,vet:18,bike:19,fashion:28,tech:30,restaurant:29,bank:26,gym:27,office:39,hotel:48,cinema:46,furniture:47,mall:96},commerce:{radius:4,points:5,max:20},startArea:{west:26,east:14,north:20,south:20},expansionStep:6,homeIncome:[{min:70,share:1,icon:`😄`},{min:50,share:.7,icon:`🙂`},{min:40,share:.5,icon:`😐`},{min:25,share:.2,icon:`😟`},{min:0,share:.1,icon:`😢`}],legacyCash:3e3,publicMultiplier:1.6,moodPerBonus:3.5,fund:300,playerLimit:10,road:10,bridge:40,refund:.5,daySeconds:30,house:100,family:250,flats:600,parking:300,park:250,school:800,clinic:900,fire:700,library:600,cabin:140,bungalow:160,stone:190,terrace:210,duplex:290,villa:390,mansion:490,loft:450,studio:500,residence:850,tower:1100,chalet:330,middle:950,high:1150,university:1900,nursery:380,hospital:1550,dental:550,ambulance:660,police:680,rescue:790,guard:470,garden:450,sports:650,museum:940,theatre:820,pool:580,wheat:320,mill:520,pasture:420,dairy:620,orchard:380,juice:680,cotton:480,textile:860,timber:550,sawmill:960,plants:{wheat:{tax:18,unlock:8},mill:{tax:31,unlock:12},pasture:{tax:23,unlock:16},dairy:{tax:37,unlock:20},orchard:{tax:21,unlock:24},juice:{tax:40,unlock:28},cotton:{tax:27,unlock:36},textile:{tax:51,unlock:44},timber:{tax:32,unlock:52},sawmill:{tax:57,unlock:60}},market:180,pharmacy:230,mall:1450,fashion:330,book:240,flower:120,tech:500,furniture:480,toy:220,cafe:160,restaurant:350,bakery:180,ice:140,pizza:260,patisserie:240,burger:280,barber:160,hotel:960,cinema:720,bank:800,gym:390,vet:320,bike:200,office:1200,grade:20,shops:{market:{tax:16,unlock:0},pharmacy:{tax:22,unlock:4},mall:{tax:130,unlock:48},fashion:{tax:30,unlock:8},book:{tax:22,unlock:6},flower:{tax:12,unlock:0},tech:{tax:46,unlock:16},furniture:{tax:44,unlock:16},toy:{tax:20,unlock:6},cafe:{tax:16,unlock:0},restaurant:{tax:34,unlock:10},bakery:{tax:18,unlock:0},ice:{tax:14,unlock:4},pizza:{tax:25,unlock:8},patisserie:{tax:23,unlock:6},burger:{tax:27,unlock:8},barber:{tax:16,unlock:0},hotel:{tax:89,unlock:32},cinema:{tax:66,unlock:24},bank:{tax:74,unlock:28},gym:{tax:36,unlock:12},vet:{tax:29,unlock:8},bike:{tax:19,unlock:4},office:{tax:110,unlock:40}},homes:{cabin:{tax:19,people:4,unlock:0},bungalow:{tax:21,people:4,unlock:0},stone:{tax:25,people:5,unlock:0},terrace:{tax:29,people:6,unlock:4},duplex:{tax:40,people:9,unlock:8},villa:{tax:54,people:7,unlock:12},mansion:{tax:65,people:12,unlock:16},loft:{tax:59,people:14,unlock:20},studio:{tax:68,people:16,unlock:24},residence:{tax:112,people:26,unlock:40},tower:{tax:145,people:36,unlock:52},chalet:{tax:46,people:8,unlock:10},house:{tax:15,people:4,unlock:0},family:{tax:35,people:8,unlock:8},flats:{tax:80,people:20,unlock:32}},services:{plaza:{unlock:0,bonus:10,fee:0,radius:24},commons:{unlock:0,bonus:16,fee:0,radius:36},stadium:{unlock:0,bonus:20,fee:0,radius:48},station:{unlock:0,bonus:21,fee:0,radius:56},airport:{unlock:0,bonus:24,fee:0,radius:80},middle:{fee:34,bonus:21,radius:5,unlock:18},high:{fee:40,bonus:22,radius:6,unlock:26},university:{fee:60,bonus:28,radius:8,unlock:52},nursery:{fee:12,bonus:11,radius:3,unlock:4},hospital:{fee:52,bonus:26,radius:7,unlock:40},dental:{fee:18,bonus:13,radius:4,unlock:10},ambulance:{fee:21,bonus:15,radius:5,unlock:16},police:{fee:23,bonus:16,radius:5,unlock:12},rescue:{fee:26,bonus:17,radius:5,unlock:22},guard:{fee:14,bonus:12,radius:4,unlock:6},garden:{fee:14,bonus:13,radius:4,unlock:6},sports:{fee:20,bonus:16,radius:5,unlock:14},museum:{fee:30,bonus:20,radius:6,unlock:26},theatre:{fee:25,bonus:18,radius:5,unlock:20},pool:{fee:18,bonus:14,radius:4,unlock:12},parking:{fee:8,bonus:6,radius:4,unlock:0},park:{fee:5,bonus:10,radius:3,unlock:0},school:{fee:30,bonus:20,radius:5,unlock:12},clinic:{fee:35,bonus:20,radius:5,unlock:24},fire:{fee:25,bonus:15,radius:4,unlock:20},library:{fee:20,bonus:15,radius:4,unlock:16},fund:{fee:0,bonus:0,radius:0,unlock:0}},rates:{low:{factor:.8,mood:10},normal:{factor:1,mood:0},high:{factor:1.25,mood:-20}},levels:[1,1.5,2],maxBonus:75,baseMood:35,minMood:70,growthDays:2,zones:[{people:0,size:14,price:0},{people:16,size:17,price:500},{people:40,size:20,price:1e3}]},cl=e=>Object.hasOwn(W.plants,e),Tp={...W.plants,...W.homes,...W.services,...W.shops},am=e=>Object.hasOwn(Tp,e),i=e=>Object.hasOwn(W.services,e),a=e=>Object.hasOwn(W.homes,e),o=e=>Object.hasOwn(W.shops,e),s={median:{cost:32,lanes:4,one:!1,width:.92},grove:{cost:18,lanes:2,one:!1,width:.56},walkway:{cost:6,lanes:0,one:!1,width:.46},cycle:{cost:8,lanes:0,one:!1,width:.56},street:{cost:10,lanes:2,one:!1,width:.64},lane:{cost:6,lanes:1,one:!0,width:.4},avenue:{cost:14,lanes:2,one:!0,width:.64},boulevard:{cost:24,lanes:4,one:!1,width:.84},express:{cost:36,lanes:6,one:!1,width:.94}},c=e=>e===`walkway`||e===`cycle`,l=[`median`,`grove`,`walkway`,`cycle`];function u(e,t){let n=s[e],r=s[t];return c(e)||c(t)||n.one!==r.one||n.lanes>r.lanes||r.cost<n.cost?null:r.cost-n.cost}function d(e,t=!1){return!t&&!y(e)&&i(e)&&e!==`fund`?Math.round(W[e]*W.publicMultiplier):W[e]}var f={oak:18,pine:16,palm:24,cherry:32,flowers:10,bush:10,forest:12,rail:28,tram:18,depot:320,tramStop:140,stop:65,bench:20,lamp:28,bin:12,sign:16,fountain:140,statue:120,square:90,gazebo:100,play:90,pier:70,sunbed:26,umbrella:30,beacon:180,fence:10,wall:16,path:8,clock:160,flag:30,monument:150},p={raise:30,lower:24,level:20,smooth:20,lake:120},m={radius:3,points:2,max:8},h={mood:5,income:.08,jobsPerTile:2},g=[[`wheat`,`mill`,`bakery`],[`pasture`,`dairy`,`market`],[`orchard`,`juice`,`cafe`],[`cotton`,`textile`,`fashion`],[`timber`,`sawmill`,`furniture`]],_={perWorker:8,clientsPerSlot:4,localBonus:.3,rawBonus:.15,baseStaff:.25},v=[`plaza`,`commons`,`stadium`,`station`,`airport`,`bridge`],y=e=>v.includes(e),b=e=>e===`bridge`?2400:W[e],x={population:[0,8,16,32,48,64,90,120,150],prizes:[0,60,90,120,150,180,220,260,320],homes:{mansion:32,residence:48,tower:64},personal:[[2,50],[1,60],[3,100]],shared:[[2,90],[5,120],[75,160]],editionDays:3},S={prices:{low:{appeal:1.75,revenue:.8},normal:{appeal:1,revenue:1},high:{appeal:.55,revenue:1.15}},targets:[12,32],categories:[[`market`,`mall`],[`cafe`,`ice`,`patisserie`,`bakery`],[`burger`,`restaurant`,`pizza`]],levelBonus:.15},C={house:[1,1],cabin:[1,1],bungalow:[1,1],stone:[1,1],family:[1,1],terrace:[2,1],duplex:[2,1],villa:[2,2],mansion:[3,2],loft:[1,2],studio:[1,1],residence:[2,2],tower:[2,2],flats:[2,1],chalet:[1,2],nursery:[1,2],school:[2,2],middle:[3,2],high:[3,3],university:[4,4],library:[2,1],clinic:[1,1],hospital:[4,3],dental:[1,1],ambulance:[2,1],police:[2,2],guard:[1,1],fire:[2,2],rescue:[2,1],parking:[2,2],park:[1,1],garden:[2,2],sports:[3,2],pool:[2,3],museum:[3,2],theatre:[2,2],fund:[1,1],wheat:[3,2],mill:[2,2],pasture:[3,2],dairy:[2,2],orchard:[3,2],juice:[2,2],cotton:[3,2],textile:[3,2],timber:[3,2],sawmill:[3,2],plaza:[3,3],commons:[4,3],stadium:[4,4],station:[5,3],airport:[6,4],market:[1,1],pharmacy:[1,1],mall:[4,4],fashion:[1,2],book:[1,1],flower:[1,1],tech:[2,1],furniture:[3,2],toy:[1,1],cafe:[1,1],restaurant:[2,1],bakery:[1,1],ice:[1,1],pizza:[1,1],patisserie:[1,1],burger:[1,1],barber:[1,1],hotel:[2,3],cinema:[3,2],bank:[2,1],gym:[2,1],vet:[1,1],bike:[1,1],office:[2,2]},w=e=>C[e].join(`×`),T=e=>e.plot?{x:e.plot.x+(e.plot.w-1)/2,z:e.plot.z+(e.plot.d-1)/2}:e;function E(e){let t=e.plot;return t?Array.from({length:t.w*t.d},(e,n)=>({x:t.x+n%t.w,z:t.z+Math.floor(n/t.w)})):[e]}var D=[[0,1],[1,0],[0,-1],[-1,0]];function O(e,t,n){let[r,i]=C[t],[a,o]=D[n],s=a?i:r,c=a?r:i;return Array.from({length:r},(e,t)=>t).sort((e,t)=>Math.abs(e-(r-1)/2)-Math.abs(t-(r-1)/2)).map(t=>({x:e.x-(a?a>0?s-1:0:t),z:e.z-(o?o>0?c-1:0:t),w:s,d:c}))}var k=new WeakMap;function A(e){let t=k.get(e);if(!t){t={...e};for(let n of Object.values(e))if(n.plot)for(let e of E(n))t[e.x+`,`+e.z]=n;k.set(e,t)}return t}function j(e,t){let n=A(e)[t.x+`,`+t.z];return n?.plot?{x:n.x,z:n.z}:t}var ee=e=>3*Math.sin(e*.32+.5)-4;function M(e,t,n){let r=Math.imul(e,374761393)^Math.imul(t,668265263)^n;return(((r=Math.imul(r^r>>>13,0x4bf19f61))^r>>>16)>>>0)/4294967296}function te(e,t,n){return Math.abs(!n&&Math.abs(e)<24?e-ee(t):e-ne(Math.round((e+6)/54),t,n))}function ne(e,t,n){if(!n&&e===0)return ee(t);let r=n??0,i=M(e,0,r)*6.28;return e*54-6+4*Math.sin(.135*t+i)+2*Math.sin(.21*t+M(e,1,r)*6.28)+4*M(e,2,r)-2}function re(e,t){return e>=21&&e<=26&&Math.abs(t)<=96}function ie(e,t,n){let r=Math.floor(e/10),i=Math.floor(t/10),a=0;for(let o=r-1;o<=r+1;o++)for(let r=i-1;r<=i+1;r++){let i=M(o,r,n);if(i<.38)continue;let s=e-(o+.2+M(o,r,n^131)*.6)*10,c=t-(r+.2+M(o,r,n^897)*.6)*10,l=(s*s+c*c)/(18+26*i);l<1&&(a+=(.4+i*1.5)*(1-l)**2)}let o=Math.max(Math.abs(e-18)-6,Math.abs(t)-3),s=Math.max(Math.abs(e-23.5)-3.5,Math.abs(t)-97);return a*Math.max(0,Math.min(1,o/4,s/3))}var ae=[[-10,-5],[5,-8],[9,4],[-4,10],[-14,12],[15,-12],[12,15],[-13,-15]];function N(e,t,n){let r=te(e,t,n.seed);for(let i of n)i.sculpt===`lake`&&(r=Math.min(r,Math.hypot(i.x-e,i.z-t)));return r}function oe(e,t,n=[]){let r=N(e,t,n);if(r<1.62)return Math.max(-.48,(r-1.62)*.62);let i=n.seed?ie(e,t,n.seed):0;if(!n.seed&&Math.max(Math.abs(e),Math.abs(t))>21&&(i=ie(e,t,123456)*Math.min(1,(Math.max(Math.abs(e),Math.abs(t))-21)/4)),!n.seed)for(let[n,r]of ae){let a=((e-n)**2+(t-r)**2)/32;a<1&&(i+=1.5*(1-a)**2)}for(let r of n){if(r.sculpt){let n=Math.hypot(e-r.x,t-r.z);if(n>=2.4||r.sculpt===`lake`)continue;let a=Math.min(1,(2.4-n)/(r.sculpt===`level`?1.3:2.4)),o=a*a*(3-2*a);r.sculpt===`raise`||r.sculpt===`lower`?i=Math.max(0,Math.min(3,i+(r.sculpt===`raise`?.42:-.42)*o)):i+=((r.target??0)-i)*o*(r.sculpt===`smooth`?.75:1);continue}let n=Math.max(0,Math.min(1,(Math.hypot(e-r.x,t-r.z)-1.5)/3));i*=n*n*(3-2*n)}let a=te(e,t,n.seed);return i*Math.min(1,(a-1.62)/1.6,r<a?(r-1.62)/.82:1)}var se=(e,t,n=[])=>Math.max(-.12,oe(e,t,n));function ce(e,t,n=[]){if(!Number.isSafeInteger(e)||!Number.isSafeInteger(t)||n.seed===void 0&&Math.max(Math.abs(e),Math.abs(t))>20)return null;let r=N(e,t,n)<1.5;return{x:e,z:t,water:r,y:r?-.12:Math.max(0,oe(e,t,n))}}var le={x:0,z:0,angle:.57,scale:1,grid:!1,selected:null};function ue(e,t,n={west:20,east:20,north:20,south:20},r=[]){let i=(e,t,n)=>Math.min(n+(r.seed===void 0?0:5),Math.max(-t-(r.seed===void 0?0:5),e));switch(t.type){case`pan`:return{...e,x:i(e.x+t.dx*Math.cos(e.angle)+t.dz*Math.sin(e.angle),n.west,n.east),z:i(e.z+t.dz*Math.cos(e.angle)-t.dx*Math.sin(e.angle),n.north,n.south)};case`rotate`:return{...e,angle:e.angle+t.value};case`zoom`:return{...e,scale:Math.min(3,Math.max(.65,e.scale*t.value))};case`grid`:return{...e,grid:!e.grid};case`reset`:return{...le,grid:e.grid};case`select`:return{...e,selected:ce(t.x,t.z,r)};case`clear`:return{...e,selected:null}}}var de={x:14,z:-1};function fe(){let e={};for(let t=de.x;t<=20;t++)for(let n of[0,-1])e[t+`,`+n]={x:t,z:n,kind:`road`,turn:0,level:1,progress:0,road:`avenue`,dir:n===de.z?2:0};return e}var pe=({x:e,z:t})=>(t===0||t===-1)&&e>=de.x&&e<=20,P=({x:e,z:t})=>e+`,`+t,me=({x:e,z:t})=>[{x:e+1,z:t},{x:e-1,z:t},{x:e,z:t+1},{x:e,z:t-1}];function he(e,t,n=0){let r=[1,3,0,2],i=me(t).flatMap((t,n)=>e[P(t)]?.kind===`road`?[r[n]]:[]);return i.includes(n)?n:i[0]??n}function ge(e,t){return e.kind===`road`&&t.kind===`road`?(!e.ports||e.ports.includes(P(t)))&&(!t.ports||t.ports.includes(P(e))):[e,t].every(n=>n.kind!==`bridge`||(n.axis===`z`?e.x===t.x:e.z===t.z))}function _e(e,t){let n=me(t);if(t.kind===`road`)for(let r of[-1,1])for(let i of[-1,1]){let a=e[t.x+r+`,`+(t.z+i)];a?.kind===`road`&&(t.ports||a.ports)&&ge(t,a)&&n.push({x:a.x,z:a.z})}return n}function ve(e,t=!1){let n=[{x:20,z:de.z}],r=A(e),i=new Set;if(e[P(n[0])]?.kind!==`road`)return i;i.add(P(n[0]));for(let a of n){let{kind:o,span:s}=e[P(a)];s&&!i.has(P(s))&&e[P(s)]?.span&&(i.add(P(s)),n.push(s));for(let s of _e(e,e[P(a)])){let l=P(r[P(s)]??s),u=e[l]?.kind;t&&c(e[l]?.road)||u&&u!==`decor`&&!i.has(l)&&(o!==`road`||u!==`road`||ge(e[P(a)],e[l]))&&(o!==`bridge`&&u!==`bridge`||ge(e[P(a)],e[l])&&!am(u))&&(i.add(l),am(u)||n.push(s))}}return i}function ye(e,t=0){return e.family??(Math.imul(e.x,73856093)^Math.imul(e.z,19349663)^t)>>>0}var be=e=>a(e.kind)?Math.round(W.homes[e.kind].people*W.levels[e.level-1]):0,xe=e=>cl(e.kind)?4:(o(e.kind)||i(e.kind))&&e.kind!==`fund`?E(e).length*h.jobsPerTile:0,Se=e=>2*Math.floor(e/4)+Math.min(e%4,2),Ce=new WeakMap,F=new WeakMap;function we(e,t,n=!1){let r=n?Ce:F,i=r.get(e);return i||(i=function(e,t){let n=new Map,r=new Map,i=0,o=0,s=0,c=[],l=[];for(let t of e)a(t.kind)&&c.push(t),xe(t)&&(l.push(t),i+=xe(t),n.set(t,0));let u=(e,t)=>e.x-t.x||e.z-t.z;c.sort(u),l.sort(u);let d=new Set(e.filter(e=>e.incident?.kind===`health`).map(e=>e.owner)),f=e=>Math.floor(Se(be(e))*(d.has(e.owner)?.75:1)),p=0,m=0;for(let e of c){let t=f(e);o+=t,p=Math.max(p,t),r.set(e,[])}for(let e=0;e<p&&s<i;e++)for(let i of c){let a=l[m];if(!a)break;if(e>=f(i))continue;r.get(i).push(a);let o=n.get(a)+1;n.set(a,o),s++,t?(o===xe(a)?l.splice(m,1):m++,m>=l.length&&(m=0)):o===xe(a)&&m++}return{slots:i,workers:o,employed:s,jobs:r,employers:n}}(t,n),r.set(e,i)),i}function Te(e,t,n,r){let i=ye(e,t),a=0;return Array.from({length:be(e)},(e,t)=>{let o=t%4>=2,s=[`school`,`middle`,`high`,`university`][(i+t)%4],c=o?void 0:n[a++],l=c&&[`school`,`middle`,`high`,`university`,`hospital`,`clinic`,`dental`,`vet`,`pharmacy`].includes(c.kind)?`university`:s;return{family:Math.floor(t/4),surname:(i+Math.floor(t/4)*7)%16,name:(Math.floor(i/17)+t*5)%24,child:o,school:l,attends:o&&r.has(s),job:c,workplace:c&&P(c)}})}var Ee=e=>e.trace??e,I=(e,t)=>Math.hypot(t.x-e.x,t.z-e.z),et=(e,t)=>e.x===t.x&&e.z===t.z;function tt(e){return Array.from({length:8},(t,n)=>{let r=Math.cos(-n*Math.PI/4),i=Math.sin(-n*Math.PI/4);return{x:e.x+Math.round(r),z:e.z+Math.round(i),trace:{x:e.x+r,z:e.z+i}}})}function nt(e){let t=A(e);for(let n of Object.values(e)){if(n.circle!==void 0){let t=n.circle;if(!t||!Number.isSafeInteger(t.x)||!Number.isSafeInteger(t.z)||Math.max(Math.abs(t.x-n.x),Math.abs(t.z-n.z))>1)return!1;let r=e[P(t)];if(r?.decor!==`fountain`||!r.circle||!et(r.circle,t))return!1;if(et(n,t)){if(n.kind!==`decor`||n.trace)return!1;let r=tt(t);if(r.some((n,i)=>{let a=e[P(n)];return!a?.circle||!et(a.circle,t)||!a.trace||I(a.trace,n.trace)>1e-4||!a.ports?.includes(P(r[(i+1)%8]))||!a.ports.includes(P(r[(i+7)%8]))||a.ports.some(e=>!r.some(t=>P(t)===e)&&(i%2==1||e!==P({x:n.x*2-t.x,z:n.z*2-t.z})))}))return!1}else if(!n.trace)return!1}if(n.trace!==void 0){if(!n.trace||n.kind!==`road`||n.road!==`street`||n.span||pe(n)||!n.ports||![n.trace.x,n.trace.z].every(Number.isFinite)||Math.max(Math.abs(n.trace.x-n.x),Math.abs(n.trace.z-n.z))>.501)return!1;for(let t of n.ports){let r=e[t];if(!r||r.kind!==`road`||!ge(n,r))continue;let i=r.x-n.x,a=r.z-n.z;if(Math.max(Math.abs(i),Math.abs(a))!==1)return!1;if(i&&a){let t=e[n.x+`,`+r.z],i=e[r.x+`,`+n.z];if(t&&i&&t.ports?.includes(P(i))&&i.ports?.includes(P(t)))return!1}}if(!n.circle)for(let e of me(n)){let r=t[P(e)];if(r&&am(r.kind)&&I(e,n.trace)<.8)return!1}}}return!0}function rt(e,t,n){let r=Ee(e),i=Ee(t),a=e.circle;if(a&&t.circle&&et(a,t.circle)){let e=Math.atan2(r.z-a.z,r.x-a.x),t=Math.sign((r.x-a.x)*(i.z-a.z)-(r.z-a.z)*(i.x-a.x)),o=e+t*n*Math.PI/4;return{x:a.x+Math.cos(o),z:a.z+Math.sin(o),dx:-t*Math.sin(o),dz:t*Math.cos(o)}}let o=i.x-r.x,s=i.z-r.z,c=Math.hypot(o,s)||1;return{x:r.x+o*n,z:r.z+s*n,dx:o/c,dz:s/c}}function it(e){let t=[];for(let n of Object.values(e))if(n.trace)for(let e of me(n))I(n.trace,e)<1.16&&t.push(P(e));return t}function at(e,t,n,r){let i=1-r,a=i*(t.x-e.x)+r*(n.x-t.x),o=i*(t.z-e.z)+r*(n.z-t.z),s=Math.hypot(a,o)||1;return{x:i*i*e.x+2*r*i*t.x+r*r*n.x,z:i*i*e.z+2*r*i*t.z+r*r*n.z,dx:a/s,dz:o/s}}function ot(e,t){let n=Math.abs(e.x-t.x)+Math.abs(e.z-t.z);return!Number.isSafeInteger(n)||n<6||n>31||e.x!==t.x&&e.z!==t.z?[]:Array.from({length:n+1},(n,r)=>({x:e.x+r*Math.sign(t.x-e.x),z:e.z+r*Math.sign(t.z-e.z)}))}function st(e,t,n){let r=e.start.x===e.end.x?`z`:`x`,i=r===`x`?t:n;return .86*Math.max(0,Math.min(1,(Math.min(Math.abs(i-e.start[r]),Math.abs(i-e.end[r]))-.5)/2))}function ct(e,t,n,r){let i=Math.max(0,oe(t,n,r));if(!e)return i;if(!e.tunnel)return i+st(e,t,n);let a=e.start.x===e.end.x?`z`:`x`,o=a===`x`?t:n,s=o-e.start[a]<e.end[a]-o,c=s?e.start:e.end,l=Math.max(0,Math.min(1,(Math.abs(o-c[a])-.85)/1.65));if(!l)return i;if(l===1)return-.8;let u=c[a]+(s?.85:-.85);return Math.max(0,oe(a===`x`?u:t,a===`z`?u:n,r))*(1-l)-.8*l}function lt(e){let t=e.deck;return!!t?.tunnel&&Math.min(Math.abs(t.start.x-e.x)+Math.abs(t.start.z-e.z),Math.abs(t.end.x-e.x)+Math.abs(t.end.z-e.z))===1}function ut(e){let t=[];for(let[n,r]of ft(e))if(!r.deck?.tunnel)t.push(n);else if(lt(r))for(let e=-1;e<=1;e++)for(let n=-1;n<=1;n++)t.push(P({x:r.x+e,z:r.z+n}));return t}var dt=new WeakMap;function ft(e){let t=dt.get(e);if(t)return t;t=new Map;for(let n of Object.values(e)){if(!n.span||n.x>n.span.x||n.z>n.span.z)continue;let e={tunnel:n.tunnel,start:{x:n.x,z:n.z},end:n.span};for(let r of ot(n,n.span).slice(1,-1))t.set(P(r),{...r,kind:`road`,level:1,progress:0,turn:0,road:`street`,dir:+(n.x===n.span.x),deck:e})}return dt.set(e,t),t}function pt(e,t){let n=t.deck;if(n){let r=n.start.x===n.end.x?`z`:`x`;return[-1,1].map(n=>{let i=P({...t,[r]:t[r]+n});return ft(e).get(i)??e[i]}).filter(Boolean)}if(!t.span)return[];let r=ot(t,t.span)[1],i=r&&ft(e).get(P(r));return i?[i]:[]}function mt(e){let t=A(e),n=new Set;for(let r of Object.values(e)){if(r.deck||r.tunnel!==void 0&&(r.tunnel!==!0||!r.span))return!1;if(!r.span)continue;let i=e[P(r.span)],a=ot(r,r.span);if(!a.length||r.kind!==`road`||r.road!==`street`||!i?.span||P(i.span)!==P(r)||i.tunnel!==r.tunnel||pe(r))return!1;if(!(r.x>i.x||r.z>i.z))for(let[e,i]of a.entries()){let o=P(i);if(n.has(o))return!1;if(n.add(o),!e||e===a.length-1||r.tunnel&&e>=3&&e<a.length-3)continue;let s=t[o];if(s&&(s.kind!==`road`||e<3||e>=a.length-3||s.span))return!1}}return!0}var ht=[[1,0],[0,1],[-1,0],[0,-1]],gt=`#535a60`,_t=(e,t,n)=>Math.max(0,oe(e,t,n))+.057;function vt(e,t){return t.deck?pt(e,t):_e(e,t).map(t=>e[P(t)]).filter(e=>e&&(e.kind===`bridge`||e.kind===`road`)&&!(!t.ports&&!e.ports&&s[t.road??`street`].one&&s[e.road??`street`].one&&(t.dir??0)%2==(e.dir??0)%2&&((t.dir??0)%2==0?t.x===e.x:t.z===e.z))&&ge(t,e)&&(t.z===e.z||!(pe(t)&&pe(e)))).concat(pt(e,t))}function yt(e,t,n){let r=vt(e,t);return t.road===`cycle`?r.filter(n=>n.road===`cycle`||!n.circle&&!n.span&&!n.trace&&n.kind===`road`&&vt(e,n).some(e=>e.road===`cycle`&&e.x===2*n.x-t.x&&e.z===2*n.z-t.z)):n?r.filter(e=>e.road===`cycle`&&e.x===2*t.x-n.x&&e.z===2*t.z-n.z):[]}function bt(e,t){return c(t.road)?[]:vt(e,t).filter(e=>{if(c(e.road))return!1;if(t.circle&&e.circle)return(t.x-t.circle.x)*(e.z-t.circle.z)-(t.z-t.circle.z)*(e.x-t.circle.x)<0;let n=ht.findIndex(([n,r])=>e.x===n+t.x&&e.z===r+t.z);return(!s[t.road??`street`].one||t.dir===n)&&(!s[e.road??`street`].one||(n+2)%4!==e.dir)})}function xt(e,t,n,r){let i=r<.5,a=i?t:n;if(l.some(e=>e===a.road)&&a.round!==!1&&!a.trace&&!a.deck&&!a.circle){let o=vt(e,a);if(o.length===2&&o.every(e=>!e.trace)&&o[0].x!==o[1].x&&o[0].z!==o[1].z){let e=i?o.find(e=>e!==n):t,s=i?n:o.find(e=>e!==t),c=(i?r+.5:r-.5)*Math.PI/2,l=e.x-a.x,u=e.z-a.z,d=s.x-a.x,f=s.z-a.z,p=Math.sin(c),m=Math.cos(c);return{x:a.x+.5*(l*(1-p)+d*(1-m)),z:a.z+.5*(u*(1-p)+f*(1-m)),dx:-l*m+d*p,dz:-u*m+f*p}}}if(!a.circle&&!a.deck&&(t.trace||n.trace)){let o=vt(e,a);if(o.length===2){let e=i?o.find(e=>e!==n):t,s=i?n:o.find(e=>e!==t);return at(rt(a,e,.5),Ee(a),rt(a,s,.5),i?r+.5:r-.5)}}return rt(t,n,r)}function St(e,t,n){let r=s[e.road??`street`],i=r.width,a=vt(t,e);if(e.trace||a.some(t=>t.trace||t.x!==e.x&&t.z!==e.z))return function(e,t,n){let r=Ee(e);function i(t,r,i=!1,a=!1,o=!0){let s=I(t,r);if(s<1e-5)return;let c=(r.x-t.x)/s,l=(r.z-t.z)/s;function u(i,a,o,u,d,f){n((t.x+r.x)/2-e.x-l*i,a,(t.z+r.z)/2-e.z+c*i,s+f,o,u,d,0,-Math.atan2(l,c))}u(0,.003,.082,.64,gt,i?.036:.014),!i&&o&&u(0,.049,.009,.021,`#ffd588`,.006);for(let e of[-1,1])a&&e>0||(u(.34*e,.02,.099,.048,`#c5beb0`,i?.036:.012),u(.295*e,.048,.008,.012,`#fff7dd`,i?.033:.009))}let a=e.circle;if(a){let o=t.filter(e=>!e.circle);for(let n of t.filter(e=>e.circle)){let t=r;for(let s=1;s<=5;s++){let c=rt(e,n,s/10);c.dx*(r.z-a.z)-c.dz*(r.x-a.x)>0?i(t,c,!0,!!o.length):i(c,t,!0,!!o.length),t=c}}for(let t of o)i(r,rt(e,t,.5),!1,!1,!1);if(e.x!==a.x&&e.z!==a.z){let t=r.z-a.z,i=a.x-r.x;for(let a of[-1,1])n(r.x-e.x+i*a*.048,.053,r.z-e.z-t*a*.048,.166,.012,.036,`#fff9db`,0,-Math.atan2(i,t)-a*.68)}}else if(!t.length)n(r.x-e.x,.003,r.z-e.z,.64,.082,.64,gt);else if(t.length===2){let n=rt(e,t[0],.5),a=rt(e,t[1],.5),o=Math.abs(n.dx*a.dz-n.dz*a.dx)<.001?1:8,s=n;for(let e=1;e<=o;e++){let t=at(n,r,a,e/o);i(s,t),s=t}}else{for(let n of t){let a=rt(e,n,.5);i(t.length===1?{x:r.x-a.dx*.34,z:r.z-a.dz*.34}:r,a,!1,!1,t.length===1)}if(t.length>=3)for(let t=0;t<6;t++)n(r.x-e.x,.025,r.z-e.z,.79,.096,.42,gt,0,t*Math.PI/6)}}(e,a,n);let o=a.some(t=>e.x!==t.x),c=a.some(t=>e.z!==t.z),l=c&&!o?1:o?0:(e.dir??0)%2,u=o&&c,d=e.road===`walkway`,f=e.road===`cycle`,p=e.road===`median`,m=f?`#268f94`:d?`#dbb68a`:gt,h=`#c5beb0`;function g(e,t,r,i,a,o,s){n(l?t:e,a,l?e:t,l?i:r,o,l?r:i,s)}if(u&&a.length===2&&e.round!==!1){let t=a.find(t=>t.x!==e.x).x-e.x,o=a.find(t=>t.z!==e.z).z-e.z,s=Math.PI/24;for(let e=0;e<12;e++){let a=(e+.5)*s,c=Math.cos(a),l=Math.sin(a);function u(e,r,i,a,u){n(t*(.5-e*c),i,o*(.5-e*l),(e+r/2)*2*Math.tan(s/2)+.001,a,r,u,0,Math.atan2(o*c,t*l))}u(.5,i,.003,.082,m);for(let e of[-1,1])u(.5+e*(i/2+.02),.04,.02,.099,h),u(.5+e*(i/2-.026),.014,.048,.008,`#f3eee1`);p&&(u(.5,.12,.057,.032,`#e4d9c0`),u(.5,.084,.077,.016,`#88ae5e`)),f&&e%6<3&&u(.5,.013,.049,.009,`#fffbed`);for(let t=1;t<r.lanes;t++){if(p&&t===2)continue;let n=!r.one&&t*2===r.lanes;(n||e%6<3)&&u(.5+i*(t/r.lanes-.5),n?.022:.014,.048,.008,n?`#ffd588`:`#fffbed`)}}}else if(u){n(0,.003,0,i,.082,i,m);for(let t of a){let r=t.x-e.x,o=t.z-e.z,s=(1+i)/4,c=(1-i)/2;if(n(r*s,.003,o*s,r?c:i,.082,r?i:c,m),a.length>=3&&c>.12)for(let e=-2;e<=2;e++)n(r*s+o*e*i/6,.049,o*s+r*e*i/6,r?.09:.035,.008,r?.035:.09,`#ece9d9`)}}else{g(0,0,1,i,.003,.082,m);for(let e of[-1,1])g(0,e*(i/2-.026),1,.013,.048,.008,`#f3eee1`),g(0,e*(i/2+.026),1,Math.min(.08,1-i),.02,.099,h);if(p){g(0,0,1,.115,.056,.03,`#e4d9c0`),g(0,0,1,.084,.076,.018,`#83aa5c`);for(let e of[-1,1])g(.24*e,0,.29,.074,.097,.044,`#629453`),g(.25*e,0,.06,.055,.127,.021,e>0?`#ffc653`:`#ff9680`)}if(d){for(let e=0;e<4;e++)g(-.375+e*.25,0,.237,i-.08,.047,.008,e%2?`#ebcfa4`:`#e4c096`);g(0,0,1,.009,.052,.004,`#c9a37b`)}if(f)for(let e of[-1,1])g(.25*e,0,.25,.014,.048,.008,`#fff9db`);for(let e=1;e<r.lanes;e++){if(p&&e===2)continue;let t=i*(e/r.lanes-.5);if(!r.one&&t===0)g(0,0,1,.022,.048,.008,`#ffd588`);else for(let e of[-.25,.25])g(e,t,.24,.014,.048,.008,`#fffbed`)}if(r.one){let t=(e.dir??0)<2?1:-1,n=r.lanes===1?0:i/4;g(-.04*t,n,.21,.027,.055,.01,`#ffffff`);for(let e=0;e<5;e++)g((.045+e*.025)*t,n,.027,.17-e*.032,.055,.01,`#ffffff`)}}}function Ct(e){return i(e)||o(e)?W.walkRange[e]:0}function wt(e,t,n,r){let i=new Map,a=[];function o(e,t){let n=(e.deck?`^`:``)+P(e);!i.has(n)&&(e.deck||r.has(n))&&(i.set(n,t),a.push(e))}for(let n of t)for(let t of E(n))for(let n of me(t)){let t=e[P(n)];t?.kind===`road`&&o(t,0)}for(let t=0;t<a.length;t++){let r=a[t],s=i.get((r.deck?`^`:``)+P(r));if(s<n)for(let t of vt(e,r))o(t,s+1)}for(let e of i.keys())e.startsWith(`^`)&&i.delete(e);return i}var Tt=new WeakMap,Et={blaze:`🔥`,party:`🎵`,health:`🩺`,cooler:`🧊`,delay:`📦`,neon:`💡`,festival:`🎪`},en={health:{base:420,stores:0,people:80},cooler:{base:190,stores:3,people:0},delay:{base:230,stores:0,people:0},neon:{base:205,stores:5,people:0},festival:{base:340,stores:1,people:0},blaze:{base:300,stores:3,people:40},party:{base:150,stores:2,people:0}};function tn(e,t){return a(e.kind)&&e.owner===t.owner&&Math.hypot(T(e).x-T(t).x,T(e).z-T(t).z)<=5}var nn=new Set([`market`,`cafe`,`ice`,`patisserie`,`bakery`,`burger`,`restaurant`,`pizza`]);function rn(e,t,n){let r=new Set,i=g.find(e=>e[2]===n.kind),a=0,s=0,c=0,l=0,u=0,d=!1,f=ve(e.board),p=wt(e.board,[n],40,f),m=0,h=0,_=1/0,v=0,y=0,b=0,x=!1;for(let g of Object.values(e.board)){if(g.owner===n.owner&&g.incident?.kind===`health`&&(d=!0),!am(g.kind)||!f.has(P(g))||g.incident?.kind===`blaze`)continue;g.owner===t&&(r.add(g.kind),nn.has(g.kind)&&s++),g.owner===n.owner&&(u+=be(g));let e=Math.min(...E(g).flatMap(e=>me(e).map(e=>p.get(P(e))??1/0)));g.owner===t&&(m+=be(g),o(g.kind)&&h++),tn(g,n)&&b++,e<=5&&(v+=1+be(g)/4),(g.kind===`fire`||g.kind===`rescue`)&&(_=Math.min(_,e)),g.kind===`police`&&e<=15&&(x=!0),(g.kind===`park`||g.kind===`garden`)&&e<=8&&y++,g.kind===`hospital`&&e<=40&&(a+=120),g.kind===`clinic`&&e<=16&&(a+=32),e<=25&&[`museum`,`library`,`cinema`].includes(g.kind)&&l++,i&&g.kind===i[1]&&e<=40&&c++}let S={health:Math.round(50*Math.min(1,a/Math.max(40,u))),cooler:15*(n.level-1)+Math.min(20,c*10),delay:Math.min(48,Math.max(0,c-1)*16),neon:20*(n.level-1),festival:Math.min(50,l*15),party:0,blaze:0};return{live:f,people:m,stores:h,nearest:_,load:v,green:y,houses:b,police:x,protection:S,repeat:d,foodCount:s,chain:i,production:g.some(e=>e.every(e=>r.has(e))),medical:r.has(`hospital`)||r.has(`clinic`)}}function an(e,t,n,r,i){if(!e.competition||!n?.owner||!o(n.kind)||t===n.owner||!Object.hasOwn(en,r))return;let{live:a,people:s,stores:c,nearest:l,load:u,green:d,houses:f,police:p,protection:m,repeat:h,foodCount:g,chain:_,production:v,medical:y}=i??rn(e,t,n),b=en[r],x=Math.min(100,Math.round(u*5)),S=Math.max(15,Math.min(85,r!==`party`&&r!==`blaze`?75-m[r]:r===`party`?70-Math.min(50,d*15):Math.round(30+Math.min(40,l)+x*.15))),C=Math.round(b.base*(1.5-S/100)),w=Math.max(0,(e.nextAttempt?.[t]??0)-e.day),T=r===`health`&&!y?`needCare`:r===`cooler`&&g<3?`needFood`:r===`delay`&&!v?`needChain`:r===`festival`&&!e.contributors?.includes(t)?`needProject`:void 0,E=n.incident||r===`health`&&h?`busy`:a.has(P(n))?w?`wait`:r===`cooler`&&!nn.has(n.kind)?`onlyFood`:r===`delay`&&!_?`onlyChain`:T??(c<b.stores||s<b.people?`locked`:r===`party`&&!f?`empty`:void 0):`closed`;return{action:{type:`attempt`,kind:r,at:{x:n.x,z:n.z},store:n.kind,detection:p?65:20,target:n.owner,fee:C,chance:S},defense:m[r],foodCount:g,block:E,people:s,stores:c,nearest:l,traffic:x,green:d,houses:f,wait:w,detection:p?65:20}}var on={title:`Çiykent`,dryLand:`Yapının tamamı karada olmalı`,mute:`Müziği ve efektleri kapat`,unmute:`Müziği ve efektleri aç`,needs:`Eksik hizmetler`,complete:`Temel ihtiyaçlar karşılandı`,shops:`Eksik işyerleri`,region:`Söğüt Vadisi`,chatButton:`Sohbet`,help:`Kontroller`,left:`Sola döndür`,right:`Sağa döndür`,home:`Merkezle`,plus:`Yaklaş`,minus:`Uzaklaş`,water:`Nehir`,hill:`Tepe`,land:`Çayır`,close:`Tamam`,hint:`Bir kare seçerek araziyi incele`,desktop:`WASD ile gezin. Sağ tuşu basılı tutup sürükleyerek döndürün. Fare tekerleğiyle yakınlaşın. Sol tıkla kare seçin, Esc ile seçimi kaldırın.`,mobile:`Tek parmakla kaydırın. İki parmağınızı açıp kapatarak yakınlaşın veya uzaklaşın. İki parmağınızı çevirerek döndürün. Bir kareye dokunarak araziyi inceleyin.`},L={plaza:`Şehir meydanı`,commons:`Büyük park`,stadium:`Stadyum`,station:`Tren garı`,airport:`Havalimanı`,decor:`Dekor`,grade:`Tesviye`,cabin:`Dağ evi`,bungalow:`Bungalov`,stone:`Taş ev`,terrace:`Sıra ev`,duplex:`Dubleks`,villa:`Bahçeli villa`,mansion:`Konak`,loft:`Loft daireler`,studio:`Stüdyo blok`,residence:`Rezidans`,tower:`Konut kulesi`,chalet:`Alp evi`,middle:`Ortaokul`,high:`Lise`,university:`Üniversite`,nursery:`Anaokulu`,hospital:`Hastane`,dental:`Diş kliniği`,ambulance:`Ambulans merkezi`,police:`Karakol`,rescue:`Arama kurtarma`,guard:`Zabıta merkezi`,garden:`Botanik bahçesi`,sports:`Spor salonu`,museum:`Müze`,theatre:`Tiyatro`,parking:`Otopark`,pool:`Yüzme havuzu`,wheat:`Buğday tarlası`,mill:`Un değirmeni`,pasture:`Süt çiftliği`,dairy:`Mandıra`,orchard:`Meyve bahçesi`,juice:`Meyve suyu tesisi`,cotton:`Pamuk tarlası`,textile:`Dokuma atölyesi`,timber:`Oduncu kampı`,sawmill:`Kereste fabrikası`,market:`Market`,pharmacy:`Eczane`,mall:`AVM`,fashion:`Giyim mağazası`,book:`Kitapçı`,flower:`Çiçekçi`,tech:`Elektronik mağazası`,furniture:`Mobilyacı`,toy:`Oyuncakçı`,cafe:`Kafe`,restaurant:`Restoran`,bakery:`Fırın`,ice:`Dondurmacı`,pizza:`Pizzacı`,patisserie:`Pastane`,burger:`Burgerci`,barber:`Kuaför`,hotel:`Otel`,cinema:`Sinema`,bank:`Banka`,gym:`Fitness merkezi`,vet:`Veteriner`,bike:`Bisikletçi`,office:`Ofis kulesi`,entry:`Şehir girişi korunuyor`,gate:`Şehir girişi`,isolated:`Dış bağlantı yok`,emptyHome:`Boş ev`,closed:`Hizmet kapalı`,linked:`Bağlı`,catalog:`Yapılar`,family:`Aile evi`,flats:`Apartman`,park:`Park`,clinic:`Sağlık ocağı`,fire:`İtfaiye`,library:`Kütüphane`,fund:`Ortak Fon`,school:`İlkokul`,locked:`Nüfus hedefi gerekli`,motorway:`Otoyol koridoru · Kavşaktan uzakta alt geçit için yol çiz`,privateLot:`Yalnızca kendi mahallene inşa edebilirsin`,area:`İnşa alanının dışında`,move:`Gez`,road:`Yol`,house:`Ev`,bridge:`Köprü`,remove:`Yık`,undo:`Geri al`,turn:`Döndür`,ok:`Onayla`,cancel:`İptal`,bounds:`Harita dışında`,flat:`Yolu iki kıyı arasında düz çiz`,river:`Nehri seç`,already:`Burada tepe yok`,shore:`Köprü girişini boş bırak`,liftLength:`Düz bir hat üzerinde 7–32 kare seç`,liftBusy:`Burada başka bir geçiş var`,circleSpace:`3×3 boş alan veya isimsiz 1 + 1 kavşak seç`,traceSpace:`Yolu binalardan ve diğer hatlardan uzaklaştır`,traceLength:`İki farklı nokta seç · En fazla 128 kare`,traceWater:`Su geçişi için standart yolu kullan`,tunnelPick:`Tünel ağzını veya hattını seç`,tunnelMouth:`Her iki uçta girişten sonraki iki kareyi boş bırak`,tunnelWater:`Tüneli karada çiz`,liftRamp:`Alt yolu iki uçtan en az 3 kare uzakta tut`,liftStreet:`İsimsiz çift yönlü 1 + 1 yol seç`,liftPick:`Üst geçide veya rampasına dokun`,roadOnly:`Yalnızca mevcut kara yollarını seç`,roadOwner:`Yalnızca kendi yolunu genişletebilirsin`,roadGap:`Seçilen yollar birbirine bağlı değil`,pathUpgrade:`Yaya ve bisiklet yolları genişletilemez`,roadDirection:`Tek ve çift yönlü yolları ayrı genişlet`,roadNarrow:`Daha geniş bir yol türü seç`,roadSame:`Yol zaten bu genişlikte`,occupied:`Kare dolu`,access:`Yapı yola bitişik olmalı`,empty:`Yıkılacak yapı yok`,funds:`Para yetersiz`,same:`Burada yol var`,tips:{decor:`Dekor seç`,grade:`Tepeyi düzleştir`,road:`Giriş yolunu uzat`,bridge:`Nehirde bir kare seç`,house:`Yol kenarını seç`,remove:`Yapı seç · %50 iade`},instructions:`Şehir girişinden yol çiz. Bağlantısı kopan evler boşalır ve kamu hizmetleri durur. Yeşil yollar hizmetin yaya erişimini gösterir. Giriş için yola komşu bir kare seç. Arsa ölçüsünde ilk sayı yol boyunca genişliği, ikincisi derinliği gösterir. Yolu bir kıyıdan diğerine çizerek köprü kur. Sınırdaki + ile alanı genişlet. Binalar yola döner. Gez modunda eve dokunarak eksikleri gör. Aynı yapıdan yenisini açmak için nüfusu artır. Dokunmatik ekranda Onayla ile işlemi tamamla.`},sn={day:`Gün`,catalog:`Yapılar`,budget:`Şehir bütçesi`,population:`Nüfus`,level:`Sv.`,tax:`Vergi`,fees:`Bakım`,net:`Günlük fark`,happy:`Mutluluk`,next:`Sonraki hedef`,people:`kişi`,radius:`yol karesi`,zone:`İnşa alanı`,low:`Düşük`,normal:`Normal`,high:`Yüksek`,growth:`Mutluluk %35 ile başlar. Ev vergisinin tahsil edilen payı 😢 %10 · 😟 %20 · 😐 %50 · 🙂 %70 · 😄 %100. Park +35 puan sağlar. Evler iki gün boyunca en az %70 mutluluk ve hizmetle gelişir.`,rate:`Vergi oranı`,max:`Tüm yapılar açık`,up:`Ev gelişti`,unlocked:`Yeni yapı`,daily:`Günlük`,range:`Etki`,seconds:`sn`},cn={west:`Batı`,east:`Doğu`,north:`Kuzey`,south:`Güney`,rows:`sıra`,zero:`Ücretsiz`,owned:`Şehir sınırı`,buy:`Alanı büyüt`,free:`kişide ücretsiz`,full:`Tüm vadi senin`,close:`Şehre dön`,added:`Yeni alan açıldı`,preview:`Sarı çizgi yeni sınırı gösterir.`,outside:`Sınır dışında`,inside:`Şehir içinde`,undo:`Geri al`},ln={add:`İsim ver`,edit:`İsmi değiştir`,save:`Kaydet`,clear:`İsmi kaldır`,invalid:`En fazla 40 karakter kullan. < ve > işaretleri kullanılamaz.`,x:`Doğu – Batı`,z:`Kuzey – Güney`,road:`Sokak`,bridge:`Köprü`,examples:{decor:`Lale`,cabin:`Dağ evi`,bungalow:`Bungalov`,stone:`Taş ev`,terrace:`Sıra ev`,duplex:`Dubleks`,villa:`Bahçeli villa`,mansion:`Konak`,loft:`Loft daireler`,studio:`Stüdyo blok`,residence:`Rezidans`,tower:`Konut kulesi`,chalet:`Alp evi`,middle:`Ortaokul`,high:`Lise`,university:`Üniversite`,nursery:`Anaokulu`,hospital:`Hastane`,dental:`Diş kliniği`,ambulance:`Ambulans merkezi`,police:`Karakol`,rescue:`Arama kurtarma`,guard:`Zabıta merkezi`,garden:`Botanik bahçesi`,sports:`Spor salonu`,museum:`Müze`,theatre:`Tiyatro`,parking:`Otopark`,pool:`Yüzme havuzu`,wheat:`Buğday tarlası`,mill:`Un değirmeni`,pasture:`Süt çiftliği`,dairy:`Mandıra`,orchard:`Meyve bahçesi`,juice:`Meyve suyu tesisi`,cotton:`Pamuk tarlası`,textile:`Dokuma atölyesi`,timber:`Oduncu kampı`,sawmill:`Kereste fabrikası`,market:`Market`,pharmacy:`Eczane`,mall:`AVM`,fashion:`Giyim mağazası`,book:`Kitapçı`,flower:`Çiçekçi`,tech:`Elektronik mağazası`,furniture:`Mobilyacı`,toy:`Oyuncakçı`,cafe:`Kafe`,restaurant:`Restoran`,bakery:`Fırın`,ice:`Dondurmacı`,pizza:`Pizzacı`,patisserie:`Pastane`,burger:`Burgerci`,barber:`Kuaför`,hotel:`Otel`,cinema:`Sinema`,bank:`Banka`,gym:`Fitness merkezi`,vet:`Veteriner`,bike:`Bisikletçi`,office:`Ofis kulesi`,house:`Menekşe Evi`,family:`Çınar Konağı`,flats:`Yıldız Apartmanı`,school:`Güneş İlkokulu`,clinic:`Umut Hastanesi`,library:`Çınar Kütüphanesi`,fund:`Ortak Fon Merkezi`,fire:`Vadi İtfaiyesi`,plaza:`Şehir meydanı`,commons:`Büyük park`,stadium:`Stadyum`,station:`Tren garı`,airport:`Havalimanı`,park:`Lale Parkı`,road:`Papatya Sokağı`,bridge:`Deniz Köprüsü`},hint:`Gez modunda bir yapı, köprü veya yol seçip İsim ver düğmesine dokun.`},un={homes:`Evler`,public:`Kamu binaları`,shops:`İşyerleri`,education:`Eğitim`,health:`Sağlık`,safety:`Güvenlik`,culture:`Sosyal ve ulaşım`,production:`Üretim`,retail:`Mağazalar`,food:`Yeme içme`,other:`Hizmetler`,free:`Serbest açı`,arc:`Viraj`,circle:`Dönel kavşak`,alignHint:`1 + 1 · İki uç arasında sürükle`,tunnel:`Tünel`,bore:`Tünel aç`,unbore:`Tüneli sök`,tunnelHint:`7–32 kare düz çiz. İki uçta girişten sonraki ikişer kare boş olmalı. Orta bölüm tepelerin, yapıların ve yolların altından geçebilir.`,underground:`Yer altı`,portals:`Turuncu halkalar tünel ağızları`,emptyTunnel:`Henüz tünel yok`,tunnelRate:`İç kare başına`,fly:`Üst geçit`,raise:`Yükselt`,lower:`İndir`,dismantle:`Sök`,liftHint:`Düz bir hat çiz. İki uçta üçer kare rampa için ayrılır. İndirince alttaki yol kavşağa dönüşür. Sökünce alt yol ve iki uç kalır.`,liftRate:`Ek ücret / kare`,newRoad:`Yeni yol`,widen:`Genişlet`,widenHint:`Kendi yolunun üzerinde sürükle. Fiyat farkı önizlemede görünür. 1 + 1 yolu ağaçlandırabilir, 2 + 2 yola refüj ekleyebilirsin.`,roads:`Yollar ve arazi`,median:`Refüjlü bulvar`,grove:`Ağaçlı cadde`,walkway:`Yaya yolu`,cycle:`Bisiklet yolu`,quietHint:`Motorlu taşıtlara kapalı`,rideHint:`Şehre bağlı bisiklet yolunda en az iki kare çiz.`,street:`Çift yön · 1 + 1`,lane:`Tek yön · 1 şerit`,avenue:`Tek yön · 2 şerit`,boulevard:`Çift yön · 2 + 2`,express:`Çift yön · 3 + 3`,curve:`╭ Viraj`,square:`┌ Dik dönüş · 90°`,drag:`Serbest açı ve viraj için iki uç arasında sürükle. Ters viraj için diğer uçtan başla. Dönel kavşak için 3×3 alanın ortasına dokun.`,grade:`Tepeyi düzleştir`,income:`Günlük vergi`,already:`Burada tepe yok`,terrain:`Yol ve bina zemine otomatik uyum sağlar.`},dn={wait:`Önceki işlem sürüyor. Birazdan tekrar dene.`,button:`Çevrimiçi`,create:`Şehir kur`,join:`Katıl`,name:`Oyuncu adın`,title:`Şehir adı`,code:`Davet kodu veya bağlantı`,copy:`Daveti kopyala`,copied:`Davet bağlantısı kopyalandı`,players:`Oyuncu bütçeleri`,chat:`Sohbet`,send:`Gönder`,write:`Mesaj yaz`,money:`Tutar`,pay:`Transfer et`,leave:`Ana menüye dön`,build:`Ortak Fon kur`,connect:`Ortak Fon binasını dış yola bağla.`,hint:`10 oyuncuya kadar · Bu tarayıcıdaki misafir kimliğinle tekrar katılabilirsin.`,fund:`Ortak Fon`,partner:`Alıcı seç`,you:`(sen)`,pending:`Bağlanıyor…`,ping:`📍 İşaretle`,place:`Haritada bir noktaya dokun.`,offline:`Bağlantı kesildi. Yeniden bağlanılıyor…`,saved:`Şehir otomatik kaydediliyor`,close:`Kapat`,ok:`Transfer tamamlandı`,again:`Son şehrime dön`,access:`Ortak Fon’a git`,price:`Dış yola bağlı bir Ortak Fon kurarak herkese transfer aç.`,init:`Şehir kur veya katıl`,errors:{rules:`Şehre erişim reddedildi. Firebase Realtime Database kurallarını kontrol et.`,setup:`Çevrimiçi mod henüz yapılandırılmadı. Firebase kurulumunu README’den tamamla.`,code:`Şehir kodu bulunamadı.`,full:`Şehirdeki 10 yer dolu.`,taken:`Bu isim kullanılıyor.`,name:`1–24 karakterlik bir isim gir.`,host:`Vergi oranını şehir kurucusu değiştirebilir.`,incident:`Olay bitene kadar bu işletme taşınamaz veya yıkılamaz.`,lastLink:`Önce alternatif bir yol bağla. Bu işlem komşunun veya ortak yapının son dış bağlantısını kesiyor.`,owner:`Bu işlem yalnızca sahibine açık.`,fund:`Dış yola bağlı Ortak Fon gerekli.`,amount:`Alıcıyı ve kullanılabilir bütçeni kontrol et.`,rejected:`İşlem uygulanamadı. Alanı ve bütçeni kontrol et.`,stale:`Şehir güncellendi. Bütçeni kontrol edip tekrar dene.`,invalid:`Geçersiz işlem.`,network:`Bağlantı kurulamadı. İnternet ve Firebase ayarlarını kontrol et.`}},fn={newCity:`Yeni şehir`,resume:`Devam et`,multi:`Çok oyunculu`,history:`Geçmiş şehirler`,back:`Geri`,main:`Ana menü`,join:`Şehre katıl`,start:`Şehri kur`,solo:`Tek kişilik`,guest:`Davet bağlantısı hazır. Takma adını girip katıl.`,empty:`Bu cihazda henüz çevrimiçi şehir yok.`,save:`Bu tarayıcıya otomatik kaydedilir.`,replace:`Yeni şehir kurarsan önceki tek kişilik kaydın değişecek.`,confirm:`Kaydı değiştir ve kur`,nickname:`Takma adın`,recent:`Son çevrimiçi şehir`,failed:`Şehir kaydedilemedi. Tarayıcı depolama alanını kontrol et.`,tag:`Kendi köşeni kur, birlikte büyüt.`,day:`Gün`,welcome:`Şehrine hoş geldin`,local:`Henüz kayıt yok`,close:`Oyuna dön`},pn={off:`Normal görünüm`,happy:`Mutluluk`,health:`Sağlık`,education:`Eğitim`,trade:`Ticaret`,money:`Günlük gelir`,people:`Nüfus`,road:`Yol bağlantısı`,owner:`Mülkiyet`},mn={title:`Bilgi katmanları`,mine:`Ben`,access:`✓ Erişim var · × Yok · ◆ Hizmet`,road:`✓ Bağlı · × Kopuk`,people:`Ev başına kişi`,money:`Vergi ve bakım · 🪙`,happy:`Ev başına %`,owner:`Yapı sahibi`},hn={search:`Tüm yapılarda ara`,stars:`Favoriler`,recent:`Son seçilenler`,empty:`Eşleşen yapı yok`,star:`Favori`,camera:`Kamera ve fotoğraf`,save:`Konumu kaydet`,remove:`Sil`,slot:`Manzara`,photo:`Fotoğraf modu`,download:`PNG indir`,exit:`Çık`,failed:`Tarayıcı kaydedemedi`},gn={move:`Taşı`,copy:`Kopyala`,batch:`Çoklu seç`,single:`Tekli`,select:`Yıkılacak yapıları seç`,refund:`seçim · İade`,limit:`Seçim sınırı`,blocked:`Geri alınamadı. Bağlantıyı, alanı ve bütçeyi kontrol et.`,locked:`Nüfus gerekiyor`,undo:`Geri al`},_n={title:`Kayıtlar ve yedekler`,export:`Yedeği indir`,online:`Tek kişilik kopya indir`,import:`Dosyadan yükle`,restore:`Bu kayda dön`,confirm:`Yükle ve oyna`,hint:`Son beş yedek bu tarayıcıda saklanır. Her beş oyun gününde ve şehir değiştirirken yedek alınır.`,invalid:`Bu dosya geçerli bir Çiykent yedeği değil veya 8 MB sınırını aşıyor.`,failed:`Yedek için yeterli alan yok. Önce mevcut kaydı indir.`,warn:`Mevcut şehir önce yedeklenecek. Dosyadan yükleme tek kişilik bir şehir açar.`,empty:`Henüz otomatik yedek yok.`,save:`Şimdi yedekle`,auto:`Otomatik yedek alınamadı. Kayıtlar menüsünden bir kopya indir.`},vn={title:`Grafik kalitesi`,low:`Düşük`,medium:`Orta`,high:`Yüksek`,monitor:`Performans göstergesi`,idle:`Beklemede`,tri:`üçgen`,heap:`JS belleği`},yn={nature:`Doğa`,street:`Sokak`,park:`Park`,beach:`Sahil`,garden:`Bahçe`,terrain:`Arazi`,oak:`Meşe`,pine:`Çam`,palm:`Palmiye`,cherry:`Kiraz`,flowers:`Çiçeklik`,bush:`Çalı`,forest:`Orman fırçası`,rail:`Tren rayı`,tram:`Tramvay rayı`,depot:`Tren istasyonu`,tramStop:`Tramvay durağı`,stop:`Durak`,bench:`Bank`,lamp:`Sokak lambası`,bin:`Çöp kutusu`,sign:`Yön tabelası`,fountain:`Fıskiye`,statue:`Heykel`,square:`Meydan`,gazebo:`Kamelya`,play:`Oyun alanı`,pier:`İskele`,sunbed:`Şezlong`,umbrella:`Şemsiye`,beacon:`Deniz feneri`,fence:`Çit`,wall:`Taş duvar`,path:`Patika`,clock:`Saat kulesi`,flag:`Bayrak`,monument:`Anıt`,raise:`Yükselt`,lower:`Alçalt`,level:`Düzleştir`,smooth:`Yumuşat`,lake:`Göl oluştur`,title:`Dekorasyon ve arazi`,bonus:`Çevre`,shore:`Suyun yanındaki karayı seç`,dry:`Boş bir kara karesi seç`,brush:`Sürükleyerek çiz`,per:`kare`,open:`Yapılardan uzak, boş alan seç`,unchanged:`Burada arazi değişmiyor`,tips:`Evlerin 3 kare yakınında her farklı dekor +2 mutluluk verir. En fazla +8.`,max:`Bir seferde en fazla 32 kare çiz`,water:`Su`},bn={open:`Aileler`,family:`Ailesi`,students:`Öğrenci`,unplaced:`Okul bekliyor`,seeking:`İş arıyor`,jobs:`Dolu pozisyon / kapasite`,idle:`İş arayan`,unemployment:`İşsizlik`,effect:`İstihdam katkısı`,school:`İlkokul`,middle:`Ortaokul`,high:`Lise`,university:`Üniversite`,names:`Ece Deniz Barış Melis Eren Zeynep Arda İpek Mert Yağmur Can Ada Tuna Aslı Kerem Elif Ozan Duru Efe Defne Selin Alp Nil Bora`.split(` `),surnames:`Çınar Aydın Demir Kaya Şen Aksoy Kılıç Öztürk Deniz Sönmez Yıldız Doğan Ergin Güneş Aras Yalçın`.split(` `),roles:{school:`Öğretmen`,middle:`Öğretmen`,high:`Öğretmen`,university:`Akademisyen`,hospital:`Hekim`,clinic:`Hemşire`,dental:`Diş hekimi`,police:`Polis`,fire:`İtfaiyeci`,wheat:`Çiftçi`,mill:`Değirmenci`,pasture:`Hayvancı`,dairy:`Peynir ustası`,orchard:`Bahçıvan`,juice:`Gıda teknisyeni`,cotton:`Çiftçi`,textile:`Dokumacı`,timber:`Ormancı`,sawmill:`Marangoz`,market:`Kasiyer`,cafe:`Barista`,bakery:`Fırıncı`,park:`Bahçıvan`,garden:`Bahçıvan`,restaurant:`Aşçı`,barber:`Kuaför`,library:`Kütüphaneci`,pharmacy:`Eczacı`,hotel:`Resepsiyonist`,vet:`Veteriner`,flower:`Çiçekçi`,bank:`Bankacı`,ice:`Dondurmacı`,office:`Uzman`,museum:`Rehber`,gym:`Antrenör`,patisserie:`Pastacı`,tech:`Teknisyen`,ambulance:`Paramedik`,rescue:`Kurtarma görevlisi`,nursery:`Eğitmen`,guard:`Bekçi`,theatre:`Oyuncu`,sports:`Antrenör`,parking:`Otopark görevlisi`,pool:`Cankurtaran`,bike:`Tamirci`,pizza:`Pizzacı`,burger:`Aşçı`,cinema:`Gişe görevlisi`},clerk:`Satış danışmanı`},xn={title:`Üretim ve tedarik`,back:`Bütçeye dön`,customers:`Müşteri`,imported:`İthal`,local:`Yerel`,output:`Üretim`,bonus:`Yerel katkı`,units:`birim/gün`,base:`Taban`,work:`iş`,raw:`Ham madde`,goods:`Ürün`,auto:`Eksikler otomatik ithal edilir. Yerel ham madde ve işleme, mağaza gelirini %45’e kadar artırır.`,products:[`Buğday → Un`,`Süt → Süt ürünleri`,`Meyve → Meyve suyu`,`Pamuk → Kumaş`,`Odun → Kereste`],empty:`Talep yok`,demand:`Talep`},R={reserved:`Özel arsa veya ortak proje alanı`,newDeal:`Yeni teklif`,title:`Ortak projeler`,select:`Yer seç ve öner`,open:`Öneri`,built:`Tamamlandı`,cancelled:`İptal · iade edildi`,vote:`Oy`,yes:`Destekle`,no:`Reddet`,cancel:`İptal ve iade`,withdraw:`Katkımı çek`,contribute:`Katkı yap`,ledger:`Katkı defteri`,help:`Öneri sahibinin oyu evet sayılır. Üyelerin yarısından fazlası onayladığında katkı açılır. Bütçe tamamlanınca proje kalıcı olarak inşa edilir.`,target:`Gez modunda haritadan bir kare seçip bu menüyü aç.`,landTitle:`Harita notları ve teklifler`,save:`Kaydet`,note:`Harita notu · silmek için boş bırak`,claim:`Arsa al`,land:`Arsa satışı`,sale:`Bina satışı`,access:`Hizmet anlaşması`,offer:`Teklif gönder`,price:`Fiyat`,partner:`Oyuncu seç`,accept:`Kabul et`,decline:`Vazgeç`,done:`Ödendi`,void:`Kapatıldı`,public:`Ortak`,bridge:`Büyük asma köprü`,projectHint:`Kara projeleri için yol kenarını, köprü için suyu seç.`,details:`Hizmet bedeli tek seferliktir. Bina bağlıyken alıcının tüm bağlı evlerine hizmet verir. Bina satışına altındaki özel arsa da dahildir.`,release:`Hizmetten vazgeç`,released:`Sona erdi`,free:`Ödeme iade edilmez`,plot:`Arsa`,focus:`Göster`,proposed:`Yeni ortak proje`,closed:`Ortak proje kapandı`,refunded:`İptal edildi`,funding:`Katkıya açık`,amount:`Katkı tutarı`,selectFirst:`Gez ile bir kare seç`,single:`Şehirde aynı anda bir proje yürütülür.`,landHelp:`Boş bir kara karesini satın alabilir ve başka bir oyuncuya satabilirsin.`,noVote:`Oylama`,prompt:`Öner`,claimHint:`Özel arsa`,active:`Aktif`,check:`Alanı, katkı tutarını ve proje durumunu kontrol et.`},Sn={title:`Mahalleler`,new:`Mahalle çiz`,name:`Mahalle adı`,start:`Sınır çiz`,edit:`Düzenle`,focus:`Göster`,add:`Alan ekle`,trim:`Alan çıkar`,rename:`Adı kaydet`,delete:`Mahalle sil`,sure:`Yalnızca mahalle sınırları silinir. Yapılar korunur.`,yes:`Silmeyi onayla`,back:`Geri`,close:`Kapat`,save:`Onayla`,cancel:`İptal`,finish:`Bitir`,invalid:`Adı ve alanı kontrol et. Mahalleler çakışamaz veya boş kalamaz.`,nameError:`Benzersiz bir mahalle adı gir. En fazla 24 karakter.`,big:`Şehir sınırları içinde tek seferde en fazla 4.096 kare seç.`,first:`İki köşeye dokun veya sürükle`,second:`Karşı köşeyi seç`,cells:`kare`,empty:`İlk mahallene bir ad ver ve haritada sınırlarını çiz.`,hint:`Gelir, günlük vergilerden bakımı düşer. Eğitim ve sağlık yüzdeleri hizmete ulaşan nüfusu gösterir.`,pop:`Nüfus`,happy:`Mutluluk`,idle:`İşsizlik`,income:`Net/gün`,school:`Eğitim`,clinic:`Sağlık`,local:`Mahalle`,retry:`Şehir değişti. Alanı kontrol edip tekrar dene.`,guide:`Alan ekleyip çıkararak sınırları şekillendirebilirsin.`,compare:`Mahalle karşılaştırması`,owner:`Çizen`,emptyStat:`—`,replace:`Yeniden seç`},Cn={title:`Otobüs hatları`,names:[`Gelincik`,`Deniz`,`Çınar`,`Lavanta`],intro:`Bir hat seçip araç yolunun yanına en az iki durak koy. Otobüs durakları eklediğin sırayla dolaşır.`,empty:`İlk durağı ekle`,single:`Bir durak daha ekle`,offline:`Şehir bağlantısı eksik`,duplicate:`Aynı yol karesinde iki durak`,broken:`Gidiş veya dönüş yolu yok`,active:`Seferde`,stop:`durak`,length:`karelik tur`,access:`Durağı düz bir araç yolunun yanına koy`,back:`Yollar`,hint:`Durak ekle`,onboard:`yolcu`,waiting:`bekleyen`},wn={menu:`Raylı sistem`,train:`Tren`,tram:`Tramvay`,intro:`Boş arazide rayı sürükleyerek çiz. Aynı rayın iki farklı noktasının yanına istasyon veya durak yerleştir.`,access:`Eşleşen rayın yanına yerleştir`,active:`Seferde`,idle:`Bağlantı bekliyor`,routes:`hat`,stops:`durak`,trackHint:`Ray çizmek için sürükle`,overlap:`Bu ray zaten döşenmiş`,unserved:`bağlantı bekliyor`,platform:`Aynı ray karesinde bir durak var`},z={opened:`Hizmete katılanlar · `,events:`Şehir günlüğü`,firstHomes:`Başlangıç yapıları`,changeLabel:[`nüfus`,`ev`,`işyeri`,`kamu binası`],steady:`Bu baskı döneminde nüfus ve yapı sayıları sabit kaldı.`,title:`Şehir hikâyesi`,paper:`Çiykent Postası`,tabs:[`Seviyeler`,`Görevler`,`Gazete`],names:[`Yerleşim`,`Köy`,`Kasaba`,`İlçe`,`Şehir`,`Büyükşehir`,`Metropol`,`Başkent`,`Dünya şehri`],level:`Seviye`,peak:`Nüfus rekoru`,prize:`Gün sonunda`,complete:`Tamamlandı`,next:`Sıradaki hedef`,top:`En yüksek seviyedesin`,earned:`Ödül`,paid:`Ödendi`,pending:`Gün sonunda ödenecek`,personal:`Kendi hedeflerin`,shared:`Şehrin ortak hedefleri`,mine:[`İki eve hayat ver`,`İlk işyerini aç`,`Üç evi en az ikinci seviyeye taşı`],all:[`İki kamu binasını hizmete açın`,`Beş işyerini faaliyete geçirin`,`En az üç evle %75 mutluluğa ulaşın`],note:`Şehre bağlı yapılar sayılır. Süre sınırı yok. Gün sonunda her hedef bir kez ödüllendirilir. Ortak ödülü her oyuncu alır.`,first:`İlk baskı`,recent:`Yeni baskı`,day:`Gün`,issue:`Sayı`,read:`Oku`,older:`← Önceki`,newer:`Sonraki →`,homes:`ev`,services:`kamu binası`,shops:`işyeri`,people:`kişi`,report:(e,t)=>e?`Kentte ${e} kişi yaşıyor. Evlerde ortalama mutluluk %${t}.`:`Şehir ilk sakinlerini bekliyor.`,change:e=>e>0?`Son baskıdan bu yana nüfus ${e} kişi arttı.`:e<0?`Son baskıdan bu yana nüfus ${-e} kişi azaldı.`:`Son baskıdan bu yana nüfus değişmedi.`,headline:e=>`Şehir ${e} kişiye ulaştı`,opening:`İlk sokaklar sakinlerini bekliyor`,rise:`Yeni seviye`,nextIssue:`Sonraki baskı`,active:`Şehre bağlı yapılar`,budget:`← Bütçe`,later:`Yeni baskı her üç oyun gününde bir çıkar.`,record:`Ödül hesabı için gün sonu bekleniyor.`},Tn={title:`Atmosfer`,auto:`Şehir takvimi`,spring:`İlkbahar yağmuru`,summer:`Yaz güneşi`,autumn:`Sonbahar akşamı`,winter:`Kış karı`,night:`Gece`,seasons:[`İlkbahar`,`Yaz`,`Sonbahar`,`Kış`],hint:`Seçim yalnızca senin görünümünü ve çevre seslerini değiştirir.`},En={mode:`✓ Tatlı Rekabet · Mahalleli`,classic:`Klasik · Ortak arazi`,hint:`Oyun modunu değiştirmek için dokun. Tatlı Rekabet’te ana yolun iki yanından kendi mahalleni seçersin.`,title:`Mahalleni seç`,name:`Mahalle adı`,claim:`Ücretsiz yerleş`,west:`Batı`,east:`Doğu`,guide:`Ana yol ortada. Bir cephe seç ve mahallene ad ver. Seçimin kalıcı, ilk 120 kare ücretsiz.`,own:`Mahallem`,again:`Bu parsel veya isim alınmış olabilir. Başka bir seçim dene.`,road:`Ana yol`},er={find:`Arka sınıra git`,unit:` kare`,title:`Mahalleni genişlet`,rows:`4 sıra · 48 yeni kare`,water:` su karesi için indirim −`,tunnel:`Otoyolun ötesine ücretsiz alt geçit açılır. Yolunu girişe kadar uzat.`,cash:`Bütçen · `},tr={title:`Mahalle bütçem`,rate:`Mahallemin vergisi`,credit:`Belediye desteği`,shared:`Ortak hizmetler`,city:`Şehir geneli`,hint:`Komşuya da hizmet veren kamu yapılarının bakımının yarısını belediye karşılar. Aynı türdeki en yakın yapı sayılır.`,home:`ev`,player:`Ortak`,none:`Henüz hizmet alan ev yok.`,choose:`Vergi seçmek için önce bir mahalleye yerleş.`},nr={title:`Çarşı`,visits:`toplam ziyaret`,master:`Usta esnaf`,favorite:`Mahalle favorisi`,unlock:`50 ziyaret`,third:`3. seviye`,hint:`Yakınlık, çalışanlar, seviye ve fiyat müşteri çeker. Her ziyaret bir puan. Fiyat değişikliği hemen uygulanır.`,empty:`İlk dükkânını yola bağladığında satışlar burada görünecek.`,low:`İndirim`,normal:`Standart`,high:`Premium`,income:`günlük`,visitors:`komşudan`,clients:`müşteri`,solo:`Rakipsiz gelir tahmini`,rivals:`Rakip`,none:`Bu bölgede rakip yok`,level:`Sv.`,staff:`çalışan`,total:`erişilebilir`,price:`Fiyat`,next:`sonraki seviye`},B={health:`🩺 Mevsimsel hastalık`,cooler:`🧊 Soğutucu arızası`,delay:`📦 Teslimat karmaşası`,neon:`💡 Neon tabela krizi`,festival:`🎪 Festival kapma`,healthResult:`3 gün boyunca hedef mahallede her evin iş gücü %25 azalır ve aşağı yuvarlanır.`,coolerResult:`1 gün stok kaybı. Müşterilerin yarısına hizmet verilebilir.`,delayResult:`1 gün mal gelmez. Yerel ürün bonusu kalkar ve satış geliri yarıya iner.`,neonResult:`1 gün tabela ve ışıklar söner. Müşteri sayısı %40 düşer.`,festivalResult:`1 gün boyunca senin mahallendeki işletmeler %25 fazla, hedef mahalledeki işletmeler %25 az kazanır.`,needCare:`Kendi sağlık ocağın veya hastanen ve 80 sakin gerekiyor.`,needFood:`3 gıda işletmesi gerekiyor`,needChain:`Bir zincirin üreticisi, işleyicisi ve mağazası sana ait olmalı.`,needProject:`Tamamlanmış bir ortak projeye katkı ve 1 işletme gerekiyor.`,onlyFood:`Yalnız gıda işletmelerinde`,onlyChain:`Yalnız üretim zincirine bağlı mağazalarda`,defense:`Savunma`,careTip:`Sağlık erişimi`,coolTip:`İşletme seviyesi ve tedarikçiler`,delayTip:`Alternatif tedarikçiler`,neonTip:`İşletme seviyesi`,festivalTip:`Müze, kütüphane ve sinema`,away:`Sen yokken`,ended:`Sona erdi`,ongoing:`Kalan süre`,point:`puan`,fireEvent:`🔥 Yangın`,title:`Sabotaj`,blaze:`🔥 Yangın çıkar`,party:`🎵 Gürültülü etkinlik`,busy:`Bu işletmede zaten bir olay var.`,closed:`Dış bağlantı yok.`,wait:`Kalan bekleme`,locked:`Açmak için`,empty:`Yakında etkilenecek komşu evi yok.`,funds:`Bütçen yetersiz`,day:`gün`,shop:`işletme`,people:`sakin`,chance:`Başarı`,detection:`Yakalanma`,fire:`İtfaiye erişimi`,far:`Uzak`,roads:`yol karesi`,load:`Tahmini trafik`,green:`Yakın park ve bahçe`,houses:`Etkilenen ev`,pay:`Öde ve dene`,cancel:`Vazgeç`,blazeResult:`2 gün kapanır. Hasar %40. Sahibi erken onarabilir.`,partyResult:`5 kare içindeki hedef mahalle evlerinin mutluluğu 2 gün boyunca 20 puan düşer.`,warning:`Ücret her denemede alınır. Sonuç ne olursa olsun 7 oyun günü beklemen gerekir. Yakalanırsan adın açıklanır.`,repair:`Hemen onar`,damage:`🔥 Hasar %40 · Kapalı`,noise:`🎵 Gürültülü etkinlik`,total:`Bütçen`,back:`Kapat`,ok:`Başarılı`,fail:`Başarısız`,caught:`Yakalandı`,secret:`Kimliği bilinmiyor`,log:`Olay günlüğü`,none:`Henüz bir girişim yok.`,attempt:`Girişim`,refresh:`İşlem gerçekleşmedi. Güncel koşulları kontrol et.`,fixed:`İşletme yeniden açıldı`,until:`Kendiliğinden düzelmesine`,news:`Yeni olay`,noisy:`Gürültü −20`,confirm:`Girişimi onayla`,report:`Sonuç`};function rr(e,t,n){let r=document.createElement(t);return r.textContent=n,e.append(r),r}var ir=[`auto`,`spring`,`summer`,`autumn`,`winter`,`night`],ar={low:60,medium:240,high:480};function or(e,t,n,r=`auto`){let i=r===`auto`?Math.floor((e-1)/6)%4:r===`night`?1:ir.indexOf(r)-1,a=(r===`auto`?e%6==2||e%6==5||e%6!=1&&M(e,1,t)<[.32,.05,.35,.55][i]:r===`spring`||r===`winter`)?i===3?`snow`:`rain`:i===2?`leaves`:`clear`,o=r===`auto`?Math.min(1,Math.max(0,(n-.57)/.14),Math.max(0,(1-n)/.13)):+(r===`night`);return{season:i,weather:a,night:o,dusk:r===`autumn`?1:Math.sin(o*Math.PI)}}function sr(e,t,n){let r=Math.round((e+6)/54),i=e=>ne(r,e,n),a=i(t);return{x:a,z:t,yaw:Math.atan2(-.2,i(t+.1)-i(t-.1)),wet:te(a,t,n)<.6}}function cr(e,t){return e<1200?1:e<2600?2:e<4100&&t!==`low`?3:0}var lr=e=>am(e)&&![`park`,`garden`,`sports`,`parking`,`pool`,`commons`,`plaza`,`stadium`].includes(e)&&!cl(e),ur=1e3,dr=1001,fr=1002,pr=1003,mr=1004,hr=1005,gr=1006,_r=1007,vr=1008,yr=1009,br=1010,xr=1011,Sr=1012,Cr=1013,wr=1014,Tr=1015,Er=1016,ei=1017,ti=1018,ni=1020,ri=35902,ii=35899,ai=1021,oi=1022,si=1023,ci=1026,li=1027,ui=1028,di=1029,fi=1030,pi=1031,mi=1033,hi=33776,gi=33777,_i=33778,vi=33779,yi=35840,bi=35841,xi=35842,Si=35843,Ci=36196,wi=37492,Ti=37496,Ei=37488,ea=37489,ta=37490,na=37491,ra=37808,ia=37809,aa=37810,oa=37811,sa=37812,ca=37813,la=37814,ua=37815,da=37816,fa=37817,pa=37818,ma=37819,ha=37820,ga=37821,_a=36492,va=36494,ya=36495,ba=36283,xa=36284,Sa=36285,Ca=36286,wa=2300,Ta=2301,Ea=2302,eo=2303,to=2400,no=2401,ro=2402,io=3200,ao=`srgb`,oo=`srgb-linear`,so=`linear`,co=`srgb`,lo=7680,uo=35044,fo=2e3;function po(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var mo={};function ho(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function go(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function V(...e){e=go(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function H(...e){e=go(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function _o(...e){let t=e.join(` `);t in mo||(mo[t]=!0,V(...e))}var vo={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},yo=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},bo=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),xo=Math.PI/180,So=180/Math.PI;function Co(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(bo[e&255]+bo[e>>8&255]+bo[e>>16&255]+bo[e>>24&255]+`-`+bo[t&255]+bo[t>>8&255]+`-`+bo[t>>16&15|64]+bo[t>>24&255]+`-`+bo[n&63|128]+bo[n>>8&255]+`-`+bo[n>>16&255]+bo[n>>24&255]+bo[r&255]+bo[r>>8&255]+bo[r>>16&255]+bo[r>>24&255]).toLowerCase()}function wo(e,t,n){return Math.max(t,Math.min(n,e))}function To(e,t,n){return(1-n)*e+n*t}function Eo(e){return 2**Math.floor(Math.log2(e))}function es(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}var ts=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=wo(this.x,e.x,t.x),this.y=wo(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=wo(this.x,e,t),this.y=wo(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wo(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wo(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ns=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:V(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wo(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(is.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(is.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=wo(this.x,e.x,t.x),this.y=wo(this.y,e.y,t.y),this.z=wo(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=wo(this.x,e,t),this.y=wo(this.y,e,t),this.z=wo(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wo(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return rs.copy(this).projectOnVector(e),this.sub(rs)}reflect(e){return this.sub(rs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wo(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rs=new U,is=new ns,as=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return _o(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(os.makeScale(e,t)),this}rotate(e){return _o(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(os.makeRotation(-e)),this}translate(e,t){return _o(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(os.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},os=new as,ss=new as().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cs=new as().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),ls=function(){let e={enabled:!0,workingColorSpace:oo,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=us(e.r),e.g=us(e.g),e.b=us(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ds(e.r),e.g=ds(e.g),e.b=ds(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?so:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[oo]:{primaries:t,whitePoint:r,transfer:so,toXYZ:ss,fromXYZ:cs,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ao},outputColorSpaceConfig:{drawingBufferColorSpace:ao}},[ao]:{primaries:t,whitePoint:r,transfer:co,toXYZ:ss,fromXYZ:cs,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ao}}}),e}();function us(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ds(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var fs,ps=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{fs===void 0&&(fs=po(`canvas`)),fs.width=e.width,fs.height=e.height;let t=fs.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=fs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=po(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=us(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(us(t[e]/255)*255):t[e]=us(t[e]);return{data:t,width:e.width,height:e.height}}return V(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ms=0,hs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ms++}),this.uuid=Co(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(gs(r[t].image)):e.push(gs(r[t]))}else e=gs(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function gs(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?ps.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(V(`Texture: Unable to serialize Texture.`),{})}var _s=0,vs=new U,ys=class e extends yo{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=dr,i=dr,a=gr,o=vr,s=si,c=yr,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_s++}),this.uuid=Co(),this.name=``,this.source=new hs(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new ts(0,0),this.repeat=new ts(1,1),this.center=new ts(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new as,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vs).x}get height(){return this.source.getSize(vs).y}get depth(){return this.source.getSize(vs).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){V(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ur:e.x-=Math.floor(e.x);break;case dr:e.x=e.x<0?0:1;break;case fr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ur:e.y-=Math.floor(e.y);break;case dr:e.y=e.y<0?0:1;break;case fr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ys.DEFAULT_IMAGE=null,ys.DEFAULT_MAPPING=300,ys.DEFAULT_ANISOTROPY=1;var bs=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=wo(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=wo(this.x,e.x,t.x),this.y=wo(this.y,e.y,t.y),this.z=wo(this.z,e.z,t.z),this.w=wo(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=wo(this.x,e,t),this.y=wo(this.y,e,t),this.z=wo(this.z,e,t),this.w=wo(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wo(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xs=class extends yo{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gr,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bs(0,0,e,t),this.scissorTest=!1,this.viewport=new bs(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ys({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:gr,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new hs(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Ss=class extends xs{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Cs=class extends ys{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=pr,this.minFilter=pr,this.wrapR=dr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends ys{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=pr,this.minFilter=pr,this.wrapR=dr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ws=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Ts.setFromMatrixColumn(e,0).length(),i=1/Ts.setFromMatrixColumn(e,1).length(),a=1/Ts.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ec,e,tc)}lookAt(e,t,n){let r=this.elements;return ic.subVectors(e,t),ic.lengthSq()===0&&(ic.z=1),ic.normalize(),nc.crossVectors(n,ic),nc.lengthSq()===0&&(Math.abs(n.z)===1?ic.x+=1e-4:ic.z+=1e-4,ic.normalize(),nc.crossVectors(n,ic)),nc.normalize(),rc.crossVectors(ic,nc),r[0]=nc.x,r[4]=rc.x,r[8]=ic.x,r[1]=nc.y,r[5]=rc.y,r[9]=ic.y,r[2]=nc.z,r[6]=rc.z,r[10]=ic.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*re,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*re,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*re,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Ts.set(r[0],r[1],r[2]).length(),o=Ts.set(r[4],r[5],r[6]).length(),s=Ts.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Es.copy(this);let c=1/a,l=1/o,u=1/s;return Es.elements[0]*=c,Es.elements[1]*=c,Es.elements[2]*=c,Es.elements[4]*=l,Es.elements[5]*=l,Es.elements[6]*=l,Es.elements[8]*=u,Es.elements[9]*=u,Es.elements[10]*=u,t.setFromRotationMatrix(Es),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=fo,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=fo,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ts=new U,Es=new ws,ec=new U(0,0,0),tc=new U(1,1,1),nc=new U,rc=new U,ic=new U,ac=new ws,oc=new ns,sc=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(wo(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-wo(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(wo(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-wo(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(wo(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-wo(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:V(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ac.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ac,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return oc.setFromEuler(this),this.setFromQuaternion(oc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sc.DEFAULT_ORDER=`XYZ`;var cc=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},lc=0,uc=new U,dc=new ns,fc=new ws,pc=new U,mc=new U,hc=new U,gc=new ns,_c=new U(1,0,0),vc=new U(0,1,0),yc=new U(0,0,1),bc={type:`added`},xc={type:`removed`},Sc={type:`childadded`,child:null},Cc={type:`childremoved`,child:null},wc=!0,Tc=!0,Ec=class e extends yo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lc++}),this.uuid=Co(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new sc,r=new ns,i=new U(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ws},normalMatrix:{value:new as}}),this.matrix=new ws,this.matrixWorld=new ws,this.matrixAutoUpdate=wc,this.matrixWorldAutoUpdate=Tc,this.matrixWorldNeedsUpdate=!1,this.layers=new cc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return dc.setFromAxisAngle(e,t),this.quaternion.multiply(dc),this}rotateOnWorldAxis(e,t){return dc.setFromAxisAngle(e,t),this.quaternion.premultiply(dc),this}rotateX(e){return this.rotateOnAxis(_c,e)}rotateY(e){return this.rotateOnAxis(vc,e)}rotateZ(e){return this.rotateOnAxis(yc,e)}translateOnAxis(e,t){return uc.copy(e).applyQuaternion(this.quaternion),this.position.add(uc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_c,e)}translateY(e){return this.translateOnAxis(vc,e)}translateZ(e){return this.translateOnAxis(yc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fc.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?pc.copy(e):pc.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),mc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fc.lookAt(mc,pc,this.up):fc.lookAt(pc,mc,this.up),this.quaternion.setFromRotationMatrix(fc),r&&(fc.extractRotation(r.matrixWorld),dc.setFromRotationMatrix(fc),this.quaternion.premultiply(dc.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?H(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bc),Sc.child=e,this.dispatchEvent(Sc),Sc.child=null):H(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xc),Cc.child=e,this.dispatchEvent(Cc),Cc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fc.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fc.multiply(e.parent.matrixWorld)),e.applyMatrix4(fc),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bc),Sc.child=e,this.dispatchEvent(Sc),Sc.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mc,e,hc),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mc,gc,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _o(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),wc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){_o(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),wc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _o(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Tc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){_o(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Tc=e}};Ec.DEFAULT_UP=new U(0,1,0);var el=class extends Ec{constructor(){super(),this.isGroup=!0,this.type=`Group`}},tl={type:`move`},nl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new el,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new el,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new el,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tl)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new el;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},rl={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},il={h:0,s:0,l:0},al={h:0,s:0,l:0};function ol(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var G=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ao){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ls.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ls.workingColorSpace){return this.r=e,this.g=t,this.b=n,ls.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ls.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=wo(t,0,1),n=wo(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ol(i,r,e+1/3),this.g=ol(i,r,e),this.b=ol(i,r,e-1/3)}return ls.colorSpaceToWorking(this,r),this}setStyle(e,t=ao){function n(t){t!==void 0&&parseFloat(t)<1&&V(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:V(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);V(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ao){let n=rl[e.toLowerCase()];return n===void 0?V(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=us(e.r),this.g=us(e.g),this.b=us(e.b),this}copyLinearToSRGB(e){return this.r=ds(e.r),this.g=ds(e.g),this.b=ds(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ao){return ls.workingToColorSpace(sl.copy(this),e),Math.round(wo(sl.r*255,0,255))*65536+Math.round(wo(sl.g*255,0,255))*256+Math.round(wo(sl.b*255,0,255))}getHexString(e=ao){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ls.workingColorSpace){ls.workingToColorSpace(sl.copy(this),t);let n=sl.r,r=sl.g,i=sl.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=ls.workingColorSpace){return ls.workingToColorSpace(sl.copy(this),t),e.r=sl.r,e.g=sl.g,e.b=sl.b,e}getStyle(e=ao){ls.workingToColorSpace(sl.copy(this),e);let t=sl.r,n=sl.g,r=sl.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(il),this.setHSL(il.h+e,il.s+t,il.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(il),e.getHSL(al),il.s===0&&(il.h=al.h),al.s===0&&(al.h=il.h);let n=To(il.h,al.h,t),r=To(il.s,al.s,t),i=To(il.l,al.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sl=new G;G.NAMES=rl;var t=class extends Ec{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sc,this.environmentIntensity=1,this.environmentRotation=new sc,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ll=new U,ul=new U,dl=new U,fl=new U,pl=new U,ml=new U,hl=new U,gl=new U,_l=new U,vl=new U,yl=new bs,bl=new bs,xl=new bs,Sl=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ll.subVectors(e,t),r.cross(ll);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ll.subVectors(r,t),ul.subVectors(n,t),dl.subVectors(e,t);let a=ll.dot(ll),o=ll.dot(ul),s=ll.dot(dl),c=ul.dot(ul),l=ul.dot(dl),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,fl)!==null&&fl.x>=0&&fl.y>=0&&fl.x+fl.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,fl)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,fl.x),s.addScaledVector(a,fl.y),s.addScaledVector(o,fl.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return yl.setScalar(0),bl.setScalar(0),xl.setScalar(0),yl.fromBufferAttribute(e,t),bl.fromBufferAttribute(e,n),xl.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(yl,i.x),a.addScaledVector(bl,i.y),a.addScaledVector(xl,i.z),a}static isFrontFacing(e,t,n,r){return ll.subVectors(n,t),ul.subVectors(e,t),ll.cross(ul).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ll.subVectors(this.c,this.b),ul.subVectors(this.a,this.b),ll.cross(ul).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;pl.subVectors(r,n),ml.subVectors(i,n),gl.subVectors(e,n);let s=pl.dot(gl),c=ml.dot(gl);if(s<=0&&c<=0)return t.copy(n);_l.subVectors(e,r);let l=pl.dot(_l),u=ml.dot(_l);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(pl,a);vl.subVectors(e,i);let f=pl.dot(vl),p=ml.dot(vl);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ml,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return hl.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(hl,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(pl,a).addScaledVector(ml,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Cl=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Tl.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Tl.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Tl.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Tl):Tl.fromBufferAttribute(r,t),Tl.applyMatrix4(e.matrixWorld),this.expandByPoint(Tl);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),El.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),El.copy(e.boundingBox)),El.applyMatrix4(e.matrixWorld),this.union(El)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,Tl),Tl.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ou),su.subVectors(this.max,ou),eu.subVectors(e.a,ou),tu.subVectors(e.b,ou),nu.subVectors(e.c,ou),!du(uu,eu,tu,nu,su)))return!1;ru.subVectors(tu,eu),iu.subVectors(nu,tu),au.subVectors(eu,nu);let t=[0,-ru.z,ru.y,0,-iu.z,iu.y,0,-au.z,au.y,ru.z,0,-ru.x,iu.z,0,-iu.x,au.z,0,-au.x,-ru.y,ru.x,0,-iu.y,iu.x,0,-au.y,au.x,0];return du(t,eu,tu,nu,su)?(cu.crossVectors(ru,iu),t=[cu.x,cu.y,cu.z],du(t,eu,tu,nu,su)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Tl).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Tl).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(wl[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wl[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wl[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wl[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wl[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wl[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wl[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wl[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wl)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},wl=[new U,new U,new U,new U,new U,new U,new U,new U],Tl=new U,El=new Cl,eu=new U,tu=new U,nu=new U,ru=new U,iu=new U,au=new U,ou=new U,su=new U,cu=new U,lu=new U,uu=[1,0,0,0,1,0,0,0,1];function du(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){lu.fromArray(e,a);let o=i.x*Math.abs(lu.x)+i.y*Math.abs(lu.y)+i.z*Math.abs(lu.z),s=t.dot(lu),c=n.dot(lu),l=r.dot(lu);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var fu=new U,pu=new ts,mu=0,hu=class extends yo{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mu++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=uo,this.updateRanges=[],this.gpuType=Tr,this.version=0,this._normalizationScale=e===void 0?void 0:es(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)pu.fromBufferAttribute(this,t),pu.applyMatrix3(e),this.setXY(t,pu.x,pu.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)fu.fromBufferAttribute(this,t),fu.applyMatrix3(e),this.setXYZ(t,fu.x,fu.y,fu.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)fu.fromBufferAttribute(this,t),fu.applyMatrix4(e),this.setXYZ(t,fu.x,fu.y,fu.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fu.fromBufferAttribute(this,t),fu.applyNormalMatrix(e),this.setXYZ(t,fu.x,fu.y,fu.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fu.fromBufferAttribute(this,t),fu.transformDirection(e),this.setXYZ(t,fu.x,fu.y,fu.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=es(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?function(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=es(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}(e,this.array):Math.round(e*t)}},gu=class extends hu{constructor(e,t,n){super(new Uint16Array(e),t,n)}},_u=class extends hu{constructor(e,t,n){super(new Uint32Array(e),t,n)}},vu=class extends hu{constructor(e,t,n){super(new Float32Array(e),t,n)}},yu=new Cl,bu=new U,xu=new U,Su=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?yu.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;bu.subVectors(e,this.center);let t=bu.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(bu,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(bu.copy(e.center).add(xu)),this.expandByPoint(bu.copy(e.center).sub(xu)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Cu=0,wu=new ws,Tu=new Ec,Eu=new U,ed=new Cl,td=new Cl,nd=new U,rd=new U,id=new U,ad=class e extends yo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cu++}),this.uuid=Co(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?_u:gu)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new as().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return wu.makeRotationFromQuaternion(e),this.applyMatrix4(wu),this}rotateX(e){return wu.makeRotationX(e),this.applyMatrix4(wu),this}rotateY(e){return wu.makeRotationY(e),this.applyMatrix4(wu),this}rotateZ(e){return wu.makeRotationZ(e),this.applyMatrix4(wu),this}translate(e,t,n){return wu.makeTranslation(e,t,n),this.applyMatrix4(wu),this}scale(e,t,n){return wu.makeScale(e,t,n),this.applyMatrix4(wu),this}lookAt(e){return Tu.lookAt(e),Tu.updateMatrix(),this.applyMatrix4(Tu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Eu).negate(),this.translate(Eu.x,Eu.y,Eu.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new vu(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&V(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cl);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ed.setFromBufferAttribute(n),this.morphTargetsRelative?(rd.addVectors(this.boundingBox.min,ed.min),id.addVectors(this.boundingBox.max,ed.max),this.boundingBox.expandByPoint(rd),this.boundingBox.expandByPoint(id)):(this.boundingBox.expandByPoint(ed.min),this.boundingBox.expandByPoint(ed.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&H(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Su);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(ed.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];td.setFromBufferAttribute(n),this.morphTargetsRelative?(rd.addVectors(ed.min,td.min),id.addVectors(ed.max,td.max),ed.expandByPoint(rd),ed.expandByPoint(id)):(ed.expandByPoint(td.min),ed.expandByPoint(td.max))}ed.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)nd.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(nd));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)nd.fromBufferAttribute(a,t),o&&(Eu.fromBufferAttribute(e,t),nd.add(Eu)),r=Math.max(r,n.distanceToSquared(nd))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&H(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){H(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new hu(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new ts,p=new ts,m=new ts,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new hu(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)nd.fromBufferAttribute(e,t),nd.normalize(),e.setXYZ(t,nd.x,nd.y,nd.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new hu(a,r,i)}if(this.index===null)return V(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},od=new U,sd=new U,cd=new as,ld=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=od.subVectors(n,t).cross(sd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(od),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||cd.getNormalMatrix(e),r=this.coplanarPoint(od).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ud=0,dd=class extends yo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=Co(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lo,this.stencilZFail=lo,this.stencilZPass=lo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){V(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new G().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ld().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new ts().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ts().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},fd=new U,pd=new U,md=new U,hd=new U,gd=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fd)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fd.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fd.copy(this.origin).addScaledVector(this.direction,t),fd.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){pd.copy(e).add(t).multiplyScalar(.5),md.copy(t).sub(e).normalize(),hd.copy(this.origin).sub(pd);let i=e.distanceTo(t)*.5,a=-this.direction.dot(md),o=hd.dot(this.direction),s=-hd.dot(md),c=hd.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(pd).addScaledVector(md,d),f}intersectSphere(e,t){if(e.radius<0)return null;fd.subVectors(e.center,this.origin);let n=fd.dot(this.direction),r=fd.dot(fd)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,fd)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,ne=C/w,re=1/w,ie=T-te*D,ae=E-ne*D,N=O-te*A,oe=k-ne*A,se=j-te*M,ce=ee-ne*M,le=se*oe-ce*N,ue=ie*ce-ae*se,de=N*ae-oe*ie;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=re*(le*D+ue*A+de*M);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_d=class extends dd{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sc,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},vd=new ws,yd=new gd,bd=new Su,xd=new U,Sd=new U,Cd=new U,wd=new U,Td=new U,Ed=new U,ef=new U,tf=new ts,nf=new ts,rf=new ts,af=new bs,of=new bs,sf=new U,cf=new U,lf=class extends Ec{constructor(e=new ad,t=new _d){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){of.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(af.fromBufferAttribute(a[e],t),o?of.addScaledVector(af,r):of.addScaledVector(af.sub(n),r))}n.add(of)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),bd.copy(n.boundingSphere),bd.applyMatrix4(i),yd.copy(e.ray).recast(e.near),bd.containsPoint(yd.origin)===!1&&(yd.intersectSphere(bd,xd)===null||yd.origin.distanceToSquared(xd)>(e.far-e.near)**2)||(vd.copy(i).invert(),yd.copy(e.ray).applyMatrix4(vd),(n.boundingBox===null||yd.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,yd)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=uf(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=uf(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=uf(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=uf(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function uf(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,Sd),e.getVertexAttribute(`position`,c,Cd),e.getVertexAttribute(`position`,l,wd);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;cf.copy(s),cf.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(cf);return c<n.near||c>n.far?null:{distance:c,point:cf.clone(),object:e}}(e,t,n,r,Sd,Cd,wd,sf);if(u){let t=new U;Sl.getBarycoord(sf,Sd,Cd,wd,t),i&&(e.getVertexAttribute(`uv`,s,tf),e.getVertexAttribute(`uv`,c,nf),e.getVertexAttribute(`uv`,l,rf),u.uv=new ts().addScaledVector(tf,t.x).addScaledVector(nf,t.y).addScaledVector(rf,t.z)),a&&(e.getVertexAttribute(`uv1`,s,tf),e.getVertexAttribute(`uv1`,c,nf),e.getVertexAttribute(`uv1`,l,rf),u.uv1=new ts().addScaledVector(tf,t.x).addScaledVector(nf,t.y).addScaledVector(rf,t.z)),o&&(e.getVertexAttribute(`normal`,s,Td),e.getVertexAttribute(`normal`,c,Ed),e.getVertexAttribute(`normal`,l,ef),u.normal=new U().addScaledVector(Td,t.x).addScaledVector(Ed,t.y).addScaledVector(ef,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new U,materialIndex:0};Sl.getNormal(Sd,Cd,wd,n.normal),u.face=n,u.barycoord=t}return u}var df=class extends ys{constructor(e=null,t=1,n=1,r,i,a,o,s,c=pr,l=pr,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ff=class extends hu{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},pf=new ws,mf=new ws,hf=[],gf=new Cl,_f=new ws,vf=new lf,yf=new Su,bf=class extends lf{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ff(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,_f)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Cl),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pf),gf.copy(e.boundingBox).applyMatrix4(pf),this.boundingBox.union(gf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Su),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pf),yf.copy(e.boundingSphere).applyMatrix4(pf),this.boundingSphere.union(yf)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(vf.geometry=this.geometry,vf.material=this.material,vf.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yf.copy(this.boundingSphere),yf.applyMatrix4(n),e.ray.intersectsSphere(yf)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,pf),mf.multiplyMatrices(n,pf),vf.matrixWorld=mf,vf.raycast(e,hf);for(let e=0,n=hf.length;e<n;e++){let n=hf[e];n.instanceId=i,n.object=this,t.push(n)}hf.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ff(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new df(new Float32Array(r*this.count),r,this.count,ui,Tr));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},xf=new Su,Sf=new ts(.5,.5),Cf=new U,wf=class{constructor(e=new ld,t=new ld,n=new ld,r=new ld,i=new ld,a=new ld){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fo,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xf.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xf.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xf)}intersectsSprite(e){return xf.center.set(0,0,0),xf.radius=.7071067811865476+Sf.distanceTo(e.center),xf.applyMatrix4(e.matrixWorld),this.intersectsSphere(xf)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Cf.x=r.normal.x>0?e.max.x:e.min.x,Cf.y=r.normal.y>0?e.max.y:e.min.y,Cf.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Cf)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Tf=new ws,Ef=class e{constructor(){this.coordinateSystem=fo,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Tf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new wf),n[e].setFromProjectionMatrix(Tf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new wf),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ep=class extends dd{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},tp=new U,np=new U,rp=new ws,ip=new gd,ap=new Su,op=new U,sp=new U,cp=class extends Ec{constructor(e=new ad,t=new ep){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)tp.fromBufferAttribute(t,e-1),np.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=tp.distanceTo(np);e.setAttribute(`lineDistance`,new vu(n,1))}else V(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ap.copy(n.boundingSphere),ap.applyMatrix4(r),ap.radius+=i,e.ray.intersectsSphere(ap)===!1)return;rp.copy(r).invert(),ip.copy(e.ray).applyMatrix4(rp);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=lp(this,e,ip,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=lp(this,e,ip,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=lp(this,e,ip,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=lp(this,e,ip,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function lp(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(tp.fromBufferAttribute(s,i),np.fromBufferAttribute(s,a),n.distanceSqToSegment(tp,np,op,sp)>r)return;op.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(op);if(!(c<t.near||c>t.far))return{distance:c,point:sp.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var up=new U,dp=new U,fp=class extends cp{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)up.fromBufferAttribute(t,e),dp.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+up.distanceTo(dp);e.setAttribute(`lineDistance`,new vu(n,1))}else V(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},pp=class extends ys{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},mp=class extends ys{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},hp=class extends ys{constructor(e,t,n=wr,r,i,a,o=pr,s=pr,c,l=ci,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new hs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},gp=class extends hp{constructor(e,t=wr,n=301,r,i,a=pr,o=pr,s,c=ci){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},_p=class extends ys{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},vp=class e extends ad{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new vu(c,3)),this.setAttribute(`normal`,new vu(l,3)),this.setAttribute(`uv`,new vu(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},yp=class e extends ad{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new U,l=new ts;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new vu(a,3)),this.setAttribute(`normal`,new vu(o,3)),this.setAttribute(`uv`,new vu(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},bp=class e extends ad{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new vu(u,3)),this.setAttribute(`normal`,new vu(d,3)),this.setAttribute(`uv`,new vu(f,2));function _(n){let i=p,a=new ts,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},xp=class e extends bp{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Sp=class e extends ad{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new U,r=new U,i=new U;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new U;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new U;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new U,t=new U,n=new U,r=new U,o=new ts,s=new ts,c=new ts;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new vu(i,3)),this.setAttribute(`normal`,new vu(i.slice(),3)),this.setAttribute(`uv`,new vu(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Cp=class e extends Sp{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=1/n,i=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r];super(i,[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type=`DodecahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},wp=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){V(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new ts:new U);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,r=[],i=[],a=[],o=new U,s=new ws;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new U)}i[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(wo(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(wo(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function n(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Ep=new U,em=new U,tm=new n,nm=new n,rm=new n,im=class extends wp{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(em.subVectors(n[0],n[1]).add(n[0]),s=em);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(Ep.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=Ep),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),tm.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),nm.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),rm.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(tm.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),nm.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),rm.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(tm.calc(o),nm.calc(o),rm.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}},r=class extends wp{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new U){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},om=class e extends ad{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new vu(p,3)),this.setAttribute(`normal`,new vu(m,3)),this.setAttribute(`uv`,new vu(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},sm=class e extends ad{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new vu(p,3)),this.setAttribute(`normal`,new vu(m,3)),this.setAttribute(`uv`,new vu(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},cm=class e extends ad{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new U,f=new U,p=new U;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new vu(c,3)),this.setAttribute(`normal`,new vu(l,3)),this.setAttribute(`uv`,new vu(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function lm(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(dm(i))i.isRenderTargetTexture?(V(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(dm(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function um(e){let t={};for(let n=0;n<e.length;n++){let r=lm(e[n]);for(let e in r)t[e]=r[e]}return t}function dm(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function fm(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ls.workingColorSpace}var pm={clone:lm,merge:um},mm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gm=class extends dd{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mm,this.fragmentShader=hm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=lm(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new G().setHex(r.value);break;case`v2`:this.uniforms[n].value=new ts().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new bs().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new as().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ws().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},_m=class extends gm{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},vm=class extends dd{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new G(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ts(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sc,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ym=class extends dd{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=io,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bm=class extends dd{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xm(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Sm(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Cm=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},wm=class extends Cm{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:to,endingEnd:to}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case no:i=e,o=2*t-n;break;case ro:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case no:a=e,s=2*n-t;break;case ro:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Tm=class extends Cm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Em=class extends Cm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},eh=class extends Cm{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=rh(n,t,g,y,r);i[p]=th(x,o,_,b,m)}return i}};function th(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function nh(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function rh(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=th(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=nh(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var ih=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=xm(t,this.TimeBufferType),this.values=xm(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:xm(e.times,Array),values:xm(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Sm(e.settings)&&(n.settings={inTangents:xm(e.settings.inTangents,Array),outTangents:xm(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Em(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Tm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new eh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case wa:t=this.InterpolantFactoryMethodDiscrete;break;case Ta:t=this.InterpolantFactoryMethodLinear;break;case Ea:t=this.InterpolantFactoryMethodSmooth;break;case eo:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return V(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wa;case this.InterpolantFactoryMethodLinear:return Ta;case this.InterpolantFactoryMethodSmooth:return Ea;case this.InterpolantFactoryMethodBezier:return eo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Sm(this.settings)&&(ah(this.settings.inTangents,e),ah(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Sm(this.settings)&&(oh(this.settings.inTangents,e),oh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(H(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(H(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){H(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){H(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){H(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ea,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Sm(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ah(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function oh(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}ih.prototype.ValueTypeName=``,ih.prototype.TimeBufferType=Float32Array,ih.prototype.ValueBufferType=Float32Array,ih.prototype.DefaultInterpolation=Ta;var sh=class extends ih{constructor(e,t,n){super(e,t,n)}};sh.prototype.ValueTypeName=`bool`,sh.prototype.ValueBufferType=Array,sh.prototype.DefaultInterpolation=wa,sh.prototype.InterpolantFactoryMethodLinear=void 0,sh.prototype.InterpolantFactoryMethodSmooth=void 0;var ch=class extends ih{constructor(e,t,n,r){super(e,t,n,r)}};ch.prototype.ValueTypeName=`color`;var lh=class extends ih{constructor(e,t,n,r){super(e,t,n,r)}};lh.prototype.ValueTypeName=`number`;var uh=class extends Cm{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ns.slerpFlat(i,0,a,c-o,a,c,s);return i}},dh=class extends ih{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new uh(this.times,this.values,this.getValueSize(),e)}};dh.prototype.ValueTypeName=`quaternion`,dh.prototype.InterpolantFactoryMethodSmooth=void 0;var fh=class extends ih{constructor(e,t,n){super(e,t,n)}};fh.prototype.ValueTypeName=`string`,fh.prototype.ValueBufferType=Array,fh.prototype.DefaultInterpolation=wa,fh.prototype.InterpolantFactoryMethodLinear=void 0,fh.prototype.InterpolantFactoryMethodSmooth=void 0;var ph=class extends ih{constructor(e,t,n,r){super(e,t,n,r)}};ph.prototype.ValueTypeName=`vector`;var mh=class extends Ec{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new G(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},hh=class extends mh{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Ec.DEFAULT_UP),this.updateMatrix(),this.groundColor=new G(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},gh=new ws,_h=new U,vh=new U,yh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ts(512,512),this.mapType=yr,this.map=null,this.mapPass=null,this.matrix=new ws,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wf,this._frameExtents=new ts(1,1),this._viewportCount=1,this._viewports=[new bs(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;_h.setFromMatrixPosition(e.matrixWorld),t.position.copy(_h),vh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(vh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){gh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(gh,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(gh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},bh=new U,xh=new ns,Sh=new U,Ch=class extends Ec{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ws,this.projectionMatrix=new ws,this.projectionMatrixInverse=new ws,this.coordinateSystem=fo,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(bh,xh,Sh),Sh.x===1&&Sh.y===1&&Sh.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bh,xh,Sh.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(bh,xh,Sh),Sh.x===1&&Sh.y===1&&Sh.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bh,xh,Sh.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},wh=new U,Th=new ts,Eh=new ts,eg=class extends Ch{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=So*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return So*2*Math.atan(Math.tan(xo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){wh.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wh.x,wh.y).multiplyScalar(-e/wh.z),wh.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wh.x,wh.y).multiplyScalar(-e/wh.z)}getViewSize(e,t){return this.getViewBounds(e,Th,Eh),t.subVectors(Eh,Th)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xo*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},tg=class extends Ch{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ng=class extends yh{constructor(){super(new tg(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rg=class extends mh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Ec.DEFAULT_UP),this.updateMatrix(),this.target=new Ec,this.shadow=new ng}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ig=-90,ag=1,og=class extends Ec{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new eg(ig,ag,e,t);r.layers=this.layers,this.add(r);let i=new eg(ig,ag,e,t);i.layers=this.layers,this.add(i);let a=new eg(ig,ag,e,t);a.layers=this.layers,this.add(a);let o=new eg(ig,ag,e,t);o.layers=this.layers,this.add(o);let s=new eg(ig,ag,e,t);s.layers=this.layers,this.add(s);let c=new eg(ig,ag,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},sg=class extends eg{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},cg=RegExp(`[\\[\\]\\.:\\/]`,`g`),lg=`[^\\[\\]\\.:\\/]`,ug=`((?:WC+[\\/:])*)`.replace(`WC`,lg),dg=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,lg),fg=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,lg),pg=RegExp(`^`+ug+`([^\\[\\]:\\/]+)?`+dg+fg+`$`),mg=[`material`,`materials`,`bones`,`map`],hg=[`__proto__`,`constructor`,`prototype`],gg=class{constructor(e,t,n){let r=n||_g.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_g=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(cg,``)}static parseTrackName(e){let t=pg.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);mg.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){V(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(hg.includes(r)||hg.includes(n.objectIndex)||hg.includes(i)||hg.includes(a)){H(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){H(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){H(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){H(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){H(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){H(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){H(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){H(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_g.Composite=gg,_g.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},_g.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},_g.prototype.GetterByBindingType=[_g.prototype._getValue_direct,_g.prototype._getValue_array,_g.prototype._getValue_arrayElement,_g.prototype._getValue_toArray],_g.prototype.SetterByBindingTypeAndVersioning=[[_g.prototype._setValue_direct,_g.prototype._setValue_direct_setNeedsUpdate,_g.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_g.prototype._setValue_array,_g.prototype._setValue_array_setNeedsUpdate,_g.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_g.prototype._setValue_arrayElement,_g.prototype._setValue_arrayElement_setNeedsUpdate,_g.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_g.prototype._setValue_fromArray,_g.prototype._setValue_fromArray_setNeedsUpdate,_g.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vg=new ws,yg=class{constructor(e,t,n=0,r=1/0){this.ray=new gd(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new cc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):H(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return vg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vg),this}intersectObject(e,t=!0,n=[]){return xg(e,this,n,t),n.sort(bg),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)xg(e[r],this,n,t);return n.sort(bg),n}};function bg(e,t){return e.distance-t.distance}function xg(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)xg(r[e],t,n,!0)}}function Sg(e,t,n,r){let i=function(e){switch(e){case yr:case br:return{byteLength:1,components:1};case Sr:case xr:case Er:return{byteLength:2,components:1};case ei:case ti:return{byteLength:2,components:4};case wr:case Cr:case Tr:return{byteLength:4,components:1};case ri:case ii:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case ai:return e*t;case ui:case di:return e*t/i.components*i.byteLength;case fi:case pi:return e*t*2/i.components*i.byteLength;case oi:return e*t*3/i.components*i.byteLength;case si:case mi:return e*t*4/i.components*i.byteLength;case hi:case gi:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case _i:case vi:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case bi:case Si:return Math.max(e,16)*Math.max(t,8)/4;case yi:case xi:return Math.max(e,8)*Math.max(t,8)/2;case Ci:case wi:case Ei:case ea:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ti:case ta:case na:case ra:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ia:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case aa:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case oa:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case sa:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ca:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case la:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ua:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case da:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case fa:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case pa:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ma:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ha:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case ga:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case _a:case va:case ya:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ba:case xa:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Sa:case Ca:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}}),typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?V(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function Cg(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function wg(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var Tg={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Eg=class extends Ss{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new pp(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new vp(5,5,5),i=new gm({name:`CubemapFromEquirect`,uniforms:lm(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new lf(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=gr),new og(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},e_=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new og(1,10,null),this._boxMesh=new lf(new vp(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=i_(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=r_(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=i_(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=r_(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function t_(e,t,n){return new Eg(e,{minFilter:vr,generateMipmaps:t,type:Er,colorSpace:oo,depthBuffer:n})}function n_(e,t,n){return new gm({name:e,uniforms:t,vertexShader:Tg.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function r_(e){return n_(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function i_(e){return n_(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var a_=256,o_=256,s_=512,c_=class{constructor(e){this._cubeMapGenerator=new e_(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(Eo(6/i),16),a_),o=Math.min(2*a,o_),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=t_(a,!1,!1),n.texture.minFilter=gr);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=n_(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Eo(n),o_),s_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=t_(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},K={common:{diffuse:{value:new G(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new as},alphaMap:{value:null},alphaMapTransform:{value:new as},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new as}},envmap:{envMap:{value:null},envMapRotation:{value:new as},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new as}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new as}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new as},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new as},normalScale:{value:new ts(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new as},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new as}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new as}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new as}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new G(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new as},alphaTest:{value:0},uvTransform:{value:new as}},sprite:{diffuse:{value:new G(0xffffff)},opacity:{value:1},center:{value:new ts(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new as},alphaMap:{value:null},alphaMapTransform:{value:new as},alphaTest:{value:0}}},l_={basic:{uniforms:um([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.fog]),vertexShader:Tg.meshbasic_vert,fragmentShader:Tg.meshbasic_frag},lambert:{uniforms:um([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:Tg.meshlambert_vert,fragmentShader:Tg.meshlambert_frag},phong:{uniforms:um([K.common,K.specularmap,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.fog,K.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Tg.meshphong_vert,fragmentShader:Tg.meshphong_frag},standard:{uniforms:um([K.common,K.envmap,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.roughnessmap,K.metalnessmap,K.fog,K.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tg.meshphysical_vert,fragmentShader:Tg.meshphysical_frag},toon:{uniforms:um([K.common,K.aomap,K.lightmap,K.emissivemap,K.bumpmap,K.normalmap,K.displacementmap,K.gradientmap,K.fog,K.lights,{emissive:{value:new G(0)}}]),vertexShader:Tg.meshtoon_vert,fragmentShader:Tg.meshtoon_frag},matcap:{uniforms:um([K.common,K.bumpmap,K.normalmap,K.displacementmap,K.fog,{matcap:{value:null}}]),vertexShader:Tg.meshmatcap_vert,fragmentShader:Tg.meshmatcap_frag},points:{uniforms:um([K.points,K.fog]),vertexShader:Tg.points_vert,fragmentShader:Tg.points_frag},dashed:{uniforms:um([K.common,K.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tg.linedashed_vert,fragmentShader:Tg.linedashed_frag},depth:{uniforms:um([K.common,K.displacementmap]),vertexShader:Tg.depth_vert,fragmentShader:Tg.depth_frag},normal:{uniforms:um([K.common,K.bumpmap,K.normalmap,K.displacementmap,{opacity:{value:1}}]),vertexShader:Tg.meshnormal_vert,fragmentShader:Tg.meshnormal_frag},sprite:{uniforms:um([K.sprite,K.fog]),vertexShader:Tg.sprite_vert,fragmentShader:Tg.sprite_frag},background:{uniforms:{uvTransform:{value:new as},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tg.background_vert,fragmentShader:Tg.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new as}},vertexShader:Tg.backgroundCube_vert,fragmentShader:Tg.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tg.cube_vert,fragmentShader:Tg.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tg.equirect_vert,fragmentShader:Tg.equirect_frag},distance:{uniforms:um([K.common,K.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tg.distance_vert,fragmentShader:Tg.distance_frag},shadow:{uniforms:um([K.lights,K.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:Tg.shadow_vert,fragmentShader:Tg.shadow_frag}};l_.physical={uniforms:um([l_.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new as},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new as},clearcoatNormalScale:{value:new ts(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new as},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new as},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new as},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new as},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new as},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new as},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new as},transmissionSamplerSize:{value:new ts},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new as},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new as},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new as},anisotropyVector:{value:new ts},anisotropyMap:{value:null},anisotropyMapTransform:{value:new as}}]),vertexShader:Tg.meshphysical_vert,fragmentShader:Tg.meshphysical_frag};var u_={r:0,b:0,g:0},d_=new ws,f_=new as;f_.set(-1,0,0,0,1,0,0,0,1);function p_(e,t,n,r,i,a){let o=new G(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new c_(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(u_,fm(e)),n.buffers.color.setClear(u_.r,u_.g,u_.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new lf(new vp(1,1,1),new gm({name:`BackgroundCubeMaterial`,uniforms:lm(l_.backgroundCube.uniforms),vertexShader:l_.backgroundCube.vertexShader,fragmentShader:l_.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(d_.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(f_),l.material.toneMapped=ls.getTransfer(i.colorSpace)!==co,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new lf(new om(2,2),new gm({name:`BackgroundMaterial`,uniforms:lm(l_.background.uniforms),vertexShader:l_.background.vertexShader,fragmentShader:l_.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ls.getTransfer(i.colorSpace)!==co,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function m_(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function h_(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function g_(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(V(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&V(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&V(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function __(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ld,s=new as,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var v_=256,y_=3,b_=20,x_=256,S_=16,C_=3,w_=new U,T_=new G,E_=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new e_(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=w_}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(T_));let h=new og(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(v_,Eo(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?v_:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=t_(e,!1,!1),n=Math.log2(e)-y_;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=t_(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=n_(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${x_}u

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
	`),this._integrationMaterial=n_(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:S_}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/S_);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-C_)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(x_*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=n_(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${b_}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function e1(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new E_(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new E_(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new Eg(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function t1(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&_o(`WebGLRenderer: `+e+` extension not supported.`),t}}}function n1(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?_u:gu)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function r1(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function i1(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:H(`WebGLInfo: Unknown draw mode:`,r)}}}}function a1(e,t,n){let r=new WeakMap,i=new bs;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Cs(h,p,m,u);g.type=Tr,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new ts(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function o1(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var s1={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function c1(e,t,n,r,i,a){let o=new Ss(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ad;u.setAttribute(`position`,new vu([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new vu([0,2,0,0,2,0],2));let d=new _m({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new lf(u,d),p=new tg(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Ss(t,n,{type:Er,depthBuffer:!1,stencilBuffer:!1}),c=new Ss(t,n,{type:Er,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new hp(t,n),a===!0&&(l.format=li,l.type=ni)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},ls.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=s1[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var l1=new ys,u1=new hp(1,1),d1=new gp(1),f1=new Cs,p1=new e,m1=new pp,h1=[],g1=[],_1=new Float32Array(16),v1=new Float32Array(9),y1=new Float32Array(4);function b1(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=h1[i];if(a===void 0&&(a=new Float32Array(i),h1[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function x1(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function S1(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function C1(e,t){let n=g1[t];n===void 0&&(n=new Int32Array(t),g1[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function w1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function T1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(x1(n,t))return;e.uniform2fv(this.addr,t),S1(n,t)}}function E1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(x1(n,t))return;e.uniform3fv(this.addr,t),S1(n,t)}}function e0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(x1(n,t))return;e.uniform4fv(this.addr,t),S1(n,t)}}function t0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(x1(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),S1(n,t)}else{if(x1(n,r))return;y1.set(r),e.uniformMatrix2fv(this.addr,!1,y1),S1(n,r)}}function n0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(x1(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),S1(n,t)}else{if(x1(n,r))return;v1.set(r),e.uniformMatrix3fv(this.addr,!1,v1),S1(n,r)}}function r0(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(x1(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),S1(n,t)}else{if(x1(n,r))return;_1.set(r),e.uniformMatrix4fv(this.addr,!1,_1),S1(n,r)}}function i0(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function a0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(x1(n,t))return;e.uniform2iv(this.addr,t),S1(n,t)}}function o0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(x1(n,t))return;e.uniform3iv(this.addr,t),S1(n,t)}}function s0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(x1(n,t))return;e.uniform4iv(this.addr,t),S1(n,t)}}function c0(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function l0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(x1(n,t))return;e.uniform2uiv(this.addr,t),S1(n,t)}}function u0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(x1(n,t))return;e.uniform3uiv(this.addr,t),S1(n,t)}}function d0(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(x1(n,t))return;e.uniform4uiv(this.addr,t),S1(n,t)}}function f0(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function p0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?f0(u1):l1,n.setTexture2D(t||a,i)}function m0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||p1,i)}function h0(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?f0(d1):m1,n.setTextureCube(t||a,i)}function g0(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||f1,i)}function _0(e,t){e.uniform1fv(this.addr,t)}function v0(e,t){let n=b1(t,this.size,2);e.uniform2fv(this.addr,n)}function y0(e,t){let n=b1(t,this.size,3);e.uniform3fv(this.addr,n)}function b0(e,t){let n=b1(t,this.size,4);e.uniform4fv(this.addr,n)}function x0(e,t){let n=b1(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function S0(e,t){let n=b1(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function C0(e,t){let n=b1(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function w0(e,t){e.uniform1iv(this.addr,t)}function T0(e,t){e.uniform2iv(this.addr,t)}function E0(e,t){e.uniform3iv(this.addr,t)}function ev(e,t){e.uniform4iv(this.addr,t)}function tv(e,t){e.uniform1uiv(this.addr,t)}function nv(e,t){e.uniform2uiv(this.addr,t)}function rv(e,t){e.uniform3uiv(this.addr,t)}function iv(e,t){e.uniform4uiv(this.addr,t)}function av(e,t,n){let r=this.cache,i=t.length,a=C1(n,i),o;x1(r,a)||(e.uniform1iv(this.addr,a),S1(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?f0(u1):l1;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function ov(e,t,n){let r=this.cache,i=t.length,a=C1(n,i);x1(r,a)||(e.uniform1iv(this.addr,a),S1(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||p1,a[e])}function sv(e,t,n){let r=this.cache,i=t.length,a=C1(n,i),o;x1(r,a)||(e.uniform1iv(this.addr,a),S1(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?f0(d1):m1;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function cv(e,t,n){let r=this.cache,i=t.length,a=C1(n,i);x1(r,a)||(e.uniform1iv(this.addr,a),S1(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||f1,a[e])}var lv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return w1;case 35664:return T1;case 35665:return E1;case 35666:return e0;case 35674:return t0;case 35675:return n0;case 35676:return r0;case 5124:case 35670:return i0;case 35667:case 35671:return a0;case 35668:case 35672:return o0;case 35669:case 35673:return s0;case 5125:return c0;case 36294:return l0;case 36295:return u0;case 36296:return d0;case 35678:case 36198:case 36298:case 36306:case 35682:return p0;case 35679:case 36299:case 36307:return m0;case 35680:case 36300:case 36308:case 36293:return h0;case 36289:case 36303:case 36311:case 36292:return g0}}(t.type)}},uv=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return _0;case 35664:return v0;case 35665:return y0;case 35666:return b0;case 35674:return x0;case 35675:return S0;case 35676:return C0;case 5124:case 35670:return w0;case 35667:case 35671:return T0;case 35668:case 35672:return E0;case 35669:case 35673:return ev;case 5125:return tv;case 36294:return nv;case 36295:return rv;case 36296:return iv;case 35678:case 36198:case 36298:case 36306:case 35682:return av;case 35679:case 36299:case 36307:return ov;case 35680:case 36300:case 36308:case 36293:return sv;case 36289:case 36303:case 36311:case 36292:return cv}}(t.type)}},dv=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},fv=/(\w+)(\])?(\[|\.)?/g;function pv(e,t){e.seq.push(t),e.map[t.id]=t}function mv(e,t,n){let r=e.name,i=r.length;for(fv.lastIndex=0;;){let a=fv.exec(r),o=fv.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){pv(n,l===void 0?new lv(s,e,t):new uv(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new dv(s),pv(n,e)),n=e}}}var hv=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);mv(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function gv(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var _v=37297,vv=0,yv=new as;function bv(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var xv={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},Sv=new U;function Cv(e){return e!==``}function wv(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Tv(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ev=/^[ \t]*#include +<([\w\d./]+)>/gm;function ey(e){return e.replace(Ev,ty)}function ty(e,t){let n=Tg[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return ey(n)}var ny=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ry(e){return e.replace(ny,iy)}function iy(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ay(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var oy={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},sy={302:`ENVMAP_MODE_REFRACTION`},cy={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ly(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return oy[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:sy[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:cy[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Cv).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Cv).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Cv).join(`
`)).length>0&&(g+=`
`)):(h=[ay(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Cv).join(`
`),g=[ay(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Tg.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=xv[t];return n===void 0?(V(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Tg.colorspace_pars_fragment,function(e,t){let n=function(e){ls._getMatrix(yv,ls.workingColorSpace,e);let t=`mat3( ${yv.elements.map(e=>e.toFixed(4))} )`;switch(ls.getTransfer(e)){case so:return[t,`LinearTransferOETF`];case co:return[t,`sRGBTransferOETF`];default:return V(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(ls.getLuminanceCoefficients(Sv),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Sv.x.toFixed(4)}, ${Sv.y.toFixed(4)}, ${Sv.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Cv).join(`
`)),o=ey(o),o=wv(o,n),o=Tv(o,n),s=ey(s),s=wv(s,n),s=Tv(s,n),o=ry(o),s=ry(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=gv(i,i.VERTEX_SHADER,v),x=gv(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=bv(i,b,`vertex`),n=bv(i,x,`fragment`);H(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):V(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new hv(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,_v)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=vv++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var uy=0,dy=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new fy(e),t.set(e,n)),n}},fy=class{constructor(e){this.id=uy++,this.code=e,this.usedTimes=0}};function py(e,t,n,r,i,a){let o=new cc,s=new dy,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&V(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=l_[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,ne=!!i.map,re=!!i.matcap,ie=!!x,ae=ie&&x.isPMREMTexture===!0,N=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,P=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=pe&&!!i.anisotropyMap,xe=P&&!!i.clearcoatMap,Se=P&&!!i.clearcoatNormalMap,Ce=P&&!!i.clearcoatRoughnessMap,F=me&&!!i.diffuseRoughnessMap,we=_e&&!!i.iridescenceMap,Te=_e&&!!i.iridescenceThicknessMap,Ee=ve&&!!i.sheenColorMap,I=ve&&!!i.sheenRoughnessMap,et=!!i.specularMap,tt=!!i.specularColorMap,nt=!!i.specularIntensityMap,rt=ye&&!!i.transmissionMap,it=ye&&!!i.thicknessMap,at=!!i.gradientMap,ot=!!i.alphaMap,st=i.alphaTest>0,ct=!!i.alphaHash,lt=!!i.extensions,ut=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ut=e.toneMapping);let dt=ae?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,ft={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ls.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:ae,envMapMaxLod:ae?dt.length-1:null,envMapSize:ae?dt[0].width:null,aoMap:N,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:be,clearcoat:P,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:F,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:we,iridescenceThicknessMap:Te,sheen:ve,sheenColorMap:Ee,sheenRoughnessMap:I,specularMap:et,specularColorMap:tt,specularIntensityMap:nt,transmission:ye,transmissionMap:rt,thicknessMap:it,gradientMap:at,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ot,alphaTest:st,alphaHash:ct,combine:i.combine,mapUv:ne&&p(i.map.channel),aoMapUv:N&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:le&&p(i.displacementMap.channel),emissiveMapUv:ue&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:F&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:we&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:I&&p(i.sheenRoughnessMap.channel),specularMapUv:et&&p(i.specularMap.channel),specularColorMapUv:tt&&p(i.specularColorMap.channel),specularIntensityMapUv:nt&&p(i.specularIntensityMap.channel),transmissionMapUv:rt&&p(i.transmissionMap.channel),thicknessMapUv:it&&p(i.thicknessMap.channel),alphaMapUv:ot&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ne||ot),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ut,decodeVideoTexture:ne&&i.map.isVideoTexture===!0&&ls.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&ls.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:lt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(lt&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=l_[t];n=pm.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new ly(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function my(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function hy(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function gy(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function _y(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||hy),r.length>1&&r.sort(t||gy),i.length>1&&i.sort(t||gy)}}}function vy(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new _y,e.set(t,[i])):n>=r.length?(i=new _y,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function yy(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new G};break;case`SpotLight`:n={position:new U,direction:new U,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}var by=0;function xy(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Sy(e){let t=new yy,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ts};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ts,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new U,a=new ws,o=new ws;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(xy);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=K.LTC_FLOAT_1,r.rectAreaLTC2=K.LTC_FLOAT_2):(r.rectAreaLTC1=K.LTC_HALF_1,r.rectAreaLTC2=K.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=by++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function Cy(e){let t=new Sy(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function wy(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Cy(e),t.set(n,[a])):r>=i.length?(a=new Cy(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var Ty=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ey=`uniform sampler2D shadow_pass;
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
}`,e2=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],t2=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],n2=new ws,r2=new U,i2=new U;function a2(e,t,n){let r=new wf,i=new ts,a=new ts,o=new bs,s=new ym,c=new bm,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new gm({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ts},radius:{value:4}},vertexShader:Ty,fragmentShader:Ey}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new ad;m.setAttribute(`position`,new hu(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new lf(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(V(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){V(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){V(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Ss(i.x,i.y,{format:fi,type:Er,minFilter:gr,magFilter:gr,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new hp(i.x,i.y,Tr),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=ci,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=pr,d.map.depthTexture.magFilter=pr}else l.isPointLight?(d.map=new Eg(i.x),d.map.depthTexture=new gp(i.x,wr)):(d.map=new Ss(i.x,i.y),d.map.depthTexture=new hp(i.x,i.y,wr)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=ci,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=gr,d.map.depthTexture.magFilter=gr):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=pr,d.map.depthTexture.magFilter=pr);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),r2.setFromMatrixPosition(l.matrixWorld),e.position.copy(r2),i2.copy(e.position),i2.add(e2[t]),e.up.copy(t2[t]),e.lookAt(i2),e.updateMatrixWorld(),n.makeTranslation(-r2.x,-r2.y,-r2.z),n2.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(n2,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Ss(i.x,i.y,{format:fi,type:Er}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function o2(e,t){let n=new function(){let t=!1,n=new bs,r=null,i=new bs(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=vo[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new bs().fromArray(ne),ae=new bs().fromArray(re);function N(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=N(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=N(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=N(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=N(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),se(e.CULL_FACE),de(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:H(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:H(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:H(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:H(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function P(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),P(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:P,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new G(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function s2(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ts,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):po(`canvas`)}function v(e,t,n){let r=1,i=he(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),V(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&V(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];V(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||V(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?so:ls.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,V(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let ee=0;function M(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)V(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)V(`WebGLRenderer: Texture marked for update but image is incomplete`);else{se(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function te(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=N(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=ls.getPrimaries(ls.workingColorSpace),r=o.colorSpace===``?null:ls.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=me(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ae(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===li,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=he(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let ne={[ur]:e.REPEAT,[dr]:e.CLAMP_TO_EDGE,[fr]:e.MIRRORED_REPEAT},re={[pr]:e.NEAREST,[mr]:e.NEAREST_MIPMAP_NEAREST,[hr]:e.NEAREST_MIPMAP_LINEAR,[gr]:e.LINEAR,[_r]:e.LINEAR_MIPMAP_NEAREST,[vr]:e.LINEAR_MIPMAP_LINEAR},ie={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ae(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&_o(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=pr,s=s!==1003&&s!==1006&&a.mipmaps.length>0?mr:pr),e.texParameteri(n,e.TEXTURE_WRAP_S,ne[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ne[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ne[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,re[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,re[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ie[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function N(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function oe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function se(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=N(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=ls.getPrimaries(ls.workingColorSpace),r=o.colorSpace===``?null:ls.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=me(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ae(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===li,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=oe(n.start,r.width,4),c=oe(t.start,r.width,4);n.start<=i+1&&a===c&&oe(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=Sg(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=Sg(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=he(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=he(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ce(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),P(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,pe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function le(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;P(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);P(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ue(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?te(i.depthTexture,0):M(i.depthTexture,0);let u=c.__webglTexture,d=pe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)P(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)P(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function de(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ue(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ue(i.__webglFramebuffer[0],t,0):ue(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),le(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),le(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let fe=[];function pe(e){return Math.min(i.maxSamples,e.samples)}function P(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function me(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ls.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&V(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):H(`WebGLTextures: Unsupported texture color space:`,n)),t}function he(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ee;return e>=i.maxTextures&&V(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ee+=1,e},this.resetTextureUnits=function(){ee=0},this.getTextureUnits=function(){return ee},this.setTextureUnits=function(e){ee=e},this.setTexture2D=M,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?se(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?se(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=te,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ce(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&de(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&P(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=pe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),le(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ae(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ce(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ae(c,a),ce(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ae(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ce(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ce(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&de(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(P(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(fe.length=0,fe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&fe.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,fe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=ce,this.useMultisampledRTT=P,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function c2(e,t){return{convert:function(n,r=``){let i,a=ls.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var l2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u2=`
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

}`,d2=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new _p(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new gm({vertexShader:l2,fragmentShader:u2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new lf(new om(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},f2=class extends yo{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new d2,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new ts,C=null,w=null,T=new eg;T.viewport=new bs;let E=new eg;E.viewport=new bs;let D=[T,E],O=new sg,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new nl,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new nl,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new nl,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?li:ci,a=_.stencil?ni:wr);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Ss(d.textureWidth,d.textureHeight,{format:si,type:yr,depthTexture:new hp(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Ss(f.framebufferWidth,f.framebufferHeight,{format:si,type:yr,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),re.setContext(r),re.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=So*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ne=null,re=new Cg;re.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new eg,o.layers.enable(n),o.viewport=new bs,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new _p,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ne&&ne(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ne=e},this.dispose=function(){}}},p2=new ws,m2=new as;m2.set(-1,0,0,0,1,0,0,0,1);function h2(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(p2.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(m2),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,fm(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function g2(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?V(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):V(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var _2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),v2=null,y2=class{constructor(e={}){let{canvas:t=function(){let e=po(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=yr}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([mi,pi,di]),g=new Set([yr,wr,Sr,ni,ei,ti]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=ao;let j=0,ee=0,M=null,te=-1,ne=null,re=new bs,ie=new bs,ae=null,N=new G(0),oe=0,se=t.width,ce=t.height,le=1,ue=null,de=null,fe=new bs(0,0,se,ce),pe=new bs(0,0,se,ce),P=!1,me=new wf,he=new Ef,ge=!1,_e=!1,ve=new ws,ye=new U,be=new bs,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function Ce(){return M===null?le:1}let F=n;function we(e,n){return t.getContext(e,n)}let Te,Ee,I,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t,vt,yt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,St,!1),t.addEventListener(`webglcontextrestored`,Ct,!1),t.addEventListener(`webglcontextcreationerror`,wt,!1),F===null){let t=`webgl2`;if((F=we(t,e))===null)throw we(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}bt()}catch(e){throw t.removeEventListener(`webglcontextlost`,St,!1),t.removeEventListener(`webglcontextrestored`,Ct,!1),t.removeEventListener(`webglcontextcreationerror`,wt,!1),H(`WebGLRenderer: `+e.message),e}function bt(){Te=new t1(F),Te.init(),_t=new c2(F,Te),Ee=new g_(F,Te,e,_t),I=new o2(F,Te),Ee.reversedDepthBuffer&&d&&I.buffers.depth.setReversed(!0),O=F.createFramebuffer(),k=F.createFramebuffer(),A=F.createFramebuffer(),et=new i1(F),tt=new my,nt=new s2(F,Te,I,tt,Ee,_t,et),rt=new e1(T),it=new wg(F),vt=new m_(F,it),at=new n1(F,it,et,vt),ot=new o1(F,at,it,vt,et),mt=new a1(F,Ee,nt),dt=new __(tt),st=new py(T,rt,Te,Ee,vt,dt),ct=new h2(T,tt),lt=new vy,ut=new wy(Te),pt=new p_(T,rt,I,ot,p,s),ft=new a2(T,ot,Ee),yt=new g2(F,et,Ee,I),ht=new h_(F,Te,et),gt=new r1(F,Te,et),et.programs=st.programs,T.capabilities=Ee,T.extensions=Te,T.properties=tt,T.renderLists=lt,T.shadowMap=ft,T.state=I,T.info=et}m!==1009&&(w=new c1(m,t.width,t.height,o,r,i));let xt=new f2(T,F);function St(e){e.preventDefault(),ho(`WebGLRenderer: Context Lost.`),E=!0}function Ct(){ho(`WebGLRenderer: Context Restored.`),E=!1;let e=et.autoReset,t=ft.enabled,n=ft.autoUpdate,r=ft.needsUpdate,i=ft.type;bt(),et.autoReset=e,ft.enabled=t,ft.autoUpdate=n,ft.needsUpdate=r,ft.type=i}function wt(e){H(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Tt(e){let t=e.target;t.removeEventListener(`dispose`,Tt),function(e){(function(e){let t=tt.get(e).programs;t!==void 0&&(t.forEach(function(e){st.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&st.releaseShaderCache(e)})(e),tt.remove(e)}(t)}function Et(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),ge===!0&&dt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,un(e,t,r),e.side=0,e.needsUpdate=!0,un(e,t,r),e.side=2):un(e,t,r)}this.xr=xt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=Te.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Te.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(e){e!==void 0&&e!==le&&(le=e,this.setSize(se,ce,!1))},this.getSize=function(e){return e.set(se,ce)},this.setSize=function(e,n,r=!0){xt.isPresenting?V(`WebGLRenderer: Can't change size while VR device is presenting.`):(se=e,ce=n,t.width=Math.floor(e*le),t.height=Math.floor(n*le),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(se*le,ce*le).floor()},this.setDrawingBufferSize=function(e,n,r){se=e,ce=n,le=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)H(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){V(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(re)},this.getViewport=function(e){return e.copy(fe)},this.setViewport=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),I.viewport(re.copy(fe).multiplyScalar(Ce()).round())},this.getScissor=function(e){return e.copy(pe)},this.setScissor=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),I.scissor(ie.copy(pe).multiplyScalar(Ce()).round())},this.getScissorTest=function(){return P},this.setScissorTest=function(e){I.setScissorTest(P=e)},this.setOpaqueSort=function(e){ue=e},this.setTransparentSort=function(e){de=e},this.getClearColor=function(e){return e.copy(pt.getClearColor())},this.setClearColor=function(){pt.setClearColor(...arguments)},this.getClearAlpha=function(){return pt.getClearAlpha()},this.setClearAlpha=function(){pt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=pt.getClearColor(),r=pt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,F.clearBufferuiv(F.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,F.clearBufferiv(F.COLOR,0,v))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,St,!1),t.removeEventListener(`webglcontextrestored`,Ct,!1),t.removeEventListener(`webglcontextcreationerror`,wt,!1),w!==null&&w.dispose(),pt.dispose(),lt.dispose(),ut.dispose(),nt.dispose(),tt.dispose(),rt.dispose(),ot.dispose(),at.dispose(),vt.dispose(),yt.dispose(),st.dispose(),xt.dispose(),xt.removeEventListener(`sessionstart`,tn),xt.removeEventListener(`sessionend`,nn),rn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=xe);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=xe),nt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:ls.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=rt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=tt.get(r),b=x.state.lights;if(ge===!0&&(_e===!0||e!==ne)){let t=e===ne&&r.id===te;dt.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==dt.numPlanes||v.numIntersection!==dt.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===ln(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=tt.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=un(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):un(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(I.useProgram(w.program)&&(k=O=E=!0),r.id!==te&&(te=r.id,O=!0),E||ne!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(F,`projectionMatrix`,e.projectionMatrix),A.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(F,ye.setFromMatrixPosition(e.matrixWorld)),Ee.logarithmicDepthBuffer&&A.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),ne!==e&&(ne=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(F,`sunShadowMap`,b.state.sunShadowMap,nt),b.state.directionalShadowMap.length>0&&A.setValue(F,`directionalShadowMap`,b.state.directionalShadowMap,nt),b.state.spotShadowMap.length>0&&A.setValue(F,`spotShadowMap`,b.state.spotShadowMap,nt),b.state.pointShadowMap.length>0&&A.setValue(F,`pointShadowMap`,b.state.pointShadowMap,nt)),i.isSkinnedMesh){A.setOptional(F,i,`bindMatrix`),A.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(F,`boneTexture`,e.boneTexture,nt))}i.isBatchedMesh&&(A.setOptional(F,i,`batchingTexture`),A.setValue(F,`batchingTexture`,i._matricesTexture,nt),A.setOptional(F,i,`batchingIdTexture`),A.setValue(F,`batchingIdTexture`,i._indirectTexture,nt),A.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(F,`batchingColorTexture`,i._colorsTexture,nt));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&mt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(v2===null&&(v2=new df(_2,16,16,fi,Er),v2.name=`DFG_LUT`,v2.minFilter=gr,v2.magFilter=gr,v2.wrapS=dr,v2.wrapT=dr,v2.generateMipmaps=!1,v2.needsUpdate=!0),v2)),O){if(A.setValue(F,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&ct.refreshFogUniforms(j,a),ct.refreshMaterialUniforms(j,r,le,ce,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}hv.upload(F,dn(v),j,nt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(hv.upload(F,dn(v),j,nt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(F,`center`,i.center),A.setValue(F,`modelViewMatrix`,i.modelViewMatrix),A.setValue(F,`normalMatrix`,i.normalMatrix),A.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];yt.update(n,w),yt.bind(n,w)}}return w}(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=at.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;vt.setup(i,r,s,n,c);let h,g=ht;if(c!==null&&(h=it.get(c),(g=gt).setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*Ce()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*Ce()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(Te.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?it.get(c).bytesPerElement:1,o=tt.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=ut.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),_e=this.localClippingEnabled,(ge=dt.init(this.clippingPlanes,_e))===!0&&dt.setGlobalState(this.clippingPlanes,t),D!==null&&ft.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Et(o,n,t,e),r.add(o)}else Et(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=tt.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Te.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let en=null;function tn(){rn.stop()}function nn(){rn.start()}let rn=new Cg;function an(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?he:me;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&be.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ve);let i=ot.update(e),a=e.material;a.visible&&b.push(e,i,a,n,be.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?he:me;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ot.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),be.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),be.copy(e.boundingSphere.center)),be.applyMatrix4(e.matrixWorld).applyMatrix4(ve)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,be.z,s,t)}}else a.visible&&b.push(e,i,a,n,be.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)an(i[e],t,n,r)}function on(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ge===!0&&dt.setGlobalState(T.clippingPlanes,n),r&&I.viewport(re.copy(r)),i.length>0&&sn(i,t,n),a.length>0&&sn(a,t,n),o.length>0&&sn(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function L(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Te.has(`EXT_color_buffer_half_float`)||Te.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new Ss(1,1,{generateMipmaps:!0,type:e?Er:yr,minFilter:vr,samples:Math.max(4,Ee.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ls.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||re;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(N),(oe=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),Se&&pt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ge===!0&&dt.setGlobalState(T.clippingPlanes,r),sn(e,n,r),nt.updateMultisampleRenderTarget(a),nt.updateRenderTargetMipmap(a),Te.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,cn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(nt.updateMultisampleRenderTarget(a),nt.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(N,oe),d!==void 0&&(r.viewport=d),T.toneMapping=u}function sn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&cn(o,t,n,s,l,c)}}function cn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function ln(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function un(e,t,n){t.isScene!==!0&&(t=xe);let r=tt.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=st.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=st.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=rt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Tt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return fn(e,s),d}else s.uniforms=st.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=st.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=dt.uniform),fn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ln(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function dn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=hv.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function fn(e,t){let n=tt.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function pn(e){let t=tt.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ee.textureFormatReadable(e.format),t.__typeReadable=Ee.textureTypeReadable(e.type)),t}rn.setAnimationLoop(function(e){en&&en(e)}),typeof self<`u`&&rn.setContext(self),this.setAnimationLoop=function(e){en=e,xt.setAnimationLoop(e),e===null?rn.stop():rn.start()},xt.addEventListener(`sessionstart`,tn),xt.addEventListener(`sessionend`,nn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){H(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=xt.enabled===!0&&xt.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(t),t=xt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=ut.get(e,C.length),x.init(t),x.state.textureUnits=nt.getTextureUnits(),C.push(x),ve.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?he.setFromArrayCamera(t):me.setFromProjectionMatrix(ve,fo,t.reversedDepth),_e=this.localClippingEnabled,ge=dt.init(this.clippingPlanes,_e),b=lt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,xt.enabled===!0&&xt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&an(e,t,-1/0,T.sortObjects)}an(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ue,de),(Se=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1)&&pt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),ge===!0&&dt.beginShadows();let i=x.state.shadowsArray;if(ft.render(i,e,t),ge===!0&&dt.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)L(n,r,e,i[t]);Se&&pt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];on(b,e,n,n.viewport)}}else r.length>0&&L(n,r,e,t),Se&&pt.render(e),on(b,e,t)}M!==null&&ee===0&&(nt.updateMultisampleRenderTarget(M),nt.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),vt.resetDefaultState(),te=-1,ne=null,C.pop(),C.length>0?(x=C[C.length-1],nt.setTextureUnits(x.state.textureUnits),ge===!0&&dt.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=tt.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),tt.get(e.texture).__webglTexture=t,tt.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=tt.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=tt.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest,I.viewport(re),I.scissor(ie),I.setScissorTest(ae),te=-1;return}if(o.__webglFramebuffer===void 0)nt.setupRenderTarget(e);else if(o.__hasExternalTextures)nt.rebindTextures(e,tt.get(e.texture).__webglTexture,tt.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&tt.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);nt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=tt.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&nt.useMultisampledRTT(e)===!1?tt.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest}else re.copy(fe).multiplyScalar(le).round(),ie.copy(pe).multiplyScalar(le).round(),ae=P;if(n!==0&&(r=O),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(re),I.scissor(ie),I.setScissorTest(ae),i){let r=tt.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=tt.get(e.textures[r]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=tt.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}te=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=tt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=pn(o);if(u.__formatReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,_t.convert(c),_t.convert(l),a)}finally{I.bindFramebuffer(F.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=tt.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let f=pn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,_t.convert(u),_t.convert(d),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),I.bindFramebuffer(F.READ_FRAMEBUFFER,o);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(p),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;nt.setTexture2D(e,0),I.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=_t.convert(t.format),_=_t.convert(t.type),v;t.isData3DTexture?(nt.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(nt.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(nt.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=tt.get(e),r=tt.get(t),h=tt.get(n.__renderTarget),g=tt.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,tt.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,tt.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||tt.has(e)){let n=tt.get(e),r=tt.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,k),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){tt.get(e).__webglFramebuffer===void 0&&nt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?nt.setTextureCube(e,0):e.isData3DTexture?nt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?nt.setTexture2DArray(e,0):nt.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,I.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return fo}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ls._getDrawingBufferColorSpace(e),t.unpackColorSpace=ls._getUnpackColorSpace()}};function b2(e,t,n,r){let i=`#db9556`,a=`#546978`,o=`#ffaf22`;e(0,.095,0,t*.83,.12,n*.81,`#cfc0ae`);for(let r of[-1,1])for(let i of[-1,1])e(r*t*.396,.447,i*n*.39,.045,.8,.045,a);for(let a=0;a<r;a++){let r=.23+a*.256;for(let a of[-1,1])e(0,r,a*n*.39,.84*t,.042,.062,i);for(let a of[-1,1])e(a*t*.39,r,0,.064,.04,n*.81,i);a&&e(0,r-.142,0,t*.667,.228,n*.65,a===1?`#ba6846`:`#e6d3a4`)}let s=-.32*t,c=-.29*n,l=1.48+.15*(t-1);for(let t of[-1,1])e(s+t*.06,l/2,c,.03,l,.08,o);for(let t=0;t<8;t++)e(s,l*(t+.5)/8,c,.217,.024,.035,o,t%2?1:-1);e(0,l,c,t*1.26,.073,.09,o),e(-t*.55,l-.067,c,.155,.139,.144,a),e(s+.12,l-.089,c,.16,.14,.151,`#edb446`),e(s+.12,l-.073,c+.08,.115,.078,.016,`#29576c`);let u=t*(.13*r-.06);e(u,l-.19,c,.013,.38,.013,a),e(u,l-.395,c,.164,.076,.128,i)}var x2=[`rail`,`tram`],S2=e=>e===`rail`||e===`tram`,C2=e=>e===`depot`?`rail`:e===`tramStop`?`tram`:void 0;function w2(e,t,n,r){let[i,a]=D[n],o=e[P({x:t.x+i,z:t.z+a})];return o?.decor===r?o:void 0}function T2(e,t){return me(t).map(t=>e[P(t)]).filter(e=>e?.decor===t.decor)}function E2(e,t,n){let r=new Map,i=[t];for(let a of i){if(a===n){let e=[];for(let i=n;i!==t;i=r.get(i))e.push(i);return e.reverse()}for(let n of T2(e,a))n!==t&&!r.has(n)&&(i.push(n),r.set(n,a))}return[]}function e4(e){let t=[],n=new Set,r=new Set,i=Object.values(e);for(let a of x2){let o=new Map;for(let t of i)if(C2(t.decor)===a){let r=w2(e,t,t.turn,a);r&&o.set(r,t),n.add(t)}for(let i of o.keys()){if(r.has(i))continue;let s=[i];r.add(i);for(let t of s)for(let n of T2(e,t))r.has(n)||(s.push(n),r.add(n));let c=s.filter(e=>o.has(e)).sort((e,t)=>(o.get(e).stopOrder??0)-(o.get(t).stopOrder??0));if(c.length<2)continue;let l=c.map(e=>o.get(e));for(let e of l)n.delete(e);let u=[c[0]],d=new Set([0]);for(let t=1;t<c.length;t++){for(let n of E2(e,c[t-1],c[t]))u.push(n);d.add(u.length-1)}let f=u.length-1;for(let e=f-1;e>0;e--)d.has(e)&&d.add(u.length),u.push(u[e]);t.push({track:a,path:u,calls:d,stops:l,index:0,progress:0,wait:1.6})}}return{routes:t,unserved:n}}function t4(e,t){e.wait>0?e.wait=Math.max(0,e.wait-t):(e.progress+=Math.min(.2,t)*(e.track===`rail`?1.65:1.05),e.progress>=1&&(e.index=(e.index+1)%e.path.length,--e.progress,e.calls.has(e.index)&&(e.wait=e.track===`rail`?2:1.4,e.progress=0)))}function n4(e,t){let n=e.path.length,r=e.index+e.progress+t,i=Math.floor(r+.5),a=r-i+.5,o=t=>e.path[(t%n+n)%n],s=o(i),c=o(i-1),l=o(i+1);function u(e){return c===l?s[e]+Math.abs(a-.5)*(c[e]-s[e]):s[e]+.5*((1-a)**2*(c[e]-s[e])+a*a*(l[e]-s[e]))}return{x:u(`x`),z:u(`z`)}}var r4=`#fff1c9`,i4=`#43515b`,a4=`#264657`,o4=`#d6dfe0`;function s4(e,t,n){let r=t.decor===`tram`||t.decor===`tramStop`,i=r?`#159785`:`#ba4436`;if(t.decor===`rail`||t.decor===`tram`){let i=T2(n,t).map(e=>[e.x-t.x,e.z-t.z]);i.length||i.push([-1,0],[1,0]),i.length===1&&i.push([-i[0][0],-i[0][1]]);let a=r?.092:.13,o=i.length===2&&i[0][0]!==i[1][0]&&i[0][1]!==i[1][1];for(let[t,n]of i){let i=Math.atan2(-n,t);e(t*.13,.023,n*.13,.74,.046,r?.42:.5,r?`#8fa89a`:`#85817a`,0,i);for(let o of[.12,.32])e(o*t,.052,o*n,.071,.024,a*2+.137,r?`#adbbb1`:`#695343`,0,i);if(!o)for(let r of[-a,a])e(t*.18-n*r,.077,n*.18+t*r,.64,.042,.036,o4,0,i)}if(o){let[[t,n],[r,o]]=i;for(let i of[-a,a]){let a=e=>{let a=.5*(1-e)**2,s=.5*e*e,c=-t*(1-e)+r*e,l=-n*(1-e)+o*e,u=Math.hypot(c,l);return[t*a+r*s-i*l/u,n*a+o*s+i*c/u]};for(let t=0;t<7;t++){let[n,r]=a(t/7),[i,o]=a((t+1)/7);e((n+i)/2,.077,(r+o)/2,Math.hypot(n-i,r-o)+.012,.042,.036,o4,0,Math.atan2(r-o,i-n))}}}}else{e(0,.069,0,.97,.138,.96,`#b6aaa0`),e(0,.145,.432,.945,.02,.058,`#ffd051`);for(let t of[-1,1])e(.36*t,.4,.15,.047,.54,.05,i4),e(.27*t,.235,.11,.21,.084,.126,`#d9964f`);if(r)e(0,.4,-.08,.75,.465,.036,`#8ebfc1`);else{e(0,.428,-.158,.86,.57,.52,r4),e(0,.428,.109,.186,.55,.03,a4);for(let t of[-.276,.276])e(t,.483,.11,.167,.21,.032,`#65a8b7`);e(0,.743,-.132,.97,.095,.638,i),e(0,.82,-.125,.76,.075,.446,`#873d33`),e(0,.773,.216,.224,.229,.046,r4),e(0,.815,.248,.018,.084,.02,i4),e(.036,.773,.248,.087,.018,.02,i4)}e(0,.66,.246,.93,.069,.382,i),e(0,.61,.44,.32,.098,.024,i4);for(let t of[-.092,0,.092])e(t,.61,.457,.061,.039,.012,`#ffd476`)}}function c4(e,t,n){let r=(n+(e.x===t.x?5e3:0))%1e4;return r<3800?2:+(r<4600)}function l4(e,t,n,r,i,a){return n<=.36&&a.has(t)&&c4(e,t,i)!==2?Math.min(.36,n+r):n+r}var u4=[`#e65947`,`#338ada`,`#10856d`,`#905ac2`];function d4(e,t,n){let[r,i]=D[n],a=e[P({x:t.x+r,z:t.z+i})];return a?.kind===`road`&&!a.circle&&!a.trace&&!c(a.road)?a:void 0}function f4(e,t,n){let r=new Map,i=[t];for(let a of i){if(a===n){let e=[];for(let i=n;i!==t;i=r.get(i))e.push(i);return e.reverse()}for(let n of bt(e,a))n!==t&&!r.has(n)&&(r.set(n,a),i.push(n))}}function p4(e){let t=Object.values(e).filter(e=>e.decor===`stop`&&e.bus),n=t.length?ve(e,!0):new Set;return u4.map((r,i)=>{let a=t.filter(e=>e.bus===i+1).sort((e,t)=>(e.stopOrder??0)-(t.stopOrder??0)),o=[],s=new Map,c=a.map(t=>d4(e,t,t.turn)),l=e=>({color:r,stations:a,path:o,calls:s,status:e,id:i+1});if(!c.length)return l(`empty`);if(c.some(e=>!e||!n.has(P(e))))return l(`offline`);if(c.length===1)return l(`single`);if(new Set(c).size!==c.length)return l(`duplicate`);for(let t=0;t<c.length;t++){let n=c[t],r=f4(e,n,c[(t+1)%c.length]);if(!r)return l(`broken`);s.set(o.length,a[t]),o.push(n,...r.slice(0,-1))}return l(`active`)})}function m4(e){return e.filter(e=>e.status===`active`).map(e=>({line:e,index:0,t:0,dwell:1.6,onboard:0,waiting:new Map}))}function h4(e,t,n,r){let{path:i,calls:a}=e.line;if(e.dwell>0){if(e.dwell-=t,e.dwell<=0){let t=P(a.get(e.index)),n=e.waiting.get(t)??0;e.onboard=Math.min(n,6),e.waiting.set(t,n-e.onboard)}return}let o=i[e.index],s=i[(e.index+1)%i.length];e.t=l4(o,s,e.t,t*.94/Math.max(.5,I(Ee(o),Ee(s))),n,r),e.t>=1&&(e.index=(e.index+1)%i.length,--e.t,a.has(e.index)&&(e.t=0,e.dwell=1.6,e.onboard=0))}function g4(e,t,n){function r(r,i,a,o,s,c,l){t?e(a,i,r*n,c,s,o,l):e(r*n,i,a,o,s,c,l)}let i=`#c6b797`,a=`#495e62`;r(.135,.235,0,.68,.47,.91,a),r(-.226,.225,0,.05,.42,.735,`#192934`),r(.06,.51,0,.86,.105,.99,i),r(.06,.58,0,.89,.05,1.02,a),r(.06,.625,0,.76,.055,.92,`#9aa59c`),r(.12,.663,0,.32,.038,.56,a);for(let e=-2;e<=2;e++)r(.12,.69,e*.1,.29,.02,.04,`#899b99`);for(let e=-3;e<=3;e++)r(-.352,.616,e*.115,.07,.025,.113,e%2?`#ffbc49`:`#324149`);for(let e of[-1,1])r(-.32,.673,e*.405,.095,.12,.09,a),r(-.32,.754,e*.405,.079,.063,.079,`#ffda75`);for(let e of[-1,1]){r(-.21,.23,e*.406,.37,.46,.123,i),r(-.312,.048,e*.41,.23,.096,.185,a),r(-.365,.377,e*.306,.065,.098,.095,i),r(-.395,.317,e*.271,.04,.052,.046,`#ffcb63`);for(let t=0;t<3;t++)r(-.404,.125+t*.069,e*.404,.024,.04,.084,t%2?`#374947`:`#ffbd50`);r(-.38,.481,e*.162,.023,.045,.092,`#fff1ba`)}r(-.373,.522,0,.03,.08,.135,`#efe4c8`)}function _4(e,t,n){let r=`#206b60`,i=`#fff2d6`,a=`#386582`,o=`#cd5540`,s=`#4b575e`,c=`#e8cc9f`,l=[-1,1],u=(e,r)=>{t(e,.27,r,.1,.45,.1,`#966345`),n(`orb`,e,.63,r,.5,.61,.51,`#52904b`)};if(e===`plaza`||e===`commons`){let a=e===`commons`,o=a?3.95:2.95;t(0,.05,0,o,.05,2.95,a?`#84b84e`:c);for(let e of l){t(0,.087,0,o,.025,.245,i,0,e*.64);for(let n of l)u(e*(o/2-.36),n*1.07),t(.77*e,.15,n*.45,.36,.12,.11,`#975738`),a&&u(e*1.44,n*.41)}if(a){n(`orb`,-.35,.105,0,1.35,.06,1.5,`#50bccc`);for(let e of[-.58,-.32,-.06])t(e,.184,0,.246,.095,.42,`#af7748`);for(let e of l)for(let n of l)t(.94+e*.32,.445,.32*n,.065,.77,.065,i);n(`roof`,.94,1,0,1.36,.42,1.36,r)}else{for(let[e,t,r]of[[.16,1.35,i],[.24,1.2,`#52bbd0`],[.33,.73,i],[.4,.61,`#6ed5e9`],[.51,.29,i]])n(`drum`,0,e,0,t,.13,t,r);n(`orb`,0,.82,0,.44,.49,.44,`#f6bc54`);for(let e=0;e<12;e++)n(`orb`,.495*Math.cos(e*.524),.48,.495*Math.sin(e*.524),.062,.35,.062,`#b0eef3`)}}else if(e===`stadium`){t(0,.069,0,3.92,.07,3.92,r);for(let e=0;e<10;e++)t(0,.12,(e-4.5)*.278,1.79,.03,.278,e%2?`#6ab458`:`#75bf5a`);t(0,.15,0,1.8,.01,.03,i),n(`ring`,0,.15,0,.58,.58,.16,i,Math.PI/2);for(let e of l){t(.89*e,.15,0,.03,.02,2.8,i),t(0,.15,e*1.38,1.8,.02,.03,i),t(0,.28,e*1.36,.58,.255,.055,i);for(let n=0;n<5;n++)t(e*(1.02+.18*n),.2+n*.067,0,.2,.23+n*.15,3.51,n%2?i:r),t(0,.19+n*.044,e*(1.48+.094*n),1.9,.17+n*.1,.1,n%2?o:i);t(e*1.64,1.1,0,.61,.075,3.78,i,e*.16);for(let n of l)t(e*1.8,1.13,n*1.73,.065,1.98,.065,s),t(e*1.8,2.08,n*1.73,.38,.23,.12,`#ffdf95`)}}else if(e===`station`){for(let e of[-1.15,-.42]){for(let n=-12;n<=12;n++)t(n*.195,.085,e,.08,.06,.47,`#996641`);for(let n of l)t(0,.15,e+n*.145,4.92,.08,.05,s)}for(let e of[-1.52,0,1.52])t(e,.45,-1.15,1.45,.54,.53,o),t(e,.53,-1.15,1.47,.19,.55,a),t(e,.75,-1.15,1.46,.09,.53,i);t(0,.52,.64,4.48,.93,1.23,`#dc935f`);for(let e=-4;e<=4;e++)t(e*.477,.49,1.263,.34,.68,.04,a);for(let e of l)t(0,1.1,.64+.32*e,4.71,.13,.79,r,0,0);t(0,.95,.83,1.01,1.86,.97,c),n(`roof`,0,2.09,.83,1.73,.52,1.73,r),n(`drum`,0,1.5,1.35,.56,.09,.56,i,Math.PI/2),t(0,1.59,1.41,.035,.21,.03,s),t(.086,1.5,1.41,.19,.038,.03,s)}else if(e===`airport`){t(0,.07,-1.04,5.9,.065,1.23,s);for(let e=-6;e<=6;e++)t(e*.43,.11,-1.04,.23,.012,.041,i);for(let e of l)for(let n=-3;n<=3;n++)t(e*2.63,.11,-1.04+n*.136,.35,.012,.058,i);t(.55,.43,1,4.21,.8,1.26,a),t(.55,.88,1,4.42,.12,1.45,i);for(let e=-3;e<=4;e++)t(.28+e*.52,.47,1.65,.07,.81,.09,i);n(`drum`,-2.08,1.03,1,.44,2,.44,i),n(`drum`,-2.08,2.02,1,.86,.47,.86,a),n(`drum`,-2.08,2.31,1,.95,.12,.95,o),n(`orb`,0,.37,-1.04,2.45,.41,.44,i),t(-.23,.36,-1.04,.39,.105,1.89,i),t(-.88,.56,-1.04,.37,.49,.092,r,-.33),t(-.89,.4,-1.04,.26,.08,.84,r);for(let e of l)n(`drum`,0,.29,-1.04+e*.53,.17,.44,.17,o,0,Math.PI/2)}}function v4(e,t,n,r){let i=`#985936`,a=`#db9e5c`,o=`#334d51`,s=`#fff1d5`,c=`#b4aca0`,l=`#cb513c`,u=`#4ec4d2`,d=`#ffca50`,f=(e,t,r,i=.055,a=o)=>n(`drum`,e,r/2,t,i,r,i,a),p=(e,t,r,i)=>n(`drum`,0,e,0,t,r,t,i),m=(e,t,r,i,a)=>n(`orb`,e,t,r,i,i,i,a),h=[-1,1];switch(e){case`stop`:t(0,.035,0,.9,.07,.48,c);for(let e of[-.32,.32])f(e,-.13,.68,.045);t(0,.36,-.14,.62,.42,.03,`#9dcacb`),t(0,.7,0,.8,.065,.45,`#218679`),t(0,.21,.04,.61,.055,.16,a);for(let e of[-.24,.24])t(e,.13,.04,.045,.18,.08,o);f(.4,.17,.74,.026),t(.4,.69,.17,.13,.15,.045,u),t(.4,.69,.198,.085,.063,.02,s);return;case`forest`:case`cherry`:case`pine`:case`oak`:case`palm`:{let a=e===`pine`||e===`forest`&&r%2==0,o=.84+r%7*.047;if(f(0,0,o,.115,i),a)for(let e=0;e<3;e++)n(`cone`,0,o*(.58+.27*e),0,.86-.17*e,o*.72,.86-.17*e,[`#1e5a48`,`#317355`,`#529162`][e]);else if(e===`palm`){for(let e=0;e<8;e++){let n=e*Math.PI/4;t(Math.cos(n)*.21,o,-Math.sin(n)*.21,.52,.06,.14,e%2?`#4d964a`:`#72ad51`,-.28,n)}for(let e of h)m(e*.07,o-.11,.07,.14,i)}else{let t=e===`cherry`?[`#ed92a0`,`#ffb5b3`,`#ffd0bc`]:[`#4e8a46`,`#74a944`,`#96c457`];for(let e=0;e<5;e++)m(Math.cos(e*2.4)*.19,o*(.65+e*.095),Math.sin(e*2.4)*.18,.53,t[(r+e)%3])}break}case`flowers`:case`bush`:for(let t=0;t<7;t++){let n=Math.cos(t*2.4)*Math.sqrt(t)*.14,r=Math.sin(t*2.4)*Math.sqrt(t)*.14;m(n,.105,r,e===`flowers`?.21:.31,t%2?`#40864b`:`#719f3b`),e===`flowers`&&m(n,.225,r,.114,[d,`#fe8172`,s,`#bb81d5`][t%4])}break;case`bench`:case`sunbed`:for(let e of h)t(e*.26,.115,0,.046,.23,.32,o),t(e*.26,.29,-.12,.042,.32,.04,o);for(let n=0;n<4;n++){let r=e===`bench`?a:n%2?s:u;t(0,.215,-.09+n*.08,.71,.036,.073,r),n<2&&t(0,.33+n*.09,-.12,.71,.078,.036,r)}break;case`lamp`:p(.09,.15,.18,o),f(0,0,1.03),p(.92,.26,.055,o),p(1.06,.19,.24,`#ffe49a`),n(`roof`,0,1.25,0,.44,.15,.44,o),m(0,1.35,0,.075,d);break;case`bin`:p(.19,.31,.38,`#34685d`),p(.4,.345,.06,o),p(.436,.19,.02,`#172c30`),t(0,.22,.154,.13,.088,.02,s);break;case`sign`:case`flag`:if(f(0,0,1.12),m(0,1.14,0,.084,d),e===`flag`)t(.19,.91,0,.38,.27,.032,l),t(.37,.88,.026,.17,.26,.03,`#e76843`);else for(let e of h)t(e*.065,.81+e*.1,.05,.55,.16,.06,e>0?`#337566`:i),t(e*.15,.81+e*.1,.085,.23,.027,.008,s);break;case`square`:case`fountain`:case`statue`:case`monument`:case`clock`:t(0,.025,0,.99,.065,.99,`#e1ceac`);for(let e of h)for(let n of h)t(.29*e,.062,.29*n,.34,.015,.34,`#c69977`,0,.785);if(e===`square`){p(.075,.45,.03,`#ad765c`),p(.1,.32,.03,s);break}if(e===`fountain`){p(.14,.91,.16,c),p(.225,.81,.034,u),p(.33,.14,.36,s),p(.51,.49,.08,c),p(.56,.43,.028,u);for(let e=0;e<6;e++)t(0,.38,0,.024,.31,.52,`#a4edf1`,0,e*.52);p(.65,.065,.2,u),m(0,.78,0,.13,`#9be1e6`);break}if(t(0,.165,0,.54,.21,.54,c),t(0,.305,0,.43,.1,.43,s),e===`statue`&&(n(`cone`,0,.68,0,.35,.76,.35,`#478377`),m(0,1.03,0,.23,`#488274`),t(.15,.79,0,.32,.07,.08,`#427968`,.6)),e===`monument`&&(t(0,.77,0,.26,.85,.26,c),n(`roof`,0,1.33,0,.37,.28,.37,d),t(0,.57,.14,.18,.18,.02,d)),e===`clock`){t(0,.9,0,.39,1.14,.39,`#b86a48`);for(let e of h)n(`drum`,0,1.25,e*.21,.31,.04,.31,s,Math.PI/2),t(0,1.31,e*.235,.021,.12,.01,o),t(.04,1.25,e*.236,.09,.021,.01,o);n(`roof`,0,1.68,0,.8,.48,.8,`#367068`),m(0,1.95,0,.1,d)}break;case`gazebo`:p(.09,.9,.16,a);for(let e of h)for(let t of h)f(e*.28,t*.28,.82,.06,i);n(`roof`,0,1,0,1.31,.42,1.31,`#417b72`);break;case`play`:for(let e of h)f(.33*e,0,.73,.055,l),t(.135*e,.46,0,.018,.47,.018,o);t(0,.75,0,.82,.062,.065,d),t(0,.22,0,.34,.05,.19,u);break;case`umbrella`:f(0,0,.81,.04,i),n(`cone`,0,.85,0,.94,.29,.94,l),p(.704,.94,.049,s),m(0,1,0,.075,s);break;case`beacon`:for(let e=0;e<6;e++)p(.11+e*.21,.49-e*.04,.215,e%2?s:l);p(1.29,.47,.06,o),p(1.42,.25,.23,d),n(`cone`,0,1.65,0,.48,.24,.48,l);break;case`pier`:for(let e=0;e<10;e++)t(0,.12,-.33+e*.11,.62,.063,.104,e%2?a:`#c48752`);for(let e of h)for(let n=0;n<3;n++)t(.28*e,.02,-.3+n*.47,.066,.65,.066,i);break;case`fence`:for(let e of h)t(0,.245+e*.095,0,1,.065,.045,a);for(let e=-2;e<=2;e++)t(.2*e,.24,0,.094,.48,.061,s);break;case`wall`:for(let e=0;e<3;e++)for(let n=-1;n<=1;n++)t(.33*n,.075+.15*e,0,.319,.143,.22,(n+e)%2?c:`#9e9486`);break;case`path`:t(0,.024,0,1,.055,.55,`#ba9969`);for(let e=-1;e<=1;e++)t(e*.333,.059,0,.308,.035,.48,`#ead9b5`)}}var q=`#fff3da`,y4=`#f8bb4f`,b4=`#367789`,x4=`#284559`,S4=`#cf4938`,C4=`#277961`,w4=`#aa6540`,T4=`#70c9c1`,E4=`#ee8c98`,e3=[-1,1];function t3(e,t,n){let r=e===`university`,i=e===`hospital`,a=r?`#456b61`:i?`#138b92`:`#b6543c`,o=r?`#c47552`:i?`#f1efdf`:`#ebcba2`;t(0,.034,0,3.96,.068,(i?3:4)-.04,r?`#85af62`:`#cfbfaa`);function s(e,i,s,c,l){let u=.2+.38*l;t(e,u/2,i,s,u,c,o),t(e,u,i,s+.06,.11,c+.06,a),t(e,u+.06,i,s-.09,.025,c-.09,`#bcb7a7`);for(let n=0;n<l;n++){let a=.31+n*.38;for(let n of e3){let l=i+n*(c/2+.01),u=e+n*(s/2+.01);t(e,a,l,s-.08,.237,.023,b4),t(u,a,i,.023,.237,c-.1,b4),t(e,a-.13,l,s+.03,.042,.094,q),t(u,a-.13,i,.085,.042,c,q);for(let n=-s/2+.06;n<s/2;n+=r?.245:.29)t(e+n,a,l,.046,.29,.058,r?q:o);for(let e=-c/2+.06;e<c/2;e+=.285)t(u,a,i+e,.058,.29,.046,o)}}if(r)n(`roof`,e,u+.2,i,s*1.49,.37,c*1.49,a);else for(let r of e3)t(e+r*s*.24,u+.145,i-.14,.32,.14,.31,`#ece3cd`),n(`drum`,e+r*s*.24,u+.22,i-.14,.23,.02,.23,x4)}function c(e){for(let r of e3){t(1.23*r,.115,e,.88,.12,.28,q);for(let t=-1;t<=1;t++)n(`orb`,1.23*r+t*.28,.24,e,.29,.25,.26,t?`#498555`:`#799e48`);t(r*.62,.36,e,.035,.62,.035,x4),n(`orb`,r*.62,.7,e,.125,.15,.125,`#ffdf89`)}}if(r){t(0,.077,.37,.64,.025,3.22,`#e4cfa6`),t(0,.081,.3,3.56,.03,.46,`#e4cfa6`),s(0,-1.15,3.52,.94,3);for(let e of e3){s(1.4*e,.18,.74,1.92,2);for(let n=0;n<4;n++)t(e*(.14+n*.215),.68,-.38,.092,1.25,.11,q)}t(0,1.31,-.36,1.88,.135,.63,a),n(`roof`,0,1.55,-.37,2.65,.4,.96,a),t(0,1.87,-1.12,.64,1.04,.63,`#e7b17c`),t(0,2.38,-1.12,.77,.115,.76,q),n(`roof`,0,2.75,-1.12,1.08,.68,1.08,a),n(`orb`,0,3.11,-1.12,.115,.15,.115,y4),n(`drum`,0,2.08,-.79,.44,.04,.44,q,Math.PI/2),n(`ring`,0,2.08,-.76,.46,.46,.22,y4),t(0,2.15,-.747,.025,.16,.024,x4),t(.05,2.06,-.746,.13,.026,.025,x4,-.35);for(let e=0;e<4;e++)t(0,.089+e*.05,-.02-e*.087,1.78,.06,.115,q);n(`drum`,0,.11,1,.96,.12,.96,q),n(`drum`,0,.18,1,.82,.04,.82,T4),n(`drum`,0,.32,1,.13,.29,.13,q),n(`orb`,0,.57,1,.39,.39,.39,y4),c(1.65)}else if(i){s(-.5,-.64,2.54,1.28,5),s(1.2,-.22,1.18,1.89,3),s(-.59,.44,2.34,.86,2),t(-.26,1.46,.045,.76,1.41,.14,a);for(let[e,n]of[[.5,.15],[.15,.5]])t(-.26,1.68,.136,e,n,.046,q);n(`drum`,-.53,2.38,-.6,1.26,.1,1.26,`#446567`),n(`ring`,-.53,2.44,-.6,1.06,1.06,.25,y4,Math.PI/2);for(let e of e3)t(-.53+e*.165,2.45,-.6,.078,.03,.59,q);t(-.53,2.45,-.6,.31,.03,.08,q),t(-.4,.57,1.063,1.34,.105,.49,S4);for(let e of e3)t(-.4+e*.59,.312,1.23,.052,.51,.052,q);for(let e of[.92,1.44]){t(e,.231,1.08,.346,.24,.59,q),t(e,.284,1.347,.33,.114,.085,b4),t(e,.204,1.09,.355,.041,.58,S4),t(e,.377,1.19,.21,.05,.058,`#488cea`);for(let t of e3)for(let r of e3)n(`drum`,e+t*.168,.15,1.08+r*.18,.125,.048,.125,x4,0,Math.PI/2)}}else{s(0,-.35,3.64,2.6,3);for(let e of e3){s(1.35*e,.91,.95,1.04,2);for(let n=0;n<5;n++)t(e*(.95+.18*n),.74,1.46,.09,1.38,.075,[S4,y4,C4,E4,b4][n])}n(`orb`,0,1.37,-.32,2.4,1.06,1.91,`#73b9bf`);for(let e=-2;e<=2;e++)n(`ring`,0,1.37,-.32+e*.31,2.4*Math.sqrt(1-(e*.31/.955)**2),1.09*Math.sqrt(1-(e*.31/.955)**2),.37,q,0,0);n(`drum`,0,.75,.95,1.74,1.39,1.74,`#46899b`);for(let e=0;e<=12;e++){let n=e*Math.PI/12;t(.872*Math.cos(n),.76,.95+.872*Math.sin(n),.034,1.42,.035,q)}for(let e of[.53,1,1.47])n(`drum`,0,e,.95,1.843,.079,1.843,q);t(0,.31,1.821,.48,.44,.053,x4);for(let e of e3)t(.12*e,.31,1.86,.212,.4,.028,T4);t(0,1.72,1.12,.6,.46,.17,S4),n(`ring`,0,1.98,1.12,.33,.35,.36,y4);for(let e of e3)t(e*.176,1.72,1.218,.052,.34,.04,y4);c(1.76)}}function n3(e,t,n,r){let i=t+.26,a=(e,t,n,a,o=0)=>r(`orb`,e,i+t,.15+o,n,n,n,a),o=(e,t,n,a)=>r(`ring`,e,i+t,.15,n,n,n,a),s=(e,t,r,a,o,s=0)=>n(e,i+t,.15,r,a,.052,o,s),c=e=>{s(-.12,0,.022,.52,w4),s(.023,.16,.27,.15,e)};function l(){for(let e of e3)s(e*.117,0,.25,.147,q,.23*e),s(e*.117,-.074,.26,.026,S4,.23*e)}function u(){for(let e of e3)o(e*.151,-.11,.221,x4)}switch(e!==`pool`&&e!==`garden`&&e!==`park`&&(n(0,t+.083,.163,.49,.049,.29,`#ede3cb`),n(0,t+.138,.15,.057,.126,.06,x4)),e){case`ice`:r(`cone`,0,i+.045,.15,.222,.43,.222,`#d48f36`,Math.PI+.35);for(let e=0;e<3;e++)r(`drum`,0,i-.034+e*.074,.176-e*.025,.074+.035*e,.017,.074+.035*e,q,.35);a(0,.26,.238,E4,-.076),a(-.066,.388,.164,q,-.109),a(.018,.464,.061,S4,-.1);break;case`barber`:s(0,.104,.55,.074,y4,-.12);for(let e=-5;e<=5;e++)s(e*.047,-.003-e*.005,.024,e===-5?.33:.2,y4,-.12);for(let e of e3){r(`drum`,e*.342,.69,.37,.054,.41,.054,q);for(let t=0;t<4;t++)r(`drum`,e*.342,.555+t*.09,.37,.057,.043,.057,t%2?S4:b4)}break;case`cafe`:r(`drum`,0,i,.15,.305,.198,.305,q),r(`drum`,0,i+.102,.15,.254,.015,.254,`#6a3926`),r(`drum`,0,i-.113,.15,.433,.04,.433,q),o(.16,.006,.147,q);for(let e of e3)s(e*.052,.212,.016,.104,q,e*.23);break;case`police`:r(`roof`,0,i+.052,.15,.569,.43,.144,`#204480`,Math.PI),s(0,.229,.4,.12,`#204480`),r(`drum`,0,i+.099,.20199999999999999,.303,.041,.303,`#265ba1`,Math.PI/2),r(`ring`,0,i+.1,.23099999999999998,.302,.302,.16,y4);for(let e=0;e<3;e++)n(0,i+.1,.246,.212,.041,.041,y4,e*Math.PI/3);for(let e of e3)n(e*.151,.55,.389,.29,.041,.065,e===1?S4:`#60b5ff`),n(e*.323,.297,.363,.056,.463,.071,`#294b73`);break;case`hotel`:for(let e of e3)for(let t=0;t<4;t++){let r=.543+t*.319;n(-.088,r,e*.369,.467,.031,.074,q),n(-.088,r+.089,e*.402,.467,.088,.014,b4)}n(.33,t*.62,.395,.162,t*.79,.088,`#893648`);for(let e of e3)n(.33+e*.084,t*.62,.399,.012,t*.8,.1,y4);for(let e=-2;e<=2;e++)a(e*.09,0,.082,y4);break;case`market`:u(),s(0,.047,.407,.183,C4),s(-.22,.078,.045,.31,x4,.31);for(let e=-2;e<=2;e++)s(e*.073,.05,.014,.137,q);break;case`pharmacy`:case`clinic`:case`vet`:for(let[t,n]of[[.3,.087],[.087,.3]])s(0,0,t,n,e===`pharmacy`?`#20ae62`:S4);if(e===`vet`){a(.2,.024,.121,w4);for(let e=-1;e<=1;e++)a(.201+.068*e,.12-Math.abs(e)*.039,.055,w4)}e===`clinic`&&o(0,0,.403,q);break;case`dental`:for(let e of e3)a(e*.063,.086,.209,q),r(`cone`,e*.073,i-.061,.15,.123,.27,.121,q,Math.PI,e*.15);break;case`ambulance`:u(),s(0,.069,.48,.202,q),s(.167,.09,.103,.087,b4),s(-.059,.063,.122,.031,S4),s(-.059,.063,.031,.122,S4),s(.1,.202,.086,.055,S4);break;case`flower`:s(0,-.055,.024,.242,C4);for(let e=0;e<6;e++)a(.125*Math.cos(e*1.047),.108+.123*Math.sin(e*1.047),.139,E4);a(0,.106,.135,y4,.051);break;case`book`:l();break;case`library`:for(let e=-3;e<=3;e++)s(e*.063,0,.056,.217+e%3*.038,[C4,S4,y4,b4][e+3&3],e===3?-.18:0);break;case`fashion`:s(0,.02,.236,.29,E4);for(let e of e3)s(e*.134,.092,.127,.117,E4,-e*.54);a(0,.169,.09,q);break;case`tech`:s(0,.04,.42,.26,x4),n(0,i+.04,.18,.373,.202,.014,T4),s(0,-.132,.26,.036,x4);break;case`furniture`:s(0,.03,.459,.223,C4),n(0,i-.055,.24,.413,.092,.213,T4);for(let e of e3)n(e*.212,i,.214,.076,.2,.226,C4);break;case`toy`:a(0,.03,.318,`#c48243`);for(let e of e3)a(e*.13,.143,.127,w4),a(e*.065,.052,.039,x4,.142);a(0,-.012,.105,q,.131);break;case`bakery`:r(`orb`,0,i,.15,.51,.242,.2,`#d78133`);for(let e=-1;e<=1;e++)n(e*.104,i+.037,.235,.026,.126,.043,q,-.43);break;case`pizza`:r(`cone`,0,i,.15,.4,.321,.22,y4,Math.PI),s(0,.142,.429,.062,w4);for(let e=-1;e<=1;e++)a(.084*e,e===0?-.04:.065,.066,S4,.069);break;case`patisserie`:r(`drum`,0,i,.15,.32,.16,.32,E4),r(`drum`,0,i+.106,.15,.227,.101,.227,q),a(0,.197,.09,S4);break;case`burger`:for(let e=0;e<4;e++)r(`drum`,0,i-.093+e*.058,.15,.35,.053,.35,[y4,w4,C4,S4][e]);r(`orb`,0,i+.124,.15,.361,.16,.361,y4);break;case`restaurant`:o(0,0,.326,q);for(let e of e3)s(.216*e,0,.021,.329,y4);for(let e=-1;e<=1;e++)s(-.215+e*.029,.11,.013,.11,y4);a(.215,.102,.081,y4);break;case`bike`:u();for(let e of e3)s(e*.076,-.052,.19,.026,S4,e*-.72);s(.136,0,.024,.247,x4,.2),s(0,.015,.279,.026,S4);break;case`gym`:s(0,0,.48,.043,x4);for(let e of e3)s(.167*e,0,.073,.26,x4),s(.229*e,0,.043,.176,b4);break;case`cinema`:s(0,0,.466,.226,x4),s(0,.148,.452,.062,q,.19);for(let e=-2;e<=2;e++)s(e*.084,.068,.04,.051,q,-.31);for(let e=-4;e<=4;e++)r(`orb`,e*.091,.486,.37,.031,.046,.032,y4);break;case`bank`:case`fund`:if(r(`drum`,0,i,.15,.32,.08,.32,y4,Math.PI/2),o(0,0,.34,q),e===`fund`)for(let e=0;e<3;e++)r(`drum`,-.2,i-.108+e*.047,.15,.143,.039,.143,y4);else n(0,i,.201,.054,.239,.032,q);break;case`office`:for(let e=-1;e<=1;e++)s(e*.104,.01+e*.065,.087,.289+e*.132,T4);for(let e of e3)n(.35*e,t/2,.35,.027,t,.06,q);break;case`fire`:r(`cone`,0,i,.15,.322,.361,.26,S4,0,-.15),a(0,-.055,.165,y4,.074);for(let e=0;e<6;e++)n(-.315,.14+e*.105,.371,.104,.016,.033,q);break;case`guard`:c(`#314e91`),a(.013,.16,.085,y4,.033);break;case`rescue`:o(0,0,.354,S4);for(let e of e3)s(e*.171,0,.055,.08,q),s(0,e*.171,.08,.055,q);break;case`nursery`:for(let e=-1;e<=1;e++)s(e*.139,-.049,.122,.133,[S4,y4,T4][e+1]),r(`roof`,e*.139,i+.069,.15,.177,.105,.153,S4);break;case`school`:o(0,0,.302,q),s(.008,.06,.017,.145,x4),s(.053,.005,.12,.024,x4);break;case`middle`:l(),s(0,.147,.309,.037,y4,.65);break;case`high`:a(0,.042,.244,T4),o(0,.045,.31,y4),s(0,.025,.418,.017,q,.38);break;case`museum`:r(`roof`,0,i+.097,.15,.837,.263,.437,`#dbc29d`);for(let e=-2;e<=2;e++)s(e*.091,-.052,.047,.225,q);break;case`theatre`:for(let e of e3){a(.093*e,.01,.201,e===1?q:S4);for(let t of e3)a(.093*e+.037*t,.043,.025,x4,.093)}break;case`sports`:a(0,.02,.327,`#ea8439`),o(0,.02,.337,x4),n(0,i+.02,.311,.281,.014,.014,x4);break;case`pool`:for(let e of e3)n(e*.205,.18,-.38,.069,.14,.067,b4),n(e*.205,.262,-.33,.101,.028,.232,q);break;case`garden`:for(let e=-3;e<=3;e++)r(`orb`,e*.117,.19,.406,.105,.123,.091,e%2?E4:y4);break;case`park`:r(`drum`,0,.12,0,.334,.065,.334,q),r(`drum`,0,.156,0,.291,.021,.291,T4),r(`orb`,0,.245,0,.083,.182,.083,T4)}}function r3(e,t,n,r,i,a){let o=r/2+.046;function s(e,t,n,r){i(e,t,o,n,.031,.167,q),i(e,t+.104,o+.078,n,.023,.023,r);for(let a=-2;a<=2;a++)i(e+a*n*.218,t+.056,o+.078,.012,.109,.013,r)}function c(e,t,n,r){a(`drum`,e,t,n,.084,.069,.085,w4),a(`orb`,e,t+.068,n,.12,.112,.118,r)}switch(e){case`house`:i(-.211,.174,.392,.238,.06,.059,w4);for(let e=-1;e<=1;e++)a(`orb`,-.211+e*.075,.223,.398,.066,.066,.066,e?E4:y4);break;case`cabin`:for(let e=0;e<3;e++)a(`drum`,-.222,.114+e*.069,.319,.079,.254,.078,w4,0,Math.PI/2);break;case`bungalow`:for(let e of[-.24,.24])i(e,.217,.392,.039,.348,.033,q);i(0,.393,.37,.65,.031,.182,C4);break;case`stone`:for(let e=0;e<7;e++){let t=e*Math.PI/6;i(.109*Math.cos(t),.287+.109*Math.sin(t),.38,.052,.063,.062,`#a48f79`,t)}break;case`family`:s(0,.425,.63,w4),c(.25,.48,.39,C4);break;case`duplex`:for(let e of[-.176,.176])i(e,.204,.363,.113,.236,.037,e>0?C4:w4),i(e,.347,.398,.165,.028,.139,q);break;case`terrace`:for(let e of[-.31,0,.31])i(e,.22,.344,.115,.269,.026,w4),i(e,.363,.372,.18,.033,.096,C4),i(e,.566,.321,.18,.22,.022,b4);break;case`villa`:for(let e=-3;e<=3;e++)i(e*.084,.428,.37,.024,.041,.201,w4);for(let e of[-.25,.25])i(e,.229,.448,.029,.39,.033,w4);break;case`mansion`:for(let e=-2;e<=2;e++)a(`drum`,e*.123,.452,.39,.055,.775,.057,q);a(`roof`,0,.922,.381,1.013,.224,.293,q);break;case`chalet`:s(0,.403,n,w4);for(let e of[-.17,.17])i(e,.305,.383,.029,.47,.021,S4,e);break;case`loft`:for(let e=-2;e<=2;e++)i(e*.144,t/2,.367,.024,t,.047,w4);i(0,t+.086,0,.45,.153,.283,b4);break;case`flats`:for(let e=.413;e<t-.18;e+=.335)s(.21,e,.32,x4);break;case`studio`:for(let e=0;e<3;e++)s(e%2?.163:-.163,.41+e*.335,.323,C4);break;case`residence`:for(let e=-2;e<=2;e++)c(e*.136,t+.091,.24,C4);i(0,t+.296,.22,.716,.028,.169,w4);for(let e of e3)i(e*.328,t+.17,.22,.02,.262,.025,w4);break;case`tower`:i(0,t/2,.364,.166,t,.039,b4),a(`drum`,.18,t+.37,-.09,.024,.47,.028,x4),a(`orb`,.18,t+.61,-.09,.057,.065,.057,S4)}}var i3,a3={education:[`nursery`,`school`,`middle`,`high`,`university`,`library`],health:[`clinic`,`hospital`,`dental`,`ambulance`],safety:[`police`,`fire`,`guard`,`rescue`],culture:[`plaza`,`commons`,`stadium`,`station`,`airport`,`parking`,`park`,`garden`,`sports`,`pool`,`theatre`,`museum`,`fund`],production:Object.keys(W.plants),retail:[`market`,`pharmacy`,`mall`,`fashion`,`book`,`flower`,`tech`,`furniture`,`toy`],food:[`cafe`,`restaurant`,`bakery`,`ice`,`pizza`,`patisserie`,`burger`],other:[`barber`,`hotel`,`cinema`,`bank`,`gym`,`vet`,`bike`,`office`]},o3={house:[1,.66,.6,0],family:[2,.77,.62,1],flats:[4,.84,.72,2],cabin:[1,.61,.53,3],bungalow:[1,.82,.57,4],stone:[1,.73,.67,5],terrace:[2,.88,.62,6],duplex:[2,.72,.69,7],villa:[2,.79,.55,8],mansion:[3,.85,.65,9],loft:[3,.81,.69,10],studio:[4,.73,.64,11],residence:[5,.81,.72,12],tower:[7,.74,.66,13],chalet:[2,.69,.62,14]};function s3(e,t){let n=o(e),r=Object.keys(n?W.shops:W.services).indexOf(e),i=a3.food.includes(e),a=a3.health.includes(e),s=a3.education.includes(e),c=a3.safety.includes(e),l=[`fund`,`bank`,`museum`,`university`,`theatre`].includes(e),u={mall:3,hotel:5,office:7,hospital:4,police:2,high:3,school:2,library:2,bank:2,theatre:2,museum:2,fire:2,sports:2,middle:2,university:3,gym:2,cinema:2,tech:2,furniture:2}[e]??1,d=u*.32+.27,f=a?`#138778`:c?e===`police`?`#24578c`:`#b63624`:[`#247f66`,`#50a067`,`#3c5576`,`#bb5772`,`#984835`,`#b87da8`,`#247997`,`#cf792c`,`#607bbc`,`#47624c`,`#a7492b`,`#c58644`,`#df8da5`,`#b84031`,`#bf706f`,`#e09928`][r%16],p=l?`#e9d9b6`:s?`#d78755`:a?`#f7f6e7`:[`#eadfc8`,`#bcac99`,`#cfcaaf`][r%3],m=`#315063`;if(e===`pool`||e===`garden`){t(0,.065,0,.94,.13,.92,e===`pool`?`#f2e8d2`:`#689944`),t(0,.133,0,.77,.012,.68,e===`pool`?`#48bed6`:`#88bab0`);for(let e=-2;e<=2;e++)t(e*.145,.149,0,.015,.013,.67,`#f7f2d7`);if(e===`garden`)for(let e of[-1,1]){t(e*.19,.33,0,.47,.04,.73,`#84bbae`,-e*.56);for(let n of[-.34,0,.34])t(e*.19,.36,n,.47,.028,.026,`#f4efe2`,-e*.56);t(e*.38,.19,0,.025,.19,.73,`#eae3cd`)}return 0}t(0,.034,0,.95,.066,.96,`#c2bdb1`),t(0,d/2,0,.82,d,.67,p),t(0,d,0,.89,.065,.73,f),t(0,d+.039,0,.8,.035,.63,`#938f82`);for(let e of[-1,1]){let n=e*.342;t(0,.258,n,.758,.337,.022,m),t(0,.47,n,.83,.118,.033,f);for(let r=-3;r<=3;r++)t(r*.12,.26,n+e*.018,.016,.34,.026,`#e4d7bb`);for(let r=0;r<u;r++){for(let n=-2;n<=2;n++)t(e*.413,.29+r*.329,n*.121,.019,.178,.085,m);if(r>0){for(let e=-3;e<=3;e++)t(e*.111,.322+r*.32,n,.087,.189,.02,m);t(0,.2+r*.32,n,.843,.026,.06,`#f9ebd3`)}}if(l){for(let r=-2;r<=2;r++)t(r*.179,d/2,n+e*.055,.052,d,.06,`#f4e6c7`);t(0,d,n,.9,.081,.198,`#e4c8a5`)}}for(let e of[-1,1]){t(e*.23,d+.119,-.14,.204,.127,.174,`#bcbab3`);for(let n=-1;n<=1;n++)t(e*.23+n*.047,d+.188,-.14,.027,.01,.103,`#52646a`)}if(e===`hospital`){let e=`#cf3927`;t(0,d+.18,.22,.108,.32,.072,e),t(0,d+.18,.22,.32,.108,.072,e)}else if(n&&!l&&e!==`hotel`){for(let n=-4;n<=4;n++){let r=n%2&&e!==`office`?`#fff6d6`:f;t(n*.09,.396,.408,.09,.035,.144,r),t(n*.09,.369,.472,.09,.061,.019,r)}if(i)for(let e of[-1,1])t(e*.302,.135,.426,.114,.026,.115,`#724836`),t(e*.302,.1,.426,.023,.081,.025,`#513d33`);[`office`,`mall`].includes(e)&&t(.232,d/2,.36,.155,d,.06,`#44778d`)}else if(c){t(.26,d+.196,0,.024,.36,.024,`#544e46`),t(.26,d+.387,0,.087,.067,.07,`#4b79ff`),t(0,.22,.381,.42,.297,.033,f);for(let e=0;e<5;e++)t(0,.114+e*.05,.403,.395,.015,.01,`#f1dfbc`)}else s&&(t(.22,d+.233,0,.027,.421,.027,`#65493c`),t(.32,d+.38,0,.18,.122,.023,`#df5747`));if(!c){t(0,.224,.378,.201,.304,.026,`#244155`);for(let e of[-1,1])t(.046*e,.238,.396,.071,.239,.017,`#67979b`),t(.018*e,.211,.411,.011,.059,.016,`#ffdc9d`),t(.364*e,.293,.362,.032,.465,.04,p);t(0,.079,.412,.303,.027,.136,`#f8ebce`)}if([`museum`,`theatre`,`bank`,`fund`].includes(e)&&t(0,.116,.456,.73,.045,.082,`#eee1c4`),[`middle`,`high`,`school`,`nursery`].includes(e))for(let e of[-1,1])t(.24*e,d+.037,0,.49,.051,.795,`#914832`,-e*.19);if(e===`office`||e===`hotel`)for(let e=-2;e<=2;e++)t(e*.159,d*.53,-.36,.023,d*.86,.044,`#d3dacb`);return d}function c3(e,t,n,r){let i=`#fff1cd`,a=`#935637`,o=`#b24533`,s=`#499246`,c=`#f4bd46`,l=`#305b69`,u=(e,n,r,o,s,c,u)=>{t(e,o/2+.04,n,r,o,s,c);for(let i of[-1,1])t(e+i*r*.255,o+.119,n,r*.57,.06,s+.055,u,-i*.46);t(e,.18,n+s/2,.112,.28,.02,a);for(let a of[-1,1])t(e+a*r*.31,o*.62,n+s/2,.065,.14,.02,l),t(e+a*r*.31,o*.62-.075,n+s/2,.08,.025,.033,i)},d=(r,i)=>{if(t(r,.21,i,.035,.34,.05,a),e===`timber`)for(let e=0;e<3;e++)n(`cone`,r,.4+e*.17,i,.23-e*.04,.5,.33-e*.05,`#286349`);else{n(`orb`,r,.4,i,.21,.4,.28,s);for(let e of[-1,1])n(`orb`,r+.049*e,.39+.05*e,i+.106,.045,.07,.06,`#ff7230`)}},f=[`pasture`,`orchard`,`wheat`,`cotton`,`timber`].includes(e);if(t(0,.047,0,.976,.032,.96,f?`#93b756`:`#d8c8ac`),f){u(-.278,-.22,.32,.4,.35,o,`#664238`);for(let e of[-.44,.455]){for(let n=0;n<7;n++)t(-.435+n*.145,.14,e,.018,.19,.022,i);t(0,.175,e,.9,.04,.016,i)}if(e===`wheat`||e===`cotton`)for(let a=0;a<6;a++){let o=-.4+a*.156,l=a<3?.335:.76,u=a<3?.23:0;if(t(o,.09,u,.139,.06,l,`#a5673e`),t(o,.151,u,.105,.12,l-.03,e===`cotton`?s:`#ce8b25`),!r)for(let t=0;t<Math.floor(l*10);t++)n(`orb`,o,.224,u-l/2+.085+t*.098,.09,.116,.096,e===`cotton`?i:c)}else if(e===`pasture`)for(let[e,n]of[[.18,-.21],[.3,.23],[-.18,.22]]){t(e,.216,n,.2,.17,.115,i),t(e,.245,n,.065,.115,.121,`#332e27`),t(e-.094,.295,n,.086,.118,.12,`#332e27`),t(e-.135,.254,n,.05,.05,.11,`#e49685`);for(let r of[-1,1])for(let i of[-1,1])t(e+r*.062,.115,n+i*.035,.028,.119,.025,a)}else{for(let e of[.07,.31])for(let t of[-.29,.03,.316])d(e,t);for(let t of[-.34,-.21])for(let r=0;r<3;r++)n(`drum`,t,.12+r*.097,.205,.077,.33,.104,e===`timber`?a:c,Math.PI/2)}return}if(e===`mill`){t(0,.06,0,.94,.05,.94,`#94b765`),t(0,.09,.33,.18,.02,.32,`#e4ca93`),n(`drum`,0,.53,-.05,.46,1,.46,i);for(let e of[.14,.66,1.01])n(`drum`,0,e,-.05,.475,.046,.475,a);for(let e of[-1,1]){t(.23*e,.5,-.05,.02,.18,.08,l),t(.23*e,.39,-.05,.04,.03,.11,i),t(0,.49,.177*e-.05,.085,.16,.1,l);for(let t=0;t<2;t++)n(`drum`,.328*e,.178,t*.156+.124,.13,.184,.13,c)}n(`cone`,0,1.19,-.05,.6,.4,.6,o),t(0,.25,.178,.12,.36,.04,a);for(let e=0;e<4;e++){let n=.45+e*Math.PI/2;t(Math.cos(n)*.22,.88+Math.sin(n)*.44,.24,.49,.06,.034,a,n),t(Math.cos(n)*.31,.88+Math.sin(n)*.62,.23,.26,.155,.025,c,n)}n(`drum`,0,.88,.27,.09,.1,.1,o,Math.PI/2);return}let p=e===`juice`?`#e48f38`:e===`dairy`?`#6ea5b4`:e===`textile`?`#b77283`:`#8f5940`;u(-.15,-.108,.55,.56,.56,i,p);for(let r=0;r<3;r++){let s=-.32+r*.17;if(e===`textile`){n(`drum`,s,.215,.31,.12,.28,.16,[o,l,c][r]);for(let e of[.09,.35])n(`drum`,s,e,.31,.14,.035,.19,a)}else if(e===`sawmill`)for(let e=0;e<3;e++)t(s,.1+e*.082,.31,.154,.063,.18,e===1?a:`#ce9659`);else{t(s,.135,.32,.14,.15,.17,a);for(let t of[-1,1])n(`orb`,s+t*.027,.223,.32,.068,.11,.103,e===`juice`?`#ff9025`:i)}}for(let e of[-.24,.11])n(`drum`,.313,.395,e,.217,.67,.31,`#90a9a7`),n(`orb`,.313,.73,e,.213,.17,.31,i),n(`drum`,.313,.51,e,.221,.14,.315,p);if(e===`sawmill`&&n(`ring`,.31,.39,.32,.26,.72,.15,l),e===`juice`&&d(.34,.326),e===`dairy`)for(let e of[-1,1])t(-.15,.77,.182,.067,.23,.055,`#4183aa`,e*Math.PI/2*(e+1)/2)}function l3(e){if(typeof e!=`string`||/[\p{Cc}\p{Cf}<>]/u.test(e))return null;let t=e.normalize(`NFC`).trim().replace(/\s+/g,` `);return t.length<=40?t:null}function u3(e,t,n,r){let i=e[P({...t,[n]:t[n]+r})],a=e[P(t)];return i&&a&&!ge(a,i)?void 0:i}function d3(e,t){if(t.kind!==`road`)return[`place`];let n=[`x`,`z`].filter(n=>t.names?.[n]||[-1,1].some(r=>u3(e,t,n,r)?.kind===`road`));return n.length?n:[`x`,`z`]}function f3(e,t,n){let r=[t];if(n===`place`&&t.kind!==`bridge`)return r;let i=n===`place`?t.axis??`x`:n;for(let a of[-1,1]){let o=u3(e,t,i,a);for(;o?.kind===t.kind&&o.owner===t.owner&&o.axis===t.axis&&o.names?.[n]===t.names?.[n];)a<0?r.unshift(o):r.push(o),o=u3(e,o,i,a)}return r}var p3=[`#117b61`,`#c56235`,`#496ab6`,`#994f88`,`#918029`,`#247786`],m3=e=>{let[t,n]=e.split(`,`).map(Number);return{x:t,z:n}};function h3(e,t){return!!t&&Number.isSafeInteger(t.x)&&Number.isSafeInteger(t.z)&&_6(e,t)}function g3(e,t,n){if(!t||!n||!h3(e,t)||!h3(e,n)||(1+Math.abs(t.x-n.x))*(1+Math.abs(t.z-n.z))>4096)return[];let r=[];for(let e=Math.min(t.x,n.x);e<=Math.max(t.x,n.x);e++)for(let i=Math.min(t.z,n.z);i<=Math.max(t.z,n.z);i++)r.push(P({x:e,z:i}));return r}var _3=e=>e.toLocaleLowerCase(`tr`);function v3(e,t){let n=new Set,r=new Set,i=new Set;for(let a of t){if(!a||!Number.isSafeInteger(a.id)||a.id<1||n.has(a.id)||!Number.isInteger(a.color)||!p3[a.color]||!a.name||typeof a.name!=`string`||a.name!==l3(a.name)||a.name.length>24||r.has(_3(a.name))||!Array.isArray(a.cells)||!a.cells.length)return!1;n.add(a.id),r.add(_3(a.name));for(let t of a.cells){if(typeof t!=`string`||i.has(t))return!1;let n=m3(t);if(P(n)!==t||!h3(e,n))return!1;i.add(t)}}return!0}function y3(e,t,n){let r=e.wards??[],i=r.find(e=>e.id===t.id),a=e.wardSerial??0,o=l3(t.name??``),s=g3(e,t.a,t.b),c;if(t.mode===`create`){if(t.id!==0||!o)return;c={id:a+1,name:o,cells:s,color:a%p3.length,owner:n}}else{if(!i||i.owner!==n)return;if(t.mode===`rename`){if(!o||o===i.name)return;c={...i,name:o}}else if(t.mode===`add`||t.mode===`trim`){let e=new Set(i.cells);for(let n of s)t.mode===`add`?e.add(n):e.delete(n);if(e.size===i.cells.length)return;c={...i,cells:[...e]}}else if(t.mode!==`delete`)return}let l=r.filter(e=>e!==i);if(c&&l.push(c),l.sort((e,t)=>e.id-t.id),v3(e,l))return{wards:l,wardSerial:i?a:a+1,patch:{id:i?.id??a+1,old:i}}}function b3(e){let t=e.cells.map(m3),n=0,r=0;for(let e of t)n+=e.x,r+=e.z;let i=e=>(e.x-n/t.length)**2+(e.z-r/t.length)**2;return t.reduce((e,t)=>i(e)<=i(t)?e:t)}var x3=[-39,-26,-13,2,15,28].flatMap(e=>[0,11].map(t=>({a:{x:t,z:e},b:{x:t+9,z:e+11}})));function S3(e){let t={...e.board},n=(e,n)=>t[P({x:e,z:n})]={x:e,z:n,kind:`road`,road:`boulevard`,level:1,turn:0,progress:0};for(let e=-116;e<=116;e++)n(10,e);for(let e=11;e<14;e++)for(let t of[-1,0])n(e,t);return{...e,board:t,boulevard:!0,sides:{west:1,east:20,north:42,south:42}}}function C3(e,t,n,r=!1){let i=e.wards?.find(e=>e.owner===t);if(!i)return!1;let a=new Set(i.cells);return n.every(e=>a.has(P(e))||r&&e.x===10&&(a.has(`9,`+e.z)||a.has(`11,`+e.z)))}function w3(e,t){if(!e.boulevard)return;let n=e.wards?.find(e=>e.owner===t);if(!n)return;let r=x3.find(e=>n.cells.includes(P(e.a)));if(!r)return;let i=r.a.x===0?`west`:`east`,a=(n.cells.length-120)/48;if(!Number.isSafeInteger(a)||a<0)return;let o=i===`west`?-4*a:a===0?20:26+4*a,s=i===`west`?o-4:27+4*a,c=[],l=Object.assign(e.cuts.slice(),{seed:e.seed});for(let e=s;e<s+4;e++)for(let t=r.a.z;t<=r.b.z;t++)c.push({x:e,z:t});let u=c.filter(e=>ce(e.x,e.z,l)?.water).length,d=a===0?250:200*(a+1),f=Math.round(d*u/48*.75);return{side:i,tier:a,edge:o,cells:c,water:u,discount:f,price:d-f,z:r.a.z+5,pass:i===`east`&&a===0}}var T3=new WeakMap,E3=e=>S.categories.find(t=>t.includes(e))?.[0]??e;function e6(e,t,n,r){let i=E3(n.kind);e.has(t)||e.set(t,new Map);let a=e.get(t);a.has(i)||a.set(i,new Map);let o=a.get(i);o.set(n,Math.min(r,o.get(n)??1/0))}var t6=new WeakMap;function n6(e,t,n,r,i,s=!1){let c=t6.get(e);c||(c=new Map,t6.set(e,c));let l=i+String(s),u=c.get(l);return u||(u=function(e,t,n,r,i,s){let c=new Map,l=A(e),u=new Map,d=new Map,f=t.filter(e=>o(e.kind)||cl(e.kind)).sort((e,t)=>e.x-t.x||e.z-t.z);for(let t of f)if(u.set(t,{clients:0,potential:0,visitors:0,rivals:new Set,soloIncome:0,output:0,demand:0,local:0,imported:0,income:0,bonus:0}),o(t.kind)){for(let[r,i]of wt(e,[t],Ct(t.kind),n))if(e[r].kind===`road`)for(let o of me(e[r])){let e=l[P(o)];if(!e||!a(e.kind)||!n.has(P(e)))continue;if(s){e6(c,e,t,i);continue}let r=t.kind+`:`+P(e);(d.get(r)?.distance??1/0)>i&&d.set(r,{distance:i,store:t,count:be(e)})}}s&&function(e,t,n){for(let[r,i]of e)for(let e of i.values()){let i=be(r),a=0,o=Array.from(e,([e,t])=>{let r=(n.get(e)??0)/xe(e),i=S.prices[e.price??`normal`].appeal*(1+r)*(1+S.levelBonus*(e.level-1))/(2+t);return a+=i,{p:e,score:i,n:0,rest:0}}),s=i;for(let e of o){let t=i*e.score/a;e.n=Math.floor(t),s-=e.n,e.rest=t-e.n}o.sort((e,t)=>t.rest-e.rest||e.p.x-t.p.x||e.p.z-t.p.z);for(let[n,{p:a,n:c}]of o.entries()){let o=c+Number(n<s),l=t.get(a);l.clients+=o,l.potential+=i,r.owner!==a.owner&&(l.visitors+=o);for(let t of e.keys())t!==a&&l.rivals.add(t)}}}(c,u,r);for(let{store:e,count:t}of d.values())u.get(e).clients+=t;let p=new Set,m=new Set;for(let e of t){let t=e.incident;t?.kind===`festival`&&t.beneficiary&&e.owner&&(p.add(t.beneficiary),m.add(e.owner));let n=u.get(e);n&&t?.kind===`neon`&&(n.clients=Math.floor(n.clients*.6)),n&&t?.kind===`cooler`&&(n.clients=Math.floor(n.clients*.5))}let h=e=>r.get(e)??0,v=g.map(([e,t,n])=>{let r=f.filter(t=>t.kind===e),i=f.filter(e=>e.kind===t),a=f.filter(e=>e.kind===n);for(let e of r)u.get(e).output=h(e)*_.perWorker;let o=e=>e.reduce((e,t)=>e+u.get(t).output,0),s=o(r),c=i.reduce((e,t)=>e+h(t)*_.perWorker,0);function l(e,t,n,r){let i=t,a=n;for(let t of e){let e=u.get(t);e.demand=cl(t.kind)?h(t)*_.perWorker:e.clients,e.local=t.incident?.kind===`delay`?0:a?Math.min(e.demand,Math.round(i*e.demand/a)):0,i-=e.local,a-=e.demand,e.imported=e.demand-e.local,e.bonus=e.demand?r*e.local/e.demand:0,t.incident?.kind===`delay`&&(e.imported=0),cl(t.kind)&&(e.output=e.demand)}}l(i,s,c,_.localBonus);let d=o(i),p=a.reduce((e,t)=>e+u.get(t).clients,0);return l(a,d,p,_.localBonus+(c?_.rawBonus*Math.min(1,s/c):0)),{farm:e,mill:t,store:n,raw:s,needed:c,output:d,demand:p,imports:Math.max(0,c-s)+(a.some(e=>e.incident?.kind===`delay`)?a.reduce((e,t)=>e+u.get(t).imported,0):Math.max(0,p-d))}});for(let[e,t]of u){let n=h(e)/xe(e);if(t.income=(cl(e.kind)?W.plants[e.kind].tax*n:o(e.kind)?W.shops[e.kind].tax*(_.baseStaff+(1-_.baseStaff)*n)*Math.min(1,t.clients/(xe(e)*_.clientsPerSlot)):0)*(1+t.bonus)*W.rates[i].factor,s&&o(e.kind)){let r=S.prices[e.price??`normal`].revenue*(1+S.levelBonus*(e.level-1));t.income*=r,e.incident?.kind===`delay`&&(t.income*=.5),e.owner&&(t.income*=1+(p.has(e.owner)?.25:0)-(m.has(e.owner)?.25:0)),t.soloIncome=W.shops[e.kind].tax*(_.baseStaff+(1-_.baseStaff)*n)*Math.min(1,t.potential/(xe(e)*_.clientsPerSlot))*(1+t.bonus)*W.rates[i].factor*r}}return{records:u,totals:v}}(e,t,n,r,i,s),c.set(l,u)),u}var r6=new WeakMap;function i6(e){let t=r6.get(e);if(t)return t;let n=new Map,r=A(e);for(let t of Object.values(e))if(t.kind===`decor`&&t.decor&&!S2(t.decor))for(let e=-m.radius;e<=m.radius;e++)for(let i=-m.radius;i<=m.radius;i++){if(e*e+i*i>m.radius**2)continue;let o=r[t.x+e+`,`+(t.z+i)];o&&a(o.kind)&&(n.has(o)||n.set(o,new Set),n.get(o).add(t.decor))}let i=new Map;for(let[e,t]of n)i.set(e,Math.min(m.max,t.size*m.points));return r6.set(e,i),i}function a6(e){return W.homeIncome.find(t=>e>=t.min)}function o6(e,t,n,r=!1,s=!0,c=!0,l=!1,u=!1,d=!1,f,p=!1){let m=ve(e),g=[];for(let t of Object.values(e))t.incident?.kind===`blaze`?m.delete(P(t)):t.incident?.kind===`party`&&g.push(t);let _=l?void 0:function(e,t){let n=Tt.get(e);if(n)return n;let r=new Map,i=new Map,o=A(e);for(let n of Object.values(e))if(Ct(n.kind)&&t.has(P(n))){if(n.contracts?.length)for(let r of Object.values(e))a(r.kind)&&r.owner&&n.contracts.includes(r.owner)&&t.has(P(r))&&(i.has(P(r))||i.set(P(r),new Set),i.get(P(r)).add(n.kind));r.has(n.kind)||r.set(n.kind,[]),r.get(n.kind).push(n)}for(let[n,s]of r)for(let r of wt(e,s,Ct(n),t).keys()){let t=e[r];if(t.kind!==`bridge`)for(let e of me(t)){let t=o[P(e)];if(!t||!a(t.kind))continue;let r=P(t);i.has(r)||i.set(r,new Set),i.get(r).add(n)}}return Tt.set(e,i),i}(e,m),v=Object.values(e).filter(e=>m.has(P(e))),y=we(e,v,d),b=f?function(e,t){let n=T3.get(e);if(n)return n;let r=new Map,o=A(e),s=new Map,c=Object.values(e).filter(e=>t.has(P(e)));for(let n of c){if(!i(n.kind)||!W.services[n.kind].fee)continue;r.set(n,{homes:[],credit:0});function l(e,r){if(!e||!a(e.kind)||!t.has(P(e)))return;let i=n.kind+`:`+P(e),o=s.get(i);(!o||r<o.distance||r===o.distance&&P(n)<P(o.source))&&s.set(i,{source:n,distance:r,house:e})}for(let[r,i]of wt(e,[n],Ct(n.kind),t))if(e[r].kind!==`bridge`)for(let t of me(e[r]))l(o[P(t)],i);if(n.contracts?.length)for(let e of c)e.owner&&n.contracts.includes(e.owner)&&l(e,1/0)}for(let{source:e,house:t}of s.values()){let n=r.get(e);n.homes.push(t),e.owner&&t.owner&&e.owner!==t.owner&&i(e.kind)&&(n.credit=Math.ceil(W.services[e.kind].fee*W.neighborSupport))}return T3.set(e,r),r}(e,m):new Map,x=e=>e.owner?f?.[e.owner]??t:t,S=d?n6(e,v,m,y.employers,t,p):void 0,C=S&&f?{...S,records:new Map([...S.records].map(([e,n])=>[e,{...n,soloIncome:n.soloIncome*(W.rates[x(e)].factor/W.rates[t].factor),income:n.income*(W.rates[x(e)].factor/W.rates[t].factor)}]))}:S,w=0;for(let[e,t]of b)n&&e.owner!==n||(w+=t.credit);let E=v.flatMap(e=>i(e.kind)?[{...e,...W.services[e.kind]}]:[]),D=c?v.filter(e=>o(e.kind)):[],O=E.filter(e=>!n||e.owner===n).reduce((e,t)=>e+t.fee,0),k=0,j=0,ee=0,M=new Map;for(let t of v){let l=x(t);if(n&&n!==t.owner||(C?j+=C.records.get(t)?.income??0:o(t.kind)&&(j+=W.shops[t.kind].tax*W.rates[l].factor)),!a(t.kind))continue;let d=new Map,f=_?.get(P(t));if(_)for(let e of f??[])i(e)&&d.set(e,W.services[e].bonus);else for(let e of E)Math.hypot(T(e).x-T(t).x,T(e).z-T(t).z)<=e.radius&&d.set(e.kind,e.bonus);let p=Math.min(W.maxBonus,[...d.values()].reduce((e,t)=>e+t,0)),m=new Set(_?c?[...f??[]].filter(o):[]:D.filter(e=>Math.hypot(T(e).x-T(t).x,T(e).z-T(t).z)<=W.commerce.radius).map(e=>e.kind)),v=Math.min(W.commerce.max,m.size*W.commerce.points),b=new Set([...d.keys(),...m]),S=i6(e).get(t)??0,w=u?(y.jobs.get(t)?.length??0)/Se(be(t)):0,O=Math.round(w*h.mood),A=Math.max(0,Math.min(100,(r?60+p:W.baseMood+Math.round(W.moodPerBonus*p))+W.rates[l].mood+v+S+O-(g.some(e=>tn(t,e))?20:0))),te=W.homes[t.kind],ne=W.levels[t.level-1],re=te.tax*(1+w*h.income)*ne*(1+p/100)*W.rates[l].factor*(s?a6(A).share:1),ie=Math.round(te.people*ne);n&&n!==t.owner||(j+=re),k+=ie,ee+=A,M.set(t,{work:O,beauty:S,covered:b,shopMood:v,bonus:p,happy:A,tax:re,residents:ie})}return{active:m,commerce:C,labor:y,houses:M,people:k,fees:O,gross:Math.round(j),support:b,credit:w,net:Math.round(j)-O+w,happiness:M.size?Math.round(ee/M.size):0}}function s6(e){let t=o6(e.board,e.rate,void 0,e.legacy,e.seed!==void 0,!!e.districts,!!e.legacyRadius,!!e.jobs,!!e.production,e.localRates,!!e.competition),n=e.competition?{...e.competition}:void 0,r={...e.board};for(let[e,i]of Object.entries(r)){if(n&&i.owner&&o(i.kind)){let a=t.commerce?.records.get(i);if(!a||!a.clients)continue;let o=n[i.owner]??{visits:0,star:!1},s=i.progress+a.clients,c=S.targets[i.level-1];c&&(r[e]=s>=c?{...i,level:i.level+1,progress:s-c}:{...i,progress:s}),n[i.owner]={visits:o.visits+a.clients,star:o.star||r[e].level===3};continue}let a=t.houses.get(i);if(!a&&i.progress&&(r[e]={...i,progress:0}),!a||i.level>=W.levels.length)continue;let s=a.bonus&&a.happy>=W.minMood?i.progress+1:0;r[e]=s>=W.growthDays?{...i,level:i.level+1,progress:0}:{...i,progress:s}}for(let[t,n]of Object.entries(r))if(n.incident&&n.incident.until<=e.day+1){let{incident:e,...i}=n;r[t]=i}return{...e,...n?{competition:n}:{},board:r,day:e.day+1,cash:Math.max(0,e.cash+t.net),peak:Math.max(e.peak,o6(r,e.rate).people)}}var c6=e=>x.population.filter(t=>t<=e).length-1;function l6(e,t,n){let r=o6(e.board,e.rate,void 0,e.legacy,e.seed!==void 0,!!e.districts,!!e.legacyRadius,!!e.jobs,!!e.production,e.localRates,!!e.competition),s=Object.fromEntries(t.map(e=>[e,[0,0,0]])),c=new Set,l={facilities:[],day:e.day,people:r.people,mood:r.happiness,homes:0,shops:0,services:0,level:c6(e.peak)};for(let t of Object.values(e.board)){if(!r.active.has(P(t)))continue;(o(t.kind)||i(t.kind))&&c.add(t.kind);let e=s[n?`local`:t.owner??``];a(t.kind)?(l.homes++,e&&(e[0]++,t.level>=2&&e[2]++)):o(t.kind)?(l.shops++,e&&e[1]++):i(t.kind)&&l.services++}return l.facilities=[...c],{sample:l,personal:s,shared:[l.services,l.shops,l.homes>=3?l.mood:0]}}function u6(e,t=!1){if(e.story)return e;let{sample:n}=l6(e,[],!1);return{...e,story:{modern:t,level:c6(e.peak),shared:0,personal:{},paid:{},news:[n],log:[n],sample:n,since:e.day}}}function d6(e,t,n){let r=0;return t.forEach(([t,i],a)=>{e[a]>=t&&!(n&1<<a)&&(n|=1<<a,r+=i)}),{amount:r,done:n}}function f6(e,t=[`local`],n=!0){let r=e.story;if(!r||r.sample.day>=e.day)return e;let{sample:i,personal:a,shared:o}=l6(e,t,n),s=d6(o,x.shared,r.shared),c=x.prizes.slice(r.level+1,i.level+1).reduce((e,t)=>e+t,0),l={...r,log:[...r.log,i].slice(-21),level:i.level,shared:s.done,personal:{...r.personal},paid:{},sample:i};for(let e of t){let t=d6(a[e],x.personal,r.personal[e]??0);l.personal[e]=t.done,l.paid[e]=t.amount+s.amount+c}return(e.day-r.since)%x.editionDays===0&&(l.news=[...r.news,i].slice(-6)),{...e,story:l,cash:e.cash+(n?l.paid.local:0)}}function p6(e,t=`local`){return{...e,personal:{local:e.personal[t]??0},paid:{local:e.paid[t]??0}}}var m6=[`west`,`east`,`north`,`south`],h6=e=>({west:e,east:e,north:e,south:e});function g6(e){return e.sides??h6(ib(e))}function _6(e,t){let n=g6(e);return t.x>=-n.west&&t.x<=n.east&&t.z>=-n.north&&t.z<=n.south}function v6(e,t){if(e.boulevard)return;if(e.seed!==void 0){let n=g6(e)[t],r=e.seed===0?14:W.startArea[t],i=Math.floor((n-r)/W.expansionStep),a=16+24*i;return{size:n+W.expansionStep,people:a,price:e.peak>=a?0:(i+1)*500}}let n=W.zones.find(n=>n.size>g6(e)[t]);return n&&{people:n.people,size:n.size,price:e.peak>=n.people?0:n.price}}var y6={sides:h6(14),board:fe(),cuts:[],day:1,peak:0,purchased:0,rate:`normal`,cash:W.cash};function b6(e=crypto.getRandomValues(new Uint32Array(1))[0]||1){return{...y6,multiLot:!0,routes:!0,districts:!0,seed:e,sides:{...W.startArea},board:fe(),cuts:[]}}var x6=new WeakMap;function S6(e){if(e.seed===void 0)return e.cuts;let t=x6.get(e.cuts);if(t?.seed===e.seed)return t;let n=Object.assign(e.cuts.slice(),{seed:e.seed});return x6.set(e.cuts,n),n}function C6(e,t,n=!1){let{x:r,z:i}=e,a=[{x:r,z:i}];for(;r!==t.x||i!==t.z;)r!==t.x&&(!n||i===t.z)?r+=Math.sign(t.x-r):i+=Math.sign(t.z-i),a.push({x:r,z:i});return a}function w6({x:e,z:t},n){let r=e,i=e;for(;ce(r-1,t,n)?.water;)r--;for(;ce(i+1,t,n)?.water;)i++;return C6({x:r,z:t},{x:i,z:t})}var T6=new WeakMap;function E6(e,t){let n=(e.story?.modern?x.homes[t]:void 0)??Tp[t].unlock;if(!e.districts||Object.hasOwn(W.homes,t))return n;let r=W.milestones[t]??n;return r+function(e,t){let n=T6.get(e);if(!n){n=new Map;for(let t of Object.values(e))n.set(t.kind,(n.get(t.kind)??0)+1);T6.set(e,n)}return n.get(t)??0}(e.board,t)*Math.max(r,Object.hasOwn(W.shops,t)?W.repeat.shop:W.repeat.service)}function eb(e){return S2(e)||e===`forest`||e===`path`||e===`fence`||e===`wall`||e===`flowers`||e===`bush`}function tb(e){return e===`pier`||e===`beacon`}function nb(e,t){let{x:n,z:r}=e.at;if(!e.sculpt)return{x:n,z:r};let i=e.sculpt===`smooth`?me(e.at).reduce((e,n)=>e+Math.max(0,oe(n.x,n.z,t)),0)/4:0;return{x:n,z:r,sculpt:e.sculpt,target:i}}function rb(e,t,n){let{type:r}=t,i=r===`remove`?j(e.board,t.at):t.at,a=t.end??i,o=A(e.board),l=S6(e),m=e=>ce(e.x,e.z,l),h={...e.board},g=[i],_=0,v=e=>({cells:g,cost:_,error:e,board:h});if(!m(i)||!m(a))return v(`bounds`);if(r===`decor`){let n=t.decor;if(!n||!Object.hasOwn(f,n)||!Number.isInteger(t.turn)||t.turn<0||t.turn>3)return v(`empty`);if(eb(n)){if(Math.abs(a.x-i.x)+Math.abs(a.z-i.z)>31)return v(`bounds`);let e=n===`wall`||n===`fence`||n===`path`,r=Math.abs(a.z-i.z)>Math.abs(a.x-i.x);if(g=C6(i,e?r?{x:i.x,z:a.z}:{x:a.x,z:i.z}:a,t.zFirst),S2(n)&&!(g=g.filter(e=>h[P(e)]?.decor!==n)).length)return v(`same`)}for(let a of g){if(!_6(e,a))return v(`area`);if(o[P(a)])return v(`occupied`);if(re(a.x,a.z))return v(`motorway`);if(m(a)?.water)return v(`flat`);let s=me(a).findIndex(e=>m(e)?.water);if(tb(n)&&s<0)return v(`shore`);let c=n===`stop`?t.bus:void 0;if(c!==void 0&&(!Number.isInteger(c)||c<1||c>4))return v(`empty`);let l=C2(n),u=S2(n)?0:l?D.findIndex((e,t)=>w2(h,a,t,l)):c?D.findIndex((e,t)=>d4(h,a,t)):n===`pier`?[1,3,0,2][s]:g.length>1?+(g[1].x===i.x):t.turn;if(u<0)return v(`access`);if(l&&Object.values(h).some(e=>e.decor===n&&w2(h,e,e.turn,l)===w2(h,a,u,l))||c&&Object.values(h).some(e=>e.bus===c&&d4(h,e,e.turn)===d4(h,a,u)))return v(`occupied`);h[P(a)]={...l?{stopOrder:Object.values(h).reduce((e,t)=>t.decor===n?Math.max(e,t.stopOrder??0):e,0)+1}:{},...c?{bus:c,stopOrder:Object.values(h).reduce((e,t)=>t.bus===c?Math.max(e,t.stopOrder??0):e,0)+1}:{},x:a.x,z:a.z,kind:r,decor:n,turn:u,level:1,progress:0,paid:f[n]},_+=f[n]}return v(_>e.cash?`funds`:``)}if(r===`grade`&&t.sculpt){if(!Object.hasOwn(p,t.sculpt))return v(`empty`);g=[];let n=Object.assign([...l,nb(t,l)],{seed:l.seed}),r=!1;for(let a=i.x-2;a<=i.x+2;a++)for(let s=i.z-2;s<=i.z+2;s++){let c={x:a,z:s};if(!_6(e,c))return v(`area`);if(o[P(c)]||re(a,s))return v(`occupied`);if(Math.hypot(a-i.x,s-i.z)<2.4){if(g.push(c),m(c)?.water&&t.sculpt!==`lake`)return v(`flat`);Math.abs(oe(a,s,n)-oe(a,s,l))>.001&&(r=!0)}}return r?(_=p[t.sculpt],v(_>e.cash?`funds`:``)):v(`same`)}if(r===`grade`)return o[P(i)]?.plot?v(`occupied`):_6(e,i)?ce(i.x,i.z,l).y<.01?v(`already`):(_=W.grade,v(e.cash<_?`funds`:``)):v(`area`);if(r===`road`&&t.road!==void 0&&!Object.hasOwn(s,t.road))return v(`bounds`);if(!t.from&&am(r)&&e.peak<E6(e,r))return v(`locked`);if(!_6(e,i)||!_6(e,a))return v(`area`);if(e.multiLot&&am(r)&&C[r].some(e=>e>1)){let t=D.flatMap(([e,t],n)=>{let a=h[P({x:i.x+e,z:i.z+t})];return a?.kind===`road`&&(r!==`parking`||!c(a.road))?[n]:[]}),n;_=d(r,e.legacy);for(let a of t.length?t:[0])for(let s of O(i,r,a)){g=E({...i,plot:s});let c=t.length?g.some(t=>!_6(e,t))?`area`:g.some(e=>o[P(e)])?`occupied`:g.some(e=>re(e.x,e.z))?`motorway`:g.some(e=>m(e)?.water)?`flat`:g.some(e=>me(e).some(t=>{let n=h[P(t)];return n?.kind===`bridge`&&(n.axis===`z`?n.x===e.x:n.z===e.z)}))?`shore`:``:`access`;if(c)n??=v(c);else return h[P(i)]={...i,plot:s,kind:r,level:1,progress:0,turn:a,paid:_},v(_>e.cash?`funds`:``)}return n}let y=r===`road`?t.alignment:void 0;if(y&&(t.lift||t.widen||t.road&&t.road!==`street`||![`free`,`arc`,`circle`].includes(y)))return v(`bounds`);let b=r===`remove`?h[P(i)]?.circle:void 0;if(y===`circle`||b){let t=b??{x:i.x,z:i.z};if(g=[t,...tt(t).map(({x:e,z:t})=>({x:e,z:t}))],b){for(let e of g){let t=h[P(e)];if(!t?.circle||t.owner&&t.owner!==n)return v(`roadOwner`);delete h[P(e)]}_=-W.rotary*W.refund}else{if(g.some(t=>!_6(e,t)||!m(t)||m(t)?.water||pe(t)||re(t.x,t.z)||o[P(t)]?.plot))return v(`circleSpace`);let r=function(e,t,n){let r=tt(t),i=W.rotary;for(let a of[t,...r]){let r=e[P(a)];if(r){if(r.owner&&r.owner!==n)return`roadOwner`;if(r.kind!==`road`||r.span||r.trace||r.road!==`street`||r.names||a!==t&&a.x!==t.x&&a.z!==t.z)return`circleSpace`;i-=s.street.cost}}return e[P(t)]={owner:e[P(t)]?.owner,x:t.x,z:t.z,kind:`decor`,decor:`fountain`,paid:W.rotary-8*s.street.cost,level:1,progress:0,turn:0,circle:t},r.forEach((n,i)=>{let a=[P(r[(i+1)%8]),P(r[(i+7)%8])],o={x:2*n.x-t.x,z:2*n.z-t.z};i%2==0&&e[P(o)]?.kind===`road`&&!e[P(o)].circle&&(a.push(P(o)),function(e,t,n){let r=e[P(t)];r?.ports&&!r.ports.includes(P(n))&&(e[P(t)]={...r,ports:[...r.ports,P(n)]})}(e,o,n)),e[P(n)]={...n,owner:e[P(n)]?.owner,kind:`road`,road:`street`,turn:0,ports:a,level:1,progress:0,circle:t,dir:i%2||i%4==0?0:1}}),i}(h,t,n);if(typeof r!=`number`)return v(r);_=r}return function(e){return!Object.values(e).some(t=>am(t.kind)&&!E(t).some(t=>me(t).some(t=>e[P(t)]?.kind===`road`)))}(h)?v(_>e.cash?`funds`:``):v(`access`)}if(r===`road`&&t.lift){if(t.widen||![`bore`,`unbore`,`raise`,`lower`,`dismantle`].includes(t.lift))return v(`bounds`);let r=e.board[P(i)],o=ft(e.board).get(P(i))?.deck,c=t.lift===`raise`||t.lift===`bore`,l=t.lift===`bore`||t.lift===`unbore`;if(!c&&(!r?.span&&!o||l!==!!(o?.tunnel||r?.tunnel)))return v(l?`tunnelPick`:`liftPick`);let u=c?ot(i,a):o?ot(o.start,o.end):ot(i,r.span);if(!u.length)return v(`liftLength`);if(g=u,u.some(t=>!_6(e,t)))return v(`area`);if(u.some(e=>re(e.x,e.z)))return v(`motorway`);if(u.some(e=>m(e)?.water))return v(l?`tunnelWater`:`flat`);let d=function(e,t,n,r){let i=n===`bore`||n===`unbore`,a=n===`bore`?`raise`:n===`unbore`?`dismantle`:n,o=t[0],c=t.at(-1),l={...e},u=A(l),d=ft(l),f=0,p=e=>e===0||e===t.length-1,m=o.x===c.x;for(let[n,h]of t.entries()){let g=P(h),_=e[g];if(i&&!p(n)){if(a===`dismantle`)continue;if(d.has(g)||_?.span||pe(h))return`liftBusy`;if(u[g]&&(n<3||n>=t.length-3))return`tunnelMouth`;f+=W.tunnel+s.street.cost;continue}if(u[g]&&!_||_&&_.kind!==`road`)return`occupied`;if(pe(h))return`entry`;if(a===`raise`&&(_?.span||d.has(g)))return`liftBusy`;if(!p(n)&&a===`dismantle`)continue;if(a===`raise`&&!p(n)){if(f+=W.viaduct,!_){f+=s.street.cost;continue}let i=me(h).map(e=>l[P(e)]).filter(e=>e&&(e.kind===`road`||e.kind===`bridge`)&&ge(_,e)),a=i.some(e=>m?e.z!==h.z:e.x!==h.x);if(i.some(e=>m?e.x!==h.x:e.z!==h.z)||!a&&(_.dir??0)%2!==Number(m)){if(n<3||n>=t.length-3)return`liftRamp`;f+=s.street.cost;continue}if(_.owner&&_.owner!==r)return`roadOwner`;if(_.road!==`street`||_.names&&Object.keys(_.names).length)return`liftStreet`;delete e[g];continue}if(_?.owner&&_.owner!==r)return`roadOwner`;if(_&&_.road!==`street`)return`liftStreet`;let v=_?{..._}:{...h,kind:`road`,level:1,turn:0,progress:0,road:`street`,dir:+!!m,ports:[]};if(a===`raise`){if(!_){f+=s.street.cost;let r=t[n?n-1:1],i=P({x:2*h.x-r.x,z:2*h.z-r.z}),a=e[i];a?.kind===`road`&&(a.dir??0)%2===Number(m)&&(v.ports=[i],a.ports&&!a.ports.includes(g)&&(e[i]={...a,ports:[...a.ports,g]}))}let r=n?o:c;i&&(v.tunnel=!0),v.span={x:r.x,z:r.z},v.ports&&=v.ports.filter(e=>e!==P(t[n?n-1:1]))}else delete v.tunnel,delete v.span,p(n)||(f-=W.viaduct*W.refund),v.ports&&a===`lower`&&(v.ports=[...new Set([...v.ports,...[t[n-1],t[n+1]].filter(Boolean).map(P)])]);e[g]=v}return a===`dismantle`&&(f=-(t.length-2)*((i?W.tunnel:W.viaduct)+s.street.cost)*W.refund),a===`raise`&&Object.values(e).some(t=>am(t.kind)&&!E(t).some(t=>me(t).some(t=>e[P(t)]?.kind===`road`)))?`access`:f}(h,u,t.lift,n);return typeof d==`string`?v(d):(_=d,v(_>e.cash?`funds`:``))}if(r===`road`){if(y){if(!(g=function(e,t,n){let r=t.x-e.x,i=t.z-e.z,a=Math.max(Math.abs(r),Math.abs(i));if(!a||a>128)return[];let o=[{x:e.x,z:e.z,trace:{x:e.x,z:e.z}}],s=t=>{let a=n?.88*t*(1-t):0,o=e.x+r*t-i*a,s=e.z+i*t+r*a;return{x:Math.round(o),z:Math.round(s),trace:{x:o,z:s}}};if(!n){for(let e=1;e<=a;e++)o.push(s(e/a));return o}let c=o[0];for(let e=1;e<=a*16;e++){let t=s(e/(a*16)),n=o.at(-1);(Math.max(Math.abs(t.x-n.x),Math.abs(t.z-n.z))>1||I(t.trace,n.trace)>1.22)&&(et(n,c)||o.push(c)),c=t}return et(o.at(-1),t)&&o.pop(),o.push(s(1)),o}(i,a,y===`arc`)).length||new Set(g.map(P)).size!==g.length)return v(`traceLength`);if(g.some(e=>!m(e)||m(e)?.water))return v(`traceWater`);if(g.some(e=>{let t=h[P(e)];return t&&(t.kind!==`road`||t.span||pe(e)||t.road!==`street`)}))return v(`traceSpace`)}else g=C6(i,a,t.zFirst)}if(r===`road`&&t.widen){if(!t.road)return v(`roadOnly`);let r=s[t.road],i;for(let a of g){let o=P(a),l=e.board[o];if(pe(a))return v(`entry`);if(l?.kind!==`road`)return v(`roadOnly`);if(l.owner&&l.owner!==n)return v(`roadOwner`);if(i&&!ge(i,l))return v(`roadGap`);i=l;let d=s[l.road??`street`];if(c(l.road)||c(t.road))return v(`pathUpgrade`);if(r.one!==d.one)return v(`roadDirection`);let f=u(l.road??`street`,t.road);if(f===null)return v(`roadNarrow`);f&&(_+=f,h[o]={...l,road:t.road})}return v(_?_>e.cash?`funds`:``:`roadSame`)}if(r!==`remove`&&g.some(e=>o[P(e)]?.plot))return v(`occupied`);if(r===`bridge`||r===`remove`&&h[P(i)]?.kind===`bridge`){if(!m(i)?.water)return v(`river`);if(h[P(i)]?.axis===`z`){let e=i.z,t=e;for(;h[i.x+`,`+(e-1)]?.axis===`z`;)e--;for(;h[i.x+`,`+(t+1)]?.axis===`z`;)t++;g=C6({x:i.x,z:e},{x:i.x,z:t})}else g=w6(i,l);if(r===`bridge`&&[g[0].x-1,g.at(-1).x+1].some(e=>!ce(e,i.z,l)||am(h[P({x:e,z:i.z})]?.kind)))return v(`shore`)}let x=new Map;if(r===`road`&&!e.legacy)for(let e=0;e<g.length;e++){let t=g[e];if(!m(t)?.water)continue;let n=g[e-1],r=g[e+1];if(!n||!r||n.x!==r.x&&n.z!==r.z)return v(`flat`);x.set(P(t),n.x===r.x?`z`:`x`)}for(let n of g){let o=P(n),c=h[o];if(r===`remove`){if(pe(n))return v(`entry`);if(c?.span)return v(`liftBusy`);if(!c)return v(`empty`);_-=(c.kind===`road`?s[c.road??`street`].cost:c.paid??(c.kind===`decor`?0:W[c.kind]))*W.refund,delete h[o];continue}if(!_6(e,n))return v(`area`);if(re(n.x,n.z)&&(r!==`road`||Math.abs(n.z)<16))return v(`motorway`);let l=x.get(o);if(l){if(c?.kind===`bridge`&&(c.axis??`x`)===l)continue;if(c)return v(`occupied`);h[o]={...n,kind:`bridge`,axis:l,turn:0,level:1,progress:0,road:t.road??`street`,dir:l===`x`?a.x>i.x?0:2:a.z>i.z?1:3},_+=W.bridge}else{if(r!==`bridge`&&m(n)?.water)return v(`flat`);if(r!==`road`||c?.kind!==`road`){if(c)return v(`occupied`);if(am(r)&&me(n).some(e=>{let t=h[P(e)];return t?.kind===`bridge`&&(t.axis===`z`?n.x===t.x:n.z===t.z)}))return v(`shore`);if(h[o]={...n,turn:am(r)&&e.districts?he(h,n):t.turn,kind:r,level:1,progress:0},r===`road`){let r=t.road??`street`,i=g.indexOf(n),a=g[i+1]?n:g[i-1]??n,c=g[i+1]??n,l=g.length===1?t.turn%4:c.x>a.x?0:c.x<a.x?2:c.z>a.z?1:3;(e.routes||y)&&(h[o].ports=[]),h[o].round=e.routes||t.round!==!1,h[o].dir=l,h[o].road=r,_+=s[r].cost}else h[o].paid=d(r,e.legacy),_+=h[o].paid}}}let S=!1;if((e.routes||y)&&r===`road`){function t(e,t){let n=h[P(e)],r=h[P(t)];if(!(!n||!r||pe(n)&&pe(r)))for(let[e,t]of[[n,r],[r,n]])e.ports&&!e.ports.includes(P(t))&&(h[P(e)]={...e,ports:[...e.ports,P(t)],round:!0},S=!0)}for(let e=1;e<g.length;e++)t(g[e-1],g[e]);if(!y)for(let n of new Set([0,g.length-1])){let r=g[n];if(e.board[P(r)]||h[P(r)].kind!==`road`)continue;let i=g[n===0?1:n-1];for(let n of me(r)){let a=e.board[P(n)];if(a?.kind!==`road`)continue;let o=n.z===r.z?0:1;(a.dir??0)%2===o&&(!i||n.x===2*r.x-i.x&&n.z===2*r.z-i.z)&&t(r,n)}}}if(y&&g.some((e,t)=>t>0&&e.x!==g[t-1].x&&e.z!==g[t-1].z&&!h[P(e)].ports&&!h[P(g[t-1])].ports))return v(`traceSpace`);if(!_&&!S)return v(`same`);if(r===`road`&&g.length>1){let n=g[0],r=g[1],i=e.board[P(n)];i?.kind===`road`&&!pe(n)&&(!e.board[P(r)]||e.routes&&S)&&(i.ports?.filter(t=>e.board[t]?.kind===`road`).length??me(n).filter(t=>e.board[P(t)]?.kind===`road`).length)<=1&&(h[P(n)]={...h[P(n)],round:e.routes||t.round!==!1,dir:r.x>n.x?0:r.x<n.x?2:r.z>n.z?1:3})}return r===`road`&&function(e,t){for(let n of[`x`,`z`]){let r=new Set;for(let i of t){if(r.has(i))continue;let t=f3(e,i,n);t.forEach(e=>r.add(e));let a=[u3(e,t[0],n,-1),u3(e,t.at(-1),n,1)],o=new Set(a.map(e=>e?.names?.[n]).filter(Boolean));if(o.size===1)for(let r of t){let t=P(r);e[t]={...e[t],names:{...e[t].names,[n]:[...o][0]}}}}}}(h,g.filter(t=>!e.board[P(t)]&&h[P(t)].kind===`road`).map(e=>h[P(e)])),Object.values(h).some(e=>am(e.kind)&&!E(e).some(e=>me(e).some(e=>h[P(e)]?.kind===`road`)))?v(`access`):v(_>e.cash?`funds`:``)}var ib=e=>Math.max(e.purchased,(e=>W.zones.filter(t=>e>=t.people).at(-1).size)(e.peak)),ab=e=>W.zones.find(t=>t.size>ib(e));function ob(e,t,n){let r=function(e,t,n){let r=t=>({cells:t,cost:0,error:`empty`,board:e.board});if(t.batch){if(t.type!==`remove`||!t.batch.length||t.batch.length>24||t.from)return r([]);let i=t.batch.map(t=>j(e.board,t)),a=t=>Number(e.board[P(t)]?.kind===`road`);i.sort((e,t)=>a(e)-a(t));let o=e.board,s=0,c=[];for(let t of i){let a=rb({...e,board:o},{type:`remove`,at:t,turn:0},n);if(a.error)return{...a,cells:i};if(a.cells.some(e=>o[P(e)].owner&&o[P(e)].owner!==n))return r(i);c.push(...a.cells),s+=a.cost,o=a.board}return{cells:c,cost:s,board:o,error:``}}if(!t.from)return rb(e,t,n);let i=P(j(e.board,t.from)),o=e.board[i];if(!o||!am(t.type)||o.kind!==t.type||o.owner&&o.owner!==n)return r([t.at]);if(i===P(t.at))return{...r([t.at]),error:`same`};let s={...e.board};delete s[i];let c=rb({...e,board:s,cash:1/0},t);if(!c.error){let n=c.board[P(t.at)];c.board[P(t.at)]={...n,...a(o.kind)?{family:ye(o,e.seed),arrived:o.arrived}:{},...o.price?{price:o.price}:{},paid:o.paid,owner:o.owner,names:o.names,level:o.level,progress:o.progress}}return{...c,cost:0}}(e,t,n);if(e.boulevard&&n&&!C3(e,n,r.cells,t.type===`road`&&!t.widen&&!t.lift))return{...r,error:`privateLot`};if(!r.error){if(!nt(r.board))return{...r,error:`traceSpace`};let n=ft(e.board);if((n.size||t.lift)&&(!mt(r.board)||t.type===`grade`&&r.cells.some(e=>n.has(P(e)))))return{...r,error:`liftBusy`}}return r}function sb(e,t,n){let r=function(e,t,n){if(t.type===`ward`){let r=y3(e,t,n);if(!r)return e;let{patch:i,...a}=r;return{...e,...a,last:{owner:n,ward:i,cost:0,before:e.board}}}if(t.type===`rename`)return function(e,t,n){let r=e.board[P(t.at)],i=l3(t.name);if(!r||r.owner!==void 0&&r.owner!==n||i===null||!d3(e.board,r).includes(t.axis)||i===(r.names?.[t.axis]??``))return e;let a={...e.board};for(let e of f3(a,r,t.axis)){let n={...e.names};i?n[t.axis]=i:delete n[t.axis],a[P(e)]={...e,names:n}}return{...e,board:a,last:{owner:n,before:e.board,cost:0}}}(e,{...t,at:j(e.board,t.at)},n);if(t.type===`expand`){if(!e.legacy){if(!t.side||!m6.includes(t.side))return e;let r=v6(e,t.side);return!r||t.size!==r.size||e.cash<r.price?e:{...e,sides:{...g6(e),[t.side]:r.size},cash:e.cash-r.price,last:{owner:n,before:e.board,cost:r.price,sides:g6(e)}}}let r=ab(e);return!r||r.size!==t.size||e.cash<r.price?e:{...e,purchased:r.size,cash:e.cash-r.price,last:{owner:n,before:e.board,cost:r.price,purchased:e.purchased}}}if(t.type===`day`)return f6(s6(e));if(t.type===`rate`)return t.rate===e.rate?e:{...e,rate:t.rate,last:{owner:n,cost:0,before:e.board,rate:e.rate}};if(t.type===`undo`){let t=e.last;if(!t||t.owner!==n||e.cash+t.cost<0)return e;if(t.ward){let n=(e.wards??[]).filter(e=>e.id!==t.ward.id);return t.ward.old&&n.push(t.ward.old),v3(e,n)?{...e,wards:n.sort((e,t)=>e.id-t.id),last:void 0}:e}let r=t.ids?{...e.board}:{...t.before};for(let e of t.ids??[])delete r[e];Object.assign(r,t.before);for(let n in t.before)e.board[n]&&(r[n]={...r[n],level:e.board[n].level,progress:e.board[n].progress,...e.board[n].price?{price:e.board[n].price}:{}});if(t.moved){let[n,i]=t.moved,a=e.board[i];if(!a||!r[n])return e;r[n]={...r[n],level:a.level,progress:a.progress,...a.price?{price:a.price}:{}}}if(t.ids){let n={...e,sides:t.sides??e.sides,purchased:t.purchased??e.purchased},i=new Set,a=t.cuts?S6({...e,cuts:t.cuts}):S6(e),o=t.cuts&&e.cuts.at(-1);for(let s of Object.values(r)){let c=E(s);for(let r of c){let c=e.localRates&&r.x===10&&s.kind===`road`&&!s.owner&&Math.abs(r.z)<=116;if(i.has(P(r))||!c&&!pe(r)&&!_6(n,r)||o?.sculpt&&Math.abs(r.x-o.x)<=2&&Math.abs(r.z-o.z)<=2||t.before[P(s)]&&s.kind!==`bridge`&&ce(r.x,r.z,a)?.water)return e;i.add(P(r))}if(am(s.kind)&&!c.some(e=>me(e).some(e=>r[P(e)]?.kind===`road`)))return e}if(!mt(r)||!nt(r)||t.sides&&!v3(n,e.wards??[])||t.sides&&e.cuts.some(e=>!_6(n,e)))return e}return{...e,board:r,last:void 0,cuts:t.cuts??e.cuts,sides:t.sides??e.sides,purchased:t.purchased??e.purchased,rate:t.rate??e.rate,cash:e.cash+t.cost}}let{board:r,cost:i,error:o}=ob(e,t,n);if(!o&&a(t.type)&&!t.from){let n=r[P(t.at)];n.family=ye(n,(e.seed??0)^Math.imul(e.day,65537)),n.arrived=e.day}return t.type===`grade`&&!o?{...e,cash:e.cash-i,cuts:[...e.cuts,nb(t,S6(e))],last:{owner:n,cost:i,before:e.board,cuts:e.cuts}}:o?e:{...e,board:r,peak:Math.max(e.peak,o6(r,e.rate).people),cash:e.cash-i,last:{before:e.board,cost:i,owner:n}}}(e,t,n);if(r===e||e.singleUndo||t.type===`day`)return r;let i=e.history??[];if(t.type===`undo`){let e=i.map(e=>e.owner).lastIndexOf(n),t=i.filter((t,n)=>n!==e);return{...r,history:t,last:t.slice().reverse().find(e=>e.owner===n)}}if(!r.last)return r;let o={},s=new Set;for(let t in e.board)e.board[t]!==r.board[t]&&(o[t]=e.board[t],s.add(t));for(let t in r.board)e.board[t]||s.add(t);let c={...r.last,before:o,ids:[...s]};`from`in t&&t.from&&(c.moved=[P(j(e.board,t.from)),P(t.at)]);let l=[],u=new Set,d=0;for(let e=i.length-1;e>=0;e--){let t=i[e];if(t.owner===n){if(++d>=20)continue}else(t.ids?.some(e=>s.has(e))||t.sides&&c.sides||t.cuts&&c.cuts||t.purchased&&c.purchased)&&u.add(t.owner);u.has(t.owner)||l.push(t)}return{...r,last:c,history:[...l.reverse(),c]}}var cb=new vm({color:`#365461`,emissive:`#ffbe62`,emissiveIntensity:0}),lb=new Cp(.5,0),ub={orb:new Cp(.5,1),ring:new cm(.45,.05,6,20),drum:new bp(.5,.5,1,16),cone:new xp(.5,1,14),roof:new xp(.5,1,4).rotateY(Math.PI/4)},db=new vp,fb=new Map;function pb(e,t){let n=Math.ceil(e*8),r=Math.ceil(t*8),i=n*100+r;return fb.has(i)||fb.set(i,new vp(1,1,1,n,1,r)),fb.get(i)}function mb(e,t=!1,n=!1){let r=new vm({transparent:t,opacity:t?.78:1,depthTest:n||!t,depthWrite:!t}),s=r.clone();s.vertexColors=!0;let c,l=t?null:function(e){let t=[...Object.keys(W.services).filter(e=>!y(e)),...Object.keys(W.shops)],n=new lf(new ad,i3??=function(){let e=[...Object.keys(W.services).filter(e=>!y(e)),...Object.keys(W.shops)],t=document.createElement(`canvas`);t.width=1024,t.height=512;let n=t.getContext(`2d`);n.textAlign=`center`,n.textBaseline=`middle`,n.fillStyle=`#fff8de`,n.font=`bold 28px system-ui`,e.forEach((e,t)=>n.fillText(L[e].toLocaleUpperCase(`tr-TR`),t%4*256+128,Math.floor(t/4)*40+20,242)),`HOTEL`.split(``).forEach((e,t)=>n.fillText(e,32+t*48,484));let r=new mp(t);return r.colorSpace=ao,new _d({map:r,alphaTest:.3,transparent:!0,depthWrite:!1})}());e.add(n);let r=[],i=[];return{add:function(e,n,a=!1){let o=t.indexOf(e);function s(e,t,a,s,c,l,u=-1){for(let[d,f]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){let p=new U(e+(d-.5)*l*s,t+(f-.5)*c,a).applyMatrix4(n);r.push(p.x,p.y,p.z),u<0?i.push((o%4+d)*.25,1-(Math.floor(o/4)+1-f)*40/512):i.push((32+u*48+(d-.5)*36)/1024,1-(484+(.5-f)*38)/512)}}if(a)e===`mall`&&s(0,.76,1.835,.915,.218,1),e===`hospital`&&s(-.4,.57,1.314,1.03,.138,1),e===`university`&&s(0,1.31,-.036,1.36,.163,1);else{for(let e of[1,-1])s(0,.475,.383*e,.702,.11,e);if(e===`hotel`)for(let e=0;e<5;e++)s(.33,1.753-e*.275,.442,.132,.222,1,e)}},finish:function(){n.geometry.dispose(),n.geometry=new ad,n.geometry.setAttribute(`position`,new vu(r,3)),n.geometry.setAttribute(`uv`,new vu(i,2)),n.visible=r.length>0,r=[],i=[]}}}(e),u=[];return(d,f,p=!1,m=[],h=!1,g,_)=>{c&&=(e.remove(c),c.geometry.dispose(),void 0);let v=[],b=[],x=[],S=[],w=[],D=[],O={orb:D,ring:[],drum:[],cone:[],roof:[]},k=p?`#fa3841`:`#24ee84`;for(let e of f??Object.values(d)){let r=`deck`in e&&e.deck?e:d[P(e)],s=r?.deck,c=r?.axis===`z`?1:r?.kind===`decor`?r.turn:r&&am(r.kind)?r.plot?r.turn:he(d,r,r.turn):0,u=!1,f=(e,t)=>u?Math.max(0,oe(e,t,m)):ct(s,e,t,m),A=f(e.x,e.z),j=r?T(r):e,[ee,M]=r?.plot&&am(r.kind)?C[r.kind]:[1,1],te=r&&am(r.kind)?E(r).flatMap(e=>[-.49,0,.49].flatMap(t=>[-.49,0,.49].map(n=>f(e.x+t,e.z+n)))):[A],ne=Math.max(...te),re=new ws().makeRotationY(c*Math.PI/2).setPosition(j.x,r?.kind===`bridge`?0:ne,j.z),ie=(e,n,r,i,a,o,s,c,l=0,u=0)=>{if(h&&(e===`ring`||Math.max(a,o,s)<.18))return;let d=new ws().makeRotationFromEuler(new sc(l,0,u)).scale(new U(a,o,s)).setPosition(n,r,i).premultiply(re);O[e].push([d,t?k:c])},ae=(r?.kind===`road`||S2(r?.decor))&&(!!s?.tunnel||[0,-.5,.5].some(t=>[0,-.5,.5].some(n=>f(e.x+t,e.z+n)>0)));function N(e,n,i,a,o,s,c,l=0,u=0){if(h&&r&&am(r.kind)&&Math.max(a*o,o*s,a*s)<.009)return;let d=new ws().makeRotationY(u).multiply(new ws().makeRotationZ(l)).scale(new U(a,o,s)).setPosition(e,n,i);if(d.premultiply(re),!ae){!t&&r?.incident?.kind!==`neon`&&(c===`#365461`||c===`#405f6b`||c===`#547681`)?w.push([d,`#ffffff`]):S.push([d,t?k:c]);return}let p=pb(a,s),m=p.attributes.position,g=v.length/3,_=new G(t?k:c),y=new U;for(let e=0;e<m.count;e++)y.fromBufferAttribute(m,e).applyMatrix4(d),v.push(y.x,y.y-A+f(y.x,y.z),y.z),b.push(_.r,_.g,_.b);for(let e of p.index.array)x.push(e+g)}if(n&&r)r.kind===`bridge`?N(0,.066,0,1,.006,.72,`#23ea89`):St(r,d,(e,t,n,r,i,a,o,s,c)=>{(o===`#535a60`||o===`#268f94`||o===`#dbb68a`)&&N(e,.057,n,r,.005,a,o,s,c)});else if(t&&(p||r?.kind!==`road`)&&N(0,.04,0,ee-.03,.05,M-.03,k),!(!r||p&&r.kind!==`house`)){if(r.kind===`decor`&&r.decor){if(S2(r.decor)||C2(r.decor)){s4(N,r,d);continue}r.bus&&N(0,.741,0,.81,.026,.46,u4[r.bus-1]),v4(r.decor,N,ie,Math.abs(e.x*31+e.z*17))}else{if(am(r.kind)){let e=ne-Math.min(...te)+.25;N(0,-e/2,0,ee-.052,e+.046,M-.052,`#96816c`);let t=_?.get(P(r));if(t){b2(N,ee,M,t);continue}if(N(0,.008,0,ee-.027,.054,M-.027,`#d3c4ae`),r.plot&&(r.kind===`mall`||r.kind===`hospital`||r.kind===`university`)){t3(r.kind,N,ie),h||l?.add(r.kind,re,!0);continue}if(r.kind===`parking`){r.plot||re.scale(new U(.5,1,.5)),N(0,.045,0,1.91,.034,1.91,`#586571`);for(let e of[-1,1]){N(e*.91,.113,0,.07,.115,1.88,`#e6dac1`),N(e*.65,.105,-.88,.48,.1,.11,`#60954c`);for(let t=0;t<6;t++){let n=-.78+t*.315;N(e*.6,.064,n,.51,.006,.016,`#fff2ca`),t===5||t===(e===1?1:3)||t===4&&e===-1||(N(e*.6,.121,n+.155,.373,.102,.186,[`#ffc15c`,`#488ab3`,`#fff5d9`,`#d45543`,`#87c6a3`][e===1?t:4-t]),N(e*.61,.193,n+.155,.213,.064,.162,`#28475b`),N(e*.61,.23,n+.155,.144,.019,.166,`#edf4e8`))}}N(-.42,.24,.87,.034,.38,.034,`#334456`),N(-.42,.474,.87,.253,.259,.036,`#2264af`);for(let[e,t,n,r]of[[-.055,0,.03,.18],[0,.078,.126,.03],[.051,.039,.029,.09],[0,0,.126,.028]])N(-.42+e,.474+t,.892,n,r,.01,`#fffefa`);N(.32,.16,.89,.085,.22,.09,`#ffc44d`);for(let e=0;e<6;e++)N(.265-e*.09,.247,.89,.09,.032,.033,e%2?`#fff5da`:`#e15542`);continue}if(y(r.kind)){_4(r.kind,N,ie);continue}re.scale(new U(ee,1,M))}if(r.kind===`road`){if(St(r,d,N),!t&&r.road===`grove`){let t=vt(d,r),n=t.some(e=>e.x!==r.x),i=t.some(e=>e.z!==r.z);if(!(n&&i)){let t=i||!n&&(r.dir??0)%2==1;for(let n of[-1,1]){let r=t?.429*n:0,i=t?0:.429*n,a=f(e.x+r,e.z+i)-A,o=[`#59985f`,`#7da957`,`#95b653`,`#4f9270`][Math.abs(e.x*3+e.z*5+n)%4];N(r,.046,i,t?.124:.32,.075,t?.32:.124,`#789a51`),N(r,.194,i,.04,.31,.04,`#84552f`),ie(`orb`,r,a+.398,i,.303,.368,.303,o),h||ie(`orb`,r+.02,a+.508,i,.215,.202,.216,`#9bc866`)}}}if(s){let t=s.start.x===s.end.x;if(s.tunnel){lt(r)&&(u=!0,g4(N,t,(t?e.z-s.start.z:e.x-s.start.x)===1?1:-1));continue}let n=(e,n,r,i,a,o,s)=>t?N(r,n,e,o,a,i,s):N(e,n,r,i,a,o,s),i=st(s,e.x,e.z);n(0,-.065,0,1,.076,.74,`#92999c`);for(let e of[-1,1]){n(0,-.045,e*.365,1,.083,.045,`#466567`),n(0,.155,e*.347,1,.026,.032,`#f8d699`);for(let t of[-.35,0,.35])n(t,.115,e*.347,.026,.09,.026,`#53656b`)}if(!d[P(e)]&&i>.35){n(0,-.136,0,.24,.09,.67,`#b8b6aa`);for(let e of[-1,1])n(0,-i/2-.06,e*.205,.16,i-.09,.125,`#d6d3c6`),n(0,-i+.01,e*.205,.28,.09,.23,`#899494`)}}if(e.x===de.x&&e.z===de.z){for(let e of[-.43,.43])N(0,.345,e,.032,.69,.04,`#394845`);N(0,.69,0,.075,.24,.91,`#faf6dc`),N(0,.69,0,.087,.2,.86,`#126755`);for(let e of[-.2,.2])N(0,.69,e,.1,.12,.035,`#fff9df`)}}else if(r.kind===`bridge`){let t=t=>{let n=0;for(;;){let i=d[P({x:e.x+(c?0:(n+1)*t),z:e.z-(c?(n+1)*t:0)})];if(i?.kind!==`bridge`||i.axis!==r.axis)return n;n++}},n=t(-1),i=n+1+t(1),a=i===1?.2:.5;r.shared&&re.scale(new U(1,1.5,1.1));let o=r.shared?`#217a7a`:`#bc4938`,s=`#ffebbd`,l=`#384954`;N(0,.005,0,1,.09,.86,l),N(0,.052,0,1,.012,.72,`#626568`);for(let e of[-.25,.25])N(e,.061,0,.26,.006,.022,s);let u=e=>{let t=Math.min(e,i-e);return t<a?.18+.98*t/a:.4+.76*((2*e-i)/(i-2*a))**2};for(let e of[-.4,.4]){N(0,.068,e,1,.05,.1,s),N(0,.17,e,1,.032,.036,o);for(let t=0;t<10;t++){let r=t/10,i=u(n+r),a=u(n+r+.1);N(r-.45,(i+a)/2,e,Math.hypot(.1,a-i)+.01,.032,.032,o,Math.atan2(a-i,.1)),t%2==1&&N(r-.5,(i+.09)/2,e,.015,i-.09,.015,l)}}for(let e of[a,i-a]){let t=e-n-.5;if(!(Math.abs(t)>.49)){for(let e of[-.4,.4])N(t,-.16,e,.2,.38,.19,`#a7957d`),N(t,.59,e,.11,1.26,.1,o),N(t,1.24,e,.13,.05,.12,s);if(r.shared){N(t,1.32,0,.16,.08,1.02,`#edb745`);for(let e of[-1,1])N(t,1.413,.4*e,.095,.144,.095,`#fff0ac`)}for(let e of[.88,1.11])N(t,e,0,.1,.075,.8,o)}}}else if(r.kind===`park`){n3(r.kind,0,N,ie),N(0,.04,0,.96,.08,.96,`#78bc54`),N(0,.09,0,.2,.03,.94,`#f4d594`);for(let e of[-1,1]){N(.28*e,.31,-.19,.09,.5,.09,`#955632`);let n=e===1?`#f3967b`:`#499758`;for(let r of[-1,0,1]){let i=r===0?.395:.27;D.push([new ws().makeScale(i,i*1.2,i).setPosition(.28*e+r*.093,.58-Math.abs(r)*.095,-.21+r*.077).premultiply(re),t?k:n])}for(let t of[-1,1])N(.28*e+.11*t,.135,.26,.025,.11,.092,`#604534`);for(let t=0;t<3;t++)N(.28*e,.19,.21+t*.045,.31,.025,.039,`#bb7948`);N(.28*e,.264,.2,.31,.093,.022,`#965132`);for(let n=0;n<4;n++)D.push([new ws().makeScale(.083,.078,.085).setPosition(.17*e+n*e*.08,.117,.42).premultiply(re),t?k:n%2?`#ffbc44`:`#fff3db`])}}else if(cl(r.kind))c3(r.kind,N,ie,h);else if(i(r.kind)||o(r.kind)){let e=s3(r.kind,N);h||n3(r.kind,e,N,ie),[`pool`,`garden`,`fire`,`guard`,`police`,`rescue`].includes(r.kind)||!h&&r.incident?.kind!==`neon`&&r.incident?.kind!==`cooler`&&l?.add(r.kind,re)}else if(a(r.kind)){let e=r.kind,[t,n,i,a]=o3[e],o=[`flats`,`residence`,`tower`,`studio`,`loft`].includes(e),s=t>=2,c=t+(o?r.level-1:+(r.level===3||t===1&&r.level>1)),l=[`#ffe9c7`,`#a7c3ba`,`#efe3cb`,`#af7846`,`#f5e7cf`,`#a09d92`,`#c67e5f`,`#ddb792`,`#faf6e9`,`#ead4ae`,`#ae6f53`,`#b7b9aa`,`#e9e1c9`,`#8caebb`,`#bc895b`][a],u=[`#ad4932`,`#40616e`,`#89513d`,`#5c473d`,`#8e6448`,`#684e46`][a%6];if(h){let e=c*.335+.07;N(0,e/2,0,n,e,i,l);for(let e of[-1,1])for(let t=0;t<c;t++){let r=.25+t*.335;for(let t of[-1,1])N(t*n*.29,r,e*(i/2+.006),.14,.16,.02,`#405f6b`);N(e*(n/2+.005),r,0,.018,.14,i*.52,`#547681`)}if(N(0,.17,i/2+.014,.125,.27,.025,`#715043`),o)N(0,e,0,n+.07,.08,i+.07,u);else{let t=n/2+.05,r=Math.atan2(.24,t);for(let n of[-1,1])N(n*t/2,e+.12,0,Math.hypot(t,.24)+.02,.065,i+.12,u,-n*r);N(0,e+.045,0,n*.64,.12,i,l),N(-.18,e+.19,-.12,.095,.3,.105,`#aa6549`)}continue}if([`cabin`,`chalet`,`stone`].includes(e))for(let e=0;e<5*t;e++)N(0,.12+e*.064,i/2+.004,n,.014,.016,`#78553c`),N(n/2+.004,.12+e*.064,0,.016,.014,i,`#78553c`);(e===`villa`||e===`bungalow`)&&N(0,.064,-.367,.631,.015,.14,`#40b3c5`),(e===`terrace`||e===`duplex`)&&N(0,.35,i/2+.007,.046,.69,.02,`#ffead2`);let d=c*.335+.07;r3(e,d,n,i,N,ie);let f=g?.get(r)?.happy??0;if(!h&&f>=50){for(let e of[-1,1]){N(e*.31,.09,.405,.22,.09,.095,`#43865a`);for(let t=-1;t<=1;t++)N(e*.31+t*.068,.15,.405,.046,.046,.045,t===0?`#ffcc48`:`#ff7891`)}if(f>=70&&c>1){N(0,.422,i/2+.05,n*.73,.036,.145,`#fff0ca`),N(0,.532,i/2+.116,n*.73,.021,.018,`#36625c`);for(let e=-3;e<=3;e++)N(e*n*.11,.478,i/2+.116,.013,.118,.015,`#36625c`)}}N(0,.027,0,.94,.05,.91,`#c8b99b`),N(0,.075,0,n+.04,.11,i+.04,`#a08b75`),N(0,d/2+.05,0,n,d-.1,i,l);let p=`#365461`,m=`#fff3d8`;for(let e of[-1,1]){let t=e*(i/2+.009);for(let i=0;i<c;i++){let a=.25+i*.335;for(let i of[-1,1]){let c=i*n*.303;if(N(c,a,t,.154,.194,.023,m),N(c,a,t+e*.015,.126,.162,.012,p),N(c,a,t+e*.023,.012,.164,.009,m),N(c,a-.103,t,.18,.021,.08,`#d3c1a2`),(s||r.level>1)&&!o)for(let e of[-1,1])N(c+.096*e,a,t,.032,.19,.024,u);let l=e*(n/2+.005);N(l,a,i*.145,.026,.18,.13,m),N(l+.014*e,a,i*.145,.012,.15,.104,p)}if(i>0&&(N(0,a,t,.126,.2,.03,p),o||r.level===3||s)){N(0,a-.13,t+e*.045,n*.86,.034,.134,m),N(0,a-.032,t+e*.104,n*.86,.015,.015,`#47565a`);for(let r=-3;r<=3;r++)N(r*n*.138,a-.084,t+e*.104,.012,.106,.014,`#47565a`)}}N(e*(n/2-.018),d/2,i/2+.006,.026,d,.025,m),o||(N(e*.29,.116,.4,.23,.126,.112,`#488052`),N(e*.27,.187,.4,.08,.036,.07,r.level>1?`#ff9b76`:`#93b951`))}if(N(0,.211,i/2+.015,.132,.26,.037,`#74432c`),N(0,.255,i/2+.036,.079,.115,.01,`#9bc2c7`),N(0,.071,i/2+.079,.22,.061,.12,`#e2d6bf`),N(0,.357,i/2+.05,.22,.027,.125,u),o){N(0,d,0,n+.065,.045,i+.065,m),N(0,d+.035,0,n,.04,i,`#697577`),N(.18,d+.115,-.09,.257,.15,.29,l);for(let e=-1;e<2;e++)N(-.166,d+.075,e*.15,.23,.034,.123,`#304f66`)}else{let t=e===`chalet`?.85:e===`bungalow`?.28:.55,a=n/2+.062,o=a*Math.tan(t);for(let e=0;e<12;e++)N(0,d+e*o/12,0,n*(1-e/12),o/12+.006,i,l);for(let e of[-1,1])N(e*a/2,d+o/2,0,a/Math.cos(t)+.018,.052,i+.134,u,-e*t),N(e*a,d-.016,0,.032,.039,i+.133,`#66483e`);if(N(0,d+o+.019,0,.051,.042,i+.16,`#733f32`),N(-.19,d+o-.025,-.134,.09,.294,.108,`#aa6549`),N(-.19,d+o+.125,-.134,.113,.033,.14,`#66483e`),r.level>1||s)for(let e=0;e<(r.level===3?3:2);e++)N(a*.48,d+o*.52+.04,-.19+e*.195,.244,.02,.181,`#335570`,-t)}}}}}for(let t of u)e.remove(t),t.dispose();u.length=0;function A(n,i){if(!i.length)return;let a=new bf(n,i===w?cb:r,i.length);i.forEach(([e,t],n)=>{a.setMatrixAt(n,e),a.setColorAt(n,new G(t))}),a.castShadow=a.receiveShadow=!t,a.renderOrder=t?10:0,e.add(a),u.push(a)}if(v.length){let n=new ad;n.setAttribute(`position`,new vu(v,3)),n.setAttribute(`color`,new vu(b,3)),n.setIndex(x),n.computeVertexNormals(),c=new lf(n,s),c.castShadow=c.receiveShadow=!t,c.renderOrder=t?10:0,e.add(c)}l?.finish(),A(db,S),A(db,w);for(let e of Object.keys(O))A(h&&e===`orb`?lb:ub[e],O[e])}}function hb(e,t){let n=new ad,r=new lf(n,new _d({vertexColors:!0,transparent:!0,side:2,depthTest:!1,depthWrite:!1}));return r.frustumCulled=!1,r.renderOrder=t,r.visible=!1,e.add(r),{mesh:r,draw(e,t){let i=[],a=[],o=S6(e);for(let{color:e,cells:n}of t){let t=new Set(n),r=new G(e);function s(e,t,n,s,c){for(let[l,u]of[[e,n],[t,n],[e,s],[e,s],[t,n],[t,s]])i.push(l,se(l,u,o)+.026,u),a.push(r.r,r.g,r.b,c)}for(let e of n){let{x:n,z:r}=m3(e),i=n-.5,a=n+.5,o=r-.5,c=r+.5;s(i,a,o,c,.23),t.has(n-1+`,`+r)||s(i,i+.068,o,c,.95),t.has(n+1+`,`+r)||s(a-.068,a,o,c,.95),t.has(n+`,`+(r-1))||s(i,a,o,o+.068,.95),t.has(n+`,`+(r+1))||s(i,a,c-.068,c,.95)}}n.dispose(),n.setAttribute(`position`,new vu(i,3)),n.setAttribute(`color`,new vu(a,4)),r.visible=i.length>0}}}var gb=e=>({paid:Object.values(e.paid).reduce((e,t)=>e+t,0),yes:Object.values(e.votes).filter(Boolean).length,need:Math.floor(e.members.length/2)+1});function _b(e,t=`rejected`){if(!e)throw Error(t)}function vb(e,t,n){let r=ob({...e,cash:1/0,peak:1/0},{type:t,at:n,turn:0});return{...r,stamp:r.cells.map(P).join(`|`),cost:b(t)}}var yb=e=>Number.isSafeInteger(e)&&e>0;function bb(e,t){return{...e,last:void 0,history:e.history?.filter(e=>!e.ids?.some(e=>t.includes(e)))}}function xb(e,t,n){_b(Number.isSafeInteger(e.players[t].cash+n),`amount`),e.players[t].cash+=n}function Sb(e,t){for(let[n,r]of Object.entries(t.paid))xb(e,n,r);t.state=`cancelled`}function Cb(e,t,n){let r=vb(e.city,n.kind,n.at);return!r.error&&r.stamp===n.site&&r.cells.every(e=>!t.plots[P(e)])?r:null}var wb={low:{ratio:.85,shadow:0,lod:1.15,interval:32},medium:{ratio:1.25,shadow:1024,lod:.85,interval:15},high:{ratio:1.6,shadow:2048,lod:.68,interval:15}},Tb=e=>Math.floor((e+.5)/8);function Eb(e){return e>=70?2:+(e>=50)}function e8(e){if(!e)throw Error(`invalid`)}var t8=(e,t=0,n=2**53-1)=>Number.isSafeInteger(e)&&e>=t&&e<=n,n8=e=>t8(e.x,-1e6,1e6)&&t8(e.z,-1e6,1e6);function r8(e){e8(e.length<=8388608);let{format:t,version:n,title:r,city:a,camera:c}=JSON.parse(e);e8(t===`ciykent`&&n===1&&r&&l3(r)===r),e8(t8(a.seed,0,0xffffffff)&&t8(a.cash)&&t8(a.day,1)&&t8(a.peak)&&t8(a.purchased)&&typeof a.rate==`string`&&Object.hasOwn(W.rates,a.rate)),e8(typeof a.board==`object`&&!Array.isArray(a.board)&&Array.isArray(a.cuts));let l={...b6(a.seed),cash:a.cash,day:a.day,rate:a.rate,peak:a.peak,purchased:a.purchased,districts:!!a.districts,jobs:!0,production:!0,routes:!!a.routes};a.story!==void 0&&(e8(function(e,t){let n=(e,t=2**53-1)=>Number.isSafeInteger(e)&&e>=0&&e<=t,r=e=>e&&Array.isArray(e.facilities)&&e.facilities.every(e=>typeof e==`string`&&(o(e)||i(e)))&&n(e.day,t)&&n(e.people)&&n(e.mood,100)&&n(e.level,8)&&n(e.homes)&&n(e.shops)&&n(e.services);return e&&typeof e.modern==`boolean`&&n(e.level,8)&&n(e.since,t)&&n(e.shared,7)&&n(e.personal?.local??0,7)&&n(e.paid?.local??0)&&r(e.sample)&&Array.isArray(e.news)&&e.news.length>0&&e.news.length<=6&&Array.isArray(e.log)&&e.log.length<=21&&e.log.every(r)&&e.news.every(r)}(a.story,a.day)),l.story=p6(a.story));for(let e of[`west`,`east`,`north`,`south`])e8(t8(a.sides[e],14,1e6)),l.sides[e]=a.sides[e];a.wards!==void 0&&(e8(Array.isArray(a.wards)&&v3(l,a.wards)),l.wards=a.wards.map(({id:e,name:t,color:n,cells:r})=>({id:e,name:t,color:n,cells:r,owner:`local`})),l.wardSerial=l.wards.reduce((e,t)=>Math.max(e,t.id),0)),l.cuts=a.cuts.map(e=>(e8(n8(e)&&_6(l,e)),e.sculpt===void 0?{x:e.x,z:e.z}:(e8(typeof e.sculpt==`string`&&Object.hasOwn(p,e.sculpt)&&typeof e.target==`number`&&e.target>=0&&e.target<=4),{x:e.x,z:e.z,sculpt:e.sculpt,target:e.target})));let u=new Set;l.board={};for(let[e,t]of Object.entries(a.board)){if(e8(n8(t)&&P(t)===e&&typeof t.kind==`string`&&(am(t.kind)||t.kind===`decor`&&typeof t.decor==`string`&&Object.hasOwn(f,t.decor)&&t.paid===f[t.decor]||t.kind===`road`||t.kind===`bridge`)),e8((t.stopOrder===void 0||t8(t.stopOrder,1,1e9))&&(t.bus===void 0||t.decor===`stop`&&t8(t.bus,1,4))&&t8(t.turn,0,3)&&(t.family===void 0||t8(t.family,0,0xffffffff))&&(t.arrived===void 0||t8(t.arrived))&&t8(t.level,1,3)&&t8(t.progress)&&t.owner===void 0),e8(t.paid===void 0||t8(t.paid,0,1e6)),e8(t.road===void 0||typeof t.road==`string`&&Object.hasOwn(s,t.road)),e8(t.dir===void 0||t8(t.dir,0,3)),e8(t.axis===void 0||t.axis===`x`||t.axis===`z`),e8(t.round===void 0||typeof t.round==`boolean`),e8(t.ports===void 0||Array.isArray(t.ports)&&t.ports.length<=8&&t.ports.every(e=>typeof e==`string`&&/^-?\d+,-?\d+$/.test(e))),t.names!==void 0&&e8(!Array.isArray(t.names)&&typeof t.names==`object`&&Object.entries(t.names).every(([e,t])=>[`x`,`z`,`place`].includes(e)&&l3(t)===t&&!!t)),t.plot!==void 0){e8(am(t.kind)&&n8(t.plot));let[n,r]=C[t.kind],i=t.plot;e8(i.w===n&&i.d===r||i.d===n&&i.w===r),e8(E(t).some(t=>P(t)===e))}for(let e of E(t))e8(!u.has(P(e))&&(pe(e)?t.kind===`road`:_6(l,e))),u.add(P(e));e8(t.span===void 0||!!t.span&&n8(t.span)&&_6(l,t.span)),l.board[e]=t}e8(mt(l.board)&&nt(l.board));for(let e in fe())e8(l.board[e]?.kind===`road`);return e8([c.x,c.z,c.angle,c.scale].every(Number.isFinite)&&Math.abs(c.x)<=0xf42a4&&Math.abs(c.z)<=0xf42a4&&c.scale>=.65&&c.scale<=3),{title:r,city:l,camera:{...le,x:c.x,z:c.z,angle:c.angle,scale:c.scale}}}function i8(){try{let e=JSON.parse(localStorage.getItem(`history50`)??`[]`);return Array.isArray(e)?e.filter(e=>e?.save?.city?.board).slice(0,5):[]}catch{return[]}}function a8(e){let t=i8(),n=JSON.stringify(e);if(t[0]&&JSON.stringify(t[0].save)===n)return;let r=[{time:Date.now(),save:e},...t].slice(0,5);for(;r.length;)try{localStorage.setItem(`history50`,JSON.stringify(r));return}catch{r.pop()}throw Error(`storage`)}function o8(e){let t=document.createElement(`a`);t.href=URL.createObjectURL(new Blob([function(e){let{contributors:t,attempts:n,nextAttempt:r,competition:i,localRates:a,history:o,last:s,singleUndo:c,...l}=e.city,u=Object.fromEntries(Object.entries(l.board).map(([e,{incident:t,price:n,owner:r,contracts:i,...a}])=>[e,a]));return JSON.stringify({format:`ciykent`,version:1,title:e.title,city:{...l,...l.boulevard&&l.sides?{boulevard:void 0,sides:{...l.sides,west:Math.max(14,l.sides.west),north:Math.max(116,l.sides.north),south:Math.max(116,l.sides.south)}}:{},story:l.story?p6(l.story):void 0,wards:l.wards?.map(({owner:e,...t})=>t),seed:l.seed??0,board:u},camera:{...e.camera,selected:null}})}(e)],{type:`application/json`})),t.download=`Ciykent-`+e.city.day+`-`+Date.now()+`.json`,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),3e4)}function s8(e,t=!1){let n=JSON.stringify(e),r=i8();for(;;)try{localStorage.setItem(`solo45`,n);return}catch{if(r.length<=+!!t)throw Error(`storage`);r.pop(),localStorage.setItem(`history50`,JSON.stringify(r))}}var c8=e=>e.trim().toLocaleLowerCase(`tr`).normalize(`NFD`).replace(/\p{M}/gu,``).replaceAll(`ı`,`i`);function l8(e){try{let t=JSON.parse(localStorage.getItem(e)??`[]`);return Array.isArray(t)?t.filter(e=>typeof e==`string`&&am(e)):[]}catch{return[]}}function u8(e,t,n,r){let a=n.houses.get(t),s=n.active.has(P(t)),c=`#176649`,l=`#ad3e35`,u=`#315995`,d=(e,t)=>({text:e,color:t}),f=e=>e?d(`✓`,c):d(`×`,l);switch(e){case`road`:return f(s);case`health`:case`education`:case`trade`:{let n=t=>e===`trade`?o(t):a3[e].includes(t);return n(t.kind)?s?d(`◆`,u):f(!1):Object.hasOwn(W.homes,t.kind)?f(!!a&&[...a.covered].some(n)):void 0}case`money`:{let e=s?n.commerce?.records.get(t)?.income??(i(t.kind)?-W.services[t.kind].fee+(n.support.get(t)?.credit??0):o(t.kind)?W.shops[t.kind].tax*W.rates[r].factor:a?.tax??0):0;return d(String(Math.round(e)),e<0?l:e>0?c:u)}case`happy`:case`people`:return Object.hasOwn(W.homes,t.kind)?a?e===`people`?d(String(a.residents),a.residents>=10?u:c):d(`%`+a.happy,a.happy>=70?c:a.happy>=45?`#96560c`:l):f(!1):void 0}}var d8=e=>e===`bridge`?R.bridge:L[e];function f8(e,t){try{return JSON.parse(localStorage.getItem(e)??`null`)??t}catch{return t}}function p8(){let e=f8(`visits`,[]),t=localStorage.getItem(`recentCity`);return t&&!e.some(e=>e.code===t)&&e.push({code:t,title:fn.recent}),e}function m8(e,t){let n=p8().filter(t=>t.code!==e);localStorage.setItem(`visits`,JSON.stringify([{code:e,title:t},...n])),localStorage.setItem(`recentCity`,e)}function h8(e,t=`invalid`){if(!e)throw Error(t)}function g8(e){let t=l3(e);return h8(t&&t.length<=24,`name`),t}function _8(e,t,n,r){return{title:g8(e),host:t,players:{[t]:{name:g8(n),cash:W.cash,seq:0}},city:structuredClone(y6),rev:0,clock:r,log:[]}}function v8(e,t){return{...e.city,cash:e.players[t].cash,last:e.city.history?.slice().reverse().find(e=>e.owner===t)??(e.city.last?.owner===t?e.city.last:void 0)}}function y8(e){let t=o6(e.board,e.rate).active;return Object.values(e.board).some(e=>e.kind===`fund`&&t.has(P(e)))}function b8(e){return h8(e&&Number.isInteger(e.x)&&Number.isInteger(e.z)&&Number.isSafeInteger(e.x)&&Number.isSafeInteger(e.z)),{x:e.x,z:e.z}}function x8(e,t,n,r,a){if(h8(n&&typeof n.type==`string`),n.type===`join`){if(!Object.hasOwn(e.players,t)){h8(Object.keys(e.players).length<W.playerLimit,`full`);let r=g8(n.name);h8(!Object.values(e.players).some(e=>e.name.toLocaleLowerCase(`tr`)===r.toLocaleLowerCase(`tr`)),`taken`),e.players[t]={name:r,cash:e.city.legacy?W.legacyCash:W.cash,seq:0}}}else h8(Object.hasOwn(e.players,t),`member`);let s=e.players[t];n.type!==`tick`&&n.type!==`join`&&h8(Number.isSafeInteger(a)&&a===s.seq+1,`stale`);let c=n.type===`join`,l=W.daySeconds*1e3;if(r-e.clock>=l){for(let[t,n]of Object.entries(e.players))n.cash=Math.max(0,n.cash+o6(e.city.board,e.city.rate,t,!1,e.city.seed!==void 0,!!e.city.districts,!!e.city.legacyRadius,!!e.city.jobs,!!e.city.production,e.city.localRates,!!e.city.competition).net);if(e.city=f6({...s6(e.city),cash:0},Object.keys(e.players),!1),e.city.story)for(let[t,n]of Object.entries(e.players))n.cash+=e.city.story.paid[t]??0;e.rev++,e.clock=r-e.clock>=2*l?r:e.clock+l,c=!0}if(n.type===`tick`||n.type===`join`)return c;if(n.type===`attempt`||n.type===`repair`){let i=e.city,a=e.players[t],s=P(n.at),c=i.board[s];if(!c||!i.competition||!o(c.kind))throw Error(`rejected`);if(n.type===`repair`){let r=c.incident;if(!r||r.kind!==`blaze`||r.until!==n.until||c.owner!==t)throw Error(`owner`);if(a.cash<r.repair)throw Error(`funds`);a.cash-=r.repair;let{incident:o,...l}=c;e.city={...i,board:{...i.board,[s]:l}}}else{let o=an(i,t,c,n.kind);if(!o||o.block||n.detection!==o.detection||n.chance!==o.action.chance||n.fee!==o.action.fee||n.target!==c.owner||n.store!==c.kind)throw Error(`rejected`);if(a.cash<n.fee)throw Error(`funds`);let l=(i.seed??0)^Math.imul(a.seq+1,13537),u=M(r,c.x*53+c.z,l)*100<n.chance,f=M(r,c.z,l^7451)*100<o.detection,p={day:i.day,at:{x:c.x,z:c.z},target:n.target,actor:t,kind:n.kind,success:u,caught:f,fee:n.fee,chance:n.chance},m={kind:n.kind,until:i.day+(n.kind===`health`?3:n.kind===`party`||n.kind===`blaze`?2:1),...n.kind===`festival`?{beneficiary:t}:{},repair:n.kind===`blaze`?Math.ceil(d(c.kind,!1)*.4):0};a.cash-=n.fee,e.city={...i,board:u?{...i.board,[s]:{...c,incident:m}}:i.board,nextAttempt:{...i.nextAttempt,[t]:i.day+7},attempts:[...i.attempts??[],p].slice(-50)}}e.rev++}else if(n.type===`pricing`){let r=P(b8(n.at)),i=e.city.board[r];h8(e.city.competition&&i&&i.owner===t&&o(i.kind),`owner`),h8(typeof n.price==`string`&&Object.hasOwn(W.rates,n.price)),e.city={...e.city,board:{...e.city.board,[r]:{...i,price:n.price}}},e.rev++}else if(n.type===`grow`){let r=function(e,t,n,r){let i=w3(e,t);if(!i||!e.sides||n!==i.tier||r!==i.price)return;let a={...e.sides};for(let e of i.cells)a[i.side]=Math.max(a[i.side],Math.abs(e.x));let o=e.wards.map(e=>e.owner===t?{...e,cells:e.cells.concat(i.cells.map(P))}:e),s={...e,sides:a,wards:o};if(v3(s,o)){if(i.pass){let t=i.z;s.board={...e.board};let n=P({x:20,z:t}),r=P({x:21,z:t}),a=e.board[n];a?.kind===`road`&&a.ports&&!a.ports.includes(r)&&(s.board[n]={...a,ports:[...a.ports,r]});for(let e of[21,27]){let n=P({x:e,z:t});if(s.board[n])return;s.board[n]={kind:`road`,turn:0,progress:0,level:1,road:`street`,x:e,z:t,tunnel:!0,span:{x:48-e,z:t}}}}return s}}(e.city,t,n.tier,n.price);h8(r,`rejected`),h8(s.cash>=n.price,`funds`),s.cash-=n.price,e.city=r,e.rev++}else if(n.type===`settle`){let r=function(e,t,n,r){let i=x3[n];if(!e.boulevard||!Number.isInteger(n)||!i||typeof r!=`string`||e.wards?.some(e=>e.owner===t))return;let a=y3(e,{type:`ward`,mode:`create`,id:0,name:r,...i},t);if(a)return{...e,wards:a.wards,wardSerial:a.wardSerial}}(e.city,t,n.slot,n.name);h8(r,`rejected`),e.city=r,e.rev++}else if(n.type===`civic`)e.city.boulevard&&h8(n.op!==`claim`&&(n.op!==`offer`||n.mode===`access`),`owner`),function(e,t,n){let r=structuredClone(e.council??{serial:0,projects:[],notes:[],plots:{},deals:[]}),a=e.players[t];if(`at`in n){let o=function(e,t){return _b(t&&Number.isSafeInteger(t.x)&&Number.isSafeInteger(t.z)&&_6(e,t)),{x:t.x,z:t.z}}(e.city,n.at),s=P(o),c=e.city.board[s];if(n.op===`note`){let e=l3(n.text);_b(e!==null),r.notes=r.notes.filter(e=>e.uid!==t||P(e.at)!==s),e&&(_b(r.notes.filter(e=>e.uid===t).length<12),r.notes.push({uid:t,at:o,text:e}))}else if(n.op===`claim`)_b(!r.plots[s]&&!A(e.city.board)[s]&&!re(o.x,o.z)&&!pe(o)&&!ce(o.x,o.z,S6(e.city))?.water),_b(!r.projects.some(e=>e.state===`open`&&e.site.split(`|`).includes(s))),_b(a.cash>=100,`amount`),a.cash-=100,r.plots[s]=t;else if(n.op===`offer`)_b(typeof n.buyer==`string`&&n.buyer!==t&&Object.hasOwn(e.players,n.buyer)&&yb(n.amount)),_b(!r.deals.some(e=>e.state===`open`&&P(e.at)===s)),n.mode===`land`?_b(r.plots[s]===t&&!A(e.city.board)[s],`owner`):(_b(c&&c.owner===t&&am(c.kind),`owner`),n.mode===`access`?_b(i(c.kind)&&c.kind!==`fund`&&!c.contracts?.includes(n.buyer)&&ve(e.city.board).has(s)):_b(n.mode===`sale`&&!c.contracts?.length)),r.deals.push({id:++r.serial,mode:n.mode,seller:t,buyer:n.buyer,at:o,amount:n.amount,state:`open`,title:c?.kind??``});else{_b(n.op===`propose`&&y(n.kind)&&!r.projects.some(e=>e.state===`open`));let i=vb(e.city,n.kind,o);e.city.boulevard&&_b(C3(e.city,t,i.cells),`owner`),_b(!i.error&&i.cells.every(e=>!r.plots[P(e)])),r.projects.push({id:++r.serial,kind:n.kind,at:o,site:i.stamp,author:t,members:Object.keys(e.players),votes:{[t]:!0},paid:{},state:`open`})}}else if(n.op===`release`){let i=r.deals.find(e=>e.id===n.id&&e.state===`done`&&e.mode===`access`&&e.buyer===t);_b(i);let a=P(i.at),o=e.city.board[a];_b(o?.contracts?.includes(t)),e.city={...bb(e.city,[a]),board:{...e.city.board,[a]:{...o,contracts:o.contracts.filter(e=>e!==t)}}},i.state=`released`}else if(n.op===`accept`||n.op===`decline`){let i=r.deals.find(e=>e.id===n.id&&e.state===`open`);if(_b(i&&(t===i.buyer||t===i.seller),`owner`),n.op===`decline`)i.state=`cancelled`;else{_b(t===i.buyer,`owner`),_b(a.cash>=i.amount,`amount`);let n=P(i.at),o=e.city.board[n];if(i.mode===`land`)_b(!A(e.city.board)[n]&&r.plots[n]===i.seller),r.plots[n]=t;else{_b(o?.owner===i.seller&&o.kind===i.title),i.mode===`access`&&_b(ve(e.city.board).has(n)&&!o.contracts?.includes(t));let a=i.mode===`sale`?{...o,owner:t}:{...o,contracts:[...o.contracts??[],t]};if(i.mode===`sale`)for(let e of E(o))r.plots[P(e)]===i.seller&&(r.plots[P(e)]=t);e.city={...bb(e.city,[n]),board:{...e.city.board,[n]:a}}}xb(e,i.seller,i.amount),a.cash-=i.amount,i.state=`done`}}else{let i=r.projects.find(e=>e.id===n.id&&e.state===`open`);_b(i);let{yes:o,need:s,paid:c}=gb(i);if(n.op===`cancel`)_b(t===i.author||t===e.host,`owner`),Sb(e,i);else if(n.op===`vote`)_b(i.members.includes(t)&&typeof n.yes==`boolean`&&o<s),i.votes[t]=n.yes,Object.values(i.votes).filter(e=>!e).length>i.members.length-s&&Sb(e,i);else if(n.op===`withdraw`)_b(i.paid[t]>0),xb(e,t,i.paid[t]),delete i.paid[t];else{_b(n.op===`give`&&o>=s),_b(yb(n.amount)&&n.amount<=a.cash&&c+n.amount<=b(i.kind),`amount`);let l=Cb(e,r,i);if(_b(l),a.cash-=n.amount,i.paid[t]=(i.paid[t]??0)+n.amount,c+n.amount===b(i.kind)){let t=i.kind===`bridge`?l.cells.map(P):[P(i.at)];for(let e of t)l.board[e]={...l.board[e],shared:!0,paid:0};e.city={...bb(e.city,t),board:l.board},i.state=`built`,e.city={...e.city,contributors:[...new Set([...e.city.contributors??[],...Object.keys(i.paid)])]}}}}e.council=r,e.rev++}(e,t,n);else if(n.type===`chat`)h8(typeof n.text==`string`&&n.text.trim()&&n.text.length<=240,`invalid`),e.log.push({uid:t,text:n.text.trim()});else if(n.type===`pay`)h8(y8(e.city),`fund`),h8(typeof n.to==`string`&&n.to!==t&&Object.hasOwn(e.players,n.to)&&Number.isSafeInteger(n.amount)&&n.amount>0&&n.amount<=s.cash&&Number.isSafeInteger(e.players[n.to].cash+n.amount),`amount`),s.cash-=n.amount,e.players[n.to].cash+=n.amount,e.log.push({uid:t,text:``,to:n.to,amount:n.amount});else if(n.type===`play`){let r=t,i=n.cmd,a=v8(e,r),o;switch(a.localRates&&(a.rate=a.localRates[r]??a.rate),h8(i&&typeof i.type==`string`&&i.type!==`day`),h8(!y(i.type)||i.type===`bridge`,`rejected`),a.boulevard&&h8(i.type!==`ward`&&i.type!==`expand`,`owner`),i.type){case`ward`:o=i;break;case`undo`:h8(a.last,`owner`),o={type:`undo`};break;case`rate`:h8(a.localRates?a.wards?.some(e=>e.owner===r):r===e.host,`host`),h8(Object.hasOwn(W.rates,i.rate)),o={type:`rate`,rate:i.rate};break;case`expand`:o={type:`expand`,size:i.size,side:i.side};break;case`rename`:case`remove`:{if(i.type===`remove`&&i.batch){h8(!a.singleUndo&&Array.isArray(i.batch)&&i.batch.length>0&&i.batch.length<=24);let e=i.batch.map(e=>j(a.board,b8(e)));for(let t of e)h8(a.board[P(t)]?.owner===r,`owner`);o={type:`remove`,at:e[0],batch:e,turn:0};break}let e=j(a.board,b8(i.at));h8(a.board[P(e)]?.owner===r,`owner`),o=i.type===`rename`?{type:`rename`,at:e,name:i.name,axis:i.axis}:{type:`remove`,at:e,turn:0};break}default:h8(am(i.type)||[`road`,`bridge`,`grade`,`decor`].includes(i.type)),h8(Number.isInteger(i.turn)&&i.turn>=0&&i.turn<4),h8(i.road===void 0||typeof i.road==`string`),i.type===`decor`&&h8(typeof i.decor==`string`&&Object.hasOwn(f,i.decor)),i.sculpt!==void 0&&h8(i.type===`grade`&&typeof i.sculpt==`string`&&Object.hasOwn(p,i.sculpt)),i.from&&(h8(!a.singleUndo&&am(i.type)),h8(a.board[P(j(a.board,b8(i.from)))]?.owner===r,`owner`)),o={bus:i.type===`decor`&&i.decor===`stop`?i.bus:void 0,decor:i.type===`decor`?i.decor:void 0,sculpt:i.sculpt,from:i.from?b8(i.from):void 0,type:i.type,at:b8(i.at),end:i.end?b8(i.end):void 0,turn:i.turn,lift:i.type===`road`?i.lift:void 0,alignment:i.type===`road`?i.alignment:void 0,widen:i.type===`road`&&i.widen===!0,road:i.road,zFirst:!!i.zFirst,round:i.round!==!1}}e.strictLedger&&o.type===`road`&&o.end&&h8(Math.abs(o.at.x-o.end.x)+Math.abs(o.at.z-o.end.z)<=4096,`rejected`);let s=sb(a,o,r);if(h8(Number.isSafeInteger(s.cash)&&s.cash>=0,`funds`),h8(s!==a,`rejected`),o.type!==`undo`){for(let[e,t]of Object.entries(s.board))a.board[e]||(s.board[e]={...t,owner:r});for(let[e,t]of Object.entries(a.board))if(s.board[e]||h8(t.owner===r,`owner`),t.owner!==r&&s.board[e]!==t){let n=s.board[e]?.ports;s.board[e]=t.ports&&n&&n!==t.ports?{...t,ports:n}:t}}if(e.protectLinks&&a.board!==s.board){let e=ve(a.board),t=ve(s.board);for(let n of e){let e=a.board[n];am(e.kind)&&(e.shared||e.owner!==r)&&h8(t.has(n),`lastLink`)}}a.localRates&&(s.rate!==a.rate&&(s.localRates={...a.localRates,[r]:s.rate}),s.rate=e.city.rate);for(let[e,t]of Object.entries(a.board))t.incident&&h8(s.board[e]?.incident===t.incident,`incident`);(function(e,t,n,r){if(!e.council)return;let i=e.council,a=A(n.board),o=ft(n.board);for(let[s,c]of Object.entries(i.plots)){let i=a[s];o.has(s)&&!ft(e.city.board).has(s)&&_b(c===t,`owner`),i&&!e.city.board[P(i)]&&_b(c===t,`owner`);let[l,u]=s.split(`,`).map(Number);_b(_6(n,{x:l,z:u})&&!ce(l,u,S6(n))?.water),r.type===`grade`&&Math.abs(r.at.x-l)<=2&&Math.abs(r.at.z-u)<=2&&_b(c===t,`owner`)}for(let t of i.projects)t.state===`open`&&_b(Cb({...e,city:n},i,t));for(let e of i.deals)if(e.state===`open`){let t=P(e.at);e.mode===`land`?_b(!a[t]):_b(n.board[t]?.owner===e.seller&&n.board[t]?.kind===e.title)}for(let[t,r]of Object.entries(e.city.board))(r.shared||r.contracts?.length)&&_b(n.board[t]?.kind===r.kind&&n.board[t]?.contracts===r.contracts&&n.board[t]?.shared===r.shared,`owner`)})(e,r,s,o),e.players[r].cash=s.cash,e.city={...s,board:{...s.board},cash:0},e.rev++}else throw Error(`invalid`);return s.seq++,e.log=e.log.slice(-50),!0}var S8=`modulepreload`,C8={},w8={},T8=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},E8=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e,t){return new URL(e,t).href}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return T8(C8,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?w8[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:S8,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete w8[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(w8[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},ex=20.5,tx=(e,t,n=.045)=>new U(e,n,t),nx=ex+2.7,rx=nx+1.2;function ix(e,t){let n=e?[tx(rx+.24,10),tx(rx+.24,9),tx(rx+.72,6),tx(rx+1,4),tx(rx+.75,2.6,.24),tx(rx+.05,1.65,.54),tx(nx,.78,.65),tx(ex+2.08,-.5,.58),tx(ex+1.45,-.8,.34),tx(ex+.55,-.84,.07),tx(ex,-.84)]:[tx(nx-.24,-10),tx(nx-.24,-9),tx(nx-.74,-6),tx(nx-.84,-4),tx(nx-1.02,-2.5),tx(ex+1.15,-1.46),tx(ex+.55,-1.16),tx(ex,-1.16)];if(!t){n.reverse();for(let t of n)t.z=-1-t.z,e&&(t.y=.045+(t.y-.045)*1.95)}return new im(n)}var ax=[new r(tx(nx,-96),tx(nx,96)),new r(tx(rx,96),tx(rx,-96)),ix(!1,!0),ix(!1,!1),ix(!0,!0),ix(!0,!1)];function ox(e,t){let n=ax[e].getPointAt(t);return e>=2?n.y+=.002:n.y+=.68*Math.min(1,Math.max(0,(Math.abs(n.z)-11)/4)),n}function sx(e,t,n,r){let i=[],a=t=>E(t).flatMap(t=>me(t).map(t=>e[P(t)]).filter(e=>e?.kind===`road`)),o=Object.values(e).filter(e=>t.active.has(P(e))||e.decor===`bench`||e.decor===`square`||e.decor===`stop`),s=o.filter(e=>e.decor===`stop`),c=o.filter(e=>e.kind===`park`||e.kind===`cafe`||e.decor===`bench`||e.decor===`square`);function l(t,n,r,o=1,s,c){if(!n.length||!t.length)return;let l=new Set(n.flatMap(t=>t.bus?[d4(e,t,t.turn)].filter(e=>!!e):a(t))),u=new Map,d=[...t];for(let e of d)u.set(e,null);for(let t=0;t<d.length&&t<768;t++){let a=d[t];if(l.has(a)){let t=[];for(let e=a;e;e=u.get(e)??null)t.unshift(e);if(t.length===1){if(r===`truck`)return;let n=vt(e,a)[0];if(!n)return;t.push(n,a)}i.push({path:t,kind:r,side:o,house:s,rider:c,station:r===`stop`?n.find(t=>t.bus&&d4(e,t,t.turn)===a):void 0});return}for(let t of(r===`truck`?bt:vt)(e,a))u.has(t)||(u.set(t,a),d.push(t))}}let u=0,d=t.houses.size,f=d?(n-1)*12%d:0,p=e[`20,-1`];for(let[e,m]of t.houses){if(e.arrived===n&&p&&i.length<48&&l([p],[e],`truck`,1,e),(u+++d-f)%d>=12)continue;let h=a(e),g=t.labor.jobs.get(e)??[];g.length&&l(h,[g[0]],`worker`);let _=Te(e,r,g,m.covered).find(e=>e.attends);_&&l(h,o.filter(e=>e.kind===_.school),`student`,-1),l(h,s,`stop`,-1,void 0,P(e)),l(h,c,`social`,u%2?1:-1)}return i}var cx=new Map,lx=[[50,57,61,66,69,73],[45,57,64,68,71,76],[47,54,62,66,69,74],[43,55,59,62,66,71],[42,54,57,62,66,69],[43,55,59,62,69,74],[45,52,59,62,64,69],[50,57,61,64,66,69]];function ux(e,t,n,r,i,a){let o=t+7.5,s=n+7.5,c=new om(16,16,64,64).rotateX(-Math.PI/2).translate(o,0,s),l=new hu(new Float32Array(c.attributes.position.count*3),3);c.setAttribute(`color`,l);let u=new lf(c,new vm({map:i,vertexColors:!0,roughness:1}));u.receiveShadow=!0,e.add(u);let d=new om(16,16,48,48).rotateX(-Math.PI/2).translate(o,0,s),f=[];for(let e=0;e<d.attributes.position.count;e++){let t=d.attributes.position.getX(e),n=d.attributes.position.getZ(e),i=Math.min(1,N(t,n,r)*.68),a=new G(`#1c829a`).lerp(new G(`#7adacc`),i**2).multiplyScalar(.97+.05*Math.sin(t*7+n*16));f.push(a.r,a.g,a.b)}d.setAttribute(`color`,new vu(f,3));let p=new lf(d,new vm({vertexColors:!0,roughness:.27}));p.position.y=-.12,p.receiveShadow=!0,e.add(p);let m=new fp(new ad,new ep({color:0xfffce0,transparent:!0,opacity:.24}));e.add(m);let h={trunk:new bp(.034,.068,1,6),pine:new xp(.48,1,9),ball:new Cp(.5),rock:new Cp(.5),wave:new vp,tuft:new xp(.5,1,4)},g=new vm({roughness:1}),_=[],v;return{clearLots:function(r,i){if(v!==i){v=i;let e=c.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),r=e.getZ(t),o=oe(n,r,i);e.setY(t,o);let s=Math.sin(n*1.6+r*.8)*.14+Math.sin(r*2-n*.33)*.09+Math.cos(n*9+r*4)*.025+Math.sin(38*n+25*r)*.055,c=N(n,r,i),u=new G(`#78af63`).lerp(new G(`#bed67a`),.48+s*1.6).lerp(new G(`#8f9e53`),Math.max(o,0)*.34).lerp(new G(`#d6b781`),Math.max(0,Math.min(1,(1.99+s-c)*2.6)));a===3?u.lerp(new G(`#d3e3ef`),.84):a===2?u.lerp(new G(`#d7a05c`),.44):a===1&&u.lerp(new G(`#9fb850`),.26),l.setXYZ(t,u.r,u.g,u.b)}e.needsUpdate=l.needsUpdate=!0,c.computeVertexNormals(),c.computeBoundingSphere();let t=[],n=(e,n)=>t.push(e,se(e,n,i)+.018,n);for(let e=-8;e<8;e++)for(let t=-8;t<8;t+=.25){for(let r of[t,t+.25])n(o+e,s+r);for(let r of[t,t+.25])n(o+r,s+e)}m.geometry.dispose(),m.geometry=new ad().setAttribute(`position`,new vu(t,3))}for(let t of _)e.remove(t),t.dispose();_.length=0;let u=new Map,d=1267,f=()=>(d=d*16807%0x7fffffff)/0x7fffffff;for(let e=t;e<t+16;e++)for(let t=n;t<n+16;t++){d=1+Math.floor(M(e,t,i.seed??1267)*0x7ffffffd);let n=re(e,t)||r.has(e+`,`+t)||e>=13&&e<=15&&t===1,o=e+f()*.43-.215,s=t+f()*.43-.215,c=oe(o,s,i);function l(e,t,r,i,a,o,s,c){let l=f()*6,d=.9+.2*f();n&&e!==`wave`||(u.has(e)||u.set(e,[]),u.get(e).push([new ws().makeRotationY(e===`wave`?0:l).scale(new U(a,o,s)).setPosition(t,r,i),new G(c).multiplyScalar(d)]))}if(c<-.12){for(let e=0;e<3;e++)l(`wave`,o+f()*.55-.3,-.114,s+f()*.6-.3,.08+f()*.27,.005,.009,`#ace8dc`);continue}if(N(o,s,i)<2.04){for(let e=0;e<4;e++){let t=o+f()*.36-.18,n=s+f()*.46-.23;l(`rock`,t,oe(t,n,i),n,.11+f()*.25,.08+f()*.2,.18+f()*.17,e%2?`#989582`:`#c1ae90`)}continue}let p=Math.sin(o*.86+s*.45)+Math.cos(s*1.05-o*.67);if(f()<(p>.54?.67:.075)&&Math.hypot(e,t)>2.5){let e=.67+f()*.64;if(l(`trunk`,o,c+.32*e,s,e,.85*e,e,`#76523b`),f()<.54)for(let t=0;t<5;t++){let n=(.91-t*.126)*e;l(`pine`,o,c+(.63+t*.225)*e,s,n,(.8-t*.052)*e,n,a===3&&t>=2?`#c2dce2`:[`#245744`,`#296745`,`#327750`,`#458950`,`#61a05a`][t])}else{let t=[[`#85af51`,`#8abc5b`,`#ffadbb`,`#b1bc48`,`#f4baba`,`#629b49`],[`#508a43`,`#629d47`,`#3c8741`,`#9bbd38`,`#539245`,`#82aa46`],[`#ba4e26`,`#ed9d34`,`#dc7033`,`#cd5033`,`#eaaa44`,`#ac4628`],[`#bcd6e1`,`#d8ebfa`,`#a8c7c9`,`#bedadf`,`#adcbd2`,`#d7e7e9`]][a][Math.floor(f()*6)];for(let n=0;n<6;n++){let r=n*1.257,i=n===5?0:.244*e;l(`ball`,o+Math.sin(r)*i,c+(n===5?1.22:.85+.19*f())*e,s+Math.cos(r)*i,.71*e,.79*e,.7*e,t)}}}else if(f()<.42)for(let e=0;e<6;e++){let t=o+f()*.33,n=s+f()*.3;l(`tuft`,t,oe(t,n,i)+.045,n,.04,.12+f()*.07,.054,e===1?`#ffecc0`:`#62913d`)}}for(let[t,n]of u){let r=new bf(h[t],g,n.length);n.forEach(([e,t],n)=>{r.setMatrixAt(n,e),r.setColorAt(n,t)}),r.castShadow=t!==`wave`&&t!==`tuft`,r.receiveShadow=!0,e.add(r),_.push(r)}},grid:m,dispose(){e.remove(u,p,m,..._);for(let e of _)e.dispose();for(let e of[c,d,m.geometry,...Object.values(h)])e.dispose();for(let e of[u.material,p.material,m.material,g])e.dispose()}}}var dx={chatButton:`M4 4H20V16H11L5 21V16H4Z M8 9H16M8 12H13`,help:`M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12M9 9C9 5 16 6 15 10Q15 11 12 13V14M12 17v.1`,left:`M3 4V10H9M3 10A9 9 0 1 1 5 18`,right:`M21 4V10H15M21 10A9 9 0 1 0 19 18`,minus:`M5 12H19`,plus:`M5 12H19M12 5V19`,home:`M20 12A8 8 0 1 1 4 12A8 8 0 1 1 20 12M12 1V6M12 18V23M1 12H6M18 12H23M12 11V13`};function fx(e){return`<button id="${e}" title="${on[e]}" aria-label="${on[e]}"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="${dx[e]}"/></svg>${e===`chatButton`?`<span>`+on.chatButton+`</span><b id=badge hidden></b>`:``}</button>`}document.body.innerHTML=`<header><svg width="54" height="54" viewBox="0 0 54 54"><clipPath id="disc"><circle cx="27" cy="27" r="27"/></clipPath><g clip-path="url(#disc)"><rect width="54" height="54" fill="#a5e3db"/><circle cx="35" cy="16" r="9" fill="#ffcf52"/><path d="M0 18Q21 18 54 49V54H0" fill="#78b54e"/><path d="M0 52Q28 23 54 24V54H0" fill="#267555"/><path d="M16 54Q44 41 30 34Q57 42 29 55" fill="#fffbee"/><path d="M14 10L5 28H10L4 36H24L18 28H23Z" fill="#195b46"/></g></svg><div><strong>${on.title}</strong><small>${on.region}</small></div></header><aside><button id="audio"></button>${fx(`chatButton`)}<i></i>${fx(`help`)}</aside><output></output><nav>${fx(`left`)}${fx(`right`)}<i></i>${fx(`home`)}<i></i>${fx(`minus`)}${fx(`plus`)}</nav><dialog>${on.help}<p>${navigator.maxTouchPoints?on.mobile:on.desktop}</p><button>${on.close}</button></dialog>`;var px=`medium`;try{let e=localStorage.getItem(`quality`);e&&Object.hasOwn(wb,e)&&(px=e)}catch{}var mx=new y2({antialias:!0}),hx=mx.domElement;document.body.append(hx),mx.shadowMap.enabled=!!wb[px].shadow,mx.shadowMap.autoUpdate=!1,mx.shadowMap.needsUpdate=!0,mx.shadowMap.type=1;var gx=new t,_x=new tg(-1,1,1,-1,.1,160);gx.background=new G(`#a6dedb`);var vx=new rg(0xffecc8,2.15);vx.position.set(-23,34,10),gx.add(vx.target),vx.castShadow=!0,Object.assign(vx.shadow.camera,{left:-31,right:31,bottom:-31,top:31,far:100}),vx.shadow.mapSize.setScalar(wb[px].shadow||1024),vx.shadow.normalBias=.025;var yx=new hh(0xfffaff,0xf4ded9,1.65);gx.add(yx,vx);var bx=function(e){let t=new bf(new vp,new vm,1200),n=new bf(new vp,new _d({transparent:!0,opacity:.82,depthWrite:!1}),480),r=new bf(new sm(.065,7,4),new _d({color:`#fff7bf`}),140),i=new bf(new yp(.43,16).rotateX(-Math.PI/2),new _d({color:`#ffcf62`,transparent:!0,blending:2,depthWrite:!1}),140);for(let a of[t,n,r,i])e.add(a),a.frustumCulled=!1,a.count=0;let a=new ws,o=new G,c=new U,l=new sc;function u(e,n,r,i,s,u,d,f=0,p=0,m=t){m.count>=m.instanceMatrix.count||(a.makeRotationFromEuler(l.set(0,f,p,`YXZ`)).scale(c.set(i,s,u)).setPosition(e,n,r),m.setMatrixAt(m.count,a),m.setColorAt(m.count++,o.set(d)))}let d=Array.from({length:480},(e,t)=>[M(t,1,111),M(t,2,124),M(t,4,143),M(t,7,598)]),f=[],p=[],m=[];return{update:function(e,o,s,c,l,h,g,_){let v=e/1e3,y=h===`low`,b=o.night;t.count=n.count=r.count=i.count=0,i.material.opacity=b*.36;for(let e of f){let{x:t,z:n}=e,r=se(t,n,c)+1.15,i=e.incident.kind,a=i===`blaze`;if(i===`health`){let e=r+.25+.08*Math.sin(v*3);u(t,e,n,.42,.13,.13,`#60eabb`),u(t,e,n,.13,.42,.13,`#60eabb`)}else if(i===`delay`)for(let e=0;e<3;e++){let i=t+(e-1)*.24,a=r+.1*Math.sin(v*4+e);u(i,a,n,.21,.21,.21,`#c47b43`),u(i,a+.01,n,.05,.21,.22,`#fbe099`)}else if(i===`neon`)u(t,r,n,.69,.32,.1,`#2d3046`),u(t,r,n+.06,.55,.05,.03,`#fb6879`,0,.38);else if(i===`cooler`)for(let e=0;e<4;e++)u(t,r,n,.52,.05,.05,`#8ae8ff`,0,e*.785+v*.5);else{if(i===`festival`)for(let e=0;e<7;e++)u(t+(e-3)*.14,r+.45+.02*(e-3)**2,n,.12,.19,.035,e%2?`#f26967`:`#ffe77c`,0,.2*Math.sin(v*4+e));for(let e=0;e<6;e++){let i=(v*.85+e/6)%1,o=.06+(1-i)*.13;u(t+Math.sin(e*4)*.28,r+i,n+.24,o,a?o*1.7:o,o,a?i>.65?`#625854`:e%2?`#ff752f`:`#ffd25a`:[`#ff699d`,`#54e9de`,`#ffe78a`][e%3],i*5)}}}for(let e of p){if(Math.abs(e.x-s.x)>g||Math.abs(e.z-s.z)>g)continue;if(r.count>=(y?26:135))break;let{x:t,z:n}=e,o=se(t,n,c),l=`decor`in e,d=o+(l?1.06:.606);l||(u(t,o+.332,n,.025,.59,.025,`#335356`),u(t,d+.079,n,.14,.034,.14,`#224147`),u(t,d-.066,n,.114,.027,.114,`#224147`)),r.setMatrixAt(r.count++,a.makeScale(l?1.8:.84,l?1.9:1,l?1.8:.84).setPosition(t,d,n)),b>.02&&i.setMatrixAt(i.count++,a.makeTranslation(t,o+.101,n))}if(o.weather!==`clear`){let e=o.weather===`rain`,t=o.weather===`leaves`,r=ar[h]/(t?3:1);for(let i=0;i<r;i++){let[r,a,o,c]=d[i],l=1-(v*(e?1.42:t?.205:.237)+o)%1,f=s.x+(r-.5)*g*2+(e?l*.75:Math.sin(v+c*20)*.38),p=s.z+(a-.5)*g*2;u(f,l*6,p,t?.085:e?.014:.045,e?.21:t?.039:.045,t?.062:e?.014:.045,t?i%2?`#ed8432`:`#ffbe49`:e?`#b9e5fa`:`#ffffff`,t?v+c*10:0,t?v*3+c*10:-.14,n)}}if(!y&&o.season!==1){let e=0;for(let t of m){if(Math.abs(t.x-s.x)>g||Math.abs(t.z-s.z)>g||_?.has(P(t)))continue;if(++e>12)break;let n=t.turn*Math.PI/2,r=t.x-.19*Math.cos(n)-.134*Math.sin(n),i=t.z+.19*Math.sin(n)-.134*Math.cos(n),a=se(t.x,t.z,c);for(let e=0;e<3;e++){let n=(v*.47+e/3+M(t.x,t.z,48))%1,o=.08*(1-n)+.015;u(r+n*.28,a+.81+(t.level>1?.335:0)+n*.8,i,o,o,o,`#e1ddd3`,v+e,n)}}}if(o.weather!==`rain`&&b<.7)for(let e=0;e<(y?2:6);e++){let t=s.x+Math.sin(v*.11)*g*.62+e%3*.65-2,n=s.z+Math.cos(v*.13)*g*.42+Math.abs(e-2)*.43-3,r=3.5+Math.sin(v*.76+e)*.12;for(let i of[-1,1])u(t+i*.095,r,n,.206,.028,.054,`#394755`,0,i*(.24+.53*Math.sin(v*6+e)))}for(let e=0;e<(y?1:2);e++){let t=v*.51+e*15+2,n=t+30*Math.round((s.z-t)/30),r=sr(s.x,n,c.seed);if(!r.wet||Math.abs(r.x-s.x)>g||l[P({x:Math.round(r.x),z:Math.round(n)})]?.kind===`bridge`)continue;let i=(e,t,i,a,o,s)=>u(r.x+e*Math.cos(r.yaw),t-.12+.014*Math.sin(2*v),n-e*Math.sin(r.yaw),i,a,o,s,r.yaw);i(0,.051,.84,.144,.344,e?`#235981`:`#c55139`),i(.425,.068,.105,.113,.206,`#f3c27b`),i(0,.145,.804,.048,.362,`#fff6d4`),i(-.058,.235,.438,.153,.27,`#37697d`),i(-.058,.331,.494,.047,.302,`#ffecba`),i(-.189,.43,.064,.184,.067,`#bb4434`);for(let e=0;e<4;e++)i(-.52-e*.15,.02,.08,.018,.312+e*.117,`#c3f1e8`)}for(let e of[t,n,r,i])e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0)},reset:function(e){p=[],f=[],m=[];for(let t of Object.values(e)){if(t.incident&&f.push(t),t.decor===`lamp`&&p.push(t),t.kind===`house`&&m.push(t),t.kind!==`road`||t.trace||t.circle||t.deck||t.road===`cycle`||t.road===`walkway`||(t.x+t.z)%3!=0)continue;let n=vt(e,t);if(n.length!==2||n[0].x!==n[1].x&&n[0].z!==n[1].z)continue;let r=s[t.road??`street`].width/2+.025;p.push({x:t.x+(n[0].x===t.x?r:0),z:t.z+(n[0].z===t.z?r:0)})}}}}(gx),xx=`auto`,Sx=performance.now(),Cx=-1,wx=-1e3,Tx=new G(`#a6dedb`),Ex=new G(`#ecb288`),e5=new G(`#344774`);function t5(e){Cx!==J.day&&(Cx=J.day,Sx=e);let t=or(J.day,J.seed??0,Math.max(0,(e-Sx)/(W.daySeconds*1e3)),xx),n=t.weather===`rain`;c5(t.season);let r=Z(`skyBadge`);if(r){let e=t.night>.55?`🌙`:n?`🌧️`:t.weather===`snow`?`🌨️`:t.weather===`leaves`?`🍂`:`☀️`;r.textContent!==e&&(r.textContent=e),r.title=Tn.seasons[t.season]}let i=t.night;vx.intensity=(n?1.13:2.15)*(1-.87*i),yx.intensity=1.65-i*.83,yx.color.set(`#fffaff`).lerp(e5,i*.64),vx.color.set(`#ffecc8`).lerp(Ex,t.dusk).lerp(e5,i),gx.background.copy(Tx).lerp(Ex,t.dusk).lerp(e5,i),cb.emissiveIntensity=i*1.27,n5.update(e,n,i);let a=Math.min(40,Math.hypot(innerWidth,innerHeight/.7474)/(2*d5.scale*Math.max(innerWidth/23,innerHeight/16,Math.min(innerWidth,innerHeight)/12)));bx.update(r5.matches?0:e,t,d5,S6(J),J.board,px,a,_5.stages),e-wx>480&&(wx=e,E5.environment(function(e,t,n){let r=Math.max(0,1-N(n.x,n.z,t)/7),i=0;for(let t=-4;t<=4;t++)for(let r=-4;r<=4;r++){let a=e[Math.round(n.x)+t+`,`+(Math.round(n.z)+r)];a&&(a.kind===`road`||am(a.kind))&&(i+=1/(1+Math.abs(t)+Math.abs(r)))}let a=Math.min(1,i/6);return{town:a,water:r,nature:(1-a)*(1-r*.65)}}(J.board,S6(J),d5),n,i))}var n5=function(e){let t=e4({}),n=function(e){let t=new vp,n=new vm,r,i=new ws,a=new ws,o=new G;function s(e,t,n,s,c,l,u){a.makeScale(s,c,l).setPosition(e,t,n).premultiply(i),r.setMatrixAt(r.count,a),r.setColorAt(r.count++,o.set(u))}return{reset:function(i){r&&r.instanceMatrix.count>=i*60||(r&&(e.remove(r),r.dispose()),r=new bf(t,n,Math.max(1,i*60)),r.frustumCulled=!1,r.count=0,e.add(r))},update:function(e,t){r.count=0;for(let n of e){let e=n.track===`tram`,r=e?`#129781`:`#c54532`,o=e?.436:.556,c=e||n.path.length===2?[-.5,.5]:[-1,0,1];for(let e of c){let l=n.path.length/2,u=n.index+n.progress,d=(c.length-1)*(o+.04)/2,f=u<=l?u:n.path.length-u,p=(l===1?d+f*(1-2*d):f<1?d+f*(1-d):f>l-1?l-d-(l-f)*(1-d):f)+e*(o+.04)-u,m=n4(n,p),h=n4(n,Math.max(-u,p-.21)),g=n4(n,Math.min(l-u,p+.21)),_=e=>_t(e.x,e.z,t);i.makeRotationY(-Math.atan2(g.z-h.z,g.x-h.x)).multiply(a.makeRotationZ(Math.atan2(_(g)-_(h),Math.hypot(g.x-h.x,g.z-h.z)))).setPosition(m.x,_(m)+.04,m.z),s(0,.055,0,o-.05,.082,.234,i4),s(0,.146,0,o,.14,.283,r),s(0,.264,0,o-.01,.116,.275,a4),s(0,.34,0,o,.056,.302,r4),s(0,.389,0,.206,.041,.16,i4);for(let e of[-1,1]){for(let t of[-1,0,1])s(t*o*.275,.259,e*.14,.024,.135,.01,r4);s(.122,.18,e*.143,.071,.238,.012,a4),s(e*o*.5,.15,.087,.012,.043,.048,`#fff4ab`),s(e*o*.5,.15,-.087,.012,.043,.048,`#fff4ab`)}}}r.instanceMatrix.needsUpdate=!0,r.instanceColor&&(r.instanceColor.needsUpdate=!0)}}}(e),r=function(e){let t=new el;e.add(t);let n=new vp,r=new vm({color:2441284}),i=new _d,a,o=-1,c=[],l=[0xff3933,0xffc334,3342228].map(e=>new G(e)),u=new G(1057571);return{reset:function(e,l){for(let e of t.children)e.dispose();t.clear(),c.length=0,o=-1;let u=new bf(n,r,e.size*8);a=new bf(n,i,e.size*12),u.count=a.count=0,t.add(u,a);for(let[t,n]of e)for(let e of n){c.push([e,t]);let n=e.x-t.x,r=e.z-t.z,i=s[e.road??`street`].width/2+.035,o=t.x+n*.538+r*i,d=t.z+r*.538-n*i,f=_t(o,d,l),p=(e,t,n,r,i)=>e.setMatrixAt(e.count++,new ws().makeScale(n,r,i).setPosition(o,f+t,d));p(u,.17,.024,.39,.024),p(u,.41,n?.058:.103,.215,r?.058:.103);for(let e=0;e<3;e++)p(a,.475-e*.065,n?.067:.056,.048,r?.067:.056)}},update:function(e){let t=Math.floor(e/100);o!==t&&c.length&&(o=t,c.forEach(([t,n],r)=>{let i=c4(t,n,e);l.forEach((e,t)=>a.setColorAt(r*3+t,t===i?e:u))}),a.instanceColor.needsUpdate=!0)}}}(e),i=new Map,a=new WeakMap,o=new bf(new vp,new vm,2800);o.frustumCulled=!1,o.count=0,e.add(o);let l=p4({}),u=m4([]),d=new Set,f=[],p={},m=[],h=new ws,g=new ws,_=new G,v=new WeakMap,y=[],b=0,x=-1,S=0;function C(e,t,n,r,i,a,s,c=0){S>=o.instanceMatrix.count||(g.makeRotationZ(c).scale(new U(r,i,a)).setPosition(e,t,n).premultiply(h),o.setMatrixAt(S,g),o.setColorAt(S++,_.set(s)))}let w=new bf(new xp(.172,.102,8),new vm({side:2}),160),T=new bf(new om(1,1).rotateX(-Math.PI/2),new _d({color:`#ffe695`,transparent:!0,depthWrite:!1,blending:2}),320);for(let t of[w,T])t.frustumCulled=!1,t.count=0,e.add(t);function E(e){C(0,.064,0,.378,.082,.171,e),C(-.021,.129,0,.217,.069,.153,`#2f444e`),C(-.022,.168,0,.19,.016,.154,e);for(let e of[-1,1]){for(let t of[-1,1])C(.115*t,.039,e*.083,.069,.068,.022,`#242932`);T.material.opacity>.01&&T.count<320&&(g.makeScale(.335,1,.081).setPosition(.36,.042,.052*e).premultiply(h),T.setMatrixAt(T.count++,g)),C(.19,.071,.052*e,.01,.027,.04,`#fff4b4`),C(-.19,.071,.052*e,.01,.024,.046,`#a51619`)}}let D=new bf(new cm(.051,.008,5,14),new vm({color:`#273440`}),32);D.count=0,D.frustumCulled=!1,e.add(D);function O(e,t){let n=`#ffc05a`;function r(e,t,n,r,i,a,o){C((e+n)/2,(t+r)/2,i,Math.hypot(n-e,r-t),a,a,o,Math.atan2(r-t,n-e))}for(let e of[-1,1]){let i=.096*e;D.setMatrixAt(D.count++,g.makeRotationZ(t).setPosition(i,.059,0).premultiply(h)),C(i,.059,0,.091,.004,.004,`#d8e9df`,t),C(i,.059,0,.091,.004,.004,`#d8e9df`,t+Math.PI/2),r(i,.059,-.013,.062,0,.01,n)}r(-.096,.059,-.036,.143,0,.011,n),r(-.036,.143,-.013,.062,0,.011,n),r(-.036,.129,.067,.132,0,.012,n),r(.096,.059,.063,.176,0,.012,`#344554`),C(.063,.176,0,.021,.013,.096,`#344554`),C(-.034,.146,0,.054,.013,.036,`#4b4143`),C(-.014,.199,0,.069,.113,.082,e,-.34),C(.015,.274,0,.063,.064,.06,`#ffcf98`),C(.014,.303,0,.087,.036,.076,`#fce6ae`);for(let n of[-1,1]){let i=-.01+n*.031*Math.cos(t),a=.071+n*.031*Math.sin(t),o=.021+(a-.071)*.55,s=.125+n*.016*Math.sin(t);r(-.034,.165,o,s,.027*n,.027,`#354868`),r(o,s,i,a,.027*n,.021,`#354868`),C(i+.008,a,.027*n,.035,.013,.023,`#fff6e5`),r(.008,.226,.063,.176,.038*n,.02,e)}}let k=0;return{reset:function(e,a,o,s){let h=e4(e);for(let e of h.routes){let n=t.routes.find(t=>t.track===e.track&&P(e.path[0])===P(t.path[0]));n&&n.path.length===e.path.length&&n.path.every((t,n)=>P(t)===P(e.path[n]))&&(e.index=n.index,e.progress=n.progress,e.wait=n.wait)}t=h,n.reset(t.routes.length),l=p4(e);let g=m4(l);for(let e of g){let t=u.find(t=>t.line.id===e.line.id);t&&t.line.calls.size===e.line.calls.size&&t.line.path.length===e.line.path.length&&t.line.path.every((t,n)=>P(t)===P(e.line.path[n]))&&[...t.line.calls].every(([t,n])=>e.line.calls.has(t)&&P(e.line.calls.get(t))===P(n))&&Object.assign(e,{index:t.index,t:t.t,dwell:t.dwell,onboard:t.onboard,waiting:t.waiting})}u=g,x!==s&&d.clear(),y=o;for(let e of y)e.house&&!v.has(e.house)&&v.set(e.house,performance.now());x!==s&&(b=performance.now(),x=s),p=e,m=a;let _=ve(e),S=ve(e,!0),C=Object.values(e).filter(t=>t.kind===`road`&&_.has(P(t))&&vt(e,t).length).sort((e,t)=>e.x*e.x+e.z*e.z-t.x*t.x-t.z*t.z);i=function(e,t){let n=new Map;for(let r of t){if(r.kind!==`road`||r.circle||r.trace||r.deck||c(r.road))continue;let t=vt(e,r).filter(e=>!c(e.road));if(t.length<3||t.some(e=>e.deck||e.trace||e.circle||Math.abs(e.x-r.x)+Math.abs(e.z-r.z)!==1))continue;let i=t.filter(t=>bt(e,t).includes(r));i.some(e=>e.x===r.x)&&i.some(e=>e.z===r.z)&&n.set(r,i)}return n}(e,C),r.reset(i,a),f=[];for(let e of[!1,!0]){let t=0;for(let n of C){if(!e&&!S.has(P(n)))continue;let r=e?vt(p,n):bt(p,n);if(!(!r.length||t++%(e?2:4))&&(f.push({from:n,to:r[0],walk:e,t:.16+t%4*.15,side:t%3==1?1:-1,style:t}),f.length>=(e?64:24)))break}}let w=0;for(let t of C){if(t.road!==`cycle`)continue;let n=yt(e,t);if(!(!n.length||w++%4)&&(f.push({from:t,to:n[0],bike:!0,walk:!1,style:w,side:1,t:.27}),w>=61))break}},update:function(e,c=!1,l=0){w.count=T.count=0,T.material.opacity=l*.48;let x=Math.max(0,Math.min(.18,(e-k)/1e3));k=e,r.update(e);for(let e of t.routes)t4(e,x);n.update(t.routes,m),S=0,D.count=0;let A=Math.min(1,Math.max(0,(e-b)/(W.daySeconds*1e3))),j=[];for(let t of u){h4(t,x,e,i);let{path:n}=t.line;j.push({bus:t,kind:`stop`,from:n[t.index],to:n[(t.index+1)%n.length],walk:!1,style:0,side:1,t:t.t})}y.forEach((t,n)=>{let{path:r,kind:o,side:s,house:c,station:l}=t,f=o===`social`,p=o===`truck`,m=(f?.61:0)+n%5*.018,h=p&&c?(e-v.get(c))/Math.min(14e3,r.length*800):(A-m)/(f?.21:o===`stop`?.19:.33);if(p&&c&&i.size){let t=r.length-1,n=a.get(c)??0,o=Math.min(t-1,Math.floor(n));if(n>=t)return;let s=o+l4(r[o],r[o+1],n-o,Math.min(.3,x*t/Math.min(14,r.length*.8)),e,i);a.set(c,s),h=s/t}if(l&&h>=1){let e=u.find(e=>e.line.id===l.bus);if(e){let r=t.rider??String(n);if(!d.has(r)){let t=P(l);e.waiting.set(t,Math.min(18,(e.waiting.get(t)??0)+1)),d.add(r)}return}}if(h<0||h>(p?1:o===`stop`?2.5:1.4))return;let g=r.length-1,_=Math.min(1,h)*g,y=Math.min(g-1,Math.floor(_));j.push({from:r[y],to:r[y+1],walk:!p,style:n,side:s,kind:o,t:_-y,waiting:h>=1})});for(let t of[...f,...j]){let{walk:n,style:r,bike:a}=t;if(t.kind||(t.t=l4(t.from,t.to,t.t,x*(a?.72:n?.31:.99+r%4*.11)/Math.max(.5,I(Ee(t.from),Ee(t.to))),e,n||a?cx:i)),!t.kind&&t.t>=1){let e=t.to,r=a?yt(p,e,t.from):n?vt(p,e):bt(p,e),i=r.filter(e=>e!==t.from);if(r.length===0){if(a){t.to=t.from,t.from=e,--t.t;continue}let n=Object.values(p).find(e=>e.x===20&&e.z===-1);if(!n)continue;t.from=n,t.to=p[`19,-1`],t.t=0}else t.from=e,t.to=i.length?i[Math.floor(Math.random()*i.length)]:r[0],--t.t}let{from:o,to:l,t:u}=t,d=xt(p,o,l,u),{dx:f,dz:v}=d,y=s[o.road??`street`],b=a?.112:n?t.side*(o.kind===`bridge`?.316:o.road===`walkway`?.095:o.road===`cycle`?.238:y.width/2+.024):y.one?y.lanes===1?0:t.side*.14:o.road===`median`||l.road===`median`?.18:.13,S=t.waiting||a||o.road===`median`||l.road===`median`?1:Math.min(1,.48+Math.min(u,1-u)*3),T=d.x-v*b*S,D=d.z+f*b*S,k=o.deck??l.deck,A=(e,t)=>k?ct(k,e,t,m)+.057:_t(e,t,m),j=A(T,D)+(n?.021:0)+(o.kind===`bridge`||l.kind===`bridge`?.025:0),ee=Math.atan2(A(T+f*.15,D+v*.15)-A(T-f*.15,D-v*.15),.3);h.makeRotationY(-Math.atan2(v,f)).multiply(new ws().makeRotationZ(ee)).setPosition(T,j,D);let M=[`#ef9a38`,`#d34c38`,`#5383ad`,`#fff3d5`,`#438576`,`#9c6789`][r%6];if(t.bus){let e=t.bus,n=e.line.color;C(0,.12,0,.59,.16,.204,n),C(0,.225,0,.574,.108,.197,`#203a4a`),C(0,.29,0,.59,.033,.21,`#fff3cf`),C(-.09,.316,0,.195,.026,.136,n),C(.29,.237,0,.012,.033,.119,`#ffce57`);for(let t of[-1,1]){for(let e of[-.19,.19])C(e,.052,t*.095,.089,.098,.039,`#263238`),C(e,.052,t*.118,.044,.043,.01,`#d5e0df`);for(let r=0;r<6;r++)C(-.22+r*.084,.224,t*.1,.013,.108,.01,n),r<e.onboard&&C(-.182+r*.084,.218,t*.102,.041,.046,.01,`#ffd3a6`);C(.218,.159,t*.103,.071,.217,.012,`#203a4a`),C(.295,.099,t*.067,.01,.04,.038,`#fff9bd`)}}else if(a)O(M,e*.013+r);else if(n){t.kind===`student`&&(h.scale(new U(.81,.81,.81)),C(-.04,.14,0,.046,.09,.084,`#eeac37`)),c&&w.count<160&&(C(.055,.252,.044,.01,.238,.01,`#493e3d`),g.makeTranslation(.054,.361,.044).premultiply(h),w.setMatrixAt(w.count,g),w.setColorAt(w.count++,_.set([`#f56c4b`,`#ffbf32`,`#25a1bb`,`#9055b4`][r%4])));let n=t.waiting?0:Math.sin(e*.008+r)*.48;C(0,.132,0,.055,.087,.078,M),C(0,.201,0,.057,.061,.056,`#e2a276`),C(-.008,.23,0,.068,.026,.064,`#573928`);for(let e of[-1,1])C(0,.056,.019*e,.027,.096,.029,`#334558`,e*n),C(0,.132,.05*e,.023,.076,.02,M,-e*n)}else E(M),t.kind===`truck`&&(C(-.065,.175,0,.29,.226,.207,`#ffedcc`),C(-.065,.19,0,.293,.048,.21,`#398770`),C(.143,.14,0,.13,.087,.18,`#388877`))}for(let e of u)for(let t of e.line.stations){let n=d4(p,t,t.turn),r=Math.min(4,e.waiting.get(P(t))??0);for(let i=0;i<r;i++){let r=i*.136-.21,a=n.x-t.x,o=n.z-t.z,s=t.x+a*.32+o*r,c=t.z+o*.32-a*r;h.makeTranslation(s,_t(s,c,m),c),C(0,.1,0,.069,.19,.065,i%2?`#efaa46`:e.line.color),C(0,.225,0,.064,.066,.067,`#ffca98`)}}(function(e,t){ax.forEach((n,r)=>{let i=r<2?24:1;for(let a=0;a<i;a++){let o=(e*.001*(r<2?2.6:1.6)/n.getLength()+(a+.23+r*.17)/i)%1,s=ox(r,o),c=ox(r,Math.min(1,o+.002)).sub(ox(r,Math.max(0,o-.002))).normalize();r<2&&(s.x+=a%2?.21:-.21),t(s,c,r*3+a)}})})(e,(e,t,n)=>{h.makeRotationY(-Math.atan2(t.z,t.x)).multiply(new ws().makeRotationZ(Math.asin(t.y))).setPosition(e),E([`#e75539`,`#ffeabf`,`#5992a6`,`#ece5d1`,`#e2a443`][n%5])}),w.count&&(w.instanceMatrix.needsUpdate=!0,w.instanceColor.needsUpdate=!0),T.count&&(T.instanceMatrix.needsUpdate=!0),D.instanceMatrix.needsUpdate=!0,o.count=S,o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0)},rail:()=>t,buses:()=>u,routes:()=>l}}(gx);(function(e){let t=[],n=[];function r(e,r,i,a,o,s=!1,c=0){let l=new G(o),u=e<2?768:112,d=[];for(let o=0;o<=u;o++){let f=o/u,p=ox(e,f),m=ax[e].getTangentAt(f),h=[-1,1].map(e=>{let t=r+e*i/2;return p.clone().add(new U(-m.z*t,a-(e===1?c:0),m.x*t))}),g=e<2&&r>0&&Math.abs(p.z+.5)>(e?6.5:5.5)&&Math.abs(p.z+.5)<(e?10.5:9.5),_=e>=2&&(e%2?f>.69:f<.31);if(o&&!(e>=4&&(a>.05||c>0)&&p.y<.18)&&!(g&&c)&&!(_&&r<0&&a>0)&&(!(s||g)||o%4<2))for(let e of[d[0],d[1],h[0],h[0],d[1],h[1]])t.push(e.x,e.y,e.z),n.push(l.r,l.g,l.b);d=h}}ax.forEach((e,t)=>{let n=t<2?.96:.32;r(t,0,n,0,`#505862`);for(let e of[-1,1])r(t,e*(n/2-.035),.018,.006,`#fff6df`),r(t,e*n/2,0,.002,`#9b9588`,!1,.115),t>=4&&(r(t,e*n/2,0,.067,`#cfcabd`,!1,.07),r(t,e*n/2,.033,.067,`#efe8d5`));t<2&&r(t,0,.016,.006,`#fffdf0`,!0)});let i=new ad;i.setAttribute(`position`,new vu(t,3)),i.setAttribute(`color`,new vu(n,3)),i.computeVertexNormals();let a=new lf(i,new vm({side:2,vertexColors:!0,flatShading:!0}));a.castShadow=a.receiveShadow=!0,e.add(a);let o=new bf(new vp,new vm({color:`#b8b1a2`}),2);for(let e=0;e<2;e++){let t=ax[4+e].getPoint(e?.2:.8);o.setMatrixAt(e,new ws().makeScale(.15,t.y,.19).setPosition(t.x,t.y/2,t.z))}e.add(o)})(gx);var r5=matchMedia(`(prefers-reduced-motion: reduce)`),i5=0,{focus:a5,clearLots:o5,setGrid:s5,setSeason:c5}=function(e){let t=function(){let e=document.createElement(`canvas`);e.width=e.height=512;let t=e.getContext(`2d`);t.fillStyle=`#ebebeb`,t.fillRect(0,0,512,512);let n=345,r=()=>(n=n*16807%0x7fffffff)/0x7fffffff;for(let e=0;e<47e3;e++)t.fillStyle=e%2?`#67593c22`:`#fffece51`,t.fillRect(r()*512,r()*512,.6+r()*1.7,1+r()*3);let i=new mp(e);return i.wrapS=i.wrapT=ur,i.repeat.set(3,3),i}(),n=new Map,r=new Set,i=[],a=e=>Math.floor((e+.5)/16)*16,o=!0,s=0;return{clearLots:function(e,t){if(i!==t){for(let e of n.values())e.dispose();n.clear()}else{let i=new Set;for(let t of new Set([...r,...e]))r.has(t)!==e.has(t)&&i.add(t.split(`,`).map(Number).map(a).join(`,`));for(let r of i)n.get(r)?.clearLots(e,t)}i=t,r=e},focus:function(c,l,u,d,f){let p=Math.abs(Math.cos(f)),m=Math.abs(Math.sin(f)),h=p*u+m*d/.747+3,g=m*u+p*d/.747+3,_=new Set,v=!1;for(let u=a(c-h);u<=a(c+h);u+=16)for(let c=a(l-g);c<=a(l+g);c+=16){let a=u+`,`+c;if(_.add(a),n.has(a))continue;let l=ux(e,u,c,i,t,s);l.grid.visible=o,l.clearLots(r,i),n.set(a,l),v=!0}for(let[e,t]of n)_.has(e)||(t.dispose(),n.delete(e));return v},setSeason(e){if(e!==s){s=e;for(let e of n.values())e.dispose();n.clear()}},setGrid(e){o=e;for(let t of n.values())t.grid.visible=e}}}(gx),l5=new lf(new vp(1,.045,1),new _d({color:0xfff5a1,transparent:!0,opacity:.8}));gx.add(l5);var u5={...le,x:16.7,z:-.5,angle:-Math.PI/2,scale:.65},d5={...le,x:-5},f5=1,p5=!0;function m5(e){d5=ue(d5,e,g6(J),S6(J)),p5=!0}var h5=document.querySelector(`output`),g5=function(e,t,n){let r=document.createElement(`dialog`);r.id=`nameEditor`,document.body.append(r);let i=document.createElement(`button`);i.id=`rename`;let a=document.createElement(`b`),o=document.createElement(`div`),s=document.createElement(`div`);s.append(a,o);let c;return i.onclick=()=>{if(!c)return;let e=t().board,i=e[P(c)];if(!i)return;let a=d3(e,i),o=a[0];r.innerHTML=`<form><div class="heading"><label for="placeName">${i.kind===`road`?ln.road:L[i.kind]}</label><button type="button" id="dismiss" aria-label="${L.cancel}">×</button></div><div class="directions"></div><input id="placeName" autocomplete="off" maxlength="40" placeholder="${ln.examples[i.kind]}"><div class="nameActions"><button id="erase" type="button">${ln.clear}</button><button id="saveName">${ln.save}</button></div></form>`;let s=r.querySelector(`input`),l=r.querySelector(`#erase`),u=r.querySelector(`#saveName`);function d(){let e=l3(s.value);s.setCustomValidity(e===null?ln.invalid:``),u.disabled=!e||e===i.names?.[o]}function f(e){o=e,s.value=i.names?.[o]??``,l.hidden=!s.value,r.querySelectorAll(`.directions button`).forEach(e=>e.setAttribute(`aria-pressed`,String(e.dataset.axis===o))),d()}if(i.kind===`road`)for(let t of a){if(t===`place`)continue;let n=document.createElement(`button`);n.type=`button`,n.dataset.axis=t,n.textContent=ln[t]+` · `+f3(e,i,t).length,n.onclick=()=>f(t),r.querySelector(`.directions`).append(n)}function p(e){n({type:`rename`,at:{x:i.x,z:i.z},axis:o,name:e}),r.close()}s.oninput=d,l.onclick=()=>p(``),r.querySelector(`#dismiss`).onclick=()=>r.close(),r.querySelector(`form`).onsubmit=e=>{e.preventDefault(),u.disabled||p(s.value)},f(o),r.showModal(),s.focus(),s.select()},{modal:r,display:function(t,n){if(c=n,e.classList.toggle(`editable`,!!n),!n){(e.contains(i)||e.value!==t)&&(e.value=t);return}let r=Object.values(n.names??{}).join(` · `);e.contains(i)||e.replaceChildren(s,i),a.textContent=r,a.hidden=!r,o.textContent=t,i.textContent=`✎ `+(r?ln.edit:ln.add)}}}(h5,()=>J,yS),_5=function(e){let t=new Map,n=[],r=new Map,i={},a=[],o=!1,s=new Set,c=new Map,l=new Map,u=new Map;return{reset:function(e,n,o){for(let[e,t]of o)Eb(t.happy)!==Eb(u.get(e)?.happy??0)&&s.add(Tb(e.x)+`,`+Tb(e.z));if(u=o,r.clear(),a!==n)for(let e of t.keys())s.add(e);for(let t of[...Object.values(e),...ft(e).values()]){let e=Tb(t.x)+`,`+Tb(t.z);r.has(e)||r.set(e,[]),r.get(e).push(t)}for(let n of new Set([...Object.keys(i),...Object.keys(e)])){let r=i[n],a=e[n];if(r===a)continue;let o=r??a;if(r?.span||a?.span||ft(e).has(n)||ft(i).has(n)||r?.kind===`bridge`||a?.kind===`bridge`){for(let e of t.keys())s.add(e);break}for(let e=Tb(o.x-1);e<=Tb(o.x+1);e++)for(let t=Tb(o.z-1);t<=Tb(o.z+1);t++)s.add(e+`,`+t)}i=e,a=n},display:function(c,d){let f=new Set(c.regions().filter(e=>r.has(e))),p=!1;for(let[e,r]of t)f.has(e)||(r({}),t.delete(e),n.push(r),p=!0);for(let c of f){let f=t.get(c);(!f||o!==d||s.has(c))&&(f||(f=n.pop()??mb(e),t.set(c,f)),f(i,r.get(c),!1,a,d,u,l),p=!0)}return o=d,s.clear(),p},track:function(e,n,r){if(e){for(let t of c.keys())e[t]?.kind!==n[t]?.kind&&(c.delete(t),l.delete(t));for(let[t,i]of Object.entries(n))!e[t]&&lr(i.kind)&&(l.set(t,1),c.set(t,r))}else{c.clear(),l.clear();for(let e of t.keys())s.add(e)}},progress:function(e,t,n){let r=!1;for(let[a,o]of c){let u=n?0:cr(e-o,t);if(u===l.get(a))continue;u?l.set(a,u):(c.delete(a),l.delete(a));let d=i[a];d&&s.add(Tb(d.x)+`,`+Tb(d.z)),r=!0}return r},stages:l}}(gx),v5=mb(gx,!0),J=b6(),Y=`move`,y5=0,b5=null,X=null,x5=!1,S5=``,C5,w5,T5={move:`<path d="M12 2v20M2 12h20M8 6l4-4 4 4M8 18l4 4 4-4M6 8l-4 4 4 4M18 8l4 4-4 4"/>`,road:`<path d="M7 3L3 21M17 3l4 18M12 4v3m0 4v3m0 4v3"/>`,catalog:`<path d="M2 21h20M4 21V9h7v12m0-16h9v16M7 13v1m8-5h1m-1 4h1m-1 4h1"/>`,decor:`<path d="M12 22V12M12 17C2 17 3 10 3 10Q12 9 12 17M12 13Q11 2 21 2Q22 13 12 13"/>`,remove:`<path d="M3 6h18M9 6V3h6v3M5 6l2 15h10l2-15M10 10v7m4-7v7"/>`,undo:`<path d="M8 4L2 10l6 6M3 10h12a6 6 0 0 1 0 12h-4"/>`};document.body.insertAdjacentHTML(`beforeend`,`<section>${Object.keys(T5).map(e=>`<button id="${e}"><svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${T5[e]}</svg>${L[e]}</button>`).join(``)}</section><div id="actions"><button id="multi" hidden></button><button id="turn">↻ ${L.turn}</button><button id="cancel">${L.cancel}</button><button id="ok">${L.ok}</button></div>`);var Z=e=>document.getElementById(e),E5=function(e){let t,n,r=0,i=0,a=[],o=0,s=localStorage.getItem(`quiet`)===`1`;function c(){e.textContent=s?`🔇`:`🎵`,e.title=s?on.unmute:on.mute,e.setAttribute(`aria-label`,e.title)}function l(e,r,i,a){if(t&&!s)for(let o of[1,2]){let s=t.createOscillator(),c=t.createGain();s.frequency.value=440*2**((e-69)/12)*o,c.gain.setValueAtTime(0,r),c.gain.linearRampToValueAtTime(a/(o===1?1:7),r+.024),c.gain.exponentialRampToValueAtTime(1e-5,r+i/o),s.connect(c).connect(n),s.start(r),s.stop(r+i/o+.02)}}function u(){if(!(!t||t.state!==`running`||s||document.hidden))for(r=Math.max(t.currentTime,r);r<t.currentTime+.45;){let e=Math.floor(i/8)%8,t=i%8,n=lx[e],a=e%2?[1,3,2,4,-1,3,5,-1]:[1,2,3,-1,5,4,2,-1];t||l(n[0],r,3.6,.045),a[t]>0&&l(n[a[t]],r,2.45,t%4==0?.052:.032),r+=.42,i++}}function d(){if(!s&&window.AudioContext){if(!t){t=new AudioContext,n=t.createGain(),n.connect(t.destination);let e=t.createBuffer(1,t.sampleRate*3,t.sampleRate),r=e.getChannelData(0);for(let e=0;e<r.length;e++)r[e]=Math.random()*2-1;for(let r of[950,130,410,3400]){let i=t.createBufferSource(),o=t.createBiquadFilter(),s=t.createGain();i.buffer=e,i.loop=!0,o.type=`bandpass`,o.frequency.value=r,o.Q.value=.64,s.gain.value=0,a.push(s),i.connect(o).connect(s).connect(n),i.start(0,Math.random()*2)}}t.state===`suspended`&&t.resume(),u()}}function f(e){if(!t||s||e===`day`)return;let n=e===`tap`?[76]:e===`remove`||e===`undo`?[66,59]:e===`error`?[50]:e===`road`?[62,69]:e===`expand`?[62,66,69,74]:[69,73,78],r=t.currentTime;n.forEach((t,n)=>l(t,r+n*.078,e===`tap`?.16:.51,e===`tap`?.028:.072))}return window.addEventListener(`pointerdown`,d),window.addEventListener(`keydown`,d),setInterval(u,180),document.addEventListener(`visibilitychange`,()=>{document.hidden?t?.suspend():t&&!s&&t.resume()}),document.addEventListener(`click`,e=>{e.target.closest(`button`)&&f(`tap`)}),e.onclick=()=>{s=!s,localStorage.setItem(`quiet`,s?`1`:`0`),c(),d(),t&&n.gain.setTargetAtTime(+!s,t.currentTime,.015)},c(),Object.assign(f,{environment:function(e,n,r){if(!t||s||t.state!==`running`||document.hidden)return;let i=t.currentTime,c=[e.water*.105,e.town*.12,e.nature*.072,n?.048:0];a.forEach((e,t)=>e.gain.setTargetAtTime(c[t],i,.55)),i>=o&&e.nature>.35&&!n&&r<.34&&(l(96,i,.14,.012),l(101,i+.18,.19,.009),o=i+5+Math.random()*6)}})}(Z(`audio`)),e7=document.querySelector(`small`);document.querySelector(`dialog p`).append(` `+L.instructions+` `+ln.hint);var t7=Object.keys(Tp).filter(e=>!y(e)).sort((e,t)=>Tp[e].unlock-Tp[t].unlock||d(e)-d(t)),n7=`homes`,r7=`education`,i7,a7=!1,o7=`street`,s7=[`education`,`health`,`safety`,`culture`],c7=[`retail`,`food`,`other`,`production`],l7=l8(`stars5`),u7=l8(`recent5`),d7=`all`,f7=``;function p7(e,t=!1){let n=function(e,t,n){let r=e.filter(e=>e!==t);return n&&e.includes(t)?r:[t,...r].slice(0,n?1/0:8)}(t?l7:u7,e,t);t?l7=n:u7=n;try{localStorage.setItem(t?`stars5`:`recent5`,JSON.stringify(n))}catch{window.alert(hn.failed)}}function m7(){let e=n7===`homes`?[]:n7===`public`?s7:c7,t=(d7===`recent`?u7:d7===`stars`?l7:t7).filter(e=>!y(e)&&(e!==`fund`||$.active)).filter(e=>c8(f7)?c8(L[e]).includes(c8(f7)):d7!==`all`||(n7===`homes`?a(e):a3[r7].includes(e))),n=[`🏡`,`🏠`,`🏘️`,`🏢`,`🏛️`];Q.dataset.view=`catalog`;let r=[`homes`,`public`,`shops`],i=Q.querySelector(`#findLot`),s=i&&document.activeElement===i,c=Q.querySelector(`.lots`)?.scrollTop||0;i||(Q.innerHTML=`<div class="heading">${sn.catalog}<button id="hideMenu" aria-label="${on.close}">×</button></div>
 <div class="quick"><input type="search" id="findLot" aria-label="${hn.search}" placeholder="${hn.search}"><button id="stars">★ ${hn.stars}</button><button id="recent">↺ ${hn.recent}</button></div><div id="results"></div>`);let l=Q.querySelector(`#findLot`);s||(l.value=f7),l.oninput=()=>{f7=l.value,d7=`all`,m7()};for(let e of[`stars`,`recent`])Z(e).setAttribute(`aria-pressed`,String(d7===e)),Z(e).onclick=()=>{d7=d7===e?`all`:e,f7=``,l.value=``,m7()};Z(`results`).innerHTML=`
 <div class="tabs">${r.map(e=>`<button id="cat-${e}" aria-pressed="${e===n7&&d7===`all`&&!f7}">${un[e]}</button>`).join(``)}</div>
 <div class="tabs subs">${(f7||d7!==`all`?[]:e).map(e=>`<button id="sub-${e}" aria-pressed="${e===r7}">${un[e]}</button>`).join(``)}</div>
 <div class="lots">${t.map((e,t)=>{let r=Tp[e],i=E6(J,e),s=i>J.peak,c=cl(e)?xn.base+` `+W.plants[e].tax+` 🪙 · 4 `+xn.work:e===`fund`?dn.pay:`fee`in r?`−`+r.fee+` 🪙 · +%`+r.bonus+` · `+Ct(e)+` `+sn.radius:(o(e)?xn.base+` `:`+`)+r.tax+` 🪙`+(`people`in r?` · `+r.people+` 👥`:` · +`+W.commerce.points+` 🙂 · `+Ct(e)+` `+sn.radius);return`<div class="lotCard"><button id="lot-${e}" ${s?`disabled`:``}><div>${a(e)?n[t%5]:cl(e)?`🌾`:o(e)?`🏪`:`🏛️`} ${L[e]}</div><em>${w(e)} · ${d(e)} 🪙 ${s?` · 🔒 `+i+` 👥`:``}</em><em>${c}</em></button><button class="star" id="star-${e}" aria-label="${hn.star} · ${L[e]}" aria-pressed="${l7.includes(e)}">${l7.includes(e)?`★`:`☆`}</button></div>`}).join(``)}</div>`;let u=Q.querySelector(`.lots`);t.length||(u.textContent=hn.empty),s||(u.scrollTop=c);for(let e of t)Z(`star-`+e).onclick=()=>{p7(e,!0),m7()};Z(`hideMenu`).onclick=()=>Q.close();for(let e of r)Z(`cat-`+e).onclick=()=>{d7=`all`,f7=``,l.value=``,n7=e,r7=e===`public`?`education`:`retail`,m7()};if(!f7&&d7===`all`)for(let t of e)Z(`sub-`+t).onclick=()=>{r7=t,m7()};for(let e of t)Z(`lot-`+e).onclick=()=>{p7(e),Q.close(),vS(e)}}var h7,g7=!1,_7=!1,v7=!1,y7,b7=1;function x7(){Q.dataset.view=`rail`;let e=n5.rail();Q.innerHTML=`<div class="heading">🚆 ${wn.menu}<button id="hideMenu" aria-label="${on.close}">×</button></div>
 <p>${wn.intro}</p>${x2.map(t=>{let n=t===`rail`,r=n?`depot`:`tramStop`,i=e.routes.filter(e=>e.track===t),a=[...e.unserved].filter(e=>e.decor===r).length;return`<article class="railCard ${t}"><b>${n?`🚆 `+wn.train:`🚋 `+wn.tram}</b>
 <small>${i.length} ${wn.routes} · ${i.reduce((e,t)=>e+t.stops.length,0)+a} ${wn.stops}${a?` · `+a+` `+wn.unserved:i.length?` · `+wn.active:``}</small>
 <div>${[t,r].map(e=>`<button id="build-${e}">${yn[e]}<small>${f[e]} 🪙${S2(e)?` / `+yn.per:``}</small></button>`).join(``)}</div></article>`}).join(``)}<button id="railBack">← ${Cn.back}</button>`,Q.scrollTop=0,Z(`hideMenu`).onclick=()=>Q.close(),Z(`railBack`).onclick=()=>{s9=`roads`,C7()};for(let e of[`rail`,`tram`,`tramStop`,`depot`])Z(`build-`+e).onclick=()=>{e9=e,y5=0,Q.close(),vS(`decor`)}}function S7(){Q.scrollTop=0,Q.dataset.view=`transit`,Q.innerHTML=`<div class="heading">🚌 ${Cn.title}<button id="hideMenu" aria-label="${on.close}">×</button></div>
 <p>${Cn.intro}</p><div class="busList">${n5.routes().map(e=>{let t=n5.buses().find(t=>t.line.id===e.id);return`<button id="bus-${e.id}"><strong style="background:${e.color}">${e.id}</strong><div>${Cn.names[e.id-1]} · ${e.stations.length} ${Cn.stop}<small>${Cn[e.status]}${t?` · `+e.path.length+` `+Cn.length+`<br>`+t.onboard+` `+Cn.onboard+` · `+[...t.waiting.values()].reduce((e,t)=>e+t,0)+` `+Cn.waiting:``}</small></div><em>+ ${f.stop} 🪙</em></button>`}).join(``)}</div><button id="busBack">← ${Cn.back}</button>`,Z(`hideMenu`).onclick=()=>Q.close(),Z(`busBack`).onclick=()=>{s9=`roads`,C7()};for(let e=1;e<=4;e++)Z(`bus-`+e).onclick=()=>{b7=e,e9=`stop`,y5=0,Q.close(),vS(`decor`)}}function C7(e=!1,t=!1,n=!1){v7=n,_7=t,g7=e,Q.dataset.view=`roads`;let r=e=>Object.keys(s).map(t=>u(t,e)??0).filter(e=>e>0).sort((e,t)=>e-t),i={median:`<path d="M5 21V3M2 6L5 3L8 6M19 3V21M16 18L19 21L22 18"/><rect x="11" y="2" width="2" height="20" rx="1"/>`,grove:`<path d="M6 15v6M18 15v6M3 21h18M6 3L1 15h10ZM18 3l-5 12h10Z"/>`,walkway:`<circle cx="13" cy="4" r="2"/><path d="M6 11l5-4 4 4 4 1M11 7l-1 7 5 3 1 5M10 14l-5 8"/>`,cycle:`<circle cx="5" cy="16" r="4"/><circle cx="19" cy="16" r="4"/><path d="M5 16l4-8 4 8H5M9 8h7l-3 8M19 16l-4-12h4M6 5h4"/>`},a=t=>{let n=r(t);return e?n.length>1?n[0]+`–`+n.at(-1):n[0]:s[t].cost},o=Object.keys(s).filter(t=>!e||r(t).length);if(Q.innerHTML=`<div class="heading">${un.roads}<button id="hideMenu" aria-label="${on.close}">×</button></div><div class="tabs"><button id="newRoad" aria-pressed="${!e&&!t&&!n}">${un.newRoad}</button><button id="widen" aria-pressed="${e}">${un.widen}</button><button id="fly" aria-pressed="${t}">${un.fly}</button><button id="tunnel" aria-pressed="${n}">${un.tunnel}</button></div><div class="goal">${e?un.widenHint:un.drag}</div><div class="roadChoices">${!t&&!n?`<div class="greenWays">${l.filter(e=>o.includes(e)).map(e=>`<button id="way-${e}" class="${e}"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${i[e]}</svg><span>${un[e]}<small>${e===`median`?`2 + 2 · `:e===`grove`?`1 + 1 · `:``}${a(e)} 🪙</small></span></button>`).join(``)}</div>`:``}${o.filter(e=>!Object.hasOwn(i,e)).map(e=>{let t=s[e];return`<button id="way-${e}"><b>${Array.from({length:t.lanes},(e,n)=>!t.one&&n<t.lanes/2?`←`:`→`).join(``)}</b>${un[e]}<em>${a(e)} 🪙</em></button>`}).join(``)}<button id="grade">⛰ ${un.grade}<em>${W.grade} 🪙</em></button></div><p>${un.terrain}</p>`,!e&&!t&&!n){let e=[`free`,`arc`,`circle`];Q.querySelector(`.roadChoices`).insertAdjacentHTML(`afterbegin`,`<div class="alignments">${e.map((e,t)=>`<button id="path-${e}"><svg viewBox="0 0 46 26" width="46" height="26" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="${[`M6 21L40 5`,`M5 21Q8 -5 41 13`,`M23 4a9 9 0 1 0 .01 0M4 13H14M32 13H42M23 1V4M23 22V25`][t]}"/></svg>${un[e]}<small>${e===`circle`?W.rotary:s.street.cost} 🪙</small></button>`).join(``)}</div>`);for(let t of e)Z(`path-`+t).onclick=()=>{i7=t,y7=void 0,a7=!1,o7=`street`,y5=0,Q.close(),vS(`road`)}}if(Z(`hideMenu`).onclick=()=>Q.close(),Q.querySelector(`.goal`).insertAdjacentHTML(`beforebegin`,`<div class="transport"><button id="transit">🚌 ${Cn.title}</button><button id="railMenu">🚋 ${wn.menu}</button></div>`),Z(`railMenu`).onclick=()=>{s9=`rail`,x7()},Z(`transit`).onclick=()=>{s9=`transit`,S7()},Z(`newRoad`).onclick=()=>C7(),Z(`widen`).onclick=()=>C7(!0),Z(`fly`).onclick=()=>C7(!1,!0),Z(`tunnel`).onclick=()=>C7(!1,!1,!0),t||n){Q.querySelector(`.goal`).textContent=n?un.tunnelHint:un.liftHint,Q.querySelector(`p`).textContent=n?un.tunnelRate+` · `+(W.tunnel+s.street.cost)+` 🪙`:un.liftRate+` · `+W.viaduct+` 🪙`;let e=n?[`bore`,`unbore`]:[`raise`,`lower`,`dismantle`];Q.querySelector(`.roadChoices`).innerHTML=e.map((e,t)=>`<button id="lift-${e}"><b><svg width="50" height="16" viewBox="0 0 50 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="${n&&!t?`M3 13H12Q12 2 25 2Q38 2 38 13H47M18 13Q18 6 25 6Q32 6 32 13`:[`M2 13L15 4H35L48 13M17 4V13M33 4V13`,`M3 13H47M25 2V10M20 6L25 11L30 6`,`M19 2L31 14M31 2L19 14`][n?2:t]}"/></svg></b>${un[e]}<em>${t?``:un.street}</em></button>`).join(``);for(let t of e)Z(`lift-`+t).onclick=()=>{i7=void 0,y7=t,a7=!1,o7=`street`,y5=0,Q.close(),vS(`road`)}}else{e&&(Z(`grade`).hidden=!0,Q.querySelector(`p`).hidden=!0);for(let t of o)Z(`way-`+t).onclick=()=>{i7=y7=void 0,a7=e,o7=t,y5=0,Q.close(),vS(`road`)};Z(`grade`).onclick=()=>{Q.close(),t9=void 0,vS(`grade`)}}}var w7={nature:[`oak`,`pine`,`palm`,`cherry`,`flowers`,`bush`,`forest`],street:[`bench`,`stop`,`lamp`,`bin`,`sign`,`clock`,`flag`,`monument`],park:[`fountain`,`statue`,`square`,`gazebo`,`play`],beach:[`pier`,`sunbed`,`umbrella`,`beacon`],garden:[`fence`,`wall`,`path`],terrain:[`raise`,`lower`,`level`,`smooth`,`lake`]},T7={oak:`🌳`,pine:`🌲`,palm:`🌴`,cherry:`🌸`,flowers:`🌷`,bush:`🌿`,forest:`🌲🌳`,stop:`🚏`,bench:`🪑`,lamp:`💡`,bin:`🗑️`,sign:`🪧`,clock:`🕰️`,flag:`🚩`,monument:`🏛️`,fountain:`⛲`,statue:`🗿`,square:`🏘️`,gazebo:`🛖`,play:`🛝`,pier:`⚓`,sunbed:`🏖️`,umbrella:`⛱️`,beacon:`🌊`,fence:`🪵`,wall:`🧱`,path:`👣`,raise:`⛰️`,lower:`⛏️`,smooth:`〰️`,level:`🟩`,lake:`💧`},E7=`nature`,e9=`oak`,t9;function n9(){Q.dataset.view=`decor`;let e=Object.keys(w7),t={...f,...p};Q.innerHTML=`<div class="heading">${yn.title}<button id="hideMenu">×</button></div>
 <div class="greenTabs">${e.map(e=>`<button id="green-${e}" aria-pressed="${E7===e}">${yn[e]}</button>`).join(``)}</div>
 <div class="greenCards">${w7[E7].map(e=>`<button id="plant-${e}"><span>${T7[e]}</span>${yn[e]}<em>${t[e]} 🪙${eb(e)?` / `+yn.per:``}</em></button>`).join(``)}</div>
 <p>${E7===`terrain`?yn.open:E7===`beach`?yn.shore:yn.tips}</p>`,Z(`hideMenu`).onclick=()=>Q.close();for(let t of e)Z(`green-`+t).onclick=()=>{E7=t,n9()};for(let e of w7[E7])Z(`plant-`+e).onclick=()=>{e===`stop`?(s9=`transit`,S7()):(Q.close(),y5=0,Object.hasOwn(p,e)?(t9=e,vS(`grade`)):(e9=e,vS(`decor`)))}}var Q=document.createElement(`dialog`);Q.id=`panel`,document.body.append(Q);var r9=document.createElement(`button`);r9.id=`stats`,document.body.append(r9);var i9=document.createElement(`button`);i9.id=`crest`;var a9=document.querySelector(`header svg`);a9.replaceWith(i9),i9.append(a9),i9.onclick=()=>{s9=`story`,rS(J,$.uid||`local`,!$.active,!0),Q.showModal()};var o9=o6(J.board,J.rate),s9=`budget`,c9=e=>(e>=0?`+`:``)+e,l9=document.createElement(`div`);l9.id=`pins`,document.body.append(l9);var u9=[];function d9(e,t,n,r=!1){let i=document.createElement(`div`);i.className=r?`gate`:`offline`,i.textContent=t,i.title=r?L.gate:L.isolated,l9.append(i),u9.push({node:i,point:T(e),height:n})}var f9=function(e,t,n){let r,i=new el,a=new om().rotateX(-Math.PI/2);e.add(i);let o=(e,t)=>new _d({color:e,opacity:t,transparent:!0,depthWrite:!1,depthTest:!1}),s=o(1652805,.39),c=o(1464131,.77),l=o(0xfffddd,1);function u(e,t,n,r,o,s){if(!n||!r)return;let c=new lf(a,o);c.position.set(e,.04,t),c.scale.set(n,1,r),c.renderOrder=s,i.add(c)}let d,f,p=``,m=document.createElement(`dialog`);m.id=`parcel`;let h=document.createElement(`h3`),g=document.createElement(`p`),_=document.createElement(`button`),v=document.createElement(`button`);v.textContent=L.cancel,v.onclick=()=>m.close(),m.append(h,g,_,v),document.body.append(m);function y(e){if(r&&e===r.side){let t=r;f=e,h.textContent=cn[e]+` · `+er.title,g.textContent=er.rows+` · `+t.price+` 🪙`+(t.water?`
`+t.water+er.water+t.discount+` 🪙`:``)+(t.pass?`
`+er.tunnel:``)+`
`+er.cash+d.cash+` 🪙`,_.disabled=d.cash<t.price,_.textContent=_.disabled?L.funds:cn.buy,_.onclick=async()=>{_.disabled=!0,m.close(),await n(t.tier,t.price)},m.open||m.showModal();return}let i=v6(d,e);i?(f=e,h.textContent=cn[e]+` · `+cn.buy,g.textContent=`+`+(i.size-g6(d)[e])+` `+cn.rows+` · `+(i.price?i.price+` 🪙 · `+i.people+` `+cn.free:cn.zero),_.disabled=d.cash<i.price,_.textContent=_.disabled?L.funds:cn.buy,_.onclick=()=>{m.close(),t(e,i.size)},m.open||m.showModal()):m.close()}let b=m6.map(e=>{let t=document.createElement(`button`);return t.className=`expandEdge`,t.id=`expand-`+e,t.hidden=!0,t.title=cn[e]+` · `+cn.buy,t.setAttribute(`aria-label`,t.title),t.textContent=`+`,t.onclick=()=>y(e),document.body.append(t),{side:e,button:t}});return{update:function(e,t){d=e,r=t?w3(e,t):void 0,m.open&&f&&y(f);let n=g6(e),a=e.boulevard&&e.wards?.find(e=>e.owner===t),o=a?a.cells.map(e=>e.split(`,`).map(Number)):[],h=JSON.stringify([n,a&&a.id,r?.tier]);if(p===h)return;p=h,i.clear();let g=(a?Math.min(...o.map(e=>e[0])):-n.west)-.5,_=(a?Math.max(...o.map(e=>e[0])):n.east)+.5,v=(a?Math.min(...o.map(e=>e[1])):-n.north)-.5,b=(a?Math.max(...o.map(e=>e[1])):n.south)+.5,x=(g+_)/2,S=(v+b)/2,C=Math.max(...Object.values(n))+60;u((g-C)/2,0,C+g,2*C,s,2),u((_+C)/2,0,C-_,2*C,s,2),u(x,(v-C)/2,_-g,C+v,s,2),u(x,(b+C)/2,_-g,C-b,s,2);for(let[e,t,n]of[[c,.26,3],[l,.116,4]]){for(let r of[g,_])u(r,S,t,b-v,e,n);for(let r of[v,b])u(x,r,_-g,t,e,n)}},draw:function(e,t,n,i,a=!1){let o=g6(d);for(let{side:s,button:c}of b){let l=s===`east`||s===`west`,u=s===`west`||s===`north`?-1:1,f=r?r.edge+u*1.25:u*(o[s]+1.65),p=Math.min(o.east-2,Math.max(-o.west+2,t)),m=Math.min(o.south-2,Math.max(-o.north+2,n)),h=new U(l?f:p,0,l?r?r.z+.5:s===`east`&&Math.abs(m+1)<92/i?-1+(m>0?92:-92)/i:m:f).project(e),g=(1+h.x)*innerWidth/2,_=(1-h.y)*innerHeight/2;c.hidden=a||(r?r.side!==s:!v6(d,s))||g<24||Math.abs(f-(l?t:n))>11||g>innerWidth-(r?74:95)||_<100||_>innerHeight-87,c.style.left=g+`px`,c.style.top=_+`px`}},modal:m,group:i}}(gx,(e,t)=>yS({type:`expand`,side:e,size:t}),(e,t)=>$.grow(e,t)),p9=!1,m9=``,h9=0;function g9(){if(m9&&!$.active)try{s8({title:m9,city:J,camera:d5})}catch{Z(`online`).textContent=fn.failed,window.alert(fn.failed),clearInterval(h9)}}window.addEventListener(`pagehide`,g9);var $=function(e,t,n,r,a,o){let s=document.createElement(`dialog`),c=document.createElement(`button`),l=document.createElement(`div`);c.id=`online`,c.textContent=`☰ `+fn.main,s.id=`coop`,l.id=`notice`,l.hidden=!0,document.querySelector(`header div`).append(c),document.body.append(s,l);let u,d,f=``,p=!1,m=!1,h=0,g=0,_=new Map,y=[`#1d735c`,`#ae5237`,`#3f61a5`,`#934882`,`#725732`,`#077288`,`#bc355b`,`#616f29`,`#6455ab`,`#405c69`],x=e=>y[Object.keys(d.players).indexOf(e)],S=e=>s.querySelector(`#`+e),C=e=>s.querySelector(`#`+e);function T(e){let t=s.open?S(`feedback`):l;t.hidden=!1,t.textContent=e,clearTimeout(h),h=window.setTimeout(()=>t.hidden=!0,5e3)}function E(e){let t=e instanceof Error?e.message:`network`;/permission.denied/i.test(t)?T(dn.errors.rules):T(Object.hasOwn(dn.errors,t)?dn.errors[t]:dn.errors.network)}async function D(e){if(!d||!u)return!1;if(p)return e.type!==`tick`&&T(dn.wait),!1;p=!0;try{return await u.send(e),!0}catch(e){return E(e),!1}finally{p=!1}}let O=`<div class="heading"><b id="heading"></b><button id="dismissOnline" aria-label="`+dn.close+`">×</button></div><div id="feedback" hidden></div>`,k=new URL(location.href),j=k.searchParams.get(`city`)||``,ee=-1;function M(e,t){return e.players[t.uid].name+` · `+(t.to?`→ `+e.players[t.to].name+` · `+t.amount+` 🪙`:t.text)}let te=0,ne=document.getElementById(`badge`);function ie(e){s.dataset.chat=String(e),e&&(te=0,ne.hidden=!0)}let ae;function N(){s.innerHTML=O+`<div class="account"><div id="boulevardMap"></div><div class="pair"><input id="invite" readonly><button id="copy">${dn.copy}</button></div>
 <h3>${dn.players}</h3><div id="players"></div>
 <details id="jointMenu"><summary>${R.title} · ${R.landTitle}</summary><div id="council"></div></details>
 <h3>🏛 ${dn.fund}</h3><div id="needFund"><p>${dn.price}</p><button id="buildFund">${dn.build} · ${W.fund} 🪙</button></div>
 <form id="transfer" class="pair"><select id="recipient" aria-label="${dn.partner}"></select><input id="amount" type="number" min="1" step="1" required placeholder="${dn.money}"><button>${dn.pay}</button></form>
 </div><div class="conversation"><h3>${dn.chat}</h3><div id="messages" aria-live="polite"></div>
 <form class="pair" id="chat"><input id="message" maxlength="240" required placeholder="${dn.write}"><button>${dn.send}</button></form>
 <div class="pair"><button id="ping">${dn.ping}</button>${[`👋`,`💚`,`👏`].map((e,t)=>`<button id="emo`+t+`">`+e+`</button>`).join(``)}</div>
 </div><div class="account"><p>${dn.saved}</p><button id="soloCopy">${_n.online}</button><button id="leave">${dn.leave}</button></div>`,ae=function(e,t,n,r,a){let o=``,s=``,c=(e,t,n=``)=>{let r=document.createElement(`button`);return r.type=`button`,r.textContent=e,r.onclick=t,n&&(r.id=n),r},l=(e,t=!1)=>{let n=document.createElement(`input`);return n.placeholder=e,n.setAttribute(`aria-label`,e),t&&(n.type=`number`,n.min=`1`,n.step=`1`,n.inputMode=`numeric`),n};return(u,d)=>{let f=u.council,p=Object.keys(u.players),m=e=>u.players[e]?.name??``,h=e=>[e.x+21,e.z+21].join(`, `),g=d&&P(d),_=g?u.city.board[g]:void 0,y=g&&f?.plots[g],x=e.querySelector(`#pledge`),S=f?.projects.find(e=>e.state===`open`);x&&S&&(x.max=String(Math.min(u.players[t].cash,b(S.kind)-gb(S).paid)),x.valueAsNumber>Number(x.max)&&(x.value=x.max));let C=JSON.stringify([f,p,g,_?.owner,_?.kind,d&&_6(u.city,d)]);if(C===o)return;o=C;let T=e.querySelector(`#pledge`)?.value,E=f?.projects.find(e=>e.state===`open`),D=JSON.stringify([E?.id,g]),O=D===s;s=D,e.replaceChildren();let k=t=>{let n=document.createElement(`article`),r=document.createElement(`h3`);return r.textContent=t,n.append(r),e.append(n),n};function j(e,t){let n=document.createElement(`p`);n.textContent=t,e.append(n)}let ee=k(R.title);if(j(ee,R.help),!E){let e=document.createElement(`div`);e.className=`civicGrid`;for(let t of v)e.append(c(d8(t)+` · `+b(t)+` 🪙`+(t===`bridge`?``:`
`+w(t)),()=>r(t),`proposal-`+t));ee.append(e),j(ee,R.projectHint)}for(let e of[...f?.projects??[]].reverse()){let{yes:r,need:i,paid:o}=gb(e),s=b(e.kind),d=e.id,f=k(d8(e.kind)+` · `+(e.state===`open`?r>=i?R.funding:R.noVote:R[e.state]));j(f,m(e.author)+` · `+h(e.at)+` · `+R.vote+` `+r+`/`+i),f.append(c(R.focus,()=>a(e.at)));let p=document.createElement(`progress`);p.max=s,p.value=o,f.append(p),j(f,R.ledger+` · `+o+` / `+s+` 🪙`);for(let[t,n]of Object.entries(e.paid))j(f,m(t)+` +`+n+` 🪙`);if(e.state===`open`){if(r<i){for(let t of e.members)j(f,(e.votes[t]===void 0?`○ `:e.votes[t]?`✓ `:`✕ `)+m(t));if(e.members.includes(t))for(let e of[!0,!1])f.append(c(e?R.yes:R.no,()=>n({type:`civic`,op:`vote`,id:d,yes:e}),e?`support`:`oppose`))}else{let r=l(R.amount,!0);r.id=`pledge`,r.max=String(Math.min(u.players[t].cash,s-o)),r.value=O&&T?String(Math.min(Number(T),Number(r.max))):r.max,f.append(r,c(R.contribute,()=>n({type:`civic`,op:`give`,id:d,amount:r.valueAsNumber}),`give`)),e.paid[t]&&f.append(c(R.withdraw,()=>n({type:`civic`,op:`withdraw`,id:d}),`withdraw`))}(e.author===t||u.host===t)&&f.append(c(R.cancel,()=>n({type:`civic`,op:`cancel`,id:d}),`voidProject`))}}let M=k(R.landTitle);if(d&&g&&_6(u.city,d)){let e={x:d.x,z:d.z};j(M,h(e)+(y?` · `+R.plot+` · `+m(y):``));let r=l(R.note);r.id=`mapNote`,r.maxLength=40,r.value=f?.notes.find(e=>e.uid===t&&P(e.at)===g)?.text??``,M.append(r,c(R.save,()=>n({type:`civic`,op:`note`,at:e,text:r.value}),`saveNote`));let a=!A(u.city.board)[g]&&!re(e.x,e.z)&&!ce(e.x,e.z,S6(u.city))?.water;if(!u.city.boulevard&&a&&!y&&M.append(c(R.claim+` · 100 🪙`,()=>n({type:`civic`,op:`claim`,at:e}),`buyPlot`)),a&&y===t||_?.owner===t&&am(_.kind)&&(!u.city.boulevard||i(_.kind)&&_.kind!==`fund`)){j(M,R.details);let r=document.createElement(`select`);r.id=`offerBuyer`,r.add(new Option(R.partner,``));for(let e of p)e!==t&&r.add(new Option(m(e),e));let o=l(R.price,!0);o.id=`offerPrice`,M.append(r,o);let s=t=>M.append(c(R[t]+` · `+R.offer,()=>n({type:`civic`,op:`offer`,at:e,buyer:r.value,amount:o.valueAsNumber,mode:t}),`offer-`+t));a?s(`land`):_&&(!u.city.boulevard&&!_.contracts?.length&&s(`sale`),i(_.kind)&&_.kind!==`fund`&&s(`access`))}}else j(M,R.target);u.city.boulevard||j(M,R.landHelp);for(let e of f?.notes??[])M.append(c(`📌 `+m(e.uid)+` · `+e.text,()=>a(e.at)));for(let e of[...f?.deals??[]].reverse()){let r=e.id,i=k(R[e.mode]+` · `+(e.state===`open`?R.active:e.state===`done`?R.done:e.state===`released`?R.released:R.void));j(i,m(e.seller)+` → `+m(e.buyer)+` · `+e.amount+` 🪙`),j(i,(e.title&&am(e.title)?L[e.title]+` · `:``)+h(e.at)),i.append(c(R.focus,()=>a(e.at))),e.state===`done`&&e.mode===`access`&&t===e.buyer&&i.append(c(R.release+` · `+R.free,()=>n({type:`civic`,op:`release`,id:r}))),e.state===`open`&&(t===e.buyer&&i.append(c(R.accept,()=>n({type:`civic`,op:`accept`,id:r}),`accept-`+r)),t===e.buyer||t===e.seller)&&i.append(c(R.decline,()=>n({type:`civic`,op:`decline`,id:r})))}}}(S(`council`),f,D,e=>{s.close(),t(e)},e=>{s.close(),t(`move`),a(e)}),S(`heading`).textContent=d.title,S(`soloCopy`).onclick=()=>o8({title:d.title,city:{...v8(d,f),story:d.city.story?p6(d.city.story,f):void 0},camera:le}),c.textContent=`● `+dn.button,S(`dismissOnline`).onclick=()=>s.close(),C(`invite`).value=k.href,S(`copy`).onclick=async()=>{C(`invite`).select();try{await navigator.clipboard.writeText(k.href),T(dn.copied)}catch{C(`invite`).focus(),C(`invite`).select()}},S(`buildFund`).onclick=()=>{s.close(),t(`fund`)},S(`ping`).onclick=()=>{s.close(),t(`move`),m=!0,T(dn.place)},S(`leave`).onclick=()=>{k.searchParams.delete(`city`),location.assign(k.href)},S(`chat`).onsubmit=async e=>{e.preventDefault();let t=C(`message`);await D({type:`chat`,text:t.value})&&(t.value=``)};for(let e=0;e<3;e++){let t=S(`emo`+e);t.onclick=()=>void D({type:`chat`,text:t.textContent})}S(`transfer`).onsubmit=async e=>{e.preventDefault(),await D({type:`pay`,to:C(`recipient`).value,amount:C(`amount`).valueAsNumber})&&(C(`amount`).value=``,T(dn.ok))}}function oe(){if(!d)return;(function(e){let n=S(`boulevardMap`);if(!e.city.boulevard)return;let r=e.city.wards?.find(e=>e.owner===f);if(r){let i=w3(e.city,f);if(!i||n.dataset.size===String(r.cells.length))return;n.dataset.size=String(r.cells.length),n.textContent=En.own+` · `+r.name+` · `+r.cells.length+er.unit;let o=document.createElement(`button`);o.id=`rearGo`,o.textContent=er.find+` · `+i.price+` 🪙`,o.onclick=()=>{s.close(),t(`move`),a({x:i.edge,z:i.z})},n.append(o)}else{if(!n.childElementCount){n.innerHTML=`<h3>${En.title}</h3><p>${En.guide}</p><div class="lotGrid"><span>${En.west}</span><span>${En.east}</span></div><input id="lotName" maxlength="24" placeholder="${En.name}" aria-label="${En.name}"><button id="lotJoin" disabled>${En.claim}</button>`;let e=S(`lotJoin`),t=-1,r=()=>e.disabled=t<0||!C(`lotName`).value.trim()||S(`slot`+t).disabled;C(`lotName`).oninput=r,x3.forEach((e,i)=>{let a=document.createElement(`button`);a.id=`slot`+i,a.onclick=()=>{t>=0&&S(`slot`+t).classList.remove(`picked`),t=i,a.classList.add(`picked`),r()},n.querySelector(`.lotGrid`).append(a)}),e.onclick=async()=>{e.disabled=!0,await D({type:`settle`,slot:t,name:C(`lotName`).value.trim()})?s.close():(r(),T(En.again))}}x3.forEach(({a:t},n)=>{let r=e.city.wards?.find(e=>e.cells.includes(t.x+`,`+t.z)),i=S(`slot`+n);i.disabled=!!r,i.textContent=r?.name??(n%2?En.east:En.west)+` `+(1+Math.floor(n/2)),r&&i.classList.contains(`picked`)&&(S(`lotJoin`).disabled=!0)})}})(d);let e=d,n=S(`recipient`),i=n.value;n.replaceChildren(new Option(dn.partner,``)),S(`players`).replaceChildren();for(let[t,r]of Object.entries(e.players)){let e=document.createElement(`div`),i=document.createElement(`b`);e.style.color=x(t),e.textContent=`● `+r.name+(t===f?` `+dn.you:``),i.textContent=r.cash.toLocaleString(`tr-TR`)+` 🪙`,e.append(i),S(`players`).append(e),t!==f&&n.add(new Option(r.name,t))}n.value=i,ae?.(e,r()),S(`needFund`).hidden=y8(e.city),S(`transfer`).hidden=!S(`needFund`).hidden,S(`messages`).replaceChildren(...e.log.map(t=>{let n=document.createElement(`div`);return n.textContent=M(e,t),n.style.color=x(t.uid),n})),S(`messages`).scrollTop=S(`messages`).scrollHeight}c.onclick=()=>{d?(ie(!1),s.showModal(),oe()):se.show(`home`)};let se=function(e,t,n,r){let i,a=`home`,o=`home`,s=!1,c=document.querySelector(`header strong`),l=new URL(location.href);function u(t){c.textContent=t,c.setAttribute(`title`,t),document.body.classList.remove(`opening`),e.classList.remove(`lobby`),e.close(),e.oncancel=null}function d(c,l=``,p=``){if(r())return;a=c,e.classList.add(`lobby`),e.innerHTML=`<div class="brand"></div><h2></h2><div id="feedback" hidden></div><form></form>`;let m=e.querySelector(`form`);m.onsubmit=e=>e.preventDefault();let h=e.querySelector(`h2`),g=e.querySelector(`.brand`),_=document.querySelector(`header svg`).cloneNode(!0);_.querySelector(`clipPath`).id=`menuDisc`,_.querySelector(`g`).setAttribute(`clip-path`,`url(#menuDisc)`),g.append(_,on.title);let v=(e,t,n,r=``)=>{let i=document.createElement(`button`);if(i.id=e,i.type=`button`,i.textContent=t,i.onclick=n,r){let e=document.createElement(`small`);e.textContent=r,i.append(e)}return m.append(i),i},y=(e,t,n=24)=>{let r=document.createElement(`input`);return r.id=e,r.placeholder=t,r.setAttribute(`aria-label`,t),r.maxLength=n,r.required=!0,m.append(r),r};function b(e){let t=document.createElement(`p`);t.textContent=e,m.append(t)}function x(e,t,n){let r=v(e,t,()=>{});r.type=`submit`,m.onsubmit=e=>{e.preventDefault(),n()}}let S=f8(`solo45`,void 0),C=t=>{let n=e.querySelector(`#feedback`);n.hidden=!1,n.textContent=t};function w(){try{return S&&a8(S),!0}catch{return C(_n.failed),!1}}if(c===`archive`){h.textContent=_n.title,b(_n.hint),S&&(v(`downloadCity`,_n.export,()=>o8(S),S.title+` · `+fn.day+` `+S.city.day),v(`backupNow`,_n.save,()=>{w()&&d(`archive`)}));let t=document.createElement(`input`);t.type=`file`,t.accept=`.json,application/json`,t.hidden=!0,t.id=`backupFile`,m.append(t),v(`importCity`,_n.import,()=>t.click()),t.onchange=async()=>{let n=t.files?.[0];if(n)try{if(n.size>8388608)throw Error();let r=r8(await n.text());if(!t.isConnected||!e.open)return;i=r,d(`review`)}catch{C(_n.invalid),t.value=``}};let n=i8();n.length||b(_n.empty),n.forEach(({save:e,time:t},n)=>v(`snapshot`+n,e.title+` · `+fn.day+` `+e.city.day,()=>{i=e,d(`review`)},new Date(t).toLocaleString(`tr-TR`)))}else if(c===`review`&&i){let e=i;h.textContent=e.title,b(fn.day+` `+e.city.day+` · 🪙 `+e.city.cash.toLocaleString(`tr-TR`)),b(_n.warn),v(`loadBackup`,_n.confirm,()=>{if(w()){try{s8(e,!!S)}catch{C(_n.failed);return}s=!0,u(e.title),t(e.title,e),i=void 0}}),v(`downloadSnapshot`,_n.export,()=>o8(e))}else if(c===`home`||c===`new`){if(c===`home`)h.textContent=fn.tag,v(`newCity`,`＋  `+fn.newCity,()=>d(`new`)),v(`continue`,fn.resume,()=>{S&&(s=!0,u(S.title),t(S.title,S))},S?S.title+` · `+fn.day+` `+S.city.day:fn.local).disabled=!S,v(`multiplayer`,fn.multi,()=>d(`multi`)),v(`archive`,_n.title,()=>d(`archive`));else{h.textContent=fn.newCity;let e=y(`soloTitle`,dn.title);b(S?S.title+` · `+fn.replace:fn.save),x(`startCity`,S?fn.confirm:fn.start,()=>{let n=l3(e.value);n?w()&&(s=!0,u(n),t(n)):(e.setCustomValidity(dn.errors.name),e.reportValidity())}),e.oninput=()=>e.setCustomValidity(``)}}else if(c===`multi`)h.textContent=fn.multi,v(`hostCity`,dn.create,()=>d(`create`)),v(`joinCity`,fn.join,()=>{o=`multi`,d(`join`)}),v(`past`,fn.history,()=>d(`history`)),b(dn.hint);else if(c===`history`){h.textContent=fn.history;let e=p8();e.length||b(fn.empty),e.forEach((e,t)=>v(`visit`+t,e.title,()=>{o=`history`,d(`join`,e.code,e.title)},e.code))}else{let e=c===`create`;h.textContent=e?dn.create:fn.join,l&&b(p||fn.guest);let t=y(`nick`,fn.nickname);t.value=localStorage.getItem(`cityNick`)||``;let r=e?y(`townTitle`,dn.title):void 0,i=!1;if(e){let e=v(`boulevard`,En.classic,()=>{i=!i,e.textContent=i?En.mode:En.classic,e.setAttribute(`aria-pressed`,String(i))});b(En.hint)}let a=!e&&!l?y(`joinCode`,dn.code,1024):void 0;x(c,e?dn.create:dn.join,()=>n(e,t.value.trim(),r?.value.trim()??``,l||a?.value.trim().split(`city=`).pop()?.split(/[&#]/)[0]||``,i))}c!==`home`&&v(`back`,`← `+fn.back,f),s&&v(`returnGame`,fn.close,()=>{r()||e.close()}),e.oncancel=e=>{e.preventDefault(),f()},e.open||e.showModal()}function f(){r()||(a===`home`?s&&e.close():(a===`join`&&l.searchParams.has(`city`)&&(l.searchParams.delete(`city`),history.replaceState(null,``,l)),d(a===`join`?o:a===`review`?`archive`:a===`archive`||a===`new`||a===`multi`?`home`:`multi`)))}document.body.classList.add(`opening`);let p=l.searchParams.get(`city`);return o=`multi`,p&&/^[a-f0-9]{18}$/.test(p)?d(`join`,p):d(`home`),{show:d,close:u}}(s,o,async function(r,i,a,o,c){if(!p){if(!i||r&&!a)return T(dn.errors.name);if(!r&&!/^[a-f0-9]{18}$/.test(o))return T(dn.errors.code);p=!0,T(dn.pending);try{u??=await(await E8(async()=>{let{connect:e}=await import(`./firebase-client-CyUwFPbW.js`);return{connect:e}},[],import.meta.url)).connect(),j=await u.enter(r?``:o,a,i,c),f=u.uid,localStorage.setItem(`cityNick`,i),k.searchParams.set(`city`,j),history.replaceState(null,``,k),u.listen(n=>{let r=!d,i=r||n.rev!==d?.rev,a=n.city.day!==d?.city.day,o=n.log.at(-1);if(!r&&o&&n.log.length&&(!s.open||s.dataset.chat!==`true`)){let e=d.log,t=n.log.indexOf(e.at(-1)),r=n.log.length<50?n.log.slice(e.length):t>=0?n.log.slice(t+1):n.log,i=r.filter(e=>e.text&&e.uid!==f);i.length&&(te+=i.length,ne.textContent=String(te),ne.hidden=!1),r.length&&!s.open&&T(M(n,o))}let c=n.council?.deals.at(-1);!r&&c?.buyer===f&&c.id!==d?.council?.deals.at(-1)?.id&&T(R.newDeal+` · `+n.players[c.seller].name+` · `+c.amount+` 🪙`);let l=n.council?.projects.at(-1);if(r||!l||s.open||l.id===d?.council?.projects.at(-1)?.id&&l.state===d?.council?.projects.at(-1)?.state||T(l.state===`open`?R.proposed:R[l.state]),d=n,r&&(m8(j,n.title),se.close(n.title),t(`move`),N(),s.open||s.showModal()),n.city.competition){let e=n.city.attempts??[],t=`away:`+j+`:`+f,i=e=>e.day+`-`+e.actor;try{let a=localStorage.getItem(t);if(r){let t=e.slice(e.findIndex(e=>i(e)===a)+1).filter(e=>e.target===f);if(t.length){let e=document.createElement(`section`);e.id=`awayReport`;let r=document.createElement(`strong`);r.textContent=B.away+` · `+t.length,e.append(r);for(let r of t.reverse()){let t=document.createElement(`p`),i=r.at.x+`,`+r.at.z,a=n.city.board[i]?.incident,o=a?.kind===r.kind&&a.until===r.day+(r.kind===`health`?3:r.kind===`party`||r.kind===`blaze`?2:1);t.textContent=[r.day+`. `+B.day,B[r.kind],`(`+i+`)`,r.caught?n.players[r.actor].name:B.secret,r.success?o?B.ongoing+` `+(a.until-n.city.day)+` `+B.day:B.ended:B.fail].join(` · `),e.append(t)}S(`boulevardMap`).before(e)}}e.length&&localStorage.setItem(t,i(e.at(-1)))}catch{}}(i||a||n.players[f].cash!==ee)&&e(v8(n,f),i||a),ee=n.players[f].cash,oe()},(e,t,r,i)=>{if(!d||!Object.hasOwn(d.players,e)||Date.now()-i>6e3)return;let a=r===`ping`?`📍`:Object.hasOwn(L,r)&&typeof L[r]==`string`?String(L[r]):``;_.set(e,{point:t,text:d.players[e].name+` `+a,color:x(e),time:i}),n()},E),setInterval(()=>{d&&!document.hidden&&u.clock()-d.clock>=W.daySeconds*1e3&&D({type:`tick`})},5e3)}catch(e){E(e)}finally{p=!1}}},()=>p);return setInterval(()=>{for(let[e,t]of _)Date.now()-t.time>6e3&&(_.delete(e),n())},1e3),window.addEventListener(`offline`,()=>{d&&T(dn.offline)}),{incident:e=>D(e),pricing:(e,t)=>D({type:`pricing`,at:{x:e.x,z:e.z},price:t}),grow:(e,t)=>D({type:`grow`,tier:e,price:t}),get council(){return d?.council},async propose(e,t){return await D({type:`civic`,op:`propose`,kind:e,at:{x:t.x,z:t.z}})?(ie(!1),s.showModal(),oe(),S(`jointMenu`).setAttribute(`open`,``),S(`jointMenu`).scrollIntoView(),!0):!1},ready:()=>Date.now()-g>=1200,chat(){d?(ie(!0),s.showModal(),oe(),C(`message`).focus()):se.show(`multi`)},openFund(){d&&(ie(!1),s.showModal(),oe(),S(`transfer`).scrollIntoView({block:`center`}))},panel:s,marks:_,get uid(){return f},get active(){return!!d},get host(){return!d||f===d.host},ownerColor:e=>d&&e?x(e):void 0,owner:e=>e?d?.players[e]?.name:``,play:e=>D({type:`play`,cmd:e}),signal(e,t,n=!1){e&&d&&u&&(!m||n)&&(!m&&Date.now()-g<1200||(g=Date.now(),u.signal(e,m?`ping`:t).catch(E),m&&(g+=4e3),m=!1))}}}((e,t)=>{t&&_5.track(!m9&&p9&&!r5.matches?J.board:void 0,e.board,performance.now()),!m9&&p9&&oS(J,e,$.uid),(m9||!p9)&&(d5={...u5},p9=!0,clearInterval(h9),m9=``);let n=e.boulevard&&e.wards?.find(e=>e.owner===$.uid);!e.boulevard||J.boulevard&&J.wards?.some(e=>e.owner===$.uid)||(d5={...u5,...n?{x:b3(n).x<10?5:15,z:b3(n).z+.5}:{x:10,z:0},angle:0,scale:innerWidth<innerHeight?.65:.78});let r=J.boulevard&&J.wards?.find(e=>e.owner===$.uid);if(n&&r&&n.cells.length>r.cells.length){let[e,t]=n.cells.at(-48).split(`,`).map(Number);d5={...d5,x:e+1.5,z:t+5.5,selected:null},E5(`expand`)}J={...e,multiLot:!0,legacyRadius:!1},nS(),t&&dC(),_S()},vS,()=>{nS(),p5=!0},()=>d5.selected??null,e=>{d5={...d5,x:e.x,z:e.z},m5({type:`select`,...e})},(e,t)=>{_5.track(void 0,{},0),Cx=-1,xx=`auto`,m9=e,J=t?{...t.city,multiLot:!0,legacyRadius:!1}:b6(),J.jobs=!0,J.production=!0,J=u6(J,!t),d5=t?.camera??{...u5},vS(`move`),nS(),dC(),_S(),g9(),clearInterval(h9),h9=window.setInterval(()=>{$.panel.open||yS({type:`day`})},W.daySeconds*1e3)}),_9=`off`,v9=function(){let e=document.createElement(`canvas`);e.id=`tunnelOverlay`,e.hidden=!0,document.body.append(e);let t=e.getContext(`2d`),n=[];return{draw:(r,i,a,o,s,c)=>{if(n.length=0,e.hidden=!s,!s)return;let l=Math.min(devicePixelRatio,2),u=innerWidth,d=innerHeight;(e.width!==Math.round(u*l)||e.height!==Math.round(d*l))&&(e.width=Math.round(u*l),e.height=Math.round(d*l)),t.setTransform(l,0,0,l,0,0),t.clearRect(0,0,u,d),t.fillStyle=s===`map`?`rgba(10,31,47,.68)`:`rgba(12,37,49,.28)`,t.fillRect(0,0,u,d);let f=e=>{let t=new U(e.x,se(e.x,e.z,a)+.08,e.z).project(r);return[(1+t.x)*u/2,(1-t.y)*d/2]},p=Math.max(5,o*.48);function m(e,r,i){let a=f(e),o=f(r);function s(e,n){t.strokeStyle=e,t.lineWidth=n,t.stroke()}i===`#74e4ed`&&n.push({x:a[0],y:a[1],dx:o[0]-a[0],dy:o[1]-a[1],at:e}),t.beginPath(),t.moveTo(...a),t.lineTo(...o),t.lineCap=`round`,s(`#14283b`,p+5),s(i,p),s(`#254557`,p*.7),t.setLineDash([p*.24,p*.42]),s(i,Math.max(1.6,p*.085)),t.setLineDash([]);for(let e of[a,o])t.beginPath(),t.arc(...e,p*.55,0,Math.PI*2),t.fillStyle=`#193548`,t.fill(),s(i===`#74e4ed`?`#ffc365`:i,Math.max(2,p*.19))}for(let e of Object.values(i))e.span&&e.tunnel&&e.x<=e.span.x&&e.z<=e.span.z&&m(e,e.span,`#74e4ed`);c?.cells.length&&m(c.cells[0],c.cells.at(-1),c.bad?`#ff8274`:`#56f3a9`)},pick:function(e,t,r){let i=Math.max(18,r*.42),a;for(let r of n){let n=e-r.x,o=t-r.y,s=Math.max(0,Math.min(1,(n*r.dx+o*r.dy)/(r.dx*r.dx+r.dy*r.dy||1))),c=Math.hypot(n-s*r.dx,o-s*r.dy);c<i&&(i=c,a=r.at)}return a&&{x:a.x,z:a.z}}}}(),y9=e=>e===`bore`||e===`unbore`,b9=!1,x9,S9=document.createElement(`button`);S9.id=`layers`,S9.title=mn.title,S9.setAttribute(`aria-label`,mn.title),S9.innerHTML=`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 7L12 2L22 7L12 12Z M2 12L12 17L22 12 M2 17L12 22L22 17"/></svg>`,document.querySelector(`nav`).prepend(S9);var C9=document.createElement(`div`);C9.id=`picker`,C9.popover=`auto`,S9.popoverTargetElement=C9;var w9=document.createElement(`button`);w9.id=`legend`,document.body.append(C9,w9),w9.hidden=!0;for(let e of Object.keys(pn)){let t=document.createElement(`button`);t.id=`map-`+e,t.textContent=pn[e],C9.append(t),t.onclick=()=>tS(e)}var T9=function(e,t,n,r){let i=document.createElement(`dialog`);i.id=`incident`,document.body.append(i);let a,s=!1;function c(e){return[B[e.kind],e.success?B.ok:B.fail,e.caught?B.caught:``].filter(Boolean).join(` · `)}function l(){let r=e(),a=rr(i,`details`,``);rr(a,`summary`,B.log);for(let e of[...r.attempts??[]].reverse()){let r=e.caught||e.actor===t()?n(e.actor):B.secret;rr(a,`p`,e.day+`. `+B.day+` · `+r+` → `+n(e.target)+` (`+P(e.at)+`) · `+c(e))}r.attempts?.length||rr(a,`p`,B.none)}function u(d=``){let f=e(),p=a&&f.board[P(a)];i.replaceChildren();let m=rr(i,`div`,``);m.className=`heading`,rr(m,`strong`,p&&o(p.kind)?B.title+` · `+(p.names?.place||L[p.kind]):B.log);let h=rr(m,`button`,`×`);if(h.id=`closeIncident`,h.setAttribute(`aria-label`,B.back),h.onclick=()=>i.close(),d){let e=rr(i,`div`,d);e.id=`incidentResult`}if(!p||!o(p.kind)||!p.owner){l(),i.querySelector(`details`).open=!0;return}rr(i,`p`,n(p.owner)+` · `+B.total+` `+f.cash+` 🪙`);let g=Math.max(0,(f.nextAttempt?.[t()]??0)-f.day);g&&p.owner!==t()&&rr(i,`b`,B.wait+` · `+g+` `+B.day);function _(n,o,l){let d=rr(n,`button`,(o.type===`repair`?B.repair:B.confirm)+` · `+l+` 🪙`);d.id=o.type===`repair`?`repairNow`:`try-`+o.kind,l>f.cash?(d.disabled=!0,d.textContent=B.funds):d.onclick=()=>{i.querySelectorAll(`article button`).forEach(e=>e.disabled=!0);let d=rr(n,`button`,B.pay+` · `+l+` 🪙`);d.id=`confirmIncident`;let f=rr(n,`button`,B.cancel);f.onclick=()=>u(),d.onclick=async()=>{if(s)return;s=!0,d.disabled=!0;let n=await r(o);if(s=!1,!i.open||!a||P(a)!==P(p))return;let l=e().attempts?.slice().reverse().find(e=>e.actor===t());u(n?o.type===`repair`?B.fixed:l?c(l):B.refresh:B.refresh),i.scrollTop=0},d.scrollIntoView({block:`nearest`})}}if(p.incident){let e=rr(i,`article`,``);rr(e,`strong`,p.incident.kind===`blaze`?B.damage:B[p.incident.kind]),rr(e,`small`,B[`${p.incident.kind}Result`]),rr(e,`p`,B.until+` `+(p.incident.until-f.day)+` `+B.day),p.owner===t()&&p.incident.kind===`blaze`&&_(e,{type:`repair`,at:{x:p.x,z:p.z},until:p.incident.until},p.incident.repair)}else if(p.owner!==t()){rr(i,`small`,B.warning);let e=rn(f,t(),p),n=rr(i,`div`,``);n.id=`schemes`;for(let r of[`blaze`,`party`,`health`,`cooler`,`delay`,`neon`,`festival`]){let a=an(f,t(),p,r,e);if(!a)continue;let o=rr(i,`article`,``);o.id=`scheme-`+r;let s=rr(n,`button`,B[r].split(` `)[0]);s.title=B[r],s.setAttribute(`aria-label`,B[r]),s.onclick=()=>o.scrollIntoView({block:`start`}),rr(o,`strong`,B[r]),rr(o,`b`,B.chance+` %`+a.action.chance+` · `+a.action.fee+` 🪙`),rr(o,`p`,r===`blaze`?B.fire+` · `+(Number.isFinite(a.nearest)?a.nearest+` `+B.roads:B.far)+` · `+B.load+` %`+a.traffic:r===`party`?B.green+` `+a.green+` · `+B.houses+` `+a.houses:{health:B.careTip,cooler:B.coolTip,delay:B.delayTip,neon:B.neonTip,festival:B.festivalTip}[r]+(a.defense?` · −`:` · `)+a.defense+` `+B.point),rr(o,`small`,B[`${r}Result`]),rr(o,`small`,B.detection+` %`+a.detection),a.block===`locked`?rr(o,`em`,B.locked+` · `+a.stores+`/`+en[r].stores+` `+B.shop+(en[r].people?` · `+a.people+`/`+en[r].people+` `+B.people:``)):a.block?rr(o,`em`,B[a.block]+(a.block===`needFood`?` · `+a.foodCount+`/3`:``)+(a.block===`wait`?` `+a.wait+` `+B.day:``)):_(o,a.action,a.action.fee)}}l()}return{open:function(e){a=e,u(),i.showModal(),i.scrollTop=0},modal:i,refresh:()=>{i.open&&!s&&!i.querySelector(`#confirmIncident, #incidentResult, details[open]`)&&u()}}}(()=>J,()=>$.uid,e=>$.owner(e),e=>$.incident(e)),E9=function(e,t,n,r,a,o,s,c){let l=hb(e,32),u=hb(e,33),d=document.createElement(`dialog`),f=document.createElement(`div`),p=document.createElement(`button`);d.id=`wards`,f.id=`wardBar`,f.hidden=!0,p.id=`map-wards`,p.textContent=Sn.title,document.body.append(d,f);let m=!1,h,g,_,v=!1,y=!1,b,x,S=(e,t,n)=>{let r=document.createElement(`button`);return r.id=e,r.textContent=t,r.onclick=n,r},C=(e,t)=>{let n=document.createElement(e);return n.textContent=t,n};function w(){let e=t();m&&(b!==e.wards||x!==e.cuts)&&(b=e.wards,x=e.cuts,l.draw(e,(e.wards??[]).map(e=>({color:p3[e.color],cells:e.cells})))),d.open&&_===void 0&&O(),h&&A()}function T(){m=!1,h=g=void 0,f.hidden=!0,d.close(),b=void 0,x=void 0,l.mesh.visible=u.mesh.visible=!1,document.body.classList.remove(`wardMode`),c()}function E(){m=!0,document.body.classList.add(`wardMode`),h=g=void 0,u.mesh.visible=!1,f.hidden=!1,f.replaceChildren(S(`wardList`,Sn.title,E),S(`wardExit`,Sn.finish,T)),_=void 0,w(),O(),d.open||d.showModal(),c()}function D(e){let t=C(`div`,``);t.className=`heading`,t.append(C(`b`,e),S(`wardClose`,`×`,()=>d.close())),d.replaceChildren(t)}function O(){let e=d.scrollTop;D(Sn.compare);let s=function(e,t){let n=(e.wards??[]).map(e=>({w:e,pop:0,happy:0,workers:0,employed:0,income:0,education:0,health:0})),r=new Map;for(let e of n)for(let t of e.w.cells)r.set(t,e);for(let[n,a]of Object.entries(e.board)){let e=r.get(n);if(!e||!t.active.has(n))continue;let o=t.houses.get(a);if(o){e.pop+=o.residents,e.happy+=o.happy*o.residents,e.workers+=Se(o.residents),e.employed+=t.labor.jobs.get(a)?.length??0;for(let t of[`education`,`health`])a3[t].some(e=>o.covered.has(e))&&(e[t]+=o.residents)}e.income+=o?.tax??t.commerce?.records.get(a)?.income??(i(a.kind)?-W.services[a.kind].fee+(t.support.get(a)?.credit??0):0)}return n}(t(),n());t().boulevard||d.append(S(`wardNew`,`＋ `+Sn.new,()=>k()),C(`p`,s.length?Sn.hint:Sn.empty));let c=(e,t)=>t?`%`+Math.round(e/t*100):Sn.emptyStat;for(let e of s){let{w:n}=e,i=C(`article`,``),s=C(`div`,``);i.style.setProperty(`--accent`,p3[n.color]),s.className=`wardActions`,s.append(C(`strong`,n.name),S(`wardFocus`+n.id,Sn.focus,()=>{d.close(),o(b3(n))})),!t().boulevard&&n.owner===r()&&s.append(S(`wardEdit`+n.id,Sn.edit,()=>k(n)));let l=C(`div`,``);l.className=`wardMetrics`;for(let[t,n]of[[Sn.pop,e.pop],[Sn.happy,c(e.happy,e.pop*100)],[Sn.idle,c(e.workers-e.employed,e.workers)],[Sn.income,Math.round(e.income)+` 🪙`],[Sn.school,c(e.education,e.pop)],[Sn.clinic,c(e.health,e.pop)]]){let e=C(`div`,String(t));e.append(C(`b`,String(n))),l.append(e)}let u=a(n.owner);i.append(s,C(`small`,n.cells.length+` `+Sn.cells+(u?` · `+Sn.owner+` `+u:``)),l),d.append(i)}d.scrollTop=e}function k(e){_=e?.id??0,v=!1,D(e?.name??Sn.new);let n=document.createElement(`input`);n.id=`wardName`,n.maxLength=24,n.placeholder=Sn.name,n.setAttribute(`aria-label`,Sn.name),n.value=e?.name??``;let i=C(`p`,``);i.role=`alert`;let a=a=>{let o=n.value.trim().normalize(`NFC`);if((a===`create`||a===`rename`)&&(!o||/[<>\p{Cf}\p{Cc}]/u.test(o)||t().wards?.some(t=>t.id!==e?.id&&t.name.toLocaleLowerCase(`tr`)===o.toLocaleLowerCase(`tr`)))){i.textContent=Sn.nameError;return}let c={type:`ward`,id:e?.id??0,mode:a,name:e&&a!==`rename`?e.name:o};if(a===`rename`||a===`delete`){if(!y3(t(),c,r())){i.textContent=Sn.nameError;return}y||(y=!0,s(c))}else h=c,d.close(),A()};if(d.append(C(`p`,Sn.guide),n,i,S(`wardStart`,e?Sn.rename:Sn.start,()=>a(e?`rename`:`create`))),e){d.append(S(`wardAdd`,Sn.add,()=>a(`add`)),S(`wardTrim`,Sn.trim,()=>a(`trim`)));let e=S(`wardDelete`,Sn.delete,()=>{v?a(`delete`):(v=!0,i.textContent=Sn.sure,e.textContent=Sn.yes)});d.append(e)}d.append(S(`wardBack`,Sn.back,E)),e||n.focus()}function A(){if(!h)return;let e=t(),n=g3(e,h.a,h.b),i=!!y3(e,h,r()),a=h.a?h.b?n.length?i?n.length+` `+Sn.cells:Sn.invalid:Sn.big:Sn.second:Sn.first,o=h,l=S(`wardOK`,Sn.save,()=>{!y&&i&&(y=!0,l.disabled=!0,s(o))});l.disabled=!i||y;let d=C(`b`,h.name+` · `+a);f.replaceChildren(d,S(`wardCancel`,Sn.cancel,E)),h.a&&f.append(S(`wardReset`,`↺`,()=>{h&&(h.a=h.b=void 0,A())})),f.append(l),u.draw(e,[{cells:h.a&&!h.b?g3(e,h.a,h.a):n,color:h.b&&!i?`#d72c42`:h.mode===`trim`?`#e58b29`:`#17a977`}]),c()}return{shortcut:p,menu:E,refresh:w,stop:T,modal:d,get active(){return m},get drawing(){return!!h},get dragging(){return!!g},down(e){g=e??void 0},move(e){e&&h&&g&&(h.b?.x!==e.x||h.b?.z!==e.z)&&(e.x!==g.x||e.z!==g.z)&&(h.a=g,h.b=e,A())},cancel(){g=void 0},up(e){let t=g;g=void 0,e&&t&&h&&(e.x!==t.x||e.z!==t.z?(h.a=t,h.b=e):!h.a||h.b?(h.a=e,h.b=void 0):h.b=e,A())},result(e){y=!1,e?E():h?(A(),f.querySelector(`b`).textContent=Sn.retry):d.open&&(d.querySelector(`[role="alert"]`).textContent=Sn.retry)}}}(gx,()=>J,()=>o9,()=>$.uid||`local`,e=>$.owner(e),e=>{d5={...d5,x:e.x,z:e.z,scale:.8},p5=!0},yS,()=>{p5=!0}),eS=document.createElement(`button`);eS.id=`map-tunnel`,eS.textContent=un.underground,eS.onclick=()=>{tS(`off`),vS(`move`),b9=!0,S9.setAttribute(`aria-pressed`,`true`),eS.setAttribute(`aria-pressed`,`true`),Z(`map-off`).setAttribute(`aria-pressed`,`false`),w9.hidden=!1,w9.textContent=un.underground+` · `+(Object.values(J.board).some(e=>e.tunnel)?un.portals:un.emptyTunnel)+`  ✕`,p5=!0},C9.append(eS,E9.shortcut),E9.shortcut.onclick=()=>{tS(`off`),vS(`move`),E9.menu()},w9.onclick=()=>tS(`off`);function tS(e){E9.active&&E9.stop(),b9=!1,_9=e,C9.hidePopover();for(let t of C9.children)t.setAttribute(`aria-pressed`,String(t.id===`map-`+e));S9.setAttribute(`aria-pressed`,String(e!==`off`)),w9.hidden=e===`off`,e!==`off`&&(w9.textContent=pn[e]+` · `+(e===`trade`||e===`health`||e===`education`?mn.access:mn[e])+`  ✕`,vS(`move`)),nS(),tC()}function nS(){T9.refresh(),i9.dataset.level=String(c6(J.peak)+1),i9.title=z.title+` · `+z.names[c6(J.peak)],i9.setAttribute(`aria-label`,i9.title),f9.update(J,$.uid),o9=o6(J.board,J.rate,$.uid||void 0,!1,!0,!0,!1,!!J.jobs,!!J.production,J.localRates,!!J.competition),l9.replaceChildren(),u9=[],E9.refresh();for(let e of Object.values(J.board))e.incident&&d9(e,Et[e.incident.kind],1.35,!0);for(let e of J.wards??[]){d9(b3(e),e.name,.55,!0);let t=u9.at(-1).node;t.className=`placeTag wardLabel`,t.style.background=p3[e.color],t.title=e.name}for(let e of $.council?.notes??[])d9(e.at,`📌 `+e.text,.82,!0);for(let e of $.council?.projects??[])e.state===`open`&&d9(e.at,`🏗 `+(e.kind===`bridge`?R.bridge:L[e.kind]),1,!0);if(_9===`owner`)for(let[e,t]of Object.entries($.council?.plots??{})){let[n,r]=e.split(`,`).map(Number);d9({x:n,z:r},R.plot+` · `+$.owner(t),.15,!0)}for(let e of $.marks.values())d9(e.point,e.text,.6,!0),u9.at(-1).node.style.background=e.color;if(!J.board[P({x:de.x-1,z:de.z})]&&!J.board[P(de)]?.names?.x&&d9(de,L.gate,1,!0),_9!==`off`)for(let e of Object.values(J.board)){if(!am(e.kind)&&(e.kind!==`decor`||_9!==`owner`))continue;let t=_9===`owner`?{text:$.owner(e.owner)||mn.mine,color:$.ownerColor(e.owner)||`#206450`}:u8(_9,e,o9,J.rate);if(!t)continue;d9(e,t.text,.78,!0);let n=u9.at(-1).node;n.className=`mood metric`,n.style.background=t.color,n.title=pn[_9]+` · `+L[e.kind]+` · `+t.text}else{for(let e of Object.values(J.board))!e.incident&&am(e.kind)&&!o9.active.has(P(e))&&d9(e,`!`,e.kind===`flats`?1.4+e.level*.335:1.25);for(let[e,t]of o9.houses){let n=a6(t.happy),r=o3[e.kind][0]+e.level-1;d9(e,n.icon,.75+.335*r,!0);let i=u9.at(-1).node;i.className=`mood`,i.title=n.icon+` %`+t.happy+` · 🪙 `+Math.round(t.tax),i.setAttribute(`aria-label`,i.title)}let e=new Set;for(let t of Object.values(J.board))for(let n of Object.keys(t.names??{})){if(e.has(P(t)+n))continue;let r=f3(J.board,t,n);for(let t of r)e.add(P(t)+n);let i=r.find(e=>pe(e)&&e.x===de.x)??r[Math.floor((r.length-1)/2)],a=t.kind===`road`?.12:t.kind===`bridge`?.44:t.kind===`flats`?1.55+t.level*.34:1.22;d9(i,t.names[n],o9.houses.has(t)?.45:a);let o=u9.at(-1).node;o.className=`placeTag`,o.title=t.names[n]}}let e=o9;r9.innerHTML=`<b><i id="skyBadge">☀️</i> ${sn.day} ${J.day}</b> <b>👥 ${e.people}</b> <b>🙂 %${e.happiness}</b> <b>🪙 ${c9(e.net)}</b> ▾`,r9.title=sn.budget+` · `+z.title+` · `+z.names[c6(J.peak)],Q.open&&sS()}var rS=function(e,t){let n=0,r=0;function i(a,o,s,c=!1){c&&(n=0,r=0);let l=a.story??u6(a).story,u=c6(a.peak),d=x.population[u+1],f=c?0:e.scrollTop;e.dataset.view=`journal`;let p=``;if(n===0){let e={...a,board:{}},t=Object.keys(Tp).filter(e=>!y(e)&&e!==`fund`);p=`<div class="storyHero"><small>${z.level} ${u+1} / 9</small><h2>${z.names[u]}</h2><div>${z.peak} · ${a.peak} ${d?`/ `+d:``} 👥</div><progress value="${a.peak||0}" max="${d||a.peak||1}"></progress>${d?z.next+` · `+z.names[u+1]:z.top}</div>`,p+=x.population.map((n,r)=>{let i=t.filter(t=>E6(e,t)===n);return`<div class="storyRow ${r===u?`currentRank`:``}"><b>${r<=u?`✓`:r+1}</b><div>${z.names[r]} · ${n} 👥<small>${r===0?z.firstHomes:i.map(e=>L[e]).join(` · `)}</small></div><em>${r===0?``:(r<=l.level?`✓ `:`+`)+x.prizes[r]+` 🪙`}</em></div>`}).join(``)+`<p>${z.note}</p>`}else if(n===1){let e=l6(a,[o],s);p=`<p>${z.note}</p>`;for(let t of[!0,!1]){let n=t?l.personal[o]??0:l.shared,r=t?e.personal[o]:e.shared;p+=`<h3>${t?z.personal:z.shared}</h3>`+(t?x.personal:x.shared).map(([e,i],a)=>{let o=!!(n&1<<a),s=r[a];return`<div class="mission"><div>${(t?z.mine:z.all)[a]}<em>+${i} 🪙</em></div><progress value="${o?e:s}" max="${e}"></progress><small>${o?`✓ `+z.paid:s>=e?z.pending:s+` / `+e}</small></div>`}).join(``)}}else{let e=r?l.news.findIndex(e=>e.day===r):-1,t=e<0?l.news.length-1:e,n=l.news[t]??l.sample,i=l.news[t-1],a=l.log.flatMap((e,t)=>{if(!t||e.day>n.day||e.day<=n.day-x.editionDays)return[];let r=l.log[t-1],i=e.facilities.filter(e=>!r.facilities.includes(e)),a=[`people`,`homes`,`shops`,`services`].flatMap((t,n)=>{let i=e[t]-r[t];return i?[(i>0?`+`:``)+i+` `+z.changeLabel[n]]:[]});return i.length&&a.push(z.opened+i.map(e=>L[e]).join(`, `)),a.length?[`<div><b>${z.day} ${e.day}</b> · ${a.join(` · `)}</div>`]:[]});p=`<article class="gazette"><div class="dateline">${z.day} ${n.day} · ${z.issue} ${1+(n.day-l.since)/x.editionDays}</div><h2>${z.paper}</h2><b id="byline"></b>
 <h3>${i&&n.level>i.level?z.rise+` · `+z.names[n.level]:n.people?z.headline(n.people):z.opening}</h3>
 <p>${z.report(n.people,n.mood)} ${i?z.change(n.people-i.people):``}</p>
 <div class="figures">${[[n.homes,z.homes],[n.shops,z.shops],[n.services,z.services]].map(([e,t])=>`<div><b>${e}</b>${t}</div>`).join(``)}</div><small>${z.active}</small>${n.day>l.since?`<div class="dailyLog"><b>${z.events}</b>${a.join(``)||`<div>`+z.steady+`</div>`}</div>`:``}</article>
 <div class="issues"><button id="older" ${t<=0?`disabled`:``}>${z.older}</button><button id="newer" ${t>=l.news.length-1?`disabled`:``}>${z.newer}</button></div>
 <p>${z.nextIssue} · ${z.day} ${(l.news.at(-1)?.day??l.since)+x.editionDays}</p>`}e.innerHTML=`<div class="heading">${z.title}<button aria-label="${on.close}" id="hideMenu">×</button></div><div class="tabs">${z.tabs.map((e,t)=>`<button id="journal-${t}" aria-pressed="${t===n}">${e}</button>`).join(``)}</div>${p}<button id="backBudget">${z.budget}</button>`;let m=t=>e.querySelector(`#`+t);m(`hideMenu`).onclick=()=>e.close(),m(`backBudget`).onclick=t;let h=()=>{e.scrollTop=0,i(a,o,s)};if(z.tabs.forEach((e,t)=>m(`journal-`+t).onclick=()=>{n=t,r=0,h()}),n===2){m(`byline`).textContent=document.querySelector(`header strong`).textContent;for(let[e,t]of[[`older`,-1],[`newer`,1]])m(e).onclick=()=>{let e=r?l.news.findIndex(e=>e.day===r):l.news.length-1;r=l.news[e+t].day,h()}}e.scrollTop=f}return i}(Q,()=>{s9=`budget`,sS(),Q.scrollTop=0}),iS=document.createElement(`div`);iS.id=`prizeToast`,iS.setAttribute(`role`,`status`),document.body.append(iS);var aS=0;function oS(e,t,n){let r=t.attempts?.at(-1);if(r&&r.target===n&&r!==e.attempts?.at(-1)){iS.textContent=[B.news,r.kind===`blaze`?B.fireEvent:B[r.kind],P(r.at),r.success?B.ok:B.fail].join(` · `),iS.hidden=!1,clearTimeout(aS),aS=window.setTimeout(()=>iS.hidden=!0,5e3);return}let i=t.story;if(!i||t.day===e.day)return;let a=i.paid[n]??0,o=i.level>(e.story?.level??c6(e.peak)),s=i.news.at(-1)?.day===t.day;(a||s||o)&&(iS.textContent=[o?`🎉 `+z.names[i.level]:``,a?`+`+a+` 🪙`:``,s?`📰 `+z.recent:``].filter(Boolean).join(` · `),iS.hidden=!1,(o||a)&&E5(`expand`),r5.matches||iS.animate([{opacity:0,scale:.7},{opacity:1,scale:1.06},{scale:1}],440),clearTimeout(aS),aS=window.setTimeout(()=>iS.hidden=!0,4200))}function sS(){if(s9===`story`)return rS(J,$.uid||`local`,!$.active);if(s9===`rail`)return x7();if(s9===`transit`)return S7();if(s9===`supply`)return function(){Q.dataset.view=`supply`;let e=Q.scrollTop,t=o9.commerce?.totals.map((e,t)=>{let n=(e,t,n)=>`<div class="supplyLine"><b>${e}</b><span>${xn.output} ${t} · ${xn.demand} ${n}</span></div><progress max="${n||1}" value="${Math.min(t,n)}"></progress>`;return`<article><strong>${xn.products[t]} → ${L[e.store]}</strong><small>${L[e.farm]} · ${L[e.mill]}</small>${n(xn.raw,e.raw,e.needed)}${n(xn.goods,e.output,e.demand)}<div class="supplyLine"><b>${xn.imported} · ${e.imports} ${xn.units}</b><span>${e.demand?xn.local+` %`+Math.round(100*Math.min(e.output/e.demand,1)):xn.empty}</span></div></article>`}).join(``)??``;Q.innerHTML=`<div class="heading">${xn.title}<button aria-label="${on.close}">×</button></div><div class="goal">${xn.auto}</div>${t}<button id="backBudget">${xn.back}</button>`,Q.querySelector(`button`).onclick=()=>Q.close(),Z(`backBudget`).onclick=()=>{s9=`budget`,sS(),Q.scrollTop=0},Q.scrollTop=e}();if(s9===`families`)return function(){let e=d5.selected&&J.board[P(d5.selected)],t=e&&o9.houses.get(e);if(!e||!t){Q.close();return}let n=o9.labor.jobs.get(e)??[];Q.dataset.view=`families`;let r=Te(e,J.seed??0,n,t.covered),i=r.map((e,t)=>{let n=e.job?.kind,r=n&&am(n)?(bn.roles[n]??bn.clerk)+` · `+L[n]:bn.seeking;return(t%4==0?`<h3>`+bn.surnames[e.surname]+` `+bn.family+`</h3>`:``)+`<div class="citizen"><b>`+(e.child?`🎒 `:`👤 `)+bn.names[e.name]+`</b><small>`+(e.child?bn[e.school]+` · `+(e.attends?bn.students:bn.unplaced):r+` · `+bn[e.school])+`</small></div>`}).join(``),a=Q.scrollTop;Q.innerHTML=`<div class="heading">${bn.open} · ${r.length}<button aria-label="${on.close}">×</button></div><div class="goal">${bn.effect} +${t.work} 🙂 · ${t.tax.toFixed(2)} 🪙</div>${i}<p class="houseNeeds"></p>`,Q.querySelector(`.houseNeeds`).textContent=gS(e),Q.querySelector(`button`).onclick=()=>Q.close(),Q.scrollTop=a}();if(s9===`decor`)return n9();if(s9===`roads`)return C7(g7,_7,v7);if(s9===`catalog`)return m7();Q.dataset.view=`budget`;let e=o9,t=t7.filter(e=>E6(J,e)>J.peak&&(e!==`fund`||$.active)).sort((e,t)=>E6(J,e)-E6(J,t))[0],n=t?sn.next+` · `+L[t]+` · `+E6(J,t)+` `+sn.people:sn.max,r=g6(J),i=r.east+r.west+1,a=Object.keys(W.rates),s=J.localRates,c=s?.[$.uid]??J.rate,l=J.wards?.find(e=>e.owner===$.uid),u=Q.querySelector(`#bazaar`)?.open??!1,d=Q.querySelector(`#publicLedger`)?.open,f=e=>[J.wards?.find(t=>t.owner===e)?.name,$.owner(e)].filter(Boolean).join(` · `)||tr.player;Q.innerHTML=`<div class="heading">${s?tr.title:sn[s9]}<button aria-label="${on.close}">×</button></div>
 <button id="storyOpen">🏅 ${z.names[c6(J.peak)]} · ${z.title} ›<small>📰 ${z.paper} · ${z.tabs[1]}</small></button><div class="goal">${n}</div><button id="supplyBtn">🌾 ${xn.title} ›</button><div class="rows">${[[sn.tax,e.gross],[sn.fees,e.fees],...s?[[tr.credit,c9(e.credit)]]:[],[sn.net,c9(e.net)],...s?[[tr.city,``]]:[],[sn.population,e.people],[bn.jobs,e.labor.employed+` / `+e.labor.slots],[bn.idle,e.labor.workers-e.labor.employed],[bn.unemployment,`%`+(e.labor.workers?Math.round(100*(1-e.labor.employed/e.labor.workers)):0)],[sn.happy,`%`+e.happiness],[sn.zone,i+` × `+(r.north+r.south+1)]].map(([e,t])=>`<div>`+e+`<b>`+t+`</b></div>`).join(``)}</div>
 ${s?tr.rate:sn.rate}<div class="rates">${a.map(e=>`<button id="rate-`+e+`" aria-pressed="`+(e===c)+`">`+sn[e]+`<em>×`+W.rates[e].factor+` · `+c9(W.rates[e].mood)+` 🙂</em></button>`).join(``)}</div><div id="municipal"></div><p>${sn.growth}</p>`,Q.querySelector(`button`).onclick=()=>Q.close(),Z(`storyOpen`).onclick=()=>{s9=`story`,rS(J,$.uid||`local`,!$.active,!0)},Z(`supplyBtn`).onclick=()=>{s9=`supply`,sS(),Q.scrollTop=0};for(let e of a)Z(`rate-`+e).disabled=s?!l:!$.host,Z(`rate-`+e).onclick=()=>yS({type:`rate`,rate:e});if(s){let t=Z(`municipal`);l||(t.textContent=tr.choose);let n=document.createElement(`details`);n.id=`publicLedger`,n.open=!!d;let r=document.createElement(`summary`);r.textContent=tr.shared+` · `+e.support.size;let i=document.createElement(`p`);i.textContent=tr.hint,n.append(r,i);for(let[t,r]of e.support){let e=document.createElement(`article`),i=document.createElement(`strong`);i.textContent=L[t.kind]+` (`+P(t)+`) · `+f(t.owner)+` · +`+r.credit+` 🪙`,e.append(i);let a=new Map;for(let e of r.homes){let t=e.owner??``;a.has(t)||a.set(t,[]),a.get(t).push(e)}a.size||e.append(document.createTextNode(tr.none));for(let[t,n]of a){let r=document.createElement(`div`);r.textContent=f(t)+` · `+n.length+` `+tr.home+` · `+n.map(e=>`(`+P(e)+`)`).join(`, `),e.append(r)}n.append(e)}if(J.competition&&e.commerce&&t.append(function(e,t,n,r,i,a){let s=document.createElement(`details`);s.id=`bazaar`,s.open=i;let c=(e,t,n)=>{let r=document.createElement(t);return r.textContent=n,e.append(r),r},l=[...t.commerce.records].filter(([e])=>o(e.kind)).sort(([e],[t])=>Number(t.owner===n)-Number(e.owner===n)),u=e.competition?.[n];c(s,`summary`,`🏪 `+nr.title+` · `+l.length),c(s,`strong`,(u?.visits??0)+` `+nr.visits),c(s,`small`,((u?.visits??0)>=50?`🏅 `:`○ `)+nr.favorite+` · `+nr.unlock),c(s,`small`,(u?.star?`🏅 `:`○ `)+nr.master+` · `+nr.third),c(s,`p`,l.length?nr.hint:nr.empty);let d=e=>(e.names?.place||L[e.kind])+` · `+r(e.owner)+` (`+P(e)+`)`;for(let[e,r]of l){let i=c(s,`article`,``);c(i,`strong`,d(e));let o=S.targets[e.level-1];c(i,`small`,nr.level+` `+e.level+(o?` · `+e.progress+`/`+o+` `+nr.next:``)+` · `+(t.labor.employers.get(e)??0)+`/`+xe(e)+` `+nr.staff),c(i,`b`,r.clients+` / `+r.potential+` `+nr.clients+` · `+r.visitors+` `+nr.visitors);let l=c(i,`progress`,``);if(l.max=r.potential||1,l.value=r.clients,l.setAttribute(`aria-label`,nr.clients),c(i,`div`,r.income.toFixed(2)+` 🪙 `+nr.income+` · `+nr[e.price??`normal`]),r.rivals.size?(c(i,`small`,nr.solo+` · `+r.soloIncome.toFixed(2)+` 🪙`),c(i,`small`,nr.rivals+` · `+[...r.rivals].map(d).join(`, `))):c(i,`small`,nr.none),e.owner===n){let t=c(i,`div`,``);t.className=`rates`;for(let n of[`low`,`normal`,`high`]){let r=c(t,`button`,nr[n]);r.dataset.price=n,r.setAttribute(`aria-pressed`,String(n===(e.price??`normal`))),c(r,`em`,`×`+S.prices[n].revenue),r.onclick=async()=>{n!==(e.price??`normal`)&&await a(e,n)}}}}return s}(J,e,$.uid,f,u,$.pricing)),t.append(n),J.competition){let e=document.createElement(`button`);e.id=`incidentLog`,e.textContent=`📋 `+B.log+` · `+(J.attempts?.length??0),e.onclick=()=>{Q.close(),T9.open()},t.append(e)}}}function cS(e){s9=e,g7=_7=v7=!1,s9===`catalog`&&(f7=``,d7=`all`,Q.replaceChildren()),sS(),Q.showModal()}r9.onclick=()=>cS(`budget`);var lS=mb(gx,!0,!0),uS,dS,fS,pS,mS;function hS(e){return Ct(e)?` · `+Ct(e)+` `+sn.radius:``}function gS(e){let t=J.board[P(e)];if(!t)return _6(J,e)?``:cn.outside;let n=o9.houses.get(t),r=t.kind;if(t.decor&&C2(t.decor))return yn[t.decor]+` · `+(n5.rail().unserved.has(t)?wn.idle:wn.active);if(t.bus)return Cn.names[t.bus-1]+` · `+Cn.stop+` · `+Cn[n5.routes()[t.bus-1].status];if(r===`decor`)return t.decor?yn[t.decor]:L.decor;if(r===`road`)return(pe(e)?L.gate+` · `:``)+un[t.road??`street`];if(t.incident?.kind===`blaze`)return B.damage;if(!o9.active.has(P(e)))return(am(r)?a(r)?L.emptyHome:L.closed:L[r])+` · `+L.isolated;let s=xe(t)?` · 💼 `+(o9.labor.employers.get(t)??0)+`/`+xe(t):``,c=o9.commerce?.records.get(t);if(c&&(o(r)||cl(r))){let e=o9.commerce?.totals.find(e=>e.store===r||e.mill===r||e.farm===r),n=cl(r)?xn.output+` `+c.output+` `+xn.units:xn.customers+` `+c.clients+hS(r)+(J.competition?`
`+nr.level+` `+t.level+` · `+nr[t.price??`normal`]+` · `+nr.rivals+` `+c.rivals.size:``),i=e?` · `+L[e.farm]+` → `+L[e.mill]+` → `+L[e.store]:``,a=e&&e.farm!==r?` · `+xn.local+` `+c.local+` · `+xn.imported+` `+c.imported+` · `+xn.bonus+` +%`+Math.round(c.bonus*100):``;return L[r]+s+` · +`+c.income.toFixed(2)+` 🪙 · `+n+a+i}if(o(r))return L[r]+s+` · +`+W.shops[r].tax+` 🪙`+hS(r);if(n){let e=function(e){let t=t=>t.filter(t=>!t.some(t=>e.has(t))).map(e=>e[0]);return{public:t([[`park`,`garden`,`sports`,`pool`,`plaza`,`commons`,`stadium`],[`school`,`nursery`,`middle`,`high`,`university`,`library`],[`clinic`,`hospital`,`dental`,`ambulance`],[`fire`,`police`,`guard`,`rescue`]]),shops:t([[`market`,`mall`],[`cafe`,`bakery`,`restaurant`,`ice`,`pizza`,`patisserie`,`burger`],[`pharmacy`]])}}(n.covered),i=e=>e.map(e=>L[e]+(J.peak<E6(J,e)?` 🔒`+E6(J,e):``)).join(`, `),a=[e.public.length?on.needs+` · `+i(e.public):``,e.shops.length?on.shops+` · `+i(e.shops):``].filter(Boolean);return L[r]+` · `+sn.level+` `+t.level+` · `+a6(n.happy).icon+` %`+n.happy+` · +%`+n.bonus+` · `+Number(n.tax.toFixed(2))+` 🪙`+(n.beauty?` · 🌿 `+yn.bonus+` +`+n.beauty:``)+(n.shopMood?` · 🏪 +`+n.shopMood:``)+`
`+(a.join(`
`)||on.complete)}return r===`fund`?L.fund:i(r)?L[r]+` · −`+W.services[r].fee+` 🪙 · +%`+W.services[r].bonus+s+hS(r)+(o9.support.has(t)?`
`+o9.support.get(t).homes.length+` `+tr.home+` · `+tr.credit+` +`+o9.support.get(t).credit+` 🪙`:``):L[r]+` · `+L.linked}o5(new Set([...Object.keys(A(J.board)),...it(J.board),...ut(J.board)]),S6(J)),_5.reset(J.board,S6(J),o9.houses),n5.reset(J.board,S6(J),sx(J.board,o9,J.day,J.seed??0),J.day),n5.update(performance.now()),nS();function _S(){pS=uS=x9=void 0,p5=!0,e7.textContent=`🪙 `+J.cash.toLocaleString(`tr-TR`);for(let e of Object.keys(T5))Z(e).setAttribute(`aria-pressed`,String(e===Y||e===`decor`&&Y===`grade`&&!!t9||e===`catalog`&&am(Y)));if(Z(`undo`).title=gn.undo+` · `+(J.history?.filter(e=>e.owner===($.uid||`local`)).length??Number(!!J.last)),Z(`multi`).hidden=Y!==`remove`,Z(`multi`).textContent=w5?gn.single:gn.batch,Z(`undo`).disabled=!J.last||J.cash+J.last.cost<0,Z(`turn`).hidden=!(Y===`road`&&!a7&&s[o7].one)&&(Y!==`decor`||e9===`stop`||S2(e9)||!!C2(e9)),Z(`cancel`).hidden=Y===`move`,Z(`ok`).hidden=!X||!x5&&!w5,w5){if(!w5.length){S5=gn.select,v5({}),Z(`ok`).hidden=!0;return}let e=ob(J,{type:`remove`,batch:w5,turn:0,at:w5[0]},$.uid||`local`);Z(`ok`).hidden=!1,Z(`ok`).disabled=!!e.error,S5=e.error?L[e.error]:w5.length+` `+gn.refund+` +`+Math.abs(e.cost)+` 🪙`,v5(J.board,e.cells,!0,S6(J));return}if(!X){if(v5({}),Y===`decor`){S5=(e9===`stop`?Cn.names[b7-1]+` · `+Cn.hint:yn[e9])+` · `+f[e9]+` 🪙`+(S2(e9)?` · `+wn.trackHint:C2(e9)?` · `+wn.access:eb(e9)?` · `+yn.brush:tb(e9)?` · `+yn.shore:``);return}if(Y===`grade`&&t9){S5=yn[t9]+` · `+p[t9]+` 🪙`;return}if($.active&&y(Y)){S5=R.prompt+` · `+(Y===`bridge`?R.bridge:L[Y])+` · `+b(Y)+` 🪙`;return}S5=C5?gn.move+` · `+L[Y]+` · 0 🪙`:Y===`road`?i7?un[i7]+` · `+(i7===`circle`?W.rotary+` 🪙`:un.alignHint):y7?(y9(y7)?un.tunnel:un.fly)+` · `+un[y7]:a7?un.widen+` · `+un[o7]:un[o7]+` · `+s[o7].cost+` 🪙`+(c(o7)?` · `+(o7===`cycle`?un.rideHint:un.quietHint):``):Y===`move`?``:(am(Y)?L[Y]+` · `+w(Y):L.tips[Y])+(Y===`remove`?``:` · `+d(Y)+` 🪙`);return}if($.active&&X.type===`remove`&&J.board[P(X.at)]?.owner!==$.uid){S5=dn.errors.owner,Z(`ok`).disabled=!0,v5(J.board,[X.at],!0,S6(J));return}let e=$.active&&y(X.type)?vb(J,X.type,X.at):ob(J,X,$.uid||`local`);if($.active&&!e.error&&$.council){let t=$.council,n=t.projects.find(e=>e.state===`open`),r=new Set(n?.site.split(`|`)??[]);if(e.cells.some(e=>{let n=t.plots[P(e)];return r.has(P(e))||n&&(n!==$.uid||y(X.type))&&!J.board[P(e)]})){S5=R.reserved,Z(`ok`).disabled=!0,v5({},e.cells,!0,S6(J));return}}if(am(X.type)&&(!e.error||e.error===`funds`)&&(uS=e.board[P(X.at)]),Z(`ok`).disabled=!!e.error,S5=e.error?(e.error===`flat`&&am(X.type)?on.dryLand:L[e.error])+(e.error===`locked`&&am(X.type)?` · `+E6(J,X.type)+` 👥`:``):(X.type===`road`&&X.road&&!X.widen&&!X.alignment&&!X.lift?un[X.road]:X.alignment?un[X.alignment]:X.lift?(y9(X.lift)?un.tunnel:un.fly)+` · `+un[X.lift]:X.widen?un.widen+` · `+un[o7]:X.decor?yn[X.decor]:X.sculpt?yn[X.sculpt]:L[Y])+(am(Y)?` · `+w(Y):``)+` · `+(e.cost<0?`+`:`−`)+Math.abs(e.cost)+` 🪙`,$.active&&y(X.type)&&!e.error&&(S5=R.prompt+` · `+(X.type===`bridge`?R.bridge:L[X.type])+` · `+e.cost+` 🪙`),X.decor||X.sculpt?(X.bus&&(e.error===`access`&&(S5=Cn.access),e.error||(pS=p4(e.board)[X.bus-1],S5=Cn.names[X.bus-1]+` · `+Cn[pS.status]+` · `+e.cost+` 🪙`)),e.error===`flat`&&(S5=yn.dry),e.error===`shore`&&(S5=yn.shore),e.error===`same`&&(S5=S2(X.decor)?wn.overlap:yn.unchanged),C2(X.decor)&&e.error===`access`&&(S5=wn.access),e.error===`bounds`&&(S5=yn.max),e.error===`occupied`&&X.sculpt&&(S5=yn.open),!e.error&&e.cells.length>1&&X.decor&&(S5+=` · `+e.cells.length+` `+yn.per)):!e.error&&X.type!==`remove`&&X.type!==`grade`&&!X.lift&&!ve(e.board).has(P(X.at))?S5+=` · `+L.isolated:uS&&!e.error&&(S5+=hS(uS.kind)),!e.error&&X.type===`road`){let t=e.cells.filter(t=>e.board[P(t)]?.kind===`bridge`&&!J.board[P(t)]).length;t&&(S5+=` · `+L.bridge+` × `+t)}y9(X.lift)?(x9={cells:e.error===`liftLength`&&X.end?[X.at,X.end]:e.cells,bad:!!e.error||X.lift===`unbore`},v5({})):v5(X.type===`remove`?J.board:X.sculpt||e.error&&(am(X.type)||X.decor)?{}:e.board,!e.error&&X.lift===`raise`?e.cells.map(t=>ft(e.board).get(P(t))??t):!e.error&&am(X.type)?[X.at]:e.cells,!!e.error||X.type===`remove`,S6(J))}function vS(e){E9.active&&E9.stop(),(b9||e!==`move`&&_9!==`off`)&&tS(`off`),w5=C5=void 0,Y=e,Z(`turn`).textContent=Y===`road`?[`→`,`↓`,`←`,`↑`][y5]:`↻ `+L.turn,b5=X=null,m5({type:`clear`}),_S()}function yS(e){if($.active){if(`at`in e&&y(e.type)){$.propose(e.type,e.at).then(e=>{E5(e?`fund`:`error`),e&&vS(`move`)});return}e.type!==`day`&&$.play(e).then(t=>{E5(t?e.type:`error`),e.type===`ward`&&E9.result(t),!t&&e.type===`undo`&&(S5=gn.blocked,p5=!0),t&&((`from`in e&&e.from||`batch`in e&&e.batch)&&vS(`move`),X=null,_S())});return}let t=sb(J,e,`local`);if(E5(t===J?`error`:e.type),t===J){e.type===`ward`&&E9.result(!1),e.type===`undo`&&(S5=gn.blocked,p5=!0),h5.animate([{transform:`translateX(-53%)`},{transform:`translateX(-47%)`},{transform:`translateX(-50%)`}],180);return}let n=![`day`,`rename`,`expand`,`ward`].includes(e.type)||Object.keys(t.board).some(e=>t.board[e].level!==J.board[e].level);if(e.type===`day`&&J.day%5==0&&m9)try{a8({title:m9,city:J,camera:d5})}catch{window.alert(_n.auto)}n&&_5.track(!r5.matches&&`at`in e&&!(`from`in e&&e.from)?J.board:void 0,t.board,performance.now()),oS(J,t,`local`),J=t,e.type===`ward`&&E9.result(!0),(`from`in e&&e.from||`batch`in e&&e.batch)&&vS(`move`),g9(),nS(),n?dC():e.type===`day`&&n5.reset(J.board,S6(J),sx(J.board,o9,J.day,J.seed??0),J.day),e.type!==`day`&&(X=null),_S(),e7.animate([{transform:`scale(1.25)`},{transform:`scale(1)`}],300)}function bS(){y5=(y5+1)%4,X&&={...X,turn:y5},_S(),Z(`turn`).textContent=Y===`road`?[`→`,`↓`,`←`,`↑`][y5]:`↻ `+y5*90+`°`}for(let e of Object.keys(T5))Z(e).onclick=()=>e===`undo`?yS({type:`undo`}):e===`decor`?cS(`decor`):e===`road`?cS(`roads`):e===`catalog`?cS(`catalog`):vS(e);Z(`online`).addEventListener(`click`,g9),Z(`turn`).onclick=bS,Z(`cancel`).onclick=()=>vS(`move`),Z(`multi`).onclick=()=>{w5=w5?void 0:[],X=null,_S()},Z(`ok`).onclick=()=>{w5?w5.length&&yS({type:`remove`,at:w5[0],turn:0,batch:w5}):X&&yS(X)},_S();function xS(e){let t=uC(e);x5=e.pointerType!==`mouse`,t&&b5&&h7===void 0&&(t.x!==b5.x||t.z!==b5.z)&&(h7=Math.abs(t.z-b5.z)>Math.abs(t.x-b5.x)),X=t&&Y!==`move`?{type:Y,bus:Y===`decor`&&e9===`stop`?b7:void 0,decor:Y===`decor`?e9:void 0,sculpt:Y===`grade`?t9:void 0,from:C5,at:Y===`road`&&i7===`circle`?t:b5??t,alignment:Y===`road`?i7:void 0,end:t,road:o7,lift:Y===`road`?y7:void 0,widen:Y===`road`&&a7,turn:y5,round:!0,zFirst:h7}:null,_S()}var SS=document.createElement(`button`);SS.id=`familyBtn`,SS.textContent=bn.open,SS.onclick=()=>cS(`families`);var CS=document.createElement(`div`);CS.id=`editTools`,CS.innerHTML=`<button id="moveLot">${gn.move}</button><button id="copyLot">${gn.copy}</button>`,CS.onclick=e=>{let t=d5.selected;if(!t)return;let n=J.board[P(t)];if(!n||!am(n.kind)||$.active&&n.owner!==$.uid)return;let r=e.target===Z(`moveLot`);(r||e.target===Z(`copyLot`))&&(vS(n.kind),r?C5={x:t.x,z:t.z}:p7(n.kind),_S())};var wS=document.createElement(`div`);wS.id=`meter`,wS.hidden=!0,document.body.append(wS);var TS=0,ES=0;function eC(){if(mx.render(gx,_x),wS.hidden)return;let e=performance.now();if(!TS)TS=e,ES=0;else if(ES++,e-TS>=1e3){let t=performance.memory;wS.textContent=Number((ES*1e3/(e-TS)).toFixed(1))+` FPS · `+mx.info.render.triangles.toLocaleString(`tr-TR`)+` `+vn.tri+(t?` · `+vn.heap+` `+Math.round(t.usedJSHeapSize/1048576)+` MiB`:``),ES=0,TS=e}}function tC(){let{x:e,z:t,angle:n,scale:r,selected:i}=d5;f5=Math.max(innerWidth/23,innerHeight/16,Math.min(innerWidth,innerHeight)/12)*r;let s=innerWidth/(2*f5),c=innerHeight/(2*f5);Object.assign(_x,{left:-s,right:s,top:c-0/(2*f5),bottom:-c-0/(2*f5)}),_x.position.set(e+40*Math.sin(n),45,t+40*Math.cos(n)),_x.lookAt(e,0,t),_x.updateProjectionMatrix();let l=function(e,t,n,r,i){let a=Math.cos(i),o=Math.sin(i),s=Math.abs(a),c=Math.abs(o),l=r/.747,u=n*s+l*c,d=n*c+l*s;function f(r,i,u=0){let d=r-e,f=i-t,p=u*(s+c);return Math.abs(d*a-f*o)<=n+p&&Math.abs(d*o+f*a)<=l+p}return{includes:f,regions:function(){let n=[];for(let r=Tb(e-u-7);r<=Tb(e+u+7);r++)for(let e=Tb(t-d-7);e<=Tb(t+d+7);e++)f((r+.5)*8-.5,(e+.5)*8-.5,11)&&n.push(r+`,`+e);return n}}}(e,t,s,c,n),u=_5.display(l,r<wb[px].lod);(a5(e,t,s,c,n)||u)&&(vx.position.set(e-23,34,t+10),vx.target.position.set(e,0,t),mx.shadowMap.needsUpdate=!0),_x.updateMatrixWorld();let f=Y===`road`&&y9(y7);v9.draw(_x,J.board,S6(J),f5,b9?`map`:f?`tool`:null,f?x9:void 0),f9.draw(_x,e,t,f5,b9||Y===`road`&&(!!i7||!!y7)),l5.visible=!!i,i&&l5.position.set(i.x,se(i.x,i.z,S6(J))+.08,i.z),function(e){let t=pS??(e?.bus?n5.buses().find(t=>t.line.id===e?.bus)?.line:void 0);if((t||mS)&&(t===mS||(mS=t,dS=void 0,lS(J.board,t?.status===`active`?[...new Set(t.path)]:[],!1,S6(J)),t))||(e&&Ct(e.kind)||(e=void 0),e===dS&&(!e||fS===J.board)))return;dS=e,fS=J.board;let n=e?[...wt(J.board,[e],Ct(e.kind),o9.active).keys()].map(e=>J.board[e]):[];lS(J.board,n,!1,S6(J))}(X?uS:Y===`move`&&i?J.board[P(i)]:void 0);let p=S5||i&&gS(i)||(i?[i.water?on.water:se(i.x,i.z,S6(J))>.01?on.hill:on.land,i.x+21,i.z+21].join(` · `):on.hint),m=i?J.board[P(i)]:void 0,h=m?.shared?R.public:$.owner(m?.owner),g=$.active&&m?.owner!==$.uid,_=g&&m?Object.values(m.names??{}).join(` · `):``;h5.classList.toggle(`needs`,!!m&&(a(m.kind)||o(m.kind)||cl(m.kind))&&Y===`move`),g5.display(h&&Y===`move`?[_,p,h].filter(Boolean).join(` · `):p,i&&Y===`move`&&!pe(i)&&!g?J.board[P(i)]:void 0),i&&m&&am(m.kind)&&!g&&Y===`move`?(h5.contains(CS)||h5.append(CS),Z(`copyLot`).disabled=E6(J,m.kind)>J.peak,Z(`copyLot`).title=Z(`copyLot`).disabled?gn.locked+` `+E6(J,m.kind):d(m.kind)+` 🪙`):CS.remove(),Y===`move`&&m&&o9.houses.has(m)?h5.contains(SS)||h5.append(SS):SS.remove(),eC();let v=[];for(let{node:e,point:t,height:n}of u9){if(e.classList.contains(`wardLabel`)&&!E9.active&&(r>.95||_9!==`off`)||!l.includes(t.x,t.z,6)){e.hidden||=!0;continue}!e.classList.contains(`mood`)&&!e.classList.contains(`placeTag`)&&(e.hidden=!1);let i=new U(t.x,n+se(t.x,t.z,S6(J)),t.z).project(_x),a=(1+i.x)*innerWidth/2,o=(1-i.y)*innerHeight/2;if(e.classList.contains(`mood`)&&(e.hidden=a<-20||o<-20||a>innerWidth+20||o>innerHeight+40,e.hidden))continue;let s=e.classList.contains(`placeTag`)?Math.min(92,14+(e.textContent?.length??0)*3.6):20;e.classList.contains(`placeTag`)&&(e.hidden=Y!==`move`||v.some(e=>Math.abs(e.x-a)<e.w+s&&Math.abs(e.y-o)<32),e.hidden)||(v.push({x:a,y:o,w:s}),e.style.left=(1+i.x)*innerWidth/2+`px`,e.style.top=(1-i.y)*innerHeight/2+`px`)}p5=!1}function nC(){mx.setPixelRatio(Math.min(devicePixelRatio,wb[px].ratio)),mx.setSize(innerWidth,innerHeight),tC()}window.onresize=nC,nC();var rC=document.querySelector(`dialog`);rC.querySelector(`button`).onclick=()=>rC.close(),document.querySelectorAll(`nav button,aside button`).forEach(e=>e.addEventListener(`click`,()=>{let t=e.id;t!==`audio`&&t!==`layers`&&(t===`help`?rC.showModal():t===`chatButton`?$.chat():m5(t===`home`?{type:`reset`}:t===`left`||t===`right`?{type:`rotate`,value:t===`left`?-.3:.3}:{type:`zoom`,value:t===`plus`?1.24:1/1.24}))}));var iC=new Set;window.onkeydown=e=>{E9.modal.open||(f9.modal.open?e.code===`Escape`&&f9.modal.close():T9.modal.open||$.panel.open||rC.open||Q.open||g5.modal.open||(fC&&e.code===`Escape`?gC(!1):(iC.add(e.code),e.code===`Escape`&&vS(`move`),e.code===`KeyR`&&(Y===`decor`||Y===`road`&&!a7&&s[o7].one)&&bS())))},window.onkeyup=e=>iC.delete(e.code);var aC=performance.now();function oC(e){let t=Math.min(.05,(e-aC)/1e3)*480/f5;aC=e;let n=+iC.has(`KeyD`)-iC.has(`KeyA`),r=+iC.has(`KeyS`)-iC.has(`KeyW`);!n&&!r||f9.modal.open||T9.modal.open||$.panel.open||rC.open||Q.open||g5.modal.open||m5({type:`pan`,dx:n*t,dz:r*t});let i=!r5.matches&&!f9.modal.open&&!Q.open&&!T9.modal.open&&!$.panel.open&&!rC.open&&!g5.modal.open&&e-i5>wb[px].interval;_5.progress(e,px,r5.matches)&&(p5=!0,mx.shadowMap.needsUpdate=!0),i&&(t5(e),i5=e),p5&&!i&&t5(e),p5?tC():i&&eC(),!wS.hidden&&TS&&e-TS>3e3&&wS.textContent!==vn.idle&&(wS.textContent=vn.idle,TS=0),requestAnimationFrame(oC)}requestAnimationFrame(oC),hx.oncontextmenu=e=>e.preventDefault(),hx.onwheel=e=>{e.preventDefault(),m5({type:`zoom`,value:Math.exp(-.001*e.deltaY)})};var sC=new Map,cC=null;window.onblur=()=>{b5=null,iC.clear(),sC.clear(),cC=null};var lC=e=>new ts(e.clientX,e.clientY);hx.onpointerdown=e=>{hx.setPointerCapture(e.pointerId),sC.set(e.pointerId,lC(e)),E9.drawing&&!e.button&&sC.size===1?(E9.down(uC(e)),cC=null):(sC.size>1?(E9.cancel(),b5=X=null,_S()):!e.button&&(Y===`road`||Y===`decor`&&eb(e9))&&(h7=void 0,b5=uC(e),xS(e)),cC=!e.button&&sC.size===1?lC(e):null)},hx.onpointermove=e=>{if(E9.dragging){E9.move(uC(e));return}$.active&&$.ready()&&$.signal(uC(e),Y);let t=sC.get(e.pointerId);if(!t){!w5&&Y!==`move`&&e.pointerType===`mouse`&&!e.buttons&&xS(e);return}if(b5){xS(e);return}let n=lC(e);if(!(cC&&cC.distanceTo(n)<6)){if(cC=null,sC.set(e.pointerId,n),sC.size===2){let e=[...sC.values()].find(e=>e!==n),r=t.clone().sub(e),i=n.clone().sub(e);Math.min(r.length(),i.length())>5&&(m5({type:`zoom`,value:i.length()/r.length()}),m5({type:`rotate`,value:i.angle()-r.angle()}))}else e.buttons&2?m5({type:`rotate`,value:(n.x-t.x)*.008}):m5({type:`pan`,dx:(t.x-n.x)/f5,dz:(t.y-n.y)/f5/.7474})}},hx.onpointercancel=e=>{E9.cancel(),b5=X=null,_S(),sC.delete(e.pointerId),cC=null},hx.onpointerup=e=>{if(sC.delete(e.pointerId),E9.dragging){E9.up(uC(e));return}if(w5){if(!cC)return;cC=null;let t=uC(e);if(!t)return;let n=w5.findIndex(e=>P(e)===P(t)),r=J.board[P(t)];if(n>=0)w5.splice(n,1);else if(!r||pe(t)||$.active&&r.owner!==$.uid||w5.length>=24){S5=r?pe(t)?L.entry:w5.length>=24?gn.limit+` 24`:dn.errors.owner:L.empty,p5=!0;return}else w5.push(t);_S();return}if(b5||cC&&Y!==`move`){xS(e),b5=cC=null,X&&!x5&&yS(X);return}if(fC){cC=null;return}if(!cC)return;cC=null;let t=uC(e);if($.signal(t,Y,!0),t){m5({type:`select`,...t}),J.board[P(t)]?.kind===`fund`&&$.openFund();let e=J.board[P(t)];Y===`move`&&J.competition&&$.active&&e&&o(e.kind)&&e.owner&&(e.owner!==$.uid||e.incident)&&T9.open(e)}else m5({type:`clear`})};function uC(e){if(Y===`road`&&y7===`unbore`){let t=v9.pick(e.clientX,e.clientY,f5);if(t)return t}let t=new yg;t.setFromCamera(new ts(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),_x);let n=0,r=new U;for(let e=0;e<9;e++)t.ray.intersectPlane(new ld(new U(0,1,0),-n),r),n=se(r.x,r.z,S6(J));if(Y===`road`&&y7&&!y9(y7)&&y7!==`raise`){let e=new U;for(let r of[.91,.65,.35]){t.ray.intersectPlane(new ld(new U(0,1,0),-n-r),e);let i={x:Math.round(e.x),z:Math.round(e.z)};if(ft(J.board).has(P(i)))return i}}let i=Math.round(r.x),a=Math.round(r.z);return ce(i,a,S6(J))?!E9.drawing&&(Y===`move`||Y===`remove`)?j(J.board,{x:i,z:a}):{x:i,z:a}:null}function dC(){bx.reset(J.board),o5(new Set([...Object.keys(A(J.board)),...it(J.board),...ut(J.board)]),S6(J)),_5.reset(J.board,S6(J),o9.houses),n5.reset(J.board,S6(J),sx(J.board,o9,J.day,J.seed??0),J.day),n5.update(performance.now()),mx.shadowMap.needsUpdate=!0}var fC=!1,pC=document.createElement(`button`);pC.id=`cameraMenu`,pC.title=hn.camera,pC.setAttribute(`aria-label`,hn.camera),pC.innerHTML=`<svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"><path d="M2 7H7L9 4H15L17 7H22V20H2Z"/><circle cx="12" cy="13" r="4"/></svg>`,S9.after(pC);var mC=document.createElement(`dialog`);mC.id=`views`;var hC=document.createElement(`div`);function gC(e){fC=e,e&&vS(`move`),document.body.classList.toggle(`photo`,e),f9.group.visible=!e,s5(!e),tC()}function _C(){let e=`views5-`+($.active?new URL(location.href).searchParams.get(`city`):`solo-`+J.seed);mC.innerHTML=`<div class="heading">${hn.camera}<button id="closeViews">×</button></div><button id="photo">${hn.photo}</button>`,mC.insertAdjacentHTML(`beforeend`,`<fieldset id="quality"><legend>${vn.title}</legend>${Object.keys(wb).map(e=>`<button id="quality-${e}" aria-pressed="${e===px}">${vn[e]}</button>`).join(``)}</fieldset><button id="monitor" aria-pressed="${!wS.hidden}">${vn.monitor}</button>`),mC.insertAdjacentHTML(`beforeend`,`<fieldset id="skyOptions"><legend>${Tn.title}</legend>${ir.map((e,t)=>`<button id="sky-${e}" aria-pressed="${xx===e}">${[`📅`,`🌧️`,`☀️`,`🍂`,`❄️`,`🌙`][t]} ${Tn[e]}</button>`).join(``)}<small>${Tn.hint}</small></fieldset>`);for(let e of ir)Z(`sky-`+e).onclick=()=>{xx=e,wx=-1e3,p5=!0,mC.close()};Z(`monitor`).onclick=()=>{wS.hidden=!wS.hidden,TS=ES=0,wS.textContent=vn.idle,Z(`monitor`).setAttribute(`aria-pressed`,String(!wS.hidden))};for(let e of Object.keys(wb))Z(`quality-`+e).onclick=()=>{if(e===px)return;px=e;try{localStorage.setItem(`quality`,e)}catch{}let t=wb[e].shadow;mx.shadowMap.enabled=!!t,vx.shadow.map?.dispose(),vx.shadow.map=null,vx.shadow.mapSize.setScalar(t||1024),mx.shadowMap.needsUpdate=!0;for(let t of mC.querySelectorAll(`#quality button`))t.setAttribute(`aria-pressed`,String(t.id===`quality-`+e));nC()};Z(`closeViews`).onclick=()=>mC.close(),Z(`photo`).onclick=()=>{mC.close(),gC(!0)};for(let t=1;t<=3;t++){let n=e+`-`+t,r;try{r=JSON.parse(localStorage.getItem(n)||`null`)}catch{}let i=r&&[r.x,r.z,r.angle,r.scale].every(Number.isFinite)&&r.scale>0,a=document.createElement(`div`);a.innerHTML=`<button id="view${t}" ${i?``:`disabled`}>${hn.slot} ${t}</button><button id="save${t}" ${i?`class="remove"`:``}>${i?hn.remove:hn.save}</button>`,mC.append(a),i&&(Z(`view`+t).onclick=()=>{mC.close();let{x:e,z:t,angle:n,scale:i}=r;d5={...le,x:e,z:t,angle:n,scale:i},vS(`move`),tC(),g9()}),Z(`save`+t).onclick=()=>{let{x:e,z:t,angle:r,scale:a}=d5;try{i?localStorage.removeItem(n):localStorage.setItem(n,JSON.stringify({x:e,z:t,angle:r,scale:a}))}catch{window.alert(hn.failed)}_C()}}mC.open||mC.showModal()}hC.id=`photoTools`,hC.innerHTML=`<button id="snap">${hn.download}</button><button id="leavePhoto">${hn.exit} ×</button>`,document.body.append(mC,hC),Z(`leavePhoto`).onclick=()=>gC(!1),Z(`snap`).onclick=()=>{tC(),hx.toBlob(e=>{if(!e)return window.alert(hn.failed);let t=document.createElement(`a`);t.download=`Ciykent-`+Date.now()+`.png`,t.href=URL.createObjectURL(e),t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),3e4)})},pC.onclick=_C;export{ib as a,W as c,h6 as i,_8 as n,u6 as o,b6 as r,S3 as s,x8 as t};