import type { City, Point } from "./city";
import {
  survey,
  events,
  quote,
  type IncidentAction,
  type Attempt,
} from "./incidents";
import { clash as t, ui } from "./tr";
import { key } from "./network";
import { shop } from "./config";
function add<K extends keyof HTMLElementTagNameMap>(
  box: HTMLElement,
  k: K,
  text: string,
) {
  const el = document.createElement(k);
  el.textContent = text;
  box.append(el);
  return el;
}
export function incidentUI(
  city: () => City,
  me: () => string,
  name: (id: string) => string | undefined,
  send: (a: IncidentAction) => Promise<boolean>,
) {
  const modal = document.createElement("dialog");
  modal.id = "incident";
  document.body.append(modal);
  let selected: Point | undefined,
    busy = false;
  function outcome(e: Attempt) {
    return [
      t[e.kind],
      e.success ? t.ok : t.fail,
      e.compensation ? t.paid + " +" + e.compensation : "",
      e.caught ? t.caught : "",
    ]
      .filter(Boolean)
      .join(" · ");
  }
  function history() {
    const c = city();
    const list = add(modal, "details", "");
    add(list, "summary", t.log);
    for (const e of [...(c.attempts ?? [])].reverse()) {
      const actor = e.caught || e.actor === me() ? name(e.actor) : t.secret;
      add(
        list,
        "p",
        e.day +
          ". " +
          t.day +
          " · " +
          actor +
          " → " +
          name(e.target) +
          " (" +
          key(e.at) +
          ") · " +
          outcome(e),
      );
    }
    if (!c.attempts?.length) add(list, "p", t.none);
  }
  function render(message = "") {
    const c = city(),
      p = selected && c.board[key(selected)];
    modal.replaceChildren();
    const top = add(modal, "div", "");
    top.className = "heading";
    add(
      top,
      "strong",
      p && shop(p.kind)
        ? t.title + " · " + (p.names?.place || ui[p.kind])
        : t.log,
    );
    const close = add(top, "button", "×");
    close.id = "closeIncident";
    close.setAttribute("aria-label", t.back);
    close.onclick = () => modal.close();
    if (message) {
      const msg = add(modal, "div", message);
      msg.id = "incidentResult";
    }
    if (!p || !shop(p.kind) || !p.owner) {
      history();
      modal.querySelector("details")!.open = true;
      return;
    }
    add(modal, "p", name(p.owner) + " · " + t.total + " " + c.cash + " 🪙");
    const remaining = Math.max(0, (c.nextAttempt?.[me()] ?? 0) - c.day);
    if (remaining && p.owner !== me())
      add(modal, "b", t.wait + " · " + remaining + " " + t.day);
    function action(row: HTMLElement, a: IncidentAction, fee: number) {
      const b = add(
        row,
        "button",
        (a.type === "repair" ? t.repair : t.confirm) + " · " + fee + " 🪙",
      );
      b.id = a.type === "repair" ? "repairNow" : "try-" + a.kind;
      if (fee > c.cash) {
        b.disabled = true;
        b.textContent = t.funds;
        return;
      }
      b.onclick = () => {
        modal
          .querySelectorAll<HTMLButtonElement>("article button")
          .forEach((el) => (el.disabled = true));
        const confirm = add(row, "button", t.pay + " · " + fee + " 🪙");
        confirm.id = "confirmIncident";
        const cancel = add(row, "button", t.cancel);
        cancel.onclick = () => render();
        confirm.onclick = async () => {
          if (busy) return;
          busy = true;
          confirm.disabled = true;
          const ok = await send(a);
          busy = false;
          if (!modal.open || !selected || key(selected) !== key(p!)) return;
          const last = city()
            .attempts?.slice()
            .reverse()
            .find((e) => e.actor === me());
          render(
            !ok
              ? t.refresh
              : a.type === "repair"
                ? t.fixed
                : last
                  ? outcome(last)
                  : t.refresh,
          );
          modal.scrollTop = 0;
        };
        confirm.scrollIntoView({ block: "nearest" });
      };
    }
    if (p.incident) {
      const row = add(modal, "article", "");
      add(
        row,
        "strong",
        p.incident.kind === "blaze" ? t.damage : t[p.incident.kind],
      );
      add(row, "small", t[`${p.incident.kind}Result`]);
      add(row, "p", t.until + " " + (p.incident.until - c.day) + " " + t.day);
      if (p.owner === me() && p.incident.kind === "blaze")
        action(
          row,
          { type: "repair", at: { x: p.x, z: p.z }, until: p.incident.until },
          p.incident.repair,
        );
    } else if (p.owner !== me()) {
      add(modal, "small", t.warning);
      const stats = survey(c, me(), p);
      const nav = add(modal, "div", "");
      nav.id = "schemes";
      for (const k of [
        "blaze",
        "party",
        "health",
        "cooler",
        "delay",
        "neon",
        "festival",
      ] as const) {
        const d = quote(c, me(), p, k, stats);
        if (!d) continue;
        const row = add(modal, "article", "");
        row.id = "scheme-" + k;
        const jump = add(nav, "button", t[k].split(" ")[0]);
        jump.title = t[k];
        jump.setAttribute("aria-label", t[k]);
        jump.onclick = () => row.scrollIntoView({ block: "start" });
        add(row, "strong", t[k]);
        add(
          row,
          "b",
          t.chance + " %" + d.action.chance + " · " + d.action.fee + " 🪙",
        );
        add(
          row,
          "p",
          k === "blaze"
            ? t.fire +
                " · " +
                (Number.isFinite(d.nearest)
                  ? d.nearest + " " + t.roads
                  : t.far) +
                " · " +
                t.load +
                " %" +
                d.traffic
            : k === "party"
              ? t.green + " " + d.green + " · " + t.houses + " " + d.houses
              : {
                  health: t.careTip,
                  cooler: t.coolTip,
                  delay: t.delayTip,
                  neon: t.neonTip,
                  festival: t.festivalTip,
                }[k] +
                (d.defense ? " · −" : " · ") +
                d.defense +
                " " +
                t.point,
        );
        add(row, "small", t[`${k}Result`]);
        if (d.allied) add(row, "small", t.allied);
        add(row, "small", t.detection + " %" + d.detection);
        if (d.block === "locked")
          add(
            row,
            "em",
            t.locked +
              " · " +
              d.stores +
              "/" +
              events[k].stores +
              " " +
              t.shop +
              (events[k].people
                ? " · " + d.people + "/" + events[k].people + " " + t.people
                : ""),
          );
        else if (d.block)
          add(
            row,
            "em",
            t[d.block as keyof typeof t] +
              (d.block === "needFood" ? " · " + d.foodCount + "/3" : "") +
              (d.block === "wait" ? " " + d.wait + " " + t.day : ""),
          );
        else action(row, d.action, d.action.fee);
      }
    }
    history();
  }
  function open(p?: Point) {
    selected = p;
    render();
    modal.showModal();
    modal.scrollTop = 0;
  }
  return {
    open,
    modal,
    refresh: () => {
      if (
        modal.open &&
        !busy &&
        !modal.querySelector("#confirmIncident, #incidentResult, details[open]")
      )
        render();
    },
  };
}
