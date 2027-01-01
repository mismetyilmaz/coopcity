import { allowed } from "./boulevard.ts";
import { landlord } from "./estate.ts";
import { decks } from "./viaduct.ts";
import type { Room, Command } from "./room.ts";
import { ground, inside, key, plan, type Point, type City } from "./city.ts";
import {
  building,
  joint,
  projectPrice,
  service,
  plotCost,
  type Project,
} from "./config.ts";
import { squares, occupied } from "./plots.ts";
import { connected, fixed } from "./network.ts";
import { motorway, tile } from "./world.ts";
import { normalizeName } from "./names.ts";

type Proposal = {
  id: number;
  kind: Project;
  at: Point;
  site: string;
  author: string;
  members: string[];
  votes: Record<string, boolean>;
  paid: Record<string, number>;
  state: "open" | "built" | "cancelled";
};
type Deal = {
  id: number;
  mode: "sale" | "access" | "land";
  seller: string;
  buyer: string;
  at: Point;
  amount: number;
  state: "open" | "done" | "cancelled" | "released";
  title: string;
};
export type Council = {
  serial: number;
  projects: Proposal[];
  deals: Deal[];
  plots: Record<string, string>;
  notes: { uid: string; at: Point; text: string }[];
};
export type CivicAction = { type: "civic" } & (
  | { op: "propose"; kind: Project; at: Point }
  | { op: "vote"; id: number; yes: boolean }
  | { op: "give"; id: number; amount: number }
  | { op: "release" | "cancel" | "withdraw" | "accept" | "decline"; id: number }
  | { op: "note"; at: Point; text: string }
  | { op: "claim"; at: Point }
  | {
      op: "offer";
      at: Point;
      mode: Deal["mode"];
      buyer: string;
      amount: number;
    }
);
export const tally = (p: Proposal) => ({
  paid: Object.values(p.paid).reduce((a, b) => a + b, 0),
  yes: Object.values(p.votes).filter(Boolean).length,
  need: Math.floor(p.members.length / 2) + 1,
});
function ok(v: unknown, error = "rejected"): asserts v {
  if (!v) throw Error(error);
}
function valid(c: City, p: Point) {
  ok(
    p && Number.isSafeInteger(p.x) && Number.isSafeInteger(p.z) && inside(c, p),
  );
  return { x: p.x, z: p.z };
}
export function site(c: City, kind: Project, at: Point) {
  const r = plan(
    { ...c, cash: Infinity, peak: Infinity },
    { type: kind, at, turn: 0 },
  );
  return { ...r, stamp: r.cells.map(key).join("|"), cost: projectPrice(kind) };
}
const amount = (n: number) => Number.isSafeInteger(n) && n > 0;
function resetHistory(c: City, ids: string[]) {
  return {
    ...c,
    last: undefined,
    history: c.history?.filter((h) => !h.ids?.some((id) => ids.includes(id))),
  };
}
function credit(r: Room, uid: string, n: number) {
  ok(Number.isSafeInteger(r.players[uid].cash + n), "amount");
  r.players[uid].cash += n;
}
function close(r: Room, p: Proposal) {
  for (const [id, n] of Object.entries(p.paid)) credit(r, id, n);
  p.state = "cancelled";
}
function available(r: Room, c: Council, p: Proposal) {
  const result = site(r.city, p.kind, p.at);
  return !result.error &&
    result.stamp === p.site &&
    result.cells.every((t) => !c.plots[key(t)])
    ? result
    : null;
}
export function council(r: Room, uid: string, a: CivicAction) {
  const c: Council = structuredClone(
    r.council ?? { serial: 0, projects: [], notes: [], plots: {}, deals: [] },
  );
  const me = r.players[uid];
  if ("at" in a) {
    const at = valid(r.city, a.at),
      id = key(at),
      piece = r.city.board[id];
    if (a.op === "note") {
      const text = normalizeName(a.text);
      ok(text !== null);
      c.notes = c.notes.filter((n) => n.uid !== uid || key(n.at) !== id);
      if (text) {
        ok(c.notes.filter((n) => n.uid === uid).length < 12);
        c.notes.push({ uid, at, text });
      }
    } else if (a.op === "claim") {
      ok(!r.city.estates, "owner");
      ok(
        !c.plots[id] &&
          !occupied(r.city.board)[id] &&
          (r.city.steady || !motorway(at.x, at.z)) &&
          !fixed(at) &&
          !tile(at.x, at.z, ground(r.city))?.water,
      );
      ok(
        !c.projects.some(
          (p) => p.state === "open" && p.site.split("|").includes(id),
        ),
      );
      ok(me.cash >= plotCost, "amount");
      me.cash -= plotCost;
      c.plots[id] = uid;
    } else if (a.op === "offer") {
      ok(
        typeof a.buyer === "string" &&
          a.buyer !== uid &&
          Object.hasOwn(r.players, a.buyer) &&
          amount(a.amount),
      );
      ok(!c.deals.some((d) => d.state === "open" && key(d.at) === id));
      if (r.city.estates) ok(a.mode === "access", "owner");
      if (a.mode === "land")
        ok(c.plots[id] === uid && !occupied(r.city.board)[id], "owner");
      else {
        ok(piece && piece.owner === uid && building(piece.kind), "owner");
        if (a.mode === "access")
          ok(
            service(piece.kind) &&
              piece.kind !== "fund" &&
              !piece.contracts?.includes(a.buyer) &&
              connected(r.city.board).has(id),
          );
        else ok(a.mode === "sale" && !piece.contracts?.length);
      }
      c.deals.push({
        id: ++c.serial,
        mode: a.mode,
        seller: uid,
        buyer: a.buyer,
        at,
        amount: a.amount,
        state: "open",
        title: piece?.kind ?? "",
      });
    } else {
      ok(
        a.op === "propose" &&
          joint(a.kind) &&
          !c.projects.some((p) => p.state === "open"),
      );
      const result = site(r.city, a.kind, at);
      ok(
        !r.city.pacts?.some(
          (p) =>
            p.active && p.at && result.cells.some((q) => key(q) === key(p.at!)),
        ),
      );
      if (r.city.boulevard) ok(allowed(r.city, uid, result.cells), "owner");
      if (r.city.estates)
        ok(result.cells.every((q) => !landlord(r.city, q)), "estateForeign");
      ok(!result.error && result.cells.every((t) => !c.plots[key(t)]));
      c.projects.push({
        id: ++c.serial,
        kind: a.kind,
        at,
        site: result.stamp,
        author: uid,
        members: Object.keys(r.players),
        votes: { [uid]: true },
        paid: {},
        state: "open",
      });
    }
  } else if (a.op === "release") {
    const d = c.deals.find(
      (x) =>
        x.id === a.id &&
        x.state === "done" &&
        x.mode === "access" &&
        x.buyer === uid,
    );
    ok(d);
    const id = key(d.at),
      p = r.city.board[id];
    ok(p?.contracts?.includes(uid));
    r.city = {
      ...resetHistory(r.city, [id]),
      board: {
        ...r.city.board,
        [id]: { ...p, contracts: p.contracts!.filter((u) => u !== uid) },
      },
    };
    d.state = "released";
  } else if (a.op === "accept" || a.op === "decline") {
    const d = c.deals.find((x) => x.id === a.id && x.state === "open");
    ok(d && (uid === d.buyer || uid === d.seller), "owner");
    if (a.op === "decline") d.state = "cancelled";
    else {
      ok(uid === d.buyer, "owner");
      ok(me.cash >= d.amount, "amount");
      const id = key(d.at),
        p = r.city.board[id];
      if (d.mode === "land") {
        ok(!occupied(r.city.board)[id] && c.plots[id] === d.seller);
        c.plots[id] = uid;
      } else {
        ok(p?.owner === d.seller && p.kind === d.title);
        if (d.mode === "access")
          ok(connected(r.city.board).has(id) && !p.contracts?.includes(uid));
        const next =
          d.mode === "sale"
            ? { ...p, owner: uid }
            : { ...p, contracts: [...(p.contracts ?? []), uid] };
        if (d.mode === "sale")
          for (const cell of squares(p))
            if (c.plots[key(cell)] === d.seller) c.plots[key(cell)] = uid;
        r.city = {
          ...resetHistory(r.city, [id]),
          board: { ...r.city.board, [id]: next },
        };
      }
      credit(r, d.seller, d.amount);
      me.cash -= d.amount;
      d.state = "done";
    }
  } else {
    const p = c.projects.find((x) => x.id === a.id && x.state === "open");
    ok(p);
    const { yes, need, paid } = tally(p);
    if (a.op === "cancel") {
      ok(uid === p.author || uid === r.host, "owner");
      close(r, p);
    } else if (a.op === "vote") {
      ok(p.members.includes(uid) && typeof a.yes === "boolean" && yes < need);
      p.votes[uid] = a.yes;
      if (
        Object.values(p.votes).filter((v) => !v).length >
        p.members.length - need
      )
        close(r, p);
    } else if (a.op === "withdraw") {
      ok(p.paid[uid] > 0);
      credit(r, uid, p.paid[uid]);
      delete p.paid[uid];
    } else {
      ok(a.op === "give" && yes >= need);
      ok(
        amount(a.amount) &&
          a.amount <= me.cash &&
          paid + a.amount <= projectPrice(p.kind),
        "amount",
      );
      const result = available(r, c, p);
      ok(result);
      me.cash -= a.amount;
      p.paid[uid] = (p.paid[uid] ?? 0) + a.amount;
      if (paid + a.amount === projectPrice(p.kind)) {
        const ids = p.kind === "bridge" ? result.cells.map(key) : [key(p.at)];
        for (const id of ids)
          result.board[id] = { ...result.board[id], shared: true, paid: 0 };
        r.city = { ...resetHistory(r.city, ids), board: result.board };
        p.state = "built";
        r.city = {
          ...r.city,
          contributors: [
            ...new Set([
              ...(r.city.contributors ?? []),
              ...Object.keys(p.paid),
            ]),
          ],
        };
      }
    }
  }
  r.council = c;
  r.rev++;
}
export function guard(r: Room, uid: string, next: City, cmd: Command) {
  if (!r.council) return;
  const c = r.council;
  const used = occupied(next.board);
  const upper = decks(next.board);
  for (const [id, owner] of Object.entries(c.plots)) {
    const p = used[id];
    if (upper.has(id) && !decks(r.city.board).has(id))
      ok(owner === uid, "owner");
    if (p && !r.city.board[key(p)]) ok(owner === uid, "owner");
    const [x, z] = id.split(",").map(Number);
    ok(inside(next, { x, z }) && !tile(x, z, ground(next))?.water);
    if (
      cmd.type === "grade" &&
      Math.abs(cmd.at.x - x) <= 2 &&
      Math.abs(cmd.at.z - z) <= 2
    )
      ok(owner === uid, "owner");
  }
  for (const p of c.projects)
    if (p.state === "open") ok(available({ ...r, city: next }, c, p));
  for (const d of c.deals)
    if (d.state === "open") {
      const id = key(d.at);
      if (d.mode === "land") ok(!used[id]);
      else
        ok(
          next.board[id]?.owner === d.seller &&
            next.board[id]?.kind === d.title,
        );
    }
  for (const [id, p] of Object.entries(r.city.board))
    if ((p.shared && p.by === undefined) || p.contracts?.length)
      ok(
        next.board[id]?.kind === p.kind &&
          next.board[id]?.contracts === p.contracts &&
          next.board[id]?.shared === p.shared,
        "owner",
      );
}
