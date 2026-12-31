import type { Room } from "./room";
import type { Point } from "./city";
import type { PactAction, Deal } from "./pacts";
import { treatyText as t, ui } from "./tr";
import { key } from "./network";
import { shop } from "./config";
function put<K extends keyof HTMLElementTagNameMap>(
  root: HTMLElement,
  tag: K,
  text = "",
) {
  const el = document.createElement(tag);
  el.textContent = text;
  root.append(el);
  return el;
}
export function diplomacy(
  box: HTMLElement,
  r: Room,
  id: string,
  at: Point | undefined,
  act: (a: PactAction) => Promise<boolean>,
  focus: (p: Point) => void,
) {
  const c = r.city,
    mine = c.wards?.find((w) => w.owner === id);
  box.hidden = !mine || !c.competition;
  if (box.hidden) return;
  const old = box.querySelector("select")?.value;
  const picked = box.querySelector<HTMLSelectElement>("#dealKind")?.value;
  const deals = (c.pacts ?? []).filter((p) => p.from === id || p.to === id);
  const incoming = deals.filter((p) => !p.active && p.to === id).length;
  box.replaceChildren();
  put(box, "summary", t.title + (incoming ? " · 🔔 " + incoming : ""));
  const submit = (root: HTMLElement, label: string, action: PactAction) => {
    const b = put(root, "button", label);
    b.dataset.op = action.op;
    b.onclick = async () => {
      b.disabled = true;
      try {
        await act(action);
      } finally {
        b.disabled = false;
      }
    };
    return b;
  };
  const list = put(box, "div");
  const form = put(box, "div");
  const who = put(form, "select");
  who.id = "dealWho";
  who.setAttribute("aria-label", t.player);
  for (const w of c.wards ?? [])
    if (w.owner && w.owner !== id)
      who.add(new Option(r.players[w.owner].name + " · " + w.name, w.owner));
  if (old && Array.from(who.options).some((o) => o.value === old))
    who.value = old;
  const kind = put(form, "select");
  kind.id = "dealKind";
  kind.setAttribute("aria-label", t.choose);
  for (const k of ["peace", "ally", "lease", "share"] as const)
    kind.add(new Option(t[k], k));
  if (picked) kind.value = picked;
  const hint = put(form, "div");
  function explain() {
    const k = kind.value as Deal;
    hint.replaceChildren();
    put(hint, "p", t[(k + "Info") as keyof typeof t]);
    let valid = true;
    if (k === "share" || k === "lease") {
      const p = at && c.board[key(at)];
      valid =
        !!at &&
        (k === "lease"
          ? !p && mine!.cells.includes(key(at))
          : !!p && p.owner === id && shop(p.kind));
      put(
        hint,
        "strong",
        valid
          ? t.location + " · " + key(at!) + (p ? " · " + ui[p.kind] : "")
          : t.empty,
      );
    }
    const b = submit(hint, t.offer, {
      type: "pact",
      op: "offer",
      kind: k,
      to: who.value,
      at,
    });
    b.disabled = !valid;
    put(hint, "small", t.expires);
  }
  kind.onchange = who.onchange = explain;
  if (who.options.length) explain();
  else form.textContent = t.near;
  for (const d of deals) {
    const card = put(list, "article");
    const incoming = !d.active && d.to === id;
    card.dataset.state = d.active ? "active" : "pending";
    put(
      card,
      "strong",
      t[d.kind] +
        " · " +
        (incoming ? t.received : d.active ? t.active : t.pending),
    );
    put(
      card,
      "p",
      (d.kind === "cover"
        ? ""
        : r.players[d.from].name + " → " + r.players[d.to].name + " · ") +
        (d.until > c.day ? d.until - c.day + " " + t.days : t.continued),
    );
    put(card, "small", t[(d.kind + "Info") as keyof typeof t]);
    const loc = d.at;
    if (loc) {
      const b = put(
        card,
        "button",
        t.focus +
          " · " +
          key(loc) +
          (d.store ? " · " + ui[d.store as keyof typeof ui] : ""),
      );
      b.onclick = () => focus(loc);
    }
    if (incoming)
      submit(card, t.accept, { type: "pact", op: "accept", id: d.id });
    if (
      !d.active ||
      (d.kind === "lease" && d.to === id && loc && !c.board[key(loc)])
    )
      submit(card, d.active ? t.release : incoming ? t.decline : t.cancel, {
        type: "pact",
        op: "decline",
        id: d.id,
      });
  }
  if (!deals.some((p) => p.kind === "cover")) {
    const cover = put(box, "article");
    put(cover, "strong", t.cover);
    put(cover, "p", t.coverInfo);
    submit(cover, t.buy, {
      type: "pact",
      op: "offer",
      kind: "cover",
      to: id,
    }).id = "insure";
  }
}
