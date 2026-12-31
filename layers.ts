import { groups } from "./architecture.ts";
import { config, service, shop, type Rate } from "./config.ts";
import type { Piece } from "./city.ts";
import type { budget } from "./economy.ts";
import { key } from "./network.ts";
import type { maps } from "./tr.ts";
export type View = keyof typeof maps;
export function badge(
  view: View,
  p: Piece,
  b: ReturnType<typeof budget>,
  rate: Rate,
) {
  const h = b.houses.get(p),
    active = b.active.has(key(p));
  const green = "#176649",
    red = "#ad3e35",
    blue = "#315995";
  const mark = (text: string, color: string) => ({ text, color });
  const status = (yes: boolean) => (yes ? mark("✓", green) : mark("×", red));
  switch (view) {
    case "road":
      return status(active);
    case "health":
    case "education":
    case "trade": {
      const match = (s: string) =>
        view === "trade" ? shop(s) : groups[view].includes(s);
      if (match(p.kind)) return active ? mark("◆", blue) : status(false);
      if (Object.hasOwn(config.homes, p.kind))
        return status(!!h && [...h.covered].some(match));
      return;
    }
    case "money": {
      const n = !active
        ? 0
        : (b.commerce?.records.get(p)?.income ??
          (service(p.kind)
            ? -config.services[p.kind].fee + (b.support.get(p)?.credit ?? 0)
            : shop(p.kind)
              ? config.shops[p.kind].tax * config.rates[rate].factor
              : (h?.tax ?? 0)));
      return mark(String(Math.round(n)), n < 0 ? red : n > 0 ? green : blue);
    }
    case "happy":
    case "people":
      if (!Object.hasOwn(config.homes, p.kind)) return;
      if (!h) return status(false);
      if (view === "people")
        return mark(String(h.residents), h.residents >= 10 ? blue : green);
      return mark(
        "%" + h.happy,
        h.happy >= 70 ? green : h.happy >= 45 ? "#96560c" : red,
      );
  }
}
