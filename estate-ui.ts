import type { City, Point } from "./city.ts";
import type { Patch } from "./zone-overlay.ts";
import {
  blockCells,
  blockError,
  blockIds,
  blockPrice,
  blocksOf,
  commonUpkeep,
  type EstateAction,
} from "./estate.ts";
import { ground } from "./city.ts";
import { tile } from "./world.ts";

type Act = (a: EstateAction) => Promise<boolean>;
const el = (tag: string, text = "", cls = "") => {
  const n = document.createElement(tag);
  n.textContent = text;
  if (cls) n.className = cls;
  return n;
};
const coins = (n: number) => n.toLocaleString("tr-TR") + " 🪙";

/** Bar shown while a member picks a block on the map. */
export function claimBar(act: Act, done: () => void) {
  const root = el("div");
  root.id = "claimBar";
  root.hidden = true;
  const title = el("b"),
    text = el("span"),
    yes = el("button") as HTMLButtonElement,
    no = el("button", "Sonra") as HTMLButtonElement;
  yes.id = "claimYes";
  no.id = "claimNo";
  const words = el("div");
  words.append(title, text);
  root.append(words, yes, no);
  document.body.append(root);
  let block: string | undefined;
  no.onclick = done;
  yes.onclick = async () => {
    if (!block) return;
    yes.disabled = true;
    if (await act({ type: "estate", op: "claim", block })) done();
  };
  const reasons: Record<string, string> = {
    estateTaken: "Bu kare başka oyuncunun.",
    estateBusy: "Bu karede ortak yapılar var.",
    estateWater: "Bu karenin çoğu su.",
    estateLimit: "En fazla 9 kare alabilirsin.",
  };
  return {
    show(city: City, uid: string, picked?: string) {
      root.hidden = false;
      const first = !blocksOf(city, uid).length,
        price = blockPrice(city, uid),
        error = picked ? blockError(city, uid, picked) : "";
      block = picked && !error ? picked : undefined;
      title.textContent = first ? "Kendi alanını seç" : "Yeni kare al";
      text.textContent = !picked
        ? "Haritada yeşil bir kareye dokun. Buraya senden izinsiz kimse dokunamaz."
        : error
          ? (reasons[error] ?? "Bu kare seçilemez.")
          : first
            ? "Bu kare senin olacak."
            : "Bütçenden ödenir.";
      yes.textContent = "Bu alanı al · " + (price ? coins(price) : "ücretsiz");
      yes.disabled = !block || city.cash < price;
      no.textContent = first ? "Sonra" : "Vazgeç";
    },
    hide() {
      root.hidden = true;
    },
  };
}
/** Coloured blocks: free ones while claiming, members' land while building. */
export function blockPatches(
  city: City,
  uid: string,
  color: (id: string) => string | undefined,
  claiming: boolean,
  picked?: string,
): Patch[] {
  const out: Patch[] = [],
    cuts = ground(city);
  for (const id of blockIds(city)) {
    const lord = city.estates!.blocks[id];
    if (!lord && !claiming) continue;
    const tint = lord ? (color(lord) ?? "#ffffff") : id === picked ? "#ffffff" : "#58e08a";
    const alpha = id === picked ? 0.55 : lord === uid ? 0.16 : lord ? 0.34 : 0.24;
    for (const p of blockCells(id))
      if ((p.x - blockCells(id)[0].x) % 2 === 0 && (p.z - blockCells(id)[0].z) % 2 === 0 && !tile(p.x, p.z, cuts)?.water)
        out.push({ ...p, w: 2, d: 2, color: tint, alpha });
  }
  return out;
}
/** Land, permission and common budget section of the town panel. */
export function estatePanel(
  box: HTMLElement,
  city: City,
  uid: string,
  players: [string, string][],
  act: Act,
  choose: () => void,
  ask: (owner: string) => void,
  focus: (p: Point) => void,
  middle: (block: string) => Point,
) {
  const e = city.estates;
  box.hidden = !e;
  if (!e) return;
  const mine = blocksOf(city, uid);
  const stamp = JSON.stringify([e, players, uid, city.day]);
  if (box.dataset.stamp === stamp) return;
  box.dataset.stamp = stamp;
  const button = (label: string, id: string, run: () => void) => {
    const b = el("button", label) as HTMLButtonElement;
    b.type = "button";
    b.id = id;
    b.onclick = run;
    return b;
  };
  const land = el("article");
  land.append(
    el("h3", "Benim alanım"),
    el(
      "p",
      mine.length
        ? mine.length + " kare senin. İzin vermediğin kimse burada yapı, yol veya imar yapamaz."
        : "Henüz alanın yok. Yapı kurmak için önce bir kare seç.",
    ),
    button(mine.length ? "Yeni kare al · " + coins(blockPrice(city, uid)) : "Alanımı seç", "claimLand", choose),
  );
  if (mine.length) land.append(button("Alanıma git", "goLand", () => focus(middle(mine[0]))));
  const people = el("article");
  people.append(el("h3", "İzinler"));
  for (const [id, name] of players) {
    if (id === uid) continue;
    const row = el("div", "", "trustRow"),
      given = !!e.trust[uid]?.includes(id),
      got = !!e.trust[id]?.includes(uid);
    row.append(el("span", name + (got ? " · sana izin verdi" : "")));
    if (mine.length) {
      const b = button(given ? "İzni kaldır" : "İzin ver", "trust-" + id, () =>
        void act({ type: "estate", op: "trust", to: id, on: !given }),
      );
      b.setAttribute("aria-pressed", String(given));
      row.append(b);
    }
    if (!got && blocksOf(city, id).length) row.append(button("İzin iste", "ask-" + id, () => ask(id)));
    people.append(row);
  }
  if (players.length < 2) people.append(el("p", "Arkadaşın katılınca burada görünür."));
  const purse = el("article"),
    form = el("form", "", "pair") as HTMLFormElement,
    amount = el("input") as HTMLInputElement;
  Object.assign(amount, { type: "number", min: "1", step: "1", required: true, placeholder: "Tutar", id: "giveAmount" });
  amount.setAttribute("aria-label", "Bağış tutarı");
  const give = el("button", "Bağış yap") as HTMLButtonElement;
  give.id = "givePurse";
  form.append(amount, give);
  form.onsubmit = (ev) => {
    ev.preventDefault();
    void act({ type: "estate", op: "give", amount: amount.valueAsNumber });
  };
  const sum = el("h3", "Ortak bütçe · " + coins(e.purse));
  sum.id = "purseSum";
  purse.append(
    sum,
    el(
      "p",
      "Karelerin arasındaki ana yollar ile boş karelere kurulan okul, hastane, park gibi kamu binaları buradan ödenir. Her gün oyuncuların kazancının %10'u kadar para eklenir. Günlük bakım " +
        coins(commonUpkeep(city)) +
        ".",
    ),
    form,
  );
  box.replaceChildren(land, people, purse);
}
