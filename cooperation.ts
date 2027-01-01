import { civicText as t, ui } from "./tr";
import {
  projects,
  projectPrice,
  plotCost,
  service,
  building,
  type Project,
} from "./config";
import { tally, type CivicAction } from "./council";
import type { Room } from "./room";
import { key, inside, ground, type Point } from "./city";
import { occupied, sizeText } from "./plots";
import { tile, motorway } from "./world";
const title = (k: Project) => (k === "bridge" ? t.bridge : ui[k]);
export function civicView(
  box: HTMLElement,
  uid: string,
  act: (a: CivicAction) => Promise<boolean>,
  choose: (k: Project) => void,
  focus: (p: Point) => void,
) {
  let previous = "",
    lastOffers = "";
  const button = (label: string, fn: () => void, id = "") => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = label;
    b.onclick = fn;
    if (id) b.id = id;
    return b;
  };
  const field = (hint: string, numeric = false) => {
    const e = document.createElement("input");
    e.placeholder = hint;
    e.setAttribute("aria-label", hint);
    if (numeric) {
      e.type = "number";
      e.min = "1";
      e.step = "1";
      e.inputMode = "numeric";
    }
    return e;
  };
  return (r: Room, at: Point | null) => {
    const c = r.council,
      players = Object.keys(r.players),
      name = (id: string) => r.players[id]?.name ?? "";
    const coord = (p: Point) => [p.x + 21, p.z + 21].join(", ");
    const here = at && key(at),
      piece = here ? r.city.board[here] : undefined,
      owner = here && c?.plots[here];
    const pledge = box.querySelector<HTMLInputElement>("#pledge");
    const pending = c?.projects.find((p) => p.state === "open");
    if (pledge && pending) {
      pledge.max = String(
        Math.min(
          r.players[uid].cash,
          projectPrice(pending.kind) - tally(pending).paid,
        ),
      );
      if (pledge.valueAsNumber > Number(pledge.max)) pledge.value = pledge.max;
    }
    const state = JSON.stringify([
      c,
      players,
      here,
      piece?.owner,
      piece?.kind,
      at && inside(r.city, at),
    ]);
    if (state === previous) return;
    previous = state;
    const amount = box.querySelector<HTMLInputElement>("#pledge")?.value;
    const current = c?.projects.find((p) => p.state === "open");
    const signature = JSON.stringify([current?.id, here]);
    const reuse = signature === lastOffers;
    lastOffers = signature;
    box.replaceChildren();
    const section = (label: string) => {
      const d = document.createElement("article"),
        h = document.createElement("h3");
      h.textContent = label;
      d.append(h);
      box.append(d);
      return d;
    };
    function line(d: HTMLElement, text: string) {
      const p = document.createElement("p");
      p.textContent = text;
      d.append(p);
    }
    const main = section(t.title);
    line(main, t.help);
    if (!current) {
      const grid = document.createElement("div");
      grid.className = "civicGrid";
      for (const k of projects)
        grid.append(
          button(
            title(k) +
              " · " +
              projectPrice(k) +
              " 🪙" +
              (k === "bridge" ? "" : "\n" + sizeText(k)),
            () => choose(k),
            "proposal-" + k,
          ),
        );
      main.append(grid);
      line(main, t.projectHint);
    }
    for (const p of [...(c?.projects ?? [])].reverse()) {
      const { yes, need, paid } = tally(p),
        cost = projectPrice(p.kind),
        id = p.id;
      const d = section(
        title(p.kind) +
          " · " +
          (p.state === "open"
            ? yes >= need
              ? t.funding
              : t.noVote
            : t[p.state]),
      );
      line(
        d,
        name(p.author) +
          " · " +
          coord(p.at) +
          " · " +
          t.vote +
          " " +
          yes +
          "/" +
          need,
      );
      d.append(button(t.focus, () => focus(p.at)));
      const bar = document.createElement("progress");
      bar.max = cost;
      bar.value = paid;
      d.append(bar);
      line(d, t.ledger + " · " + paid + " / " + cost + " 🪙");
      for (const [u, n] of Object.entries(p.paid))
        line(d, name(u) + " +" + n + " 🪙");
      if (p.state !== "open") continue;
      if (yes < need) {
        for (const u of p.members)
          line(
            d,
            (p.votes[u] === undefined ? "○ " : p.votes[u] ? "✓ " : "✕ ") +
              name(u),
          );
        if (p.members.includes(uid))
          for (const yes of [true, false])
            d.append(
              button(
                yes ? t.yes : t.no,
                () => act({ type: "civic", op: "vote", id, yes }),
                yes ? "support" : "oppose",
              ),
            );
      } else {
        const input = field(t.amount, true);
        input.id = "pledge";
        input.max = String(Math.min(r.players[uid].cash, cost - paid));
        input.value =
          reuse && amount
            ? String(Math.min(Number(amount), Number(input.max)))
            : input.max;
        d.append(
          input,
          button(
            t.contribute,
            () =>
              act({
                type: "civic",
                op: "give",
                id,
                amount: input.valueAsNumber,
              }),
            "give",
          ),
        );
        if (p.paid[uid])
          d.append(
            button(
              t.withdraw,
              () => act({ type: "civic", op: "withdraw", id }),
              "withdraw",
            ),
          );
      }
      if (p.author === uid || r.host === uid)
        d.append(
          button(
            t.cancel,
            () => act({ type: "civic", op: "cancel", id }),
            "voidProject",
          ),
        );
    }
    const fixedLand = r.city.boulevard || !!r.city.estates;
    const d = section(t.landTitle);
    if (at && here && inside(r.city, at)) {
      const pos = { x: at.x, z: at.z };
      line(d, coord(pos) + (owner ? " · " + t.plot + " · " + name(owner) : ""));
      const note = field(t.note);
      note.id = "mapNote";
      note.maxLength = 40;
      note.value =
        c?.notes.find((n) => n.uid === uid && key(n.at) === here)?.text ?? "";
      d.append(
        note,
        button(
          t.save,
          () => act({ type: "civic", op: "note", at: pos, text: note.value }),
          "saveNote",
        ),
      );
      const vacant =
        !occupied(r.city.board)[here] &&
        (r.city.steady || !motorway(pos.x, pos.z)) &&
        !tile(pos.x, pos.z, ground(r.city))?.water;
      if (!fixedLand && vacant && !owner)
        d.append(
          button(
            t.claim + " · " + plotCost + " 🪙",
            () => act({ type: "civic", op: "claim", at: pos }),
            "buyPlot",
          ),
        );
      if (
        (vacant && owner === uid) ||
        (piece?.owner === uid &&
          building(piece.kind) &&
          (!fixedLand || (service(piece.kind) && piece.kind !== "fund")))
      ) {
        line(d, t.details);
        const who = document.createElement("select");
        who.id = "offerBuyer";
        who.add(new Option(t.partner, ""));
        for (const id of players)
          if (id !== uid) who.add(new Option(name(id), id));
        const price = field(t.price, true);
        price.id = "offerPrice";
        d.append(who, price);
        const offer = (mode: "access" | "land" | "sale") =>
          d.append(
            button(
              t[mode] + " · " + t.offer,
              () =>
                act({
                  type: "civic",
                  op: "offer",
                  at: pos,
                  buyer: who.value,
                  amount: price.valueAsNumber,
                  mode,
                }),
              "offer-" + mode,
            ),
          );
        if (vacant && !fixedLand) offer("land");
        else if (piece) {
          if (!fixedLand && !piece.contracts?.length) offer("sale");
          if (service(piece.kind) && piece.kind !== "fund") offer("access");
        }
      }
    } else line(d, t.target);
    if (!fixedLand) line(d, t.landHelp);
    for (const n of c?.notes ?? [])
      d.append(button("📌 " + name(n.uid) + " · " + n.text, () => focus(n.at)));
    for (const x of [...(c?.deals ?? [])].reverse()) {
      const id = x.id,
        card = section(
          t[x.mode] +
            " · " +
            (x.state === "open"
              ? t.active
              : x.state === "done"
                ? t.done
                : x.state === "released"
                  ? t.released
                  : t.void),
        );
      line(
        card,
        name(x.seller) + " → " + name(x.buyer) + " · " + x.amount + " 🪙",
      );
      line(
        card,
        (x.title && building(x.title) ? ui[x.title] + " · " : "") + coord(x.at),
      );
      card.append(button(t.focus, () => focus(x.at)));
      if (x.state === "done" && x.mode === "access" && uid === x.buyer)
        card.append(
          button(t.release + " · " + t.free, () =>
            act({ type: "civic", op: "release", id }),
          ),
        );
      if (x.state !== "open") continue;
      if (uid === x.buyer)
        card.append(
          button(
            t.accept,
            () => act({ type: "civic", op: "accept", id }),
            "accept-" + id,
          ),
        );
      if (uid === x.buyer || uid === x.seller)
        card.append(
          button(t.decline, () => act({ type: "civic", op: "decline", id })),
        );
    }
  };
}
