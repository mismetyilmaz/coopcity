import { ix } from "./tr";
import { municipalPanel } from "./government-ui";
import { specialties } from "./specialty-ui";
import { diplomacy } from "./diplomacy";
import { treatyText } from "./tr";
import { clash } from "./tr";
import { localStory } from "./story.ts";
import { civicView } from "./cooperation";
import { civicText as civic } from "./tr";
import type { Project } from "./config";
import { download } from "./archive";
import { backups } from "./tr";
import { start } from "./world";
import { menu, remember, type Save } from "./menu";
import { menuText } from "./tr";
import { onlineText as t, ui } from "./tr";
import { config } from "./config";
import { view, funded, type Room, type Command, type Action } from "./room";
import type { City, Point } from "./city";
import {officeLots} from "./radial";
import {circularText as ctRing} from "./tr";
import { lots, rearOffer } from "./boulevard";
import { avenue, rearText } from "./tr";
import { blockMiddle, blocksOf } from "./estate";
import { estatePanel } from "./estate-ui";
import type { connect } from "./firebase-client";

export function online(
  update: (city: City, geometry: boolean) => void,
  choose: (s: "fund" | "move" | Project) => void,
  redraw: () => void,
  selected: () => Point | null,
  focus: (p: Point) => void,
  claim: () => void,
  solo: (title: string, save?: Save, sandbox?: boolean) => void,
) {
  const panel = document.createElement("dialog"),
    button = document.createElement("button"),
    toast = document.createElement("div");
  button.id = "online";
  button.textContent = "☰ " + menuText.main;
  panel.id = "coop";
  toast.id = "notice";
  toast.hidden = true;
  document.querySelector("header div")!.append(button);
  document.body.append(panel, toast);
  let client: Awaited<ReturnType<typeof connect>> | undefined,
    room: Room | undefined,
    uid = "",
    busy = false,
    pointing = false,
    timeout = 0,
    last = 0;
  const marks = new Map<
    string,
    { point: Point; text: string; color: string; time: number }
  >();
  const colors = [
    "#1d735c",
    "#ae5237",
    "#3f61a5",
    "#934882",
    "#725732",
    "#077288",
    "#bc355b",
    "#616f29",
    "#6455ab",
    "#405c69",
  ];
  const color = (id: string) => colors[Object.keys(room!.players).indexOf(id)];
  const get = (id: string) =>
    panel.querySelector("#" + id) as HTMLButtonElement;
  const input = (id: string) =>
    panel.querySelector("#" + id) as HTMLInputElement;
  function note(text: string) {
    const node = panel.open ? get("feedback") : toast;
    node.hidden = false;
    node.textContent = text;
    clearTimeout(timeout);
    timeout = window.setTimeout(() => (node.hidden = true), 5000);
  }
  function error(e: unknown) {
    const msg = e instanceof Error ? e.message : "network";
    if (/permission.denied/i.test(msg)) {
      note(t.errors.rules);
      return;
    }
    note(
      Object.hasOwn(t.errors, msg)
        ? t.errors[msg as keyof typeof t.errors]
        : t.errors.network,
    );
  }
  let waiting = 0,
    queue: Promise<unknown> = Promise.resolve();
  async function act(action: Action) {
    if (!room || !client) return false;
    // Keep quick successive moves in order instead of rejecting them.
    if (action.type === "tick" ? waiting : waiting >= 16) {
      if (action.type !== "tick") note(t.wait);
      return false;
    }
    waiting++;
    const job = queue.then(() => client!.send(action));
    queue = job.catch(() => {});
    try {
      await job;
      return true;
    } catch (e) {
      error(e);
      return false;
    } finally {
      waiting--;
    }
  }
  const header =
    '<div class="heading"><b id="heading"></b><button id="dismissOnline" aria-label="' +
    t.close +
    '">×</button></div><div id="feedback" hidden></div>';
  const url = new URL(location.href);
  let code = url.searchParams.get("city") || "";
  async function enter(
    create: boolean,
    name: string,
    title: string,
    key: string,
    boulevard: boolean,capacity?:number,
  ) {
    if (busy) return;
    if (!name || (create && !title)) return note(t.errors.name);
    if (!create && !/^[a-f0-9]{18}$/.test(key)) return note(t.errors.code);
    busy = true;
    note(t.pending);
    try {
      client ??= await (await import("./firebase-client")).connect();
      code = await client.enter(create ? "" : key, title, name, boulevard,capacity);
      uid = client.uid;
      localStorage.setItem("cityNick", name);

      url.searchParams.set("city", code);
      history.replaceState(null, "", url);
      client.listen(
        (r) => {
          const first = !room,
            // A collection changes the revision and wallets but leaves the city intact.
            change = first || r.city.board !== room?.city.board ||
              (r.rev !== room?.rev && (Object.keys(r.city) as (keyof City)[]).some(
                k=>r.city[k]!==room?.city[k])) ||
              (r.rev !== room?.rev && Object.keys(r.city).length!==Object.keys(room!.city).length),
            day = r.city.day !== room?.city.day;
          const msg = r.log.at(-1);
          if (
            !first &&
            msg &&
            r.log.length &&
            (!panel.open || panel.dataset.chat !== "true")
          ) {
            const prev = room!.log;
            const delta = r.log.indexOf(prev.at(-1)!);
            const added =
              r.log.length < 50
                ? r.log.slice(prev.length)
                : delta >= 0
                  ? r.log.slice(delta + 1)
                  : r.log;
            const incoming = added.filter((m) => m.text && m.uid !== uid);
            if (incoming.length) {
              unread += incoming.length;
              badge.textContent = String(unread);
              badge.hidden = false;
            }
            if (added.length && !panel.open) note(line(r, msg));
          }
          const deal = r.council?.deals.at(-1);
          if (
            !first &&
            deal?.buyer === uid &&
            deal.id !== room?.council?.deals.at(-1)?.id
          )
            note(
              civic.newDeal +
                " · " +
                r.players[deal.seller].name +
                " · " +
                deal.amount +
                " 🪙",
            );
          const notification = r.council?.projects.at(-1);
          if (
            !first &&
            notification &&
            !panel.open &&
            (notification.id !== room?.council?.projects.at(-1)?.id ||
              notification.state !== room?.council?.projects.at(-1)?.state)
          )
            note(
              notification.state === "open"
                ? civic.proposed
                : civic[notification.state],
            );
          if (
            !first &&
            r.city.pactSerial !== room?.city.pactSerial &&
            r.city.pacts?.some(
              (d) => d.id === r.city.pactSerial && !d.active && d.to === uid,
            )
          )
            note(treatyText.news);
          room = r;
          if (first) {
            remember(code, r.title);
            lobby.close(r.title);

            choose("move");
            dashboard();
            if (!panel.open) panel.showModal();
          }
          if (r.city.competition) {
            const log = r.city.attempts ?? [],
              marker = "away:" + code + ":" + uid;
            const stamp = (e: (typeof log)[number]) => e.day + "-" + e.actor;
            try {
              const seen = localStorage.getItem(marker);
              if (first) {
                const away = log
                  .slice(log.findIndex((e) => stamp(e) === seen) + 1)
                  .filter((e) => e.target === uid);
                if (away.length) {
                  const report = document.createElement("section");
                  report.id = "awayReport";
                  const heading = document.createElement("strong");
                  heading.textContent = clash.away + " · " + away.length;
                  report.append(heading);
                  for (const e of away.reverse()) {
                    const line = document.createElement("p"),
                      at = e.at.x + "," + e.at.z,
                      incident = r.city.board[at]?.incident;
                    const active =
                      incident?.kind === e.kind &&
                      incident.until ===
                        e.day +
                          (e.kind === "health"
                            ? 3
                            : e.kind === "party" || e.kind === "blaze"
                              ? 2
                              : 1);
                    line.textContent = [
                      e.day + ". " + clash.day,
                      clash[e.kind],
                      "(" + at + ")",
                      e.caught ? r.players[e.actor].name : clash.secret,
                      e.success
                        ? active
                          ? clash.ongoing +
                            " " +
                            (incident.until - r.city.day) +
                            " " +
                            clash.day
                          : clash.ended
                        : clash.fail,
                    ].join(" · ");
                    report.append(line);
                  }
                  get("boulevardMap").before(report);
                }
              }
              if (log.length) localStorage.setItem(marker, stamp(log.at(-1)!));
            } catch {
              /* Storage may be disabled. The journal is still available. */
            }
          }
          if (change || day || r.players[uid].cash !== money)
            update(view(r, uid), change || day);
          money = r.players[uid].cash;
          paint();
          if (!r.city.estates && !r.city.boulevard && !r.city.legacy && !opened) {
            opened = true;
            void act({ type: "estate", op: "start" });
          } else if (r.city.estates && !welcomed) {
            welcomed = true;
            // A newcomer first picks land, then builds.
            if (!blocksOf(r.city, uid).length) {
              panel.close();
              claim();
            }
          }
        },
        (id, point, tool, time) => {
          if (
            !room ||
            !Object.hasOwn(room.players, id) ||
            Date.now() - time > 6000
          )
            return;
          const tag =
            tool === "ping"
              ? "📍"
              : Object.hasOwn(ui, tool) &&
                  typeof ui[tool as keyof typeof ui] === "string"
                ? String(ui[tool as keyof typeof ui])
                : "";
          marks.set(id, {
            point,
            text: room.players[id].name + " " + tag,
            color: color(id),
            time,
          });
          redraw();
        },
        error,
      );
      setInterval(() => {
        if (
          room &&
          !document.hidden &&
          client!.clock() - room.clock >= config.daySeconds * 1000
        )
          act({ type: "tick" });
      }, 5000);
    } catch (e) {
      error(e);
    } finally {
      busy = false;
    }
  }
  let money = -1,
    opened = false,
    welcomed = false;
  function line(r: Room, m: Room["log"][number]) {
    return (
      r.players[m.uid].name +
      " · " +
      (m.to ? "→ " + r.players[m.to].name + " · " + m.amount + " 🪙" : m.text)
    );
  }
  let unread = 0;
  const badge = document.getElementById("badge")!;
  function page(i: number) {
    panel
      .querySelectorAll<HTMLElement>("[data-pane]")
      .forEach((n) => (n.hidden = n.dataset.pane !== String(i)));
    panel
      .querySelectorAll("#roomTabs button")
      .forEach((n, j) => n.setAttribute("aria-pressed", String(i === j)));
    panel.scrollTop = 0;
  }
  function tab(chat: boolean) {
    page(0);
    panel.dataset.chat = String(chat);
    if (chat) {
      unread = 0;
      badge.hidden = true;
    }
  }
  let renderCouncil: ReturnType<typeof civicView> | undefined;
  function dashboard() {
    panel.innerHTML =
      header +
      `<div class="account" id="roomTabs">${ix.pages.map((label, i) => '<button id="pane' + i + '">' + label + "</button>").join("")}</div>
      <div class="account" data-pane="0"><div id="estateBox" hidden></div><div id="boulevardMap"></div><details id="government" hidden></details><details id="specialties" hidden></details><details id="diplomacy" hidden></details><details id="jointMenu"><summary>${civic.title} · ${civic.landTitle}</summary><div id="council"></div></details>
 </div><div class="account" data-pane="1"><div class="pair"><input id="invite" readonly><button id="copy">${t.copy}</button></div>
 <h3>${t.players}</h3><div id="players"></div>
 </div><div class="account" data-pane="2"><h3>🏛 ${t.fund}</h3><div id="needFund"><p>${t.price}</p><button id="buildFund">${t.build} · ${config.fund} 🪙</button></div>
 <form id="transfer" class="pair"><select id="recipient" aria-label="${t.partner}"></select><input id="amount" type="number" min="1" step="1" required placeholder="${t.money}"><button>${t.pay}</button></form>
 </div><div class="conversation"><h3>${t.chat}</h3><div id="messages" aria-live="polite"></div>
 <form class="pair" id="chat"><input id="message" maxlength="240" required placeholder="${t.write}"><button>${t.send}</button></form>
 <div class="pair"><button id="ping">${t.ping}</button>${["👋", "💚", "👏"].map((e, i) => '<button id="emo' + i + '">' + e + "</button>").join("")}</div>
 </div><div class="account" data-pane="3"><p>${t.saved}</p><button id="soloCopy">${backups.online}</button><button id="leave">${t.leave}</button></div>`;
    ix.pages.forEach((_, i) => (get("pane" + i).onclick = () => page(i)));
    page(0);
    renderCouncil = civicView(
      get("council"),
      uid,
      act,
      (k) => {
        panel.close();
        choose(k);
      },
      (p) => {
        panel.close();
        choose("move");
        focus(p);
      },
    );
    get("heading").textContent = room!.title;
    get("soloCopy").onclick = () =>
      download({
        title: room!.title,
        city: {
          ...view(room!, uid),
          story: room!.city.story
            ? localStory(room!.city.story, uid)
            : undefined,
        },
        camera: start,
      });
    button.textContent = "● " + t.button;
    get("dismissOnline").onclick = () => panel.close();
    input("invite").value = url.href;
    get("copy").onclick = async () => {
      input("invite").select();
      try {
        await navigator.clipboard.writeText(url.href);
        note(t.copied);
      } catch {
        input("invite").focus();
        input("invite").select();
      }
    };
    get("buildFund").onclick = () => {
      panel.close();
      choose("fund");
    };
    get("ping").onclick = () => {
      panel.close();
      choose("move");
      pointing = true;
      note(t.place);
    };
    get("leave").onclick = () => {
      url.searchParams.delete("city");
      location.assign(url.href);
    };
    get("chat").onsubmit = async (e) => {
      e.preventDefault();
      const m = input("message");
      if (await act({ type: "chat", text: m.value })) m.value = "";
    };
    for (let i = 0; i < 3; i++) {
      const b = get("emo" + i);
      b.onclick = () => void act({ type: "chat", text: b.textContent! });
    }
    get("transfer").onsubmit = async (e) => {
      e.preventDefault();
      if (
        await act({
          type: "pay",
          to: input("recipient").value,
          amount: input("amount").valueAsNumber,
        })
      ) {
        input("amount").value = "";
        note(t.ok);
      }
    };
  }
  function plots(r: Room) {
    const box = get("boulevardMap");
    if (!r.city.boulevard) return;
    const ring=r.city.radial;
    const slots=ring?officeLots(r.city.capacity).map(a=>({a})):lots;
    const mine = r.city.wards?.find((w) => w.owner === uid);
    if (mine) {
      const d = rearOffer(r.city, uid);
      if (!d) return;
      if (box.dataset.size === String(mine.cells.length)) return;
      box.dataset.size = String(mine.cells.length);
      box.textContent =
        avenue.own +
        " · " +
        mine.name +
        " · " +
        mine.cells.length +
        rearText.unit;
      const b = document.createElement("button");
      b.id = "rearGo";
      if(ring){
        const guide=document.createElement("p");
        guide.textContent=ctRing.officeHint+config.collectionMinimum+" 🪙";
        box.append(guide);
      }
      b.textContent = (ring?ctRing.grow:rearText.find) + " · " + d.price + " 🪙";
      b.onclick = () => {
        panel.close();
        choose("move");
        focus({ x: d.edge, z: d.z });
      };
      box.append(b);
      return;
    }
    if (!box.childElementCount) {
      box.innerHTML = `<h3>${avenue.title}</h3><p>${avenue.guide}</p><div class="lotGrid"><span>${avenue.west}</span><span>${avenue.east}</span></div><input id="lotName" maxlength="24" placeholder="${avenue.name}" aria-label="${avenue.name}"><button id="lotJoin" disabled>${avenue.claim}</button>`;
      const join = get("lotJoin") as HTMLButtonElement;
      let selected = -1;
      const check = () =>
        (join.disabled =
          selected < 0 ||
          !input("lotName").value.trim() ||
          (get("slot" + selected) as HTMLButtonElement).disabled);
      input("lotName").oninput = check;
      if(ring){
        box.querySelector("p")!.textContent=ctRing.guide;
        const wheel=box.querySelector<HTMLElement>(".lotGrid")!;
        wheel.style.setProperty("--slice",360/slots.length+"deg");
        wheel.className="lotGrid cityWheel";
        wheel.innerHTML="<b>"+ctRing.hall+"</b>";
      }
      slots.forEach((_, i) => {
        const b = document.createElement("button");
        b.id = "slot" + i;
        if(ring){
          const a=(i+.5)*Math.PI*2/slots.length;
          b.style.left=(50+36*Math.cos(a))+"%";
          b.style.top=(50+36*Math.sin(a))+"%";
        }
        b.onclick = () => {
          if (selected >= 0) get("slot" + selected).classList.remove("picked");
          selected = i;
          b.classList.add("picked");
          check();
        };
        box.querySelector(".lotGrid")!.append(b);
      });
      join.onclick = async () => {
        join.disabled = true;
        if (
          await act({
            type: "settle",
            slot: selected,
            name: input("lotName").value.trim(),
          })
        )
          panel.close();
        else {
          check();
          note(avenue.again);
        }
      };
    }
    slots.forEach(({ a }, i) => {
      const w = r.city.wards?.find((w) => w.cells.includes(a.x + "," + a.z));
      const b = get("slot" + i) as HTMLButtonElement;
      b.disabled = !!w;
      b.textContent =
        w?.name ??
        (ring?ctRing.sectors[Math.floor((i+.5)*8/slots.length)]:(i % 2 ? avenue.east : avenue.west) + " " + (1 + Math.floor(i / 2)));
      b.title=b.textContent;
      if (w && b.classList.contains("picked"))
        (get("lotJoin") as HTMLButtonElement).disabled = true;
    });
  }
  function paint() {
    if (!room || !panel.open) return;
    plots(room);
    estatePanel(
      get("estateBox"),
      view(room, uid),
      uid,
      Object.entries(room.players).map(([id, p]) => [id, p.name]),
      act,
      () => {
        panel.close();
        claim();
      },
      (owner) =>
        void act({
          type: "chat",
          text: "🔑 " + room!.players[owner].name + ", alanında yapı kurmam için izin verir misin?",
        }).then((ok) => ok && note("İzin isteğin sohbete yazıldı.")),
      (p) => {
        panel.close();
        choose("move");
        focus(p);
      },
      blockMiddle,
    );
    municipalPanel(get("government"), room, uid, act, (p) => {
      panel.close();
      choose("move");
      focus(p);
    });
    specialties(get("specialties"), room, uid, act, (p) => {
      panel.close();
      choose("move");
      focus(p);
    });
    diplomacy(
      get("diplomacy"),
      room,
      uid,
      selected() ?? undefined,
      act,
      (p) => {
        panel.close();
        choose("move");
        focus(p);
      },
    );
    const r = room,
      select = get("recipient") as unknown as HTMLSelectElement,
      old = select.value;
    select.replaceChildren(new Option(t.partner, ""));
    get("players").replaceChildren();
    for (const [id, p] of Object.entries(r.players)) {
      const row = document.createElement("div"),
        amount = document.createElement("b");
      row.style.setProperty("--player", color(id));
      row.textContent = p.name + (id === uid ? " " + t.you : "");
      amount.textContent = p.cash.toLocaleString("tr-TR") + " 🪙";
      row.append(amount);
      get("players").append(row);
      if (id !== uid) select.add(new Option(p.name, id));
    }
    select.value = old;
    renderCouncil?.(r, selected());
    get("needFund").hidden = funded(r.city);
    get("transfer").hidden = !get("needFund").hidden;
    get("messages").replaceChildren(
      ...r.log.map((m) => {
        const div = document.createElement("div");
        div.textContent = line(r, m);
        div.style.setProperty("--player", color(m.uid));
        return div;
      }),
    );
    get("messages").scrollTop = get("messages").scrollHeight;
  }
  button.onclick = () => {
    if (!room) {
      lobby.show("home");
      return;
    }
    tab(false);
    panel.showModal();
    paint();
  };
  const lobby = menu(panel, solo, enter, () => busy);
  setInterval(() => {
    for (const [id, m] of marks)
      if (Date.now() - m.time > 6000) {
        marks.delete(id);
        redraw();
      }
  }, 1000);
  window.addEventListener("offline", () => {
    if (room) note(t.offline);
  });
  return {
    get dues(){return room?.players[uid]?.dues??{}},
    collect: (source:string)=>act({type:"collect",source}),
    note,
    incident: (action: import("./incidents").IncidentAction) => act(action),
    pricing: (at: Point, price: import("./config").Rate) =>
      act({ type: "pricing", at: { x: at.x, z: at.z }, price }),
    zone: (use: number, cells: number[]) => act({ type: "zone", use, cells }),
    /** Background growth: a lost race is normal and stays silent. */
    async develop() {
      if (!room || !client || waiting) return false;
      waiting++;
      const job = queue.then(() => client!.send({ type: "develop" }));
      queue = job.catch(() => {});
      try {
        await job;
        return true;
      } catch {
        return false;
      } finally {
        waiting--;
      }
    },
    estate: (action: import("./estate").EstateAction) => act(action),
    grow: (tier: number, price: number) => act({ type: "grow", tier, price }),
    get council() {
      return room?.council;
    },
    async propose(kind: Project, at: Point) {
      if (
        !(await act({
          type: "civic",
          op: "propose",
          kind,
          at: { x: at.x, z: at.z },
        }))
      )
        return false;
      tab(false);
      panel.showModal();
      paint();
      get("jointMenu").setAttribute("open", "");
      get("jointMenu").scrollIntoView();
      return true;
    },
    ready: () => Date.now() - last >= 1200,
    chat() {
      if (!room) {
        lobby.show("multi");
        return;
      }
      tab(true);
      panel.showModal();
      paint();
      input("message").focus();
    },
    government(waste = false) {
      if (room) {
        tab(false);
        panel.showModal();
        paint();
        get("government").setAttribute("open", "");
        get(waste ? "wasteManagement" : "government").scrollIntoView({ block: "start" });
      }
    },
    openFund() {
      if (room) {
        tab(false);
        panel.showModal();
        paint();
        page(2);
      }
    },
    panel,
    marks,
    elapsed: () =>
      room && client ? Math.max(0, client.clock() - room.clock) : undefined,
    get uid() {
      return uid;
    },
    get active() {
      return !!room;
    },
    get host() {
      return !room || uid === room.host;
    },
    ownerColor: (id?: string) => (room && id ? color(id) : undefined),
    owner: (id?: string) => (id ? room?.players[id]?.name : ""),
    play: (cmd: Command) => act({ type: "play", cmd }),
    signal(p: Point | null, tool: string, click = false) {
      if (!p || !room || !client) return;
      if (pointing && !click) return;
      if (!pointing && Date.now() - last < 1200) return;
      last = Date.now();
      client.signal(p, pointing ? "ping" : tool).catch(error);
      if (pointing) last += 4000;
      pointing = false;
    },
  };
}
