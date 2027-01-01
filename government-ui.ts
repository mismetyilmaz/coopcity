import type { Room } from "./room";
import type { Point } from "./city";
import { town as t } from "./tr";
import {
  hall,
  sites,
  costs,
  sanitation,
  landfillLimit,
  wastePenalty,
  type GovAction,
} from "./government";
function el<K extends keyof HTMLElementTagNameMap>(
  root: HTMLElement,
  k: K,
  text = "",
) {
  const node = document.createElement(k);
  node.textContent = text;
  root.append(node);
  return node;
}
export function municipalPanel(
  root: HTMLElement,
  r: Room,
  uid: string,
  send: (a: GovAction) => Promise<boolean>,
  focus: (p: Point) => void,
) {
  const c = r.city,
    g = c.gov;
  root.hidden = !g;
  if (!g) return;
  const stamp = JSON.stringify([r.rev, c.day, g.serial, r.players[uid].cash]);
  if (root.dataset.stamp === stamp) return;
  root.dataset.stamp = stamp;
  const ledgerOpen = root.querySelector("details")?.open;
  root.replaceChildren();
  const wards = c.wards ?? [],
    member = wards.some((w) => w.owner === uid),
    mayor = g.mayor === uid,
    m = g.motion;
  const name = (id?: string) => (id ? (r.players[id]?.name ?? "") : t.vacant);
  const coin = (v: number) => v.toLocaleString("tr-TR") + " 🪙";
  const reserved = m ? costs[m.kind] : 0,
    balance = g.balance - reserved;
  const summary = el(
    root,
    "summary",
    t.manage +
      (g.election && !g.votes[uid]
        ? " · 🗳️"
        : m && !Object.hasOwn(m.ballots, uid)
          ? " · 🔔"
          : ""),
  );
  summary.title = t.city;
  const card = (label: string) => {
    const a = el(root, "article");
    el(a, "strong", label);
    return a;
  };
  function button(
    box: HTMLElement,
    label: string,
    id: string,
    click: () => void,
  ) {
    const b = el(box, "button", label);
    b.id = id;
    b.type = "button";
    b.onclick = click;
    return b;
  }
  let cancel: (() => void) | undefined;
  function action(
    box: HTMLElement,
    label: string,
    id: string,
    a: GovAction,
    disabled = false,
  ) {
    const b = button(box, label, id, () => {
      cancel?.();
      const confirm = el(box, "div");
      confirm.className = "govConfirm";
      el(confirm, "b", label);
      const yes = button(confirm, t.confirm, "govConfirm", async () => {
        yes.disabled = true;
        try {
          await send(a);
        } finally {
          yes.disabled = false;
        }
      });
      cancel = () => confirm.remove();
      button(confirm, t.cancel, "govCancel", cancel);
      confirm.scrollIntoView({ block: "nearest" });
    });
    b.disabled =
      disabled ||
      (!member && !(mayor && (a.op === "landfill" || a.op === "truck")));
  }
  const top = card("🏛️ " + t.mayor + " · " + name(g.mayor));
  el(
    top,
    "p",
    g.onRequest && !g.election
      ? t.permanent
      : t.term +
          " " +
          g.term +
          " · " +
          (g.election ? t.election : t.next) +
          " · " +
          (g.until - c.day) +
          " " +
          t.days,
  );
  button(top, t.city + " ↗", "visitHall", () => focus(hall));
  if (!member) el(top, "p", t.noVote);
  if (g.onRequest && !g.election && member) {
    if (wards.length >= 2)
      action(top, t.request, "requestElection", {
        type: "gov",
        op: "requestElection",
        term: g.term,
      });
    else el(top, "small", t.needTwo);
  }
  if (g.election) {
    el(top, "small", g.onRequest ? t.requestRules : t.rules);
    for (const w of wards) {
      if (!w.owner) continue;
      const candidate = w.owner;
      const votes = Object.values(g.votes).filter(
        (x) => x === candidate,
      ).length;
      action(
        top,
        name(candidate) +
          " · " +
          w.name +
          " · " +
          votes +
          " " +
          t.count +
          (g.votes[uid] === candidate ? " ✓" : ""),
        "elect-" + w.id,
        { type: "gov", op: "vote", term: g.term, candidate },
        !!g.votes[uid],
      );
    }
  }
  const s = sanitation(c),
    bank = card("🪙 " + t.budget + " · " + coin(g.balance));
  el(
    bank,
    "p",
    t.grant +
      " +" +
      s.grant +
      (reserved ? " · " + t.reserve + " " + reserved : ""),
  );
  el(bank, "small", t.account + " " + t.cash + " " + coin(r.players[uid].cash));
  action(
    bank,
    t.donate,
    "cityGift",
    { type: "gov", op: "give", amount: 50 },
    r.players[uid].cash < 50,
  );
  const waste = card("♻️ " + t.waste);
  waste.id = "wasteManagement";
  const grid = el(waste, "div");
  grid.className = "wasteStats";
  for (const [k, v] of [
    [t.stock, g.waste],
    [t.production, s.generated],
    [t.capacity, s.capacity],
    [t.penalty, -wastePenalty(g)],
  ] as const) {
    const stat = el(grid, "div");
    el(stat, "b", String(v));
    el(stat, "small", k);
  }
  if (g.onRequest) el(waste, "p", t.gentleWaste);
  el(waste, "small", t.notice);
  if (!mayor) el(waste, "p", t.president);
  if (g.site) {
    const at = sites[g.site];
    const percent = Math.floor((100 * s.stored) / landfillLimit);
    const meter = el(waste, "section");
    meter.className = "siteMeter";
    meter.dataset.state = !s.free ? "full" : percent >= 80 ? "high" : "normal";
    el(meter, "b", t.stored + " · %" + percent);
    const bar = el(meter, "progress");
    bar.setAttribute("aria-label", t.stored);
    bar.max = landfillLimit;
    bar.value = s.stored;
    el(
      meter,
      "small",
      s.stored +
        " / " +
        landfillLimit +
        " " +
        t.unit +
        " · " +
        t.available +
        " " +
        s.free,
    );
    if (!s.free) {
      el(meter, "strong", t.fullSite);
      el(meter, "p", t.replaceHint);
      const site = g.site === "north" ? "south" : "north";
      if (mayor)
        action(
          meter,
          t.replaceSite + " · " + t[site] + " · " + coin(costs.landfill),
          "dump-" + site,
          { type: "gov", op: "landfill", site },
          balance < costs.landfill,
        );
    } else {
      el(meter, "small", t.nextLoad + " " + s.collected + " " + t.unit);
      if (percent >= 80) el(meter, "strong", t.nearing);
    }
    button(waste, t[g.site] + " · " + t.landfill + " ↗", "visitDump", () =>
      focus(at),
    );
    el(waste, "p", t.truck + " · " + g.trucks + " / 20");
    if (mayor && s.free > 0 && g.trucks < 20)
      action(
        waste,
        t.buy + " · " + coin(costs.truck),
        "addTruck",
        { type: "gov", op: "truck", count: g.trucks },
        balance < costs.truck,
      );
  } else {
    el(waste, "p", t.empty);
    if (mayor)
      for (const site of ["north", "south"] as const)
        action(
          waste,
          t[site] + " · " + t.build + " · " + coin(costs.landfill),
          "dump-" + site,
          { type: "gov", op: "landfill", site },
          balance < costs.landfill,
        );
  }
  const council = card("🗳️ " + t.assembly);
  el(council, "small", t.decision);
  for (const kind of ["gardens", "recycle"] as const) {
    const until = g.programs[kind];
    el(council, "p", t[kind] + " · " + coin(costs[kind]));
    el(council, "small", kind === "gardens" ? t.gardenInfo : t.recycleInfo);
    if (until)
      el(council, "b", t.active + " · " + (until - c.day) + " " + t.days);
    else if (!m)
      action(
        council,
        t.propose + " · " + t[kind],
        "motion-" + kind,
        { type: "gov", op: "motion", kind },
        balance < costs[kind],
      );
    else if (m.kind === kind) {
      el(
        council,
        "p",
        t.by +
          " · " +
          name(m.by) +
          " · " +
          t.left +
          " " +
          (m.until - c.day) +
          " " +
          t.days,
      );
      for (const yes of [true, false])
        action(
          council,
          (yes ? t.yes : t.no) +
            " · " +
            Object.values(m.ballots).filter((x) => x === yes).length,
          "vote-" + yes,
          { type: "gov", op: "ballot", id: m.id, yes },
          !m.voters.includes(uid) || Object.hasOwn(m.ballots, uid),
        );
    }
  }
  const log = el(root, "details");
  log.open = !!ledgerOpen;
  el(log, "summary", t.ledger);
  for (const item of g.log)
    el(
      log,
      "p",
      [
        item.day + ". " + t.day,
        t[item.event as keyof typeof t],
        item.uid && name(item.uid),
        item.amount ? (item.amount > 0 ? "+" : "") + coin(item.amount) : "",
      ]
        .filter(Boolean)
        .join(" · "),
    );
}
