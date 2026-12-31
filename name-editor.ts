import {
  axes,
  maxName,
  normalizeName,
  targets,
  type Axis,
  type Rename,
} from "./names";
import { key, type Piece, type City } from "./city";
import { naming as t, ui } from "./tr";
export function editor(
  output: HTMLOutputElement,
  getCity: () => City,
  commit: (cmd: Rename) => void,
) {
  const modal = document.createElement("dialog");
  modal.id = "nameEditor";
  document.body.append(modal);
  const button = document.createElement("button");
  button.id = "rename";
  const title = document.createElement("b");
  const detail = document.createElement("div");
  const info = document.createElement("div");
  info.append(title, detail);
  let current: Piece | undefined;
  function display(msg: string, p?: Piece, card?: HTMLElement) {
    current = p;
    output.classList.toggle("editable", !!p);
    if (card) {
      if (!output.contains(card)) output.replaceChildren(card);
      if (p && !output.contains(button)) output.append(button);
      if (!p) button.remove();
      if (p)
        button.textContent =
          "✎ " + (Object.values(p.names ?? {}).length ? t.edit : t.add);
      return;
    }
    if (output.classList.contains("property")) {
      output.classList.remove("property");
      output.replaceChildren();
    }
    if (!p) {
      if (output.contains(button) || output.value !== msg) output.value = msg;
      return;
    }
    const names = Object.values(p.names ?? {}).join(" · ");
    if (!output.contains(button)) output.replaceChildren(info, button);
    title.textContent = names;
    title.hidden = !names;
    detail.textContent = msg;
    button.textContent = "✎ " + (names ? t.edit : t.add);
  }
  button.onclick = () => {
    if (!current) return;
    const board = getCity().board,
      p = board[key(current)];
    if (!p) return;
    const dirs = axes(board, p);
    let axis = dirs[0];
    modal.innerHTML = `<form><div class="heading"><label for="placeName">${p.kind === "road" ? t.road : ui[p.kind]}</label><button type="button" id="dismiss" aria-label="${ui.cancel}">×</button></div><div class="directions"></div><input id="placeName" autocomplete="off" maxlength="${maxName}" placeholder="${t.examples[p.kind]}"><div class="nameActions"><button id="erase" type="button">${t.clear}</button><button id="saveName">${t.save}</button></div></form>`;
    const input = modal.querySelector("input")!;
    const erase = modal.querySelector<HTMLButtonElement>("#erase")!;
    const save = modal.querySelector<HTMLButtonElement>("#saveName")!;
    function validate() {
      const name = normalizeName(input.value);
      input.setCustomValidity(name === null ? t.invalid : "");
      save.disabled = !name || name === p.names?.[axis];
    }
    function select(a: Axis) {
      axis = a;
      input.value = p.names?.[axis] ?? "";
      erase.hidden = !input.value;
      modal
        .querySelectorAll<HTMLButtonElement>(".directions button")
        .forEach((b) =>
          b.setAttribute("aria-pressed", String(b.dataset.axis === axis)),
        );
      validate();
    }
    if (p.kind === "road")
      for (const a of dirs) {
        if (a === "place") continue;
        const tab = document.createElement("button");
        tab.type = "button";
        tab.dataset.axis = a;
        tab.textContent = t[a] + " · " + targets(board, p, a).length;
        tab.onclick = () => select(a);
        modal.querySelector(".directions")!.append(tab);
      }
    input.oninput = validate;
    function submit(name: string) {
      commit({ type: "rename", at: { x: p.x, z: p.z }, axis, name });
      modal.close();
    }
    erase.onclick = () => submit("");
    modal.querySelector<HTMLButtonElement>("#dismiss")!.onclick = () =>
      modal.close();
    modal.querySelector("form")!.onsubmit = (e) => {
      e.preventDefault();
      if (!save.disabled) submit(input.value);
    };
    select(axis);
    modal.showModal();
    input.focus();
    input.select();
  };
  return { modal, display };
}
