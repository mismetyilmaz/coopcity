import { home, plant, price, service, shop } from "./config.ts";
import { fixed } from "./network.ts";
import type { City, Piece } from "./city.ts";

export type Step = { title: string; hint: string; tool: string; have: number; need: number };
/** First goals of a new solo town, derived from the board so undo and reload just work. */
export function steps(city: City): Step[] {
  const all = Object.values(city.board).filter((p) => !fixed(p) && !p.town);
  const count = (test: (p: Piece) => boolean) => all.filter(test).length;
  return [
    { title: "Yol çiz", hint: "Çevre yoluna bağlanan bir sokak aç.", tool: "road", need: 6, have: count((p) => p.kind === "road") },
    { title: "Konut imarı aç", hint: "Yol kenarını yeşile boya. Evler kendiliğinden yükselir.", tool: "zone-0", need: 3, have: count((p) => home(p.kind)) },
    { title: "Ticaret imarı aç", hint: "Evlere yakın mavi alan dükkân ve iş getirir.", tool: "zone-1", need: 1, have: count((p) => shop(p.kind)) },
    { title: "Bir hizmet ekle", hint: "Hizmetler mutluluğu, o da geliri artırır.", tool: "nursery", need: 1, have: count((p) => service(p.kind)) },
    { title: "Üretim tesisi kur", hint: "Sanayi sekmesinden bir üretim tesisi seç.", tool: "zone-14", need: 1, have: count((p) => plant(p.kind)) },
  ];
}
export function starter(choose: (tool: string) => void) {
  const card = document.createElement("div");
  card.id = "starter";
  card.hidden = true;
  document.body.append(card);
  let last = "";
  function update(city: City, visible: boolean) {
    let hidden = false;
    try {
      hidden = localStorage.starterDone === "1";
    } catch {}
    const list = steps(city),
      at = list.findIndex((s) => s.have < s.need);
    // Established towns no longer need a tutorial.
    card.hidden = !visible || hidden || at < 0 || city.peak > 60;
    if (card.hidden) return;
    const s = list[at],
      state = at + ":" + s.have;
    if (state === last) return;
    last = state;
    const cost = s.tool === "zone-14" ? "Sanayi" : s.tool.startsWith("zone-")
      ? "ücretsiz"
      : price(s.tool as "house", false, city.steady) + " 🪙";
    card.innerHTML = `<span class="stepCount">İlk adımlar · ${at + 1}/${list.length}</span><button class="skip" aria-label="Rehberi kapat">×</button><b>${s.title}</b><p>${s.hint}</p><progress max="${s.need}" value="${s.have}"></progress><button class="go">Aracı seç · ${cost}</button>`;
    card.querySelector<HTMLButtonElement>(".go")!.onclick = () => choose(s.tool);
    card.querySelector<HTMLButtonElement>(".skip")!.onclick = () => {
      try {
        localStorage.starterDone = "1";
      } catch {}
      card.hidden = true;
    };
  }
  return { update };
}
