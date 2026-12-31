import * as T from "three";
import { ground, type City, type Point } from "./city";
import { surface } from "./world";
import { wardText as t } from "./tr";
import {
  amend,
  compareWards,
  middle,
  palette,
  parseCell,
  rectangle,
  type Boundary,
  type Ward,
} from "./wards";
import type { budget } from "./economy";

// One translucent overlay for all the cell fills and borders.
function overlay(scene: T.Scene, order: number) {
  const geo = new T.BufferGeometry(),
    mat = new T.MeshBasicMaterial({
      vertexColors: true,
      transparent: true,
      side: T.DoubleSide,
      depthTest: false,
      depthWrite: false,
    });
  const mesh = new T.Mesh(geo, mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = order;
  mesh.visible = false;
  scene.add(mesh);
  return {
    mesh,
    draw(city: City, areas: { color: string; cells: string[] }[]) {
      const vertices: number[] = [],
        colors: number[] = [],
        cuts = ground(city);
      for (const { color, cells } of areas) {
        const set = new Set(cells),
          tint = new T.Color(color);
        function quad(
          l: number,
          r: number,
          b: number,
          f: number,
          alpha: number,
        ) {
          for (const [x, z] of [
            [l, b],
            [r, b],
            [l, f],
            [l, f],
            [r, b],
            [r, f],
          ]) {
            vertices.push(x, surface(x, z, cuts) + 0.026, z);
            colors.push(tint.r, tint.g, tint.b, alpha);
          }
        }
        for (const id of cells) {
          const { x, z } = parseCell(id),
            l = x - 0.5,
            r = x + 0.5,
            b = z - 0.5,
            f = z + 0.5;
          quad(l, r, b, f, 0.23);
          if (!set.has(x - 1 + "," + z)) quad(l, l + 0.068, b, f, 0.95);
          if (!set.has(x + 1 + "," + z)) quad(r - 0.068, r, b, f, 0.95);
          if (!set.has(x + "," + (z - 1))) quad(l, r, b, b + 0.068, 0.95);
          if (!set.has(x + "," + (z + 1))) quad(l, r, f - 0.068, f, 0.95);
        }
      }
      geo.dispose();
      geo.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
      geo.setAttribute("color", new T.Float32BufferAttribute(colors, 4));
      mesh.visible = vertices.length > 0;
    },
  };
}
export function wardUI(
  scene: T.Scene,
  city: () => City,
  report: () => ReturnType<typeof budget>,
  uid: () => string,
  owner: (id: string) => string | undefined,
  focus: (p: Point) => void,
  commit: (c: Boundary) => void,
  invalidate: () => void,
) {
  const base = overlay(scene, 32),
    draft = overlay(scene, 33);
  const modal = document.createElement("dialog"),
    bar = document.createElement("div"),
    shortcut = document.createElement("button");
  modal.id = "wards";
  bar.id = "wardBar";
  bar.hidden = true;
  shortcut.id = "map-wards";
  shortcut.textContent = t.title;
  document.body.append(modal, bar);
  let active = false,
    cmd: Boundary | undefined,
    drag: Point | undefined,
    editing: number | undefined,
    confirm = false,
    sending = false;
  let prev: Ward[] | undefined, cuts: City["cuts"] | undefined;
  const b = (id: string, label: string, fn: () => void) => {
    const btn = document.createElement("button");
    btn.id = id;
    btn.textContent = label;
    btn.onclick = fn;
    return btn;
  };
  const el = (k: string, text: string) => {
    const n = document.createElement(k);
    n.textContent = text;
    return n;
  };
  function refresh() {
    const c = city();
    if (active && (prev !== c.wards || cuts !== c.cuts)) {
      prev = c.wards;
      cuts = c.cuts;
      base.draw(
        c,
        (c.wards ?? []).map((w) => ({
          color: palette[w.color],
          cells: w.cells,
        })),
      );
    }
    if (modal.open && editing === undefined) list();
    if (cmd) preview();
  }
  function stop() {
    active = false;
    cmd = drag = undefined;
    bar.hidden = true;
    modal.close();
    prev = undefined;
    cuts = undefined;
    base.mesh.visible = draft.mesh.visible = false;
    document.body.classList.remove("wardMode");
    invalidate();
  }
  function menu() {
    active = true;
    document.body.classList.add("wardMode");
    cmd = drag = undefined;
    draft.mesh.visible = false;
    bar.hidden = false;
    bar.replaceChildren(
      b("wardList", t.title, menu),
      b("wardExit", t.finish, stop),
    );
    editing = undefined;
    refresh();
    list();
    if (!modal.open) modal.showModal();
    invalidate();
  }
  function head(title: string) {
    const h = el("div", "");
    h.className = "heading";
    h.append(
      el("b", title),
      b("wardClose", "×", () => modal.close()),
    );
    modal.replaceChildren(h);
  }
  function list() {
    const scroll = modal.scrollTop;
    head(t.compare);
    const rows = compareWards(city(), report());
    if (!city().boulevard)
      modal.append(
        b("wardNew", "＋ " + t.new, () => editor()),
        el("p", rows.length ? t.hint : t.empty),
      );
    const percent = (n: number, d: number) =>
      d ? "%" + Math.round((n / d) * 100) : t.emptyStat;
    for (const r of rows) {
      const { w } = r,
        card = el("article", ""),
        top = el("div", "");
      card.style.setProperty("--accent", palette[w.color]);
      top.className = "wardActions";
      top.append(
        el("strong", w.name),
        b("wardFocus" + w.id, t.focus, () => {
          modal.close();
          focus(middle(w));
        }),
      );
      if (!city().boulevard && w.owner === uid())
        top.append(b("wardEdit" + w.id, t.edit, () => editor(w)));
      const grid = el("div", "");
      grid.className = "wardMetrics";
      for (const [k, v] of [
        [t.pop, r.pop],
        [t.happy, percent(r.happy, r.pop * 100)],
        [t.idle, percent(r.workers - r.employed, r.workers)],
        [t.income, Math.round(r.income) + " 🪙"],
        [t.school, percent(r.education, r.pop)],
        [t.clinic, percent(r.health, r.pop)],
      ]) {
        const n = el("div", String(k));
        n.append(el("b", String(v)));
        grid.append(n);
      }
      const author = owner(w.owner);
      card.append(
        top,
        el(
          "small",
          w.cells.length +
            " " +
            t.cells +
            (author ? " · " + t.owner + " " + author : ""),
        ),
        grid,
      );
      modal.append(card);
    }
    modal.scrollTop = scroll;
  }
  function editor(w?: Ward) {
    editing = w?.id ?? 0;
    confirm = false;
    head(w?.name ?? t.new);
    const input = document.createElement("input");
    input.id = "wardName";
    input.maxLength = 24;
    input.placeholder = t.name;
    input.setAttribute("aria-label", t.name);
    input.value = w?.name ?? "";
    const error = el("p", "");
    error.role = "alert";
    const start = (mode: Boundary["mode"]) => {
      const name = input.value.trim().normalize("NFC");
      if (
        (mode === "create" || mode === "rename") &&
        (!name ||
          /[<>\p{Cf}\p{Cc}]/u.test(name) ||
          city().wards?.some(
            (v) =>
              v.id !== w?.id &&
              v.name.toLocaleLowerCase("tr") === name.toLocaleLowerCase("tr"),
          ))
      ) {
        error.textContent = t.nameError;
        return;
      }
      const action: Boundary = {
        type: "ward",
        id: w?.id ?? 0,
        mode,
        name: w && mode !== "rename" ? w.name : name,
      };
      if (mode === "rename" || mode === "delete") {
        if (!amend(city(), action, uid())) {
          error.textContent = t.nameError;
          return;
        }
        if (!sending) {
          sending = true;
          commit(action);
        }
        return;
      }
      cmd = action;
      modal.close();
      preview();
    };
    modal.append(
      el("p", t.guide),
      input,
      error,
      b("wardStart", w ? t.rename : t.start, () =>
        start(w ? "rename" : "create"),
      ),
    );
    if (w) {
      modal.append(
        b("wardAdd", t.add, () => start("add")),
        b("wardTrim", t.trim, () => start("trim")),
      );
      const del = b("wardDelete", t.delete, () => {
        if (confirm) start("delete");
        else {
          confirm = true;
          error.textContent = t.sure;
          del.textContent = t.yes;
        }
      });
      modal.append(del);
    }
    modal.append(b("wardBack", t.back, menu));
    if (!w) input.focus();
  }
  function preview() {
    if (!cmd) return;
    const c = city(),
      cells = rectangle(c, cmd.a, cmd.b),
      valid = !!amend(c, cmd, uid());
    const text = !cmd.a
      ? t.first
      : !cmd.b
        ? t.second
        : !cells.length
          ? t.big
          : !valid
            ? t.invalid
            : cells.length + " " + t.cells;
    const ready = cmd;
    const save = b("wardOK", t.save, () => {
      if (!sending && valid) {
        sending = true;
        save.disabled = true;
        commit(ready);
      }
    });
    save.disabled = !valid || sending;
    const hint = el("b", cmd.name + " · " + text);
    bar.replaceChildren(hint, b("wardCancel", t.cancel, menu));
    if (cmd.a)
      bar.append(
        b("wardReset", "↺", () => {
          if (cmd) {
            cmd.a = cmd.b = undefined;
            preview();
          }
        }),
      );
    bar.append(save);
    draft.draw(c, [
      {
        cells: cmd.a && !cmd.b ? rectangle(c, cmd.a, cmd.a) : cells,
        color:
          cmd.b && !valid
            ? "#d72c42"
            : cmd.mode === "trim"
              ? "#e58b29"
              : "#17a977",
      },
    ]);
    invalidate();
  }
  return {
    shortcut,
    menu,
    refresh,
    stop,
    modal,
    get active() {
      return active;
    },
    get drawing() {
      return !!cmd;
    },
    get dragging() {
      return !!drag;
    },
    down(p: Point | null) {
      drag = p ?? undefined;
    },
    move(p: Point | null) {
      if (!p || !cmd || !drag) return;
      if (cmd.b?.x === p.x && cmd.b?.z === p.z) return;
      if (p.x !== drag.x || p.z !== drag.z) {
        cmd.a = drag;
        cmd.b = p;
        preview();
      }
    },
    cancel() {
      drag = undefined;
    },
    up(p: Point | null) {
      const start = drag;
      drag = undefined;
      if (!p || !start || !cmd) return;
      if (p.x !== start.x || p.z !== start.z) {
        cmd.a = start;
        cmd.b = p;
      } else if (!cmd.a || cmd.b) {
        cmd.a = p;
        cmd.b = undefined;
      } else cmd.b = p;
      preview();
    },
    result(ok: boolean) {
      sending = false;
      if (ok) {
        menu();
      } else if (cmd) {
        preview();
        bar.querySelector("b")!.textContent = t.retry;
      } else if (modal.open)
        modal.querySelector('[role="alert"]')!.textContent = t.retry;
    },
  };
}
