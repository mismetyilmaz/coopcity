(function(){let cp={house:[1,1],cabin:[1,1],bungalow:[1,1],stone:[1,1],family:[1,1],terrace:[2,1],duplex:[2,1],villa:[2,2],mansion:[3,2],loft:[1,2],studio:[1,1],residence:[2,2],tower:[2,2],flats:[2,1],chalet:[1,2],nursery:[1,2],school:[2,2],middle:[3,2],high:[3,3],university:[4,4],library:[2,1],clinic:[1,1],hospital:[4,3],dental:[1,1],ambulance:[2,1],police:[2,2],guard:[1,1],fire:[2,2],rescue:[2,1],parking:[2,2],park:[1,1],garden:[2,2],sports:[3,2],pool:[2,3],museum:[3,2],theatre:[2,2],fund:[1,1],wheat:[3,2],mill:[2,2],pasture:[3,2],dairy:[2,2],orchard:[3,2],juice:[2,2],cotton:[3,2],textile:[3,2],timber:[3,2],sawmill:[3,2],plaza:[3,3],commons:[4,3],stadium:[4,4],station:[5,3],airport:[6,4],market:[1,1],pharmacy:[1,1],mall:[4,4],fashion:[1,2],book:[1,1],flower:[1,1],tech:[2,1],furniture:[3,2],toy:[1,1],cafe:[1,1],restaurant:[2,1],bakery:[1,1],ice:[1,1],pizza:[1,1],patisserie:[1,1],burger:[1,1],barber:[1,1],hotel:[2,3],cinema:[3,2],bank:[2,1],gym:[2,1],vet:[1,1],bike:[1,1],office:[2,2],bureau:[1,1],skyscraper:[2,2],shack:[1,1]},lg=e=>e.plot?{x:e.plot.x+(e.plot.w-1)/2,z:e.plot.z+(e.plot.d-1)/2}:e;function J(e){let t=e.plot;return t?Array.from({length:t.w*t.d},(e,n)=>({x:t.x+n%t.w,z:t.z+Math.floor(n/t.w)})):[e]}let mv=[[0,1],[1,0],[0,-1],[-1,0]];function i(e,t,n){let[r,i]=cp[t],[a,o]=mv[n],s=a?i:r,c=a?r:i;return Array.from({length:r},(e,t)=>t).sort((e,t)=>Math.abs(e-(r-1)/2)-Math.abs(t-(r-1)/2)).map(t=>({x:e.x-(a?a>0?s-1:0:t),z:e.z-(o?o>0?c-1:0:t),w:s,d:c}))}let a=/* @__PURE__ */ new WeakMap;function o(e){let t=a.get(e);if(!t){t={...e};for(let n of Object.values(e))if(n.plot)for(let e of J(n))t[e.x+`,`+e.z]=n;a.set(e,t)}return t}function s(e,t){let n=o(e)[t.x+`,`+t.z];return n?.plot?{x:n.x,z:n.z}:t}let c=e=>3*Math.sin(e*.32+.5)-4;function l(e,t,n){let r=Math.imul(e,374761393)^Math.imul(t,668265263)^n;return(((r=Math.imul(r^r>>>13,0x4bf19f61))^r>>>16)>>>0)/4294967296}function u(e,t,n){return Math.abs(!n&&Math.abs(e)<24?e-c(t):e-d(Math.round((e+6)/54),t,n))}function d(e,t,n){if(!n&&e===0)return c(t);let r=n??0,i=l(e,0,r)*6.28;return e*54-6+4*Math.sin(.135*t+i)+2*Math.sin(.21*t+l(e,1,r)*6.28)+4*l(e,2,r)-2}function f(e,t){return e>=21&&e<=26&&Math.abs(t)<=96}function p(e,t,n){let r=Math.floor(e/10),i=Math.floor(t/10),a=0;for(let o=r-1;o<=r+1;o++)for(let r=i-1;r<=i+1;r++){let i=l(o,r,n);if(i<.38)continue;let s=e-(o+.2+l(o,r,n^131)*.6)*10,c=t-(r+.2+l(o,r,n^897)*.6)*10,u=(s*s+c*c)/(18+26*i);u<1&&(a+=(.1+i*.36)*(1-u)**2)}let o=Math.max(Math.abs(e-18)-6,Math.abs(t)-3),s=Math.max(Math.abs(e-23.5)-3.5,Math.abs(t)-97);return a*Math.max(0,Math.min(1,o/4,s/3))}let m=[[-10,-5],[5,-8],[9,4],[-4,10],[-14,12],[15,-12],[12,15],[-13,-15]];function h(e,t,n){let r=d(e,t,n.seed);if(e!==0||!n[0]?.openRivers)return r;let i=Math.max(0,Math.min(1,(Math.abs(t)-9)/10));return r-Math.max(0,r+1)*(1-i*i*(3-2*i))}function g(e,t,n){let r=n[0]?.openRivers?Math.abs(e-h(Math.round((e+6)/54),t,n)):u(e,t,n.seed);if(n[0]?.hub&&!n[0].openRivers){let i=Math.abs(e-10),a=Math.abs(t),o=n[0].capacity??8,s=2*Math.PI/o,c=Math.atan2(t,e-10),l=o===8?Math.min(i,a,Math.abs(i-a)*.707):Math.min(Math.hypot(i,a)*Math.abs(Math.sin(c-Math.round(c/s)*s)),Math.hypot(e-12,a-52));r=Math.max(r,23-Math.hypot(i,a),3.6-l)}for(let i of n)i.sculpt===`lake`&&(r=Math.min(r,Math.hypot(i.x-e,i.z-t)));return r}function _(e,t,n=[],r=g(e,t,n)){if(r<1.62)return Math.max(-.48,(r-1.62)*.62);let i=n.seed?p(e,t,n.seed):0;if(n[0]?.hub&&(i*=Math.max(0,Math.min(1,(Math.hypot(e-10,t)-7)/4))),!n.seed&&Math.max(Math.abs(e),Math.abs(t))>21&&(i=p(e,t,123456)*Math.min(1,(Math.max(Math.abs(e),Math.abs(t))-21)/4)),!n.seed)for(let[n,r]of m){let a=((e-n)**2+(t-r)**2)/32;a<1&&(i+=1.5*(1-a)**2)}for(let r of n){if(r.sculpt){let n=Math.hypot(e-r.x,t-r.z);if(n>=2.4||r.sculpt===`lake`)continue;let a=Math.min(1,(2.4-n)/(r.sculpt===`level`?1.3:2.4)),o=a*a*(3-2*a);r.sculpt===`raise`||r.sculpt===`lower`?i=Math.max(0,Math.min(3,i+(r.sculpt===`raise`?.42:-.42)*o)):i+=((r.target??0)-i)*o*(r.sculpt===`smooth`?.75:1);continue}let n=Math.max(0,Math.min(1,(Math.hypot(e-r.x,t-r.z)-1.5)/3));i*=n*n*(3-2*n)}let a=n[0]?.hub?r:u(e,t,n.seed);return i*Math.min(1,(a-1.62)/1.6,r<a?(r-1.62)/.82:1)}function v(e,t,n=[]){if(!Number.isSafeInteger(e)||!Number.isSafeInteger(t)||n.seed===void 0&&Math.max(Math.abs(e),Math.abs(t))>20)return null;let r=g(e,t,n)<1.5;return{x:e,z:t,water:r,y:r?-.12:Math.max(0,_(e,t,n))}}let y={neighborSupport:.5,rotary:220,viaduct:40,tunnel:66,cash:2e3,openingCash:25e3,sandboxCash:1e6,sandboxArea:{west:50,east:50,north:50,south:50},previousCash:450,milestones:{middle:32,high:64,university:150,hospital:90,museum:60,theatre:48,mall:120,hotel:72,office:96,cinema:56,bank:48,tech:28,restaurant:20},repeat:{shop:20,service:32},plaza:1200,commons:1800,stadium:3200,station:3600,airport:4800,walkRange:{plaza:24,commons:36,stadium:48,station:56,airport:80,parking:16,park:12,guard:23,clinic:16,dental:15,nursery:24,library:25,ambulance:32,rescue:31,school:33,garden:34,police:42,fire:40,theatre:36,middle:49,sports:45,museum:50,pool:44,high:60,hospital:120,university:144,fund:0,market:13,pharmacy:17,book:11,flower:8,toy:10,cafe:9,bakery:20,ice:6,pizza:14,patisserie:21,burger:22,barber:7,vet:18,bike:19,fashion:28,tech:30,restaurant:29,bank:26,gym:27,office:39,bureau:24,skyscraper:60,hotel:48,cinema:46,furniture:47,mall:96},commerce:{radius:4,points:5,max:20},startArea:{west:26,east:14,north:20,south:20},expansionStep:6,homeIncome:[{min:70,share:1,icon:`😄`},{min:50,share:.7,icon:`🙂`},{min:40,share:.5,icon:`😐`},{min:25,share:.2,icon:`😟`},{min:0,share:.1,icon:`😢`}],legacyCash:3e3,publicMultiplier:1.6,moodPerBonus:3.5,fund:300,playerLimit:10,collectionMinimum:5,road:10,bridge:40,refund:.5,daySeconds:300,streetUpkeep:.5,oldDaySeconds:30,development:{shop:12,service:16,plant:24},house:100,family:250,flats:600,parking:300,park:250,school:800,clinic:900,fire:700,library:600,cabin:140,bungalow:160,stone:190,terrace:210,duplex:290,villa:390,mansion:490,loft:450,studio:500,residence:850,tower:1100,chalet:330,middle:950,high:1150,university:1900,nursery:380,hospital:1550,dental:550,ambulance:660,police:680,rescue:790,guard:470,garden:450,sports:650,museum:940,theatre:820,pool:580,wheat:320,mill:520,pasture:420,dairy:620,orchard:380,juice:680,cotton:480,textile:860,timber:550,sawmill:960,plants:{wheat:{tax:18,unlock:8},mill:{tax:31,unlock:12},pasture:{tax:23,unlock:16},dairy:{tax:37,unlock:20},orchard:{tax:21,unlock:24},juice:{tax:40,unlock:28},cotton:{tax:27,unlock:36},textile:{tax:51,unlock:44},timber:{tax:32,unlock:52},sawmill:{tax:57,unlock:60}},market:180,pharmacy:230,mall:1450,fashion:330,book:240,flower:120,tech:500,furniture:480,toy:220,cafe:160,restaurant:350,bakery:180,ice:140,pizza:260,patisserie:240,burger:280,barber:160,hotel:960,cinema:720,bank:800,gym:390,vet:320,bike:200,office:1200,bureau:340,skyscraper:3600,shack:60,grade:20,shops:{market:{tax:16,unlock:0},pharmacy:{tax:22,unlock:4},mall:{tax:130,unlock:48},fashion:{tax:30,unlock:8},book:{tax:22,unlock:6},flower:{tax:12,unlock:0},tech:{tax:46,unlock:16},furniture:{tax:44,unlock:16},toy:{tax:20,unlock:6},cafe:{tax:16,unlock:0},restaurant:{tax:34,unlock:10},bakery:{tax:18,unlock:0},ice:{tax:14,unlock:4},pizza:{tax:25,unlock:8},patisserie:{tax:23,unlock:6},burger:{tax:27,unlock:8},barber:{tax:16,unlock:0},hotel:{tax:89,unlock:32},cinema:{tax:66,unlock:24},bank:{tax:74,unlock:28},gym:{tax:36,unlock:12},vet:{tax:29,unlock:8},bike:{tax:19,unlock:4},office:{tax:110,unlock:40},bureau:{tax:38,unlock:24},skyscraper:{tax:290,unlock:180}},homes:{cabin:{tax:19,people:4,unlock:0},bungalow:{tax:21,people:4,unlock:0},stone:{tax:25,people:5,unlock:0},terrace:{tax:29,people:6,unlock:4},duplex:{tax:40,people:9,unlock:8},villa:{tax:54,people:7,unlock:12},mansion:{tax:65,people:12,unlock:16},loft:{tax:59,people:14,unlock:20},studio:{tax:68,people:16,unlock:24},residence:{tax:112,people:26,unlock:40},tower:{tax:145,people:36,unlock:52},chalet:{tax:46,people:8,unlock:10},house:{tax:15,people:4,unlock:0},family:{tax:35,people:8,unlock:8},flats:{tax:80,people:20,unlock:32},shack:{tax:8,people:6,unlock:0}},services:{plaza:{unlock:0,bonus:10,fee:0,radius:24},commons:{unlock:0,bonus:16,fee:0,radius:36},stadium:{unlock:0,bonus:20,fee:0,radius:48},station:{unlock:0,bonus:21,fee:0,radius:56},airport:{unlock:0,bonus:24,fee:0,radius:80},middle:{fee:34,bonus:21,radius:5,unlock:18},high:{fee:40,bonus:22,radius:6,unlock:26},university:{fee:60,bonus:28,radius:8,unlock:52},nursery:{fee:12,bonus:11,radius:3,unlock:4},hospital:{fee:52,bonus:26,radius:7,unlock:40},dental:{fee:18,bonus:13,radius:4,unlock:10},ambulance:{fee:21,bonus:15,radius:5,unlock:16},police:{fee:23,bonus:16,radius:5,unlock:12},rescue:{fee:26,bonus:17,radius:5,unlock:22},guard:{fee:14,bonus:12,radius:4,unlock:6},garden:{fee:14,bonus:13,radius:4,unlock:6},sports:{fee:20,bonus:16,radius:5,unlock:14},museum:{fee:30,bonus:20,radius:6,unlock:26},theatre:{fee:25,bonus:18,radius:5,unlock:20},pool:{fee:18,bonus:14,radius:4,unlock:12},parking:{fee:8,bonus:6,radius:4,unlock:0},park:{fee:5,bonus:10,radius:3,unlock:0},school:{fee:30,bonus:20,radius:5,unlock:12},clinic:{fee:35,bonus:20,radius:5,unlock:24},fire:{fee:25,bonus:15,radius:4,unlock:20},library:{fee:20,bonus:15,radius:4,unlock:16},fund:{fee:0,bonus:0,radius:0,unlock:0}},rates:{low:{factor:.8,mood:10},normal:{factor:1,mood:0},high:{factor:1.25,mood:-20}},levels:[1,1.5,2],maxBonus:75,baseMood:35,minMood:70,growthDays:2,zones:[{people:0,size:14,price:0},{people:16,size:17,price:500},{people:40,size:20,price:1e3}]},b=e=>Object.hasOwn(y.plants,e),x={...y.plants,...y.homes,...y.services,...y.shops},S=e=>Object.hasOwn(x,e),C=e=>Object.hasOwn(y.services,e),w=e=>Object.hasOwn(y.homes,e),ee=e=>y.zones.filter(t=>e>=t.people).at(-1).size,T=e=>Object.hasOwn(y.shops,e),E={median:{cost:32,lanes:4,one:!1,width:.92},grove:{cost:18,lanes:2,one:!1,width:.56},walkway:{cost:6,lanes:0,one:!1,width:.46},cycle:{cost:8,lanes:0,one:!1,width:.56},street:{cost:10,lanes:2,one:!1,width:.64},lane:{cost:6,lanes:1,one:!0,width:.4},avenue:{cost:14,lanes:2,one:!0,width:.64},boulevard:{cost:24,lanes:4,one:!1,width:.84},express:{cost:36,lanes:6,one:!1,width:.94}},D=e=>e===`walkway`||e===`cycle`;function te(e,t){let n=E[e],r=E[t];return D(e)||D(t)||n.one!==r.one||n.lanes>r.lanes||r.cost<n.cost?null:r.cost-n.cost}function ne(e,t=!1,n=!1){if(n===2&&e!==`fund`&&!ce(e)){if(T(e))return Math.max(380,Math.round(y[e]*2));if(b(e))return Math.round(y[e]*2);if(C(e))return Math.max(420,Math.round(y[e]*1.6))}if(n&&e!==`fund`&&!ce(e)){if(T(e))return Math.max(850,y[e]*4);if(b(e))return Math.max(1600,y[e]*4);if(C(e))return Math.max(1100,y[e]*3)}return!t&&!ce(e)&&C(e)&&e!==`fund`?Math.round(y[e]*y.publicMultiplier):y[e]}let re={oak:18,pine:16,palm:24,cherry:32,flowers:10,bush:10,forest:12,rail:28,tram:18,depot:320,tramStop:140,stop:65,bench:20,lamp:28,bin:12,sign:16,fountain:140,statue:120,square:90,gazebo:100,play:90,pier:70,sunbed:26,umbrella:30,beacon:180,fence:10,wall:16,path:8,clock:160,flag:30,monument:150},ie={raise:30,lower:24,level:20,smooth:20,lake:120},O={radius:3,points:2,max:8},ae={mood:5,income:.08,jobsPerTile:2},oe=[[`wheat`,`mill`,`bakery`],[`pasture`,`dairy`,`market`],[`orchard`,`juice`,`cafe`],[`cotton`,`textile`,`fashion`],[`timber`,`sawmill`,`furniture`]],k={perWorker:8,clientsPerSlot:4,localBonus:.3,rawBonus:.15,baseStaff:.25},se=[`plaza`,`commons`,`stadium`,`station`,`airport`,`bridge`],ce=e=>se.includes(e),le=e=>e===`bridge`?2400:y[e],ue={population:[0,8,16,32,48,64,90,120,150],prizes:[0,60,90,120,150,180,220,260,320],homes:{mansion:32,residence:48,tower:64},personal:[[2,50],[1,60],[3,100]],shared:[[2,90],[5,120],[75,160]],editionDays:3},de={prices:{low:{appeal:1.75,revenue:.8},normal:{appeal:1,revenue:1},high:{appeal:.55,revenue:1.15}},targets:[12,32],categories:[[`market`,`mall`],[`cafe`,`ice`,`patisserie`,`bakery`],[`burger`,`restaurant`,`pizza`]],levelBonus:.15},fe={x:14,z:-1};function pe(){let e={};for(let t=fe.x;t<=20;t++)for(let n of[0,-1])e[t+`,`+n]={x:t,z:n,kind:`road`,turn:0,level:1,progress:0,road:`avenue`,dir:n===fe.z?2:0};return e}let A=({x:e,z:t})=>(t===0||t===-1)&&e>=fe.x&&e<=20,j=({x:e,z:t})=>e+`,`+t,M=({x:e,z:t})=>[{x:e+1,z:t},{x:e-1,z:t},{x:e,z:t+1},{x:e,z:t-1}];function me(e,t,n=0){let r=[1,3,0,2],i=M(t).flatMap((t,n)=>e[j(t)]?.kind===`road`?[r[n]]:[]);return i.includes(n)?n:i[0]??n}function he(e,t){return e.kind===`road`&&t.kind===`road`?(!e.ports||e.ports.includes(j(t)))&&(!t.ports||t.ports.includes(j(e))):[e,t].every(n=>n.kind!==`bridge`||(n.axis===`z`?e.x===t.x:e.z===t.z))}function ge(e,t){let n=M(t);if(t.kind===`road`)for(let r of[-1,1])for(let i of[-1,1]){let a=e[t.x+r+`,`+(t.z+i)];a?.kind===`road`&&(t.ports||a.ports)&&he(t,a)&&n.push({x:a.x,z:a.z})}return n}function N(e,t=!1){let n=[{x:20,z:e[`20,0`]?.spoke?0:fe.z}],r=o(e),i=/* @__PURE__ */ new Set;if(e[j(n[0])]?.kind!==`road`)return i;i.add(j(n[0]));for(let a of n){let{kind:o,span:s}=e[j(a)];s&&!i.has(j(s))&&e[j(s)]?.span&&(i.add(j(s)),n.push(s));for(let s of ge(e,e[j(a)])){let c=j(r[j(s)]??s),l=e[c]?.kind;t&&D(e[c]?.road)||l&&l!==`decor`&&!i.has(c)&&(o!==`road`||l!==`road`||he(e[j(a)],e[c]))&&(o!==`bridge`&&l!==`bridge`||he(e[j(a)],e[c])&&!S(l))&&(i.add(c),S(l)||n.push(s))}}return i}function _e(e){if(typeof e!=`string`||/[\p{Cc}\p{Cf}<>]/u.test(e))return null;let t=e.normalize(`NFC`).trim().replace(/\s+/g,` `);return t.length<=40?t:null}function et(e,t,n,r){let i=e[j({...t,[n]:t[n]+r})],a=e[j(t)];return i&&a&&!he(a,i)?void 0:i}function tt(e,t){if(t.kind!==`road`)return[`place`];let n=[`x`,`z`].filter(n=>t.names?.[n]||[-1,1].some(r=>et(e,t,n,r)?.kind===`road`));return n.length?n:[`x`,`z`]}function nt(e,t,n){let r=[t];if(n===`place`&&t.kind!==`bridge`)return r;let i=n===`place`?t.axis??`x`:n;for(let a of[-1,1]){let o=et(e,t,i,a);for(;o?.kind===t.kind&&o.owner===t.owner&&o.axis===t.axis&&o.names?.[n]===t.names?.[n];)a<0?r.unshift(o):r.push(o),o=et(e,o,i,a)}return r}function rt(e,t){for(let n of[`x`,`z`]){let r=/* @__PURE__ */ new Set;for(let i of t){if(r.has(i))continue;let t=nt(e,i,n);t.forEach(e=>r.add(e));let a=[et(e,t[0],n,-1),et(e,t.at(-1),n,1)],o=new Set(a.map(e=>e?.names?.[n]).filter(Boolean));if(o.size===1)for(let r of t){let t=j(r);e[t]={...e[t],names:{...e[t].names,[n]:[...o][0]}}}}}}function it(e,t,n){let r=e.board[j(t.at)],i=_e(t.name);if(!r||r.owner!==void 0&&r.owner!==n||i===null||!tt(e.board,r).includes(t.axis)||i===(r.names?.[t.axis]??``))return e;let a={...e.board};for(let e of nt(a,r,t.axis)){let n={...e.names};i?n[t.axis]=i:delete n[t.axis],a[j(e)]={...e,names:n}}return{...e,board:a,last:{owner:n,before:e.board,cost:0}}}let at=e=>e.trace??e,ot=(e,t)=>Math.hypot(t.x-e.x,t.z-e.z),st=(e,t)=>e.x===t.x&&e.z===t.z;function ct(e){return Array.from({length:8},(t,n)=>{let r=Math.cos(-n*Math.PI/4),i=Math.sin(-n*Math.PI/4);return{x:e.x+Math.round(r),z:e.z+Math.round(i),trace:{x:e.x+r,z:e.z+i}}})}function lt(e,t,n){let r=t.x-e.x,i=t.z-e.z,a=Math.max(Math.abs(r),Math.abs(i));if(!a||a>128)return[];let o=[{x:e.x,z:e.z,trace:{x:e.x,z:e.z}}],s=t=>{let a=n?.88*t*(1-t):0,o=e.x+r*t-i*a,s=e.z+i*t+r*a;return{x:Math.round(o),z:Math.round(s),trace:{x:o,z:s}}};if(!n){for(let e=1;e<=a;e++)o.push(s(e/a));return o}let c=o[0];for(let e=1;e<=a*16;e++){let t=s(e/(a*16)),n=o.at(-1);(Math.max(Math.abs(t.x-n.x),Math.abs(t.z-n.z))>1||ot(t.trace,n.trace)>1.22)&&(st(n,c)||o.push(c)),c=t}return st(o.at(-1),t)&&o.pop(),o.push(s(1)),o}function ut(e,t,n){let r=e[j(t)];r?.ports&&!r.ports.includes(j(n))&&(e[j(t)]={...r,ports:[...r.ports,j(n)]})}function dt(e,t,n){let r=ct(t),i=y.rotary;for(let a of[t,...r]){let r=e[j(a)];if(r){if(r.owner&&r.owner!==n)return`roadOwner`;if(r.kind!==`road`||r.span||r.trace||r.road!==`street`||r.names||a!==t&&a.x!==t.x&&a.z!==t.z)return`circleSpace`;i-=E.street.cost}}return e[j(t)]={owner:e[j(t)]?.owner,x:t.x,z:t.z,kind:`decor`,decor:`fountain`,paid:y.rotary-8*E.street.cost,level:1,progress:0,turn:0,circle:t},r.forEach((n,i)=>{let a=[j(r[(i+1)%8]),j(r[(i+7)%8])],o={x:2*n.x-t.x,z:2*n.z-t.z};i%2==0&&e[j(o)]?.kind===`road`&&!e[j(o)].circle&&(a.push(j(o)),ut(e,o,n)),e[j(n)]={...n,owner:e[j(n)]?.owner,kind:`road`,road:`street`,turn:0,ports:a,level:1,progress:0,circle:t,dir:i%2||i%4==0?0:1}}),i}function ft(e){let t=o(e);for(let n of Object.values(e)){if(n.circle!==void 0){let t=n.circle;if(!t||!Number.isSafeInteger(t.x)||!Number.isSafeInteger(t.z)||Math.max(Math.abs(t.x-n.x),Math.abs(t.z-n.z))>1)return!1;let r=e[j(t)];if(r?.decor!==`fountain`||!r.circle||!st(r.circle,t))return!1;if(st(n,t)){if(n.kind!==`decor`||n.trace)return!1;let r=ct(t);if(r.some((n,i)=>{let a=e[j(n)];return!a?.circle||!st(a.circle,t)||!a.trace||ot(a.trace,n.trace)>1e-4||!a.ports?.includes(j(r[(i+1)%8]))||!a.ports.includes(j(r[(i+7)%8]))||a.ports.some(e=>!r.some(t=>j(t)===e)&&(i%2==1||e!==j({x:n.x*2-t.x,z:n.z*2-t.z})))}))return!1}else if(!n.trace)return!1}if(n.trace!==void 0){if(!n.trace||n.kind!==`road`||!n.road||!Object.hasOwn(E,n.road)||n.circle&&n.road!==`street`||n.span||A(n)||!n.ports||![n.trace.x,n.trace.z].every(Number.isFinite)||Math.max(Math.abs(n.trace.x-n.x),Math.abs(n.trace.z-n.z))>.501)return!1;for(let t of n.ports){let r=e[t];if(!r||r.kind!==`road`||!he(n,r))continue;let i=r.x-n.x,a=r.z-n.z;if(Math.max(Math.abs(i),Math.abs(a))!==1)return!1;if(i&&a){let t=e[n.x+`,`+r.z],i=e[r.x+`,`+n.z];if(t&&i&&t.ports?.includes(j(i))&&i.ports?.includes(j(t)))return!1}}if(!n.circle)for(let e of M(n)){let r=t[j(e)];if(r&&S(r.kind)&&ot(e,n.trace)<.8)return!1}}}return!0}let pt=e=>({x:Math.round(e.x),z:Math.round(e.z)});function mt(e,t){let{start:n,finish:r,bend:i}=e,a=r.x-n.x,o=r.z-n.z,s=4*i*t*(1-t);return{x:n.x+a*t-o*s,z:n.z+o*t+a*s}}function ht(e,t,n){let{start:r,finish:i,bend:a}=e;if(!r||!i||![r.x,r.z,i.x,i.z,a].every(Number.isFinite)||Math.abs(a)>.65||j(pt(r))!==j(t)||j(pt(i))!==j(n)||ot(r,i)>128)return[];let o=[{...pt(r),trace:{x:r.x,z:r.z}}];if(j(t)===j(n))return o;let s=Math.max(4,Math.ceil(ot(r,i)*24)),c=o[0];for(let t=1;t<=s;t++){let r=mt(e,t/s),i={...pt(r),trace:r},a=o.at(-1);(Math.max(Math.abs(i.x-a.x),Math.abs(i.z-a.z))>1||ot(r,a.trace)>1.18)&&j(c)!==j(a)&&j(c)!==j(n)&&o.push(c),c=i}let l={...pt(i),trace:{x:i.x,z:i.z}};return j(o.at(-1))===j(l)&&o.pop(),o.push(l),o}let gt=e=>Array.isArray(e)&&e.length>=4&&e.length<=200&&e.length%2==0&&e.every(e=>Number.isInteger(e)&&Math.abs(e)<1e8),_t=e=>Array.from({length:e.length/2},(t,n)=>({x:e[2*n]/100,z:e[2*n+1]/100}));function en(e,t){let n=[{...e[0]}],r=t;for(let i=1;i<e.length;i++){let a=e[i-1],o=e[i],s=ot(a,o);for(;s>=r;){let e=r/s;a={x:a.x+(o.x-a.x)*e,z:a.z+(o.z-a.z)*e},n.push(a),s-=r,r=t}r-=s}let i=e.at(-1);return n.length>1&&ot(n.at(-1),i)<t*.5&&n.pop(),n.push({...i}),n}function tn(e,t,n){let r=_t(t),i=0;for(let e=1;e<r.length;e++)i+=ot(r[e-1],r[e]);if(i>128)return[];let a=o(e),s=en(r,.12),c=[s[0],s.at(-1)].map(t=>e[j(pt(t))]?.kind===`road`),l=Math.min(.5,Math.max(.36,E[n].width/2+.1)),u=/* @__PURE__ */ new Map,d=t=>(u.has(t)||u.set(t,S(t.kind)&&!J(t).some(t=>M(t).some(t=>e[j(t)]?.kind===`road`))),u.get(t));function f(e,t){let n=pt(e),{x:r,z:i}=e;for(let e=n.x-1;e<=n.x+1;e++)for(let o=n.z-1;o<=n.z+1;o++){let n=a[e+`,`+o];if(!n||n.kind===`road`)continue;let s=Math.max(e-.5,Math.min(e+.5,r)),c=Math.max(o-.5,Math.min(o+.5,i)),u=Math.hypot(r-s,i-c);if(u>1e-4){let e=t&&d(n)?.5:0;if(u>=l+e||u>l&&s!==r&&c!==i)continue;let a=u<l?l-u:(l-u)*.5;r+=(r-s)/u*a,i+=(i-c)/u*a;continue}let f=1/0,p;for(let[t,n]of[[1,0],[-1,0],[0,1],[0,-1]]){let s=a[e+t+`,`+(o+n)];if(s&&s.kind!==`road`)continue;let c=.5-((r-e)*t+(i-o)*n);c<f&&(f=c,p={x:r+t*(c+l),z:i+n*(c+l)})}p&&({x:r,z:i}=p)}return{x:r,z:i}}for(let e=0;e<14;e++)s=s.map((t,n)=>n===0&&c[0]||n===s.length-1&&c[1]?t:f(t,e<8)),e<13&&(s=s.map((e,t)=>{let n=s[t-1],r=s[t+1];return n&&r?{x:(n.x+2*e.x+r.x)/4,z:(n.z+2*e.z+r.z)/4}:e}));s=en(s,.06);let p=e=>({...pt(e),trace:{x:e.x,z:e.z}}),m=[p(s[0])],h=m[0],g=(e,t)=>Math.max(Math.abs(e.x-t.x),Math.abs(e.z-t.z));for(let e of s.slice(1)){let t=p(e),n=m.at(-1);(g(t,n)>1||ot(e,n.trace)>1.12)&&j(h)!==j(n)&&m.push(h),h=t}j(m.at(-1))===j(h)?m.length>1&&(m[m.length-1]=h):m.push(h);for(let t of[!1,!0]){let n=t?m.at(-1):m[0];if(e[j(n)]?.kind===`road`)continue;let r=1.15,i;for(let t=-1;t<=1;t++)for(let a=-1;a<=1;a++){let o=e[n.x+t+`,`+(n.z+a)];if(o?.kind!==`road`||o.circle||o.span||m.some(e=>j(e)===j(o)))continue;let s=ot(at(o),n.trace);s<r&&([r,i]=[s,o])}if(!i)continue;let a={x:i.x,z:i.z,trace:{...at(i)}};t?m.push(a):m.unshift(a)}let _=/* @__PURE__ */ new Set,v=(t,n)=>_.has(t+`>`+n)||e[t]?.kind===`road`&&e[n]?.kind===`road`&&!!e[t].ports?.includes(n)&&!!e[n].ports?.includes(t),y=[],b=e=>{let t=y.at(-1);if(t){if(j(t)===j(e))return;_.add(j(t)+`>`+j(e)).add(j(e)+`>`+j(t))}y.push(e)},x=(t,n)=>{let r=y.find(e=>e.x===t&&e.z===n),i=e[t+`,`+n];return r??(i?.kind===`road`?{x:t,z:n,trace:{...at(i)}}:void 0)};for(let e of m){let t=y.at(-1);if(t){if(g(t,e)>1)return[];if(t.x!==e.x&&t.z!==e.z&&v(t.x+`,`+e.z,e.x+`,`+t.z)){let n=x(t.x,e.z)??x(e.x,t.z);n&&b({...n})}}b(e)}return y}let nn=[-39,-26,-13,2,15,28].flatMap(e=>[0,11].map(t=>({a:{x:t,z:e},b:{x:t+9,z:e+11}})));function rn(e){let t={...e.board},n=(e,n)=>t[j({x:e,z:n})]={x:e,z:n,kind:`road`,road:`boulevard`,level:1,turn:0,progress:0};for(let e=-116;e<=116;e++)n(10,e);for(let e=11;e<14;e++)for(let t of[-1,0])n(e,t);return{...e,board:t,boulevard:!0,sides:{west:1,east:20,north:42,south:42}}}function an(e,t,n,r){if(e.radial)return hu(e,t,n,r);let i=nn[n];if(!e.boulevard||!Number.isInteger(n)||!i||typeof r!=`string`||e.wards?.some(e=>e.owner===t))return;let a=au(e,{type:`ward`,mode:`create`,id:0,name:r,...i},t);if(a)return{...e,wards:a.wards,wardSerial:a.wardSerial}}function on(e,t,n,r=!1){let i=e.wards?.find(e=>e.owner===t);if(!i)return!1;let a=new Set(i.cells);for(let n of e.pacts??[])n.active&&n.kind===`lease`&&n.at&&(n.to===t?a.add(j(n.at)):a.delete(j(n.at)));return n.every(t=>a.has(j(t))||(r&&e.radial?!!e.board[j(t)]?.spoke&&[-1,0,1].some(e=>[-1,0,1].some(n=>a.has(j({x:t.x+e,z:t.z+n})))):r&&t.x===10&&(a.has(`9,`+t.z)||a.has(`11,`+t.z))))}function sn(e,t){if(!e.boulevard)return;let n=e.wards?.find(e=>e.owner===t);if(!n)return;if(e.radial)return gu(e,n);let r=nn.find(e=>n.cells.includes(j(e.a)));if(!r)return;let i=r.a.x===0?`west`:`east`,a=(n.cells.length-120)/48;if(!Number.isSafeInteger(a)||a<0)return;let o=!e.steady||n.cells.some(e=>Number(e.split(`,`)[0])>=27)&&!n.cells.some(e=>e.startsWith(`21,`)),s=i===`west`?-4*a:20+4*a+(a&&o?6:0),c=i===`west`?s-4:s+1+(a===0&&o?6:0),l=[],u=Object.assign(e.cuts.slice(),{seed:e.seed});for(let e=c;e<c+4;e++)for(let t=r.a.z;t<=r.b.z;t++)l.push({x:e,z:t});let d=l.filter(e=>v(e.x,e.z,u)?.water).length,f=a===0?250:200*(a+1),p=Math.round(f*d/48*.75);return{side:i,tier:a,edge:s,cells:l,water:d,discount:p,price:f-p,z:r.a.z+5,pass:o&&i===`east`&&a===0}}function cn(e,t,n,r){let i=sn(e,t);if(!i||!e.sides||n!==i.tier||r!==i.price)return;if(e.radial)return _u(e,t,i.cells);let a={...e.sides};for(let e of i.cells)a[i.side]=Math.max(a[i.side],Math.abs(e.x));let o=e.wards.map(e=>e.owner===t?{...e,cells:e.cells.concat(i.cells.map(j))}:e),s={...e,sides:a,wards:o};if(iu(s,o)){if(i.pass){let t=i.z;s.board={...e.board};let n=j({x:20,z:t}),r=j({x:21,z:t}),a=e.board[n];a?.kind===`road`&&a.ports&&!a.ports.includes(r)&&(s.board[n]={...a,ports:[...a.ports,r]});for(let e of[21,27]){let n=j({x:e,z:t});if(s.board[n])return;s.board[n]={kind:`road`,turn:0,progress:0,level:1,road:`street`,x:e,z:t,tunnel:!0,span:{x:48-e,z:t}}}}return s}}let ln=e=>e<7?2:3;function un(e,t,n=!1){let r=Math.abs(e.x-t.x)+Math.abs(e.z-t.z);return!Number.isSafeInteger(r)||r+1<(n?7:5)||r>31||e.x!==t.x&&e.z!==t.z?[]:Array.from({length:r+1},(n,r)=>({x:e.x+r*Math.sign(t.x-e.x),z:e.z+r*Math.sign(t.z-e.z)}))}let dn=/* @__PURE__ */ new WeakMap;function fn(e){let t=dn.get(e);if(t)return t;t=/* @__PURE__ */ new Map;for(let n of Object.values(e)){if(!n.span||n.x>n.span.x||n.z>n.span.z)continue;let e={tunnel:n.tunnel,start:{x:n.x,z:n.z},end:n.span};for(let r of un(n,n.span,n.tunnel).slice(1,-1))t.set(j(r),{...r,kind:`road`,level:1,progress:0,turn:0,road:`street`,dir:+(n.x===n.span.x),deck:e})}return dn.set(e,t),t}function pn(e,t){let n=t.deck;if(n){let r=n.start.x===n.end.x?`z`:`x`;return[-1,1].map(n=>{let i=j({...t,[r]:t[r]+n});return fn(e).get(i)??e[i]}).filter(Boolean)}if(!t.span)return[];let r=un(t,t.span,t.tunnel)[1],i=r&&fn(e).get(j(r));return i?[i]:[]}function mn(e){let t=o(e),n=/* @__PURE__ */ new Set;for(let r of Object.values(e)){if(r.deck||r.tunnel!==void 0&&(r.tunnel!==!0||!r.span))return!1;if(!r.span)continue;let i=e[j(r.span)],a=un(r,r.span,r.tunnel);if(!a.length||r.kind!==`road`||r.road!==`street`||!i?.span||j(i.span)!==j(r)||i.tunnel!==r.tunnel||A(r))return!1;if(r.x>i.x||r.z>i.z)continue;let o=ln(a.length);for(let[e,i]of a.entries()){let s=j(i);if(n.has(s))return!1;if(n.add(s),!e||e===a.length-1||r.tunnel&&e>=3&&e<a.length-3)continue;let c=t[s];if(c&&(c.kind!==`road`||e<o||e>=a.length-o||c.span))return!1}}return!0}function hn(e,t,n,r){let i=n===`bore`||n===`unbore`,a=n===`bore`?`raise`:n===`unbore`?`dismantle`:n,s=t[0],c=t.at(-1),l={...e},u=o(l),d=fn(l),f=0,p=e=>e===0||e===t.length-1,m=s.x===c.x;for(let[n,o]of t.entries()){let h=j(o),g=e[h];if(i&&!p(n)){if(a===`dismantle`)continue;if(d.has(h)||g?.span||A(o))return`liftBusy`;if(u[h]&&(n<3||n>=t.length-3))return`tunnelMouth`;f+=y.tunnel+E.street.cost;continue}if(u[h]&&!g||g&&g.kind!==`road`)return`occupied`;if(A(o))return`entry`;if(a===`raise`&&(g?.span||d.has(h)))return`liftBusy`;if(!p(n)&&a===`dismantle`)continue;if(a===`raise`&&!p(n)){if(f+=y.viaduct,!g){f+=E.street.cost;continue}let i=M(o).map(e=>l[j(e)]).filter(e=>e&&(e.kind===`road`||e.kind===`bridge`)&&he(g,e)),a=i.some(e=>m?e.z!==o.z:e.x!==o.x);if(i.some(e=>m?e.x!==o.x:e.z!==o.z)||!a&&(g.dir??0)%2!==Number(m)){let e=ln(t.length);if(n<e||n>=t.length-e)return`liftRamp`;f+=E.street.cost;continue}if(g.owner&&g.owner!==r)return`roadOwner`;if(g.road!==`street`||g.names&&Object.keys(g.names).length)return`liftStreet`;delete e[h];continue}if(g?.owner&&g.owner!==r)return`roadOwner`;if(g&&g.road!==`street`)return`liftStreet`;let _=g?{...g}:{...o,kind:`road`,level:1,turn:0,progress:0,road:`street`,dir:+!!m,ports:[]};if(a===`raise`){if(!g){f+=E.street.cost;let r=t[n?n-1:1],i=j({x:2*o.x-r.x,z:2*o.z-r.z}),a=e[i];a?.kind===`road`&&(a.dir??0)%2===Number(m)&&(_.ports=[i],a.ports&&!a.ports.includes(h)&&(e[i]={...a,ports:[...a.ports,h]}))}let r=n?s:c;i&&(_.tunnel=!0),_.span={x:r.x,z:r.z},_.ports&&=_.ports.filter(e=>e!==j(t[n?n-1:1]))}else delete _.tunnel,delete _.span,p(n)||(f-=y.viaduct*y.refund),_.ports&&a===`lower`&&(_.ports=[.../* @__PURE__ */ new Set([..._.ports,...[t[n-1],t[n+1]].filter(Boolean).map(j)])]);e[h]=_}return a===`dismantle`&&(f=-(t.length-2)*((i?y.tunnel:y.viaduct)+E.street.cost)*y.refund),f}let gn={size:10,pitch:12,purse:3e4,share:.1,price:1e3,limit:9,dry:40},{size:_n,pitch:er}=gn,tr=e=>{let t=Math.floor(e/er);return e-t*er<_n?t:void 0};function nr(e){let t=tr(e.x-3),n=tr(e.z-1);return t===void 0||n===void 0?void 0:t+`,`+n}function rr(e){let[t,n]=e.split(`,`).map(Number);return{x:t*er+3,z:n*er+1}}function ir(e){let t=rr(e);return Array.from({length:_n*_n},(e,n)=>({x:t.x+n%_n,z:t.z+Math.floor(n/_n)}))}function ar(e){let t=[],n=e.sides;if(!n)return t;for(let e=-10;e<=10;e++)for(let r=-10;r<=10;r++){let i=rr(e+`,`+r);i.x>=-n.west&&i.x+_n-1<=n.east&&i.z>=-n.north&&i.z+_n-1<=n.south&&t.push(e+`,`+r)}return t}let or=(e,t)=>{let n=nr(t);return n===void 0?void 0:e.estates?.blocks[n]};function sr(e,t,n){let r=or(e,n);return r?r===t||e.estates.trust[r]?.includes(t)?`own`:`foreign`:`common`}let cr=(e,t)=>Object.keys(e.estates?.blocks??{}).filter(n=>e.estates.blocks[n]===t);function lr(e,t,n){return!e.estates||A(n)?!1:n.by===void 0?!!n.owner&&n.owner!==t&&J(n).every(n=>or(e,n)===t):n.by===t||e.estates.host===t}function ur(e,t){return cr(e,t).length*gn.price}function dr(e,t,n){return!e.estates||!ar(e).includes(n)?`invalid`:e.estates.blocks[n]?`estateTaken`:cr(e,t).length>=gn.limit?`estateLimit`:Object.values(e.board).filter(e=>J(e).some(e=>nr(e)===n)).some(e=>e.owner!==t)?`estateBusy`:fr(e,n)<gn.dry?`estateWater`:``}function fr(e,t){let n=Object.assign(e.cuts.slice(),{seed:e.seed});return ir(t).filter(e=>{let t=v(e.x,e.z,n);return t&&!t.water}).length}function pr(e,t,n,r){let i=e=>({...r,error:e,common:0});if(r.error)return{...r,common:0};if(t.type===`remove`){let t=0,a=0;for(let[o,s]of Object.entries(e.board))if(!r.board[o]){if(s.owner===n)a++;else if(lr(e,n,s))s.by!==void 0&&t++;else return i(`estateForeign`)}return a&&t?i(`estateMixed`):a?{...r,common:0}:{...r,cost:0,common:t?r.cost:0}}let a=new Map(r.cells.map(e=>[j(e),{x:e.x,z:e.z}]));for(let[t,n]of Object.entries(r.board))if(!e.board[t])for(let e of J(n))a.set(j(e),e);let o=fn(e.board);for(let[e,t]of fn(r.board))o.has(e)||a.set(e,t);if(t.type===`grade`){for(let r=-2;r<=2;r++)for(let a=-2;a<=2;a++)if(sr(e,n,{x:t.at.x+r,z:t.at.z+a})===`foreign`)return i(`estateForeign`)}let s=0;for(let t of a.values()){let r=sr(e,n,t);if(r===`foreign`)return i(`estateForeign`);r===`common`&&s++}if(!s)return{...r,common:0};if(t.type!==`road`&&(t.from||t.type===`grade`||t.type===`decor`||!C(t.type)))return i(`estateCommon`);if(S(t.type)&&s<a.size)return i(`estateMixed`);let c=Math.round(r.cost*s/a.size),l={...r.board};for(let[t,r]of Object.entries(l)){let i=e.board[t];if(r!==i&&sr(e,n,r)===`common`&&(!i||i.by!==void 0)){let{owner:e,...a}=r;l[t]={...a,shared:!0,by:i?.by??n}}}return{...r,board:l,cost:r.cost-c,common:c}}function mr(e){let t=0;for(let n of Object.values(e.board))n.by!==void 0&&(n.kind===`road`?t+=y.streetUpkeep:C(n.kind)&&(t+=y.services[n.kind].fee));return Math.round(t)}function hr(e,t=`rejected`){if(!e)throw Error(t)}function gr(e){let t=e.city,n=y.sandboxArea,r=t.sides,i={west:Math.max(n.west,r.west),east:Math.max(n.east,r.east),north:Math.max(n.north,r.north),south:Math.max(n.south,r.south)},a={};for(let n of Object.values(t.board))if(n.owner&&Object.hasOwn(e.players,n.owner))for(let e of J(n)){let t=nr(e);if(t===void 0)continue;let r=a[t]??={};r[n.owner]=(r[n.owner]??0)+1}let o=new Set(ar({...t,sides:i})),s={};for(let e of Object.keys(a).sort())o.has(e)&&(s[e]=Object.entries(a[e]).sort((e,t)=>t[1]-e[1]||(e[0]<t[0]?-1:1))[0][0]);let c={host:e.host,purse:gn.purse,blocks:s,trust:{}},l={...t,sides:i,estates:c,history:[],last:void 0};return l.board=Object.fromEntries(Object.entries(t.board).map(([e,t])=>{if(t.kind!==`road`||!t.owner||or(l,t))return[e,t];let{owner:n,...r}=t;return[e,{...r,shared:!0,by:n}]})),l.zones=t.zones?.filter(e=>or(l,e)===e.owner),l}function _r(e,t,n){if(n.op===`start`){hr(!e.city.estates&&!e.city.boulevard&&!e.city.legacy&&e.city.sides),e.city=gr(e),e.rev++;return}let r=e.city.estates,i=e.players[t],a;if(hr(r),n.op===`claim`){hr(typeof n.block==`string`,`invalid`);let o=dr(e.city,t,n.block),s=ur(e.city,t);hr(!o,o),hr(i.cash>=s,`funds`),i.cash-=s,a={...r,blocks:{...r.blocks,[n.block]:t}}}else if(n.op===`leave`){hr(typeof n.block==`string`&&r.blocks[n.block]===t,`owner`),hr(!Object.values(e.city.board).some(e=>J(e).some(e=>nr(e)===n.block)),`estateBusy`);let{[n.block]:i,...o}=r.blocks;a={...r,blocks:o}}else if(n.op===`trust`){hr(typeof n.to==`string`&&n.to!==t&&Object.hasOwn(e.players,n.to)&&typeof n.on==`boolean`);let i=(r.trust[t]??[]).filter(e=>e!==n.to);n.on&&i.push(n.to),a={...r,trust:{...r.trust,[t]:i}}}else hr(n.op===`give`,`invalid`),hr(Number.isSafeInteger(n.amount)&&n.amount>0&&n.amount<=i.cash,`amount`),i.cash-=n.amount,a={...r,purse:r.purse+n.amount},e.log.push({uid:t,text:`Ortak bütçeye `+n.amount+` bağışladı`});e.city={...e.city,estates:a},(n.op===`leave`||n.op===`trust`)&&(e.city.zones=e.city.zones?.filter(t=>!t.owner||sr(e.city,t.owner,t)===`own`)),e.rev++}function ei(e,t=0){return e.family??(Math.imul(e.x,73856093)^Math.imul(e.z,19349663)^t)>>>0}let ti=e=>w(e.kind)?Math.round(y.homes[e.kind].people*y.levels[e.level-1]):0,ni=e=>b(e.kind)?4:(T(e.kind)||C(e.kind))&&e.kind!==`fund`?J(e).length*ae.jobsPerTile:0,ri=e=>2*Math.floor(e/4)+Math.min(e%4,2);function ii(e,t){let n=/* @__PURE__ */ new Map,r=/* @__PURE__ */ new Map,i=0,a=0,o=0,s=[],c=[];for(let t of e)w(t.kind)&&s.push(t),ni(t)&&(c.push(t),i+=ni(t),n.set(t,0));let l=(e,t)=>e.x-t.x||e.z-t.z;s.sort(l),c.sort(l);let u=new Set(e.filter(e=>e.incident?.kind===`health`).map(e=>e.owner)),d=e=>Math.floor(ri(ti(e))*(u.has(e.owner)?.75:1)),f=0,p=0;for(let e of s){let t=d(e);a+=t,f=Math.max(f,t),r.set(e,[])}for(let e=0;e<f&&o<i;e++)for(let i of s){let a=c[p];if(!a)break;if(e>=d(i))continue;r.get(i).push(a);let s=n.get(a)+1;n.set(a,s),o++,t?(s===ni(a)?c.splice(p,1):p++,p>=c.length&&(p=0)):s===ni(a)&&p++}return{slots:i,workers:a,employed:o,jobs:r,employers:n}}let ai=/* @__PURE__ */ new WeakMap,oi=/* @__PURE__ */ new WeakMap;function si(e,t,n=!1){let r=n?ai:oi,i=r.get(e);return i||(i=ii(t,n),r.set(e,i)),i}let ci={power:{name:`Elektrik`,base:680,step:360,cost:1450,fee:20},water:{name:`Su`,base:650,step:320,cost:1100,fee:14},sewer:{name:`Kanalizasyon`,base:590,step:290,cost:980,fee:12},waste:{name:`Atık toplama`,base:125,step:70,cost:820,fee:15}},li=Object.keys(ci);function ui(){return{levels:{power:0,water:0,sewer:0,waste:0},stock:{}}}function di(e){let t=w(e.kind)?ti(e):b(e.kind)?18:T(e.kind)?5:7;return{power:t*(b(e.kind)?2:1),water:t,sewer:Math.ceil(t*.8),waste:Math.ceil(t/6)}}function fi(e,t,n){let r=ui().levels,i=ui().levels,a=0,o=0,s=[];for(let e of li){let t=ci[e];i[e]=t.base+n.levels[e]*t.step,a+=n.levels[e]*t.fee}for(let i of Object.values(e)){if(!S(i.kind))continue;let e=j(i),a=n.stock[e]??0;if(o+=a,!t.has(e))continue;let c=di(i);for(let e of li)r[e]+=c[e];s.push({id:e,n:a+c.waste})}let c=e=>Math.min(1,i[e]/Math.max(1,r[e])),l=Math.round(18*(1-c(`power`))+22*(1-c(`water`))+12*(1-c(`sewer`))),u=e=>(n.stock[j(e)]??0)>di(e).waste*2;return{demand:r,limit:i,share:c,fee:a,total:o,warning:u,collect:function(e){let t={...n.stock},r=i.waste;for(let{id:e,n}of s.sort((e,t)=>t.n-e.n||e.id.localeCompare(t.id))){let i=Math.min(n,r);r-=i,n>i?t[e]=n-i:delete t[e]}return{...n,stock:t,previous:e}},stock:n.stock,penalty:e=>l+(u(e)?12:0)}}let pi={x:10,z:0},mi={north:{x:12,z:-52},south:{x:12,z:52}},hi={landfill:500,truck:180,gardens:250,recycle:200};function gi(e){if(!e.boulevard||e.gov)return e;let t={...e.board};for(let e of[pi,...ct(pi)])delete t[j(e)];return e.radial||dt(t,pi),t[`10,0`]={...t[`10,0`]??{...pi,kind:`decor`,decor:`fountain`,turn:0,level:1,progress:0},town:`hall`,paid:re.fountain},{...e,board:t,cuts:[...e.cuts,pi],gov:{balance:900,term:1,until:e.day+3,election:!0,votes:{},waste:0,trucks:0,serial:0,programs:{},log:[]}}}function _i(e,t,n,r=0,i){e.balance+=r,e.log=[{day:t,event:n,uid:i,amount:r},...e.log].slice(0,20)}function ea(e){if(!e)throw Error(`municipality`)}function ta(e,t){let n=e.gov;if(!n||n.onRequest)return e;let r=n.election&&Object.keys(n.votes).length>0;return{...e,gov:{...n,onRequest:!0,mayor:n.mayor??t,election:r,until:r?n.until:0,votes:r?n.votes:{}}}}function na(e){return(e.wards??[]).map(e=>e.owner).filter(e=>!!e)}function ra(e,t){let n=na(t),r=Object.values(e.votes),i=n.map(e=>r.filter(t=>t===e).length),a=Math.max(0,...i);if(e.onRequest&&(!a||i.filter(e=>e===a).length>1)){e.election=!1,e.until=0,_i(e,t.day,`retained`,0,e.mayor);return}if(!a){e.until=t.day+3;return}let o=n.filter((e,t)=>i[t]===a);e.mayor=o[(e.term-1)%o.length],e.election=!1,e.until=e.onRequest?0:t.day+14,_i(e,t.day,`won`,0,e.mayor)}function ia(e,t){let n=Object.values(t).reduce((e,t)=>e+t,0),r={},i=0,a=0;for(let o of Object.keys(t).sort()){i+=t[o];let s=Math.round(e*i/n);s>a&&(r[o]=s-a),a=s}return r}function aa(e){let t=N(e.board),n={},r=0,i=0;for(let a of Object.values(e.board)){if(!t.has(j(a))||a.incident?.kind===`blaze`)continue;let e=ti(a),o=b(a.kind)?4:T(a.kind)?2:+!!C(a.kind);r+=e,i+=o,(e||o)&&(n[j(a)]=e+4*o)}return{people:r,loads:i,weights:n}}function oa(e){let t=e.gov,{people:n,loads:r,weights:i}=aa(e),a=(n/4+r)*((t.programs.recycle??0)>e.day?.6:1),o=e.day<=2?0:a/2+(t.wasteFraction??0),s=t.onRequest?Math.floor(o):Math.ceil(a),c=o-Math.floor(o),l=t.stored??0,u=t.site?Math.max(0,1200-l):0,d=Math.min(u,t.trucks*24);return{generated:s,fraction:c,stored:l,free:u,collected:Math.min(d,t.waste+s),weights:i,capacity:d,grant:Math.ceil(n/4),remaining:Math.max(0,t.waste+s-d)}}function sa(e,t,n=!1){if(!e.gov)return t;let r=structuredClone(e.gov),i=oa(e);if(r.waste=i.remaining,r.onRequest&&(r.wasteFraction=i.fraction),!n||r.stored!==void 0){r.stored=i.stored+i.collected;let n={},a=e.gov.waste+i.generated;for(let[t,r]of Object.entries(e.gov.pending??{}))i.weights[t]&&(n[t]=r,a-=r);for(let[e,t]of Object.entries(ia(a,i.weights)))n[e]=(n[e]??0)+t;let o=i.collected;for(let e of Object.keys(n).sort((e,t)=>n[t]-n[e]||(e<t?-1:+(e>t)))){if(!o)break;let t=Math.min(n[e],o);o-=t,n[e]-=t,n[e]||delete n[e]}r.pending=n,i.free>0&&r.stored===1200&&_i(r,t.day,`fullSite`)}i.grant&&_i(r,t.day,`grant`,i.grant);for(let e of[`gardens`,`recycle`])(r.programs[e]??1/0)<=t.day&&delete r.programs[e];return r.motion&&t.day>=r.motion.until&&(_i(r,t.day,`expired`),delete r.motion),(!r.onRequest||r.election)&&t.day>=r.until&&(r.election?ra(r,t):(delete r.mayor,r.term++,r.votes={},r.election=!0,r.until=t.day+3,_i(r,t.day,`opened`))),{...t,gov:r}}function ca(e,t,n){let r=e.city,i=na(r);ea(r.gov&&(i.includes(t)||r.gov.onRequest&&r.gov.mayor===t&&(n.op===`landfill`||n.op===`truck`)));let a=structuredClone(r.gov),o=r.day,s=e.players[t],c=e=>{let n=hi[e];ea(a.balance>=n+(a.motion&&a.motion.kind!==e?hi[a.motion.kind]:0)),_i(a,o,e,-n,t)};if(n.op===`requestElection`)ea(a.onRequest&&!a.election&&n.term===a.term&&i.length>=2),a.term++,a.election=!0,a.until=o+1,a.votes={},_i(a,o,`opened`,0,t);else if(n.op===`vote`)ea(a.election&&n.term===a.term&&i.includes(n.candidate)&&!Object.hasOwn(a.votes,t)),a.votes[t]=n.candidate,Object.values(a.votes).filter(e=>e===n.candidate).length>i.length/2&&ra(a,r);else if(n.op===`give`)ea(Number.isSafeInteger(n.amount)&&n.amount>0&&s.cash>=n.amount&&Number.isSafeInteger(a.balance+n.amount)),s.cash-=n.amount,_i(a,o,`give`,n.amount,t);else if(n.op===`landfill`){ea(a.mayor===t&&(n.site===`north`||n.site===`south`)&&(!a.site||a.site!==n.site&&a.stored===1200));let e=mi[n.site],i={...r.board};for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++){let r=e.x+t,a=e.z+n;ea(!i[r+`,`+a]),i[r+`,`+a]={x:r,z:a,kind:`decor`,decor:`square`,paid:re.square,level:1,turn:0,progress:0,town:t===0&&n===0?`dump`:`yard`}}if(c(`landfill`),a.site){let e=mi[a.site];for(let t=-1;t<=1;t++)for(let n=-1;n<=1;n++){let r=j({x:e.x+t,z:e.z+n});ea(i[r]?.town===(t||n?`yard`:`dump`)),delete i[r]}_i(a,o,`retired`,0,t),a.stored=0}a.site=n.site,r={...r,board:i,cuts:r.cuts.some(t=>j(t)===j(e))?r.cuts:[...r.cuts,e,{x:10,z:e.z}],sides:{...r.sides,[n.site]:Math.max(55,r.sides[n.site])}}}else if(n.op===`truck`)ea(a.mayor===t&&a.site&&a.trucks===n.count&&a.trucks<20),c(`truck`),a.trucks++;else{if(n.op===`motion`)ea(!a.motion&&(n.kind===`gardens`||n.kind===`recycle`)&&(a.programs[n.kind]??0)<=o&&a.balance>=hi[n.kind]),a.motion={kind:n.kind,until:o+3,id:++a.serial,voters:i,ballots:{[t]:!0},by:t};else{let e=a.motion;ea(n.op===`ballot`&&e&&n.id===e.id&&typeof n.yes==`boolean`&&e.voters.includes(t)&&!Object.hasOwn(e.ballots,t)),e.ballots[t]=n.yes}let e=a.motion,r=Object.values(e.ballots).filter(Boolean).length;r>e.voters.length/2?(c(e.kind),a.programs[e.kind]=o+7,delete a.motion):Object.keys(e.ballots).length-r>=e.voters.length/2&&(_i(a,o,`failed`),delete a.motion)}e.city={...r,gov:a},e.rev++}let la=e=>Math.min(15,Math.ceil(e.waste/10));function ua(e,t){return t.deck?pn(e,t):ge(e,t).map(t=>e[j(t)]).filter(e=>e&&(e.kind===`bridge`||e.kind===`road`)&&!(!t.ports&&!e.ports&&E[t.road??`street`].one&&E[e.road??`street`].one&&(t.dir??0)%2==(e.dir??0)%2&&((t.dir??0)%2==0?t.x===e.x:t.z===e.z))&&he(t,e)&&(t.z===e.z||!(A(t)&&A(e)))).concat(pn(e,t))}function da(e){return C(e)||T(e)?y.walkRange[e]:0}let fa=/* @__PURE__ */ new WeakMap;function pa(e){let t=fa.get(e)??/* @__PURE__ */ new Map;return fa.set(e,t),n=>{let r=t.get(n);return r||t.set(n,r=ua(e,n)),r}}function ma(e,t,n,r,i=t=>ua(e,t)){let a=/* @__PURE__ */ new Map,o=[];function s(e,t){let n=(e.deck?`^`:``)+j(e);!a.has(n)&&(e.deck||r.has(n))&&(a.set(n,t),o.push(e))}for(let n of t)for(let t of J(n))for(let n of M(t)){let t=e[j(n)];t?.kind===`road`&&s(t,0)}for(let e=0;e<o.length;e++){let t=o[e],r=a.get((t.deck?`^`:``)+j(t));if(r<n)for(let e of i(t))s(e,r+1)}for(let e of a.keys())e.startsWith(`^`)&&a.delete(e);return a}let ha=/* @__PURE__ */ new WeakMap;function ga(e,t){let n=ha.get(e);if(n)return n;let r=/* @__PURE__ */ new Map,i=/* @__PURE__ */ new Map,a=o(e);for(let n of Object.values(e))if(da(n.kind)&&t.has(j(n))){if(n.contracts?.length)for(let r of Object.values(e))w(r.kind)&&r.owner&&n.contracts.includes(r.owner)&&t.has(j(r))&&(i.has(j(r))||i.set(j(r),/* @__PURE__ */ new Set),i.get(j(r)).add(n.kind));r.has(n.kind)||r.set(n.kind,[]),r.get(n.kind).push(n)}let s=pa(e);for(let[n,o]of r)for(let r of ma(e,o,da(n),t,s).keys()){let o=e[r];if(o.kind!==`bridge`)for(let e of M(o)){let r=a[j(e)];if(!r||!w(r.kind)||!t.has(j(r)))continue;let o=j(r);i.has(o)||i.set(o,/* @__PURE__ */ new Set),i.get(o).add(n)}}return ha.set(e,i),i}let _a=/* @__PURE__ */ new WeakMap;function eo(e,t){let n=_a.get(e);if(n)return n;let r=pa(e),i=/* @__PURE__ */ new Map,a=o(e),s=/* @__PURE__ */ new Map,c=Object.values(e).filter(e=>t.has(j(e)));for(let n of c){if(!C(n.kind)||!y.services[n.kind].fee)continue;i.set(n,{homes:[],credit:0});function l(e,r){if(!e||!w(e.kind)||!t.has(j(e)))return;let i=n.kind+`:`+j(e),a=s.get(i);(!a||r<a.distance||r===a.distance&&j(n)<j(a.source))&&s.set(i,{source:n,distance:r,house:e})}for(let[i,o]of ma(e,[n],da(n.kind),t,r))if(e[i].kind!==`bridge`)for(let t of M(e[i]))l(a[j(t)],o);if(n.contracts?.length)for(let e of c)e.owner&&n.contracts.includes(e.owner)&&l(e,1/0)}for(let{source:e,house:t}of s.values()){let n=i.get(e);n.homes.push(t),e.owner&&t.owner&&e.owner!==t.owner&&C(e.kind)&&(n.credit=Math.ceil(y.services[e.kind].fee*y.neighborSupport))}return _a.set(e,i),i}let to={peace:7,ally:14,lease:14,share:14,cover:10},no=(e,t)=>e.from===t||e.to===t;function ro(e,t,n){let r=!1,i=!1;for(let a of e.pacts??[])a.active&&no(a,n)&&((a.kind===`ally`||a.kind===`peace`)&&no(a,t)&&(r=!0),a.kind===`ally`&&(i=!0));return{peace:r,ally:i}}function P(e){if(!e)throw Error(`pact`)}function io(e,t,n){let{from:r,to:i,at:a,kind:s}=t;if(P(e.competition&&e.wards?.some(e=>e.owner===r)&&e.wards.some(e=>e.owner===i)),s===`cover`){P(r===i&&!n.some(e=>e.kind===`cover`&&e.from===r));return}if(P(r!==i),s===`peace`||s===`ally`){P(!n.some(e=>(e.kind===`peace`||e.kind===`ally`)&&no(e,r)&&no(e,i))),s===`ally`&&P(!n.some(e=>e.active&&e.kind===`ally`&&(no(e,r)||no(e,i))));return}P(a&&Number.isSafeInteger(a.x)&&Number.isSafeInteger(a.z));let c=j(a),l=e.board[c],u=N(e.board);P(!n.some(e=>e.at&&j(e.at)===c)),P(s===`lease`?e.wards?.some(e=>e.owner===r&&e.cells.includes(c))&&!o(e.board)[c]&&!v(a.x,a.z,gc(e))?.water&&M(a).some(t=>e.board[j(t)]?.kind===`road`&&u.has(j(t))):l&&l.owner===r&&T(l.kind)&&l.kind===t.store&&!l.incident&&u.has(c))}function ao(e,t,n){let r=e.city,i=r.pacts??[],a,o=r.pactSerial??0;if(n.op===`offer`){P(typeof n.kind==`string`&&Object.hasOwn(to,n.kind)&&typeof n.to==`string`&&Object.hasOwn(e.players,n.to));let s=n.kind===`cover`,c=(n.kind===`lease`||n.kind===`share`)&&n.at?{x:n.at.x,z:n.at.z}:void 0,l={kind:n.kind,id:++o,from:t,to:n.to,active:s,until:r.day+(s?to.cover:3),...c?{at:c,store:r.board[j(c)]?.kind}:{}};io(r,l,i),s?(P(e.players[t].cash>=60),e.players[t].cash-=60):P(i.filter(e=>e.from===t&&!e.active).length<6),a=[...i,l]}else{let o=i.find(e=>e.id===n.id);P(o&&no(o,t)),a=i.filter(e=>e!==o),n.op===`accept`?(P(!o.active&&o.to===t),io(r,o,a),o.kind===`share`&&(P(e.players[t].cash>=60),e.players[t].cash-=60,e.players[o.from].cash+=60),a.push({...o,active:!0,until:r.day+to[o.kind]})):P(n.op===`decline`&&(!o.active||o.kind===`lease`&&o.to===t&&o.at&&!r.board[j(o.at)]))}e.city={...r,pacts:a,pactSerial:o},e.rev++}function oo(e){return e.pacts?.length?{...e,pacts:e.pacts.filter(t=>t.until>e.day||t.active&&t.kind===`lease`&&t.at&&e.board[j(t.at)]?.owner===t.to)}:e}function so(e,t){for(let n of e.pacts??[]){if(!n.active||!n.at)continue;let e=j(n.at),r=t.board[e]??o(t.board)[e];n.kind===`share`&&P(r&&r.owner===n.from&&r.kind===n.store),n.kind===`lease`&&r&&P(r.owner===n.to&&T(r.kind)&&J(r).length===1)}}let co={health:{base:420,stores:0,people:80},cooler:{base:190,stores:3,people:0},delay:{base:230,stores:0,people:0},neon:{base:205,stores:5,people:0},festival:{base:340,stores:1,people:0},blaze:{base:300,stores:3,people:40},party:{base:150,stores:2,people:0}};function lo(e,t){return w(e.kind)&&e.owner===t.owner&&Math.hypot(lg(e).x-lg(t).x,lg(e).z-lg(t).z)<=5}let uo=/* @__PURE__ */ new Set([`market`,`cafe`,`ice`,`patisserie`,`bakery`,`burger`,`restaurant`,`pizza`]);function fo(e,t,n){let r=/* @__PURE__ */ new Set,i=oe.find(e=>e[2]===n.kind),a=0,o=0,s=0,c=0,l=0,u=!1,d=N(e.board),f=ma(e.board,[n],40,d),p=0,m=0,h=1/0,g=0,_=0,v=0,y=!1;for(let b of Object.values(e.board)){if(b.owner===n.owner&&b.incident?.kind===`health`&&(u=!0),!S(b.kind)||!d.has(j(b))||b.incident?.kind===`blaze`)continue;b.owner===t&&(r.add(b.kind),uo.has(b.kind)&&o++),b.owner===n.owner&&(l+=ti(b));let e=Math.min(...J(b).flatMap(e=>M(e).map(e=>f.get(j(e))??1/0)));b.owner===t&&(p+=ti(b),T(b.kind)&&m++),lo(b,n)&&v++,e<=5&&(g+=1+ti(b)/4),(b.kind===`fire`||b.kind===`rescue`)&&(h=Math.min(h,e)),b.kind===`police`&&e<=15&&(y=!0),(b.kind===`park`||b.kind===`garden`)&&e<=8&&_++,b.kind===`hospital`&&e<=40&&(a+=120),b.kind===`clinic`&&e<=16&&(a+=32),e<=25&&[`museum`,`library`,`cinema`].includes(b.kind)&&c++,i&&b.kind===i[1]&&e<=40&&s++}let b={health:Math.round(50*Math.min(1,a/Math.max(40,l))),cooler:15*(n.level-1)+Math.min(20,s*10),delay:Math.min(48,Math.max(0,s-1)*16),neon:20*(n.level-1),festival:Math.min(50,c*15),party:0,blaze:0};return{live:d,people:p,stores:m,nearest:h,load:g,green:_,houses:v,police:y,protection:b,repeat:u,foodCount:o,chain:i,production:oe.some(e=>e.every(e=>r.has(e))),medical:r.has(`hospital`)||r.has(`clinic`)}}function po(e,t,n,r,i){if(!e.competition||!n?.owner||!T(n.kind)||t===n.owner||!Object.hasOwn(co,r))return;let{live:a,people:o,stores:s,nearest:c,load:l,green:u,houses:d,police:f,protection:p,repeat:m,foodCount:h,chain:g,production:_,medical:v}=i??fo(e,t,n),y=co[r],b=Math.min(100,Math.round(l*5)),{peace:x,ally:S}=ro(e,t,n.owner),C=Math.max(15,Math.min(85,(S?-10:0)+(r!==`party`&&r!==`blaze`?75-p[r]:r===`party`?70-Math.min(50,u*15):Math.round(30+Math.min(40,c)+b*.15)))),w=Math.round(y.base*(1.5-C/100)),ee=Math.max(0,(e.nextAttempt?.[t]??0)-e.day),E=r===`health`&&!v?`needCare`:r===`cooler`&&h<3?`needFood`:r===`delay`&&!_?`needChain`:r===`festival`&&!e.contributors?.includes(t)?`needProject`:void 0,D=x?`truce`:n.incident||r===`health`&&m?`busy`:a.has(j(n))?ee?`wait`:r===`cooler`&&!uo.has(n.kind)?`onlyFood`:r===`delay`&&!g?`onlyChain`:E??(s<y.stores||o<y.people?`locked`:r===`party`&&!d?`empty`:void 0):`closed`;return{action:{type:`attempt`,kind:r,at:{x:n.x,z:n.z},store:n.kind,detection:f?65:20,target:n.owner,fee:w,chance:C},allied:S,defense:p[r],foodCount:h,block:D,people:o,stores:s,nearest:c,traffic:b,green:u,houses:d,wait:ee,detection:f?65:20}}function mo(e,t,n,r){let i=e.city,a=e.players[t],o=j(n.at),s=i.board[o];if(!s||!i.competition||!T(s.kind))throw Error(`rejected`);if(n.type===`repair`){let r=s.incident;if(!r||r.kind!==`blaze`||r.until!==n.until||s.owner!==t)throw Error(`owner`);if(a.cash<r.repair)throw Error(`funds`);a.cash-=r.repair;let{incident:c,...l}=s;e.city={...i,board:{...i.board,[o]:l}}}else{let c=po(i,t,s,n.kind);if(!c||c.block||n.detection!==c.detection||n.chance!==c.action.chance||n.fee!==c.action.fee||n.target!==s.owner||n.store!==s.kind)throw Error(`rejected`);if(a.cash<n.fee)throw Error(`funds`);let u=(i.seed??0)^Math.imul(a.seq+1,13537),d=l(r,s.x*53+s.z,u)*100<n.chance,f=l(r,s.z,u^7451)*100<c.detection,p={day:i.day,at:{x:s.x,z:s.z},target:n.target,actor:t,kind:n.kind,success:d,caught:f,fee:n.fee,chance:n.chance},m={kind:n.kind,until:i.day+(n.kind===`health`?3:n.kind===`party`||n.kind===`blaze`?2:1),...n.kind===`festival`?{beneficiary:t}:{},repair:n.kind===`blaze`?Math.ceil(ne(s.kind,!1,i.steady)*.4):0},h=d&&i.pacts?.find(e=>e.kind===`cover`&&e.active&&e.from===n.target);h&&(p.compensation=120,e.players[n.target].cash+=120),a.cash-=n.fee,e.city={...i,...h?{pacts:i.pacts.filter(e=>e!==h)}:{},board:d?{...i.board,[o]:{...s,incident:m}}:i.board,nextAttempt:{...i.nextAttempt,[t]:i.day+7},attempts:[...i.attempts??[],p].slice(-50)}}e.rev++}let ho=e=>e===`rail`||e===`tram`,go=e=>e===`depot`?`rail`:e===`tramStop`?`tram`:void 0;function _o(e,t,n,r){let[i,a]=mv[n],o=e[j({x:t.x+i,z:t.z+a})];return o?.decor===r?o:void 0}let es=e=>de.categories.find(t=>t.includes(e))?.[0]??e;function ts(e,t,n,r){let i=es(n.kind);e.has(t)||e.set(t,/* @__PURE__ */ new Map);let a=e.get(t);a.has(i)||a.set(i,/* @__PURE__ */ new Map);let o=a.get(i);o.set(n,Math.min(r,o.get(n)??1/0))}function ns(e,t,n){for(let[r,i]of e)for(let e of i.values()){let i=ti(r),a=0,o=Array.from(e,([e,t])=>{let r=(n.get(e)??0)/ni(e),i=de.prices[e.price??`normal`].appeal*(1+r)*(1+de.levelBonus*(e.level-1))/(2+t);return a+=i,{p:e,score:i,n:0,rest:0}}),s=i;for(let e of o){let t=i*e.score/a;e.n=Math.floor(t),s-=e.n,e.rest=t-e.n}o.sort((e,t)=>t.rest-e.rest||e.p.x-t.p.x||e.p.z-t.p.z);for(let[n,{p:a,n:c}]of o.entries()){let o=c+Number(n<s),l=t.get(a);l.clients+=o,l.potential+=i,r.owner!==a.owner&&(l.visitors+=o);for(let t of e.keys())t!==a&&l.rivals.add(t)}}}let rs=/* @__PURE__ */ new WeakMap;function is(e,t,n,r,i,a=!1){let o=rs.get(e);o||(o=/* @__PURE__ */ new Map,rs.set(e,o));let s=i+String(a),c=o.get(s);return c||(c=as(e,t,n,r,i,a),o.set(s,c)),c}function as(e,t,n,r,i,a){let s=/* @__PURE__ */ new Map,c=o(e),l=/* @__PURE__ */ new Map,u=pa(e),d=/* @__PURE__ */ new Map;function f(t){let r=d.get(t);if(!r){r=[];for(let i of M(e[t])){let e=c[j(i)];e&&w(e.kind)&&n.has(j(e))&&r.push(e)}d.set(t,r)}return r}let p=/* @__PURE__ */ new Map,m=t.filter(e=>T(e.kind)||b(e.kind)).sort((e,t)=>e.x-t.x||e.z-t.z);for(let t of m)if(l.set(t,{clients:0,potential:0,visitors:0,rivals:/* @__PURE__ */ new Set,soloIncome:0,output:0,demand:0,local:0,imported:0,income:0,bonus:0}),T(t.kind)){for(let[r,i]of ma(e,[t],da(t.kind),n,u))if(e[r].kind===`road`)for(let e of f(r)){if(a){ts(s,e,t,i);continue}let n=t.kind+`:`+j(e);(p.get(n)?.distance??1/0)>i&&p.set(n,{distance:i,store:t,count:ti(e)})}}a&&ns(s,l,r);for(let{store:e,count:t}of p.values())l.get(e).clients+=t;let h=/* @__PURE__ */ new Set,g=/* @__PURE__ */ new Set;for(let e of t){let t=e.incident;t?.kind===`festival`&&t.beneficiary&&e.owner&&(h.add(t.beneficiary),g.add(e.owner));let n=l.get(e);n&&t?.kind===`neon`&&(n.clients=Math.floor(n.clients*.6)),n&&t?.kind===`cooler`&&(n.clients=Math.floor(n.clients*.5))}let _=e=>r.get(e)??0,v=oe.map(([e,t,n])=>{let r=m.filter(t=>t.kind===e),i=m.filter(e=>e.kind===t),a=m.filter(e=>e.kind===n);for(let e of r)l.get(e).output=_(e)*k.perWorker;let o=e=>e.reduce((e,t)=>e+l.get(t).output,0),s=o(r),c=i.reduce((e,t)=>e+_(t)*k.perWorker,0);function u(e,t,n,r){let i=t,a=n;for(let t of e){let e=l.get(t);e.demand=b(t.kind)?_(t)*k.perWorker:e.clients,e.local=t.incident?.kind===`delay`?0:a?Math.min(e.demand,Math.round(i*e.demand/a)):0,i-=e.local,a-=e.demand,e.imported=e.demand-e.local,e.bonus=e.demand?r*e.local/e.demand:0,t.incident?.kind===`delay`&&(e.imported=0),b(t.kind)&&(e.output=e.demand)}}u(i,s,c,k.localBonus);let d=o(i),f=a.reduce((e,t)=>e+l.get(t).clients,0);return u(a,d,f,k.localBonus+(c?k.rawBonus*Math.min(1,s/c):0)),{farm:e,mill:t,store:n,raw:s,needed:c,output:d,demand:f,imports:Math.max(0,c-s)+(a.some(e=>e.incident?.kind===`delay`)?a.reduce((e,t)=>e+l.get(t).imported,0):Math.max(0,f-d))}});for(let[e,t]of l){let n=_(e)/ni(e);if(t.income=(b(e.kind)?y.plants[e.kind].tax*n:T(e.kind)?y.shops[e.kind].tax*(k.baseStaff+(1-k.baseStaff)*n)*Math.min(1,t.clients/(ni(e)*k.clientsPerSlot)):0)*(1+t.bonus)*y.rates[i].factor,a&&T(e.kind)){let r=de.prices[e.price??`normal`].revenue*(1+de.levelBonus*(e.level-1));t.income*=r,e.incident?.kind===`delay`&&(t.income*=.5),e.owner&&(t.income*=1+(h.has(e.owner)?.25:0)-(g.has(e.owner)?.25:0)),t.soloIncome=y.shops[e.kind].tax*(k.baseStaff+(1-k.baseStaff)*n)*Math.min(1,t.potential/(ni(e)*k.clientsPerSlot))*(1+t.bonus)*y.rates[i].factor*r}}return{records:l,totals:v}}let os=/* @__PURE__ */ new WeakMap;function ss(e){let t=os.get(e);if(t)return t;let n=/* @__PURE__ */ new Map,r=o(e);for(let t of Object.values(e))if(t.kind===`decor`&&t.decor&&!ho(t.decor))for(let e=-O.radius;e<=O.radius;e++)for(let i=-O.radius;i<=O.radius;i++){if(e*e+i*i>O.radius**2)continue;let a=r[t.x+e+`,`+(t.z+i)];a&&w(a.kind)&&(n.has(a)||n.set(a,/* @__PURE__ */ new Set),n.get(a).add(t.decor))}let i=/* @__PURE__ */ new Map;for(let[e,t]of n)i.set(e,Math.min(O.max,t.size*O.points));return os.set(e,i),i}function cs(e){return y.homeIncome.find(t=>e>=t.min)}let ls=e=>e.steady?e.steady===2?42:38:e.legacy?60:y.baseMood,us=e=>e.steady?Math.round(e.bonus*.85):e.legacy?e.bonus:Math.round(y.moodPerBonus*e.bonus),ds=e=>100-e.missing*8-(e.steady?e.waste:0),fs=e=>Math.max(0,Math.min(ds(e),ls(e)+us(e)+e.rate+e.shops+e.beauty+e.extra-e.waste+e.work-e.utilities-e.noise));function ps(e){let t=0;for(let n of N(e)){let r=e[n];r.incident?.kind!==`blaze`&&(t+=ti(r))}return t}function ms(e,t,n,r=!1,i=!0,a=!0,o=!1,s=!1,c=!1,l,u=!1,d,f,p,m=!1,h,g){let _=Object.values(e),v=N(e),b=[];for(let e of _)e.incident?.kind===`blaze`?v.delete(j(e)):e.incident?.kind===`party`&&b.push(e);let x=o?void 0:ga(e,v),S=_.filter(e=>v.has(j(e))),ee=new Set(S.filter(e=>e.signature&&!e.incident).map(e=>e.owner)),E=(e,t)=>e.owner&&f?.[e.owner]?.path===t?ee.has(e.owner)?2:1:0,D=e=>T(e.kind)?1+E(e,`bazaar`)*.12:1,te=si(e,S,c),ne=l?eo(e,v):/* @__PURE__ */ new Map,re=e=>e.owner?l?.[e.owner]??t:t,ie=c?is(e,S,v,te.employers,t,u):void 0,O=ie&&l?{...ie,records:new Map([...ie.records].map(([e,n])=>[e,{...n,soloIncome:n.soloIncome*D(e)*(y.rates[re(e)].factor/y.rates[t].factor),income:n.income*D(e)*(y.rates[re(e)].factor/y.rates[t].factor)}]))}:ie,oe=S.flatMap(e=>C(e.kind)?[{...e,...y.services[e.kind]}]:[]),k=a?S.filter(e=>T(e.kind)):[],se=h?fi(e,v,h):void 0,ce=0,le=0,ue=/* @__PURE__ */ new Map;for(let t of S){let n=re(t);if(!w(t.kind))continue;let o=/* @__PURE__ */ new Map,c=x?.get(j(t));if(x)for(let e of c??[])C(e)&&o.set(e,y.services[e].bonus);else for(let e of oe)Math.hypot(lg(e).x-lg(t).x,lg(e).z-lg(t).z)<=e.radius&&o.set(e.kind,e.bonus);let l=Math.min(y.maxBonus,[...o.values()].reduce((e,t)=>e+t,0)),u=new Set(x?a?[...c??[]].filter(T):[]:k.filter(e=>Math.hypot(lg(e).x-lg(t).x,lg(e).z-lg(t).z)<=y.commerce.radius).map(e=>e.kind)),d=Math.min(y.commerce.max,u.size*y.commerce.points),f=/* @__PURE__ */ new Set([...o.keys(),...u]),h=ss(e).get(t)??0,g=s?(te.jobs.get(t)?.length??0)/ri(ti(t)):0,_=Math.round(g*ae.mood),v=m?nc(f):void 0,S={steady:m,legacy:r,bonus:l,missing:v?v.public.length+v.shops.length:0,rate:y.rates[n].mood,shops:d,beauty:h,extra:(p?.programs.gardens?6:0)+E(t,`green`)*4,waste:p?la(p):0,work:_,utilities:se?.penalty(t)??0,noise:b.some(e=>lo(t,e))?20:0},ee=fs(S),D=y.homes[t.kind],ne=y.levels[t.level-1],ie=D.tax*(1+g*.1*E(t,`science`))*(1+g*ae.income)*(m===2?1+(ne-1)*.6:ne)*(1+l/(m===2?220:100))*y.rates[n].factor*(i?cs(ee).share:1),O=Math.round(D.people*ne);ce+=O,le+=ee*O,ue.set(t,{work:_,beauty:h,covered:f,shopMood:d,bonus:l,happy:ee,parts:S,tax:ie,residents:O})}let de=/* @__PURE__ */ new Map;if(m===2)for(let e of _)e.kind!==`road`&&e.kind!==`bridge`||A(e)||e.spoke||e.town||(de.set(void 0,(de.get(void 0)??0)+1),e.owner&&de.set(e.owner,(de.get(e.owner)??0)+1));function fe(e){let t=0,n=0;for(let[t,r]of ne)e&&t.owner!==e||(n+=r.credit);let r=Math.round((de.get(e||void 0)??0)*y.streetUpkeep),i=r+(se?.fee??0)+oe.filter(t=>!e||t.owner===e).reduce((e,t)=>e+t.fee,0),a={};for(let n of S){let r=t,i=re(n);if(e&&O&&T(n.kind)&&d?.length){let r=d.find(e=>e.active&&e.at&&j(e.at)===j(n)),i=O.records.get(n)?.income??0,a=r?Math.floor(i*(r.kind===`lease`?.25:.3)):0;e===n.owner&&(t+=i-a),r&&e===(r.kind===`lease`?r.from:r.to)&&(t+=a)}else e&&e!==n.owner||(O?t+=O.records.get(n)?.income??0:T(n.kind)&&(t+=y.shops[n.kind].tax*y.rates[i].factor));e&&T(n.kind)&&Math.round(t)>Math.round(r)&&(a[j(n)]=Math.round(t)-Math.round(r));let o=ue.get(n)?.tax;o!==void 0&&(e&&e!==n.owner||(t+=o,e&&(a.office=(a.office??0)+Math.round(t)-Math.round(r))))}return{streets:r,fees:i,receipts:a,gross:Math.round(t),credit:n,net:Math.round(t)-i+n}}if(g)for(let e of g.keys())g.set(e,fe(e));return{active:v,commerce:O,labor:te,houses:ue,people:ce,support:ne,utilities:se,...fe(n),happiness:ce?Math.round(le/ce):0}}function hs(e,t,n){return ms(e.board,e.rate,t,e.legacy,e.seed!==void 0,!!e.districts,!!e.legacyRadius,!!e.jobs,!!e.production,e.localRates,!!e.competition,e.pacts,e.specialties,e.gov,e.steady,e.grid,n)}function gs(e,t){return hs(e,t)}function _s(e,t){let n=/* @__PURE__ */ new Map;for(let e of t)n.set(e,{net:0,receipts:{}});let r=hs({...e,legacy:!1,grid:void 0},void 0,n);return{wallets:n,report:e.legacy||e.grid?gs(e):r}}function ec(e,t=gs(e)){let n=e.competition?{...e.competition}:void 0,r={...e.board};for(let[e,i]of Object.entries(r)){if(n&&i.owner&&T(i.kind)){let a=t.commerce?.records.get(i);if(!a||!a.clients)continue;let o=n[i.owner]??{visits:0,star:!1},s=i.progress+a.clients,c=de.targets[i.level-1];c&&(r[e]=s>=c?{...i,level:i.level+1,progress:s-c}:{...i,progress:s}),n[i.owner]={visits:o.visits+a.clients,star:o.star||r[e].level===3};continue}let a=t.houses.get(i);if(!a&&i.progress&&(r[e]={...i,progress:0}),!a||i.level>=y.levels.length)continue;let o=a.bonus&&a.happy>=y.minMood?i.progress+1:0;r[e]=o>=y.growthDays?{...i,level:i.level+1,progress:0}:{...i,progress:o}}for(let[t,n]of Object.entries(r))if(n.incident&&n.incident.until<=e.day+1){let{incident:e,...i}=n;r[t]=i}return{...e,...n?{competition:n}:{},board:r,...t.utilities?{grid:t.utilities.collect(t.people)}:{},day:e.day+1,cash:Math.max(0,e.cash+t.net),peak:Math.max(e.peak,ps(r))}}let tc={public:[[`park`,`garden`,`sports`,`pool`,`plaza`,`commons`,`stadium`],[`school`,`nursery`,`middle`,`high`,`university`,`library`],[`clinic`,`hospital`,`dental`,`ambulance`],[`fire`,`police`,`guard`,`rescue`]],shops:[[`market`,`mall`],[`cafe`,`bakery`,`restaurant`,`ice`,`pizza`,`patisserie`,`burger`],[`pharmacy`]]};function nc(e){let t=t=>t.filter(t=>!t.some(t=>e.has(t))).map(e=>e[0]);return{public:t(tc.public),shops:t(tc.shops)}}let rc=e=>ue.population.filter(t=>t<=e).length-1;function ic(e,t,n){let r=ms(e.board,e.rate,void 0,e.legacy,e.seed!==void 0,!!e.districts,!!e.legacyRadius,!!e.jobs,!!e.production,e.localRates,!!e.competition,e.pacts,e.specialties,e.gov,e.steady),i=Object.fromEntries(t.map(e=>[e,[0,0,0]])),a=/* @__PURE__ */ new Set,o={facilities:[],day:e.day,people:r.people,mood:r.happiness,homes:0,shops:0,services:0,level:rc(e.peak)};for(let t of Object.values(e.board)){if(!r.active.has(j(t)))continue;(T(t.kind)||C(t.kind))&&a.add(t.kind);let e=i[n?`local`:t.owner??``];w(t.kind)?(o.homes++,e&&(e[0]++,t.level>=2&&e[2]++)):T(t.kind)?(o.shops++,e&&e[1]++):C(t.kind)&&o.services++}return o.facilities=[...a],{sample:o,personal:i,shared:[o.services,o.shops,o.homes>=3?o.mood:0]}}function ac(e,t=!1){if(e.story)return e;let{sample:n}=ic(e,[],!1);return{...e,story:{modern:t,level:rc(e.peak),shared:0,personal:{},paid:{},news:[n],log:[n],sample:n,since:e.day}}}function oc(e,t,n){let r=0;return t.forEach(([t,i],a)=>{e[a]>=t&&!(n&1<<a)&&(n|=1<<a,r+=i)}),{amount:r,done:n}}function sc(e,t=[`local`],n=!0){let r=e.story;if(!r||r.sample.day>=e.day)return e;let{sample:i,personal:a,shared:o}=ic(e,t,n),s=oc(o,ue.shared,r.shared),c=ue.prizes.slice(r.level+1,i.level+1).reduce((e,t)=>e+t,0),l={...r,log:[...r.log,i].slice(-21),level:i.level,shared:s.done,personal:{...r.personal},paid:{},sample:i};for(let e of t){let t=oc(a[e],ue.personal,r.personal[e]??0);l.personal[e]=t.done,l.paid[e]=t.amount+s.amount+c}return(e.day-r.since)%ue.editionDays===0&&(l.news=[...r.news,i].slice(-6)),{...e,story:l,cash:e.cash+(n?l.paid.local:0)}}function cc(e,t,n){let[r,i]=mv[n],a=e[j({x:t.x+r,z:t.z+i})];return a?.kind===`road`&&!a.circle&&!a.trace&&!D(a.road)?a:void 0}let lc=[`west`,`east`,`north`,`south`],uc=e=>({west:e,east:e,north:e,south:e});function dc(e){return e.sides??uc(ul(e))}function F(e,t){let n=dc(e);return t.x>=-n.west&&t.x<=n.east&&t.z>=-n.north&&t.z<=n.south}function fc(e,t){if(e.boulevard||e.estates)return;if(e.seed!==void 0){let n=dc(e)[t],r=e.seed===0?14:y.startArea[t],i=Math.floor((n-r)/y.expansionStep),a=16+24*i;return{size:n+y.expansionStep,people:a,price:e.peak>=a?0:(i+1)*500}}let n=y.zones.find(n=>n.size>dc(e)[t]);return n&&{people:n.people,size:n.size,price:e.peak>=n.people?0:n.price}}let pc={sides:uc(14),board:pe(),cuts:[],day:1,peak:0,purchased:0,rate:`normal`,cash:y.cash};function mc(e=crypto.getRandomValues(/* @__PURE__ */ new Uint32Array(1))[0]||1){return{...pc,multiLot:!0,routes:!0,districts:!0,seed:e,sides:{...y.startArea},board:pe(),cuts:[]}}let hc=/* @__PURE__ */ new WeakMap;function gc(e){if(e.seed===void 0)return e.cuts;let t=hc.get(e.cuts);if(t?.seed===e.seed)return t;let n=Object.assign(e.cuts.slice(),{seed:e.seed});return hc.set(e.cuts,n),n}function _c(e,t,n=!1){let{x:r,z:i}=e,a=[{x:r,z:i}];for(;r!==t.x||i!==t.z;)r!==t.x&&(!n||i===t.z)?r+=Math.sign(t.x-r):i+=Math.sign(t.z-i),a.push({x:r,z:i});return a}function el({x:e,z:t},n){let r=e,i=e;for(;v(r-1,t,n)?.water;)r--;for(;v(i+1,t,n)?.water;)i++;return _c({x:r,z:t},{x:i,z:t})}let tl=/* @__PURE__ */ new WeakMap;function nl(e,t){let n=tl.get(e);if(!n){n=/* @__PURE__ */ new Map;for(let t of Object.values(e))n.set(t.kind,(n.get(t.kind)??0)+1);tl.set(e,n)}return n.get(t)??0}function rl(e,t){if(e.sandbox||!e.steady||t===`fund`||ce(t))return 0;let n=y.development;return b(t)?n.plant:T(t)?n.shop:C(t)?n.service:0}function il(e,t){let n=N(e.board);return Object.values(e.board).reduce((r,i)=>r+((i.owner===t||!i.owner&&!e.boulevard)&&n.has(j(i))?ti(i):0),0)}function al(e,t){if(e.sandbox)return 0;let n=(e.story?.modern?ue.homes[t]:void 0)??x[t].unlock;if(!e.districts||Object.hasOwn(y.homes,t))return n;let r=y.milestones[t]??n;return r+nl(e.board,t)*Math.max(r,Object.hasOwn(y.shops,t)?y.repeat.shop:y.repeat.service)}function ol(e){return ho(e)||e===`forest`||e===`path`||e===`fence`||e===`wall`||e===`flowers`||e===`bush`}function sl(e){return e===`pier`||e===`beacon`}function cl(e,t){let{x:n,z:r}=e.at;if(!e.sculpt)return{x:n,z:r};let i=e.sculpt===`smooth`?M(e.at).reduce((e,n)=>e+Math.max(0,_(n.x,n.z,t)),0)/4:0;return{x:n,z:r,sculpt:e.sculpt,target:i}}function ll(e,t,n){let r=(t,n)=>!e.steady&&f(t,n),{type:a}=t,c=a===`remove`?s(e.board,t.at):t.at,l=t.end??c,u=o(e.board),d=gc(e),p=e=>v(e.x,e.z,d),m={...e.board},h=[c],g=0,b=e=>({cells:h,cost:g,error:e,board:m});if(!p(c)||!p(l))return b(`bounds`);if(a===`decor`){let n=t.decor;if(!n||!Object.hasOwn(re,n)||!Number.isInteger(t.turn)||t.turn<0||t.turn>3)return b(`empty`);if(ol(n)){if(Math.abs(l.x-c.x)+Math.abs(l.z-c.z)>31)return b(`bounds`);let e=n===`wall`||n===`fence`||n===`path`,r=Math.abs(l.z-c.z)>Math.abs(l.x-c.x);if(h=_c(c,e?r?{x:c.x,z:l.z}:{x:l.x,z:c.z}:l,t.zFirst),ho(n)&&!(h=h.filter(e=>m[j(e)]?.decor!==n)).length)return b(`same`)}for(let i of h){if(!F(e,i))return b(`area`);if(u[j(i)])return b(`occupied`);if(r(i.x,i.z))return b(`motorway`);if(p(i)?.water)return b(`flat`);let o=M(i).findIndex(e=>p(e)?.water);if(sl(n)&&o<0)return b(`shore`);let s=n===`stop`?t.bus:void 0;if(s!==void 0&&(!Number.isInteger(s)||s<1||s>4))return b(`empty`);let l=go(n),d=ho(n)?0:l?mv.findIndex((e,t)=>_o(m,i,t,l)):s?mv.findIndex((e,t)=>cc(m,i,t)):n===`pier`?[1,3,0,2][o]:h.length>1?+(h[1].x===c.x):t.turn;if(d<0)return b(`access`);if(l&&Object.values(m).some(e=>e.decor===n&&_o(m,e,e.turn,l)===_o(m,i,d,l))||s&&Object.values(m).some(e=>e.bus===s&&cc(m,e,e.turn)===cc(m,i,d)))return b(`occupied`);m[j(i)]={...l?{stopOrder:Object.values(m).reduce((e,t)=>t.decor===n?Math.max(e,t.stopOrder??0):e,0)+1}:{},...s?{bus:s,stopOrder:Object.values(m).reduce((e,t)=>t.bus===s?Math.max(e,t.stopOrder??0):e,0)+1}:{},x:i.x,z:i.z,kind:a,decor:n,turn:d,level:1,progress:0,paid:re[n]},g+=re[n]}return b(g>e.cash?`funds`:``)}if(a===`grade`&&t.sculpt){if(!Object.hasOwn(ie,t.sculpt))return b(`empty`);h=[];let n=Object.assign([...d,cl(t,d)],{seed:d.seed}),i=!1;for(let a=c.x-2;a<=c.x+2;a++)for(let o=c.z-2;o<=c.z+2;o++){let s={x:a,z:o};if(!F(e,s))return b(`area`);if(u[j(s)]||r(a,o))return b(`occupied`);if(Math.hypot(a-c.x,o-c.z)<2.4){if(h.push(s),p(s)?.water&&t.sculpt!==`lake`)return b(`flat`);Math.abs(_(a,o,n)-_(a,o,d))>.001&&(i=!0)}}return i?(g=ie[t.sculpt],b(g>e.cash?`funds`:``)):b(`same`)}if(a===`grade`)return u[j(c)]?.plot?b(`occupied`):F(e,c)?v(c.x,c.z,d).y<.01?b(`already`):(g=y.grade,b(e.cash<g?`funds`:``)):b(`area`);if(a===`road`&&t.road!==void 0&&!Object.hasOwn(E,t.road))return b(`bounds`);if(!t.from&&S(a)&&rl(e,a)&&(e.townWide?ps(e.board):il(e,n))<rl(e,a)||!t.from&&S(a)&&e.peak<al(e,a))return b(`locked`);if(!F(e,c)||!F(e,l))return b(`area`);if(e.multiLot&&S(a)&&cp[a].some(e=>e>1)){let t=mv.flatMap(([e,t],n)=>{let r=m[j({x:c.x+e,z:c.z+t})];return r?.kind===`road`&&(a!==`parking`||!D(r.road))?[n]:[]}),n;if(g=ne(a,e.legacy,e.steady),!t.length&&a===`parking`)return b(`access`);for(let o of t.length?t:[0,1,2,3])for(let t of i(c,a,o)){h=J({...c,plot:t});let i=h.some(t=>!F(e,t))?`area`:h.some(e=>u[j(e)])?`occupied`:h.some(e=>r(e.x,e.z))?`motorway`:h.some(e=>p(e)?.water)?`flat`:h.some(e=>M(e).some(t=>{let n=m[j(t)];return n?.kind===`bridge`&&(n.axis===`z`?n.x===e.x:n.z===e.z)}))?`shore`:``;if(i)n??=b(i);else return m[j(c)]={...c,plot:t,kind:a,level:1,progress:0,turn:o,paid:g},b(g>e.cash?`funds`:``)}return n}let x=a===`road`?t.alignment:void 0;if(x&&(t.lift||t.widen||t.road&&t.road!==`street`&&(!t.stroke&&!t.path||x===`circle`)||![`free`,`arc`,`circle`].includes(x)))return b(`bounds`);let C=a===`remove`?m[j(c)]?.circle:void 0;if(x===`circle`||C){let t=C??{x:c.x,z:c.z};if(h=[t,...ct(t).map(({x:e,z:t})=>({x:e,z:t}))],C){for(let e of h){let t=m[j(e)];if(!t?.circle||t.owner&&t.owner!==n)return b(`roadOwner`);delete m[j(e)]}g=-y.rotary*y.refund}else{if(h.some(t=>!F(e,t)||!p(t)||p(t)?.water||A(t)||r(t.x,t.z)||u[j(t)]?.plot))return b(`circleSpace`);let i=dt(m,t,n);if(typeof i!=`number`)return b(i);g=i}return b(g>e.cash?`funds`:``)}if(a===`road`&&t.lift){if(t.widen||![`bore`,`unbore`,`raise`,`lower`,`dismantle`].includes(t.lift))return b(`bounds`);let i=e.board[j(c)],a=fn(e.board).get(j(c))?.deck,o=t.lift===`raise`||t.lift===`bore`,s=t.lift===`bore`||t.lift===`unbore`;if(!o&&(!i?.span&&!a||s!==!!(a?.tunnel||i?.tunnel)))return b(s?`tunnelPick`:`liftPick`);let u=o?un(c,l,s):a?un(a.start,a.end):un(c,i.span);if(!u.length)return t.lift===`raise`&&(c.x===l.x||c.z===l.z)&&Math.abs(c.x-l.x)+Math.abs(c.z-l.z)<4&&(h=_c(c,l)),b(`liftLength`);if(h=u,u.some(t=>!F(e,t)))return b(`area`);if(u.some(e=>r(e.x,e.z)))return b(`motorway`);if(u.some(e=>p(e)?.water))return b(s?`tunnelWater`:`flat`);let d=hn(m,u,t.lift,n);return typeof d==`string`?b(d):(g=d,b(g>e.cash?`funds`:``))}if(a===`road`){if(x){if(t.path&&!gt(t.path)||!(h=t.path?tn(m,t.path,t.road??`street`):t.stroke?ht(t.stroke,c,l):lt(c,l,x===`arc`)).length||!t.path&&new Set(h.map(j)).size!==h.length)return b(`traceLength`);if(h.some(e=>!p(e)||p(e)?.water))return b(`traceWater`);if(h.some(e=>{let n=m[j(e)];return n&&(n.kind!==`road`||n.span||(t.stroke||t.path?n.circle:A(e)||n.road!==`street`))}))return b(`traceSpace`)}else h=_c(c,l,t.zFirst)}if(a===`road`&&t.widen){if(!t.road)return b(`roadOnly`);let r=E[t.road],i;for(let a of h){let o=j(a),s=e.board[o];if(e.radial?s?.spoke||s?.town:A(a))return b(`entry`);if(s?.kind!==`road`)return b(`roadOnly`);if(s.owner&&s.owner!==n)return b(`roadOwner`);if(i&&!he(i,s))return b(`roadGap`);i=s;let c=E[s.road??`street`];if(D(s.road)||D(t.road))return b(`pathUpgrade`);if(r.one!==c.one)return b(`roadDirection`);let l=te(s.road??`street`,t.road);if(l===null)return b(`roadNarrow`);l&&(g+=l,m[o]={...s,road:t.road})}return b(g?g>e.cash?`funds`:``:`roadSame`)}if(a!==`remove`&&h.some(e=>u[j(e)]?.plot))return b(`occupied`);if(a===`bridge`||a===`remove`&&m[j(c)]?.kind===`bridge`){if(!p(c)?.water)return b(`river`);if(m[j(c)]?.axis===`z`){let e=c.z,t=e;for(;m[c.x+`,`+(e-1)]?.axis===`z`;)e--;for(;m[c.x+`,`+(t+1)]?.axis===`z`;)t++;h=_c({x:c.x,z:e},{x:c.x,z:t})}else h=el(c,d);if(a===`bridge`&&[h[0].x-1,h.at(-1).x+1].some(e=>!v(e,c.z,d)||S(m[j({x:e,z:c.z})]?.kind)))return b(`shore`)}let w=/* @__PURE__ */ new Map;if(a===`road`&&!e.legacy)for(let e=0;e<h.length;e++){let t=h[e];if(!p(t)?.water)continue;let n=h[e-1],r=h[e+1];if(!n||!r||n.x!==r.x&&n.z!==r.z)return b(`flat`);w.set(j(t),n.x===r.x?`z`:`x`)}for(let i of h){let o=j(i),s=m[o];if(a===`remove`){if(e.radial?s?.spoke||s?.town:A(i))return b(`entry`);if(s?.span){let e=hn(m,un(i,s.span),s.tunnel?`unbore`:`dismantle`,n);if(typeof e==`string`)return b(e);g+=e}if(!s)return b(`empty`);g-=(s.kind===`road`?E[s.road??`street`].cost:s.paid??(s.kind===`decor`?0:y[s.kind]))*y.refund,delete m[o];continue}if(!F(e,i))return b(`area`);if(r(i.x,i.z)&&(a!==`road`||Math.abs(i.z)<16))return b(`motorway`);let u=w.get(o);if(u){if(s?.kind===`bridge`&&(s.axis??`x`)===u)continue;if(s)return b(`occupied`);m[o]={...i,kind:`bridge`,axis:u,turn:0,level:1,progress:0,road:t.road??`street`,dir:u===`x`?l.x>c.x?0:2:l.z>c.z?1:3},g+=y.bridge}else{if(a!==`bridge`&&p(i)?.water)return b(`flat`);if(a!==`road`||s?.kind!==`road`){if(s)return b(`occupied`);if(S(a)&&M(i).some(e=>{let t=m[j(e)];return t?.kind===`bridge`&&(t.axis===`z`?i.x===t.x:i.z===t.z)}))return b(`shore`);if(m[o]={...i,turn:S(a)&&e.districts?me(m,i):t.turn,kind:a,level:1,progress:0},a===`road`){let n=t.road??`street`,r=h.indexOf(i),a=h[r+1]?i:h[r-1]??i,s=h[r+1]??i,c=h.length===1?t.turn%4:s.x>a.x?0:s.x<a.x?2:s.z>a.z?1:3;(e.routes||x)&&(m[o].ports=[]),m[o].round=e.routes||t.round!==!1,m[o].dir=c,m[o].road=n,g+=E[n].cost}else m[o].paid=ne(a,e.legacy,e.steady),g+=m[o].paid}}}let ee=!1;if((e.routes||x)&&a===`road`){function T(e,t){let n=m[j(e)],r=m[j(t)];if(!(!n||!r||A(n)&&A(r)))for(let[e,t]of[[n,r],[r,n]])e.ports&&!e.ports.includes(j(t))&&(m[j(e)]={...e,ports:[...e.ports,j(t)],round:!0},ee=!0)}for(let e=1;e<h.length;e++)T(h[e-1],h[e]);if(!x||t.stroke&&h.length===1)for(let t of/* @__PURE__ */ new Set([0,h.length-1])){let n=h[t];if(e.board[j(n)]||m[j(n)].kind!==`road`)continue;let r=h[t===0?1:t-1];for(let t of M(n)){let i=e.board[j(t)];if(i?.kind!==`road`)continue;let a=t.z===n.z?0:1;(i.spoke||(i.dir??0)%2===a)&&(!r||t.x===2*n.x-r.x&&t.z===2*n.z-r.z)&&T(n,t)}}}if(x&&h.some((e,t)=>t>0&&e.x!==h[t-1].x&&e.z!==h[t-1].z&&!m[j(e)].ports&&!m[j(h[t-1])].ports))return b(`traceSpace`);if(a!==`remove`&&!g&&!ee)return b(`same`);if(a===`road`&&h.length>1){let n=h[0],r=h[1],i=e.board[j(n)];i?.kind===`road`&&!A(n)&&(!e.board[j(r)]||e.routes&&ee)&&(i.ports?.filter(t=>e.board[t]?.kind===`road`).length??M(n).filter(t=>e.board[j(t)]?.kind===`road`).length)<=1&&(m[j(n)]={...m[j(n)],round:e.routes||t.round!==!1,dir:r.x>n.x?0:r.x<n.x?2:r.z>n.z?1:3})}return a===`road`&&rt(m,h.filter(t=>!e.board[j(t)]&&m[j(t)].kind===`road`).map(e=>m[j(e)])),b(g>e.cash?`funds`:``)}let ul=e=>Math.max(e.purchased,ee(e.peak)),dl=e=>y.zones.find(t=>t.size>ul(e));function fl(e,t,n){let r=(e,t)=>J(t).some(n=>M(n).some(n=>{let r=e[j(n)];return r?.kind===`road`&&(t.kind!==`parking`||!D(r.road))}));return Object.values(e).some(i=>(!n||i.owner&&i.owner!==n)&&S(i.kind)&&t[j(i)]?.kind===i.kind&&!r(t,i)&&r(e,i))}function pl(e,t,n){if(e.estates&&n){let{estates:r,...i}=e,a=pr(e,t,n,pl({...i,cash:2**53-1,...sr(e,n,t.at)===`common`?{townWide:!0}:{}},t,n));return a.error?a:a.common>r.purse?{...a,error:`estateFunds`}:a.cost>e.cash?{...a,error:`funds`}:a}let r=ml(e,t,n);if(n&&e.pacts?.some(e=>e.active&&e.kind===`lease`&&e.at&&r.cells.some(t=>j(t)===j(e.at))&&(n!==e.to||r.cells.length!==1||!T(t.type)&&t.type!==`remove`))||e.boulevard&&n&&!on(e,n,r.cells,t.type===`road`&&!t.widen&&!t.lift))return{...r,error:`privateLot`};if(!r.error){if(t.type!==`remove`&&(t.lift||t.alignment)&&fl(e.board,r.board))return{...r,error:`lastRoad`};if(!ft(r.board))return{...r,error:`traceSpace`};let n=fn(e.board);if((n.size||t.lift)&&(!mn(r.board)||t.type===`grade`&&r.cells.some(e=>n.has(j(e)))))return{...r,error:`liftBusy`}}return r}function ml(e,t,n){let r=t=>({cells:t,cost:0,error:`empty`,board:e.board});if(t.batch){if(t.type!==`remove`||!t.batch.length||t.batch.length>24||t.from)return r([]);let i=t.batch.map(t=>s(e.board,t)),a=t=>Number(e.board[j(t)]?.kind===`road`);i.sort((e,t)=>a(e)-a(t));let o=e.board,c=0,l=[];for(let t of i){let a=ll({...e,board:o},{type:`remove`,at:t,turn:0},n);if(a.error)return{...a,cells:i};if(a.cells.some(e=>o[j(e)].owner&&o[j(e)].owner!==n))return r(i);l.push(...a.cells),c+=a.cost,o=a.board}return{cells:l,cost:c,board:o,error:``}}if(!t.from)return ll(e,t,n);let i=j(s(e.board,t.from)),a=e.board[i];if(!a||!S(t.type)||a.kind!==t.type||a.owner&&a.owner!==n)return r([t.at]);if(i===j(t.at))return{...r([t.at]),error:`same`};let o={...e.board};delete o[i];let c=ll({...e,board:o,cash:1/0},t);if(!c.error){let n=c.board[j(t.at)];c.board[j(t.at)]={...n,...w(a.kind)?{family:ei(a,e.seed),arrived:a.arrived}:{},...a.signature?{signature:a.signature}:{},...a.price?{price:a.price}:{},paid:a.paid,owner:a.owner,names:a.names,level:a.level,progress:a.progress}}return{...c,cost:0}}function hl(e,t,n,r){if(t.type===`ward`){let r=au(e,t,n);if(!r)return e;let{patch:i,...a}=r;return{...e,...a,last:{owner:n,ward:i,cost:0,before:e.board}}}if(t.type===`rename`)return it(e,{...t,at:s(e.board,t.at)},n);if(t.type===`expand`){if(!e.legacy){if(!t.side||!lc.includes(t.side))return e;let r=fc(e,t.side);return!r||t.size!==r.size||e.cash<r.price?e:{...e,sides:{...dc(e),[t.side]:r.size},cash:e.cash-r.price,last:{owner:n,before:e.board,cost:r.price,sides:dc(e)}}}let r=dl(e);return!r||r.size!==t.size||e.cash<r.price?e:{...e,purchased:r.size,cash:e.cash-r.price,last:{owner:n,before:e.board,cost:r.price,purchased:e.purchased}}}if(t.type===`day`)return sc(ec(e,r));if(t.type===`rate`)return t.rate===e.rate?e:{...e,rate:t.rate,last:{owner:n,cost:0,before:e.board,rate:e.rate}};if(t.type===`undo`){let t=e.last;if(!t||t.owner!==n||e.cash+t.cost<0)return e;if(t.ward){let n=(e.wards??[]).filter(e=>e.id!==t.ward.id);return t.ward.old&&n.push(t.ward.old),iu(e,n)?{...e,wards:n.sort((e,t)=>e.id-t.id),last:void 0}:e}let r=t.ids?{...e.board}:{...t.before};for(let e of t.ids??[])delete r[e];Object.assign(r,t.before);for(let n in t.before)e.board[n]&&(r[n]={...r[n],level:e.board[n].level,progress:e.board[n].progress,...e.board[n].price?{price:e.board[n].price}:{}});if(t.moved){let[n,i]=t.moved,a=e.board[i];if(!a||!r[n])return e;r[n]={...r[n],level:a.level,progress:a.progress,...a.price?{price:a.price}:{}}}if(t.ids){let i={...e,sides:t.sides??e.sides,purchased:t.purchased??e.purchased},a=/* @__PURE__ */ new Set,o=t.cuts?gc({...e,cuts:t.cuts}):gc(e),s=t.cuts&&e.cuts.at(-1);for(let n of Object.values(r)){let r=J(n);for(let c of r){let r=e.localRates&&c.x===10&&n.kind===`road`&&!n.owner&&Math.abs(c.z)<=116;if(a.has(j(c))||!r&&!A(c)&&!F(i,c)||s?.sculpt&&Math.abs(c.x-s.x)<=2&&Math.abs(c.z-s.z)<=2||t.before[j(n)]&&n.kind!==`bridge`&&v(c.x,c.z,o)?.water)return e;a.add(j(c))}}if(fl(e.board,r,n)||!mn(r)||!ft(r)||t.sides&&!iu(i,e.wards??[])||t.sides&&e.cuts.some(e=>!F(i,e)))return e}return{...e,board:r,last:void 0,cuts:t.cuts??e.cuts,sides:t.sides??e.sides,purchased:t.purchased??e.purchased,rate:t.rate??e.rate,cash:e.cash+t.cost}}let{board:i,cost:a,error:o,common:c}=pl(e,t,n);if(!o&&w(t.type)&&!t.from){let n=i[j(t.at)];n.family=ei(n,(e.seed??0)^Math.imul(e.day,65537)),n.arrived=e.day}return t.type===`grade`&&!o?{...e,cash:e.cash-a,cuts:[...e.cuts,cl(t,gc(e))],last:{owner:n,cost:a,before:e.board,cuts:e.cuts}}:o?e:{...e,board:i,...c&&e.estates?{estates:{...e.estates,purse:e.estates.purse-c}}:{},peak:Math.max(e.peak,ps(i)),cash:e.cash-a,last:{before:e.board,cost:a,owner:n}}}function gl(e,t,n,r){let i=hl(e,t,n,r);if(i===e||e.singleUndo||t.type===`day`)return i;let a=e.history??[];if(t.type===`undo`){let e=a.map(e=>e.owner).lastIndexOf(n),t=a.filter((t,n)=>n!==e);return{...i,history:t,last:t.slice().reverse().find(e=>e.owner===n)}}if(!i.last)return i;let o={},c=/* @__PURE__ */ new Set;for(let t in e.board)e.board[t]!==i.board[t]&&(o[t]=e.board[t],c.add(t));for(let t in i.board)e.board[t]||c.add(t);let l={...i.last,before:o,ids:[...c]};`from`in t&&t.from&&(l.moved=[j(s(e.board,t.from)),j(t.at)]);let u=[],d=/* @__PURE__ */ new Set,f=0;for(let e=a.length-1;e>=0;e--){let t=a[e];if(t.owner===n){if(++f>=20)continue}else(t.ids?.some(e=>c.has(e))||t.sides&&l.sides||t.cuts&&l.cuts||t.purchased&&l.purchased)&&d.add(t.owner);d.has(t.owner)||u.push(t)}return{...i,last:l,history:[...u.reverse(),l]}}Object.keys(y.plants);let _l=[`#117b61`,`#c56235`,`#496ab6`,`#994f88`,`#918029`,`#247786`],eu=e=>{let[t,n]=e.split(`,`).map(Number);return{x:t,z:n}};function tu(e,t){return!!t&&Number.isSafeInteger(t.x)&&Number.isSafeInteger(t.z)&&F(e,t)}function nu(e,t,n){if(!t||!n||!tu(e,t)||!tu(e,n)||(1+Math.abs(t.x-n.x))*(1+Math.abs(t.z-n.z))>4096)return[];let r=[];for(let e=Math.min(t.x,n.x);e<=Math.max(t.x,n.x);e++)for(let i=Math.min(t.z,n.z);i<=Math.max(t.z,n.z);i++)r.push(j({x:e,z:i}));return r}let ru=e=>e.toLocaleLowerCase(`tr`);function iu(e,t){let n=/* @__PURE__ */ new Set,r=/* @__PURE__ */ new Set,i=/* @__PURE__ */ new Set;for(let a of t){if(!a||!Number.isSafeInteger(a.id)||a.id<1||n.has(a.id)||!Number.isInteger(a.color)||!_l[a.color]||!a.name||typeof a.name!=`string`||a.name!==_e(a.name)||a.name.length>24||r.has(ru(a.name))||!Array.isArray(a.cells)||!a.cells.length)return!1;n.add(a.id),r.add(ru(a.name));for(let t of a.cells){if(typeof t!=`string`||i.has(t))return!1;let n=eu(t);if(j(n)!==t||!tu(e,n))return!1;i.add(t)}}return!0}function au(e,t,n){let r=e.wards??[],i=r.find(e=>e.id===t.id),a=e.wardSerial??0,o=_e(t.name??``),s=nu(e,t.a,t.b),c;if(t.mode===`create`){if(t.id!==0||!o)return;c={id:a+1,name:o,cells:s,color:a%_l.length,owner:n}}else{if(!i||i.owner!==n)return;if(t.mode===`rename`){if(!o||o===i.name)return;c={...i,name:o}}else if(t.mode===`add`||t.mode===`trim`){let e=new Set(i.cells);for(let n of s)t.mode===`add`?e.add(n):e.delete(n);if(e.size===i.cells.length)return;c={...i,cells:[...e]}}else if(t.mode!==`delete`)return}let l=r.filter(e=>e!==i);if(c&&l.push(c),l.sort((e,t)=>e.id-t.id),iu(e,l))return{wards:l,wardSerial:i?a:a+1,patch:{id:i?.id??a+1,old:i}}}let ou={x:10,z:0},su=e=>19+e*5,cu=(e,t,n=8)=>{let r=e*2*Math.PI/n;return{x:10+Math.round(t*Math.cos(r)),z:Math.round(t*Math.sin(r))}},lu=Array.from({length:8},(e,t)=>{let n=cu(t+.5,4),r=Math.abs(n.x-ou.x)===4,i=r?n.x:n.x-Math.sign(n.x-ou.x),a=r?n.z-Math.sign(n.z):n.z;return{...n,plot:{x:Math.min(i,n.x),z:Math.min(a,n.z),w:r?1:2,d:r?2:1}}});function uu(e=8){return e===8?lu:Array.from({length:e},(t,n)=>{let r=(n+.5)*2*Math.PI/e,i=Math.cos(r),a=Math.sin(r),o=Math.abs(i)>Math.abs(a),s=10+Math.round(4.17*i-(o?0:.5)),c=Math.round(4.17*a-(o?.5:0));return{x:s,z:c,plot:{x:s,z:c,w:o?1:2,d:o?2:1}}})}let du=(e,t=8)=>Math.floor((Math.atan2(e.z,e.x-10)*t/(2*Math.PI)+t)%t);function fu(e,t,n,r){let i=[];for(let a=-n;a<=n;a++)for(let o=-n;o<=n;o++){let s=Math.hypot(a,o),c={x:10+a,z:o};s>t&&s<=n&&du(c,r.capacity)===e&&!r.board[j(c)]?.spoke&&!(Math.abs(a-2)<=1&&Math.abs(Math.abs(o)-52)<=1)&&i.push(c)}return i}function pu(e,t,n=8){function r(t,n){for(let[r,i]of[[t,n],[n,t]]){let t=e[j(r)];t?.ports?.includes(j(i))||(e[j(r)]={...t??{...r,kind:`road`,road:`street`,turn:0,progress:0,level:1,round:!0,spoke:!0},ports:[...t?.ports??[],j(i)]})}}for(let t=0;t<16;t++){let n=cu(t/2,3);r(n,cu((t+1)/2,3));let i=t*Math.PI/8;e[j(n)]={...e[j(n)],hubRing:!0,trace:{x:10+3*Math.cos(i),z:3*Math.sin(i)}}}for(let i=0;i<n;i++){let a=2*Math.PI*i/n,o=Math.max(Math.abs(Math.cos(a)),Math.abs(Math.sin(a))),s=Math.cos(a)/o,c=Math.sin(a)/o,l=cu(Math.round(i*16/n)/2,3);for(let i=Math.max(Math.abs(l.x-10),Math.abs(l.z))+1;i<=t;i++){let t=10+i*s,a=i*c,o={x:Math.round(t),z:Math.round(a)};r(l,o),n!==8&&Math.abs(s*c)>1e-6&&(e[j(o)]={...e[j(o)],trace:{x:t,z:a}}),l=o}}}function mu(e,t=8,n=!0){if(!Number.isInteger(t)||t<2||t>8)throw Error(`invalid`);let r={};return pu(r,80,t),{...e,board:r,boulevard:!0,radial:!0,capacity:t,cuts:[{...ou,hub:!0,capacity:t,openRivers:n}],sides:{west:12,east:32,north:22,south:22}}}function hu(e,t,n,r){if(!Number.isInteger(n)||n<0||n>=(e.capacity??8)||typeof r!=`string`||e.wards?.some(e=>e.slot===n||e.owner===t))return;let i=uu(e.capacity)[n],a=(e.wardSerial??0)+1,o={id:a,owner:t,slot:n,tier:0,name:_e(r)??``,color:n%_l.length,cells:[...new Set([...J(i),...fu(n,4.5,19,e)].map(j))]},s=[...e.wards??[],o];if(!J(i).some(t=>e.board[j(t)])&&iu(e,s))return{...e,wards:s,wardSerial:a,board:{...e.board,[j(i)]:{...i,kind:`decor`,decor:`fountain`,town:`office`,turn:Math.round(7-(n+.5)*4/(e.capacity??8))%4,level:1,progress:0}}}}function gu(e,t){let n=t.tier,r=t.slot,i=su(n),a=fu(r,i,i+5,e),o=Object.assign(e.cuts.slice(),{seed:e.seed}),s=a.filter(e=>v(e.x,e.z,o)?.water).length,c=250*(n+1),l=Math.round(c*s*.75/a.length),u=cu(r+.5,i+2,e.capacity);return{side:u.x<10?`west`:`east`,tier:n,edge:u.x,z:u.z,cells:a,water:s,discount:l,price:c-l,pass:!1}}function _u(e,t,n){let r={...e.sides};for(let e of n)r.east=Math.max(r.east,e.x+2),r.west=Math.max(r.west,2-e.x),r.south=Math.max(r.south,e.z+2),r.north=Math.max(r.north,2-e.z);let i={...e.board},a=e.wards.map(e=>e.owner===t?{...e,tier:e.tier+1,cells:e.cells.concat(n.map(j))}:e);pu(i,Math.max(...Object.values(r))+60,e.capacity);let o={...e,sides:r,board:i,wards:a};return iu(o,a)?o:void 0}
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
let ed={NODE_CLIENT:!1,NODE_ADMIN:!1,SDK_VERSION:"${JSCORE_VERSION}"},
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
I=function(e,t){if(!e)throw td(t)},td=function(e){return/* @__PURE__ */ Error(`Firebase Database (`+ed.SDK_VERSION+`) INTERNAL ASSERT FAILED: `+e)},
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
nd=function(e){let t=[],n=0;for(let r=0;r<e.length;r++){let i=e.charCodeAt(r);i<128?t[n++]=i:(i<2048?t[n++]=i>>6|192:((i&64512)==55296&&r+1<e.length&&(e.charCodeAt(r+1)&64512)==56320?(i=65536+((i&1023)<<10)+(e.charCodeAt(++r)&1023),t[n++]=i>>18|240,t[n++]=i>>12&63|128):t[n++]=i>>12|224,t[n++]=i>>6&63|128),t[n++]=i&63|128)}return t},rd=function(e){let t=[],n=0,r=0;for(;n<e.length;){let i=e[n++];if(i<128)t[r++]=String.fromCharCode(i);else if(i>191&&i<224){let a=e[n++];t[r++]=String.fromCharCode((i&31)<<6|a&63)}else if(i>239&&i<365){let a=e[n++],o=e[n++],s=e[n++],c=((i&7)<<18|(a&63)<<12|(o&63)<<6|s&63)-65536;t[r++]=String.fromCharCode(55296+(c>>10)),t[r++]=String.fromCharCode(56320+(c&1023))}else{let a=e[n++],o=e[n++];t[r++]=String.fromCharCode((i&15)<<12|(a&63)<<6|o&63)}}return t.join(``)},id={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789`,get ENCODED_VALS(){return this.ENCODED_VALS_BASE+`+/=`},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+`-_.`},HAS_NATIVE_SUPPORT:typeof atob==`function`,encodeByteArray(e,t){if(!Array.isArray(e))throw Error(`encodeByteArray takes an array as a parameter`);this.init_();let n=t?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let t=0;t<e.length;t+=3){let i=e[t],a=t+1<e.length,o=a?e[t+1]:0,s=t+2<e.length,c=s?e[t+2]:0,l=i>>2,u=(i&3)<<4|o>>4,d=(o&15)<<2|c>>6,f=c&63;s||(f=64,a||(d=64)),r.push(n[l],n[u],n[d],n[f])}return r.join(``)},encodeString(e,t){return this.HAS_NATIVE_SUPPORT&&!t?btoa(e):this.encodeByteArray(nd(e),t)},decodeString(e,t){return this.HAS_NATIVE_SUPPORT&&!t?atob(e):rd(this.decodeStringToByteArray(e,t))},decodeStringToByteArray(e,t){this.init_();let n=t?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let t=0;t<e.length;){let i=n[e.charAt(t++)],a=t<e.length?n[e.charAt(t)]:0;++t;let o=t<e.length?n[e.charAt(t)]:64;++t;let s=t<e.length?n[e.charAt(t)]:64;if(++t,i==null||a==null||o==null||s==null)throw new ad;let c=i<<2|a>>4;if(r.push(c),o!==64){let e=a<<4&240|o>>2;if(r.push(e),s!==64){let e=o<<6&192|s;r.push(e)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let e=0;e<this.ENCODED_VALS.length;e++)this.byteToCharMap_[e]=this.ENCODED_VALS.charAt(e),this.charToByteMap_[this.byteToCharMap_[e]]=e,this.byteToCharMapWebSafe_[e]=this.ENCODED_VALS_WEBSAFE.charAt(e),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[e]]=e,e>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(e)]=e,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(e)]=e)}}};var ad=class extends Error{constructor(){super(...arguments),this.name=`DecodeBase64StringError`}};let od=function(e){let t=nd(e);return id.encodeByteArray(t,!0)},sd=function(e){return od(e).replace(/\./g,``)},cd=function(e){try{return id.decodeString(e,!0)}catch(e){console.error(`base64Decode failed: `,e)}return null};
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function ld(e){return ud(void 0,e)}function ud(e,t){if(!(t instanceof Object))return t;switch(t.constructor){case Date:return new Date(t.getTime());case Object:e===void 0&&(e={});break;case Array:e=[];break;default:return t}for(let n in t)t.hasOwnProperty(n)&&dd(n)&&(e[n]=ud(e[n],t[n]));return e}function dd(e){return e!==`__proto__`}
/**
* @license
* Copyright 2022 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2022 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var fd=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,n)=>{t?this.reject(t):this.resolve(n),typeof e==`function`&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,n))}}};
/**
* @license
* Copyright 2025 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2021 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function pd(){return typeof navigator<`u`&&typeof navigator.userAgent==`string`?navigator.userAgent:``}function md(){return typeof window<`u`&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(pd())}function hd(){return typeof navigator==`object`&&navigator.product===`ReactNative`}function gd(){return ed.NODE_CLIENT===!0||ed.NODE_ADMIN===!0}function _d(){try{return typeof indexedDB==`object`}catch{return!1}}function ef(){return new Promise((e,t)=>{try{let n=!0,r=`validate-browser-context-for-indexeddb-analytics-module`,i=self.indexedDB.open(r);i.onsuccess=()=>{i.result.close(),n||self.indexedDB.deleteDatabase(r),e(!0)},i.onupgradeneeded=()=>{n=!1},i.onerror=()=>{t(i.error?.message||``)}}catch(e){t(e)}})}
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var tf=class e extends Error{constructor(t,n,r){super(n),this.code=t,this.customData=r,this.name=`FirebaseError`,Object.setPrototypeOf(this,e.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,nf.prototype.create)}},nf=class{constructor(e,t,n){this.service=e,this.serviceName=t,this.errors=n}create(e,...t){let n=t[0]||{},r=`${this.service}/${e}`,i=this.errors[e],a=i?rf(i,n):`Error`;return new tf(r,`${this.serviceName}: ${a} (${r}).`,n)}};function rf(e,t){return e.replace(af,(e,n)=>{let r=t[n];return r==null?`<${n}?>`:String(r)})}let af=/\{\$([^}]+)}/g;
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function of(e){return JSON.parse(e)}function L(e){return JSON.stringify(e)}
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
let sf=function(e){let t={},n={},r={},i=``;try{let a=e.split(`.`);t=of(cd(a[0])||``),n=of(cd(a[1])||``),i=a[2],r=n.d||{},delete n.d}catch{}return{header:t,claims:n,data:r,signature:i}},cf=function(e){let t=sf(e).claims;return!!t&&typeof t==`object`&&t.hasOwnProperty(`iat`)},lf=function(e){let t=sf(e).claims;return typeof t==`object`&&t.admin===!0};
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function uf(e,t){return Object.prototype.hasOwnProperty.call(e,t)}function df(e,t){if(Object.prototype.hasOwnProperty.call(e,t))return e[t]}function ff(e){for(let t in e)if(Object.prototype.hasOwnProperty.call(e,t))return!1;return!0}function pf(e,t,n){let r={};for(let i in e)Object.prototype.hasOwnProperty.call(e,i)&&(r[i]=t.call(n,e[i],i,e));return r}
/**
* @license
* Copyright 2022 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function mf(e){let t=[];for(let[n,r]of Object.entries(e))Array.isArray(r)?r.forEach(e=>{t.push(encodeURIComponent(n)+`=`+encodeURIComponent(e))}):t.push(encodeURIComponent(n)+`=`+encodeURIComponent(r));return t.length?`&`+t.join(`&`):``}
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var hf=class{constructor(){this.chain_=[],this.buf_=[],this.W_=[],this.pad_=[],this.inbuf_=0,this.total_=0,this.blockSize=64,this.pad_[0]=128;for(let e=1;e<this.blockSize;++e)this.pad_[e]=0;this.reset()}reset(){this.chain_[0]=0x67452301,this.chain_[1]=0xefcdab89,this.chain_[2]=0x98badcfe,this.chain_[3]=271733878,this.chain_[4]=0xc3d2e1f0,this.inbuf_=0,this.total_=0}compress_(e,t){t||=0;let n=this.W_;if(typeof e==`string`)for(let r=0;r<16;r++)n[r]=e.charCodeAt(t)<<24|e.charCodeAt(t+1)<<16|e.charCodeAt(t+2)<<8|e.charCodeAt(t+3),t+=4;else for(let r=0;r<16;r++)n[r]=e[t]<<24|e[t+1]<<16|e[t+2]<<8|e[t+3],t+=4;for(let e=16;e<80;e++){let t=n[e-3]^n[e-8]^n[e-14]^n[e-16];n[e]=t<<1|t>>>31}let r=this.chain_[0],i=this.chain_[1],a=this.chain_[2],o=this.chain_[3],s=this.chain_[4],c,l;for(let e=0;e<80;e++){e<40?e<20?(c=o^i&(a^o),l=0x5a827999):(c=i^a^o,l=0x6ed9eba1):e<60?(c=i&a|o&(i|a),l=0x8f1bbcdc):(c=i^a^o,l=0xca62c1d6);let t=(r<<5|r>>>27)+c+s+l+n[e]|0;s=o,o=a,a=i<<30|i>>>2,i=r,r=t}this.chain_[0]=this.chain_[0]+r|0,this.chain_[1]=this.chain_[1]+i|0,this.chain_[2]=this.chain_[2]+a|0,this.chain_[3]=this.chain_[3]+o|0,this.chain_[4]=this.chain_[4]+s|0}update(e,t){if(e==null)return;t===void 0&&(t=e.length);let n=t-this.blockSize,r=0,i=this.buf_,a=this.inbuf_;for(;r<t;){if(a===0)for(;r<=n;)this.compress_(e,r),r+=this.blockSize;if(typeof e==`string`){for(;r<t;)if(i[a]=e.charCodeAt(r),++a,++r,a===this.blockSize){this.compress_(i),a=0;break}}else for(;r<t;)if(i[a]=e[r],++a,++r,a===this.blockSize){this.compress_(i),a=0;break}}this.inbuf_=a,this.total_+=t}digest(){let e=[],t=this.total_*8;this.inbuf_<56?this.update(this.pad_,56-this.inbuf_):this.update(this.pad_,this.blockSize-(this.inbuf_-56));for(let e=this.blockSize-1;e>=56;e--)this.buf_[e]=t&255,t/=256;this.compress_(this.buf_);let n=0;for(let t=0;t<5;t++)for(let r=24;r>=0;r-=8)e[n]=this.chain_[t]>>r&255,++n;return e}};
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function gf(e,t){return`${e} failed: ${t} argument `}
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
let _f=function(e){let t=[],n=0;for(let r=0;r<e.length;r++){let i=e.charCodeAt(r);if(i>=55296&&i<=56319){let t=i-55296;r++,I(r<e.length,`Surrogate pair missing trail surrogate.`);let n=e.charCodeAt(r)-56320;i=65536+(t<<10)+n}i<128?t[n++]=i:(i<2048?t[n++]=i>>6|192:(i<65536?t[n++]=i>>12|224:(t[n++]=i>>18|240,t[n++]=i>>12&63|128),t[n++]=i>>6&63|128),t[n++]=i&63|128)}return t},ep=function(e){let t=0;for(let n=0;n<e.length;n++){let r=e.charCodeAt(n);r<128?t++:r<2048?t+=2:r>=55296&&r<=56319?(t+=4,n++):t+=3}return t};
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2021 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function tp(e){return e&&e._delegate?e._delegate:e}var np=class{constructor(e,t,n){this.name=e,this.instanceFactory=t,this.type=n,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode=`LAZY`,this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
let rp=[];var R;(function(e){e[e.DEBUG=0]=`DEBUG`,e[e.VERBOSE=1]=`VERBOSE`,e[e.INFO=2]=`INFO`,e[e.WARN=3]=`WARN`,e[e.ERROR=4]=`ERROR`,e[e.SILENT=5]=`SILENT`})(R||={});let ip={debug:R.DEBUG,verbose:R.VERBOSE,info:R.INFO,warn:R.WARN,error:R.ERROR,silent:R.SILENT},ap=R.INFO,op={[R.DEBUG]:`log`,[R.VERBOSE]:`log`,[R.INFO]:`info`,[R.WARN]:`warn`,[R.ERROR]:`error`},sp=(e,t,...n)=>{if(t<e.logLevel)return;let r=(/* @__PURE__ */ new Date()).toISOString(),i=op[t];if(i)console[i](`[${r}]  ${e.name}:`,...n);else throw Error(`Attempted to log a message with an invalid logType (value: ${t})`)};var e=class{constructor(e){this.name=e,this._logLevel=ap,this._logHandler=sp,this._userLogHandler=null,rp.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in R))throw TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e==`string`?ip[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!=`function`)throw TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,R.DEBUG,...e),this._logHandler(this,R.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,R.VERBOSE,...e),this._logHandler(this,R.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,R.INFO,...e),this._logHandler(this,R.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,R.WARN,...e),this._logHandler(this,R.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,R.ERROR,...e),this._logHandler(this,R.ERROR,...e)}};let lp=(e,t)=>t.some(t=>e instanceof t),up,dp;function fp(){return up||=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction]}function pp(){return dp||=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey]}let mp=/* @__PURE__ */ new WeakMap,hp=/* @__PURE__ */ new WeakMap,gp=/* @__PURE__ */ new WeakMap,_p=/* @__PURE__ */ new WeakMap,em=/* @__PURE__ */ new WeakMap;function tm(e){let t=new Promise((t,n)=>{let r=()=>{e.removeEventListener(`success`,i),e.removeEventListener(`error`,a)},i=()=>{t(om(e.result)),r()},a=()=>{n(e.error),r()};e.addEventListener(`success`,i),e.addEventListener(`error`,a)});return t.then(t=>{t instanceof IDBCursor&&mp.set(t,e)}).catch(()=>{}),em.set(t,e),t}function nm(e){if(hp.has(e))return;let t=new Promise((t,n)=>{let r=()=>{e.removeEventListener(`complete`,i),e.removeEventListener(`error`,a),e.removeEventListener(`abort`,a)},i=()=>{t(),r()},a=()=>{n(e.error||new DOMException(`AbortError`,`AbortError`)),r()};e.addEventListener(`complete`,i),e.addEventListener(`error`,a),e.addEventListener(`abort`,a)});hp.set(e,t)}let rm={get(e,t,n){if(e instanceof IDBTransaction){if(t===`done`)return hp.get(e);if(t===`objectStoreNames`)return e.objectStoreNames||gp.get(e);if(t===`store`)return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return om(e[t])},set(e,t,n){return e[t]=n,!0},has(e,t){return e instanceof IDBTransaction&&(t===`done`||t===`store`)||t in e}};function im(e){return e===IDBDatabase.prototype.transaction&&!(`objectStoreNames`in IDBTransaction.prototype)?function(t,...n){let r=e.call(sm(this),t,...n);return gp.set(r,t.sort?t.sort():[t]),om(r)}:pp().includes(e)?function(...t){return e.apply(sm(this),t),om(mp.get(this))}:function(...t){return om(e.apply(sm(this),t))}}function am(e){return typeof e==`function`?im(e):(e instanceof IDBTransaction&&nm(e),lp(e,fp())?new Proxy(e,rm):e)}function om(e){if(e instanceof IDBRequest)return tm(e);if(_p.has(e))return _p.get(e);let t=am(e);return t!==e&&(_p.set(e,t),em.set(t,e)),t}let sm=e=>em.get(e);function cm(e,t,{blocked:n,upgrade:r,blocking:i,terminated:a}={}){let o=indexedDB.open(e,t),s=om(o);return r&&o.addEventListener(`upgradeneeded`,e=>{r(om(o.result),e.oldVersion,e.newVersion,om(o.transaction),e)}),n&&o.addEventListener(`blocked`,e=>n(e.oldVersion,e.newVersion,e)),s.then(e=>{a&&e.addEventListener(`close`,()=>a()),i&&e.addEventListener(`versionchange`,e=>i(e.oldVersion,e.newVersion,e))}).catch(()=>{}),s}let lm=[`get`,`getKey`,`getAll`,`getAllKeys`,`count`],um=[`put`,`add`,`delete`,`clear`],dm=/* @__PURE__ */ new Map;function fm(e,t){if(!(e instanceof IDBDatabase&&!(t in e)&&typeof t==`string`))return;if(dm.get(t))return dm.get(t);let n=t.replace(/FromIndex$/,``),r=t!==n,i=um.includes(n);if(!(n in(r?IDBIndex:IDBObjectStore).prototype)||!(i||lm.includes(n)))return;let a=async function(e,...t){let a=this.transaction(e,i?`readwrite`:`readonly`),o=a.store;return r&&(o=o.index(t.shift())),(await Promise.all([o[n](...t),i&&a.done]))[0]};return dm.set(t,a),a}(function(e){rm=e(rm)})(e=>({...e,get:(t,n,r)=>fm(t,n)||e.get(t,n,r),has:(t,n)=>!!fm(t,n)||e.has(t,n)}));
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var pm=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(e=>{if(mm(e)){let t=e.getImmediate();return`${t.library}/${t.version}`}return null}).filter(e=>e).join(` `)}};function mm(e){return e.getComponent()?.type===`VERSION`}let hm=`@firebase/app`,gm=`0.13.2`,
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
_m=new e(`@firebase/app`),
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
eh={[hm]:`fire-core`,"@firebase/app-compat":`fire-core-compat`,"@firebase/analytics":`fire-analytics`,"@firebase/analytics-compat":`fire-analytics-compat`,"@firebase/app-check":`fire-app-check`,"@firebase/app-check-compat":`fire-app-check-compat`,"@firebase/auth":`fire-auth`,"@firebase/auth-compat":`fire-auth-compat`,"@firebase/database":`fire-rtdb`,"@firebase/data-connect":`fire-data-connect`,"@firebase/database-compat":`fire-rtdb-compat`,"@firebase/functions":`fire-fn`,"@firebase/functions-compat":`fire-fn-compat`,"@firebase/installations":`fire-iid`,"@firebase/installations-compat":`fire-iid-compat`,"@firebase/messaging":`fire-fcm`,"@firebase/messaging-compat":`fire-fcm-compat`,"@firebase/performance":`fire-perf`,"@firebase/performance-compat":`fire-perf-compat`,"@firebase/remote-config":`fire-rc`,"@firebase/remote-config-compat":`fire-rc-compat`,"@firebase/storage":`fire-gcs`,"@firebase/storage-compat":`fire-gcs-compat`,"@firebase/firestore":`fire-fst`,"@firebase/firestore-compat":`fire-fst-compat`,"@firebase/ai":`fire-vertex`,"fire-js":`fire-js`,firebase:`fire-js-all`},
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
th=/* @__PURE__ */ new Map,nh=/* @__PURE__ */ new Map,rh=/* @__PURE__ */ new Map;function ih(e,t){try{e.container.addComponent(t)}catch(n){_m.debug(`Component ${t.name} failed to register with FirebaseApp ${e.name}`,n)}}function ah(e){let t=e.name;if(rh.has(t))return _m.debug(`There were multiple attempts to register component ${t}.`),!1;rh.set(t,e);for(let t of th.values())ih(t,e);for(let t of nh.values())ih(t,e);return!0}function oh(e){return e!=null&&e.settings!==void 0}
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
let sh=new nf(`app`,`Firebase`,{"no-app":`No Firebase App '{$appName}' has been created - call initializeApp() first`,"bad-app-name":`Illegal App name: '{$appName}'`,"duplicate-app":`Firebase App named '{$appName}' already exists with different options or config`,"app-deleted":`Firebase App named '{$appName}' already deleted`,"server-app-deleted":`Firebase Server App has been deleted`,"no-options":`Need to provide options, when not being deployed to hosting via source.`,"invalid-app-argument":`firebase.{$appName}() takes either no argument or a Firebase App instance.`,"invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":`Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.`,"idb-get":`Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.`,"idb-set":`Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.`,"idb-delete":`Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.`,"finalization-registry-not-supported":`FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.`,"invalid-server-app-environment":`FirebaseServerApp is not for use in browser environments.`});
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2023 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function ch(e,t,n){let r=eh[e]??e;n&&(r+=`-${n}`);let i=r.match(/\s|\//),a=t.match(/\s|\//);if(i||a){let e=[`Unable to register library "${r}" with version "${t}":`];i&&e.push(`library name "${r}" contains illegal characters (whitespace or "/")`),i&&a&&e.push(`and`),a&&e.push(`version name "${t}" contains illegal characters (whitespace or "/")`),_m.warn(e.join(` `))}else ah(new np(`${r}-version`,()=>({library:r,version:t}),`VERSION`))}
/**
* @license
* Copyright 2021 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
let lh=`firebase-heartbeat-store`,uh=null;function dh(){return uh||=cm(`firebase-heartbeat-database`,1,{upgrade:(e,t)=>{if(t===0)try{e.createObjectStore(lh)}catch(e){console.warn(e)}}}).catch(e=>{throw sh.create(`idb-open`,{originalErrorMessage:e.message})})}async function fh(e){try{let t=(await dh()).transaction(lh),n=await t.objectStore(lh).get(mh(e));return await t.done,n}catch(e){if(e instanceof tf)_m.warn(e.message);else{let t=sh.create(`idb-get`,{originalErrorMessage:e?.message});_m.warn(t.message)}}}async function ph(e,t){try{let n=(await dh()).transaction(lh,`readwrite`);await n.objectStore(lh).put(t,mh(e)),await n.done}catch(e){if(e instanceof tf)_m.warn(e.message);else{let t=sh.create(`idb-set`,{originalErrorMessage:e?.message});_m.warn(t.message)}}}function mh(e){return`${e.name}!${e.options.appId}`}
/**
* @license
* Copyright 2021 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var hh=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider(`app`).getImmediate();this._storage=new eg(t),this._heartbeatsCachePromise=this._storage.read().then(e=>(this._heartbeatsCache=e,e))}async triggerHeartbeat(){try{let e=this.container.getProvider(`platform-logger`).getImmediate().getPlatformInfoString(),t=gh();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===t||this._heartbeatsCache.heartbeats.some(e=>e.date===t))return;if(this._heartbeatsCache.heartbeats.push({date:t,agent:e}),this._heartbeatsCache.heartbeats.length>30){let e=ng(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(e,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){_m.warn(e)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return``;let e=gh(),{heartbeatsToSend:t,unsentEntries:n}=_h(this._heartbeatsCache.heartbeats),r=sd(JSON.stringify({version:2,heartbeats:t}));return this._heartbeatsCache.lastSentHeartbeatDate=e,n.length>0?(this._heartbeatsCache.heartbeats=n,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),r}catch(e){return _m.warn(e),``}}};function gh(){return(/* @__PURE__ */ new Date()).toISOString().substring(0,10)}function _h(e,t=1024){let n=[],r=e.slice();for(let i of e){let e=n.find(e=>e.agent===i.agent);if(!e){if(n.push({agent:i.agent,dates:[i.date]}),tg(n)>t){n.pop();break}}else if(e.dates.push(i.date),tg(n)>t){e.dates.pop();break}r=r.slice(1)}return{heartbeatsToSend:n,unsentEntries:r}}var eg=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return _d()?ef().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let e=await fh(this.app);return e?.heartbeats?e:{heartbeats:[]}}return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){let t=await this.read();return ph(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??t.lastSentHeartbeatDate,heartbeats:e.heartbeats})}}async add(e){if(await this._canUseIndexedDBPromise){let t=await this.read();return ph(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??t.lastSentHeartbeatDate,heartbeats:[...t.heartbeats,...e.heartbeats]})}}};function tg(e){return sd(JSON.stringify({version:2,heartbeats:e})).length}function ng(e){if(e.length===0)return-1;let t=0,n=e[0].date;for(let r=1;r<e.length;r++)e[r].date<n&&(n=e[r].date,t=r);return t}
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
(function(e){ah(new np(`platform-logger`,e=>new pm(e),`PRIVATE`)),ah(new np(`heartbeat`,e=>new hh(e),`PRIVATE`)),ch(hm,gm,e),ch(hm,gm,`esm2017`),ch(`fire-js`,``)})(``);let rg=`@firebase/database`,ig=`1.0.20`,
/**
* @license
* Copyright 2019 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
ag=``;function og(e){ag=e}
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var sg=class{constructor(e){this.domStorage_=e,this.prefix_=`firebase:`}set(e,t){t==null?this.domStorage_.removeItem(this.prefixedName_(e)):this.domStorage_.setItem(this.prefixedName_(e),L(t))}get(e){let t=this.domStorage_.getItem(this.prefixedName_(e));return t==null?null:of(t)}remove(e){this.domStorage_.removeItem(this.prefixedName_(e))}prefixedName_(e){return this.prefix_+e}toString(){return this.domStorage_.toString()}},
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
cg=class{constructor(){this.cache_={},this.isInMemoryStorage=!0}set(e,t){t==null?delete this.cache_[e]:this.cache_[e]=t}get(e){return uf(this.cache_,e)?this.cache_[e]:null}remove(e){delete this.cache_[e]}};
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
let t=function(e){try{if(typeof window<`u`&&window[e]!==void 0){let t=window[e];return t.setItem(`firebase:sentinel`,`cache`),t.removeItem(`firebase:sentinel`),new sg(t)}}catch{}return new cg},ug=t(`localStorage`),dg=t(`sessionStorage`),
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
fg=new e(`@firebase/database`),pg=(function(){let e=1;return function(){return e++}})(),mg=function(e){let t=_f(e),n=new hf;n.update(t);let r=n.digest();return id.encodeByteArray(r)},hg=function(...e){let t=``;for(let n=0;n<e.length;n++){let r=e[n];Array.isArray(r)||r&&typeof r==`object`&&typeof r.length==`number`?t+=hg.apply(null,r):t+=typeof r==`object`?L(r):r,t+=` `}return t},gg=null,_g=!0,e_=function(e,t){I(!t||e===!0||e===!1,`Can't turn on custom loggers persistently.`),e===!0?(fg.logLevel=R.VERBOSE,gg=fg.log.bind(fg),t&&dg.set(`logging_enabled`,!0)):typeof e==`function`?gg=e:(gg=null,dg.remove(`logging_enabled`))},z=function(...e){if(_g===!0&&(_g=!1,gg===null&&dg.get(`logging_enabled`)===!0&&e_(!0)),gg){let t=hg.apply(null,e);gg(t)}},t_=function(e){return function(...t){z(e,...t)}},n_=function(...e){let t=`FIREBASE INTERNAL ERROR: `+hg(...e);fg.error(t)},r_=function(...e){let t=`FIREBASE FATAL ERROR: ${hg(...e)}`;throw fg.error(t),Error(t)},B=function(...e){let t=`FIREBASE WARNING: `+hg(...e);fg.warn(t)},i_=function(){typeof window<`u`&&window.location&&window.location.protocol&&window.location.protocol.indexOf(`https:`)!==-1&&B(`Insecure Firebase access from a secure page. Please use https in calls to new Firebase().`)},a_=function(e){return typeof e==`number`&&(e!==e||e===1/0||e===-1/0)},o_=function(e){if(gd()||document.readyState===`complete`)e();else{let t=!1,n=function(){document.body?t||(t=!0,e()):setTimeout(n,10)};document.addEventListener?(document.addEventListener(`DOMContentLoaded`,n,!1),window.addEventListener(`load`,n,!1)):document.attachEvent&&(document.attachEvent(`onreadystatechange`,()=>{document.readyState===`complete`&&n()}),window.attachEvent(`onload`,n))}},s_=`[MIN_NAME]`,c_=`[MAX_NAME]`,l_=function(e,t){if(e===t)return 0;if(e===s_||t===c_)return-1;if(t===s_||e===c_)return 1;{let n=t1(e),r=t1(t);return n===null?r===null&&e<t?-1:1:r===null?-1:n-r===0?e.length-t.length:n-r}},u_=function(e,t){return e===t?0:e<t?-1:1},d_=function(e,t){if(t&&e in t)return t[e];throw Error(`Missing required key (`+e+`) in object: `+L(t))},f_=function(e){if(typeof e!=`object`||!e)return L(e);let t=[];for(let n in e)t.push(n);t.sort();let n=`{`;for(let r=0;r<t.length;r++)r!==0&&(n+=`,`),n+=L(t[r]),n+=`:`,n+=f_(e[t[r]]);return n+=`}`},p_=function(e,t){let n=e.length;if(n<=t)return[e];let r=[];for(let i=0;i<n;i+=t)i+t>n?r.push(e.substring(i,n)):r.push(e.substring(i,i+t));return r};function m_(e,t){for(let n in e)e.hasOwnProperty(n)&&t(n,e[n])}let h_=function(e){I(!a_(e),`Invalid JSON number`);let t,n,r,i,a;e===0?(r=n=0,t=+(1/e==-1/0)):(t=e<0,(e=Math.abs(e))>=2**-1022?(i=Math.min(Math.floor(Math.log(e)/Math.LN2),1023),n=i+1023,r=Math.round(e*2**(52-i)-2**52)):(n=0,r=Math.round(e/2**-1074)));let o=[];for(a=52;a;--a)o.push(r%2?1:0),r=Math.floor(r/2);for(a=11;a;--a)o.push(n%2?1:0),n=Math.floor(n/2);o.push(+!!t),o.reverse();let s=o.join(``),c=``;for(a=0;a<64;a+=8){let e=parseInt(s.substr(a,8),2).toString(16);e.length===1&&(e=`0`+e),c+=e}return c.toLowerCase()},g_=function(){return!!(typeof window==`object`&&window.chrome&&window.chrome.extension&&!/^chrome/.test(window.location.href))},__=function(){return typeof Windows==`object`&&typeof Windows.UI==`object`},e1=/* @__PURE__ */ RegExp(`^-?(0*)\\d{1,10}$`),t1=function(e){if(e1.test(e)){let t=Number(e);if(t>=-0x80000000&&t<=0x7fffffff)return t}return null},n1=function(e){try{e()}catch(e){setTimeout(()=>{let t=e.stack||``;throw B(`Exception was thrown by user callback.`,t),e},0)}},r1=function(){return(typeof window==`object`&&window.navigator&&window.navigator.userAgent||``).search(/googlebot|google webmaster tools|bingbot|yahoo! slurp|baiduspider|yandexbot|duckduckbot/i)>=0},i1=function(e,t){let n=setTimeout(e,t);return typeof n==`number`&&typeof Deno<`u`&&Deno.unrefTimer?Deno.unrefTimer(n):typeof n==`object`&&n.unref&&n.unref(),n};
/**
* @license
* Copyright 2021 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var a1=class{constructor(e,t){this.appCheckProvider=t,this.appName=e.name,oh(e)&&e.settings.appCheckToken&&(this.serverAppAppCheckToken=e.settings.appCheckToken),this.appCheck=t?.getImmediate({optional:!0}),this.appCheck||t?.get().then(e=>this.appCheck=e)}getToken(e){if(this.serverAppAppCheckToken){if(e)throw Error("Attempted reuse of `FirebaseServerApp.appCheckToken` after previous usage failed.");return Promise.resolve({token:this.serverAppAppCheckToken})}return this.appCheck?this.appCheck.getToken(e):new Promise((t,n)=>{setTimeout(()=>{this.appCheck?this.getToken(e).then(t,n):t(null)},0)})}addTokenChangeListener(e){var t;(t=this.appCheckProvider)==null||t.get().then(t=>t.addTokenListener(e))}notifyForInvalidToken(){B(`Provided AppCheck credentials for the app named "${this.appName}" are invalid. This usually indicates your app was not initialized correctly.`)}},
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
o1=class{constructor(e,t,n){this.appName_=e,this.firebaseOptions_=t,this.authProvider_=n,this.auth_=null,this.auth_=n.getImmediate({optional:!0}),this.auth_||n.onInit(e=>this.auth_=e)}getToken(e){return this.auth_?this.auth_.getToken(e).catch(e=>e&&e.code===`auth/token-not-initialized`?(z(`Got auth/token-not-initialized error.  Treating as null token.`),null):Promise.reject(e)):new Promise((t,n)=>{setTimeout(()=>{this.auth_?this.getToken(e).then(t,n):t(null)},0)})}addTokenChangeListener(e){this.auth_?this.auth_.addAuthTokenListener(e):this.authProvider_.get().then(t=>t.addAuthTokenListener(e))}removeTokenChangeListener(e){this.authProvider_.get().then(t=>t.removeAuthTokenListener(e))}notifyForInvalidToken(){let e=`Provided authentication credentials for the app named "`+this.appName_+`" are invalid. This usually indicates your app was not initialized correctly. `;`credential`in this.firebaseOptions_?e+=`Make sure the "credential" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.`:`serviceAccount`in this.firebaseOptions_?e+=`Make sure the "serviceAccount" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.`:e+=`Make sure the "apiKey" and "databaseURL" properties provided to initializeApp() match the values provided for your app at https://console.firebase.google.com/.`,B(e)}},s1=class{constructor(e){this.accessToken=e}getToken(e){return Promise.resolve({accessToken:this.accessToken})}addTokenChangeListener(e){e(this.accessToken)}removeTokenChangeListener(e){}notifyForInvalidToken(){}};s1.OWNER=`owner`;
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
let c1=/(console\.firebase|firebase-console-\w+\.corp|firebase\.corp)\.google\.com/,l1=`websocket`,u1=`long_polling`;
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var d1=class{constructor(e,t,n,r,i=!1,a=``,o=!1,s=!1,c=null){this.secure=t,this.namespace=n,this.webSocketOnly=r,this.nodeAdmin=i,this.persistenceKey=a,this.includeNamespaceInQueryParams=o,this.isUsingEmulator=s,this.emulatorOptions=c,this._host=e.toLowerCase(),this._domain=this._host.substr(this._host.indexOf(`.`)+1),this.internalHost=ug.get(`host:`+e)||this._host}isCacheableHost(){return this.internalHost.substr(0,2)===`s-`}isCustomHost(){return this._domain!==`firebaseio.com`&&this._domain!==`firebaseio-demo.com`}get host(){return this._host}set host(e){e!==this.internalHost&&(this.internalHost=e,this.isCacheableHost()&&ug.set(`host:`+this._host,this.internalHost))}toString(){let e=this.toURLString();return this.persistenceKey&&(e+=`<`+this.persistenceKey+`>`),e}toURLString(){let e=this.secure?`https://`:`http://`,t=this.includeNamespaceInQueryParams?`?ns=${this.namespace}`:``;return`${e}${this.host}/${t}`}};function f1(e){return e.host!==e.internalHost||e.isCustomHost()||e.includeNamespaceInQueryParams}function p1(e,t,n){I(typeof t==`string`,`typeof type must == string`),I(typeof n==`object`,`typeof params must == object`);let r;if(t===l1)r=(e.secure?`wss://`:`ws://`)+e.internalHost+`/.ws?`;else if(t===u1)r=(e.secure?`https://`:`http://`)+e.internalHost+`/.lp?`;else throw Error(`Unknown connection type: `+t);f1(e)&&(n.ns=e.namespace);let i=[];return m_(n,(e,t)=>{i.push(e+`=`+t)}),r+i.join(`&`)}
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var m1=class{constructor(){this.counters_={}}incrementCounter(e,t=1){uf(this.counters_,e)||(this.counters_[e]=0),this.counters_[e]+=t}get(){return ld(this.counters_)}};
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
let h1={},g1={};function _1(e){let t=e.toString();return h1[t]||(h1[t]=new m1),h1[t]}function e0(e,t){let n=e.toString();return g1[n]||(g1[n]=t()),g1[n]}
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var t0=class{constructor(e){this.onMessage_=e,this.pendingResponses=[],this.currentResponseNum=0,this.closeAfterResponse=-1,this.onClose=null}closeAfter(e,t){this.closeAfterResponse=e,this.onClose=t,this.closeAfterResponse<this.currentResponseNum&&(this.onClose(),this.onClose=null)}handleResponse(e,t){for(this.pendingResponses[e]=t;this.pendingResponses[this.currentResponseNum];){let e=this.pendingResponses[this.currentResponseNum];delete this.pendingResponses[this.currentResponseNum];for(let t=0;t<e.length;++t)e[t]&&n1(()=>{this.onMessage_(e[t])});if(this.currentResponseNum===this.closeAfterResponse){this.onClose&&=(this.onClose(),null);break}this.currentResponseNum++}}};
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
let n0=`start`;var r0=class e{constructor(e,t,n,r,i,a,o){this.connId=e,this.repoInfo=t,this.applicationId=n,this.appCheckToken=r,this.authToken=i,this.transportSessionId=a,this.lastSessionId=o,this.bytesSent=0,this.bytesReceived=0,this.everConnected_=!1,this.log_=t_(e),this.stats_=_1(t),this.urlFn=e=>(this.appCheckToken&&(e.ac=this.appCheckToken),p1(t,u1,e))}open(e,t){this.curSegmentNum=0,this.onDisconnect_=t,this.myPacketOrderer=new t0(e),this.isClosed_=!1,this.connectTimeoutTimer_=setTimeout(()=>{this.log_(`Timed out trying to connect.`),this.onClosed_(),this.connectTimeoutTimer_=null},3e4),o_(()=>{if(this.isClosed_)return;this.scriptTagHolder=new i0((...e)=>{let[t,n,r,i,a]=e;if(this.incrementIncomingBytes_(e),this.scriptTagHolder){if(this.connectTimeoutTimer_&&=(clearTimeout(this.connectTimeoutTimer_),null),this.everConnected_=!0,t===n0)this.id=n,this.password=r;else if(t===`close`)n?(this.scriptTagHolder.sendNewPolls=!1,this.myPacketOrderer.closeAfter(n,()=>{this.onClosed_()})):this.onClosed_();else throw Error(`Unrecognized command received: `+t)}},(...e)=>{let[t,n]=e;this.incrementIncomingBytes_(e),this.myPacketOrderer.handleResponse(t,n)},()=>{this.onClosed_()},this.urlFn);let e={};e[n0]=`t`,e.ser=Math.floor(Math.random()*1e8),this.scriptTagHolder.uniqueCallbackIdentifier&&(e.cb=this.scriptTagHolder.uniqueCallbackIdentifier),e.v=`5`,this.transportSessionId&&(e.s=this.transportSessionId),this.lastSessionId&&(e.ls=this.lastSessionId),this.applicationId&&(e.p=this.applicationId),this.appCheckToken&&(e.ac=this.appCheckToken),typeof location<`u`&&location.hostname&&c1.test(location.hostname)&&(e.r=`f`);let t=this.urlFn(e);this.log_(`Connecting via long-poll to `+t),this.scriptTagHolder.addTag(t,()=>{})})}start(){this.scriptTagHolder.startLongPoll(this.id,this.password),this.addDisconnectPingFrame(this.id,this.password)}static forceAllow(){e.forceAllow_=!0}static forceDisallow(){e.forceDisallow_=!0}static isAvailable(){return gd()?!1:e.forceAllow_?!0:!e.forceDisallow_&&typeof document<`u`&&document.createElement!=null&&!g_()&&!__()}markConnectionHealthy(){}shutdown_(){this.isClosed_=!0,this.scriptTagHolder&&=(this.scriptTagHolder.close(),null),this.myDisconnFrame&&=(document.body.removeChild(this.myDisconnFrame),null),this.connectTimeoutTimer_&&=(clearTimeout(this.connectTimeoutTimer_),null)}onClosed_(){this.isClosed_||(this.log_(`Longpoll is closing itself`),this.shutdown_(),this.onDisconnect_&&=(this.onDisconnect_(this.everConnected_),null))}close(){this.isClosed_||(this.log_(`Longpoll is being closed.`),this.shutdown_())}send(e){let t=L(e);this.bytesSent+=t.length,this.stats_.incrementCounter(`bytes_sent`,t.length);let n=od(t),r=p_(n,1840);for(let e=0;e<r.length;e++)this.scriptTagHolder.enqueueSegment(this.curSegmentNum,r.length,r[e]),this.curSegmentNum++}addDisconnectPingFrame(e,t){if(gd())return;this.myDisconnFrame=document.createElement(`iframe`);let n={};n.dframe=`t`,n.id=e,n.pw=t,this.myDisconnFrame.src=this.urlFn(n),this.myDisconnFrame.style.display=`none`,document.body.appendChild(this.myDisconnFrame)}incrementIncomingBytes_(e){let t=L(e).length;this.bytesReceived+=t,this.stats_.incrementCounter(`bytes_received`,t)}},i0=class e{constructor(t,n,r,i){if(this.onDisconnect=r,this.urlFn=i,this.outstandingRequests=/* @__PURE__ */ new Set,this.pendingSegs=[],this.currentSerial=Math.floor(Math.random()*1e8),this.sendNewPolls=!0,gd())this.commandCB=t,this.onMessageCB=n;else{this.uniqueCallbackIdentifier=pg(),window[`pLPCommand`+this.uniqueCallbackIdentifier]=t,window[`pRTLPCB`+this.uniqueCallbackIdentifier]=n,this.myIFrame=e.createIFrame_();let r=``;this.myIFrame.src&&this.myIFrame.src.substr(0,11)===`javascript:`&&(r=`<script>document.domain="`+document.domain+`";<\/script>`);let i=`<html><body>`+r+`</body></html>`;try{this.myIFrame.doc.open(),this.myIFrame.doc.write(i),this.myIFrame.doc.close()}catch(e){z(`frame writing exception`),e.stack&&z(e.stack),z(e)}}}static createIFrame_(){let e=document.createElement(`iframe`);if(e.style.display=`none`,document.body){document.body.appendChild(e);try{e.contentWindow.document||z(`No IE domain setting required`)}catch{e.src=`javascript:void((function(){document.open();document.domain='`+document.domain+`';document.close();})())`}}else throw`Document body has not initialized. Wait to initialize Firebase until after the document is ready.`;return e.contentDocument?e.doc=e.contentDocument:e.contentWindow?e.doc=e.contentWindow.document:e.document&&(e.doc=e.document),e}close(){this.alive=!1,this.myIFrame&&(this.myIFrame.doc.body.textContent=``,setTimeout(()=>{this.myIFrame!==null&&(document.body.removeChild(this.myIFrame),this.myIFrame=null)},0));let e=this.onDisconnect;e&&(this.onDisconnect=null,e())}startLongPoll(e,t){for(this.myID=e,this.myPW=t,this.alive=!0;this.newRequest_(););}newRequest_(){if(this.alive&&this.sendNewPolls&&this.outstandingRequests.size<(this.pendingSegs.length>0?2:1)){this.currentSerial++;let e={};e.id=this.myID,e.pw=this.myPW,e.ser=this.currentSerial;let t=this.urlFn(e),n=``,r=0;for(;this.pendingSegs.length>0&&this.pendingSegs[0].d.length+30+n.length<=1870;){let e=this.pendingSegs.shift();n=n+`&seg`+r+`=`+e.seg+`&ts`+r+`=`+e.ts+`&d`+r+`=`+e.d,r++}return t+=n,this.addLongPollTag_(t,this.currentSerial),!0}return!1}enqueueSegment(e,t,n){this.pendingSegs.push({seg:e,ts:t,d:n}),this.alive&&this.newRequest_()}addLongPollTag_(e,t){this.outstandingRequests.add(t);let n=()=>{this.outstandingRequests.delete(t),this.newRequest_()},r=setTimeout(n,25e3);this.addTag(e,()=>{clearTimeout(r),n()})}addTag(e,t){gd()?this.doNodeLongPoll(e,t):setTimeout(()=>{try{if(!this.sendNewPolls)return;let n=this.myIFrame.doc.createElement(`script`);n.type=`text/javascript`,n.async=!0,n.src=e,n.onload=n.onreadystatechange=function(){let e=n.readyState;e&&e!==`loaded`&&e!==`complete`||(n.onload=n.onreadystatechange=null,n.parentNode&&n.parentNode.removeChild(n),t())},n.onerror=()=>{z(`Long-poll script failed to load: `+e),this.sendNewPolls=!1,this.close()},this.myIFrame.doc.body.appendChild(n)}catch{}},1)}};
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
let a0=null;typeof MozWebSocket<`u`?a0=MozWebSocket:typeof WebSocket<`u`&&(a0=WebSocket);var o0=class e{constructor(t,n,r,i,a,o,s){this.connId=t,this.applicationId=r,this.appCheckToken=i,this.authToken=a,this.keepaliveTimer=null,this.frames=null,this.totalFrames=0,this.bytesSent=0,this.bytesReceived=0,this.log_=t_(this.connId),this.stats_=_1(n),this.connURL=e.connectionURL_(n,o,s,i,r),this.nodeAdmin=n.nodeAdmin}static connectionURL_(e,t,n,r,i){let a={};return a.v=`5`,!gd()&&typeof location<`u`&&location.hostname&&c1.test(location.hostname)&&(a.r=`f`),t&&(a.s=t),n&&(a.ls=n),r&&(a.ac=r),i&&(a.p=i),p1(e,l1,a)}open(e,t){this.onDisconnect=t,this.onMessage=e,this.log_(`Websocket connecting to `+this.connURL),this.everConnected_=!1,ug.set(`previous_websocket_failure`,!0);try{let e;if(gd()){let t=this.nodeAdmin?`AdminNode`:`Node`;e={headers:{"User-Agent":`Firebase/5/${ag}/${process.platform}/${t}`,"X-Firebase-GMPID":this.applicationId||``}},this.authToken&&(e.headers.Authorization=`Bearer ${this.authToken}`),this.appCheckToken&&(e.headers[`X-Firebase-AppCheck`]=this.appCheckToken);let n={},r=this.connURL.indexOf(`wss://`)===0?n.HTTPS_PROXY||n.https_proxy:n.HTTP_PROXY||n.http_proxy;r&&(e.proxy={origin:r})}this.mySock=new a0(this.connURL,[],e)}catch(e){this.log_(`Error instantiating WebSocket.`);let t=e.message||e.data;t&&this.log_(t),this.onClosed_();return}this.mySock.onopen=()=>{this.log_(`Websocket connected.`),this.everConnected_=!0},this.mySock.onclose=()=>{this.log_(`Websocket connection was disconnected.`),this.mySock=null,this.onClosed_()},this.mySock.onmessage=e=>{this.handleIncomingFrame(e)},this.mySock.onerror=e=>{this.log_(`WebSocket error.  Closing connection.`);let t=e.message||e.data;t&&this.log_(t),this.onClosed_()}}start(){}static forceDisallow(){e.forceDisallow_=!0}static isAvailable(){let t=!1;if(typeof navigator<`u`&&navigator.userAgent){let e=navigator.userAgent.match(/Android ([0-9]{0,}\.[0-9]{0,})/);e&&e.length>1&&parseFloat(e[1])<4.4&&(t=!0)}return!t&&a0!==null&&!e.forceDisallow_}static previouslyFailed(){return ug.isInMemoryStorage||ug.get(`previous_websocket_failure`)===!0}markConnectionHealthy(){ug.remove(`previous_websocket_failure`)}appendFrame_(e){if(this.frames.push(e),this.frames.length===this.totalFrames){let e=this.frames.join(``);this.frames=null;let t=of(e);this.onMessage(t)}}handleNewFrameCount_(e){this.totalFrames=e,this.frames=[]}extractFrameCount_(e){if(I(this.frames===null,`We already have a frame buffer`),e.length<=6){let t=Number(e);if(!isNaN(t))return this.handleNewFrameCount_(t),null}return this.handleNewFrameCount_(1),e}handleIncomingFrame(e){if(this.mySock===null)return;let t=e.data;if(this.bytesReceived+=t.length,this.stats_.incrementCounter(`bytes_received`,t.length),this.resetKeepAlive(),this.frames!==null)this.appendFrame_(t);else{let e=this.extractFrameCount_(t);e!==null&&this.appendFrame_(e)}}send(e){this.resetKeepAlive();let t=L(e);this.bytesSent+=t.length,this.stats_.incrementCounter(`bytes_sent`,t.length);let n=p_(t,16384);n.length>1&&this.sendString_(String(n.length));for(let e=0;e<n.length;e++)this.sendString_(n[e])}shutdown_(){this.isClosed_=!0,this.keepaliveTimer&&=(clearInterval(this.keepaliveTimer),null),this.mySock&&=(this.mySock.close(),null)}onClosed_(){this.isClosed_||(this.log_(`WebSocket is closing itself`),this.shutdown_(),this.onDisconnect&&=(this.onDisconnect(this.everConnected_),null))}close(){this.isClosed_||(this.log_(`WebSocket is being closed`),this.shutdown_())}resetKeepAlive(){clearInterval(this.keepaliveTimer),this.keepaliveTimer=setInterval(()=>{this.mySock&&this.sendString_(`0`),this.resetKeepAlive()},45e3)}sendString_(e){try{this.mySock.send(e)}catch(e){this.log_(`Exception thrown from WebSocket.send():`,e.message||e.data,`Closing connection.`),setTimeout(this.onClosed_.bind(this),0)}}};o0.responsesRequiredToBeHealthy=2,o0.healthyTimeout=3e4;
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var s0=class e{static get ALL_TRANSPORTS(){return[r0,o0]}static get IS_TRANSPORT_INITIALIZED(){return this.globalTransportInitialized_}constructor(e){this.initTransports_(e)}initTransports_(t){let n=o0&&o0.isAvailable(),r=n&&!o0.previouslyFailed();if(t.webSocketOnly&&(n||B(`wss:// URL used, but browser isn't known to support websockets.  Trying anyway.`),r=!0),r)this.transports_=[o0];else{let t=this.transports_=[];for(let n of e.ALL_TRANSPORTS)n&&n.isAvailable()&&t.push(n);e.globalTransportInitialized_=!0}}initialTransport(){if(this.transports_.length>0)return this.transports_[0];throw Error(`No transports available`)}upgradeTransport(){return this.transports_.length>1?this.transports_[1]:null}};s0.globalTransportInitialized_=!1;
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var c0=class{constructor(e,t,n,r,i,a,o,s,c,l){this.id=e,this.repoInfo_=t,this.applicationId_=n,this.appCheckToken_=r,this.authToken_=i,this.onMessage_=a,this.onReady_=o,this.onDisconnect_=s,this.onKill_=c,this.lastSessionId=l,this.connectionCount=0,this.pendingDataMessages=[],this.state_=0,this.log_=t_(`c:`+this.id+`:`),this.transportManager_=new s0(t),this.log_(`Connection created`),this.start_()}start_(){let e=this.transportManager_.initialTransport();this.conn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,null,this.lastSessionId),this.primaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;let t=this.connReceiver_(this.conn_),n=this.disconnReceiver_(this.conn_);this.tx_=this.conn_,this.rx_=this.conn_,this.secondaryConn_=null,this.isHealthy_=!1,setTimeout(()=>{this.conn_&&this.conn_.open(t,n)},0);let r=e.healthyTimeout||0;r>0&&(this.healthyTimeout_=i1(()=>{this.healthyTimeout_=null,this.isHealthy_||(this.conn_&&this.conn_.bytesReceived>102400?(this.log_(`Connection exceeded healthy timeout but has received `+this.conn_.bytesReceived+` bytes.  Marking connection healthy.`),this.isHealthy_=!0,this.conn_.markConnectionHealthy()):this.conn_&&this.conn_.bytesSent>10240?this.log_(`Connection exceeded healthy timeout but has sent `+this.conn_.bytesSent+` bytes.  Leaving connection alive.`):(this.log_(`Closing unhealthy connection after timeout.`),this.close()))},Math.floor(r)))}nextTransportId_(){return`c:`+this.id+`:`+this.connectionCount++}disconnReceiver_(e){return t=>{e===this.conn_?this.onConnectionLost_(t):e===this.secondaryConn_?(this.log_(`Secondary connection lost.`),this.onSecondaryConnectionLost_()):this.log_(`closing an old connection`)}}connReceiver_(e){return t=>{this.state_!==2&&(e===this.rx_?this.onPrimaryMessageReceived_(t):e===this.secondaryConn_?this.onSecondaryMessageReceived_(t):this.log_(`message on old connection`))}}sendRequest(e){let t={t:`d`,d:e};this.sendData_(t)}tryCleanupConnection(){this.tx_===this.secondaryConn_&&this.rx_===this.secondaryConn_&&(this.log_(`cleaning up and promoting a connection: `+this.secondaryConn_.connId),this.conn_=this.secondaryConn_,this.secondaryConn_=null)}onSecondaryControl_(e){if(`t`in e){let t=e.t;t===`a`?this.upgradeIfSecondaryHealthy_():t===`r`?(this.log_(`Got a reset on secondary, closing it`),this.secondaryConn_.close(),(this.tx_===this.secondaryConn_||this.rx_===this.secondaryConn_)&&this.close()):t===`o`&&(this.log_(`got pong on secondary.`),this.secondaryResponsesRequired_--,this.upgradeIfSecondaryHealthy_())}}onSecondaryMessageReceived_(e){let t=d_(`t`,e),n=d_(`d`,e);if(t===`c`)this.onSecondaryControl_(n);else if(t===`d`)this.pendingDataMessages.push(n);else throw Error(`Unknown protocol layer: `+t)}upgradeIfSecondaryHealthy_(){this.secondaryResponsesRequired_<=0?(this.log_(`Secondary connection is healthy.`),this.isHealthy_=!0,this.secondaryConn_.markConnectionHealthy(),this.proceedWithUpgrade_()):(this.log_(`sending ping on secondary.`),this.secondaryConn_.send({t:`c`,d:{t:`p`,d:{}}}))}proceedWithUpgrade_(){this.secondaryConn_.start(),this.log_(`sending client ack on secondary`),this.secondaryConn_.send({t:`c`,d:{t:`a`,d:{}}}),this.log_(`Ending transmission on primary`),this.conn_.send({t:`c`,d:{t:`n`,d:{}}}),this.tx_=this.secondaryConn_,this.tryCleanupConnection()}onPrimaryMessageReceived_(e){let t=d_(`t`,e),n=d_(`d`,e);t===`c`?this.onControl_(n):t===`d`&&this.onDataMessage_(n)}onDataMessage_(e){this.onPrimaryResponse_(),this.onMessage_(e)}onPrimaryResponse_(){this.isHealthy_||(this.primaryResponsesRequired_--,this.primaryResponsesRequired_<=0&&(this.log_(`Primary connection is healthy.`),this.isHealthy_=!0,this.conn_.markConnectionHealthy()))}onControl_(e){let t=d_(`t`,e);if(`d`in e){let n=e.d;if(t===`h`){let e=Object.assign({},n);this.repoInfo_.isUsingEmulator&&(e.h=this.repoInfo_.host),this.onHandshake_(e)}else if(t===`n`){this.log_(`recvd end transmission on primary`),this.rx_=this.secondaryConn_;for(let e=0;e<this.pendingDataMessages.length;++e)this.onDataMessage_(this.pendingDataMessages[e]);this.pendingDataMessages=[],this.tryCleanupConnection()}else t===`s`?this.onConnectionShutdown_(n):t===`r`?this.onReset_(n):t===`e`?n_(`Server Error: `+n):t===`o`?(this.log_(`got pong on primary.`),this.onPrimaryResponse_(),this.sendPingOnPrimaryIfNecessary_()):n_(`Unknown control packet command: `+t)}}onHandshake_(e){let t=e.ts,n=e.v,r=e.h;this.sessionId=e.s,this.repoInfo_.host=r,this.state_===0&&(this.conn_.start(),this.onConnectionEstablished_(this.conn_,t),n!==`5`&&B(`Protocol version mismatch detected`),this.tryStartUpgrade_())}tryStartUpgrade_(){let e=this.transportManager_.upgradeTransport();e&&this.startUpgrade_(e)}startUpgrade_(e){this.secondaryConn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,this.sessionId),this.secondaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;let t=this.connReceiver_(this.secondaryConn_),n=this.disconnReceiver_(this.secondaryConn_);this.secondaryConn_.open(t,n),i1(()=>{this.secondaryConn_&&(this.log_(`Timed out trying to upgrade.`),this.secondaryConn_.close())},6e4)}onReset_(e){this.log_(`Reset packet received.  New host: `+e),this.repoInfo_.host=e,this.state_===1?this.close():(this.closeConnections_(),this.start_())}onConnectionEstablished_(e,t){this.log_(`Realtime connection established.`),this.conn_=e,this.state_=1,this.onReady_&&=(this.onReady_(t,this.sessionId),null),this.primaryResponsesRequired_===0?(this.log_(`Primary connection is healthy.`),this.isHealthy_=!0):i1(()=>{this.sendPingOnPrimaryIfNecessary_()},5e3)}sendPingOnPrimaryIfNecessary_(){!this.isHealthy_&&this.state_===1&&(this.log_(`sending ping on primary.`),this.sendData_({t:`c`,d:{t:`p`,d:{}}}))}onSecondaryConnectionLost_(){let e=this.secondaryConn_;this.secondaryConn_=null,(this.tx_===e||this.rx_===e)&&this.close()}onConnectionLost_(e){this.conn_=null,!e&&this.state_===0?(this.log_(`Realtime connection failed.`),this.repoInfo_.isCacheableHost()&&(ug.remove(`host:`+this.repoInfo_.host),this.repoInfo_.internalHost=this.repoInfo_.host)):this.state_===1&&this.log_(`Realtime connection lost.`),this.close()}onConnectionShutdown_(e){this.log_(`Connection shutdown command received. Shutting down...`),this.onKill_&&=(this.onKill_(e),null),this.onDisconnect_=null,this.close()}sendData_(e){if(this.state_!==1)throw`Connection is not connected`;this.tx_.send(e)}close(){this.state_!==2&&(this.log_(`Closing realtime connection.`),this.state_=2,this.closeConnections_(),this.onDisconnect_&&=(this.onDisconnect_(),null))}closeConnections_(){this.log_(`Shutting down all connections`),this.conn_&&=(this.conn_.close(),null),this.secondaryConn_&&=(this.secondaryConn_.close(),null),this.healthyTimeout_&&=(clearTimeout(this.healthyTimeout_),null)}},
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
l0=class{put(e,t,n,r){}merge(e,t,n,r){}refreshAuthToken(e){}refreshAppCheckToken(e){}onDisconnectPut(e,t,n){}onDisconnectMerge(e,t,n){}onDisconnectCancel(e,t){}reportStats(e){}},
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
u0=class{constructor(e){this.allowedEvents_=e,this.listeners_={},I(Array.isArray(e)&&e.length>0,`Requires a non-empty array`)}trigger(e,...t){if(Array.isArray(this.listeners_[e])){let n=[...this.listeners_[e]];for(let e=0;e<n.length;e++)n[e].callback.apply(n[e].context,t)}}on(e,t,n){this.validateEventType_(e),this.listeners_[e]=this.listeners_[e]||[],this.listeners_[e].push({callback:t,context:n});let r=this.getInitialEvent(e);r&&t.apply(n,r)}off(e,t,n){this.validateEventType_(e);let r=this.listeners_[e]||[];for(let e=0;e<r.length;e++)if(r[e].callback===t&&(!n||n===r[e].context)){r.splice(e,1);return}}validateEventType_(e){I(this.allowedEvents_.find(t=>t===e),`Unknown event: `+e)}},
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
d0=class e extends u0{static getInstance(){return new e}constructor(){super([`online`]),this.online_=!0,typeof window<`u`&&window.addEventListener!==void 0&&!md()&&(window.addEventListener(`online`,()=>{this.online_||(this.online_=!0,this.trigger(`online`,!0))},!1),window.addEventListener(`offline`,()=>{this.online_&&(this.online_=!1,this.trigger(`online`,!1))},!1))}getInitialEvent(e){return I(e===`online`,`Unknown event type: `+e),[this.online_]}currentlyOnline(){return this.online_}},V=class{constructor(e,t){if(t===void 0){this.pieces_=e.split(`/`);let t=0;for(let e=0;e<this.pieces_.length;e++)this.pieces_[e].length>0&&(this.pieces_[t]=this.pieces_[e],t++);this.pieces_.length=t,this.pieceNum_=0}else this.pieces_=e,this.pieceNum_=t}toString(){let e=``;for(let t=this.pieceNum_;t<this.pieces_.length;t++)this.pieces_[t]!==``&&(e+=`/`+this.pieces_[t]);return e||`/`}};
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function H(){return new V(``)}function U(e){return e.pieceNum_>=e.pieces_.length?null:e.pieces_[e.pieceNum_]}function f0(e){return e.pieces_.length-e.pieceNum_}function W(e){let t=e.pieceNum_;return t<e.pieces_.length&&t++,new V(e.pieces_,t)}function p0(e){return e.pieceNum_<e.pieces_.length?e.pieces_[e.pieces_.length-1]:null}function m0(e){let t=``;for(let n=e.pieceNum_;n<e.pieces_.length;n++)e.pieces_[n]!==``&&(t+=`/`+encodeURIComponent(String(e.pieces_[n])));return t||`/`}function h0(e,t=0){return e.pieces_.slice(e.pieceNum_+t)}function g0(e){if(e.pieceNum_>=e.pieces_.length)return null;let t=[];for(let n=e.pieceNum_;n<e.pieces_.length-1;n++)t.push(e.pieces_[n]);return new V(t,0)}function G(e,t){let n=[];for(let t=e.pieceNum_;t<e.pieces_.length;t++)n.push(e.pieces_[t]);if(t instanceof V)for(let e=t.pieceNum_;e<t.pieces_.length;e++)n.push(t.pieces_[e]);else{let e=t.split(`/`);for(let t=0;t<e.length;t++)e[t].length>0&&n.push(e[t])}return new V(n,0)}function K(e){return e.pieceNum_>=e.pieces_.length}function _0(e,t){let n=U(e),r=U(t);if(n===null)return t;if(n===r)return _0(W(e),W(t));throw Error(`INTERNAL ERROR: innerPath (`+t+`) is not within outerPath (`+e+`)`)}function ev(e,t){if(f0(e)!==f0(t))return!1;for(let n=e.pieceNum_,r=t.pieceNum_;n<=e.pieces_.length;n++,r++)if(e.pieces_[n]!==t.pieces_[r])return!1;return!0}function tv(e,t){let n=e.pieceNum_,r=t.pieceNum_;if(f0(e)>f0(t))return!1;for(;n<e.pieces_.length;){if(e.pieces_[n]!==t.pieces_[r])return!1;++n,++r}return!0}var nv=class{constructor(e,t){this.errorPrefix_=t,this.parts_=h0(e,0),this.byteLength_=Math.max(1,this.parts_.length);for(let e=0;e<this.parts_.length;e++)this.byteLength_+=ep(this.parts_[e]);av(this)}};function rv(e,t){e.parts_.length>0&&(e.byteLength_+=1),e.parts_.push(t),e.byteLength_+=ep(t),av(e)}function iv(e){let t=e.parts_.pop();e.byteLength_-=ep(t),e.parts_.length>0&&--e.byteLength_}function av(e){if(e.byteLength_>768)throw Error(e.errorPrefix_+`has a key path longer than 768 bytes (`+e.byteLength_+`).`);if(e.parts_.length>32)throw Error(e.errorPrefix_+`path specified exceeds the maximum depth that can be written (32) or object contains a cycle `+ov(e))}function ov(e){return e.parts_.length===0?``:`in property '`+e.parts_.join(`.`)+`'`}
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var sv=class e extends u0{static getInstance(){return new e}constructor(){super([`visible`]);let e,t;typeof document<`u`&&document.addEventListener!==void 0&&(document.hidden===void 0?document.mozHidden===void 0?document.msHidden===void 0?document.webkitHidden!==void 0&&(t=`webkitvisibilitychange`,e=`webkitHidden`):(t=`msvisibilitychange`,e=`msHidden`):(t=`mozvisibilitychange`,e=`mozHidden`):(t=`visibilitychange`,e=`hidden`)),this.visible_=!0,t&&document.addEventListener(t,()=>{let t=!document[e];t!==this.visible_&&(this.visible_=t,this.trigger(`visible`,t))},!1)}getInitialEvent(e){return I(e===`visible`,`Unknown event type: `+e),[this.visible_]}},cv=class e extends l0{constructor(t,n,r,i,a,o,s,c){if(super(),this.repoInfo_=t,this.applicationId_=n,this.onDataUpdate_=r,this.onConnectStatus_=i,this.onServerInfoUpdate_=a,this.authTokenProvider_=o,this.appCheckTokenProvider_=s,this.authOverride_=c,this.id=e.nextPersistentConnectionId_++,this.log_=t_(`p:`+this.id+`:`),this.interruptReasons_={},this.listens=/* @__PURE__ */ new Map,this.outstandingPuts_=[],this.outstandingGets_=[],this.outstandingPutCount_=0,this.outstandingGetCount_=0,this.onDisconnectRequestQueue_=[],this.connected_=!1,this.reconnectDelay_=1e3,this.maxReconnectDelay_=3e5,this.securityDebugCallback_=null,this.lastSessionId=null,this.establishConnectionTimer_=null,this.visible_=!1,this.requestCBHash_={},this.requestNumber_=0,this.realtime_=null,this.authToken_=null,this.appCheckToken_=null,this.forceTokenRefresh_=!1,this.invalidAuthTokenCount_=0,this.invalidAppCheckTokenCount_=0,this.firstConnection_=!0,this.lastConnectionAttemptTime_=null,this.lastConnectionEstablishedTime_=null,c&&!gd())throw Error(`Auth override specified in options, but not supported on non Node.js platforms`);sv.getInstance().on(`visible`,this.onVisible_,this),t.host.indexOf(`fblocal`)===-1&&d0.getInstance().on(`online`,this.onOnline_,this)}sendRequest(e,t,n){let r=++this.requestNumber_,i={r,a:e,b:t};this.log_(L(i)),I(this.connected_,`sendRequest call when we're not connected not allowed.`),this.realtime_.sendRequest(i),n&&(this.requestCBHash_[r]=n)}get(e){this.initConnection_();let t=new fd,n={action:`g`,request:{p:e._path.toString(),q:e._queryObject},onComplete:e=>{let n=e.d;e.s===`ok`?t.resolve(n):t.reject(n)}};this.outstandingGets_.push(n),this.outstandingGetCount_++;let r=this.outstandingGets_.length-1;return this.connected_&&this.sendGet_(r),t.promise}listen(e,t,n,r){this.initConnection_();let i=e._queryIdentifier,a=e._path.toString();this.log_(`Listen called for `+a+` `+i),this.listens.has(a)||this.listens.set(a,/* @__PURE__ */ new Map),I(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),`listen() called for non-default but complete query`),I(!this.listens.get(a).has(i),`listen() called twice for same path/queryId.`);let o={onComplete:r,hashFn:t,query:e,tag:n};this.listens.get(a).set(i,o),this.connected_&&this.sendListen_(o)}sendGet_(e){let t=this.outstandingGets_[e];this.sendRequest(`g`,t.request,n=>{delete this.outstandingGets_[e],this.outstandingGetCount_--,this.outstandingGetCount_===0&&(this.outstandingGets_=[]),t.onComplete&&t.onComplete(n)})}sendListen_(t){let n=t.query,r=n._path.toString(),i=n._queryIdentifier;this.log_(`Listen on `+r+` for `+i);let a={p:r};t.tag&&(a.q=n._queryObject,a.t=t.tag),a.h=t.hashFn(),this.sendRequest(`q`,a,a=>{let o=a.d,s=a.s;e.warnOnListenWarnings_(o,n),(this.listens.get(r)&&this.listens.get(r).get(i))===t&&(this.log_(`listen response`,a),s!==`ok`&&this.removeListen_(r,i),t.onComplete&&t.onComplete(s,o))})}static warnOnListenWarnings_(e,t){if(e&&typeof e==`object`&&uf(e,`w`)){let n=df(e,`w`);if(Array.isArray(n)&&~n.indexOf(`no_index`)){let e=`".indexOn": "`+t._queryParams.getIndex().toString()+`"`,n=t._path.toString();B(`Using an unspecified index. Your data will be downloaded and filtered on the client. Consider adding ${e} at ${n} to your security rules for better performance.`)}}}refreshAuthToken(e){this.authToken_=e,this.log_(`Auth token refreshed`),this.authToken_?this.tryAuth():this.connected_&&this.sendRequest(`unauth`,{},()=>{}),this.reduceReconnectDelayIfAdminCredential_(e)}reduceReconnectDelayIfAdminCredential_(e){(e&&e.length===40||lf(e))&&(this.log_(`Admin auth credential detected.  Reducing max reconnect time.`),this.maxReconnectDelay_=3e4)}refreshAppCheckToken(e){this.appCheckToken_=e,this.log_(`App check token refreshed`),this.appCheckToken_?this.tryAppCheck():this.connected_&&this.sendRequest(`unappeck`,{},()=>{})}tryAuth(){if(this.connected_&&this.authToken_){let e=this.authToken_,t=cf(e)?`auth`:`gauth`,n={cred:e};this.authOverride_===null?n.noauth=!0:typeof this.authOverride_==`object`&&(n.authvar=this.authOverride_),this.sendRequest(t,n,t=>{let n=t.s,r=t.d||`error`;this.authToken_===e&&(n===`ok`?this.invalidAuthTokenCount_=0:this.onAuthRevoked_(n,r))})}}tryAppCheck(){this.connected_&&this.appCheckToken_&&this.sendRequest(`appcheck`,{token:this.appCheckToken_},e=>{let t=e.s,n=e.d||`error`;t===`ok`?this.invalidAppCheckTokenCount_=0:this.onAppCheckRevoked_(t,n)})}unlisten(e,t){let n=e._path.toString(),r=e._queryIdentifier;this.log_(`Unlisten called for `+n+` `+r),I(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),`unlisten() called for non-default but complete query`),this.removeListen_(n,r)&&this.connected_&&this.sendUnlisten_(n,r,e._queryObject,t)}sendUnlisten_(e,t,n,r){this.log_(`Unlisten on `+e+` for `+t);let i={p:e};r&&(i.q=n,i.t=r),this.sendRequest(`n`,i)}onDisconnectPut(e,t,n){this.initConnection_(),this.connected_?this.sendOnDisconnect_(`o`,e,t,n):this.onDisconnectRequestQueue_.push({pathString:e,action:`o`,data:t,onComplete:n})}onDisconnectMerge(e,t,n){this.initConnection_(),this.connected_?this.sendOnDisconnect_(`om`,e,t,n):this.onDisconnectRequestQueue_.push({pathString:e,action:`om`,data:t,onComplete:n})}onDisconnectCancel(e,t){this.initConnection_(),this.connected_?this.sendOnDisconnect_(`oc`,e,null,t):this.onDisconnectRequestQueue_.push({pathString:e,action:`oc`,data:null,onComplete:t})}sendOnDisconnect_(e,t,n,r){let i={p:t,d:n};this.log_(`onDisconnect `+e,i),this.sendRequest(e,i,e=>{r&&setTimeout(()=>{r(e.s,e.d)},0)})}put(e,t,n,r){this.putInternal(`p`,e,t,n,r)}merge(e,t,n,r){this.putInternal(`m`,e,t,n,r)}putInternal(e,t,n,r,i){this.initConnection_();let a={p:t,d:n};i!==void 0&&(a.h=i),this.outstandingPuts_.push({action:e,request:a,onComplete:r}),this.outstandingPutCount_++;let o=this.outstandingPuts_.length-1;this.connected_?this.sendPut_(o):this.log_(`Buffering put: `+t)}sendPut_(e){let t=this.outstandingPuts_[e].action,n=this.outstandingPuts_[e].request,r=this.outstandingPuts_[e].onComplete;this.outstandingPuts_[e].queued=this.connected_,this.sendRequest(t,n,n=>{this.log_(t+` response`,n),delete this.outstandingPuts_[e],this.outstandingPutCount_--,this.outstandingPutCount_===0&&(this.outstandingPuts_=[]),r&&r(n.s,n.d)})}reportStats(e){if(this.connected_){let t={c:e};this.log_(`reportStats`,t),this.sendRequest(`s`,t,e=>{if(e.s!==`ok`){let t=e.d;this.log_(`reportStats`,`Error sending stats: `+t)}})}}onDataMessage_(e){if(`r`in e){this.log_(`from server: `+L(e));let t=e.r,n=this.requestCBHash_[t];n&&(delete this.requestCBHash_[t],n(e.b))}else if(`error`in e)throw`A server-side error has occurred: `+e.error;else`a`in e&&this.onDataPush_(e.a,e.b)}onDataPush_(e,t){this.log_(`handleServerMessage`,e,t),e===`d`?this.onDataUpdate_(t.p,t.d,!1,t.t):e===`m`?this.onDataUpdate_(t.p,t.d,!0,t.t):e===`c`?this.onListenRevoked_(t.p,t.q):e===`ac`?this.onAuthRevoked_(t.s,t.d):e===`apc`?this.onAppCheckRevoked_(t.s,t.d):e===`sd`?this.onSecurityDebugPacket_(t):n_(`Unrecognized action received from server: `+L(e)+`
Are you using the latest client?`)}onReady_(e,t){this.log_(`connection ready`),this.connected_=!0,this.lastConnectionEstablishedTime_=(/* @__PURE__ */ new Date()).getTime(),this.handleTimestamp_(e),this.lastSessionId=t,this.firstConnection_&&this.sendConnectStats_(),this.restoreState_(),this.firstConnection_=!1,this.onConnectStatus_(!0)}scheduleConnect_(e){I(!this.realtime_,`Scheduling a connect when we're already connected/ing?`),this.establishConnectionTimer_&&clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=setTimeout(()=>{this.establishConnectionTimer_=null,this.establishConnection_()},Math.floor(e))}initConnection_(){!this.realtime_&&this.firstConnection_&&this.scheduleConnect_(0)}onVisible_(e){e&&!this.visible_&&this.reconnectDelay_===this.maxReconnectDelay_&&(this.log_(`Window became visible.  Reducing delay.`),this.reconnectDelay_=1e3,this.realtime_||this.scheduleConnect_(0)),this.visible_=e}onOnline_(e){e?(this.log_(`Browser went online.`),this.reconnectDelay_=1e3,this.realtime_||this.scheduleConnect_(0)):(this.log_(`Browser went offline.  Killing connection.`),this.realtime_&&this.realtime_.close())}onRealtimeDisconnect_(){if(this.log_(`data client disconnected`),this.connected_=!1,this.realtime_=null,this.cancelSentTransactions_(),this.requestCBHash_={},this.shouldReconnect_()){this.visible_?this.lastConnectionEstablishedTime_&&=((/* @__PURE__ */ new Date()).getTime()-this.lastConnectionEstablishedTime_>3e4&&(this.reconnectDelay_=1e3),null):(this.log_(`Window isn't visible.  Delaying reconnect.`),this.reconnectDelay_=this.maxReconnectDelay_,this.lastConnectionAttemptTime_=(/* @__PURE__ */ new Date()).getTime());let e=Math.max(0,(/* @__PURE__ */ new Date()).getTime()-this.lastConnectionAttemptTime_),t=Math.max(0,this.reconnectDelay_-e);t=Math.random()*t,this.log_(`Trying to reconnect in `+t+`ms`),this.scheduleConnect_(t),this.reconnectDelay_=Math.min(this.maxReconnectDelay_,this.reconnectDelay_*1.3)}this.onConnectStatus_(!1)}async establishConnection_(){if(this.shouldReconnect_()){this.log_(`Making a connection attempt`),this.lastConnectionAttemptTime_=(/* @__PURE__ */ new Date()).getTime(),this.lastConnectionEstablishedTime_=null;let t=this.onDataMessage_.bind(this),n=this.onReady_.bind(this),r=this.onRealtimeDisconnect_.bind(this),i=this.id+`:`+e.nextConnectionId_++,a=this.lastSessionId,o=!1,s=null,c=function(){s?s.close():(o=!0,r())},l=function(e){I(s,`sendRequest call when we're not connected not allowed.`),s.sendRequest(e)};this.realtime_={close:c,sendRequest:l};let u=this.forceTokenRefresh_;this.forceTokenRefresh_=!1;try{let[e,c]=await Promise.all([this.authTokenProvider_.getToken(u),this.appCheckTokenProvider_.getToken(u)]);o?z(`getToken() completed but was canceled`):(z(`getToken() completed. Creating connection.`),this.authToken_=e&&e.accessToken,this.appCheckToken_=c&&c.token,s=new c0(i,this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,t,n,r,e=>{B(e+` (`+this.repoInfo_.toString()+`)`),this.interrupt(`server_kill`)},a))}catch(e){this.log_(`Failed to get token: `+e),o||(this.repoInfo_.nodeAdmin&&B(e),c())}}}interrupt(e){z(`Interrupting connection for reason: `+e),this.interruptReasons_[e]=!0,this.realtime_?this.realtime_.close():(this.establishConnectionTimer_&&=(clearTimeout(this.establishConnectionTimer_),null),this.connected_&&this.onRealtimeDisconnect_())}resume(e){z(`Resuming connection for reason: `+e),delete this.interruptReasons_[e],ff(this.interruptReasons_)&&(this.reconnectDelay_=1e3,this.realtime_||this.scheduleConnect_(0))}handleTimestamp_(e){let t=e-(/* @__PURE__ */ new Date()).getTime();this.onServerInfoUpdate_({serverTimeOffset:t})}cancelSentTransactions_(){for(let e=0;e<this.outstandingPuts_.length;e++){let t=this.outstandingPuts_[e];t&&`h`in t.request&&t.queued&&(t.onComplete&&t.onComplete(`disconnect`),delete this.outstandingPuts_[e],this.outstandingPutCount_--)}this.outstandingPutCount_===0&&(this.outstandingPuts_=[])}onListenRevoked_(e,t){let n;n=t?t.map(e=>f_(e)).join(`$`):`default`;let r=this.removeListen_(e,n);r&&r.onComplete&&r.onComplete(`permission_denied`)}removeListen_(e,t){let n=new V(e).toString(),r;if(this.listens.has(n)){let e=this.listens.get(n);r=e.get(t),e.delete(t),e.size===0&&this.listens.delete(n)}else r=void 0;return r}onAuthRevoked_(e,t){z(`Auth token revoked: `+e+`/`+t),this.authToken_=null,this.forceTokenRefresh_=!0,this.realtime_.close(),(e===`invalid_token`||e===`permission_denied`)&&(this.invalidAuthTokenCount_++,this.invalidAuthTokenCount_>=3&&(this.reconnectDelay_=3e4,this.authTokenProvider_.notifyForInvalidToken()))}onAppCheckRevoked_(e,t){z(`App check token revoked: `+e+`/`+t),this.appCheckToken_=null,this.forceTokenRefresh_=!0,(e===`invalid_token`||e===`permission_denied`)&&(this.invalidAppCheckTokenCount_++,this.invalidAppCheckTokenCount_>=3&&this.appCheckTokenProvider_.notifyForInvalidToken())}onSecurityDebugPacket_(e){this.securityDebugCallback_?this.securityDebugCallback_(e):`msg`in e&&console.log(`FIREBASE: `+e.msg.replace(`
`,`
FIREBASE: `))}restoreState_(){this.tryAuth(),this.tryAppCheck();for(let e of this.listens.values())for(let t of e.values())this.sendListen_(t);for(let e=0;e<this.outstandingPuts_.length;e++)this.outstandingPuts_[e]&&this.sendPut_(e);for(;this.onDisconnectRequestQueue_.length;){let e=this.onDisconnectRequestQueue_.shift();this.sendOnDisconnect_(e.action,e.pathString,e.data,e.onComplete)}for(let e=0;e<this.outstandingGets_.length;e++)this.outstandingGets_[e]&&this.sendGet_(e)}sendConnectStats_(){let e={},t=`js`;gd()&&(t=this.repoInfo_.nodeAdmin?`admin_node`:`node`),e[`sdk.`+t+`.`+ag.replace(/\./g,`-`)]=1,md()?e[`framework.cordova`]=1:hd()&&(e[`framework.reactnative`]=1),this.reportStats(e)}shouldReconnect_(){let e=d0.getInstance().currentlyOnline();return ff(this.interruptReasons_)&&e}};
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
cv.nextPersistentConnectionId_=0,cv.nextConnectionId_=0;
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var q=class e{constructor(e,t){this.name=e,this.node=t}static Wrap(t,n){return new e(t,n)}},
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
lv=class{getCompare(){return this.compare.bind(this)}indexedValueChanged(e,t){let n=new q(s_,e),r=new q(s_,t);return this.compare(n,r)!==0}minPost(){return q.MIN}};
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
let uv;var n=class extends lv{static get __EMPTY_NODE(){return uv}static set __EMPTY_NODE(e){uv=e}compare(e,t){return l_(e.name,t.name)}isDefinedOn(e){throw td(`KeyIndex.isDefinedOn not expected to be called.`)}indexedValueChanged(e,t){return!1}minPost(){return q.MIN}maxPost(){return new q(c_,uv)}makePost(e,t){return I(typeof e==`string`,`KeyIndex indexValue must always be a string.`),new q(e,uv)}toString(){return`.key`}};let dv=new n;
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var fv=class{constructor(e,t,n,r,i=null){this.isReverse_=r,this.resultGenerator_=i,this.nodeStack_=[];let a=1;for(;!e.isEmpty();)if(e=e,a=t?n(e.key,t):1,r&&(a*=-1),a<0)e=this.isReverse_?e.left:e.right;else if(a===0){this.nodeStack_.push(e);break}else this.nodeStack_.push(e),e=this.isReverse_?e.right:e.left}getNext(){if(this.nodeStack_.length===0)return null;let e=this.nodeStack_.pop(),t;if(t=this.resultGenerator_?this.resultGenerator_(e.key,e.value):{key:e.key,value:e.value},this.isReverse_)for(e=e.left;!e.isEmpty();)this.nodeStack_.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack_.push(e),e=e.left;return t}hasNext(){return this.nodeStack_.length>0}peek(){if(this.nodeStack_.length===0)return null;let e=this.nodeStack_[this.nodeStack_.length-1];return this.resultGenerator_?this.resultGenerator_(e.key,e.value):{key:e.key,value:e.value}}},pv=class e{constructor(t,n,r,i,a){this.key=t,this.value=n,this.color=r??e.RED,this.left=i??hv.EMPTY_NODE,this.right=a??hv.EMPTY_NODE}copy(t,n,r,i,a){return new e(t??this.key,n??this.value,r??this.color,i??this.left,a??this.right)}count(){return this.left.count()+1+this.right.count()}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||!!e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min_(){return this.left.isEmpty()?this:this.left.min_()}minKey(){return this.min_().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,n){let r=this,i=n(e,r.key);return(r=i<0?r.copy(null,null,null,r.left.insert(e,t,n),null):i===0?r.copy(null,t,null,null,null):r.copy(null,null,null,null,r.right.insert(e,t,n))).fixUp_()}removeMin_(){if(this.left.isEmpty())return hv.EMPTY_NODE;let e=this;return!e.left.isRed_()&&!e.left.left.isRed_()&&(e=e.moveRedLeft_()),(e=e.copy(null,null,null,e.left.removeMin_(),null)).fixUp_()}remove(e,t){let n,r;if(n=this,t(e,n.key)<0)n.left.isEmpty()||n.left.isRed_()||n.left.left.isRed_()||(n=n.moveRedLeft_()),n=n.copy(null,null,null,n.left.remove(e,t),null);else{if(n.left.isRed_()&&(n=n.rotateRight_()),n.right.isEmpty()||n.right.isRed_()||n.right.left.isRed_()||(n=n.moveRedRight_()),t(e,n.key)===0){if(n.right.isEmpty())return hv.EMPTY_NODE;r=n.right.min_(),n=n.copy(r.key,r.value,null,null,n.right.removeMin_())}n=n.copy(null,null,null,null,n.right.remove(e,t))}return n.fixUp_()}isRed_(){return this.color}fixUp_(){let e=this;return e.right.isRed_()&&!e.left.isRed_()&&(e=e.rotateLeft_()),e.left.isRed_()&&e.left.left.isRed_()&&(e=e.rotateRight_()),e.left.isRed_()&&e.right.isRed_()&&(e=e.colorFlip_()),e}moveRedLeft_(){let e=this.colorFlip_();return e.right.left.isRed_()&&(e=e.copy(null,null,null,null,e.right.rotateRight_()),e=e.rotateLeft_(),e=e.colorFlip_()),e}moveRedRight_(){let e=this.colorFlip_();return e.left.left.isRed_()&&(e=e.rotateRight_(),e=e.colorFlip_()),e}rotateLeft_(){let t=this.copy(null,null,e.RED,null,this.right.left);return this.right.copy(null,null,this.color,t,null)}rotateRight_(){let t=this.copy(null,null,e.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,t)}colorFlip_(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth_(){return 2**this.check_()<=this.count()+1}check_(){if(this.isRed_()&&this.left.isRed_())throw Error(`Red node has red child(`+this.key+`,`+this.value+`)`);if(this.right.isRed_())throw Error(`Right child of (`+this.key+`,`+this.value+`) is red`);let e=this.left.check_();if(e!==this.right.check_())throw Error(`Black depths differ`);return e+ +!this.isRed_()}};pv.RED=!0,pv.BLACK=!1;var r=class{copy(e,t,n,r,i){return this}insert(e,t,n){return new pv(e,t,null)}remove(e,t){return this}count(){return 0}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}check_(){return 0}isRed_(){return!1}},hv=class e{constructor(t,n=e.EMPTY_NODE){this.comparator_=t,this.root_=n}insert(t,n){return new e(this.comparator_,this.root_.insert(t,n,this.comparator_).copy(null,null,pv.BLACK,null,null))}remove(t){return new e(this.comparator_,this.root_.remove(t,this.comparator_).copy(null,null,pv.BLACK,null,null))}get(e){let t,n=this.root_;for(;!n.isEmpty();){if((t=this.comparator_(e,n.key))===0)return n.value;t<0?n=n.left:t>0&&(n=n.right)}return null}getPredecessorKey(e){let t,n=this.root_,r=null;for(;!n.isEmpty();){if((t=this.comparator_(e,n.key))===0){if(!n.left.isEmpty()){for(n=n.left;!n.right.isEmpty();)n=n.right;return n.key}return r?r.key:null}t<0?n=n.left:t>0&&(r=n,n=n.right)}throw Error(`Attempted to find predecessor key for a nonexistent key.  What gives?`)}isEmpty(){return this.root_.isEmpty()}count(){return this.root_.count()}minKey(){return this.root_.minKey()}maxKey(){return this.root_.maxKey()}inorderTraversal(e){return this.root_.inorderTraversal(e)}reverseTraversal(e){return this.root_.reverseTraversal(e)}getIterator(e){return new fv(this.root_,null,this.comparator_,!1,e)}getIteratorFrom(e,t){return new fv(this.root_,e,this.comparator_,!1,t)}getReverseIteratorFrom(e,t){return new fv(this.root_,e,this.comparator_,!0,t)}getReverseIterator(e){return new fv(this.root_,null,this.comparator_,!0,e)}};hv.EMPTY_NODE=new r;
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function gv(e,t){return l_(e.name,t.name)}function _v(e,t){return l_(e,t)}
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
let ey,ty=function(e){return typeof e==`number`?`number:`+h_(e):`string:`+e},ny=function(e){if(e.isLeafNode()){let t=e.val();I(typeof t==`string`||typeof t==`number`||typeof t==`object`&&uf(t,`.sv`),`Priority must be a string or number.`)}else I(e===ey||e.isEmpty(),`priority of unexpected type.`);I(e===ey||e.getPriority().isEmpty(),`Priority nodes can't have a priority of their own.`)},
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
ry;var iy=class e{static set __childrenNodeConstructor(e){ry=e}static get __childrenNodeConstructor(){return ry}constructor(t,n=e.__childrenNodeConstructor.EMPTY_NODE){this.value_=t,this.priorityNode_=n,this.lazyHash_=null,I(this.value_!==void 0&&this.value_!==null,`LeafNode shouldn't be created with null/undefined value.`),ny(this.priorityNode_)}isLeafNode(){return!0}getPriority(){return this.priorityNode_}updatePriority(t){return new e(this.value_,t)}getImmediateChild(t){return t===`.priority`?this.priorityNode_:e.__childrenNodeConstructor.EMPTY_NODE}getChild(t){return K(t)?this:U(t)===`.priority`?this.priorityNode_:e.__childrenNodeConstructor.EMPTY_NODE}hasChild(){return!1}getPredecessorChildName(e,t){return null}updateImmediateChild(t,n){return t===`.priority`?this.updatePriority(n):n.isEmpty()&&t!==`.priority`?this:e.__childrenNodeConstructor.EMPTY_NODE.updateImmediateChild(t,n).updatePriority(this.priorityNode_)}updateChild(t,n){let r=U(t);return r===null?n:n.isEmpty()&&r!==`.priority`?this:(I(r!==`.priority`||f0(t)===1,`.priority must be the last token in a path`),this.updateImmediateChild(r,e.__childrenNodeConstructor.EMPTY_NODE.updateChild(W(t),n)))}isEmpty(){return!1}numChildren(){return 0}forEachChild(e,t){return!1}val(e){return e&&!this.getPriority().isEmpty()?{".value":this.getValue(),".priority":this.getPriority().val()}:this.getValue()}hash(){if(this.lazyHash_===null){let e=``;this.priorityNode_.isEmpty()||(e+=`priority:`+ty(this.priorityNode_.val())+`:`);let t=typeof this.value_;e+=t+`:`,e+=t===`number`?h_(this.value_):this.value_,this.lazyHash_=mg(e)}return this.lazyHash_}getValue(){return this.value_}compareTo(t){return t===e.__childrenNodeConstructor.EMPTY_NODE?1:t instanceof e.__childrenNodeConstructor?-1:(I(t.isLeafNode(),`Unknown node type`),this.compareToLeafNode_(t))}compareToLeafNode_(t){let n=typeof t.value_,r=typeof this.value_,i=e.VALUE_TYPE_ORDER.indexOf(n),a=e.VALUE_TYPE_ORDER.indexOf(r);return I(i>=0,`Unknown leaf type: `+n),I(a>=0,`Unknown leaf type: `+r),i===a?r===`object`?0:this.value_<t.value_?-1:this.value_===t.value_?0:1:a-i}withIndex(){return this}isIndexed(){return!0}equals(e){return e===this?!0:e.isLeafNode()?this.value_===e.value_&&this.priorityNode_.equals(e.priorityNode_):!1}};iy.VALUE_TYPE_ORDER=[`object`,`boolean`,`number`,`string`];
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
let ay,oy,Y=new class extends lv{compare(e,t){let n=e.node.getPriority(),r=t.node.getPriority(),i=n.compareTo(r);return i===0?l_(e.name,t.name):i}isDefinedOn(e){return!e.getPriority().isEmpty()}indexedValueChanged(e,t){return!e.getPriority().equals(t.getPriority())}minPost(){return q.MIN}maxPost(){return new q(c_,new iy(`[PRIORITY-POST]`,oy))}makePost(e,t){return new q(t,new iy(`[PRIORITY-POST]`,ay(e)))}toString(){return`.priority`}},
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
sy=Math.log(2);var cy=class{constructor(e){this.count=(e=>parseInt(Math.log(e)/sy,10))(e+1),this.current_=this.count-1;let t=(e=>parseInt(Array(e+1).join(`1`),2))(this.count);this.bits_=e+1&t}nextBitIsOne(){let e=!(this.bits_&1<<this.current_);return this.current_--,e}};let ly=function(e,t,n,r){e.sort(t);let i=function(t,r){let a=r-t,o,s;if(a===0)return null;if(a===1)return o=e[t],s=n?n(o):o,new pv(s,o.node,pv.BLACK,null,null);{let c=parseInt(a/2,10)+t,l=i(t,c),u=i(c+1,r);return o=e[c],s=n?n(o):o,new pv(s,o.node,pv.BLACK,l,u)}},a=function(t){let r=null,a=null,o=e.length,s=function(t,r){let a=o-t,s=o;o-=t;let l=i(a+1,s),u=e[a],d=n?n(u):u;c(new pv(d,u.node,r,null,l))},c=function(e){r?r.left=e:a=e,r=e};for(let e=0;e<t.count;++e){let n=t.nextBitIsOne(),r=2**(t.count-(e+1));n?s(r,pv.BLACK):(s(r,pv.BLACK),s(r,pv.RED))}return a}(new cy(e.length));return new hv(r||t,a)},
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
uy,dy={};var fy=class e{static get Default(){return I(dy&&Y,`ChildrenNode.ts has not been loaded`),uy||=new e({".priority":dy},{".priority":Y})}constructor(e,t){this.indexes_=e,this.indexSet_=t}get(e){let t=df(this.indexes_,e);if(!t)throw Error(`No index defined for `+e);return t instanceof hv?t:null}hasIndex(e){return uf(this.indexSet_,e.toString())}addIndex(t,n){I(t!==dv,`KeyIndex always exists and isn't meant to be added to the IndexMap.`);let r=[],i=!1,a=n.getIterator(q.Wrap),o=a.getNext(),s;for(;o;)i||=t.isDefinedOn(o.node),r.push(o),o=a.getNext();s=i?ly(r,t.getCompare()):dy;let c=t.toString(),l=Object.assign({},this.indexSet_);l[c]=t;let u=Object.assign({},this.indexes_);return u[c]=s,new e(u,l)}addToIndexes(t,n){let r=pf(this.indexes_,(e,r)=>{let i=df(this.indexSet_,r);if(I(i,`Missing index implementation for `+r),e===dy){if(i.isDefinedOn(t.node)){let e=[],r=n.getIterator(q.Wrap),a=r.getNext();for(;a;)a.name!==t.name&&e.push(a),a=r.getNext();return e.push(t),ly(e,i.getCompare())}return dy}{let r=n.get(t.name),i=e;return r&&(i=i.remove(new q(t.name,r))),i.insert(t,t.node)}});return new e(r,this.indexSet_)}removeFromIndexes(t,n){let r=pf(this.indexes_,e=>{if(e===dy)return e;{let r=n.get(t.name);return r?e.remove(new q(t.name,r)):e}});return new e(r,this.indexSet_)}};
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
let py;var X=class e{static get EMPTY_NODE(){return py||=new e(new hv(_v),null,fy.Default)}constructor(e,t,n){this.children_=e,this.priorityNode_=t,this.indexMap_=n,this.lazyHash_=null,this.priorityNode_&&ny(this.priorityNode_),this.children_.isEmpty()&&I(!this.priorityNode_||this.priorityNode_.isEmpty(),`An empty node cannot have a priority`)}isLeafNode(){return!1}getPriority(){return this.priorityNode_||py}updatePriority(t){return this.children_.isEmpty()?this:new e(this.children_,t,this.indexMap_)}getImmediateChild(e){if(e===`.priority`)return this.getPriority();{let t=this.children_.get(e);return t===null?py:t}}getChild(e){let t=U(e);return t===null?this:this.getImmediateChild(t).getChild(W(e))}hasChild(e){return this.children_.get(e)!==null}updateImmediateChild(t,n){if(I(n,`We should always be passing snapshot nodes`),t===`.priority`)return this.updatePriority(n);{let r=new q(t,n),i,a;n.isEmpty()?(i=this.children_.remove(t),a=this.indexMap_.removeFromIndexes(r,this.children_)):(i=this.children_.insert(t,n),a=this.indexMap_.addToIndexes(r,this.children_));let o=i.isEmpty()?py:this.priorityNode_;return new e(i,o,a)}}updateChild(e,t){let n=U(e);if(n===null)return t;{I(U(e)!==`.priority`||f0(e)===1,`.priority must be the last token in a path`);let r=this.getImmediateChild(n).updateChild(W(e),t);return this.updateImmediateChild(n,r)}}isEmpty(){return this.children_.isEmpty()}numChildren(){return this.children_.count()}val(t){if(this.isEmpty())return null;let n={},r=0,i=0,a=!0;if(this.forEachChild(Y,(o,s)=>{n[o]=s.val(t),r++,a&&e.INTEGER_REGEXP_.test(o)?i=Math.max(i,Number(o)):a=!1}),!t&&a&&i<2*r){let e=[];for(let t in n)e[t]=n[t];return e}return t&&!this.getPriority().isEmpty()&&(n[`.priority`]=this.getPriority().val()),n}hash(){if(this.lazyHash_===null){let e=``;this.getPriority().isEmpty()||(e+=`priority:`+ty(this.getPriority().val())+`:`),this.forEachChild(Y,(t,n)=>{let r=n.hash();r!==``&&(e+=`:`+t+`:`+r)}),this.lazyHash_=e===``?``:mg(e)}return this.lazyHash_}getPredecessorChildName(e,t,n){let r=this.resolveIndex_(n);if(r){let n=r.getPredecessorKey(new q(e,t));return n?n.name:null}return this.children_.getPredecessorKey(e)}getFirstChildName(e){let t=this.resolveIndex_(e);if(t){let e=t.minKey();return e&&e.name}return this.children_.minKey()}getFirstChild(e){let t=this.getFirstChildName(e);return t?new q(t,this.children_.get(t)):null}getLastChildName(e){let t=this.resolveIndex_(e);if(t){let e=t.maxKey();return e&&e.name}return this.children_.maxKey()}getLastChild(e){let t=this.getLastChildName(e);return t?new q(t,this.children_.get(t)):null}forEachChild(e,t){let n=this.resolveIndex_(e);return n?n.inorderTraversal(e=>t(e.name,e.node)):this.children_.inorderTraversal(t)}getIterator(e){return this.getIteratorFrom(e.minPost(),e)}getIteratorFrom(e,t){let n=this.resolveIndex_(t);if(n)return n.getIteratorFrom(e,e=>e);{let n=this.children_.getIteratorFrom(e.name,q.Wrap),r=n.peek();for(;r!=null&&t.compare(r,e)<0;)n.getNext(),r=n.peek();return n}}getReverseIterator(e){return this.getReverseIteratorFrom(e.maxPost(),e)}getReverseIteratorFrom(e,t){let n=this.resolveIndex_(t);if(n)return n.getReverseIteratorFrom(e,e=>e);{let n=this.children_.getReverseIteratorFrom(e.name,q.Wrap),r=n.peek();for(;r!=null&&t.compare(r,e)>0;)n.getNext(),r=n.peek();return n}}compareTo(e){return this.isEmpty()?e.isEmpty()?0:-1:e.isLeafNode()||e.isEmpty()?1:e===my?-1:0}withIndex(t){if(t===dv||this.indexMap_.hasIndex(t))return this;{let n=this.indexMap_.addIndex(t,this.children_);return new e(this.children_,this.priorityNode_,n)}}isIndexed(e){return e===dv||this.indexMap_.hasIndex(e)}equals(e){if(e===this)return!0;if(e.isLeafNode()||!this.getPriority().equals(e.getPriority()))return!1;if(this.children_.count()===e.children_.count()){let t=this.getIterator(Y),n=e.getIterator(Y),r=t.getNext(),i=n.getNext();for(;r&&i;){if(r.name!==i.name||!r.node.equals(i.node))return!1;r=t.getNext(),i=n.getNext()}return r===null&&i===null}return!1}resolveIndex_(e){return e===dv?null:this.indexMap_.get(e.toString())}};X.INTEGER_REGEXP_=/^(0|[1-9]\d*)$/;let my=new class extends X{constructor(){super(new hv(_v),X.EMPTY_NODE,fy.Default)}compareTo(e){return e===this?0:1}equals(e){return e===this}getPriority(){return this}getImmediateChild(e){return X.EMPTY_NODE}isEmpty(){return!1}};
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function Z(e,t=null){if(e===null)return X.EMPTY_NODE;if(typeof e==`object`&&`.priority`in e&&(t=e[`.priority`]),I(t===null||typeof t==`string`||typeof t==`number`||typeof t==`object`&&`.sv`in t,`Invalid priority type found: `+typeof t),typeof e==`object`&&`.value`in e&&e[`.value`]!==null&&(e=e[`.value`]),typeof e!=`object`||`.sv`in e)return new iy(e,Z(t));if(e instanceof Array){let n=X.EMPTY_NODE;return m_(e,(t,r)=>{if(uf(e,t)&&t.substring(0,1)!==`.`){let e=Z(r);(e.isLeafNode()||!e.isEmpty())&&(n=n.updateImmediateChild(t,e))}}),n.updatePriority(Z(t))}{let n=[],r=!1;if(m_(e,(e,t)=>{if(e.substring(0,1)!==`.`){let i=Z(t);i.isEmpty()||(r||=!i.getPriority().isEmpty(),n.push(new q(e,i)))}}),n.length===0)return X.EMPTY_NODE;let i=ly(n,gv,e=>e.name,_v);if(r){let e=ly(n,Y.getCompare());return new X(i,Z(t),new fy({".priority":e},{".priority":Y}))}return new X(i,Z(t),fy.Default)}}Object.defineProperties(q,{MIN:{value:new q(s_,X.EMPTY_NODE)},MAX:{value:new q(c_,my)}}),n.__EMPTY_NODE=X.EMPTY_NODE,iy.__childrenNodeConstructor=X,function(e){ey=e}(my),function(e){oy=e}(my),function(e){ay=e}(Z);
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var hy=class extends lv{constructor(e){super(),this.indexPath_=e,I(!K(e)&&U(e)!==`.priority`,`Can't create PathIndex with empty path or .priority key`)}extractChild(e){return e.getChild(this.indexPath_)}isDefinedOn(e){return!e.getChild(this.indexPath_).isEmpty()}compare(e,t){let n=this.extractChild(e.node),r=this.extractChild(t.node),i=n.compareTo(r);return i===0?l_(e.name,t.name):i}makePost(e,t){let n=Z(e);return new q(t,X.EMPTY_NODE.updateChild(this.indexPath_,n))}maxPost(){let e=X.EMPTY_NODE.updateChild(this.indexPath_,my);return new q(c_,e)}toString(){return h0(this.indexPath_,0).join(`/`)}};let gy=new class extends lv{compare(e,t){let n=e.node.compareTo(t.node);return n===0?l_(e.name,t.name):n}isDefinedOn(e){return!0}indexedValueChanged(e,t){return!e.equals(t)}minPost(){return q.MIN}maxPost(){return q.MAX}makePost(e,t){return new q(t,Z(e))}toString(){return`.value`}};
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function _y(e){return{type:`value`,snapshotNode:e}}function e2(e,t){return{type:`child_added`,snapshotNode:t,childName:e}}function t2(e,t){return{type:`child_removed`,snapshotNode:t,childName:e}}function n2(e,t,n){return{type:`child_changed`,snapshotNode:t,childName:e,oldSnap:n}}function r2(e,t){return{type:`child_moved`,snapshotNode:t,childName:e}}
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var i2=class e{constructor(){this.limitSet_=!1,this.startSet_=!1,this.startNameSet_=!1,this.startAfterSet_=!1,this.endSet_=!1,this.endNameSet_=!1,this.endBeforeSet_=!1,this.limit_=0,this.viewFrom_=``,this.indexStartValue_=null,this.indexStartName_=``,this.indexEndValue_=null,this.indexEndName_=``,this.index_=Y}hasStart(){return this.startSet_}isViewFromLeft(){return this.viewFrom_===``?this.startSet_:this.viewFrom_===`l`}getIndexStartValue(){return I(this.startSet_,`Only valid if start has been set`),this.indexStartValue_}getIndexStartName(){return I(this.startSet_,`Only valid if start has been set`),this.startNameSet_?this.indexStartName_:s_}hasEnd(){return this.endSet_}getIndexEndValue(){return I(this.endSet_,`Only valid if end has been set`),this.indexEndValue_}getIndexEndName(){return I(this.endSet_,`Only valid if end has been set`),this.endNameSet_?this.indexEndName_:c_}hasLimit(){return this.limitSet_}hasAnchoredLimit(){return this.limitSet_&&this.viewFrom_!==``}getLimit(){return I(this.limitSet_,`Only valid if limit has been set`),this.limit_}getIndex(){return this.index_}loadsAllData(){return!(this.startSet_||this.endSet_||this.limitSet_)}isDefault(){return this.loadsAllData()&&this.index_===Y}copy(){let t=new e;return t.limitSet_=this.limitSet_,t.limit_=this.limit_,t.startSet_=this.startSet_,t.startAfterSet_=this.startAfterSet_,t.indexStartValue_=this.indexStartValue_,t.startNameSet_=this.startNameSet_,t.indexStartName_=this.indexStartName_,t.endSet_=this.endSet_,t.endBeforeSet_=this.endBeforeSet_,t.indexEndValue_=this.indexEndValue_,t.endNameSet_=this.endNameSet_,t.indexEndName_=this.indexEndName_,t.index_=this.index_,t.viewFrom_=this.viewFrom_,t}};function a2(e){let t={},n;if(e.isDefault())return t;if(e.index_===Y?n=`$priority`:e.index_===gy?n=`$value`:e.index_===dv?n=`$key`:(I(e.index_ instanceof hy,`Unrecognized index type!`),n=e.index_.toString()),t.orderBy=L(n),e.startSet_){let n=e.startAfterSet_?`startAfter`:`startAt`;t[n]=L(e.indexStartValue_),e.startNameSet_&&(t[n]+=`,`+L(e.indexStartName_))}if(e.endSet_){let n=e.endBeforeSet_?`endBefore`:`endAt`;t[n]=L(e.indexEndValue_),e.endNameSet_&&(t[n]+=`,`+L(e.indexEndName_))}return e.limitSet_&&(e.isViewFromLeft()?t.limitToFirst=e.limit_:t.limitToLast=e.limit_),t}function o2(e){let t={};if(e.startSet_&&(t.sp=e.indexStartValue_,e.startNameSet_&&(t.sn=e.indexStartName_),t.sin=!e.startAfterSet_),e.endSet_&&(t.ep=e.indexEndValue_,e.endNameSet_&&(t.en=e.indexEndName_),t.ein=!e.endBeforeSet_),e.limitSet_){t.l=e.limit_;let n=e.viewFrom_;n===``&&(n=e.isViewFromLeft()?`l`:`r`),t.vf=n}return e.index_!==Y&&(t.i=e.index_.toString()),t}
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var s2=class e extends l0{reportStats(e){throw Error(`Method not implemented.`)}static getListenId_(e,t){return t===void 0?(I(e._queryParams.isDefault(),`should have a tag if it's not a default query.`),e._path.toString()):`tag$`+t}constructor(e,t,n,r){super(),this.repoInfo_=e,this.onDataUpdate_=t,this.authTokenProvider_=n,this.appCheckTokenProvider_=r,this.log_=t_(`p:rest:`),this.listens_={}}listen(t,n,r,i){let a=t._path.toString();this.log_(`Listen called for `+a+` `+t._queryIdentifier);let o=e.getListenId_(t,r),s={};this.listens_[o]=s;let c=a2(t._queryParams);this.restRequest_(a+`.json`,c,(e,t)=>{let n=t;if(e===404&&(e=n=null),e===null&&this.onDataUpdate_(a,n,!1,r),df(this.listens_,o)===s){let t;t=e?e===401?`permission_denied`:`rest_error:`+e:`ok`,i(t,null)}})}unlisten(t,n){let r=e.getListenId_(t,n);delete this.listens_[r]}get(e){let t=a2(e._queryParams),n=e._path.toString(),r=new fd;return this.restRequest_(n+`.json`,t,(e,t)=>{let i=t;e===404&&(e=i=null),e===null?(this.onDataUpdate_(n,i,!1,null),r.resolve(i)):r.reject(Error(i))}),r.promise}refreshAuthToken(e){}restRequest_(e,t={},n){return t.format=`export`,Promise.all([this.authTokenProvider_.getToken(!1),this.appCheckTokenProvider_.getToken(!1)]).then(([r,i])=>{r&&r.accessToken&&(t.auth=r.accessToken),i&&i.token&&(t.ac=i.token);let a=(this.repoInfo_.secure?`https://`:`http://`)+this.repoInfo_.host+e+`?ns=`+this.repoInfo_.namespace+mf(t);this.log_(`Sending REST request for `+a);let o=new XMLHttpRequest;o.onreadystatechange=()=>{if(n&&o.readyState===4){this.log_(`REST Response for `+a+` received. status:`,o.status,`response:`,o.responseText);let e=null;if(o.status>=200&&o.status<300){try{e=of(o.responseText)}catch{B(`Failed to parse JSON response for `+a+`: `+o.responseText)}n(null,e)}else o.status!==401&&o.status!==404&&B(`Got unsuccessful REST response for `+a+` Status: `+o.status),n(o.status);n=null}},o.open(`GET`,a,!0),o.send()})}},
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
c2=class{constructor(){this.rootNode_=X.EMPTY_NODE}getNode(e){return this.rootNode_.getChild(e)}updateSnapshot(e,t){this.rootNode_=this.rootNode_.updateChild(e,t)}};
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function l2(){return{value:null,children:/* @__PURE__ */ new Map}}function u2(e,t,n){if(K(t))e.value=n,e.children.clear();else if(e.value!==null)e.value=e.value.updateChild(t,n);else{let r=U(t);e.children.has(r)||e.children.set(r,l2());let i=e.children.get(r);t=W(t),u2(i,t,n)}}function d2(e,t,n){e.value===null?f2(e,(e,r)=>{d2(r,new V(t.toString()+`/`+e),n)}):n(t,e.value)}function f2(e,t){e.children.forEach((e,n)=>{t(n,e)})}
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var p2=class{constructor(e){this.collection_=e,this.last_=null}get(){let e=this.collection_.get(),t=Object.assign({},e);return this.last_&&m_(this.last_,(e,n)=>{t[e]=t[e]-n}),this.last_=e,t}},m2=class{constructor(e,t){this.server_=t,this.statsToReport_={},this.statsListener_=new p2(e);let n=1e4+2e4*Math.random();i1(this.reportStats_.bind(this),Math.floor(n))}reportStats_(){let e=this.statsListener_.get(),t={},n=!1;m_(e,(e,r)=>{r>0&&uf(this.statsToReport_,e)&&(t[e]=r,n=!0)}),n&&this.server_.reportStats(t),i1(this.reportStats_.bind(this),Math.floor(Math.random()*2*3e5))}},
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
h2;
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
(function(e){e[e.OVERWRITE=0]=`OVERWRITE`,e[e.MERGE=1]=`MERGE`,e[e.ACK_USER_WRITE=2]=`ACK_USER_WRITE`,e[e.LISTEN_COMPLETE=3]=`LISTEN_COMPLETE`})(h2||={});function g2(){return{fromUser:!0,fromServer:!1,queryId:null,tagged:!1}}function _2(){return{fromUser:!1,fromServer:!0,queryId:null,tagged:!1}}function e4(e){return{fromUser:!1,fromServer:!0,queryId:e,tagged:!0}}
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var t4=class e{constructor(e,t,n){this.path=e,this.affectedTree=t,this.revert=n,this.type=h2.ACK_USER_WRITE,this.source=g2()}operationForChild(t){if(!K(this.path))return I(U(this.path)===t,`operationForChild called for unrelated child.`),new e(W(this.path),this.affectedTree,this.revert);if(this.affectedTree.value!=null)return I(this.affectedTree.children.isEmpty(),`affectedTree should not have overlapping affected paths.`),this;{let n=this.affectedTree.subtree(new V(t));return new e(H(),n,this.revert)}}},
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
n4=class e{constructor(e,t,n){this.source=e,this.path=t,this.snap=n,this.type=h2.OVERWRITE}operationForChild(t){return K(this.path)?new e(this.source,H(),this.snap.getImmediateChild(t)):new e(this.source,W(this.path),this.snap)}},
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
r4=class e{constructor(e,t,n){this.source=e,this.path=t,this.children=n,this.type=h2.MERGE}operationForChild(t){if(K(this.path)){let n=this.children.subtree(new V(t));return n.isEmpty()?null:n.value?new n4(this.source,H(),n.value):new e(this.source,H(),n)}return I(U(this.path)===t,`Can't get a merge for a child not on the path of the operation`),new e(this.source,W(this.path),this.children)}toString(){return`Operation(`+this.path+`: `+this.source.toString()+` merge: `+this.children.toString()+`)`}},
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
i4=class{constructor(e,t,n){this.node_=e,this.fullyInitialized_=t,this.filtered_=n}isFullyInitialized(){return this.fullyInitialized_}isFiltered(){return this.filtered_}isCompleteForPath(e){if(K(e))return this.isFullyInitialized()&&!this.filtered_;let t=U(e);return this.isCompleteForChild(t)}isCompleteForChild(e){return this.isFullyInitialized()&&!this.filtered_||this.node_.hasChild(e)}getNode(){return this.node_}};
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function a4(e,t,n,r){let i=[],a=[];return t.forEach(t=>{t.type===`child_changed`&&e.index_.indexedValueChanged(t.oldSnap,t.snapshotNode)&&a.push(r2(t.childName,t.snapshotNode))}),o4(e,i,`child_removed`,t,r,n),o4(e,i,`child_added`,t,r,n),o4(e,i,`child_moved`,a,r,n),o4(e,i,`child_changed`,t,r,n),o4(e,i,`value`,t,r,n),i}function o4(e,t,n,r,i,a){let o=r.filter(e=>e.type===n);o.sort((t,n)=>c4(e,t,n)),o.forEach(n=>{let r=s4(e,n,a);i.forEach(i=>{i.respondsTo(n.type)&&t.push(i.createEvent(r,e.query_))})})}function s4(e,t,n){return t.type===`value`||t.type===`child_removed`||(t.prevName=n.getPredecessorChildName(t.childName,t.snapshotNode,e.index_)),t}function c4(e,t,n){if(t.childName==null||n.childName==null)throw td(`Should only compare child_ events.`);let r=new q(t.childName,t.snapshotNode),i=new q(n.childName,n.snapshotNode);return e.index_.compare(r,i)}
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function l4(e,t){return{eventCache:e,serverCache:t}}function u4(e,t,n,r){return l4(new i4(t,n,r),e.serverCache)}function d4(e,t,n,r){return l4(e.eventCache,new i4(t,n,r))}function f4(e){return e.eventCache.isFullyInitialized()?e.eventCache.getNode():null}function p4(e){return e.serverCache.isFullyInitialized()?e.serverCache.getNode():null}
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
let m4,h4=()=>m4||=new hv(u_);var g4=class e{static fromObject(t){let n=new e(null);return m_(t,(e,t)=>{n=n.set(new V(e),t)}),n}constructor(e,t=h4()){this.value=e,this.children=t}isEmpty(){return this.value===null&&this.children.isEmpty()}findRootMostMatchingPathAndValue(e,t){if(this.value!=null&&t(this.value))return{path:H(),value:this.value};if(K(e))return null;{let n=U(e),r=this.children.get(n);if(r!==null){let i=r.findRootMostMatchingPathAndValue(W(e),t);return i==null?null:{path:G(new V(n),i.path),value:i.value}}return null}}findRootMostValueAndPath(e){return this.findRootMostMatchingPathAndValue(e,()=>!0)}subtree(t){if(K(t))return this;{let n=U(t),r=this.children.get(n);return r===null?new e(null):r.subtree(W(t))}}set(t,n){if(K(t))return new e(n,this.children);{let r=U(t),i=(this.children.get(r)||new e(null)).set(W(t),n),a=this.children.insert(r,i);return new e(this.value,a)}}remove(t){if(K(t))return this.children.isEmpty()?new e(null):new e(null,this.children);{let n=U(t),r=this.children.get(n);if(r){let i=r.remove(W(t)),a;return a=i.isEmpty()?this.children.remove(n):this.children.insert(n,i),this.value===null&&a.isEmpty()?new e(null):new e(this.value,a)}return this}}get(e){if(K(e))return this.value;{let t=U(e),n=this.children.get(t);return n?n.get(W(e)):null}}setTree(t,n){if(K(t))return n;{let r=U(t),i=(this.children.get(r)||new e(null)).setTree(W(t),n),a;return a=i.isEmpty()?this.children.remove(r):this.children.insert(r,i),new e(this.value,a)}}fold(e){return this.fold_(H(),e)}fold_(e,t){let n={};return this.children.inorderTraversal((r,i)=>{n[r]=i.fold_(G(e,r),t)}),t(e,this.value,n)}findOnPath(e,t){return this.findOnPath_(e,H(),t)}findOnPath_(e,t,n){let r=this.value?n(t,this.value):!1;if(r)return r;if(K(e))return null;{let r=U(e),i=this.children.get(r);return i?i.findOnPath_(W(e),G(t,r),n):null}}foreachOnPath(e,t){return this.foreachOnPath_(e,H(),t)}foreachOnPath_(t,n,r){if(K(t))return this;{this.value&&r(n,this.value);let i=U(t),a=this.children.get(i);return a?a.foreachOnPath_(W(t),G(n,i),r):new e(null)}}foreach(e){this.foreach_(H(),e)}foreach_(e,t){this.children.inorderTraversal((n,r)=>{r.foreach_(G(e,n),t)}),this.value&&t(e,this.value)}foreachChild(e){this.children.inorderTraversal((t,n)=>{n.value&&e(t,n.value)})}},
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
_4=class e{constructor(e){this.writeTree_=e}static empty(){return new e(new g4(null))}};function e3(e,t,n){if(K(t))return new _4(new g4(n));{let r=e.writeTree_.findRootMostValueAndPath(t);if(r!=null){let i=r.path,a=r.value,o=_0(i,t);return a=a.updateChild(o,n),new _4(e.writeTree_.set(i,a))}{let r=new g4(n);return new _4(e.writeTree_.setTree(t,r))}}}function t3(e,t,n){let r=e;return m_(n,(e,n)=>{r=e3(r,G(t,e),n)}),r}function n3(e,t){return K(t)?_4.empty():new _4(e.writeTree_.setTree(t,new g4(null)))}function r3(e,t){return i3(e,t)!=null}function i3(e,t){let n=e.writeTree_.findRootMostValueAndPath(t);return n==null?null:e.writeTree_.get(n.path).getChild(_0(n.path,t))}function a3(e){let t=[],n=e.writeTree_.value;return n==null?e.writeTree_.children.inorderTraversal((e,n)=>{n.value!=null&&t.push(new q(e,n.value))}):n.isLeafNode()||n.forEachChild(Y,(e,n)=>{t.push(new q(e,n))}),t}function o3(e,t){if(K(t))return e;{let n=i3(e,t);return new _4(n==null?e.writeTree_.subtree(t):new g4(n))}}function s3(e){return e.writeTree_.isEmpty()}function c3(e,t){return l3(H(),e.writeTree_,t)}function l3(e,t,n){if(t.value!=null)return n.updateChild(e,t.value);{let r=null;return t.children.inorderTraversal((t,i)=>{t===`.priority`?(I(i.value!==null,`Priority writes must always be leaf nodes`),r=i.value):n=l3(G(e,t),i,n)}),!n.getChild(e).isEmpty()&&r!==null&&(n=n.updateChild(G(e,`.priority`),r)),n}}
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function u3(e,t){return m6(t,e)}function d3(e,t,n,r,i){I(r>e.lastWriteId,`Stacking an older write on top of newer ones`),i===void 0&&(i=!0),e.allWrites.push({path:t,snap:n,writeId:r,visible:i}),i&&(e.visibleWrites=e3(e.visibleWrites,t,n)),e.lastWriteId=r}function f3(e,t){for(let n=0;n<e.allWrites.length;n++){let r=e.allWrites[n];if(r.writeId===t)return r}return null}function p3(e,t){let n=e.allWrites.findIndex(e=>e.writeId===t);I(n>=0,`removeWrite called with nonexistent writeId.`);let r=e.allWrites[n];e.allWrites.splice(n,1);let i=r.visible,a=!1,o=e.allWrites.length-1;for(;i&&o>=0;){let t=e.allWrites[o];t.visible&&(o>=n&&m3(t,r.path)?i=!1:tv(r.path,t.path)&&(a=!0)),o--}return i?(a?h3(e):r.snap?e.visibleWrites=n3(e.visibleWrites,r.path):m_(r.children,t=>{e.visibleWrites=n3(e.visibleWrites,G(r.path,t))}),!0):!1}function m3(e,t){if(e.snap)return tv(e.path,t);for(let n in e.children)if(e.children.hasOwnProperty(n)&&tv(G(e.path,n),t))return!0;return!1}function h3(e){e.visibleWrites=_3(e.allWrites,g3,H()),e.lastWriteId=e.allWrites.length>0?e.allWrites[e.allWrites.length-1].writeId:-1}function g3(e){return e.visible}function _3(e,t,n){let r=_4.empty();for(let i=0;i<e.length;++i){let a=e[i];if(t(a)){let e=a.path,t;if(a.snap)tv(n,e)?(t=_0(n,e),r=e3(r,t,a.snap)):tv(e,n)&&(t=_0(e,n),r=e3(r,H(),a.snap.getChild(t)));else if(a.children){if(tv(n,e))t=_0(n,e),r=t3(r,t,a.children);else if(tv(e,n)){if(t=_0(e,n),K(t))r=t3(r,H(),a.children);else{let e=df(a.children,U(t));if(e){let n=e.getChild(W(t));r=e3(r,H(),n)}}}}else throw td(`WriteRecord should have .snap or .children`)}}return r}function e6(e,t,n,r,i){if(!r&&!i){let r=i3(e.visibleWrites,t);if(r!=null)return r;{let r=o3(e.visibleWrites,t);return s3(r)?n:n==null&&!r3(r,H())?null:c3(r,n||X.EMPTY_NODE)}}{let a=o3(e.visibleWrites,t);return!i&&s3(a)?n:!i&&n==null&&!r3(a,H())?null:c3(_3(e.allWrites,function(e){return(e.visible||i)&&(!r||!~r.indexOf(e.writeId))&&(tv(e.path,t)||tv(t,e.path))},t),n||X.EMPTY_NODE)}}function t6(e,t,n){let r=X.EMPTY_NODE,i=i3(e.visibleWrites,t);if(i)return i.isLeafNode()||i.forEachChild(Y,(e,t)=>{r=r.updateImmediateChild(e,t)}),r;if(n){let i=o3(e.visibleWrites,t);return n.forEachChild(Y,(e,t)=>{let n=c3(o3(i,new V(e)),t);r=r.updateImmediateChild(e,n)}),a3(i).forEach(e=>{r=r.updateImmediateChild(e.name,e.node)}),r}return a3(o3(e.visibleWrites,t)).forEach(e=>{r=r.updateImmediateChild(e.name,e.node)}),r}function n6(e,t,n,r,i){I(r||i,`Either existingEventSnap or existingServerSnap must exist`);let a=G(t,n);if(r3(e.visibleWrites,a))return null;{let t=o3(e.visibleWrites,a);return s3(t)?i.getChild(n):c3(t,i.getChild(n))}}function r6(e,t,n,r){let i=G(t,n);return i3(e.visibleWrites,i)??(r.isCompleteForChild(n)?c3(o3(e.visibleWrites,i),r.getNode().getImmediateChild(n)):null)}function i6(e,t){return i3(e.visibleWrites,t)}function a6(e,t,n,r,i,a,o){let s,c=o3(e.visibleWrites,t),l=i3(c,H());if(l!=null)s=l;else if(n!=null)s=c3(c,n);else return[];if(!(s=s.withIndex(o)).isEmpty()&&!s.isLeafNode()){let e=[],t=o.getCompare(),n=a?s.getReverseIteratorFrom(r,o):s.getIteratorFrom(r,o),c=n.getNext();for(;c&&e.length<i;)t(c,r)!==0&&e.push(c),c=n.getNext();return e}return[]}function o6(){return{visibleWrites:_4.empty(),allWrites:[],lastWriteId:-1}}function s6(e,t,n,r){return e6(e.writeTree,e.treePath,t,n,r)}function c6(e,t){return t6(e.writeTree,e.treePath,t)}function l6(e,t,n,r){return n6(e.writeTree,e.treePath,t,n,r)}function u6(e,t){return i6(e.writeTree,G(e.treePath,t))}function d6(e,t,n,r,i,a){return a6(e.writeTree,e.treePath,t,n,r,i,a)}function f6(e,t,n){return r6(e.writeTree,e.treePath,t,n)}function p6(e,t){return m6(G(e.treePath,t),e.writeTree)}function m6(e,t){return{treePath:e,writeTree:t}}
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var h6=class{constructor(){this.changeMap=/* @__PURE__ */ new Map}trackChildChange(e){let t=e.type,n=e.childName;I(t===`child_added`||t===`child_changed`||t===`child_removed`,`Only child changes supported for tracking`),I(n!==`.priority`,`Only non-priority child changes can be tracked.`);let r=this.changeMap.get(n);if(r){let i=r.type;if(t===`child_added`&&i===`child_removed`)this.changeMap.set(n,n2(n,e.snapshotNode,r.snapshotNode));else if(t===`child_removed`&&i===`child_added`)this.changeMap.delete(n);else if(t===`child_removed`&&i===`child_changed`)this.changeMap.set(n,t2(n,r.oldSnap));else if(t===`child_changed`&&i===`child_added`)this.changeMap.set(n,e2(n,e.snapshotNode));else if(t===`child_changed`&&i===`child_changed`)this.changeMap.set(n,n2(n,e.snapshotNode,r.oldSnap));else throw td(`Illegal combination of changes: `+e+` occurred after `+r)}else this.changeMap.set(n,e)}getChanges(){return Array.from(this.changeMap.values())}};let g6=new class{getCompleteChild(e){return null}getChildAfterChild(e,t,n){return null}};var _6=class{constructor(e,t,n=null){this.writes_=e,this.viewCache_=t,this.optCompleteServerCache_=n}getCompleteChild(e){let t=this.viewCache_.eventCache;if(t.isCompleteForChild(e))return t.getNode().getImmediateChild(e);{let t=this.optCompleteServerCache_==null?this.viewCache_.serverCache:new i4(this.optCompleteServerCache_,!0,!1);return f6(this.writes_,e,t)}}getChildAfterChild(e,t,n){let r=this.optCompleteServerCache_==null?p4(this.viewCache_):this.optCompleteServerCache_,i=d6(this.writes_,r,t,1,n,e);return i.length===0?null:i[0]}};
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function eb(e,t){I(t.eventCache.getNode().isIndexed(e.filter.getIndex()),`Event snap not indexed`),I(t.serverCache.getNode().isIndexed(e.filter.getIndex()),`Server snap not indexed`)}function tb(e,t,n,r,i){let a=new h6,o,s;if(n.type===h2.OVERWRITE){let c=n;c.source.fromUser?o=ab(e,t,c.path,c.snap,r,i,a):(I(c.source.fromServer,`Unknown source.`),s=c.source.tagged||t.serverCache.isFiltered()&&!K(c.path),o=ib(e,t,c.path,c.snap,r,i,s,a))}else if(n.type===h2.MERGE){let c=n;c.source.fromUser?o=sb(e,t,c.path,c.children,r,i,a):(I(c.source.fromServer,`Unknown source.`),s=c.source.tagged||t.serverCache.isFiltered(),o=lb(e,t,c.path,c.children,r,i,s,a))}else if(n.type===h2.ACK_USER_WRITE){let s=n;o=s.revert?fb(e,t,s.path,r,i,a):ub(e,t,s.path,s.affectedTree,r,i,a)}else if(n.type===h2.LISTEN_COMPLETE)o=db(e,t,n.path,r,a);else throw td(`Unknown operation type: `+n.type);let c=a.getChanges();return nb(t,o,c),{viewCache:o,changes:c}}function nb(e,t,n){let r=t.eventCache;if(r.isFullyInitialized()){let i=r.getNode().isLeafNode()||r.getNode().isEmpty(),a=f4(e);(n.length>0||!e.eventCache.isFullyInitialized()||i&&!r.getNode().equals(a)||!r.getNode().getPriority().equals(a.getPriority()))&&n.push(_y(f4(t)))}}function rb(e,t,n,r,i,a){let o=t.eventCache;if(u6(r,n)!=null)return t;{let s,c;if(K(n)){if(I(t.serverCache.isFullyInitialized(),`If change path is empty, we must have complete server data`),t.serverCache.isFiltered()){let n=p4(t),i=c6(r,n instanceof X?n:X.EMPTY_NODE);s=e.filter.updateFullNode(t.eventCache.getNode(),i,a)}else{let n=s6(r,p4(t));s=e.filter.updateFullNode(t.eventCache.getNode(),n,a)}}else{let l=U(n);if(l===`.priority`){I(f0(n)===1,`Can't have a priority with additional path components`);let i=o.getNode();c=t.serverCache.getNode();let a=l6(r,n,i,c);s=a==null?o.getNode():e.filter.updatePriority(i,a)}else{let u=W(n),d;if(o.isCompleteForChild(l)){c=t.serverCache.getNode();let e=l6(r,n,o.getNode(),c);d=e==null?o.getNode().getImmediateChild(l):o.getNode().getImmediateChild(l).updateChild(u,e)}else d=f6(r,l,t.serverCache);s=d==null?o.getNode():e.filter.updateChild(o.getNode(),l,d,u,i,a)}}return u4(t,s,o.isFullyInitialized()||K(n),e.filter.filtersNodes())}}function ib(e,t,n,r,i,a,o,s){let c=t.serverCache,l,u=o?e.filter:e.filter.getIndexedFilter();if(K(n))l=u.updateFullNode(c.getNode(),r,null);else if(u.filtersNodes()&&!c.isFiltered()){let e=c.getNode().updateChild(n,r);l=u.updateFullNode(c.getNode(),e,null)}else{let e=U(n);if(!c.isCompleteForPath(n)&&f0(n)>1)return t;let i=W(n),a=c.getNode().getImmediateChild(e).updateChild(i,r);l=e===`.priority`?u.updatePriority(c.getNode(),a):u.updateChild(c.getNode(),e,a,i,g6,null)}let d=d4(t,l,c.isFullyInitialized()||K(n),u.filtersNodes());return rb(e,d,n,i,new _6(i,d,a),s)}function ab(e,t,n,r,i,a,o){let s=t.eventCache,c,l,u=new _6(i,t,a);if(K(n))l=e.filter.updateFullNode(t.eventCache.getNode(),r,o),c=u4(t,l,!0,e.filter.filtersNodes());else{let i=U(n);if(i===`.priority`)l=e.filter.updatePriority(t.eventCache.getNode(),r),c=u4(t,l,s.isFullyInitialized(),s.isFiltered());else{let a=W(n),l=s.getNode().getImmediateChild(i),d;if(K(a))d=r;else{let e=u.getCompleteChild(i);d=e==null?X.EMPTY_NODE:p0(a)===`.priority`&&e.getChild(g0(a)).isEmpty()?e:e.updateChild(a,r)}c=l.equals(d)?t:u4(t,e.filter.updateChild(s.getNode(),i,d,a,u,o),s.isFullyInitialized(),e.filter.filtersNodes())}}return c}function ob(e,t){return e.eventCache.isCompleteForChild(t)}function sb(e,t,n,r,i,a,o){let s=t;return r.foreach((r,c)=>{let l=G(n,r);ob(t,U(l))&&(s=ab(e,s,l,c,i,a,o))}),r.foreach((r,c)=>{let l=G(n,r);ob(t,U(l))||(s=ab(e,s,l,c,i,a,o))}),s}function cb(e,t,n){return n.foreach((e,n)=>{t=t.updateChild(e,n)}),t}function lb(e,t,n,r,i,a,o,s){if(t.serverCache.getNode().isEmpty()&&!t.serverCache.isFullyInitialized())return t;let c=t,l;l=K(n)?r:new g4(null).setTree(n,r);let u=t.serverCache.getNode();return l.children.inorderTraversal((n,r)=>{if(u.hasChild(n)){let l=cb(e,t.serverCache.getNode().getImmediateChild(n),r);c=ib(e,c,new V(n),l,i,a,o,s)}}),l.children.inorderTraversal((n,r)=>{let l=!t.serverCache.isCompleteForChild(n)&&r.value===null;if(!u.hasChild(n)&&!l){let l=cb(e,t.serverCache.getNode().getImmediateChild(n),r);c=ib(e,c,new V(n),l,i,a,o,s)}}),c}function ub(e,t,n,r,i,a,o){if(u6(i,n)!=null)return t;let s=t.serverCache.isFiltered(),c=t.serverCache;if(r.value!=null){if(K(n)&&c.isFullyInitialized()||c.isCompleteForPath(n))return ib(e,t,n,c.getNode().getChild(n),i,a,s,o);if(K(n)){let r=new g4(null);return c.getNode().forEachChild(dv,(e,t)=>{r=r.set(new V(e),t)}),lb(e,t,n,r,i,a,s,o)}return t}{let l=new g4(null);return r.foreach((e,t)=>{let r=G(n,e);c.isCompleteForPath(r)&&(l=l.set(e,c.getNode().getChild(r)))}),lb(e,t,n,l,i,a,s,o)}}function db(e,t,n,r,i){let a=t.serverCache;return rb(e,d4(t,a.getNode(),a.isFullyInitialized()||K(n),a.isFiltered()),n,r,g6,i)}function fb(e,t,n,r,i,a){let o;if(u6(r,n)!=null)return t;{let s=new _6(r,t,i),c=t.eventCache.getNode(),l;if(K(n)||U(n)===`.priority`){let n;if(t.serverCache.isFullyInitialized())n=s6(r,p4(t));else{let e=t.serverCache.getNode();I(e instanceof X,`serverChildren would be complete if leaf node`),n=c6(r,e)}n=n,l=e.filter.updateFullNode(c,n,a)}else{let i=U(n),u=f6(r,i,t.serverCache);u==null&&t.serverCache.isCompleteForChild(i)&&(u=c.getImmediateChild(i)),l=u==null?t.eventCache.getNode().hasChild(i)?e.filter.updateChild(c,i,X.EMPTY_NODE,W(n),s,a):c:e.filter.updateChild(c,i,u,W(n),s,a),l.isEmpty()&&t.serverCache.isFullyInitialized()&&(o=s6(r,p4(t))).isLeafNode()&&(l=e.filter.updateFullNode(l,o,a))}return o=t.serverCache.isFullyInitialized()||u6(r,H())!=null,u4(t,l,o,e.filter.filtersNodes())}}
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function pb(e,t){let n=p4(e.viewCache_);return n&&(e.query._queryParams.loadsAllData()||!K(t)&&!n.getImmediateChild(U(t)).isEmpty())?n.getChild(t):null}function mb(e,t,n,r){t.type===h2.MERGE&&t.source.queryId!==null&&(I(p4(e.viewCache_),`We should always have a full cache before handling merges`),I(f4(e.viewCache_),`Missing event cache, even though we have a server cache`));let i=e.viewCache_,a=tb(e.processor_,i,t,n,r);return eb(e.processor_,a.viewCache),I(a.viewCache.serverCache.isFullyInitialized()||!i.serverCache.isFullyInitialized(),`Once a server snap is complete, it should never go back`),e.viewCache_=a.viewCache,hb(e,a.changes,a.viewCache.eventCache.getNode(),null)}function hb(e,t,n,r){let i=r?[r]:e.eventRegistrations_;return a4(e.eventGenerator_,t,n,i)}
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
let gb;function _b(e,t,n,r){let i=t.source.queryId;if(i!==null){let a=e.views.get(i);return I(a!=null,`SyncTree gave us an op for an invalid query.`),mb(a,t,n,r)}{let i=[];for(let a of e.views.values())i=i.concat(mb(a,t,n,r));return i}}function e8(e,t){let n=null;for(let r of e.views.values())n||=pb(r,t);return n}
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
let t8;var n8=class{constructor(e){this.listenProvider_=e,this.syncPointTree_=new g4(null),this.pendingWriteTree_=o6(),this.tagToQueryMap=/* @__PURE__ */ new Map,this.queryToTagMap=/* @__PURE__ */ new Map}};function r8(e,t,n,r,i){return d3(e.pendingWriteTree_,t,n,r,i),i?u8(e,new n4(g2(),t,n)):[]}function i8(e,t,n=!1){let r=f3(e.pendingWriteTree_,t);if(p3(e.pendingWriteTree_,t)){let t=new g4(null);return r.snap==null?m_(r.children,e=>{t=t.set(new V(e),!0)}):t=t.set(H(),!0),u8(e,new t4(r.path,t,n))}return[]}function a8(e,t,n){return u8(e,new n4(_2(),t,n))}function o8(e,t,n){let r=g4.fromObject(n);return u8(e,new r4(_2(),t,r))}function s8(e,t,n,r){let i=p8(e,r);if(i!=null){let r=m8(i),a=r.path,o=r.queryId,s=_0(a,t);return h8(e,a,new n4(e4(o),s,n))}return[]}function c8(e,t,n,r){let i=p8(e,r);if(i){let r=m8(i),a=r.path,o=r.queryId,s=_0(a,t),c=g4.fromObject(n);return h8(e,a,new r4(e4(o),s,c))}return[]}function l8(e,t,n){return e6(e.pendingWriteTree_,t,e.syncPointTree_.findOnPath(t,(e,n)=>{let r=e8(n,_0(e,t));if(r)return r}),n,!0)}function u8(e,t){return d8(t,e.syncPointTree_,null,u3(e.pendingWriteTree_,H()))}function d8(e,t,n,r){if(K(e.path))return f8(e,t,n,r);{let i=t.get(H());n==null&&i!=null&&(n=e8(i,H()));let a=[],o=U(e.path),s=e.operationForChild(o),c=t.children.get(o);if(c&&s){let e=n?n.getImmediateChild(o):null,t=p6(r,o);a=a.concat(d8(s,c,e,t))}return i&&(a=a.concat(_b(i,e,r,n))),a}}function f8(e,t,n,r){let i=t.get(H());n==null&&i!=null&&(n=e8(i,H()));let a=[];return t.children.inorderTraversal((t,i)=>{let o=n?n.getImmediateChild(t):null,s=p6(r,t),c=e.operationForChild(t);c&&(a=a.concat(f8(c,i,o,s)))}),i&&(a=a.concat(_b(i,e,r,n))),a}function p8(e,t){return e.tagToQueryMap.get(t)}function m8(e){let t=e.indexOf(`$`);return I(t!==-1&&t<e.length-1,`Bad queryKey.`),{queryId:e.substr(t+1),path:new V(e.substr(0,t))}}function h8(e,t,n){let r=e.syncPointTree_.get(t);return I(r,`Missing sync point for query tag that we're tracking`),_b(r,n,u3(e.pendingWriteTree_,t),null)}
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var g8=class e{constructor(e){this.node_=e}getImmediateChild(t){let n=this.node_.getImmediateChild(t);return new e(n)}node(){return this.node_}},_8=class e{constructor(e,t){this.syncTree_=e,this.path_=t}getImmediateChild(t){let n=G(this.path_,t);return new e(this.syncTree_,n)}node(){return l8(this.syncTree_,this.path_)}};let ex=function(e){return e||={},e.timestamp=e.timestamp||(/* @__PURE__ */ new Date()).getTime(),e},tx=function(e,t,n){if(!e||typeof e!=`object`)return e;if(I(`.sv`in e,`Unexpected leaf node or priority contents`),typeof e[`.sv`]==`string`)return nx(e[`.sv`],t,n);if(typeof e[`.sv`]==`object`)return rx(e[`.sv`],t);I(!1,`Unexpected server value: `+JSON.stringify(e,null,2))},nx=function(e,t,n){if(e===`timestamp`)return n.timestamp;I(!1,`Unexpected server value: `+e)},rx=function(e,t,n){e.hasOwnProperty(`increment`)||I(!1,`Unexpected server value: `+JSON.stringify(e,null,2));let r=e.increment;typeof r!=`number`&&I(!1,`Unexpected increment value: `+r);let i=t.node();if(I(i!=null,`Expected ChildrenNode.EMPTY_NODE for nulls`),!i.isLeafNode())return r;let a=i.getValue();return typeof a==`number`?a+r:r},ix=function(e,t,n,r){return ox(t,new _8(n,e),r)},ax=function(e,t,n){return ox(e,new g8(t),n)};function ox(e,t,n){let r=e.getPriority().val(),i=tx(r,t.getImmediateChild(`.priority`),n),a;if(e.isLeafNode()){let r=e,a=tx(r.getValue(),t,n);return a!==r.getValue()||i!==r.getPriority().val()?new iy(a,Z(i)):e}{let r=e;return a=r,i!==r.getPriority().val()&&(a=a.updatePriority(new iy(i))),r.forEachChild(Y,(e,r)=>{let i=ox(r,t.getImmediateChild(e),n);i!==r&&(a=a.updateImmediateChild(e,i))}),a}}
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var sx=class{constructor(e=``,t=null,n={children:{},childCount:0}){this.name=e,this.parent=t,this.node=n}};function cx(e,t){let n=t instanceof V?t:new V(t),r=e,i=U(n);for(;i!==null;){let e=df(r.node.children,i)||{children:{},childCount:0};r=new sx(i,r,e),n=W(n),i=U(n)}return r}function lx(e){return e.node.value}function ux(e,t){e.node.value=t,_x(e)}function dx(e){return e.node.childCount>0}function fx(e){return lx(e)===void 0&&!dx(e)}function px(e,t){m_(e.node.children,(n,r)=>{t(new sx(n,e,r))})}function mx(e,t,n,r){n&&!r&&t(e),px(e,e=>{mx(e,t,!0,r)}),n&&r&&t(e)}function hx(e,t,n){let r=n?e:e.parent;for(;r!==null;){if(t(r))return!0;r=r.parent}return!1}function gx(e){return new V(e.parent===null?e.name:gx(e.parent)+`/`+e.name)}function _x(e){e.parent!==null&&e5(e.parent,e.name,e)}function e5(e,t,n){let r=fx(n),i=uf(e.node.children,t);r&&i?(delete e.node.children[t],e.node.childCount--,_x(e)):!r&&!i&&(e.node.children[t]=n.node,e.node.childCount++,_x(e))}
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
let t5=/[\[\].#$\/\u0000-\u001F\u007F]/,n5=/[\[\].#$\u0000-\u001F\u007F]/,r5=function(e){return typeof e==`string`&&e.length!==0&&!t5.test(e)},i5=function(e){return typeof e==`string`&&e.length!==0&&!n5.test(e)},a5=function(e){return e&&=e.replace(/^\/*\.info(\/|$)/,`/`),i5(e)},o5=function(e,t,n){let r=n instanceof V?new nv(n,e):n;if(t===void 0)throw Error(e+`contains undefined `+ov(r));if(typeof t==`function`)throw Error(e+`contains a function `+ov(r)+` with contents = `+t.toString());if(a_(t))throw Error(e+`contains `+t.toString()+` `+ov(r));if(typeof t==`string`&&t.length>0xa00000/3&&ep(t)>0xa00000)throw Error(e+`contains a string greater than 10485760 utf8 bytes `+ov(r)+` ('`+t.substring(0,50)+`...')`);if(t&&typeof t==`object`){let n=!1,i=!1;if(m_(t,(t,a)=>{if(t===`.value`)n=!0;else if(t!==`.priority`&&t!==`.sv`&&(i=!0,!r5(t)))throw Error(e+` contains an invalid key (`+t+`) `+ov(r)+`.  Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`);rv(r,t),o5(e,a,r),iv(r)}),n&&i)throw Error(e+` contains ".value" child `+ov(r)+` in addition to actual children.`)}},s5=function(e,t){let n=t.path.toString();if(typeof t.repoInfo.host!=`string`||t.repoInfo.host.length===0||!r5(t.repoInfo.namespace)&&t.repoInfo.host.split(`:`)[0]!==`localhost`||n.length!==0&&!a5(n))throw Error(gf(e,`url`)+`must be a valid firebase URL and the path can't contain ".", "#", "$", "[", or "]".`)};
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var c5=class{constructor(){this.eventLists_=[],this.recursionDepth_=0}};function l5(e,t){let n=null;for(let r=0;r<t.length;r++){let i=t[r],a=i.getPath();n!==null&&!ev(a,n.path)&&(e.eventLists_.push(n),n=null),n===null&&(n={events:[],path:a}),n.events.push(i)}n&&e.eventLists_.push(n)}function u5(e,t,n){l5(e,n),d5(e,e=>tv(e,t)||tv(t,e))}function d5(e,t){e.recursionDepth_++;let n=!0;for(let r=0;r<e.eventLists_.length;r++){let i=e.eventLists_[r];i&&(t(i.path)?(f5(e.eventLists_[r]),e.eventLists_[r]=null):n=!1)}n&&(e.eventLists_=[]),e.recursionDepth_--}function f5(e){for(let t=0;t<e.events.length;t++){let n=e.events[t];if(n!==null){e.events[t]=null;let r=n.getEventRunner();gg&&z(`event: `+n.toString()),n1(r)}}}
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var p5=class{constructor(e,t,n,r){this.repoInfo_=e,this.forceRestClient_=t,this.authTokenProvider_=n,this.appCheckProvider_=r,this.dataUpdateCount=0,this.statsListener_=null,this.eventQueue_=new c5,this.nextWriteId_=1,this.interceptServerDataCallback_=null,this.onDisconnect_=l2(),this.transactionQueueTree_=new sx,this.persistentConnection_=null,this.key=this.repoInfo_.toURLString()}toString(){return(this.repoInfo_.secure?`https://`:`http://`)+this.repoInfo_.host}};function m5(e,t,n){if(e.stats_=_1(e.repoInfo_),e.forceRestClient_||r1())e.server_=new s2(e.repoInfo_,(t,n,r,i)=>{_5(e,t,n,r,i)},e.authTokenProvider_,e.appCheckProvider_),setTimeout(()=>e7(e,!0),0);else{if(n!=null){if(typeof n!=`object`)throw Error(`Only objects are supported for option databaseAuthVariableOverride`);try{L(n)}catch(e){throw Error(`Invalid authOverride provided: `+e)}}e.persistentConnection_=new cv(e.repoInfo_,t,(t,n,r,i)=>{_5(e,t,n,r,i)},t=>{e7(e,t)},t=>{t7(e,t)},e.authTokenProvider_,e.appCheckProvider_,n),e.server_=e.persistentConnection_}e.authTokenProvider_.addTokenChangeListener(t=>{e.server_.refreshAuthToken(t)}),e.appCheckProvider_.addTokenChangeListener(t=>{e.server_.refreshAppCheckToken(t.token)}),e.statsReporter_=e0(e.repoInfo_,()=>new m2(e.stats_,e.server_)),e.infoData_=new c2,e.infoSyncTree_=new n8({startListening:(t,n,r,i)=>{let a=[],o=e.infoData_.getNode(t._path);return o.isEmpty()||(a=a8(e.infoSyncTree_,t._path,o),setTimeout(()=>{i(`ok`)},0)),a},stopListening:()=>{}}),n7(e,`connected`,!1),e.serverSyncTree_=new n8({startListening:(t,n,r,i)=>(e.server_.listen(t,r,n,(n,r)=>{let a=i(n,r);u5(e.eventQueue_,t._path,a)}),[]),stopListening:(t,n)=>{e.server_.unlisten(t,n)}})}function h5(e){let t=e.infoData_.getNode(new V(`.info/serverTimeOffset`)).val()||0;return(/* @__PURE__ */ new Date()).getTime()+t}function g5(e){return ex({timestamp:h5(e)})}function _5(e,t,n,r,i){e.dataUpdateCount++;let a=new V(t);n=e.interceptServerDataCallback_?e.interceptServerDataCallback_(t,n):n;let o=[];if(i){if(r){let t=pf(n,e=>Z(e));o=c8(e.serverSyncTree_,a,t,i)}else{let t=Z(n);o=s8(e.serverSyncTree_,a,t,i)}}else if(r){let t=pf(n,e=>Z(e));o=o8(e.serverSyncTree_,a,t)}else{let t=Z(n);o=a8(e.serverSyncTree_,a,t)}let s=a;o.length>0&&(s=u7(e,a)),u5(e.eventQueue_,s,o)}function e7(e,t){n7(e,`connected`,t),t===!1&&i7(e)}function t7(e,t){m_(t,(t,n)=>{n7(e,t,n)})}function n7(e,t,n){let r=new V(`/.info/`+t),i=Z(n);e.infoData_.updateSnapshot(r,i);let a=a8(e.infoSyncTree_,r,i);u5(e.eventQueue_,r,a)}function r7(e){return e.nextWriteId_++}function i7(e){o7(e,`onDisconnectEvents`);let t=g5(e),n=l2();d2(e.onDisconnect_,H(),(r,i)=>{let a=ix(r,i,e.serverSyncTree_,t);u2(n,r,a)});let r=[];d2(n,H(),(t,n)=>{r=r.concat(a8(e.serverSyncTree_,t,n)),u7(e,g7(e,t))}),e.onDisconnect_=l2(),u5(e.eventQueue_,H(),r)}function a7(e){e.persistentConnection_&&e.persistentConnection_.interrupt(`repo_interrupt`)}function o7(e,...t){let n=``;e.persistentConnection_&&(n=e.persistentConnection_.id+`:`),z(n,...t)}function s7(e,t,n){return l8(e.serverSyncTree_,t,n)||X.EMPTY_NODE}function c7(e,t=e.transactionQueueTree_){if(t||h7(e,t),lx(t)){let n=p7(e,t);I(n.length>0,`Sending zero length transaction queue`),n.every(e=>e.status===0)&&l7(e,gx(t),n)}else dx(t)&&px(t,t=>{c7(e,t)})}function l7(e,t,n){let r=s7(e,t,n.map(e=>e.currentWriteId)),i=r,a=r.hash();for(let e=0;e<n.length;e++){let r=n[e];I(r.status===0,`tryToSendTransactionQueue_: items in queue should all be run.`),r.status=1,r.retryCount++;let a=_0(t,r.path);i=i.updateChild(a,r.currentOutputSnapshotRaw)}let o=i.val(!0),s=t;e.server_.put(s.toString(),o,r=>{o7(e,`transaction put response`,{path:s.toString(),status:r});let i=[];if(r===`ok`){let r=[];for(let t=0;t<n.length;t++)n[t].status=2,i=i.concat(i8(e.serverSyncTree_,n[t].currentWriteId)),n[t].onComplete&&r.push(()=>n[t].onComplete(null,!0,n[t].currentOutputSnapshotResolved)),n[t].unwatcher();h7(e,cx(e.transactionQueueTree_,t)),c7(e,e.transactionQueueTree_),u5(e.eventQueue_,t,i);for(let e=0;e<r.length;e++)n1(r[e])}else{if(r===`datastale`)for(let e=0;e<n.length;e++)n[e].status===3?n[e].status=4:n[e].status=0;else{B(`transaction at `+s.toString()+` failed: `+r);for(let e=0;e<n.length;e++)n[e].status=4,n[e].abortReason=r}u7(e,t)}},a)}function u7(e,t){let n=f7(e,t),r=gx(n);return d7(e,p7(e,n),r),r}function d7(e,t,n){if(t.length===0)return;let r=[],i=[],a=t.filter(e=>e.status===0).map(e=>e.currentWriteId);for(let o=0;o<t.length;o++){let s=t[o],c=_0(n,s.path),l=!1,u;if(I(c!==null,`rerunTransactionsUnderNode_: relativePath should not be null.`),s.status===4)l=!0,u=s.abortReason,i=i.concat(i8(e.serverSyncTree_,s.currentWriteId,!0));else if(s.status===0){if(s.retryCount>=25)l=!0,u=`maxretry`,i=i.concat(i8(e.serverSyncTree_,s.currentWriteId,!0));else{let n=s7(e,s.path,a);s.currentInputSnapshot=n;let r=t[o].update(n.val());if(r!==void 0){o5(`transaction failed: Data returned `,r,s.path);let t=Z(r);typeof r==`object`&&r&&uf(r,`.priority`)||(t=t.updatePriority(n.getPriority()));let o=s.currentWriteId,c=g5(e),l=ax(t,n,c);s.currentOutputSnapshotRaw=t,s.currentOutputSnapshotResolved=l,s.currentWriteId=r7(e),a.splice(a.indexOf(o),1),i=i.concat(r8(e.serverSyncTree_,s.path,l,s.currentWriteId,s.applyLocally)),i=i.concat(i8(e.serverSyncTree_,o,!0))}else l=!0,u=`nodata`,i=i.concat(i8(e.serverSyncTree_,s.currentWriteId,!0))}}u5(e.eventQueue_,n,i),i=[],l&&(t[o].status=2,(function(e){setTimeout(e,0)})(t[o].unwatcher),t[o].onComplete&&(u===`nodata`?r.push(()=>t[o].onComplete(null,!1,t[o].currentInputSnapshot)):r.push(()=>t[o].onComplete(Error(u),!1,null))))}h7(e,e.transactionQueueTree_);for(let e=0;e<r.length;e++)n1(r[e]);c7(e,e.transactionQueueTree_)}function f7(e,t){let n,r=e.transactionQueueTree_;for(n=U(t);n!==null&&lx(r)===void 0;)r=cx(r,n),t=W(t),n=U(t);return r}function p7(e,t){let n=[];return m7(e,t,n),n.sort((e,t)=>e.order-t.order),n}function m7(e,t,n){let r=lx(t);if(r)for(let e=0;e<r.length;e++)n.push(r[e]);px(t,t=>{m7(e,t,n)})}function h7(e,t){let n=lx(t);if(n){let e=0;for(let t=0;t<n.length;t++)n[t].status!==2&&(n[e]=n[t],e++);n.length=e,ux(t,n.length>0?n:void 0)}px(t,t=>{h7(e,t)})}function g7(e,t){let n=gx(f7(e,t)),r=cx(e.transactionQueueTree_,t);return hx(r,t=>{_7(e,t)}),_7(e,r),mx(r,t=>{_7(e,t)}),n}function _7(e,t){let n=lx(t);if(n){let r=[],i=[],a=-1;for(let t=0;t<n.length;t++)n[t].status===3||(n[t].status===1?(I(a===t-1,`All SENT items should be at beginning of queue.`),a=t,n[t].status=3,n[t].abortReason=`set`):(I(n[t].status===0,`Unexpected transaction status in abort`),n[t].unwatcher(),i=i.concat(i8(e.serverSyncTree_,n[t].currentWriteId,!0)),n[t].onComplete&&r.push(n[t].onComplete.bind(null,/* @__PURE__ */ Error(`set`),!1,null))));a===-1?ux(t,void 0):n.length=a+1,u5(e.eventQueue_,gx(t),i);for(let e=0;e<r.length;e++)n1(r[e])}}
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
function e9(e){let t=``,n=e.split(`/`);for(let e=0;e<n.length;e++)if(n[e].length>0){let r=n[e];try{r=decodeURIComponent(r.replace(/\+/g,` `))}catch{}t+=`/`+r}return t}function t9(e){let t={};e.charAt(0)===`?`&&(e=e.substring(1));for(let n of e.split(`&`)){if(n.length===0)continue;let r=n.split(`=`);r.length===2?t[decodeURIComponent(r[0])]=decodeURIComponent(r[1]):B(`Invalid query segment '${n}' in query '${e}'`)}return t}let n9=function(e,t){let n=r9(e),r=n.namespace;n.domain===`firebase.com`&&r_(n.host+` is no longer supported. Please use <YOUR FIREBASE>.firebaseio.com instead`),r&&r!==`undefined`||n.domain===`localhost`||r_(`Cannot parse Firebase url. Please use https://<YOUR FIREBASE>.firebaseio.com`),n.secure||i_();let i=n.scheme===`ws`||n.scheme===`wss`;return{repoInfo:new d1(n.host,n.secure,r,i,t,``,r!==n.subdomain),path:new V(n.pathString)}},r9=function(e){let t=``,n=``,r=``,i=``,a=``,o=!0,s=`https`,c=443;if(typeof e==`string`){let l=e.indexOf(`//`);l>=0&&(s=e.substring(0,l-1),e=e.substring(l+2));let u=e.indexOf(`/`);u===-1&&(u=e.length);let d=e.indexOf(`?`);d===-1&&(d=e.length),t=e.substring(0,Math.min(u,d)),u<d&&(i=e9(e.substring(u,d)));let f=t9(e.substring(Math.min(e.length,d)));(l=t.indexOf(`:`))>=0?(o=s===`https`||s===`wss`,c=parseInt(t.substring(l+1),10)):l=t.length;let p=t.slice(0,l);if(p.toLowerCase()===`localhost`)n=`localhost`;else if(p.split(`.`).length<=2)n=p;else{let e=t.indexOf(`.`);r=t.substring(0,e).toLowerCase(),n=t.substring(e+1),a=r}`ns`in f&&(a=f.ns)}return{host:t,port:c,domain:n,subdomain:r,secure:o,scheme:s,pathString:i,namespace:a}};
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2021 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
var i9=class e{constructor(e,t,n,r){this._repo=e,this._path=t,this._queryParams=n,this._orderByCalled=r}get key(){return K(this._path)?null:p0(this._path)}get ref(){return new a9(this._repo,this._path)}get _queryIdentifier(){let e=o2(this._queryParams),t=f_(e);return t===`{}`?`default`:t}get _queryObject(){return o2(this._queryParams)}isEqual(t){if(!((t=tp(t))instanceof e))return!1;let n=this._repo===t._repo,r=ev(this._path,t._path),i=this._queryIdentifier===t._queryIdentifier;return n&&r&&i}toJSON(){return this.toString()}toString(){return this._repo.toString()+m0(this._path)}},a9=class e extends i9{constructor(e,t){super(e,t,new i2,!1)}get parent(){let t=g0(this._path);return t===null?null:new e(this._repo,t)}get root(){let e=this;for(;e.parent!==null;)e=e.parent;return e}};(function(e){I(!gb,`__referenceConstructor has already been defined`),gb=e})(a9),function(e){I(!t8,`__referenceConstructor has already been defined`),t8=e}(a9);
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
let o9={};function s9(e,t,n,r,i){let a=r||e.options.databaseURL;a===void 0&&(e.options.projectId||r_(`Can't determine Firebase Database URL. Be sure to include  a Project ID when calling firebase.initializeApp().`),z(`Using default host for project `,e.options.projectId),a=`${e.options.projectId}-default-rtdb.firebaseio.com`);let o=n9(a,i),s=o.repoInfo,c,l;typeof process<`u`&&(l={}.FIREBASE_DATABASE_EMULATOR_HOST),l?(c=!0,a=`http://${l}?ns=${s.namespace}`,o=n9(a,i),s=o.repoInfo):c=!o.repoInfo.secure;let u=i&&c?new s1(s1.OWNER):new o1(e.name,e.options,t);return s5(`Invalid Firebase Database URL`,o),K(o.path)||r_(`Database URL must point to the root of a Firebase Database (not including a child path).`),new u9(l9(s,e,u,new a1(e,n)),e)}function c9(e,t){let n=o9[t];n&&n[e.key]===e||r_(`Database ${t}(${e.repoInfo_}) has already been deleted.`),a7(e),delete n[e.key]}function l9(e,t,n,r){let i=o9[t.name];i||(i={},o9[t.name]=i);let a=i[e.toURLString()];return a&&r_(`Database initialized multiple times. Please make sure the format of the database URL matches with each database() call.`),a=new p5(e,!1,n,r),i[e.toURLString()]=a,a}var u9=class{constructor(e,t){this._repoInternal=e,this.app=t,this.type=`database`,this._instanceStarted=!1}get _repo(){return this._instanceStarted||=(m5(this._repoInternal,this.app.options.appId,this.app.options.databaseAuthVariableOverride),!0),this._repoInternal}get _root(){return this._rootInternal||=new a9(this._repo,H()),this._rootInternal}_delete(){return this._rootInternal!==null&&(c9(this._repo,this.app.name),this._repoInternal=null,this._rootInternal=null),Promise.resolve()}_checkNotDeleted(e){this._rootInternal===null&&r_(`Cannot call `+e+` on a deleted database.`)}};
/**
* @license
* Copyright 2021 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2023 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
cv.prototype.simpleListen=function(e,t){this.sendRequest(`q`,{p:e},t)},cv.prototype.echo=function(e,t){this.sendRequest(`echo`,{d:e},t)},function(e){og(`11.10.0`),ah(new np(`database`,(e,{instanceIdentifier:t})=>s9(e.getProvider(`app`).getImmediate(),e.getProvider(`auth-internal`),e.getProvider(`app-check-internal`),t),`PUBLIC`).setMultipleInstances(!0)),ch(rg,ig,e),ch(rg,ig,`esm2017`)}();let d9=e=>({paid:Object.values(e.paid).reduce((e,t)=>e+t,0),yes:Object.values(e.votes).filter(Boolean).length,need:Math.floor(e.members.length/2)+1});function Q(e,t=`rejected`){if(!e)throw Error(t)}function f9(e,t){return Q(t&&Number.isSafeInteger(t.x)&&Number.isSafeInteger(t.z)&&F(e,t)),{x:t.x,z:t.z}}function p9(e,t,n){let r=pl({...e,cash:1/0,peak:1/0},{type:t,at:n,turn:0});return{...r,stamp:r.cells.map(j).join(`|`),cost:le(t)}}let m9=e=>Number.isSafeInteger(e)&&e>0;function h9(e,t){return{...e,last:void 0,history:e.history?.filter(e=>!e.ids?.some(e=>t.includes(e)))}}function g9(e,t,n){Q(Number.isSafeInteger(e.players[t].cash+n),`amount`),e.players[t].cash+=n}function _9(e,t){for(let[n,r]of Object.entries(t.paid))g9(e,n,r);t.state=`cancelled`}function eS(e,t,n){let r=p9(e.city,n.kind,n.at);return!r.error&&r.stamp===n.site&&r.cells.every(e=>!t.plots[j(e)])?r:null}function tS(e,t,n){let r=structuredClone(e.council??{serial:0,projects:[],notes:[],plots:{},deals:[]}),i=e.players[t];if(`at`in n){let a=f9(e.city,n.at),s=j(a),c=e.city.board[s];if(n.op===`note`){let e=_e(n.text);Q(e!==null),r.notes=r.notes.filter(e=>e.uid!==t||j(e.at)!==s),e&&(Q(r.notes.filter(e=>e.uid===t).length<12),r.notes.push({uid:t,at:a,text:e}))}else if(n.op===`claim`)Q(!e.city.estates,`owner`),Q(!r.plots[s]&&!o(e.city.board)[s]&&(e.city.steady||!f(a.x,a.z))&&!A(a)&&!v(a.x,a.z,gc(e.city))?.water),Q(!r.projects.some(e=>e.state===`open`&&e.site.split(`|`).includes(s))),Q(i.cash>=100,`amount`),i.cash-=100,r.plots[s]=t;else if(n.op===`offer`)Q(typeof n.buyer==`string`&&n.buyer!==t&&Object.hasOwn(e.players,n.buyer)&&m9(n.amount)),Q(!r.deals.some(e=>e.state===`open`&&j(e.at)===s)),e.city.estates&&Q(n.mode===`access`,`owner`),n.mode===`land`?Q(r.plots[s]===t&&!o(e.city.board)[s],`owner`):(Q(c&&c.owner===t&&S(c.kind),`owner`),n.mode===`access`?Q(C(c.kind)&&c.kind!==`fund`&&!c.contracts?.includes(n.buyer)&&N(e.city.board).has(s)):Q(n.mode===`sale`&&!c.contracts?.length)),r.deals.push({id:++r.serial,mode:n.mode,seller:t,buyer:n.buyer,at:a,amount:n.amount,state:`open`,title:c?.kind??``});else{Q(n.op===`propose`&&ce(n.kind)&&!r.projects.some(e=>e.state===`open`));let i=p9(e.city,n.kind,a);Q(!e.city.pacts?.some(e=>e.active&&e.at&&i.cells.some(t=>j(t)===j(e.at)))),e.city.boulevard&&Q(on(e.city,t,i.cells),`owner`),e.city.estates&&Q(i.cells.every(t=>!or(e.city,t)),`estateForeign`),Q(!i.error&&i.cells.every(e=>!r.plots[j(e)])),r.projects.push({id:++r.serial,kind:n.kind,at:a,site:i.stamp,author:t,members:Object.keys(e.players),votes:{[t]:!0},paid:{},state:`open`})}}else if(n.op===`release`){let i=r.deals.find(e=>e.id===n.id&&e.state===`done`&&e.mode===`access`&&e.buyer===t);Q(i);let a=j(i.at),o=e.city.board[a];Q(o?.contracts?.includes(t)),e.city={...h9(e.city,[a]),board:{...e.city.board,[a]:{...o,contracts:o.contracts.filter(e=>e!==t)}}},i.state=`released`}else if(n.op===`accept`||n.op===`decline`){let a=r.deals.find(e=>e.id===n.id&&e.state===`open`);if(Q(a&&(t===a.buyer||t===a.seller),`owner`),n.op===`decline`)a.state=`cancelled`;else{Q(t===a.buyer,`owner`),Q(i.cash>=a.amount,`amount`);let n=j(a.at),s=e.city.board[n];if(a.mode===`land`)Q(!o(e.city.board)[n]&&r.plots[n]===a.seller),r.plots[n]=t;else{Q(s?.owner===a.seller&&s.kind===a.title),a.mode===`access`&&Q(N(e.city.board).has(n)&&!s.contracts?.includes(t));let i=a.mode===`sale`?{...s,owner:t}:{...s,contracts:[...s.contracts??[],t]};if(a.mode===`sale`)for(let e of J(s))r.plots[j(e)]===a.seller&&(r.plots[j(e)]=t);e.city={...h9(e.city,[n]),board:{...e.city.board,[n]:i}}}g9(e,a.seller,a.amount),i.cash-=a.amount,a.state=`done`}}else{let a=r.projects.find(e=>e.id===n.id&&e.state===`open`);Q(a);let{yes:o,need:s,paid:c}=d9(a);if(n.op===`cancel`)Q(t===a.author||t===e.host,`owner`),_9(e,a);else if(n.op===`vote`)Q(a.members.includes(t)&&typeof n.yes==`boolean`&&o<s),a.votes[t]=n.yes,Object.values(a.votes).filter(e=>!e).length>a.members.length-s&&_9(e,a);else if(n.op===`withdraw`)Q(a.paid[t]>0),g9(e,t,a.paid[t]),delete a.paid[t];else{Q(n.op===`give`&&o>=s),Q(m9(n.amount)&&n.amount<=i.cash&&c+n.amount<=le(a.kind),`amount`);let l=eS(e,r,a);if(Q(l),i.cash-=n.amount,a.paid[t]=(a.paid[t]??0)+n.amount,c+n.amount===le(a.kind)){let t=a.kind===`bridge`?l.cells.map(j):[j(a.at)];for(let e of t)l.board[e]={...l.board[e],shared:!0,paid:0};e.city={...h9(e.city,t),board:l.board},a.state=`built`,e.city={...e.city,contributors:[.../* @__PURE__ */ new Set([...e.city.contributors??[],...Object.keys(a.paid)])]}}}}e.council=r,e.rev++}function nS(e,t,n,r){if(!e.council)return;let i=e.council,a=o(n.board),s=fn(n.board);for(let[o,c]of Object.entries(i.plots)){let i=a[o];s.has(o)&&!fn(e.city.board).has(o)&&Q(c===t,`owner`),i&&!e.city.board[j(i)]&&Q(c===t,`owner`);let[l,u]=o.split(`,`).map(Number);Q(F(n,{x:l,z:u})&&!v(l,u,gc(n))?.water),r.type===`grade`&&Math.abs(r.at.x-l)<=2&&Math.abs(r.at.z-u)<=2&&Q(c===t,`owner`)}for(let t of i.projects)t.state===`open`&&Q(eS({...e,city:n},i,t));for(let e of i.deals)if(e.state===`open`){let t=j(e.at);e.mode===`land`?Q(!a[t]):Q(n.board[t]?.owner===e.seller&&n.board[t]?.kind===e.title)}for(let[t,r]of Object.entries(e.city.board))(r.shared&&r.by===void 0||r.contracts?.length)&&Q(n.board[t]?.kind===r.kind&&n.board[t]?.contracts===r.contracts&&n.board[t]?.shared===r.shared,`owner`)}let rS={green:{base:`park`,cost:360,icon:`🌿`},bazaar:{base:`bakery`,cost:420,icon:`🧺`},science:{base:`library`,cost:500,icon:`🔭`}};function iS(e,t){let n=N(e.board),r=e.specialties?.[t],i=r?.path,a=Object.values(e.board).filter(e=>e.owner===t),o=a.filter(e=>n.has(j(e))&&!e.incident),s=o.reduce((e,t)=>e+ti(t),0),c=a.find(e=>e.signature);return{path:i,people:s,landmark:c,options:i?o.filter(e=>e.kind===rS[i].base):[],enabled:!!c&&o.includes(c),wait:r?Math.max(0,r.since+14-e.day):0}}function aS(e,t,n){let r=e.city,i=e.players[t];if(!r.competition||!r.wards?.some(e=>e.owner===t)||typeof n.path!=`string`||!Object.hasOwn(rS,n.path))throw Error(`specialty`);let a=iS(r,t);if(a.people<8)throw Error(`specialty`);let o={...r.board},s,c;if(n.op===`choose`){if(a.path===n.path||a.wait||a.landmark?.incident)throw Error(`specialty`);if(s=a.landmark,c=a.path?150:0,s){let{signature:e,...t}=s;o[j(s)]=t}}else{if(n.op!==`upgrade`||a.path!==n.path||a.landmark||!n.at||!Number.isSafeInteger(n.at.x)||!Number.isSafeInteger(n.at.z)||(s=o[j(n.at)],!a.options.includes(s)))throw Error(`specialty`);c=rS[n.path].cost,o[j(s)]={...s,signature:n.path}}if(i.cash<c)throw Error(`funds`);i.cash-=c,e.city={...r,board:o,...n.op===`choose`?{specialties:{...r.specialties,[t]:{path:n.path,since:r.day}}}:{},...s?{last:void 0,history:r.history?.filter(e=>!e.ids?.includes(j(s)))}:{}},e.rev++}function oS(e){if(!e.specialties)return;let t=/* @__PURE__ */ new Set;for(let n of Object.values(e.board))if(n.signature){if(!n.owner||t.has(n.owner)||e.specialties[n.owner]?.path!==n.signature||rS[n.signature].base!==n.kind)throw Error(`specialty`);t.add(n.owner)}}let sS=[{sector:`homes`,name:`Küçük ev`,detail:`Tek katlı, bahçeli`,color:`#86d957`,lots:[`house`,`cabin`,`bungalow`,`stone`]},{sector:`shops`,name:`Mahalle dükkânı`,detail:`Market, fırın, kafe`,color:`#55c3ff`,lots:[`market`,`pharmacy`,`cafe`,`bakery`,`book`,`barber`,`flower`,`pizza`,`toy`,`burger`,`patisserie`,`bike`,`ice`,`vet`]},{sector:`industry`,name:`Küçük atölye`,detail:`Değirmen, süt, meyve suyu`,color:`#ffd24a`,lots:[`mill`,`dairy`,`juice`]},{sector:`homes`,name:`Gecekondu`,detail:`Ucuz, kalabalık, az vergi`,color:`#c5e86c`,lots:[`shack`]},{sector:`homes`,name:`Müstakil`,detail:`İki katlı aile evleri`,color:`#4fc45f`,lots:[`family`,`terrace`,`duplex`,`chalet`]},{sector:`homes`,name:`Villa`,detail:`Geniş arsa, yüksek vergi`,color:`#2fae83`,lots:[`villa`,`mansion`]},{sector:`homes`,name:`Apartman`,detail:`Orta yoğunluk`,color:`#23914a`,lots:[`flats`,`studio`,`loft`]},{sector:`homes`,name:`Yüksek blok`,detail:`Çok katlı konut kuleleri`,color:`#136b3a`,lots:[`residence`,`tower`]},{sector:`shops`,name:`Cadde mağazası`,detail:`Moda, lokanta, banka`,color:`#2f8dff`,lots:[`fashion`,`restaurant`,`gym`,`tech`,`furniture`,`bank`]},{sector:`shops`,name:`Büyük merkez`,detail:`AVM, sinema, otel`,color:`#2257c9`,lots:[`cinema`,`hotel`,`mall`]},{sector:`offices`,name:`Küçük ofis`,detail:`Az katlı iş yeri`,color:`#c79bff`,lots:[`bureau`]},{sector:`offices`,name:`Ofis binası`,detail:`Yedi katlı ofisler`,color:`#9a63f0`,lots:[`office`]},{sector:`offices`,name:`Gökdelen`,detail:`Finans kuleleri`,color:`#6a35c9`,lots:[`skyscraper`]},{sector:`industry`,name:`Büyük fabrika`,detail:`Tekstil ve kereste`,color:`#f29a2e`,lots:[`textile`,`sawmill`]},{sector:`industry`,name:`Tarım`,detail:`Tarla, mera, bahçe`,color:`#c8a24a`,lots:[`wheat`,`pasture`,`orchard`,`cotton`,`timber`]}];sS.map(e=>e.name);function cS(e,t){if(!Array.isArray(t))return[];let n=/* @__PURE__ */ new Set,r=o(e.board),i=[];for(let a of t)if(a&&Number.isSafeInteger(a.x)&&Number.isSafeInteger(a.z)&&Number.isInteger(a.use)&&sS[a.use]&&F(e,a)&&!n.has(j(a))&&!r[j(a)]&&(n.add(j(a)),i.push({x:a.x,z:a.z,use:a.use,...typeof a.owner==`string`?{owner:a.owner}:{}}),i.length===6e3))break;return i}let lS=(e,t)=>{let n=v(t.x,t.z,gc(e));return!!n&&!n.water&&F(e,t)&&!o(e.board)[j(t)]};function uS(e,t,n,r){let i=new Map((e.zones??[]).map(e=>[j(e),e])),a=!1;for(let{x:o,z:s}of t){let t=o+`,`+s,c=i.get(t),l=!!r&&or(e,{x:o,z:s})===r;c?.owner&&c.owner!==r&&!l||e.estates&&r&&n!==-1&&sr(e,r,{x:o,z:s})!==`own`||(n===-1?a=i.delete(t)||a:c?.use!==n&&lS(e,{x:o,z:s})&&(i.set(t,{x:o,z:s,use:n,...r?{owner:r}:{}}),a=!0))}return a?{...e,zones:cS(e,[...i.values()])}:e}let dS=e=>e<0?3:Math.max(...sS[e].lots.map(e=>cp[e][1]));function fS(e){let t=sS[e].lots,n=e=>cp[e][0]*cp[e][1],r=Math.min(...t.map(n));return{area:r,kinds:t.filter(e=>n(e)===r)}}function pS(e,t,n){let{area:r,kinds:a}=fS(n),o=[...t].sort((e,t)=>e.x-t.x||e.z-t.z),s=new Map(o.map(e=>[j(e),{x:e.x,z:e.z}])),c=[],l=t=>e.board[j(t)]?.kind===`road`,u=e=>{let t=J({x:e.x,z:e.z,plot:e});if(!t.every(e=>s.has(j(e))))return!1;for(let e of t)s.delete(j(e));return c.push(e),!0},d=o.filter(e=>M(e).some(l));if(r===1){if(d.length){let e=d;for(let t=0;t<dS(n);t++){let t=[];for(let n of e)u({x:n.x,z:n.z,w:1,d:1})&&t.push(...M(n).filter(e=>s.has(j(e))));e=t}}else for(let e of o)u({x:e.x,z:e.z,w:1,d:1});return{lots:c,waste:[...s.values()]}}for(let e of d)e:for(let t of a)for(let n of[0,1,2,3]){let[r,a]=mv[n];if(l({x:e.x+r,z:e.z+a})&&i(e,t,n).sort((e,t)=>t.x-e.x||t.z-e.z).some(u))break e}if(!d.length){for(let e of o)for(let[t,n]of a.flatMap(e=>[cp[e],[cp[e][1],cp[e][0]]]))if(u({x:e.x,z:e.z,w:t,d:n}))break}return{lots:c,waste:[...s.values()]}}function mS(e,t){return e.sandbox?0:y.milestones[t]??(e.story?.modern?ue.homes[t]:void 0)??x[t].unlock}let hS=new Set(sS.filter(e=>e.sector===`offices`).flatMap(e=>e.lots));function gS(e,t){let n=0,r=0,i=0;for(let a of Object.values(e.board))t.active.has(j(a))&&(hS.has(a.kind)?r++:T(a.kind)?n++:b(a.kind)&&i++);let a=t.people,o=t.labor.workers-t.labor.employed,s=o/Math.max(1,t.labor.workers),c=e=>Math.max(0,Math.min(100,Math.round(e)));return{homes:a<24?100:c(34+t.happiness*.9-24*s),shops:c(100*(a+16)/(15*(n+1))),offices:a<20?0:c(100*(o*.6+a*.15)/(16*(r+1))),industry:c(100*(o*.5+4*n+12)/(18*(i+1)))}}let _S=(e,t)=>t>=(e===`homes`?30:45);function eC(e,t){let n=Math.imul(e+911,73856093)^Math.imul(t-577,19349663);return((n=Math.imul(n^n>>>15,73244475))^n>>>13)>>>0}function tC(e,t,n,r){let a=N(e.board),o=e.zones.filter(e=>(e.owner??`local`)===t),s=new Map(o.map(e=>[j(e),e.use])),c={...e,sandbox:!0,cash:2**53-1},l=o.filter(t=>sS[t.use].sector!==`industry`&&_S(sS[t.use].sector,n[sS[t.use].sector])&&M(t).some(t=>e.board[j(t)]?.kind===`road`&&a.has(j(t)))).map(e=>({p:e,order:eC(e.x,e.z)-n[sS[e.use].sector]*2**25})).sort((e,t)=>e.order-t.order||e.p.x-t.p.x||e.p.z-t.p.z),u=/* @__PURE__ */ new Map;for(let t of Object.values(e.board))u.set(t.kind,(u.get(t.kind)??0)+1);let d=t===`local`||!!e.estates,f=/* @__PURE__ */ new Map,p=e=>o.filter(t=>t.use===e),m=t=>{let n=f.get(t);return n||f.set(t,n=pS(e,p(t),t)),n},h=(t,n)=>{if(!d||fS(n).area===1)return!0;let{lots:r,waste:i}=m(n),a=t.plot??{x:t.x,z:t.z,w:1,d:1};if(r.some(e=>e.x===a.x&&e.z===a.z&&e.w===a.w&&e.d===a.d))return!0;let o=new Set(J(t).map(j));return pS(e,p(n).filter(e=>!o.has(j(e))),n).waste.length<=i.length},g=0;for(let{p:n}of l){let{sector:a,lots:o}=sS[n.use],l=eC(n.z,n.x),d=o.filter(t=>mS(e,t)<=e.peak),f=d.map((e,t)=>({k:e,order:a===`homes`?(t+l)%d.length:(u.get(e)??0)*100+t})).sort((e,t)=>e.order-t.order);for(let{k:a}of f)for(let o of[0,1,2,3]){if(!i(n,a,o).some(e=>J({...n,plot:e}).every(e=>s.get(j(e))===n.use)))continue;if(++g>60)return e;let l={type:a,at:{x:n.x,z:n.z},turn:o},u=pl(c,l,t),d=u.board[j(n)];if(u.error||!d||!N(u.board).has(j(n))||!J(d).every(e=>s.get(j(e))===n.use)||!h(d,n.use))continue;let f=gl(c,l,t);if(f===c)continue;let p={...f.board},m={...p[j(n)],paid:0};t!==`local`&&(m.owner=t),p[j(n)]=m;let _={...e,board:p,peak:f.peak};if(_.zones=cS(_,e.zones),r(_,l))return _}}return e}function nC(e,{owner:t=`local`,count:n=1,report:r,permit:i=()=>!0}={}){let a=e;for(let e=0;e<n&&a.zones?.some(e=>(e.owner??`local`)===t);e++){let n=gS(a,e||!r?gs(a):r),o=tC(a,t,n,i);if(o===a)break;a=o}return a}let rC={plaza:`Şehir meydanı`,commons:`Büyük park`,stadium:`Stadyum`,station:`Tren garı`,airport:`Havalimanı`,decor:`Dekor`,grade:`Tesviye`,cabin:`Dağ evi`,bungalow:`Bungalov`,stone:`Taş ev`,terrace:`Sıra ev`,duplex:`Dubleks`,villa:`Bahçeli villa`,mansion:`Konak`,loft:`Loft daireler`,studio:`Stüdyo blok`,residence:`Rezidans`,tower:`Konut kulesi`,chalet:`Alp evi`,middle:`Ortaokul`,high:`Lise`,university:`Üniversite`,nursery:`Anaokulu`,hospital:`Hastane`,dental:`Diş kliniği`,ambulance:`Ambulans merkezi`,police:`Karakol`,rescue:`Arama kurtarma`,guard:`Zabıta merkezi`,garden:`Botanik bahçesi`,sports:`Spor salonu`,museum:`Müze`,theatre:`Tiyatro`,parking:`Otopark`,pool:`Yüzme havuzu`,wheat:`Buğday tarlası`,mill:`Un değirmeni`,pasture:`Süt çiftliği`,dairy:`Mandıra`,orchard:`Meyve bahçesi`,juice:`Meyve suyu tesisi`,cotton:`Pamuk tarlası`,textile:`Dokuma atölyesi`,timber:`Oduncu kampı`,sawmill:`Kereste fabrikası`,market:`Market`,pharmacy:`Eczane`,mall:`AVM`,fashion:`Giyim mağazası`,book:`Kitapçı`,flower:`Çiçekçi`,tech:`Elektronik mağazası`,furniture:`Mobilyacı`,toy:`Oyuncakçı`,cafe:`Kafe`,restaurant:`Restoran`,bakery:`Fırın`,ice:`Dondurmacı`,pizza:`Pizzacı`,patisserie:`Pastane`,burger:`Burgerci`,barber:`Kuaför`,hotel:`Otel`,cinema:`Sinema`,bank:`Banka`,gym:`Fitness merkezi`,vet:`Veteriner`,bike:`Bisikletçi`,office:`Ofis binası`,bureau:`Küçük ofis`,skyscraper:`Gökdelen`,shack:`Gecekondu`,entry:`Şehir girişi korunuyor`,gate:`Şehir girişi`,isolated:`Şehir girişine yol bağlantısı bekliyor`,emptyHome:`Boş ev`,closed:`Hizmet kapalı`,linked:`Bağlı`,catalog:`Yapılar`,family:`Aile evi`,flats:`Apartman`,park:`Park`,clinic:`Sağlık ocağı`,fire:`İtfaiye`,library:`Kütüphane`,fund:`Ortak Fon`,school:`İlkokul`,locked:`Nüfus hedefi gerekli`,motorway:`Otoyol koridoru · Kavşaktan uzakta alt geçit için yol çiz`,privateLot:`Yalnızca kendi mahallene inşa edebilirsin`,estateForeign:`Burası başka oyuncunun alanı. Dokunmak için ondan izin almalısın`,estateCommon:`Burası ortak alan. Buraya yalnızca yol ve kamu binası yapılır`,estateMixed:`Yapının tamamı ya kendi alanında ya da ortak alanda olmalı`,estateFunds:`Ortak bütçe yetersiz. Ana menüden bağış yapabilirsin`,area:`İnşa alanının dışında`,move:`Gez`,road:`Yol`,house:`Ev`,bridge:`Köprü`,remove:`Yık`,undo:`Geri al`,turn:`Döndür`,ok:`Onayla`,cancel:`İptal`,bounds:`Harita dışında`,flat:`Yolu iki kıyı arasında düz çiz`,river:`Nehri seç`,already:`Burada tepe yok`,shore:`Köprü girişini boş bırak`,liftLength:`Düz bir hat üzerinde 7–32 kare seç`,liftBusy:`Burada başka bir geçiş var`,circleSpace:`3×3 boş alan veya isimsiz 1 + 1 kavşak seç`,traceSpace:`Yol burada sığmıyor · Binaların arasından veya çevresinden çiz`,traceLength:`İki farklı nokta seç · En fazla 128 kare`,traceWater:`Su geçişi için standart yolu kullan`,tunnelPick:`Tünel ağzını veya hattını seç`,tunnelMouth:`Her iki uçta girişten sonraki iki kareyi boş bırak`,tunnelWater:`Tüneli karada çiz`,liftRamp:`Alt yolu rampaların arasındaki düz bölümden geçir`,liftStreet:`İsimsiz çift yönlü 1 + 1 yol seç`,liftPick:`Üst geçide veya rampasına dokun`,roadOnly:`Yalnızca mevcut kara yollarını seç`,roadOwner:`Yalnızca kendi yolunu genişletebilirsin`,roadGap:`Seçilen yollar birbirine bağlı değil`,pathUpgrade:`Yaya ve bisiklet yolları genişletilemez`,roadDirection:`Tek ve çift yönlü yolları ayrı genişlet`,roadNarrow:`Daha geniş bir yol türü seç`,roadSame:`Yol zaten bu genişlikte`,occupied:`Kare dolu`,lastRoad:`Binanın son yol bağlantısını koru. Önce başka bir yol bağla.`,access:`Otoparkı araç yolunun yanına yerleştir`,empty:`Yıkılacak yapı yok`,funds:`Para yetersiz`,same:`Burada yol var`,tips:{decor:`Dekor seç`,grade:`Tepeyi düzleştir`,road:`Giriş yolunu uzat`,bridge:`Nehirde bir kare seç`,house:`Yol kenarını seç`,remove:`Yapı seç · %50 iade`},instructions:`Şehir girişinden yol çiz. Bağlantısı kopan evler boşalır ve kamu hizmetleri durur. Yeşil yollar hizmetin yaya erişimini gösterir. Önce bina kurabilirsin. Kullanıma açmak için arsayı şehir girişine bağlı bir yola bağla. Arsa ölçüsünde ilk sayı yol boyunca genişliği, ikincisi derinliği gösterir. Yolu bir kıyıdan diğerine çizerek köprü kur. Sınırdaki + ile alanı genişlet. Binalar yola döner. Gez modunda eve dokunarak eksikleri gör. Aynı yapıdan yenisini açmak için nüfusu artır. Dokunmatik ekranda Onayla ile işlemi tamamla.`},iC={traffic:`Trafik`,power:`Elektrik`,water:`Su`,sewer:`Kanalizasyon`,waste:`Atık`,fireRisk:`Yangın riski`,security:`Asayiş riski`,land:`Arazi değeri`,noise:`Gürültü`,air:`Hava kirliliği`},aC={traffic:`Anlık araç sayısı · 0 / 1 / 2+`,power:`Elektrik açığı`,water:`Su açığı`,sewer:`Kanalizasyon açığı`,waste:`Depolanan atık / iki günlük üretim`,fireRisk:`İtfaiye erişimi ve yangın`,security:`Polis erişimine göre tahmin`,land:`Memnuniyet ve hizmet puanı`,noise:`Yol ve sanayi yakınlığı`,air:`Sanayi yakınlığı`};function $(e,t=`invalid`){if(!e)throw Error(t)}function oC(e){let t=_e(e);return $(t&&t.length<=24,`name`),t}function sC(e,t,n,r){return{title:oC(e),host:t,players:{[t]:{name:oC(n),cash:y.cash,seq:0}},city:structuredClone(pc),rev:0,clock:r,log:[]}}function cC(e,t){return{...e.city,cash:e.players[t].cash,last:e.city.history?.slice().reverse().find(e=>e.owner===t)??(e.city.last?.owner===t?e.city.last:void 0)}}function lC(e){let t=Object.values(e.board).filter(e=>e.kind===`fund`&&e.incident?.kind!==`blaze`);if(!t.length)return!1;let n=N(e.board);return t.some(e=>n.has(j(e)))}function uC(e){return $(e&&Number.isInteger(e.x)&&Number.isInteger(e.z)&&Number.isSafeInteger(e.x)&&Number.isSafeInteger(e.z)),{x:e.x,z:e.z}}function dC(e){return $(gt(e),`rejected`),e}function fC(e,t,n){let r=cC(e,t),i;switch(r.localRates&&(r.rate=r.localRates[t]??r.rate),$(n&&typeof n.type==`string`&&n.type!==`day`),$(!ce(n.type)||n.type===`bridge`,`rejected`),r.boulevard&&$(n.type!==`ward`&&n.type!==`expand`,`owner`),n.type){case`ward`:i=n;break;case`undo`:$(r.last,`owner`),i={type:`undo`};break;case`rate`:$(r.localRates?r.wards?.some(e=>e.owner===t):t===e.host,`host`),$(Object.hasOwn(y.rates,n.rate)),i={type:`rate`,rate:n.rate};break;case`expand`:i={type:`expand`,size:n.size,side:n.side};break;case`rename`:case`remove`:{if(n.type===`remove`&&n.batch){$(!r.singleUndo&&Array.isArray(n.batch)&&n.batch.length>0&&n.batch.length<=24);let e=n.batch.map(e=>s(r.board,uC(e)));for(let n of e)$(r.board[j(n)]?.owner===t,`owner`);i={type:`remove`,at:e[0],batch:e,turn:0};break}let e=s(r.board,uC(n.at)),a=r.board[j(e)];$(a?.owner===t||n.type===`remove`&&a&&lr(r,t,a),r.estates?`estateForeign`:`owner`),i=n.type===`rename`?{type:`rename`,at:e,name:n.name,axis:n.axis}:{type:`remove`,at:e,turn:0};break}default:$(S(n.type)||[`road`,`bridge`,`grade`,`decor`].includes(n.type)),$(Number.isInteger(n.turn)&&n.turn>=0&&n.turn<4),$(n.road===void 0||typeof n.road==`string`),n.type===`decor`&&$(typeof n.decor==`string`&&Object.hasOwn(re,n.decor)),n.sculpt!==void 0&&$(n.type===`grade`&&typeof n.sculpt==`string`&&Object.hasOwn(ie,n.sculpt)),n.from&&($(!r.singleUndo&&S(n.type)),$(r.board[j(s(r.board,uC(n.from)))]?.owner===t,`owner`)),i={bus:n.type===`decor`&&n.decor===`stop`?n.bus:void 0,decor:n.type===`decor`?n.decor:void 0,sculpt:n.sculpt,from:n.from?uC(n.from):void 0,type:n.type,at:uC(n.at),end:n.end?uC(n.end):void 0,turn:n.turn,lift:n.type===`road`?n.lift:void 0,alignment:n.type===`road`?n.alignment:void 0,...n.type===`road`&&n.path!==void 0?{path:dC(n.path)}:{},widen:n.type===`road`&&n.widen===!0,road:n.road,zFirst:!!n.zFirst,round:n.round!==!1}}if(e.strictLedger&&i.type===`road`&&i.end&&$(Math.abs(i.at.x-i.end.x)+Math.abs(i.at.z-i.end.z)<=4096,`rejected`),r.estates&&`turn`in i&&i.type!==`remove`){let e=pl(r,i,t).error;$(!e.startsWith(`estate`),e)}let a=gl(r,i,t);if($(Number.isSafeInteger(a.cash)&&a.cash>=0,`funds`),$(a!==r,`rejected`),i.type!==`undo`){for(let[e,n]of Object.entries(a.board))!r.board[e]&&n.by===void 0&&(a.board[e]={...n,owner:t});for(let[e,n]of Object.entries(r.board)){a.board[e]||$(n.owner===t||lr(r,t,n),`owner`);let o=n.by!==void 0&&i.type===`road`&&a.estates!==r.estates;if(a.board[e]&&n.owner!==t&&a.board[e]!==n&&!o){let t=a.board[e]?.ports;a.board[e]=n.ports&&t&&t!==n.ports?{...n,ports:t}:n}}}if(r.estates){if(i.type===`ward`){for(let e of a.wards??[])if(e.owner===t&&!r.wards?.includes(e))for(let n of e.cells){let[e,i]=n.split(`,`).map(Number);$(sr(r,t,{x:e,z:i})===`own`,`estateForeign`)}}let n=/* @__PURE__ */ new Set;for(let[e,o]of Object.entries(a.board))r.board[e]||(o.by===void 0?i.type===`undo`&&$(J(o).every(e=>sr(r,t,e)!==`foreign`),`estateForeign`):n.add(e));for(let[i,o]of Object.entries(r.board))a.board[i]||o.owner===t||(n.add(i),o.owner&&e.players[o.owner]&&(e.players[o.owner].cash+=Math.floor((o.paid??0)*y.refund)));if(a.estates!==r.estates||n.size){let n=new Set(a.last?.ids??[]);a.history=a.history?.filter(e=>e!==a.last&&!e.ids?.some(e=>n.has(e))),a.last=void 0;let o=r.estates.purse-a.estates.purse;o>0&&e.log.push({uid:t,text:`Ortak bütçe: `+(C(i.type)?rC[i.type]:`ana yol`)+` · `+o})}}if(i.type!==`remove`&&e.protectLinks&&r.board!==a.board){let e=N(r.board),n=N(a.board);for(let i of e){let e=r.board[i];a.board[i]&&S(e.kind)&&(e.shared||e.owner!==t)&&$(n.has(i),`lastLink`)}}r.localRates&&(a.rate!==r.rate&&(a.localRates={...r.localRates,[t]:a.rate}),a.rate=e.city.rate);for(let[e,t]of Object.entries(r.board))t.incident&&i.type!==`remove`&&$(a.board[e]?.incident===t.incident,`incident`);if(r.boulevard&&i.type===`undo`)for(let[e,n]of Object.entries(a.board))!r.board[e]&&T(n.kind)&&n.owner===t&&$(on(r,t,[n]),`owner`);if(oS(a),so(r,a),nS(e,t,a,i),r.radial){for(let[e,t]of Object.entries(r.board))(t.spoke||t.town)&&$(a.board[e]?.town===t.town&&a.board[e]?.spoke===t.spoke,`owner`);for(let t of Object.values(e.players)){let e=t.dues;if(e)for(let t of Object.keys(e))t!==`office`&&!a.board[t]&&(e.office=(e.office??0)+e[t],delete e[t])}}e.players[t].cash=a.cash,e.city=oo({...a,board:{...a.board},cash:0}),e.city.zones&&(e.city.zones=cS(e.city,e.city.zones)),e.rev++}function pC(e,t,n,r){$(Number.isInteger(n)&&(n===-1||sS[n])),$(Array.isArray(r)&&r.length>0&&r.length%2==0&&r.length<=300&&r.every(e=>Number.isSafeInteger(e)));let i=[];for(let a=0;a<r.length;a+=2){let o={x:r[a],z:r[a+1]},s=e.council?.plots[j(o)];s&&s!==t||e.city.boulevard&&!on(e.city,t,[o])||e.city.estates&&n!==-1&&sr(e.city,t,o)!==`own`||i.push(o)}let a=uS(e.city,i,n,t);$(a!==e.city,`rejected`),e.city=a,e.rev++}function mC(e,t,n){$(n-(e.city.raised?.[t]??0)>=3e3,`rejected`);let r=cC(e,t),i=nC(r,{owner:t,count:3,permit:(n,i)=>{try{return so(r,n),nS(e,t,n,i),!0}catch{return!1}}});$(i!==r,`rejected`),e.city=oo({...e.city,board:i.board,peak:i.peak,zones:i.zones,raised:{...e.city.raised,[t]:n}}),e.rev++}function hC(e,t,n,r,i,a=!1){if($(n&&typeof n.type==`string`),n.type===`join`){if(!Object.hasOwn(e.players,t)){$(Object.keys(e.players).length<(e.city.radial?e.city.capacity??8:y.playerLimit),`full`);let r=oC(n.name);$(!Object.values(e.players).some(e=>e.name.toLocaleLowerCase(`tr`)===r.toLocaleLowerCase(`tr`)),`taken`),e.players[t]={name:r,cash:e.city.legacy?y.legacyCash:e.city.purse??y.cash,seq:0}}}else $(Object.hasOwn(e.players,t),`member`);let o=e.players[t];n.type!==`tick`&&n.type!==`join`&&$(Number.isSafeInteger(i)&&i===o.seq+1,`stale`);let s=n.type===`join`,c=(e.city.steady?y.daySeconds:y.oldDaySeconds)*1e3;if(r-e.clock>=c){let t=0,n=_s(e.city,Object.keys(e.players));for(let[r,i]of Object.entries(e.players)){let a=n.wallets.get(r),o=a.net,s=i.cash+o;if(e.city.radial&&e.city.wards?.some(e=>e.owner===r)){let e=i.dues??={};for(let[t,n]of Object.entries(a.receipts))e[t]=(e[t]??0)+n,s-=n;for(let[t,n]of Object.entries(a.receipts)){if(s>=0)break;let r=Math.min(n,-s);e[t]-=r,s+=r}}i.cash=Math.max(0,s),t+=Math.max(0,o)}if(e.city.estates&&(e.city={...e.city,estates:{...e.city.estates,purse:Math.max(0,e.city.estates.purse+Math.round(t*gn.share)-mr(e.city))}}),e.city=sc({...sa(e.city,ec(e.city,n.report),a),cash:0},Object.keys(e.players),!1),e.city=oo(e.city),e.city.story)for(let[t,n]of Object.entries(e.players))n.cash+=e.city.story.paid[t]??0;e.rev++,e.clock=r-e.clock>=2*c?r:e.clock+c,s=!0}if(n.type===`tick`||n.type===`join`)return s;if(n.type===`collect`){let t=o.dues;$(e.city.radial&&t&&typeof n.source==`string`&&Object.hasOwn(t,n.source),`owner`);let r=t[n.source];$(Number.isSafeInteger(r)&&r>=y.collectionMinimum&&Number.isSafeInteger(o.cash+r),`rejected`),o.cash+=r,delete t[n.source],e.rev++}else if(n.type===`gov`)ca(e,t,n);else if(n.type===`specialty`)aS(e,t,n);else if(n.type===`pact`)ao(e,t,n);else if(n.type===`attempt`||n.type===`repair`)mo(e,t,n,r);else if(n.type===`pricing`){let r=j(uC(n.at)),i=e.city.board[r];$(e.city.competition&&i&&i.owner===t&&T(i.kind),`owner`),$(typeof n.price==`string`&&Object.hasOwn(y.rates,n.price)),e.city={...e.city,board:{...e.city.board,[r]:{...i,price:n.price}}},e.rev++}else if(n.type===`grow`){let r=cn(e.city,t,n.tier,n.price);$(r,`rejected`),$(o.cash>=n.price,`funds`),o.cash-=n.price,e.city=r,e.rev++}else if(n.type===`settle`){let r=an(e.city,t,n.slot,n.name);$(r,`rejected`),e.city=r,e.rev++}else if(n.type===`civic`)e.city.boulevard&&$(n.op!==`claim`&&(n.op!==`offer`||n.mode===`access`),`owner`),tS(e,t,n);else if(n.type===`chat`)$(typeof n.text==`string`&&n.text.trim()&&n.text.length<=240,`invalid`),e.log.push({uid:t,text:n.text.trim()});else if(n.type===`pay`)$(lC(e.city),`fund`),$(typeof n.to==`string`&&n.to!==t&&Object.hasOwn(e.players,n.to)&&Number.isSafeInteger(n.amount)&&n.amount>0&&n.amount<=o.cash&&Number.isSafeInteger(e.players[n.to].cash+n.amount),`amount`),o.cash-=n.amount,e.players[n.to].cash+=n.amount,e.log.push({uid:t,text:``,to:n.to,amount:n.amount});else if(n.type===`estate`)_r(e,t,n);else if(n.type===`zone`)pC(e,t,n.use,n.cells);else if(n.type===`develop`)mC(e,t,r);else if(n.type===`play`)fC(e,t,n.cmd);else throw Error(`invalid`);return o.seq++,e.log=e.log.slice(-50),!0}function gC(e){return e.city.legacy?{...e,city:{...e.city,legacy:!1,sides:uc(ul(e.city))}}:e}function _C(e){let t=gC(e);return t.city.routes?t:{...t,city:{...t.city,seed:t.city.seed??0,districts:!0,routes:!0}}}function ew(e,t){let{action:n,title:r,seq:i,v:a,seed:o}=JSON.parse(t.body),s=a===34?33:a,c=s===29||s===30||s===31||s===32||s===33?28:s,l=c===28||c===27?26:c,u=l===26||l===25||l===24||l===23||l===22||l===21||l===20||l===19||l===18||l===17||l===16||l===15||l===14?13:l,d=u===13||u===12||u===11?10:u;if(!Number.isFinite(t.time)||!Number.isSafeInteger(t.n)||t.n<0||typeof t.uid!=`string`||!t.uid||Object.hasOwn(Object.prototype,t.uid))throw Error(`invalid`);if(e?.strictLedger&&d!==10)throw Error(`stale`);if(d===10&&(!Number.isSafeInteger(i)||i<1||t.join&&e&&Object.hasOwn(e.players,t.uid)))throw Error(`invalid`);let f=d===9||d===10?8:d;if(t.join!==(n.type===`join`))throw Error(`invalid`);if(!e){if(!t.join||t.n!==0)throw Error(`code`);let e=sC(r,t.uid,n.name,t.time);return f===3||f===4||f===5||f===6||f===7||f===8?(e.city=mc(Number.isSafeInteger(o)&&o>0?o:1),e.city.districts=f>=4,e.city.routes=f>=5,e.city.multiLot=f>=7):f!==2&&(e.city.legacy=!0,e.city.sides=void 0,e.players[t.uid].cash=y.legacyCash),!e.city.legacy&&f!==6&&f!==7&&f!==8&&(e.players[t.uid].cash=y.previousCash),e.city.legacyRadius=f!==8,e.city.singleUndo=d!==9&&d!==10,e.city.jobs=u===12||u===13,e.city.production=u===13,e.strictLedger=d===10,(l===26||l===24||l===25)&&(e.city=ac(e.city,!0)),(l===26||l===24||l===25)&&n.boulevard===!0&&(e.city=s===32||s===33?mu(e.city,s===33?n.capacity:8,a===34):rn(e.city)),(l===26||l===25)&&(e.protectLinks=!0,e.city.boulevard&&(e.city.localRates={})),l===26&&e.city.boulevard&&(e.city.competition={}),c===28&&(e.city.steady=s===28||2),(s===30||s===32||s===33)&&(e.players[t.uid].cash=e.city.purse=y.openingCash),(c===27||c===28)&&(e.city=gi(e.city)),s===33&&(e.city=ta(e.city,e.host)),e}let p={...e,players:structuredClone(e.players),log:e.log.slice()};(f===2||f===3)&&(p.city=gC(p).city),f===3&&p.city.seed===void 0&&(p.city={...p.city,seed:0}),f===4&&!p.city.districts&&(p.city={..._C(p).city,routes:!1}),(f===5||f===6||f===7||f===8)&&(p.city=_C(p).city),f===7&&!p.city.multiLot&&(p.city={...p.city,multiLot:!0}),f===8&&(!p.city.multiLot||p.city.legacyRadius)&&(p.city={...p.city,multiLot:!0,legacyRadius:!1}),d===10&&(p.strictLedger=!0),(d===9||d===10)&&p.city.singleUndo&&(p.city={...p.city,singleUndo:!1}),u===13&&!p.city.production&&(p.city={...p.city,jobs:!0,production:!0}),u===12&&!p.city.jobs&&(p.city={...p.city,jobs:!0}),l!==26&&l!==25||p.protectLinks||(p.protectLinks=!0,p.city.boulevard&&(p.city={...p.city,localRates:{}}),p.rev++),l===26&&p.city.boulevard&&!p.city.competition&&(p.city={...p.city,competition:{}},p.rev++),l!==26&&l!==25&&l!==24||p.city.story||(p.city=ac(p.city)),c===28&&!p.city.steady&&(p.city={...p.city,steady:!0},p.rev++),(c===27||c===28)&&p.city.boulevard&&!p.city.gov&&(p.city=gi(p.city),p.rev++),s===33&&(p.city=ta(p.city,p.host));let m=hC(p,t.uid,n,t.time,i,s!==31&&s!==32&&s!==33);return t.join&&!Object.hasOwn(e.players,t.uid)&&!p.city.legacy&&f!==6&&f!==7&&f!==8&&(p.players[t.uid].cash=y.previousCash),m?p:e}async function tw(e,t=6){let n,r=0,i=performance.now();for(;e[`e`+r];){try{n=ew(n,e[`e`+r])}catch{if(!r)throw Error(`code`)}r++,e[`e`+r]&&performance.now()-i>=t&&(await new Promise(e=>setTimeout(e,0)),i=performance.now())}return{room:n,next:r}}({...iC}),{...aC},`Ece Deniz Barış Melis Eren Zeynep Arda İpek Mert Yağmur Can Ada Tuna Aslı Kerem Elif Ozan Duru Efe Defne Selin Alp Nil Bora`.split(` `),`Çınar Aydın Demir Kaya Şen Aksoy Kılıç Öztürk Deniz Sönmez Yıldız Doğan Ergin Güneş Aras Yalçın`.split(` `),self.onmessage=async({data:e})=>{try{self.postMessage(await tw(e,1/0))}catch{self.postMessage(null)}}})();
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
/**
* @license
* Copyright 2017 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/
