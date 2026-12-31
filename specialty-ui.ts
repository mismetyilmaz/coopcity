import { paths, status, type SpecialtyAction, type Path } from "./specialty";
import type { Room } from "./room";
import type { Point } from "./city";
import { key } from "./network";
import { specialText as t, ui } from "./tr";
function add<K extends keyof HTMLElementTagNameMap>(
  root: HTMLElement,
  k: K,
  value: string,
) {
  const e = document.createElement(k);
  e.textContent = value;
  root.append(e);
  return e;
}
export function specialties(
  root: HTMLElement,
  r: Room,
  id: string,
  send: (a: SpecialtyAction) => Promise<boolean>,
  focus: (at: Point) => void,
) {
  const c = r.city,
    ward = c.wards?.find((w) => w.owner === id);
  root.hidden = !c.competition || !ward;
  if (root.hidden) return;
  const before = root.querySelector("select")?.value;
  const state = status(c, id),
    current = state.path,
    money = r.players[id].cash;
  const stamp = JSON.stringify([
    current,
    state.wait,
    state.people,
    state.enabled,
    state.landmark && key(state.landmark),
    state.options.map((q) => [key(q), q.names?.place]),
    current && money >= 150,
    current && money >= paths[current].cost,
    !!state.landmark?.incident,
  ]);
  const summary =
    t.residents + " " + state.people + "/8 · " + t.cash + " " + money + " 🪙";
  if (root.dataset.stamp === stamp) {
    root.querySelector("b")!.textContent = summary;
    return;
  }
  root.dataset.stamp = stamp;
  root.replaceChildren();
  let cancelPrevious: (() => void) | undefined;
  add(
    root,
    "summary",
    current
      ? paths[current].icon + " " + t.title + " · " + t[current].title
      : "✨ " + t.title,
  );
  add(root, "b", summary);
  add(root, "p", t.guide);
  function command(
    card: HTMLElement,
    label: string,
    action: SpecialtyAction,
    disabled: boolean,
  ) {
    const button = add(card, "button", label);
    button.id = action.op + "-" + action.path;
    button.disabled = disabled;
    button.onclick = () => {
      cancelPrevious?.();
      const row = add(card, "div", "");
      button.hidden = true;
      const confirm = add(row, "button", t.confirm);
      confirm.id = "specConfirm";
      confirm.onclick = async () => {
        confirm.disabled = true;
        try {
          await send(action);
        } finally {
          confirm.disabled = false;
        }
      };
      add(row, "button", t.cancel).onclick = cancelPrevious = () => {
        row.remove();
        button.hidden = false;
      };
    };
  }
  for (const k of (Object.keys(paths) as Path[]).sort(
    (a, b) => Number(b === current) - Number(a === current),
  )) {
    const d = paths[k],
      s = t[k],
      card = add(root, "article", "");
    card.dataset.path = k;
    add(
      card,
      "strong",
      d.icon + " " + s.title + (current === k ? " · " + t.active : ""),
    );
    add(card, "p", state.enabled && current === k ? s.boost : s.bonus);
    add(
      card,
      "b",
      ui[d.base] +
        " → " +
        s.name +
        (current === k ? "" : " · " + d.cost + " 🪙"),
    );
    if (!state.enabled || current !== k)
      add(card, "small", t.more + " · " + s.boost);
    if (current !== k) {
      if (!state.wait)
        command(
          card,
          current ? t.change : t.choose,
          { type: "specialty", op: "choose", path: k },
          state.people < 8 ||
            (!!current && money < 150) ||
            !!state.landmark?.incident,
        );
      continue;
    }
    if (state.wait) add(card, "small", t.wait + " · " + state.wait);
    const p = state.landmark;
    if (p) {
      if (!state.enabled) add(card, "small", t.paused);
      add(card, "button", t.show + " · " + key(p)).onclick = () => focus(p);
    } else {
      add(card, "small", t.one);
      if (!state.options.length) {
        add(card, "p", t.need);
        continue;
      }
      const select = add(card, "select", "");
      select.setAttribute("aria-label", t.select);
      for (const q of state.options)
        select.add(
          new Option((q.names?.place || ui[q.kind]) + " · " + key(q), key(q)),
        );
      if (before && state.options.some((q) => key(q) === before))
        select.value = before;
      const controls = add(card, "div", "");
      const refresh = () => {
        const { x, z } = c.board[select.value];
        controls.replaceChildren();
        command(
          controls,
          t.upgrade + " · " + d.cost + " 🪙",
          { type: "specialty", op: "upgrade", path: k, at: { x, z } },
          state.people < 8 || money < d.cost,
        );
      };
      select.onchange = refresh;
      refresh();
    }
  }
}
