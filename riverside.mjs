// Rebuild the playable showcase using ordinary construction commands.
import { fresh, plan, execute, key, adjacent } from "./city.ts";
import { parcel } from "./survey.ts";
import { start } from "./world.ts";
import { connected } from "./network.ts";
import { occupied } from "./plots.ts";
import { portable, restore } from "./archive.ts";
import { budget } from "./economy.ts";
import { emptyGrid } from "./infrastructure.ts";
import { writeFileSync } from "node:fs";
let city = {
  ...fresh(21),
  cash: 500000,
  peak: 1200,
  grid: emptyGrid(),
  jobs: true,
  production: true,
};
const add = (cmd) => {
  const r = plan(city, cmd, "local");
  if (r.error) {
    if (cmd.type === "road") console.log("Road", cmd.at, cmd.end, r.error);
    return false;
  }
  city = execute(city, cmd, "local");
  return true;
};
function route(road, points) {
  for (let i = 1; i < points.length; i++) {
    const [x, z] = points[i - 1],
      [u, v, bend = 0] = points[i];
    const stroke = { start: { x, z }, finish: { x: u, z: v }, bend };
    add({
      type: "road",
      road,
      alignment: bend ? "arc" : "free",
      at: parcel(stroke.start),
      end: parcel(stroke.finish),
      turn: 0,
      stroke,
    });
  }
}
route("boulevard", [
  [14, 0],
  [8.2, 2.27, -0.09],
  [2.17, 0.74, 0.085],
]);
route("grove", [
  [2.17, 0.74],
  [1.31, -4.18, -0.112],
  [5.22, -6.23, -0.061],
  [10.13, -4.08, -0.14],
  [14, -1, -0.08],
]);
route("street", [
  [8.2, 2.27],
  [10.13, -4.08, 0.09],
]);
route("street", [
  [2.17, 0.74],
  [0.17, 5.14, 0.15],
  [4.26, 8.32, 0.106],
  [10.3, 7.24, 0.1],
  [13.23, 3.18, -0.12],
  [14, 0],
]);
route("street", [
  [4.26, 8.32],
  [8.2, 2.27, 0.111],
]);
route("street", [
  [1.31, -4.18],
  [5.17, -2.21, 0.1],
  [8.2, 2.27, -0.091],
]);
route("street", [
  [10.13, -4.08],
  [12.2, -8.26, -0.062],
]);
route("street", [
  [0.17, 5.14],
  [5.29, 4.22, -0.04],
]);
let n = 0;
const types = [
  "studio",
  "family",
  "flats",
  "market",
  "studio",
  "loft",
  "family",
  "studio",
  "cafe",
  "office",
  "residence",
  "studio",
  "park",
  "stone",
  "family",
  "flats",
  "fashion",
  "terrace",
  "bank",
  "studio",
  "market",
  "book",
  "studio",
  "clinic",
  "flats",
  "family",
  "bakery",
  "cabin",
  "office",
  "family",
  "park",
  "house",
  "flats",
  "cafe",
  "studio",
];
const tried = new Set();
for (const p of Object.values(city.board)) {
  if (!p.trace) continue;
  for (const at of adjacent(p)) {
    if (tried.has(key(at)) || occupied(city.board)[key(at)] || at.x < 0)
      continue;
    tried.add(key(at));
    if (Math.abs(p.x * 17 + at.z * 31) % 9 === 0) continue;
    for (const type of [
      types[n++ % types.length],
      "studio",
      "family",
      "house",
    ]) {
      if (add({ type, at, turn: 0 })) break;
    }
  }
}
for (let z = -7; z <= 9; z++)
  for (let x = 0; x <= 13; x++) {
    if (occupied(city.board)[x + "," + z] || (x * 13 + z * 7) % 3 !== 0)
      continue;
    add({
      type: "decor",
      decor: (x + z) % 4 === 0 ? "forest" : "oak",
      at: { x, z },
      turn: 0,
    });
  }
const save = portable({
  city,
  title: "Kıyıpark",
  camera: { ...start, x: 6.58, z: 1.6, scale: 1.24, angle: 0.32 },
});
const verified = restore(save),
  b = budget(verified.city.board, verified.city.rate);
console.log(
  "connected",
  connected(city.board).size,
  "of",
  Object.keys(city.board).length,
  "population",
  b.people,
);
writeFileSync("public/kiyipark.json", save);
