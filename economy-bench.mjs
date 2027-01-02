// Run each operation on a fresh snapshot so board caches start cold.
import { fresh, execute } from "./city.ts";
import { createRoom, apply, funded } from "./room.ts";
import { cityBudget } from "./economy.ts";
import { begin } from "./story.ts";
import { createHash } from "node:crypto";
const base = createRoom("Kent", "p0", "Ada", 0);
for (let i = 1; i < 8; i++)
  apply(base, "p" + i, { type: "join", name: "P" + i }, 0);
const city = {
  ...fresh(21),
  production: true,
  jobs: true,
  steady: 2,
  localRates: {},
  competition: {},
  cash: 500000,
  peak: 5000,
};
city.sides.north = city.sides.south = 55;
for (let z = -48; z <= 48; z++)
  for (let x = 3; x <= 13; x++) {
    const kind =
      z % 3 === 0 || x === 4 || x === 9
        ? "road"
        : (x + z) % 19 === 0
          ? "park"
          : (x * 7 + z) % 5 === 0
            ? "market"
            : "house";
    city.board[x + "," + z] = {
      x,
      z,
      kind,
      level: 1,
      progress: 0,
      turn: 0,
      owner: "p" + ((x + z + 56) % 8),
    };
  }
base.city = begin(city, true);
console.log("pieces", Object.keys(city.board).length);
for (const [label, fn] of Object.entries({
  build: (r) => {
    const c = execute(
      r.city,
      { type: "house", at: { x: 14, z: 1 }, turn: 0 },
      "p0",
    );
    if (c === r.city) throw Error("build");
    return c;
  },
  fund: (r) => funded(r.city),
  day: (r) => execute(r.city, { type: "day" }, "local"),
  hudDay: (r, report) => execute(r.city, { type: "day" }, "local", report),
  multiplayer: (r) => {
    apply(r, "p0", { type: "tick" }, 600000);
    return r;
  },
})) {
  const times = [];
  let output;
  for (let i = -2; i < 7; i++) {
    const r = structuredClone(base),
      report = label === "hudDay" ? cityBudget(r.city) : undefined,
      start = performance.now();
    output = fn(r, report);
    if (i < 0) continue;
    times.push(performance.now() - start);
  }
  times.sort((a, b) => a - b);
  console.log(
    label,
    times[3].toFixed(2),
    createHash("sha256")
      .update(JSON.stringify(output))
      .digest("hex")
      .slice(0, 16),
  );
}
