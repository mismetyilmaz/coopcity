import { test } from "node:test";
import assert from "node:assert/strict";
import { apply, createRoom, view } from "./room.ts";
const room = () => {
  const r = createRoom("Ada", "a", "Alp", 0);
  apply(r, "b", { type: "join", name: "Buse" }, 0);
  return r;
};
const send = (r, id, a) => apply(r, id, a, 1, r.players[id].seq + 1);
const play = (r, id, type, x = 14, z = 1) =>
  send(r, id, { type: "play", cmd: { type, at: { x, z }, turn: 0 } });
test("10 ayrı kimlik, aynı kullanıcı tekrar girebilir", () => {
  const r = room();
  for (let i = 2; i < 10; i++)
    apply(r, "p" + i, { type: "join", name: "P" + i }, 0);
  assert.throws(() => apply(r, "x", { type: "join", name: "X" }, 0), /full/);
  apply(r, "a", { type: "join", name: "different" }, 0);
  assert.equal(r.players.a.name, "Alp");
});
test("Vergi ve bakım kişisel, hizmet etkisi ortak, gün yalnızca bir kez işler", () => {
  const r = room();
  play(r, "a", "house");
  play(r, "b", "park", 13, 0);
  apply(r, "a", { type: "tick" }, 30000);
  apply(r, "b", { type: "tick" }, 30000);
  assert.equal(r.city.day, 2);
  assert.equal(view(r, "a").cash, 1917);
  assert.equal(view(r, "b").cash, 1595);
  assert.throws(() => play(r, "a", "day"), /invalid/);
  assert.throws(() => play(r, "b", "house"), /rejected/);
});
test("Sahiplik, yıkım iadesi, yetkisiz geri alma", () => {
  const r = room();
  play(r, "a", "house");
  assert.throws(() => play(r, "b", "remove"), /owner/);
  assert.throws(() => play(r, "b", "undo"), /owner/);
  play(r, "a", "remove");
  assert.equal(r.players.a.cash, 1950);
  play(r, "a", "undo");
  assert.equal(r.city.board["14,1"].owner, "a");
});
test("Ortak Fon, tutar ve işlem tekrarı kontrol edilir", () => {
  const r = room(),
    pay = { type: "pay", to: "a", amount: 80 };
  assert.throws(() => send(r, "b", pay), /fund/);
  play(r, "a", "fund");
  for (const amount of [-5, 0, 1.5, 3001])
    assert.throws(() => send(r, "b", { ...pay, amount }), /amount/);
  send(r, "b", pay);
  assert.throws(() => apply(r, "b", pay, 2, 1), /stale/);
  assert.equal(r.players.a.cash, 1780);
  assert.equal(r.players.b.cash, 1920);
  play(r, "a", "remove");
  assert.throws(() => send(r, "b", pay), /fund/);
});
test("Üye dışı komut ve sahte koordinat reddedilir, sohbet 50 mesaj", () => {
  const r = room();
  assert.throws(() => apply(r, "c", { type: "tick" }, 1), /member/);
  assert.throws(() => play(r, "a", "road", Infinity), /invalid/);
  for (let i = 0; i < 55; i++) send(r, "a", { type: "chat", text: String(i) });
  assert.equal(r.log.length, 50);
});
import { step } from "./rtdb.ts";
test("4.1 kayıtlarının para ve alanı korunur, yeni üye yeni bütçeyle başlar", () => {
  let room;
  function event(uid, action, seq, v) {
    room = step(room, {
      uid,
      body: JSON.stringify({ title: "Test", action, seq, v }),
      join: action.type === "join",
      time: 0,
      n: room ? 1 : 0,
    });
  }
  event("a", { type: "join", name: "A" });
  event(
    "a",
    { type: "play", cmd: { type: "park", at: { x: 14, z: 1 }, turn: 0 } },
    1,
  );
  event("a", { type: "play", cmd: { type: "expand", size: 17 } }, 2);
  event("b", { type: "join", name: "B" }, 1, 2);
  assert.equal(room.players.a.cash, 2250);
  assert.equal(room.players.b.cash, 450);
  assert.equal(room.city.sides.west, 17);
  event(
    "a",
    { type: "play", cmd: { type: "remove", at: { x: 14, z: 1 }, turn: 0 } },
    3,
    2,
  );
  assert.equal(room.players.a.cash, 2375);
});
test("Başkasının evine isim verilemez", () => {
  const r = room();
  play(r, "a", "house");
  const action = {
    type: "play",
    cmd: { type: "rename", name: "Tuna", axis: "place", at: { x: 14, z: 1 } },
  };
  assert.throws(() => send(r, "b", action), /owner/);
  send(r, "a", action);
  assert.equal(r.city.board["14,1"].names.place, "Tuna");
});
test("Kayıtta ortak tohum, eski ve yeni günlerin ayrı tahsilatı", () => {
  for (const v of [2, 3]) {
    let r;
    function event(n, action, time, version) {
      r = step(r, {
        uid: "a",
        n,
        time,
        join: n === 0,
        body: JSON.stringify({
          title: "Göl",
          action,
          seq: n,
          v: version,
          seed: n === 0 ? 321 : undefined,
        }),
      });
    }
    event(0, { type: "join", name: "Ada" }, 0, v);
    event(
      1,
      { type: "play", cmd: { type: "house", at: { x: 14, z: 1 }, turn: 0 } },
      0,
      v,
    );
    event(2, { type: "tick" }, 30000, v);
    event(3, { type: "tick" }, 60000, 3);
    assert.equal(r.city.seed, v === 2 ? 0 : 321);
    assert.equal(r.players.a.cash, v === 2 ? 368 : 356);
  }
});
test("4.3 şehirlerinde eski gelir korunur, yeni gün işyerini hesaba katar", () => {
  let r;
  const event = (n, uid, action, time = 0, v = 3) => {
    r = step(r, {
      uid,
      n,
      join: action.type === "join",
      time,
      body: JSON.stringify({ v, seed: 21, action, seq: 1, title: "Dere" }),
    });
  };
  event(0, "a", { type: "join", name: "Ada" });
  event(1, "b", { type: "join", name: "Bora" });
  event(2, "a", {
    type: "play",
    cmd: { type: "house", at: { x: 14, z: 1 }, turn: 0 },
  });
  event(3, "b", {
    type: "play",
    cmd: { type: "market", at: { x: 14, z: -2 }, turn: 0 },
  });
  event(4, "a", { type: "tick" }, 30000);
  assert.equal(r.players.a.cash, 353);
  event(5, "a", { type: "tick" }, 60000, 4);
  assert.equal(r.players.a.cash, 361);
  assert.equal(r.players.b.cash, 302);
  assert.throws(() => play(r, "a", "market", 13, 0), /rejected/);
});
import { connected } from "./network.ts";
test("4.4 sokakları korunur, farklı oyuncuların yeni paralel yolları ayrı kalır", () => {
  let n = 0,
    r;
  function event(uid, v, action, seq) {
    r = step(r, {
      uid,
      time: 0,
      n: n++,
      join: action.type === "join",
      body: JSON.stringify({ v, seed: 21, action, seq, title: "Göl" }),
    });
  }
  const draw = (x, z, endX, endZ) => ({
    type: "play",
    cmd: { type: "road", at: { x, z }, end: { x: endX, z: endZ }, turn: 0 },
  });
  event("a", 4, { type: "join", name: "Ada" });
  event("a", 4, draw(14, 0, 12, 0), 1);
  event("b", 5, { type: "join", name: "Deniz" });
  event("a", 5, draw(12, 0, 8, 0), 2);
  event("b", 5, draw(12, 1, 8, 1), 1);
  assert(!connected(r.city.board).has("9,1"));
  event("b", 5, draw(9, 1, 9, 0), 2);
  assert(connected(r.city.board).has("9,1"));
  assert.equal(r.city.board["9,0"].owner, "a");
  event("b", 5, { type: "play", cmd: { type: "undo" } }, 3);
  assert(!connected(r.city.board).has("9,1"));
  assert(connected(r.city.board).has("8,0"));
});
test("4.5 bakiyeleri korunur, yeni katılımcı ve kurucu 2000 ile başlar", () => {
  const join = (before, uid, v, n) =>
    step(before, {
      uid,
      n,
      join: true,
      time: 0,
      body: JSON.stringify({
        v,
        title: "Ada",
        seed: 21,
        seq: 1,
        action: { type: "join", name: uid },
      }),
    });
  const old = join(join(undefined, "Ada", 5, 0), "Can", 5, 1);
  play(old, "Ada", "house");
  const updated = join(old, "Ece", 6, 3);
  assert.equal(updated.players.Ada.cash, 350);
  assert.equal(updated.players.Can.cash, 450);
  assert.equal(updated.players.Ece.cash, 2000);
  assert.equal(join(undefined, "Deniz", 6, 0).players.Deniz.cash, 2000);
});
test("Geniş yapının tüm karelerinde sahiplik ve çakışma denetlenir", () => {
  const r = room();
  Object.assign(r.city, { multiLot: true, seed: 21, peak: 500 });
  r.players.a.cash = 10000;
  play(r, "a", "university");
  assert.throws(() => play(r, "b", "remove", 12, 3), /owner/);
  assert.throws(() => play(r, "b", "road", 12, 3), /rejected/);
  play(r, "a", "remove", 12, 3);
  assert.equal(r.city.board["14,1"], undefined);
});
test("Eski 1×1 bina korunur, aynı şehirde yeni arsa tekrar yüklenir", () => {
  function replay() {
    let r;
    const event = (n, v, action) =>
      (r = step(r, {
        uid: "ada",
        time: 0,
        n,
        join: !n,
        body: JSON.stringify({ action, v, seq: n, seed: 21, title: "Dere" }),
      }));
    event(0, 6, { type: "join", name: "Ada" });
    for (const [n, x, z] of [
      [1, 14, 1],
      [2, 14, -2],
    ])
      event(n, 6, {
        type: "play",
        cmd: { type: "house", at: { x, z }, turn: 0 },
      });
    event(3, 6, {
      type: "play",
      cmd: { type: "road", at: { x: 13, z: 0 }, end: { x: 9, z: 0 }, turn: 0 },
    });
    event(4, 6, {
      type: "play",
      cmd: { type: "duplex", at: { x: 13, z: 1 }, turn: 0 },
    });
    event(5, 7, {
      type: "play",
      cmd: { type: "terrace", at: { x: 11, z: 1 }, turn: 0 },
    });
    return r;
  }
  const r = replay();
  assert.equal(r.city.board["13,1"].plot, undefined);
  assert.equal(r.city.board["11,1"].plot.w, 2);
  assert.deepEqual(r, replay());
});
test("4.6 kaydındaki günler korunur ve 4.7 gününde yol ağı kullanılır", () => {
  let r;
  const event = (n, uid, action, time = 0, v = 7) => {
    r = step(r, {
      uid,
      n,
      time,
      join: action.type === "join",
      body: JSON.stringify({ v, seed: 21, title: "Dere", action, seq: 1 }),
    });
  };
  event(0, "a", { type: "join", name: "Ada" });
  event(1, "b", { type: "join", name: "Bora" });
  event(2, "a", {
    type: "play",
    cmd: { type: "house", at: { x: 14, z: 1 }, turn: 0 },
  });
  event(3, "b", {
    type: "play",
    cmd: { type: "market", at: { x: 14, z: -2 }, turn: 0 },
  });
  event(4, "a", { type: "tick" }, 30000);
  assert.equal(r.players.a.cash, 1908);
  event(5, "a", { type: "tick" }, 60000, 8);
  assert.equal(r.players.a.cash, 1911);
  assert.equal(r.players.b.cash, 1852);
});
test("Taşıma ve toplu yıkım başkasının malına dokunamaz, bağımsız geri alma kasaları korur",()=>{
 const r=room()
 play(r,"a","house")
 play(r,"b","house",13,0)
 const a={x:14,z:1},b={x:13,z:0}
 const cmd=(id,action)=>send(r,id,{type:'play',cmd:action})
 assert.throws(()=>cmd('b',{type:'house',at:{x:14,z:-2},turn:0,from:a}),/owner/)
 assert.throws(()=>cmd('a',{type:'remove',at:a,batch:[a,b],turn:0}),/owner/)
 assert.ok(r.city.board['14,1']&&r.city.board['13,0'])
 play(r,'a','undo')
 assert.equal(r.players.a.cash,2000)
 assert.equal(r.players.b.cash,1900)
 assert.ok(!r.city.board['14,1']&&r.city.board['13,0'])
 play(r,'b','undo')
 assert.equal(r.players.b.cash,2000)
})
test('Başka oyuncunun tek erişim yolunu geri alamaz',()=>{
 const r=room()
 play(r,'a','road',13,0)
 play(r,'b','house',13,1)
 assert.throws(()=>play(r,'a','undo'),/rejected/)
 play(r,'b','undo')
 play(r,'a','undo')
 assert.ok(!r.city.board['13,0'])
})
test('Başkasının sonradan doldurduğu arsa geri almayla ezilmez',()=>{
 const r=room()
 play(r,'a','house')
 play(r,'a','remove')
 play(r,'b','house')
 assert.throws(()=>play(r,'a','undo'),/owner/)
 assert.equal(r.city.board['14,1'].owner,'b')
 assert.equal(r.players.a.cash,1950)
})
test('Yeni defterde düşük sürüm komutları ve tekrarlı katılım kabul edilmez',()=>{
 const e={uid:'a',n:0,time:0,join:true,body:JSON.stringify({v:10,seq:1,seed:21,title:"Ada",action:{type:"join",name:"Ali"}})}
 const r=step(undefined,e)
 assert.throws(()=>step(r,{...e,n:1}),/invalid/)
 assert.throws(()=>step(r,{...e,n:1,join:false,body:JSON.stringify({v:9,seq:1,action:{type:"tick"}})}),/stale/)
 assert.equal(r.players.a.cash,2000)
})
test("Taşan transfer ve eski komut gün veya bakiye değiştirmez",()=>{
 const r=room()
 play(r,'a','fund')
 r.players.b.cash=Number.MAX_SAFE_INTEGER
 const pay={type:'pay',amount:1,to:'b'}
 const before=structuredClone(r)
 assert.throws(()=>send(r,'a',pay),/amount/)
 assert.throws(()=>apply(r,'a',pay,31000,1),/stale/)
 assert.deepEqual(r,before)
})

import {budget as finances53} from "./economy.ts"
import {fresh as new53} from "./city.ts"
test("Ortak üretimin gelirleri tesis ve mağaza sahibine ayrı yansır",()=>{
 const r=room()
 r.city={...new53(21),jobs:true,production:true,peak:100}
 for(const player of Object.values(r.players))player.cash=20000
 send(r,"a",{type:"play",cmd:{type:"road",turn:0,at:{x:14,z:0},end:{x:1,z:0}}})
 for(let i=4;i<10;i++)play(r,"b","house",i,-1)
 play(r,"b","bakery",11,1)
 play(r,"a","mill",7,1)
 play(r,"a","wheat",3,1)
 const ledger=id=>finances53(r.city.board,r.city.rate,id,false,true,true,false,true,true)
 const a=ledger("a"),b=ledger("b")
 assert.equal(a.gross,Math.round(18+31*1.3))
 assert(Math.abs(b.commerce.records.get(r.city.board["11,1"]).bonus-.45)<1e-6)
 const startA=r.players.a.cash,startB=r.players.b.cash
 apply(r,"a",{type:"tick"},30000)
 assert.equal(r.players.a.cash,startA+a.net)
 assert.equal(r.players.b.cash,startB+b.net)
})

import {projects, projectPrice} from "./config.ts"
import {site,tally} from "./council.ts"
const civic=(r,id,op,args={})=>send(r,id,{type:"civic",op,...args})
const civicRoom=()=>{
 const r=room()
 r.city={...new53(21),jobs:true,production:true}
 return r
}
for(const kind of projects)test("Ortak proje · "+kind,()=>{
 const r=civicRoom(),at=kind==="bridge"?{x:-2,z:0}:{x:14,z:1}
 r.players.a.cash=6000
 if(kind!=="bridge")assert.throws(()=>play(r,"a",kind),/rejected/)
 civic(r,"a","propose",{kind,at})
 assert.throws(()=>civic(r,"a","give",{id:1,amount:1}))
 civic(r,"a","vote",{id:1,yes:true})
 assert.equal(tally(r.council.projects[0]).yes,1)
 civic(r,"b","vote",{id:1,yes:true})
 civic(r,"a","give",{id:1,amount:projectPrice(kind)-100})
 assert.throws(()=>civic(r,"b","give",{id:1,amount:101}))
 civic(r,"b","give",{id:1,amount:100})
 assert.equal(r.players.a.cash+r.players.b.cash,8000-projectPrice(kind))
 assert.equal(r.council.projects[0].state,"built")
 assert.deepEqual([...r.city.contributors].sort(),["a","b"])
 assert(r.city.board[at.x+","+at.z].shared)
 assert.throws(()=>civic(r,"a","withdraw",{id:1}))
 assert.throws(()=>play(r,"b","remove",at.x,at.z))
})
test("Proje alanı, para çekme, iptal ve ikinci iade koruması",()=>{
 const r=civicRoom()
 civic(r,"a","propose",{kind:"plaza",at:{x:14,z:1}})
 assert.throws(()=>play(r,"b","house"))
 civic(r,"b","vote",{id:1,yes:true})
 civic(r,"a","give",{id:1,amount:600})
 civic(r,"a","withdraw",{id:1})
 assert.throws(()=>civic(r,"a","withdraw",{id:1}))
 civic(r,"b","give",{id:1,amount:1100})
 civic(r,"a","cancel",{id:1})
 assert.equal(r.players.b.cash,2000)
 assert.throws(()=>civic(r,"a","cancel",{id:1}))
 play(r,"b","house")
})
test("Arsa ve yapı satışında onay, sahiplik, not, mükerrer ödeme ve geri alma",()=>{
 const r=civicRoom(),at={x:14,z:1}
 civic(r,"a","note",{at,text:"Bahçe"})
 civic(r,"a","claim",{at})
 assert.throws(()=>play(r,"b","house"),/owner/)
 civic(r,"a","offer",{at,buyer:"b",mode:"land",amount:250})
 assert.throws(()=>civic(r,"a","accept",{id:1}))
 civic(r,"b","accept",{id:1})
 assert.equal(r.players.a.cash,2150)
 assert.throws(()=>civic(r,"b","accept",{id:1}))
 play(r,"b","house")
 civic(r,"b","offer",{at,buyer:"a",mode:"sale",amount:300})
 civic(r,"a","accept",{id:2})
 assert.equal(r.players.a.cash,1850)
 assert.equal(r.council.plots["14,1"],"a")
 assert.equal(r.city.board["14,1"].owner,"a")
 assert.throws(()=>play(r,"b","remove"),/owner/)
 assert.throws(()=>send(r,"b",{type:"play",cmd:{type:"undo"}}))
 assert.equal(r.council.notes[0].text,"Bahçe")
})
test("Hizmet anlaşması tek tahsilatla uzak eve erişir ve bırakılabilir",()=>{
 const r=civicRoom(),at={x:14,z:-2}
 play(r,"a","park",14,-2)
 play(r,"b","house")
 const covered=()=>finances53(r.city.board,r.city.rate).houses.get(r.city.board["14,1"]).covered.has("park")
 assert(!covered())
 civic(r,"a","offer",{at,buyer:"b",mode:"access",amount:120})
 civic(r,"b","accept",{id:1})
 assert(covered())
 assert.throws(()=>civic(r,"b","accept",{id:1}))
 assert.throws(()=>play(r,"a","remove",14,-2))
 assert.equal(r.players.a.cash,1720)
 civic(r,"b","release",{id:1})
 assert(!covered())
 play(r,"a","remove",14,-2)
})

test("Mahalle sınırını çizen düzenler ve geri alma yabancı mahalleyi korur",()=>{
 const r=civicRoom()
 const create=(uid,name,x)=>send(r,uid,{type:"play",cmd:{type:"ward",id:0,mode:"create",name,a:{x,z:2},b:{x,z:4}}})
 create("a","Duru",4)
 assert.throws(()=>create("b","Bahar",4))
 assert.throws(()=>send(r,"b",{type:"play",cmd:{type:"ward",id:1,mode:"delete"}}))
 send(r,"a",{type:"play",cmd:{type:"ward",id:1,mode:"delete"}})
 create("b","Yaz",4)
 assert.throws(()=>send(r,"a",{type:"play",cmd:{type:"undo"}}))
 assert.equal(r.city.wards[0].name,"Yaz")
})

test("Kavşak dönüşümü sahipliği korur, yalnız sahibi yıkabilir", () => {
  const r = room();
  const road = {
    type: "road",
    at: { x: 12, z: 2 },
    end: { x: 6, z: 2 },
    turn: 0,
  };
  send(r, "a", { type: "play", cmd: road });
  const cmd = {
    type: "road",
    alignment: "circle",
    at: { x: 9, z: 2 },
    turn: 0,
  };
  assert.throws(() => send(r, "b", { type: "play", cmd }));
  send(r, "a", { type: "play", cmd });
  assert.equal(r.city.board["9,2"].owner, "a");
  assert.equal(r.city.board["8,2"].owner, "a");
  assert.throws(() => play(r, "b", "remove", 9, 2));
  play(r, "a", "remove", 9, 2);
  assert(!r.city.board["8,2"]);
});
test("5.7 defterinde ortak ödül, kişisel görev, eşzamanlı gün ve tekrar oynatma", () => {
  const events = [];
  function emit(uid, action, time, seq) {
    events.push({
      n: events.length,
      uid,
      time,
      join: action.type === "join",
      body: JSON.stringify({ v: 24, seed: 21, title: "Kıyı", seq, action }),
    });
  }
  emit("a", { type: "join", name: "Ada" }, 0, 1);
  emit("b", { type: "join", name: "Can" }, 1, 1);
  const build = (type, x, z) => ({
    type: "play",
    cmd: { type, at: { x, z }, turn: 0 },
  });
  emit("a", build("house", 14, 1), 2, 1);
  emit("a", build("house", 13, 0), 3, 2);
  emit("b", build("market", 13, -1), 4, 1);
  emit("a", { type: "tick" }, 30000, 3);
  const paid = events.reduce(step, undefined);
  assert.deepEqual(paid.city.story.paid, { a: 110, b: 120 });
  emit("b", { type: "tick" }, 30000, 2);
  const replay = events.reduce(step, undefined);
  assert.deepEqual(replay.players, paid.players);
  emit("a", { type: "tick" }, 60000, 3);
  const day3 = events.reduce(step, undefined);
  assert.deepEqual(day3.city.story.paid, { a: 0, b: 0 });
  assert.deepEqual(events.reduce(step, undefined), day3);
});

import { lots as slots } from "./boulevard.ts";
function newBoulevard() {
  return step(undefined, {
    uid: "a",
    n: 0,
    time: 0,
    join: true,
    body: JSON.stringify({
      action: { type: "join", name: "Ada", boulevard: true },
      title: "Merkez",
      v: 24,
      seq: 1,
      seed: 21,
    }),
  });
}
const settleLot = (r, id, slot) =>
  send(r, id, { type: "settle", slot, name: "Mahalle " + id });
test("Ana yolun iki yanında 10 mahalle ve ilk evleri", () => {
  const r = newBoulevard();
  for (let i = 0; i < 10; i++) {
    const id = i ? "p" + i : "a";
    if (i) apply(r, id, { type: "join", name: id }, 0);
    const z = slots[i].a.z + 4,
      x = i % 2 ? 11 : 9;
    assert.throws(() => play(r, id, "house", x, z));
    settleLot(r, id, i);
    assert.equal(r.players[id].cash, 2000);
    play(r, id, "house", x, z);
    assert.equal(r.city.board[x + "," + z].owner, id);
    assert(finances53(r.city.board, r.city.rate).active.has(x + "," + z));
  }
  assert.equal(r.city.wards.length, 10);
  assert.equal(new Set(r.city.wards.flatMap((w) => w.cells)).size, 1200);
});
test("Parsel çakışması, ikinci hak, komşu yol ve ana yol koruması", () => {
  const r = newBoulevard();
  apply(r, "b", { type: "join", name: "Bora" }, 0);
  settleLot(r, "a", 4);
  assert.throws(() => settleLot(r, "a", 2));
  assert.throws(() => settleLot(r, "b", 4));
  settleLot(r, "b", 5);
  assert.throws(() => play(r, "b", "house", 9, -5));
  assert.throws(() => play(r, "a", "remove", 10, -5));
  const road = (x) =>
    send(r, "a", {
      type: "play",
      cmd: { type: "road", at: { x: 10, z: -5 }, end: { x, z: -5 }, turn: 0 },
    });
  assert.throws(() => road(13));
  road(5);
  play(r, "a", "house", 6, -4);
  assert.throws(() => play(r, "b", "remove", 6, -4));
  assert.throws(() =>
    send(r, "b", {
      type: "play",
      cmd: { type: "expand", side: "west", size: 7 },
    }),
  );
});
test("Klasik odada özel parsel oluşturulamaz", () =>
  assert.throws(() => settleLot(room(), "a", 0)));
test("İki cephe aynı parktan yararlanır, bakım park sahibinde kalır", () => {
  const r = newBoulevard();
  apply(r, "b", { type: "join", name: "Bora" }, 0);
  settleLot(r, "a", 4);
  settleLot(r, "b", 5);
  play(r, "a", "house", 9, -8);
  play(r, "b", "house", 11, -8);
  const report = (id) =>
    finances53(
      r.city.board,
      r.city.rate,
      id,
      false,
      true,
      true,
      false,
      true,
      true,
    );
  const net = report("b").net;
  play(r, "a", "park", 9, -7);
  assert(report("b").net > net);
  assert.equal(report("a").fees, 5);
  assert.equal(report("b").fees, 0);
});

import { rearOffer, extendRear } from "./boulevard.ts";
import { validDecks as validCrossing } from "./viaduct.ts";
const growLot = (r, id = "a") => {
  const { tier, price } = rearOffer(r.city, id);
  send(r, id, { type: "grow", tier, price });
  return price;
};
test("Doğu genişlemesinde otoyol geçidi korunur ve yeni ev dışarıya bağlanır", () => {
  const r = newBoulevard();
  settleLot(r, "a", 5);
  assert.equal(growLot(r), 250);
  assert.equal(r.city.sides.east, 30);
  assert(validCrossing(r.city.board));
  const z = -8;
  const road = (x, to) =>
    send(r, "a", {
      type: "play",
      cmd: { type: "road", at: { x, z }, end: { x: to, z }, turn: 0 },
    });
  road(10, 20);
  road(27, 30);
  play(r, "a", "house", 29, z + 1);
  assert(finances53(r.city.board, r.city.rate).active.has("29,-7"));
  assert.throws(() => play(r, "a", "remove", 27, z));
  assert.equal(growLot(r), 400);
  assert.equal(growLot(r), 600);
  assert.equal(r.players.a.cash < 750, true);
});
test("Batı su indirimi ve art arda genişlemelerde cephe sabit", () => {
  const r = newBoulevard();
  settleLot(r, "a", 4);
  let wet = 0;
  for (let i = 0; i < 40; i++) {
    const d = rearOffer(r.city, "a");
    wet += d.water;
    if (d.water) assert(d.discount > 0);
    r.city = extendRear(r.city, "a", i, d.price);
    assert.equal(r.city.sides.west, 4 * (i + 1));
    const cells = r.city.wards[0].cells;
    assert.equal(new Set(cells.map((k) => k.split(",")[1])).size, 12);
    assert.equal(cells.length, 120 + 48 * (i + 1));
  }
  assert(wet > 0);
});
test("Teklif eskiyse veya bakiye yetmezse büyüme reddedilir, başka oyuncunun alanı korunur", () => {
  const r = newBoulevard();
  apply(r, "b", { type: "join", name: "Bora" }, 0);
  settleLot(r, "a", 5);
  settleLot(r, "b", 3);
  const order = (price) => send(r, "a", { type: "grow", tier: 0, price });
  assert.throws(() => order(1));
  r.players.a.cash = 249;
  assert.throws(() => order(250));
  r.players.a.cash = 250;
  order(250);
  assert.equal(r.players.a.cash, 0);
  assert.throws(() => order(250));
  assert.equal(r.city.wards[1].cells.length, 120);
  assert.throws(() => play(r, "b", "road", 28, -8));
  assert.equal(growLot(r, "b"), 250);
  assert.equal(r.city.wards[1].cells.length, 168);
});

import { portable as copy61, restore as read61 } from "./archive.ts";
import { start as camera61 } from "./world.ts";
test("Mahalleli oda alt geçitle birlikte tek kişilik kopyaya dönüşür", () => {
  const r = newBoulevard();
  settleLot(r, "a", 5);
  growLot(r);
  const save = read61(
    copy61({ title: "Göl", city: view(r, "a"), camera: camera61 }),
  );
  assert.equal(save.city.boulevard, undefined);
  assert.equal(save.city.wards[0].cells.length, 168);
  assert.equal(save.city.board["21,-8"].tunnel, true);
});

test("Önceden sınıra ulaşmış yol yeni alt geçide bağlanır", () => {
  const r = newBoulevard();
  settleLot(r, "a", 5);
  send(r, "a", {
    type: "play",
    cmd: { type: "road", at: { x: 10, z: -8 }, end: { x: 20, z: -8 }, turn: 0 },
  });
  const before = r.city.board["20,-8"];
  growLot(r);
  assert(!before.ports.includes("21,-8"));
  assert(finances53(r.city.board, r.city.rate).active.has("27,-8"));
});

function economyRoom(boulevard = true) {
  const r = step(undefined, {
    n: 0,
    uid: "a",
    join: true,
    time: 0,
    body: JSON.stringify({
      v: 25,
      seed: 21,
      title: "Komşular",
      seq: 1,
      action: { type: "join", name: "Ada", boulevard },
    }),
  });
  apply(r, "b", { type: "join", name: "Bora" }, 0);
  if (boulevard) {
    settleLot(r, "a", 4);
    settleLot(r, "b", 5);
    play(r, "a", "house", 9, -8);
    play(r, "b", "house", 11, -8);
  }
  return r;
}
const levy = (r, id, rate) =>
  send(r, id, { type: "play", cmd: { type: "rate", rate } });
const balance62 = (r, id) =>
  finances53(
    r.city.board,
    r.city.rate,
    id,
    false,
    true,
    true,
    false,
    true,
    true,
    r.city.localRates,
  );
test("Mahalle vergisi komşunun mutluluğunu ve gelirini değiştirmez, geri alınır", () => {
  const r = economyRoom();
  const base = balance62(r, "a").net;
  levy(r, "b", "high");
  const b = r.city.board["11,-8"];
  assert.equal(balance62(r, "a").houses.get(b).happy, 15);
  assert.equal(balance62(r, "a").net, base);
  levy(r, "a", "low");
  assert.equal(balance62(r, "b").houses.get(r.city.board["9,-8"]).happy, 45);
  send(r, "b", { type: "play", cmd: { type: "undo" } });
  assert.equal(r.city.localRates.a, "low");
  assert.equal(r.city.localRates.b, "normal");
  assert.equal(balance62(r, "b").net, base);
});
test("Park bakım desteği tek kez ödenir, günlük kasa ve gelişim mahalle vergisine uyar", () => {
  const r = economyRoom();
  play(r, "a", "park", 9, -7);
  levy(r, "b", "high");
  const a = balance62(r, "a"),
    b = balance62(r, "b");
  assert.equal(a.credit, 3);
  assert.equal(b.credit, 0);
  assert.equal(a.net, a.gross - 5 + 3);
  assert.equal(a.support.get(r.city.board["9,-7"]).homes.length, 2);
  const cash = r.players.a.cash;
  apply(r, "a", { type: "tick" }, 30000);
  assert.equal(r.players.a.cash, cash + a.net + (r.city.story.paid.a ?? 0));
  assert.equal(r.city.board["9,-8"].progress, 1);
  assert.equal(r.city.board["11,-8"].progress, 0);
  r.city = { ...r.city, peak: 500 };
  play(r, "a", "park", 9, -9);
  assert.equal(balance62(r, "a").credit, 3);
  play(r, "b", "remove", 11, -8);
  assert.equal(balance62(r, "a").credit, 0);
});
test("Yol sahibi son çıkışı sökebilir, alternatif yol komşuyu bağlı tutar", () => {
  const r = economyRoom(false);
  assert.throws(() => levy(r, "b", "low"), /host/);
  const street = (x, z, X, Z) =>
    send(r, "a", {
      type: "play",
      cmd: { type: "road", at: { x, z }, end: { x: X, z: Z }, turn: 0 },
    });
  street(14, 0, 6, 0);
  play(r, "b", "house", 6, 1);
  const cut = structuredClone(r);
  play(cut, "a", "remove", 11, 0);
  assert(!balance62(cut, "b").active.has("6,1"));
  assert.equal(cut.city.board["6,1"].owner, "b");
  const batch = structuredClone(r);
  send(batch, "a", {type: "play", cmd: {type: "remove", batch: [{x:11,z:0},{x:10,z:0}]}});
  assert(!batch.city.board["11,0"] && !batch.city.board["10,0"]);
  street(12, 0, 12, -2);
  street(12, -2, 9, -2);
  street(9, -2, 9, 0);
  play(r, "a", "remove", 11, 0);
  assert(balance62(r, "b").active.has("6,1"));
});
test("6.1 defteri ilk yeni komutla yükseltilir ve eski oran korunur", () => {
  const r = newBoulevard();
  settleLot(r, "a", 4);
  levy(r, "a", "high");
  assert.equal(r.city.rate, "high");
  assert.equal(r.city.localRates, undefined);
  const next = step(r, {
    n: 3,
    uid: "b",
    time: 20,
    join: true,
    body: JSON.stringify({
      v: 25,
      seq: 1,
      action: { type: "join", name: "Bora" },
    }),
  });
  settleLot(next, "b", 5);
  levy(next, "b", "low");
  assert.equal(next.city.rate, "high");
  assert.equal(next.city.localRates.b, "low");
  assert(!r.city.localRates);
});

test("Komşunun vergi kararı market gelirine yansımaz", () => {
  const r = economyRoom();
  play(r, "b", "market", 11, -7);
  const income = () =>
    balance62(r, "a").commerce.records.get(r.city.board["11,-7"]).income;
  const base = income();
  assert(base > 0);
  levy(r, "a", "low");
  assert.equal(income(), base);
  levy(r, "b", "high");
  assert.equal(income(), base * 1.25);
});
test("6.2 defterinde farklı vergi oranları ve destek aynı bakiyelerle yeniden oynatılır", () => {
  const events = [];
  const add = (uid, action) =>
    events.push({
      uid,
      n: events.length,
      time: action.type === "tick" ? 30000 : 0,
      join: action.type === "join",
      body: JSON.stringify({
        v: 25,
        seed: 21,
        title: "Yaka",
        seq: events.filter((e) => e.uid === uid && !e.join).length + 1,
        action,
      }),
    });
  for (const [uid, slot, x] of [
    ["a", 4, 9],
    ["b", 5, 11],
  ]) {
    add(uid, { type: "join", name: "Oyuncu" + uid, boulevard: true });
    add(uid, { type: "settle", name: "Semt" + uid, slot });
    add(uid, {
      type: "play",
      cmd: { type: "house", at: { x, z: -8 }, turn: 0 },
    });
    add(uid, {
      type: "play",
      cmd: { type: "rate", rate: x === 9 ? "low" : "high" },
    });
  }
  add("a", {
    type: "play",
    cmd: { type: "park", at: { x: 9, z: -7 }, turn: 0 },
  });
  add("a", { type: "tick" });
  const replay = () => events.reduce(step, undefined);
  const r = replay();
  assert.deepEqual(r.city.localRates, { a: "low", b: "high" });
  assert.equal(balance62(r, "a").credit, 3);
  assert.deepEqual(replay().players, r.players);
});

function marketRoom() {
  const r = economyRoom();
  r.city = { ...r.city, competition: {} };
  play(r, "a", "bakery", 9, -7);
  play(r, "b", "cafe", 11, -7);
  return r;
}
const sales63 = (r, x = 9, z = -7) =>
  finances53(
    r.city.board,
    r.city.rate,
    undefined,
    false,
    true,
    true,
    false,
    true,
    true,
    r.city.localRates,
    true,
  ).commerce.records.get(r.city.board[x + "," + z]);
const pricing63 = (r, id, x, price) =>
  send(r, id, { type: "pricing", at: { x, z: -7 }, price });
test("Çarşı · ortak talep bir kez sayılır ve fiyat rekabeti satışları değiştirir", () => {
  const r = marketRoom(),
    a = sales63(r),
    b = sales63(r, 11);
  assert.equal(a.clients, 4);
  assert.equal(b.clients, 4);
  assert.equal(a.visitors, 2);
  assert.equal(a.potential, 8);
  assert.equal(a.rivals.size, 1);
  assert(a.income < a.soloIncome);
  pricing63(r, "a", 9, "low");
  assert.equal(sales63(r).clients, 6);
  assert.equal(sales63(r, 11).clients, 2);
  assert(sales63(r, 11).income < b.income);
  assert.throws(() => pricing63(r, "b", 9, "high"), /owner/);
  assert.throws(() => pricing63(r, "a", 9, "fake"));
  play(r, "b", "remove", 11, -7);
  assert.equal(sales63(r).clients, 8);
  assert.equal(sales63(r).rivals.size, 0);
});
test("Çarşı · ilgisiz sektörler ayrı talep alır ve 6.2 algoritması değişmez", () => {
  const r = marketRoom();
  const legacy = balance62(r, "a").commerce.records.get(r.city.board["9,-7"]);
  assert.equal(legacy.clients, 8);
  play(r, "b", "market", 11, -9);
  assert.equal(sales63(r, 11, -9).clients, 8);
  assert.equal(sales63(r, 11, -9).rivals.size, 0);
  assert.equal(sales63(r).clients + sales63(r, 11).clients, 8);
});
test("Çarşı · işletme gelişimi ve mahalle başarıları gün kapanışında kaydedilir", () => {
  const r = marketRoom();
  const cash = r.players.a.cash;
  const expected = finances53(
    r.city.board,
    r.city.rate,
    "a",
    false,
    true,
    true,
    false,
    true,
    true,
    r.city.localRates,
    true,
  ).net;
  apply(r, "a", { type: "tick" }, 30000);
  assert.equal(r.players.a.cash, cash + expected + (r.city.story.paid.a ?? 0));
  for (let i = 2; i <= 13; i++) apply(r, "a", { type: "tick" }, i * 30000);
  assert.equal(r.city.board["9,-7"].level, 3);
  assert.equal(r.city.competition.a.visits, 52);
  assert(r.city.competition.a.star);
  assert.equal(r.city.competition.b.visits, 52);
});
test("Çarşı · eski oda yeni olayla yükselir, fiyat ve ziyaretler tekrar oynatılır", () => {
  const events = [];
  const add = (uid, action, v = 26, time = 0) =>
    events.push({
      n: events.length,
      time,
      uid,
      join: action.type === "join",
      body: JSON.stringify({
        action,
        title: "Çarşı",
        seed: 21,
        v,
        seq: events.filter((e) => e.uid === uid && !e.join).length + 1,
      }),
    });
  add("a", { type: "join", name: "Ada", boulevard: true }, 25);
  add("a", { type: "settle", name: "Kent", slot: 4 }, 25);
  for (const [type, z] of [
    ["house", -8],
    ["cafe", -7],
  ])
    add("a", { type: "play", cmd: { type, turn: 0, at: { x: 9, z } } }, 25);
  const old = events.reduce(step, undefined);
  assert.equal(old.city.competition, undefined);
  add("a", { type: "pricing", at: { x: 9, z: -7 }, price: "high" });
  add("a", { type: "tick" }, 26, 30000);
  const r = events.reduce(step, undefined);
  assert.equal(r.city.competition.a.visits, 4);
  assert.equal(r.city.board["9,-7"].price, "high");
  assert.deepEqual(events.reduce(step, undefined).players, r.players);
  assert(!old.city.competition);
});

import {quote as quote64} from "./incidents.ts";
function attackRoom(){
 const r=marketRoom();
 play(r,"a","market",9,-9);
 play(r,"a","flower",9,-10);
 r.city.board={...r.city.board};
 for(const z of [-13,-12,-11,-6,-5,-4,-3,-2,-1,0,1,2])r.city.board["9,"+z]={...r.city.board["9,-8"],z,level:2};
 return r;
}
const offer64=(r,kind="blaze")=>quote64(r.city,"a",r.city.board["11,-7"],kind);
function attempt64(kind,win){
 const base=attackRoom(),d=offer64(base,kind);
 assert.equal(d.block,undefined);
 for(let now=1;now<160;now++){
 const r=structuredClone(base);
 apply(r,"a",d.action,now,r.players.a.seq+1);
 if(r.city.attempts.at(-1).success===win){
 assert.equal(r.players.a.cash,base.players.a.cash-d.action.fee);
 return r;
 }
 }
 assert.fail("outcome");
}
test("Sabotaj · kilit, sahiplik, değişen fiyat ve bakiye",()=>{
 assert.equal(offer64(marketRoom()).block,"locked");
 const r=attackRoom(),a=offer64(r).action,m=r.players.a.cash;
 assert.throws(()=>send(r,"b",a));
 assert.throws(()=>send(r,"a",{...a,fee:0}));
 r.city.board={...r.city.board,"9,-12":{...r.city.board["9,-12"],kind:"fire"}};
 assert(offer64(r).action.fee>a.fee);
 assert.throws(()=>send(r,"a",a));
 assert.equal(m,r.players.a.cash);
 r.players.a.cash=1;
 assert.throws(()=>send(r,"a",offer64(r).action));
 assert(!r.city.nextAttempt);
});
test("Sabotaj · başarısızlık da 7 gün bekletir",()=>{
 const r=attempt64("party",false);
 assert.equal(offer64(r).wait,7);
 assert.throws(()=>send(r,"a",offer64(r).action));
 for(let i=1;i<=7;i++)apply(r,"a",{type:"tick"},i*30000);
 assert.equal(offer64(r).wait,0);
});
test("Yangın · sahibi onarabilir, ikinci tahsilat engellenir",()=>{
 const r=attempt64("blaze",true),d=r.city.board["11,-7"].incident,m=r.players.b.cash;
 const repair={type:"repair",at:{x:11,z:-7},until:d.until};
 assert.throws(()=>send(r,"a",repair));
 const demolished=structuredClone(r);
 play(demolished,"b","remove",11,-7);
 assert(!demolished.city.board["11,-7"]);
 send(r,"b",repair);
 assert.throws(()=>send(r,"b",repair));
 assert.equal(r.players.b.cash,m-d.repair);
 assert(!r.city.board["11,-7"].incident);
});
test("Gürültü · yalnız hedefin evleri etkilenir ve iki gün sonra düzelir",()=>{
 const r=attempt64("party",true);
 const mood=(r,x)=>finances53(r.city.board,r.city.rate).houses.get(r.city.board[x+",-8"]).happy;
 assert.equal(mood(attackRoom(),11)-mood(r,11),20);
 assert.equal(mood(attackRoom(),9),mood(r,9));
 for(let i=1;i<=2;i++)apply(r,"a",{type:"tick"},i*30000);
 assert(!r.city.board["11,-7"].incident);
});

function town64b(){
 const r=attackRoom();
 const board={...r.city.board};
 for(const [z,kind] of [[-14,"cafe"],[-16,"ice"],[-18,"clinic"],[-20,"wheat"],[-23,"mill"],[-26,"tower"],[-30,"tower"]])
 board["9,"+z]={...board["9,-8"],z,kind};
 r.city={...r.city,board,contributors:["a"]};
 return r;
}
function win64b(kind){
 const base=town64b(),d=offer64(base,kind);
 assert.equal(d.block,undefined);
 for(let i=1;i<150;i++){
 const r=structuredClone(base);
 apply(r,"a",d.action,i,r.players.a.seq+1);
 if(r.city.attempts[0].success)return r;
 }
 assert.fail(kind);
}
test("6.4b · beş koşul, savunma ve geçersiz istek",()=>{
 const r=marketRoom();
 for(const kind of ["health","cooler","delay","festival","neon"]){
 const d=offer64(r,kind);
 assert(d.block);
 assert.throws(()=>send(r,"a",d.action));
 }
 const c=town64b();
 assert(offer64(c,"health").defense>0);
 const a=offer64(c,"neon").action;
 c.city.board={...c.city.board,"11,-7":{...c.city.board["11,-7"],level:2}};
 assert(offer64(c,"neon").action.fee>a.fee);
 assert.throws(()=>send(c,"a",a));
});
for(const kind of ["cooler","delay","neon","festival","health"])test("6.4b · etki ve toparlanma "+kind,()=>{
 const r=win64b(kind),base=town64b(),before=sales63(base,11),after=sales63(r,11);
 if(kind==="health")assert(balance62(base,"a").labor.workers>balance62(r,"a").labor.workers);
 if(kind==="cooler"||kind==="neon"){
 assert(before.clients>0);
 assert.equal(after.clients,Math.floor(before.clients*(kind==="cooler"?.5:.6)));
 }
 if(kind==="delay"){
 assert.equal(after.local+after.imported,0);
 assert(before.income>after.income);
 }
 if(kind==="festival"){
 assert.equal(after.income,before.income*.75);
 assert.equal(sales63(r).income,sales63(base).income*1.25);
 }
 const duration=kind==="health"?3:1;
 for(let i=1;i<=duration;i++){
 assert(r.city.board["11,-7"].incident);
 apply(r,"b",{type:"tick"},30000*i);
 }
 assert(!r.city.board["11,-7"].incident);
});

const offer65=(r,kind,at,to="b",uid="a")=>send(r,uid,{type:"pact",op:"offer",kind,at,to})
const accept65=(r,id=1,uid="b")=>send(r,uid,{type:"pact",op:"accept",id})
const run65=(r,n)=>{for(let i=0;i<n;i++)apply(r,"a",{type:"tick"},r.clock+30000)}
const income65=(r,id)=>finances53(r.city.board,r.city.rate,id,false,true,true,false,true,true,r.city.localRates,true,r.city.pacts).net
test("6.5 · saldırmazlık iki yönlü, eski teklif ve yeniden kabul geçersiz",()=>{
 const r=attackRoom(),old=offer64(r).action
 offer65(r,"peace")
 assert.throws(()=>accept65(r,1,"a"))
 accept65(r)
 assert.throws(()=>accept65(r))
 assert.throws(()=>send(r,"a",old))
 assert.equal(quote64(r.city,"b",r.city.board["9,-7"],"party").block,"truce")
 run65(r,7)
 assert.equal(offer64(r).block,undefined)
 offer65(r,"peace")
 run65(r,3)
 assert.throws(()=>accept65(r,2))
})
test("6.5 · ittifak dış girişimi zorlaştırır, ikinci müttefik reddedilir",()=>{
 const r=attackRoom()
 apply(r,"c",{type:"join",name:"Cem"},0);settleLot(r,"c",6)
 const before=offer64(r,"party").action.chance
 offer65(r,"ally",undefined,"b","c");accept65(r)
 assert.equal(offer64(r,"party").action.chance,before-10)
 assert.throws(()=>offer65(r,"ally"))
})
test("6.5 · ortaklık satış gelirini korur, yıkımı engeller",()=>{
 const r=attackRoom(),a=income65(r,"a"),b=income65(r,"b"),cash=r.players.a.cash
 offer65(r,"share",{x:9,z:-7})
 accept65(r)
 assert.equal(r.players.a.cash,cash+60)
 assert.equal(income65(r,"a")+income65(r,"b"),a+b)
 assert(income65(r,"b")>b)
 assert.throws(()=>play(r,"a","remove",9,-7))
 run65(r,14);assert.equal(r.city.pacts.length,0)
})
test("6.5 · arsa yalnız kiracıya ve tek karelik işletmeye açılır",()=>{
 const r=marketRoom(),at={x:9,z:-9}
 offer65(r,"lease",at);accept65(r)
 assert.throws(()=>play(r,"a","house",9,-9))
 assert.throws(()=>play(r,"b","house",9,-9))
 play(r,"b","market",9,-9)
 assert.equal(r.city.board["9,-9"].owner,"b")
 const paid=income65(r,"a"),plain=structuredClone(r)
 plain.city.pacts=[]
 assert(paid>income65(plain,"a"))
 assert.throws(()=>play(r,"a","remove",9,-9))
 run65(r,14);assert.equal(r.city.pacts.length,1)
 play(r,"b","remove",9,-9)
 assert.equal(r.city.pacts.length,0)
 assert.throws(()=>send(r,"b",{type:"play",cmd:{type:"undo"}}))
 play(r,"a","house",9,-9)
})
test("6.5 · sigorta yalnız başarıda bir kez ödeme yapar",()=>{
 const base=attackRoom(),cash=base.players.b.cash
 offer65(base,"cover",undefined,"b","b")
 assert.throws(()=>offer65(base,"cover",undefined,"b","b"))
 const outcomes=new Set()
 for(let now=1;now<120&&outcomes.size<2;now++){
 const r=structuredClone(base)
 apply(r,"a",offer64(r).action,now,r.players.a.seq+1)
 const win=r.city.attempts[0].success;outcomes.add(win)
 assert.equal(r.players.b.cash,cash-60+(win?120:0))
 assert.equal(r.city.pacts.length,win?0:1)
 }
 assert.equal(outcomes.size,2)
 run65(base,10);assert.equal(base.city.pacts.length,0)
})
test("6.5 · bakiye ve mülkiyet kabulde tekrar kontrol edilir",()=>{
 const r=marketRoom()
 assert.throws(()=>offer65(r,"lease",{x:11,z:-9}))
 offer65(r,"share",{x:9,z:-7})
 r.players.b.cash=59
 assert.throws(()=>accept65(r));assert.equal(r.players.b.cash,59)
 r.players.b.cash=2000;play(r,"a","remove",9,-7)
 assert.throws(()=>accept65(r))
 send(r,"b",{type:"pact",op:"decline",id:1})
 assert.equal(r.city.pacts.length,0)
})
test("6.5 · boş kira serbest bırakılabilir veya süre sonunda düşer",()=>{
 const r=marketRoom(),at={x:9,z:-9}
 offer65(r,"lease",at);accept65(r)
 assert.throws(()=>send(r,"a",{type:"pact",op:"decline",id:1}))
 send(r,"b",{type:"pact",op:"decline",id:1})
 assert.equal(r.city.pacts.length,0)
 offer65(r,"lease",at);accept65(r,2)
 run65(r,14)
 assert.equal(r.city.pacts.length,0)
 play(r,"a","house",9,-9)
})
test("6.5 · gerçek gün kapanışında iki kasaya doğru pay yatırılır",()=>{
 const r=attackRoom()
 offer65(r,"share",{x:9,z:-7});accept65(r)
 const balances=Object.fromEntries(["a","b"].map(id=>[id,r.players[id].cash+income65(r,id)]))
 run65(r,1)
 for(const id of ["a","b"])assert.equal(r.players[id].cash,balances[id]+(r.city.story?.paid[id]??0))
})

import {status as specStatus} from "./specialty.ts"
const pick66=(r,path,uid="a")=>send(r,uid,{type:"specialty",op:"choose",path})
const upgrade66=(r,path,x,z)=>send(r,"a",{type:"specialty",op:"upgrade",path,at:{x,z}})
const report66=(r,id="a")=>finances53(r.city.board,r.city.rate,id,false,true,true,false,true,true,r.city.localRates,true,r.city.pacts,r.city.specialties)
function town66(){
 const r=marketRoom()
 r.players.a.cash=6000
 play(r,"a","house",9,-9)
 return r
}
test("6.6 · nüfus kişisel, ilk seçim ücretsiz, klasik şehir kapalı",()=>{
 const r=town66(),money=r.players.a.cash
 assert.throws(()=>pick66(r,"green","b"))
 assert.throws(()=>pick66(r,"bogus"))
 pick66(r,"green")
 assert.equal(r.players.a.cash,money)
 assert.throws(()=>pick66(r,"science"))
 assert.throws(()=>pick66(economyRoom(false),"green"))
})
test("6.6 · sera yalnız kendi evlerinde bonusu ikiye katlar ve adı korunur",()=>{
 const r=town66()
 play(r,"a","park",9,-10)
 send(r,"a",{type:"play",cmd:{type:"rename",name:"Lale",axis:"place",at:{x:9,z:-10}}})
 const mood=x=>report66(r).houses.get(r.city.board[x+",-8"]).happy
 const mine=mood(9),neighbor=mood(11)
 pick66(r,"green")
 assert.equal(mood(9),mine+4)
 const money=r.players.a.cash
 upgrade66(r,"green",9,-10)
 assert.equal(mood(9),mine+8)
 assert.equal(r.city.board["9,-10"].names.place,"Lale")
 assert.equal(mood(11),neighbor)
 assert.equal(r.players.a.cash,money-360)
 assert.throws(()=>upgrade66(r,"green",9,-10))
 assert.equal(r.players.a.cash,money-360)
 assert(specStatus(r.city,"a").enabled)
})
test("6.6 · çarşı bonusu, olayda duraklama, değişim süresi ve eski yapıya dönüş",()=>{
 const r=town66()
 const sale=()=>report66(r).commerce.records.get(r.city.board["9,-7"]).income
 const before=sale()
 pick66(r,"bazaar");assert(Math.abs(sale()-before*1.12)<1e-6)
 upgrade66(r,"bazaar",9,-7);assert(Math.abs(sale()-before*1.24)<1e-6)
 const old=r.city.board
 r.city.board={...old,"9,-7":{...old["9,-7"],incident:{kind:"party",until:r.city.day+2,repair:0}}}
 assert(!specStatus(r.city,"a").enabled)
 assert(Math.abs(sale()-before*1.12)<1e-6)
 r.city.board=old
 run65(r,13);assert.throws(()=>pick66(r,"green"));run65(r,1)
 const money=r.players.a.cash
 pick66(r,"green")
 assert.equal(r.players.a.cash,money-150)
 assert(!r.city.board["9,-7"].signature)
 assert.equal(r.city.board["9,-7"].kind,"bakery")
})
test("6.6 · gözlemevi çalışan hanelerin vergisini artırır",()=>{
 const r=town66()
 play(r,"a","house",9,-11)
 play(r,"a","library",9,-5)
 const tax=()=>report66(r).houses.get(r.city.board["9,-8"]).tax
 const start=tax()
 pick66(r,"science");const first=tax()
 upgrade66(r,"science",9,-5)
 assert(first>start&&tax()>first)
 assert.equal(r.city.board["9,-5"].signature,"science")
})
test("6.6 · hatalı hedef, yetersiz bakiye ve yıkımı geri alma",()=>{
 const r=town66();pick66(r,"bazaar")
 assert.throws(()=>upgrade66(r,"bazaar",11,-7))
 assert.throws(()=>upgrade66(r,"green",9,-7))
 r.players.a.cash=419;assert.throws(()=>upgrade66(r,"bazaar",9,-7))
 assert.equal(r.players.a.cash,419)
 r.players.a.cash=500;upgrade66(r,"bazaar",9,-7)
 play(r,"a","remove",9,-7)
 assert(!specStatus(r.city,"a").landmark)
 send(r,"a",{type:"play",cmd:{type:"undo"}})
 assert(specStatus(r.city,"a").enabled)
})
test("6.6 · tek kişilik kopya temel binayı korur",()=>{
 const r=town66()
 pick66(r,"bazaar")
 upgrade66(r,"bazaar",9,-7)
 const save=read61(copy61({title:"Kavak",city:view(r,"a"),camera:camera61}))
 assert.equal(save.city.board["9,-7"].kind,"bakery")
 assert(!save.city.board["9,-7"].signature)
 assert(!save.city.specialties)
})
test("6.6 · ticaret primi ortaklık payından önce hesaplanır",()=>{
 const r=town66()
 pick66(r,"bazaar");upgrade66(r,"bazaar",9,-7)
 const before=report66(r,"b").net
 const revenue=report66(r).commerce.records.get(r.city.board["9,-7"]).income
 offer65(r,"share",{x:9,z:-7});accept65(r)
 assert.equal(report66(r,"b").net-before,Math.floor(revenue*.3))
 const expected=r.players.b.cash+report66(r,"b").net
 run65(r,1)
 assert.equal(r.players.b.cash,expected+(r.city.story?.paid.b??0))
})

import {initialize as civic67,sanitation as waste67,wastePenalty} from "./government.ts"
import {validAlignment as valid67,ring as ring67} from "./alignment.ts"
import {exits as exits67} from "./streets.ts"
import {connected as links67} from "./network.ts"
function city67(){
 const r=marketRoom()
 r.city=civic67(r.city)
 return r
}
const act67=(r,id,op,args={})=>send(r,id,{type:"gov",op,...args})
function elect67(r){
 for(const id of ["a","b"])act67(r,id,"vote",{term:1,candidate:"a"})
}
test("6.7 · kavşak, iki yön, 12 boş parsel ve dış bağlantı",()=>{
 const r=city67(),b=r.city.board
 assert(valid67(b))
 assert.equal(b["10,0"].town,"hall")
 const ring=ring67({x:10,z:0})
 for(const [i,p] of ring.entries()){
 const next=ring[(i+1)%8],prev=ring[(i+7)%8]
 const out=exits67(b,b[p.x+","+p.z])
 assert(out.includes(b[next.x+","+next.z]))
 assert(!out.includes(b[prev.x+","+prev.z]))
 }
 const live=links67(b,true)
 for(const id of ["10,-116","10,116","9,-7","11,-7","11,0","10,-1"])assert(live.has(id),id)
 for(let slot=0;slot<12;slot++){
 const game=newBoulevard();game.city=civic67(game.city)
 settleLot(game,"a",slot)
 assert.equal(game.city.wards[0].cells.length,120)
 assert(!game.city.wards[0].cells.some(id=>game.city.board[id]?.circle))
 }
})
test("6.7 · başkanlık seçimi, tek oy, dönem sonu ve eski yetki",()=>{
 const r=city67()
 act67(r,"b","vote",{term:1,candidate:"a"})
 assert.throws(()=>act67(r,"b","vote",{term:1,candidate:"b"}))
 assert.throws(()=>act67(r,"a","landfill",{site:"north"}))
 act67(r,"a","vote",{term:1,candidate:"a"})
 assert.equal(r.city.gov.mayor,"a")
 assert.throws(()=>act67(r,"b","landfill",{site:"north"}))
 run65(r,14)
 assert.equal(r.city.gov.term,2)
 assert(!r.city.gov.mayor)
 assert.throws(()=>act67(r,"a","vote",{term:1,candidate:"a"}))
 assert.throws(()=>act67(r,"a","landfill",{site:"south"}))
})
test("6.7 · saha, filo ve kademeli temizlik, çift tahsilat yok",()=>{
 const r=city67();elect67(r)
 const load=waste67(r.city).generated
 run65(r,2);assert.equal(r.city.gov.waste,2*load)
 assert(wastePenalty(r.city.gov)>0)
 const cash=r.players.a.cash,treasury=r.city.gov.balance
 assert.throws(()=>act67(r,"a","truck",{count:0}))
 act67(r,"a","landfill",{site:"south"})
 assert.throws(()=>act67(r,"a","landfill",{site:"north"}))
 act67(r,"a","truck",{count:0})
 assert.throws(()=>act67(r,"a","truck",{count:0}))
 assert.equal(r.city.gov.balance,treasury-680)
 assert.equal(cash,r.players.a.cash)
 assert.equal(r.city.board["12,52"].town,"dump")
 assert.equal(waste67(r.city).capacity,24)
 run65(r,1);assert.equal(r.city.gov.waste,0)
 const solo=read61(copy61({title:"Paylaşım",city:view(r,"a"),camera:{...camera61,scale:.42}}))
 assert(!solo.city.gov);assert.equal(solo.camera.scale,.42)
})
test("6.7 · meclis kararı, rezerv, katkı ve program süresi",()=>{
 const r=city67();elect67(r)
 act67(r,"b","motion",{kind:"recycle"})
 assert.throws(()=>act67(r,"b","ballot",{id:1,yes:true}))
 act67(r,"a","landfill",{site:"north"})
 act67(r,"a","truck",{count:0})
 assert.throws(()=>act67(r,"a","truck",{count:1}))
 const before=waste67(r.city).generated
 act67(r,"a","ballot",{id:1,yes:true})
 assert.equal(r.city.gov.balance,20)
 assert(waste67(r.city).generated<before)
 assert.throws(()=>act67(r,"a","ballot",{id:1,yes:true}))
 const cash=r.players.b.cash
 act67(r,"b","give",{amount:50})
 assert.equal(r.players.b.cash,cash-50);assert.equal(r.city.gov.balance,70)
 assert.throws(()=>act67(r,"b","give",{amount:-100}))
 run65(r,7);assert(!r.city.gov.programs.recycle)
})
test("6.7 · önceki şehir kaydı bir kez yükselir",()=>{
 const r=marketRoom(),old=r.city.board["9,-7"]
 const event={uid:"a",join:false,time:1,n:9,body:JSON.stringify({v:27,seq:r.players.a.seq+1,action:{type:"gov",op:"give",amount:50}})}
 const next=step(r,event)
 assert.equal(next.city.gov.balance,950)
 assert.equal(next.city.board["9,-7"],old)
 assert(!r.city.gov)
 assert.equal(civic67(next.city),next.city)
})

import {landfillLimit, pendingWaste, dailyGovernment} from "./government.ts";
test("Dolu saha toplamayı durdurur, değişim filo ve bekleyen çöpleri korur",()=>{
 const r=city67();elect67(r);
 act67(r,"a","give",{amount:600});
 act67(r,"a","landfill",{site:"north"});
 act67(r,"a","truck",{count:0});
 r.city.gov.stored=landfillLimit-2;
 const load=waste67(r.city).generated;
 assert.equal(waste67(r.city).capacity,2);
 run65(r,1);
 assert.equal(r.city.gov.stored,landfillLimit);
 assert.equal(r.city.gov.waste,load-2);
 assert.equal(waste67(r.city).capacity,0);
 run65(r,1);
 const debt=2*load-2, cash=r.city.gov.balance;
 assert.equal(r.city.gov.waste,debt);
 assert.equal(Object.values(pendingWaste(r.city)).reduce((a,b)=>a+b,0),debt);
 assert.throws(()=>act67(r,"b","landfill",{site:"south"}));
 assert.throws(()=>act67(r,"a","landfill",{site:"north"}));
 const poor=structuredClone(r); poor.city.gov.balance=499;
 assert.throws(()=>act67(poor,"a","landfill",{site:"south"}));
 assert.equal(poor.city.board["12,-52"].town,"dump");
 act67(r,"a","landfill",{site:"south"});
 assert.equal(r.city.gov.balance,cash-500);
 assert.equal(r.city.gov.trucks,1);
 assert.equal(r.city.gov.stored,0);
 assert.equal(r.city.gov.waste,debt);
 assert.equal(r.city.board["12,52"].town,"dump");
 for(let i=11;i<=13;i++)for(let j=-53;j<=-51;j++)assert.equal(r.city.board[i+","+j],undefined);
 assert.throws(()=>act67(r,"a","landfill",{site:"north"}));
 run65(r,1);
 assert.equal(r.city.gov.stored,Math.min(debt+load,24));
 assert.equal(r.city.gov.waste,Math.max(0,debt+load-24));
});
test("Eski günler sahayı geriye dönük doldurmaz, yeni günde adresler temizlenir",()=>{
 const r=city67();elect67(r);
 run65(r,1);
 assert(pendingWaste(r.city)["9,-7"]>0);
 assert(pendingWaste(r.city)["11,-7"]>0);
 act67(r,"a","landfill",{site:"north"});
 act67(r,"a","truck",{count:0});
 delete r.city.gov.stored;
 const old=dailyGovernment(r.city,{...r.city,day:r.city.day+1},true);
 assert.equal(old.gov.stored,undefined);
 run65(r,1);
 assert(r.city.gov.stored>0);
 assert.deepEqual(pendingWaste(r.city),{});
});

import {offices,sector} from "./radial.ts";
import {cityBudget as ringBudget} from "./economy.ts";
function ringRoom(v=32){
 return step(undefined,{n:0,uid:"a",join:true,time:0,body:JSON.stringify({v,seed:17,seq:1,action:{type:"join",name:"Ada",boulevard:true},title:"Çember"})})
}
test("Sekiz dilim, merkez kavşağı, ortak yol ve dışa doğru büyüme",()=>{
 const r=ringRoom();
 assert.equal(ringRoom(30).city.radial,undefined);
 assert.equal(r.city.board["10,0"].town,"hall");
 assert.equal(links67(r.city.board).size,Object.keys(r.city.board).length-1);
 const ids=new Set();
 for(let i=0;i<8;i++){
   const user=i?"m"+i:"a";
   if(i)apply(r,user,{type:"join",name:user},1);
   if(i)assert.throws(()=>send(r,user,{type:"settle",slot:0,name:user}),/rejected/);
   send(r,user,{type:"settle",slot:i,name:user});
   const p=offices[i];
   assert.equal(r.city.board[p.x+","+p.z].town,"office");
   const d=rearOffer(r.city,user);
   assert.ok(d.cells.every(p=>sector(p)===i&&Math.hypot(p.x-10,p.z)>19));
   send(r,user,{type:"grow",tier:0,price:d.price});
   for(const id of r.city.wards[i].cells){
     assert.ok(!ids.has(id));ids.add(id);
     assert.ok(!r.city.board[id]?.spoke);
   }
   const [x,z]=[[18,1],[11,8],[9,8],[2,1],[2,-1],[9,-8],[11,-8],[18,-1]][i];
   play(r,user,"house",x,z);
   assert.ok(links67(r.city.board).has(x+","+z));
   assert.throws(()=>play(r,user,"remove",p.x,p.z));
 }
 assert.throws(()=>apply(r,"x",{type:"join",name:"X"},1),/full/);
 assert.equal(r.city.wards.length,8);
});
test("Konut ve işletme gelirleri ayrı, sahibine tek sefer ödenir",()=>{
 const r=ringRoom();
 send(r,"a",{type:"settle",slot:0,name:"Gül"});
 apply(r,"b",{type:"join",name:"B"},1);
 for(const x of [18,19,20])play(r,"a","house",x,1);
 play(r,"a","cafe",21,1);
 const start=r.players.a.cash,b=ringBudget(r.city,"a");
 const evt={n:9,uid:"a",time:600000,join:false,body:JSON.stringify({v:32,seq:r.players.a.seq+1,action:{type:"tick"}})};
 const next=step(r,evt);
 assert.deepEqual(next,step(r,evt));
 const m=next.players.a;
 assert.ok(m.dues.office>5&&m.dues["21,1"]>5);
 assert.equal(m.cash,start+b.net-m.dues.office-m.dues["21,1"]+(next.city.story.paid.a??0));
 for(const source of ["office","21,1"]){
   const a={type:"collect",source},old=m.cash,n=m.dues[source];
   assert.throws(()=>send(next,"b",a));
   send(next,"a",a);
   assert.equal(m.cash,old+n);
   assert.throws(()=>send(next,"a",a));
 }
});
test("Dairesel odadan kişisel kopya alınır ve tekrar açılır",()=>{
 const r=ringRoom();
 send(r,"a",{type:"settle",slot:7,name:"Çınar"});
 play(r,"a","house",18,-1);
 const save=read61(copy61({title:"Ada",city:view(r,"a"),camera:camera61}));
 assert.equal(save.city.boulevard,undefined);
 assert.ok(links67(save.city.board).has("18,-1"));
 assert.ok(read61(copy61(save)).city.board["20,0"].spoke);
});
test("Kapanan dükkânın alacağı kaybolmaz, küçük bakiyeler birikir",()=>{
 const r=ringRoom();
 send(r,"a",{type:"settle",slot:0,name:"Gül"});
 for(const x of [18,19,20])play(r,"a","house",x,1);
 play(r,"a","cafe",21,1);
 r.players.a.dues={office:4,"21,1":12};
 assert.throws(()=>send(r,"a",{type:"collect",source:"office"}));
 play(r,"a","remove",21,1);
 assert.deepEqual(r.players.a.dues,{office:16});
});
test("Mahalle yolunu ana aksa bağlama ve yetkisiz genişlemeyi engelleme",()=>{
 const r=ringRoom();
 send(r,"a",{type:"settle",slot:0,name:"Gül"});
 send(r,"a",{type:"play",cmd:{type:"road",turn:0,at:{x:18,z:0},end:{x:18,z:4}}});
 assert.ok(links67(r.city.board).has("18,4"));
 assert.throws(()=>play(r,"a","house",18,-1));
 assert.throws(()=>send(r,"a",{type:"grow",tier:0,price:0}));
 assert.throws(()=>send(r,"a",{type:"settle",slot:1,name:"Kuzey"}));
 assert.throws(()=>play(r,"a","remove",18,0));
});

test("Kurucu ilk gün atık hizmetini başlatır, seçim yalnızca taleple açılır",()=>{
 const r=ringRoom(33);
 const day=()=>apply(r,"a",{type:"tick"},r.clock+600000);
 assert.equal(r.city.gov.mayor,"a");
 act67(r,"a","landfill",{site:"north"});
 act67(r,"a","truck",{count:0});
 assert.equal(r.city.day,1);
 assert.equal(r.city.gov.balance,220);
 send(r,"a",{type:"settle",slot:0,name:"Ada"});
 apply(r,"b",{type:"join",name:"B"},1);
 send(r,"b",{type:"settle",slot:1,name:"Göl"});
 for(let i=0;i<16;i++)day();
 assert.equal(r.city.gov.election,false);
 assert.equal(r.city.gov.mayor,"a");
 act67(r,"b","requestElection",{term:1});
 assert.throws(()=>act67(r,"b","requestElection",{term:2}));
 assert.equal(r.city.gov.mayor,"a");
 act67(r,"a","vote",{term:2,candidate:"a"});
 act67(r,"b","vote",{term:2,candidate:"b"});
 day();
 assert.equal(r.city.gov.mayor,"a");
 assert.equal(r.city.gov.election,false);
 act67(r,"b","requestElection",{term:2});
 for(const id of ["a","b"])act67(r,id,"vote",{term:3,candidate:"b"});
 assert.equal(r.city.gov.mayor,"b");
 assert.throws(()=>act67(r,"a","truck",{count:1}));
 act67(r,"b","truck",{count:1});
});
test("İlk iki gün çöp oluşmaz, sonraki günlerde kesirler kaybolmaz",()=>{
 const r=ringRoom(33);
 send(r,"a",{type:"settle",slot:0,name:"Ada"});
 play(r,"a","house",18,1);
 const day=()=>apply(r,"a",{type:"tick"},r.clock+600000);
 day();day();
 assert.equal(r.city.gov.waste,0);
 assert.deepEqual(pendingWaste(r.city),{});
 for(let i=0;i<4;i++)day();
 assert.ok(r.city.gov.waste>0);
 assert.equal(pendingWaste(r.city)["18,1"],r.city.gov.waste);
});

import { anchor as plotOrigin, squares as plotTiles } from "./plots.ts";
test("Sekiz muhtarlık kavşağın yanındaki iki kareye oturur", () => {
  const r = ringRoom(33);
  const taken = new Set();
  for (const [slot, at] of offices.entries()) {
    const uid = slot ? "p" + slot : "a";
    if (slot) apply(r, uid, {type:"join", name:uid}, 1);
    send(r,uid,{type:"settle",slot,name:uid});
    const piece = r.city.board[at.x + "," + at.z];
    assert.equal(piece.town, "office");
    assert.deepEqual([piece.plot.w,piece.plot.d].sort(), [1,2]);
    for(const p of plotTiles(piece)){
      const id = p.x + "," + p.z;
      assert.ok(!taken.has(id) && !r.city.board[id]?.spoke);
      assert.equal(sector(p),slot);
      assert.ok(Math.hypot(p.x-10,p.z)<4.5);
      assert.deepEqual(plotOrigin(r.city.board,p),{x:at.x,z:at.z});
      taken.add(id);
    }
  }
  assert.equal(taken.size,16);
});

import {officeLots} from "./radial.ts";
function sizedRoom(capacity){
 return step(undefined,{n:0,uid:"a",join:true,time:0,body:JSON.stringify({v:33,seed:17,seq:1,action:{type:"join",name:"Ada",boulevard:true,capacity},title:"Çember"})})
}
for(let n=2;n<=8;n++)test(n+" kişilik şehirde sınırlar, muhtarlıklar, genişleme ve kapasite",()=>{
 const r=sizedRoom(n),ids=new Set();
 assert.equal(r.city.capacity,n);
 assert.equal(links67(r.city.board).size,Object.keys(r.city.board).length-1);
 assert.throws(()=>send(r,"a",{type:"settle",slot:n,name:"Ada"}));
 for(const [i,p] of officeLots(n).entries()){
   const u=i?"m"+i:"a";
   if(i)apply(r,u,{type:"join",name:u},1);
   send(r,u,{type:"settle",slot:i,name:u});
   assert.equal(r.city.board[p.x+","+p.z].town,"office");
   const d=rearOffer(r.city,u);
   send(r,u,{type:"grow",tier:0,price:d.price});
   for(const id of r.city.wards[i].cells){
     const [x,z]=id.split(",").map(Number);
     assert.equal(sector({x,z},n),i);
     assert.ok(!ids.has(id));ids.add(id);
     assert.ok(!r.city.board[id]?.spoke);
   }
 }
 assert.ok(valid67(r.city.board));
 const save=read61(copy61({title:"Ada",city:view(r,"a"),camera:camera61}));
 assert.equal(save.city.capacity,n);
 assert.throws(()=>apply(r,"extra",{type:"join",name:"Extra"},2));
});
test("Geçersiz dairesel kapasite reddedilir",()=>{
 for(const n of [1,9,3.5,"4",null])assert.throws(()=>sizedRoom(n));
});

import {boatAt as vessel} from "./climate.ts";
import {riverSpan} from "./streets.ts";
import {ground as riverGround} from "./city.ts";
import {waterDistance as shoreDistance, tile as riverTile} from "./world.ts";
test("Eski odada kurumuş nehir yatağına tekne çıkmaz",()=>{
 const cuts=riverGround(ringRoom(33).city);
 assert.equal(vessel(0,0,cuts.seed,cuts).wet,false);
});
test("Yeni şehirlerde kesintisiz nehir, kuru merkez ve bağlantılı yol köprüleri",()=>{
 for(let capacity=2;capacity<=8;capacity++){
  for(const seed of [1,17,65,120]){
   const r=step(undefined,{n:0,uid:"a",join:true,time:0,body:JSON.stringify({v:34,seed,seq:1,action:{type:"join",name:"Ada",boulevard:true,capacity},title:"Çember"})});
   const cuts=riverGround(r.city), connected=links67(r.city.board);
   for(let z=-55;z<=55;z+=.25){
     const boat=vessel(0,z,seed,cuts);
     assert(boat.wet);
     assert.equal(shoreDistance(boat.x,z,cuts),0);
     assert(Math.hypot(boat.x-10,z)>9);
   }
   const bridges=Object.values(r.city.board).filter(p=>p.spoke && riverTile(p.x,p.z,cuts).water);
   assert(bridges.length>0);
   for(const p of bridges){
     assert(riverSpan(p,cuts));
     assert(connected.has(p.x+","+p.z));
   }
  }
 }
});

import {dailyAccounts,activePopulation} from "./economy.ts";
import {loadHistory} from "./rtdb.ts";
test("Ortak gün hesabı vergi, kira, bakım ve tahsilat sırasını korur",()=>{
 const r=sizedRoom(8);
 send(r,"a",{type:"settle",slot:0,name:"Gül"});
 for(const x of [18,19,20])play(r,"a","house",x,1);
 play(r,"a","cafe",21,1);
 const c=r.city;
 c.pacts=[{kind:"lease",active:true,at:{x:21,z:1},from:"b",to:"a"}];
 c.localRates={a:"high",b:"low"};
 const {wallets,report}=dailyAccounts(c,["a","b","c"]);
 assert.equal(activePopulation(c.board),report.people);
 assert.ok(wallets.get("b").receipts["21,1"]>0);
 for(const [id,w] of wallets){
   const direct=ringBudget(c,id);
   assert.equal(w.net,direct.net);
   assert.deepEqual(w.receipts,direct.receipts);
 }
 const house=c.board["18,1"];
 const burned={...c,board:{...c.board,"18,1":{...house,incident:{kind:"blaze",until:3}}}};
 assert.equal(activePopulation(burned.board),ringBudget(burned).people);
 assert.ok(activePopulation(burned.board)<report.people);
});
test("Dilimli oda yüklemesi geçersiz ara komutu atlar ve sırayı korur",async()=>{
 const orders={};
 let room;
 const actions=[{type:"join",name:"Ada",boulevard:true,capacity:3},{type:"settle",slot:0,name:"Gül"},{type:"unknown"},{type:"chat",text:"merhaba"},{type:"tick"}];
 for(const [n,action] of actions.entries()){
   const event={n,uid:"a",time:n===4?600000:n,join:!n,body:JSON.stringify({v:n?33:34,title:"Kent",action,seed:17,seq:[1,1,2,2,3][n]})};
   orders["e"+n]=event;
   if(n!==2)room=step(room,event);
 }
 const result=await loadHistory(orders,0);
 assert.equal(result.next,5);
 assert.deepEqual(result.room,room);
 assert.equal(result.room.log.at(-1).text,"merhaba");
 await assert.rejects(loadHistory({e0:orders.e2}),/code/);
});
