import type { Box } from "./streets.ts";
import { config, shop, type Lot } from "./config.ts";
export const groups = {
  education: ["nursery", "school", "middle", "high", "university", "library"],
  health: ["clinic", "hospital", "dental", "ambulance"],
  safety: ["police", "fire", "guard", "rescue"],
  culture: [
    "plaza",
    "commons",
    "stadium",
    "station",
    "airport",
    "parking",
    "park",
    "garden",
    "sports",
    "pool",
    "theatre",
    "museum",
    "fund",
  ],
  production: Object.keys(config.plants),
  retail: [
    "market",
    "pharmacy",
    "mall",
    "fashion",
    "book",
    "flower",
    "tech",
    "furniture",
    "toy",
  ],
  food: [
    "cafe",
    "restaurant",
    "bakery",
    "ice",
    "pizza",
    "patisserie",
    "burger",
  ],
  other: ["barber", "hotel", "cinema", "bank", "gym", "vet", "bike", "office"],
};
export const houseStyles = {
  house: [1, 0.66, 0.6, 0],
  family: [2, 0.77, 0.62, 1],
  flats: [4, 0.84, 0.72, 2],
  cabin: [1, 0.61, 0.53, 3],
  bungalow: [1, 0.82, 0.57, 4],
  stone: [1, 0.73, 0.67, 5],
  terrace: [2, 0.88, 0.62, 6],
  duplex: [2, 0.72, 0.69, 7],
  villa: [2, 0.79, 0.55, 8],
  mansion: [3, 0.85, 0.65, 9],
  loft: [3, 0.81, 0.69, 10],
  studio: [4, 0.73, 0.64, 11],
  residence: [5, 0.81, 0.72, 12],
  tower: [7, 0.74, 0.66, 13],
  chalet: [2, 0.69, 0.62, 14],
  shack: [1, 0.64, 0.54, 15],
};
export function commercial(
  k: Lot,
  box: Box,
  insert?: import("./district.ts").Insert,
) {
  const business = shop(k);
  const order = Object.keys(business ? config.shops : config.services).indexOf(
    k,
  );
  const food = groups.food.includes(k),
    health = groups.health.includes(k);
  const school = groups.education.includes(k),
    safety = groups.safety.includes(k);
  const classic = ["fund", "bank", "museum", "university", "theatre"].includes(
    k,
  );
  const levels =
    (
      {
        mall: 3,
        hotel: 5,
        office: 7,
        hospital: 4,
        police: 2,
        high: 3,
        school: 2,
        library: 2,
        bank: 2,
        theatre: 2,
        museum: 2,
        fire: 2,
        sports: 2,
        middle: 2,
        university: 3,
        gym: 2,
        cinema: 2,
        tech: 2,
        furniture: 2,
      } as Record<string, number>
    )[k] ?? 1;
  const h = levels * 0.32 + 0.27;
  const accent = health
    ? "#497574"
    : safety
      ? k === "police"
        ? "#24578c"
        : "#b63624"
      : [
          "#365956",
          "#596b59",
          "#3c5576",
          "#bb5772",
          "#984835",
          "#b87da8",
          "#247997",
          "#cf792c",
          "#607bbc",
          "#47624c",
          "#a7492b",
          "#c58644",
          "#df8da5",
          "#b84031",
          "#bf706f",
          "#e09928",
        ][order % 16];
  const stone = classic
    ? "#e9d9b6"
    : school
      ? "#d78755"
      : health
        ? "#f7f6e7"
        : ["#eadfc8", "#bcac99", "#cfcaaf"][order % 3];
  const glass = "#365461";
  if (k === "pool" || k === "garden") {
    box(0, 0.065, 0, 0.94, 0.13, 0.92, k === "pool" ? "#f2e8d2" : "#689944");
    box(0, 0.133, 0, 0.77, 0.012, 0.68, k === "pool" ? "#48bed6" : "#88bab0");
    for (let i = -2; i <= 2; i++)
      box(i * 0.145, 0.149, 0, 0.015, 0.013, 0.67, "#f7f2d7");
    if (k === "garden")
      for (const s of [-1, 1]) {
        box(s * 0.19, 0.33, 0, 0.47, 0.04, 0.73, "#84bbae", -s * 0.56);
        for (const z of [-0.34, 0, 0.34])
          box(s * 0.19, 0.36, z, 0.47, 0.028, 0.026, "#f4efe2", -s * 0.56);
        box(s * 0.38, 0.19, 0, 0.025, 0.19, 0.73, "#eae3cd");
      }
    return 0;
  }
  box(0, 0.034, 0, 0.95, 0.066, 0.96, "#c2bdb1");
  box(
    0,
    h / 2,
    0,
    0.82,
    h,
    0.67,
    business && !classic && order % 3 === 0 ? "#9f6952" : stone,
  );
  box(0, h, 0, 0.858, 0.042, 0.716, "#716f68");
  box(0, h + 0.039, 0, 0.8, 0.025, 0.63, "#827e74");
  for (const sign of [-1, 1]) {
    const z = sign * 0.342;
    const store =
      sign === 1 && insert?.("store", 0, 0.243, 0.354, 0.38, 0.332, 0);
    if (store)
      for (const a of [-1, 1])
        insert!("mill", a * 0.293, 0.25, 0.353, 0.194, 0.317, 0);
    else box(0, 0.258, z, 0.758, 0.337, 0.022, glass);
    box(0, 0.47, z, 0.83, 0.118, 0.033, accent);
    if (!store)
      for (let j = -3; j <= 3; j++)
        box(j * 0.12, 0.26, z + sign * 0.018, 0.016, 0.34, 0.026, "#e4d7bb");
    for (let j = 0; j < levels; j++) {
      for (let n = -2; n <= 2; n++)
        box(
          sign * 0.413,
          0.29 + j * 0.329,
          n * 0.121,
          0.019,
          0.178,
          0.085,
          glass,
        );
      if (j > 0) {
        if (k === "office" || k === "hotel") {
          for (let n = -3; n <= 3; n++) {
            const x = n * 0.113;
            box(
              x,
              0.33 + j * 0.32,
              z,
              0.108,
              0.282,
              0.025,
              (j * 7 + n) % 5 ? "#365461" : "#464b50",
            );
            box(
              x + 0.056,
              0.33 + j * 0.32,
              z + sign * 0.017,
              0.009,
              0.32,
              0.018,
              "#686c70",
            );
          }
          box(0, 0.177 + j * 0.32, z, 0.83, 0.027, 0.049, "#434b51");
          continue;
        }
        for (let n = -3; n <= 3; n++)
          box(n * 0.111, 0.322 + j * 0.32, z, 0.087, 0.189, 0.02, glass);
        box(0, 0.2 + j * 0.32, z, 0.843, 0.026, 0.06, "#f9ebd3");
      }
    }
    if (classic) {
      for (let i = -2; i <= 2; i++)
        box(i * 0.179, h / 2, z + sign * 0.055, 0.052, h, 0.06, "#f4e6c7");
      box(0, h, z, 0.9, 0.081, 0.198, "#e4c8a5");
    }
  }
  for (const side of [-1, 1]) {
    box(side * 0.23, h + 0.119, -0.14, 0.204, 0.127, 0.174, "#bcbab3");
    for (let j = -1; j <= 1; j++)
      box(
        side * 0.23 + j * 0.047,
        h + 0.188,
        -0.14,
        0.027,
        0.01,
        0.103,
        "#52646a",
      );
  }
  if (k === "hospital") {
    const c = "#cf3927";
    box(0, h + 0.18, 0.22, 0.108, 0.32, 0.072, c);
    box(0, h + 0.18, 0.22, 0.32, 0.108, 0.072, c);
  } else if (business && !classic && k !== "hotel" && k !== "office") {
    for (let i = -4; i <= 4; i++) {
      const color = i % 2 ? "#fff6d6" : accent;
      box(i * 0.09, 0.396, 0.408, 0.09, 0.035, 0.144, color);
      box(i * 0.09, 0.369, 0.472, 0.09, 0.061, 0.019, color);
    }
    if (food)
      for (const s of [-1, 1]) {
        box(s * 0.302, 0.135, 0.426, 0.114, 0.026, 0.115, "#724836");
        box(s * 0.302, 0.1, 0.426, 0.023, 0.081, 0.025, "#513d33");
      }
    if (["office", "mall"].includes(k))
      box(0.232, h / 2, 0.36, 0.155, h, 0.06, "#44778d");
  } else if (safety) {
    box(0.26, h + 0.196, 0, 0.024, 0.36, 0.024, "#544e46");
    box(0.26, h + 0.387, 0, 0.087, 0.067, 0.07, "#4b79ff");
    box(0, 0.22, 0.381, 0.42, 0.297, 0.033, accent);
    for (let i = 0; i < 5; i++)
      box(0, 0.114 + i * 0.05, 0.403, 0.395, 0.015, 0.01, "#f1dfbc");
  } else if (school) {
    box(0.22, h + 0.233, 0, 0.027, 0.421, 0.027, "#65493c");
    box(0.32, h + 0.38, 0, 0.18, 0.122, 0.023, "#df5747");
  }
  if (!safety) {
    box(0, 0.224, 0.378, 0.201, 0.304, 0.026, "#244155");
    for (const a of [-1, 1]) {
      box(0.046 * a, 0.238, 0.396, 0.071, 0.239, 0.017, "#67979b");
      box(0.018 * a, 0.211, 0.411, 0.011, 0.059, 0.016, "#ffdc9d");
      box(0.364 * a, 0.293, 0.362, 0.032, 0.465, 0.04, stone);
    }
    box(0, 0.079, 0.412, 0.303, 0.027, 0.136, "#f8ebce");
  }
  if (["museum", "theatre", "bank", "fund"].includes(k))
    box(0, 0.116, 0.456, 0.73, 0.045, 0.082, "#eee1c4");
  if (["middle", "high", "school", "nursery"].includes(k)) {
    for (const a of [-1, 1])
      box(0.24 * a, h + 0.037, 0, 0.49, 0.051, 0.795, "#914832", -a * 0.19);
  }
  if (k === "office" || k === "hotel")
    for (let i = -2; i <= 2; i++)
      box(i * 0.159, h * 0.53, -0.36, 0.023, h * 0.86, 0.044, "#d3dacb");
  return h;
}
