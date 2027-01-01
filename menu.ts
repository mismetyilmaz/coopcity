import { avenue } from "./tr";
import {
  writeCurrent,
  checkpoint,
  download,
  fileLimit,
  restore,
  snapshots,
} from "./archive";
import { backups as b } from "./tr";
import { menuText as m, onlineText as t, tr } from "./tr";
import type { City } from "./city";
import { normalizeName } from "./names";
import type { start } from "./world";
export type Save = {
  demo?: boolean;
  elapsed?: number;
  title: string;
  city: City;
  camera: typeof start;
};
type Visit = { code: string; title: string };
function read<T>(key: string, fallback: T): T {
  try {
    return JSON.parse(localStorage.getItem(key) ?? "null") ?? fallback;
  } catch {
    return fallback;
  }
}
function visits() {
  const list = read<Visit[]>("visits", []);
  const last = localStorage.getItem("recentCity");
  if (last && !list.some((v) => v.code === last))
    list.push({ code: last, title: m.recent });
  return list;
}
export function remember(code: string, title: string) {
  const list = visits().filter((v) => v.code !== code);
  localStorage.setItem("visits", JSON.stringify([{ code, title }, ...list]));
  localStorage.setItem("recentCity", code);
}
export function menu(
  panel: HTMLDialogElement,
  solo: (title: string, save?: Save, sandbox?: boolean) => void,
  enter: (
    create: boolean,
    name: string,
    title: string,
    key: string,
    boulevard: boolean,capacity?:number,
  ) => void,
  busy: () => boolean,
) {
  type Page =
    | "archive"
    | "review"
    | "home"
    | "new"
    | "multi"
    | "create"
    | "join"
    | "history";
  let candidate: Save | undefined;
  let page: Page = "home",
    previous: Page = "home",
    playing = false;
  const title = document.querySelector("header strong")!;
  const url = new URL(location.href);
  function close(name: string) {
    title.textContent = name;
    title.setAttribute("title", name);
    document.body.classList.remove("opening");
    panel.classList.remove("lobby");
    panel.close();
    panel.oncancel = null;
  }
  function show(where: Page, code = "", cityName = "") {
    if (busy()) return;
    page = where;
    panel.classList.add("lobby");
    panel.innerHTML =
      '<div class="brand"></div><h2></h2><div id="feedback" hidden></div><form></form>';
    const form = panel.querySelector("form")!;
    form.onsubmit = (e) => e.preventDefault();
    const head = panel.querySelector("h2")!;
    const brand = panel.querySelector(".brand")!;
    const logo = document
      .querySelector("header svg")!
      .cloneNode(true) as SVGElement;
    brand.append(logo, "ÇİYKENT");
    panel.dataset.page = where;
    const add = (id: string, label: string, fn: () => void, detail = "") => {
      const b = document.createElement("button");
      b.id = id;
      b.type = "button";
      b.textContent = label;
      b.onclick = fn;
      if (detail) {
        const small = document.createElement("small");
        small.textContent = detail;
        b.append(small);
      }
      form.append(b);
      return b;
    };
    const field = (id: string, label: string, max = 24) => {
      const el = document.createElement("input");
      el.id = id;
      el.placeholder = label;
      el.setAttribute("aria-label", label);
      el.maxLength = max;
      el.required = true;
      form.append(el);
      return el;
    };
    function hint(text: string) {
      const p = document.createElement("p");
      p.textContent = text;
      form.append(p);
    }
    function submit(id: string, text: string, fn: () => void) {
      const b = add(id, text, () => {});
      b.type = "submit";
      form.onsubmit = (e) => {
        e.preventDefault();
        fn();
      };
    }
    const save = read<Save | undefined>("solo45", undefined);
    const error = (msg: string) => {
      const f = panel.querySelector<HTMLElement>("#feedback")!;
      f.hidden = false;
      f.textContent = msg;
    };
    function protect() {
      try {
        if (save) checkpoint(save);
        return true;
      } catch {
        error(b.failed);
        return false;
      }
    }
    if (where === "archive") {
      head.textContent = b.title;
      hint(b.hint);
      if (save) {
        add(
          "downloadCity",
          b.export,
          () => download(save),
          save.title + " · " + m.day + " " + save.city.day,
        );
        add("backupNow", b.save, () => {
          if (protect()) show("archive");
        });
      }
      const file = document.createElement("input");
      file.type = "file";
      file.accept = ".json,application/json";
      file.hidden = true;
      file.id = "backupFile";
      form.append(file);
      add("importCity", b.import, () => file.click());
      file.onchange = async () => {
        const data = file.files?.[0];
        if (!data) return;
        try {
          if (data.size > fileLimit) throw Error();
          const next = restore(await data.text());
          if (!file.isConnected || !panel.open) return;
          candidate = next;
          show("review");
        } catch {
          error(b.invalid);
          file.value = "";
        }
      };
      const recent = snapshots();
      if (!recent.length) hint(b.empty);
      recent.forEach(({ save: old, time }, i) =>
        add(
          "snapshot" + i,
          old.title + " · " + m.day + " " + old.city.day,
          () => {
            candidate = old;
            show("review");
          },
          new Date(time).toLocaleString("tr-TR"),
        ),
      );
    } else if (where === "review" && candidate) {
      const next = candidate;
      head.textContent = next.title;
      hint(
        m.day +
          " " +
          next.city.day +
          " · 🪙 " +
          next.city.cash.toLocaleString("tr-TR"),
      );
      hint(b.warn);
      add("loadBackup", b.confirm, () => {
        if (!protect()) return;
        try {
          writeCurrent(next, !!save);
        } catch {
          error(b.failed);
          return;
        }
        playing = true;
        close(next.title);
        solo(next.title, next);
        candidate = undefined;
      });
      add("downloadSnapshot", b.export, () => download(next));
    } else if (where === "home" || where === "new") {
      if (where === "home") {
        head.textContent = m.tag;
        panel.classList.toggle("returning", !!save);
        add("newCity", "＋  " + m.newCity, () => show("new"));
        add(
          "continue",
          m.resume,
          () => {
            if (save) {
              playing = true;
              close(save.title);
              solo(save.title, save);
            }
          },
          save ? save.title + " · " + m.day + " " + save.city.day : m.local,
        ).disabled = !save;
        const original = url.searchParams.get("demo") === "yolcati";
        const visit = add(
          "demoCity",
          original ? "Yolçatı’yı keşfet" : "Kıyıpark’ı keşfet",
          async () => {
            visit.disabled = true;
            try {
              const response = await fetch(
                original ? "./yolcati.json" : "./kiyipark.json",
              );
              if (!response.ok) throw Error("demo");
              const demo = restore(await response.text());
              if (!visit.isConnected || !panel.open || busy()) return;
              playing = true;
              close(demo.title + " · Demo");
              solo(demo.title, { ...demo, demo: true, elapsed: 90000 });
            } catch {
              if (visit.isConnected) error("Örnek şehir yüklenemedi.");
            } finally {
              visit.disabled = false;
            }
          },
          "Örnek şehir · Değişiklikler kaydedilmez",
        );
        add("multiplayer", m.multi, () => show("multi"));
        add("archive", b.title, () => show("archive"));
      } else {
        head.textContent = m.newCity;
        const town = field("soloTitle", t.title);
        const free = document.createElement("label");
        free.className = "sandboxChoice";
        free.innerHTML =
          '<input id="sandbox" type="checkbox"><span><b>Deneme şehri</b><small>1.000.000 para, tüm yapılar açık, geniş arazi</small></span>';
        town.after(free);
        hint(save ? save.title + " · " + m.replace : m.save);
        submit("startCity", save ? m.confirm : m.start, () => {
          const name = normalizeName(town.value);
          if (!name) {
            town.setCustomValidity(t.errors.name);
            town.reportValidity();
            return;
          }
          if (!protect()) return;
          playing = true;
          close(name);
          solo(name, undefined, free.querySelector("input")!.checked);
        });
        town.oninput = () => town.setCustomValidity("");
      }
    } else if (where === "multi") {
      head.textContent = m.multi;
      add("hostCity", t.create, () => show("create"));
      add("joinCity", m.join, () => {
        previous = "multi";
        show("join");
      });
      add("past", m.history, () => show("history"));
      hint(t.hint);
    } else if (where === "history") {
      head.textContent = m.history;
      const list = visits();
      if (!list.length) hint(m.empty);
      list.forEach((v, i) =>
        add(
          "visit" + i,
          v.title,
          () => {
            previous = "history";
            show("join", v.code, v.title);
          },
          v.code,
        ),
      );
    } else {
      const create = where === "create";
      head.textContent = create ? t.create : m.join;
      if (code) hint(cityName || m.guest);
      const nick = field("nick", m.nickname);
      nick.value = localStorage.getItem("cityNick") || "";
      const town = create ? field("townTitle", t.title) : undefined;
      let boulevard = create, capacity=8;
      if (create) {
        const size=document.createElement("fieldset");
        size.id="roomSize";
        const label=document.createElement("legend");
        label.textContent=avenue.capacity;
        size.append(label);
        for(let n=2;n<=8;n++){
          const choice=document.createElement("button");
          choice.type="button";
          choice.textContent=String(n);
          choice.setAttribute("aria-pressed",String(n===capacity));
          choice.onclick=()=>{
            capacity=n;
            size.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(b===choice)));
          };
          size.append(choice);
        }
        const toggle = add("boulevard", avenue.mode, () => {
          boulevard = !boulevard;
          size.hidden=!boulevard;
          toggle.textContent = boulevard ? avenue.mode : avenue.classic;
          toggle.setAttribute("aria-pressed", String(boulevard));
        });
        toggle.setAttribute("aria-pressed","true");
        form.append(size);
        hint(avenue.hint);
      }
      const key =
        !create && !code ? field("joinCode", t.code, 1024) : undefined;
      submit(where, create ? t.create : t.join, () =>
        enter(
          create,
          nick.value.trim(),
          town?.value.trim() ?? "",
          code ||
            key?.value.trim().split("city=").pop()?.split(/[&#]/)[0] ||
            "",
          boulevard,boulevard?capacity:undefined,
        ),
      );
    }
    if (where !== "home") add("back", "← " + m.back, back);
    if (playing)
      add("returnGame", m.close, () => {
        if (!busy()) panel.close();
      });
    panel.oncancel = (e) => {
      e.preventDefault();
      back();
    };
    if (!panel.open) panel.showModal();
    if (where === "home" && save) panel.querySelector<HTMLElement>("#continue")?.focus();
  }
  function back() {
    if (busy()) return;
    if (page === "home") {
      if (playing) panel.close();
      return;
    }
    if (page === "join" && url.searchParams.has("city")) {
      url.searchParams.delete("city");
      history.replaceState(null, "", url);
    }
    show(
      page === "join"
        ? previous
        : page === "review"
          ? "archive"
          : page === "archive" || page === "new" || page === "multi"
            ? "home"
            : "multi",
    );
  }
  document.body.classList.add("opening");
  const invite = url.searchParams.get("city");
  previous = "multi";
  if (invite && /^[a-f0-9]{18}$/.test(invite)) show("join", invite);
  else {
    show("home");
    if (["yolcati", "kiyipark"].includes(url.searchParams.get("demo") ?? "")) {
      panel.querySelector<HTMLButtonElement>("#demoCity")?.click();
    }
  }
  return { show, close };
}
