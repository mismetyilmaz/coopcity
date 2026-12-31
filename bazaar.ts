import { retail, shop, type Rate } from "./config.ts";
import { capacity } from "./families.ts";
import { key } from "./network.ts";
import type { Piece, City } from "./city.ts";
import type { budget } from "./economy.ts";
import { bazaarText as t, ui } from "./tr.ts";
export function bazaar(
  city: City,
  b: ReturnType<typeof budget>,
  uid: string,
  owner: (id?: string) => string,
  opened: boolean,
  price: (p: Piece, r: Rate) => Promise<boolean>,
) {
  const root = document.createElement("details");
  root.id = "bazaar";
  root.open = opened;
  const create = <K extends keyof HTMLElementTagNameMap>(
    target: HTMLElement,
    tag: K,
    text: string,
  ) => {
    const n = document.createElement(tag);
    n.textContent = text;
    target.append(n);
    return n;
  };
  const entries = [...b.commerce!.records]
    .filter(([p]) => shop(p.kind))
    .sort(([a], [b]) => Number(b.owner === uid) - Number(a.owner === uid));
  const score = city.competition?.[uid];
  create(root, "summary", "🏪 " + t.title + " · " + entries.length);
  create(root, "strong", (score?.visits ?? 0) + " " + t.visits);
  create(
    root,
    "small",
    ((score?.visits ?? 0) >= 50 ? "🏅 " : "○ ") + t.favorite + " · " + t.unlock,
  );
  create(
    root,
    "small",
    (score?.star ? "🏅 " : "○ ") + t.master + " · " + t.third,
  );
  create(root, "p", entries.length ? t.hint : t.empty);
  const label = (p: Piece) =>
    (p.names?.place || ui[p.kind]) +
    " · " +
    owner(p.owner) +
    " (" +
    key(p) +
    ")";
  for (const [p, r] of entries) {
    const row = create(root, "article", "");
    create(row, "strong", label(p));
    const goal = retail.targets[p.level - 1];
    create(
      row,
      "small",
      t.level +
        " " +
        p.level +
        (goal ? " · " + p.progress + "/" + goal + " " + t.next : "") +
        " · " +
        (b.labor.employers.get(p) ?? 0) +
        "/" +
        capacity(p) +
        " " +
        t.staff,
    );
    create(
      row,
      "b",
      r.clients +
        " / " +
        r.potential +
        " " +
        t.clients +
        " · " +
        r.visitors +
        " " +
        t.visitors,
    );
    const bar = create(row, "progress", "");
    bar.max = r.potential || 1;
    bar.value = r.clients;
    bar.setAttribute("aria-label", t.clients);
    create(
      row,
      "div",
      r.income.toFixed(2) + " 🪙 " + t.income + " · " + t[p.price ?? "normal"],
    );
    if (r.rivals.size) {
      create(row, "small", t.solo + " · " + r.soloIncome.toFixed(2) + " 🪙");
      create(
        row,
        "small",
        t.rivals + " · " + [...r.rivals].map(label).join(", "),
      );
    } else create(row, "small", t.none);
    if (p.owner === uid) {
      const choices = create(row, "div", "");
      choices.className = "rates";
      for (const k of ["low", "normal", "high"] as const) {
        const button = create(choices, "button", t[k]);
        button.dataset.price = k;
        button.setAttribute(
          "aria-pressed",
          String(k === (p.price ?? "normal")),
        );
        create(button, "em", "×" + retail.prices[k].revenue);
        button.onclick = async () => {
          if (k !== (p.price ?? "normal")) await price(p, k);
        };
      }
    }
  }
  return root;
}
