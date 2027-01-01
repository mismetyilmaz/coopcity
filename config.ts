export const config = {
  neighborSupport: 0.5,
  rotary: 220,
  viaduct: 40,
  tunnel: 66,
  cash: 2000,
  openingCash: 25000,
  sandboxCash: 1000000,
  sandboxArea: { west: 50, east: 50, north: 50, south: 50 },
  previousCash: 450,
  milestones: {
    middle: 32,
    high: 64,
    university: 150,
    hospital: 90,
    museum: 60,
    theatre: 48,
    mall: 120,
    hotel: 72,
    office: 96,
    cinema: 56,
    bank: 48,
    tech: 28,
    restaurant: 20,
  },
  repeat: { shop: 20, service: 32 },
  plaza: 1200,
  commons: 1800,
  stadium: 3200,
  station: 3600,
  airport: 4800,
  walkRange: {
    plaza: 24,
    commons: 36,
    stadium: 48,
    station: 56,
    airport: 80,
    parking: 16,
    park: 12,
    guard: 23,
    clinic: 16,
    dental: 15,
    nursery: 24,
    library: 25,
    ambulance: 32,
    rescue: 31,
    school: 33,
    garden: 34,
    police: 42,
    fire: 40,
    theatre: 36,
    middle: 49,
    sports: 45,
    museum: 50,
    pool: 44,
    high: 60,
    hospital: 120,
    university: 144,
    fund: 0,
    market: 13,
    pharmacy: 17,
    book: 11,
    flower: 8,
    toy: 10,
    cafe: 9,
    bakery: 20,
    ice: 6,
    pizza: 14,
    patisserie: 21,
    burger: 22,
    barber: 7,
    vet: 18,
    bike: 19,
    fashion: 28,
    tech: 30,
    restaurant: 29,
    bank: 26,
    gym: 27,
    office: 39,
    bureau: 24,
    skyscraper: 60,
    hotel: 48,
    cinema: 46,
    furniture: 47,
    mall: 96,
  },
  commerce: { radius: 4, points: 5, max: 20 },
  startArea: { west: 26, east: 14, north: 20, south: 20 },
  expansionStep: 6,
  homeIncome: [
    { min: 70, share: 1, icon: "😄" },
    { min: 50, share: 0.7, icon: "🙂" },
    { min: 40, share: 0.5, icon: "😐" },
    { min: 25, share: 0.2, icon: "😟" },
    { min: 0, share: 0.1, icon: "😢" },
  ],
  legacyCash: 3000,
  publicMultiplier: 1.6,
  moodPerBonus: 3.5,
  fund: 300,
  playerLimit: 10,
  collectionMinimum: 5,
  road: 10,
  bridge: 40,
  refund: 0.5,
  daySeconds: 600,
  streetUpkeep: 0.5,
  oldDaySeconds: 30,
  development: { shop: 12, service: 16, plant: 24 },
  house: 100,
  family: 250,
  flats: 600,
  parking: 300,
  park: 250,
  school: 800,
  clinic: 900,
  fire: 700,
  library: 600,
  cabin: 140,
  bungalow: 160,
  stone: 190,
  terrace: 210,
  duplex: 290,
  villa: 390,
  mansion: 490,
  loft: 450,
  studio: 500,
  residence: 850,
  tower: 1100,
  chalet: 330,
  middle: 950,
  high: 1150,
  university: 1900,
  nursery: 380,
  hospital: 1550,
  dental: 550,
  ambulance: 660,
  police: 680,
  rescue: 790,
  guard: 470,
  garden: 450,
  sports: 650,
  museum: 940,
  theatre: 820,
  pool: 580,
  wheat: 320,
  mill: 520,
  pasture: 420,
  dairy: 620,
  orchard: 380,
  juice: 680,
  cotton: 480,
  textile: 860,
  timber: 550,
  sawmill: 960,
  plants: {
    wheat: { tax: 18, unlock: 8 },
    mill: { tax: 31, unlock: 12 },
    pasture: { tax: 23, unlock: 16 },
    dairy: { tax: 37, unlock: 20 },
    orchard: { tax: 21, unlock: 24 },
    juice: { tax: 40, unlock: 28 },
    cotton: { tax: 27, unlock: 36 },
    textile: { tax: 51, unlock: 44 },
    timber: { tax: 32, unlock: 52 },
    sawmill: { tax: 57, unlock: 60 },
  },
  market: 180,
  pharmacy: 230,
  mall: 1450,
  fashion: 330,
  book: 240,
  flower: 120,
  tech: 500,
  furniture: 480,
  toy: 220,
  cafe: 160,
  restaurant: 350,
  bakery: 180,
  ice: 140,
  pizza: 260,
  patisserie: 240,
  burger: 280,
  barber: 160,
  hotel: 960,
  cinema: 720,
  bank: 800,
  gym: 390,
  vet: 320,
  bike: 200,
  office: 1200,
  bureau: 340,
  skyscraper: 3600,
  shack: 60,
  grade: 20,
  shops: {
    market: { tax: 16, unlock: 0 },
    pharmacy: { tax: 22, unlock: 4 },
    mall: { tax: 130, unlock: 48 },
    fashion: { tax: 30, unlock: 8 },
    book: { tax: 22, unlock: 6 },
    flower: { tax: 12, unlock: 0 },
    tech: { tax: 46, unlock: 16 },
    furniture: { tax: 44, unlock: 16 },
    toy: { tax: 20, unlock: 6 },
    cafe: { tax: 16, unlock: 0 },
    restaurant: { tax: 34, unlock: 10 },
    bakery: { tax: 18, unlock: 0 },
    ice: { tax: 14, unlock: 4 },
    pizza: { tax: 25, unlock: 8 },
    patisserie: { tax: 23, unlock: 6 },
    burger: { tax: 27, unlock: 8 },
    barber: { tax: 16, unlock: 0 },
    hotel: { tax: 89, unlock: 32 },
    cinema: { tax: 66, unlock: 24 },
    bank: { tax: 74, unlock: 28 },
    gym: { tax: 36, unlock: 12 },
    vet: { tax: 29, unlock: 8 },
    bike: { tax: 19, unlock: 4 },
    office: { tax: 110, unlock: 40 },
    bureau: { tax: 38, unlock: 24 },
    skyscraper: { tax: 290, unlock: 180 },
  },
  homes: {
    cabin: { tax: 19, people: 4, unlock: 0 },
    bungalow: { tax: 21, people: 4, unlock: 0 },
    stone: { tax: 25, people: 5, unlock: 0 },
    terrace: { tax: 29, people: 6, unlock: 4 },
    duplex: { tax: 40, people: 9, unlock: 8 },
    villa: { tax: 54, people: 7, unlock: 12 },
    mansion: { tax: 65, people: 12, unlock: 16 },
    loft: { tax: 59, people: 14, unlock: 20 },
    studio: { tax: 68, people: 16, unlock: 24 },
    residence: { tax: 112, people: 26, unlock: 40 },
    tower: { tax: 145, people: 36, unlock: 52 },
    chalet: { tax: 46, people: 8, unlock: 10 },
    house: { tax: 15, people: 4, unlock: 0 },
    family: { tax: 35, people: 8, unlock: 8 },
    flats: { tax: 80, people: 20, unlock: 32 },
    shack: { tax: 8, people: 6, unlock: 0 },
  },
  services: {
    plaza: { unlock: 0, bonus: 10, fee: 0, radius: 24 },
    commons: { unlock: 0, bonus: 16, fee: 0, radius: 36 },
    stadium: { unlock: 0, bonus: 20, fee: 0, radius: 48 },
    station: { unlock: 0, bonus: 21, fee: 0, radius: 56 },
    airport: { unlock: 0, bonus: 24, fee: 0, radius: 80 },
    middle: { fee: 34, bonus: 21, radius: 5, unlock: 18 },
    high: { fee: 40, bonus: 22, radius: 6, unlock: 26 },
    university: { fee: 60, bonus: 28, radius: 8, unlock: 52 },
    nursery: { fee: 12, bonus: 11, radius: 3, unlock: 4 },
    hospital: { fee: 52, bonus: 26, radius: 7, unlock: 40 },
    dental: { fee: 18, bonus: 13, radius: 4, unlock: 10 },
    ambulance: { fee: 21, bonus: 15, radius: 5, unlock: 16 },
    police: { fee: 23, bonus: 16, radius: 5, unlock: 12 },
    rescue: { fee: 26, bonus: 17, radius: 5, unlock: 22 },
    guard: { fee: 14, bonus: 12, radius: 4, unlock: 6 },
    garden: { fee: 14, bonus: 13, radius: 4, unlock: 6 },
    sports: { fee: 20, bonus: 16, radius: 5, unlock: 14 },
    museum: { fee: 30, bonus: 20, radius: 6, unlock: 26 },
    theatre: { fee: 25, bonus: 18, radius: 5, unlock: 20 },
    pool: { fee: 18, bonus: 14, radius: 4, unlock: 12 },
    parking: { fee: 8, bonus: 6, radius: 4, unlock: 0 },
    park: { fee: 5, bonus: 10, radius: 3, unlock: 0 },
    school: { fee: 30, bonus: 20, radius: 5, unlock: 12 },
    clinic: { fee: 35, bonus: 20, radius: 5, unlock: 24 },
    fire: { fee: 25, bonus: 15, radius: 4, unlock: 20 },
    library: { fee: 20, bonus: 15, radius: 4, unlock: 16 },
    fund: { fee: 0, bonus: 0, radius: 0, unlock: 0 },
  },
  rates: {
    low: { factor: 0.8, mood: 10 },
    normal: { factor: 1, mood: 0 },
    high: { factor: 1.25, mood: -20 },
  },
  levels: [1, 1.5, 2],
  maxBonus: 75,
  baseMood: 35,
  minMood: 70,
  growthDays: 2,
  zones: [
    { people: 0, size: 14, price: 0 },
    { people: 16, size: 17, price: 500 },
    { people: 40, size: 20, price: 1000 },
  ],
};
export const plant = (k: string): k is keyof typeof config.plants =>
  Object.hasOwn(config.plants, k);
export const lots = {
  ...config.plants,
  ...config.homes,
  ...config.services,
  ...config.shops,
};
/** Private builders raise these on zoned land. They have no catalogue card. */
export const zonedOnly = new Set<string>(["shack", "bureau", "skyscraper"]);
export type Rate = keyof typeof config.rates;
export type Lot = keyof typeof lots;
export const building = (k: string): k is Lot => Object.hasOwn(lots, k);
export const service = (k: string): k is keyof typeof config.services =>
  Object.hasOwn(config.services, k);
export const home = (k: string): k is keyof typeof config.homes =>
  Object.hasOwn(config.homes, k);
export const zone = (peak: number) =>
  config.zones.filter((v) => peak >= v.people).at(-1)!.size;

export const shop = (k: string): k is keyof typeof config.shops =>
  Object.hasOwn(config.shops, k);
export const roads = {
  median: { cost: 32, lanes: 4, one: false, width: 0.92 },
  grove: { cost: 18, lanes: 2, one: false, width: 0.56 },
  walkway: { cost: 6, lanes: 0, one: false, width: 0.46 },
  cycle: { cost: 8, lanes: 0, one: false, width: 0.56 },
  street: { cost: 10, lanes: 2, one: false, width: 0.64 },
  lane: { cost: 6, lanes: 1, one: true, width: 0.4 },
  avenue: { cost: 14, lanes: 2, one: true, width: 0.64 },
  boulevard: { cost: 24, lanes: 4, one: false, width: 0.84 },
  express: { cost: 36, lanes: 6, one: false, width: 0.94 },
};
export type Road = keyof typeof roads;
export const carFree = (r?: Road) => r === "walkway" || r === "cycle";
export const greenWays = ["median", "grove", "walkway", "cycle"] as const;
export function upgradeCost(from: Road, to: Road) {
  const a = roads[from],
    b = roads[to];
  if (
    carFree(from) ||
    carFree(to) ||
    a.one !== b.one ||
    a.lanes > b.lanes ||
    b.cost < a.cost
  )
    return null;
  return b.cost - a.cost;
}

/** 2 = rebalanced economy for towns founded since 7.0 */
export type Steady = boolean | 2;
export function price(
  k: Lot | "road" | "bridge" | "grade",
  legacy = false,
  steady: Steady = false,
) {
  // Towns founded on economy 2 recover an investment within a few dozen days.
  // Older online ledgers replay with the prices they were written under.
  if (steady === 2 && k !== "fund" && !joint(k)) {
    if (shop(k)) return Math.max(380, Math.round(config[k] * 2));
    if (plant(k)) return Math.round(config[k] * 2);
    if (service(k)) return Math.max(420, Math.round(config[k] * 1.6));
  }
  if (steady && k !== "fund" && !joint(k)) {
    if (shop(k)) return Math.max(850, config[k] * 4);
    if (plant(k)) return Math.max(1600, config[k] * 4);
    if (service(k)) return Math.max(1100, config[k] * 3);
  }
  return !legacy && !joint(k) && service(k) && k !== "fund"
    ? Math.round(config[k] * config.publicMultiplier)
    : config[k];
}

export const decorCost = {
  oak: 18,
  pine: 16,
  palm: 24,
  cherry: 32,
  flowers: 10,
  bush: 10,
  forest: 12,
  rail: 28,
  tram: 18,
  depot: 320,
  tramStop: 140,
  stop: 65,
  bench: 20,
  lamp: 28,
  bin: 12,
  sign: 16,
  fountain: 140,
  statue: 120,
  square: 90,
  gazebo: 100,
  play: 90,
  pier: 70,
  sunbed: 26,
  umbrella: 30,
  beacon: 180,
  fence: 10,
  wall: 16,
  path: 8,
  clock: 160,
  flag: 30,
  monument: 150,
};
export const landCost = {
  raise: 30,
  lower: 24,
  level: 20,
  smooth: 20,
  lake: 120,
};
export type Decor = keyof typeof decorCost;
export type Sculpt = keyof typeof landCost;
export const beauty = { radius: 3, points: 2, max: 8 };

export const workforce = { mood: 5, income: 0.08, jobsPerTile: 2 };

export const chains = [
  ["wheat", "mill", "bakery"],
  ["pasture", "dairy", "market"],
  ["orchard", "juice", "cafe"],
  ["cotton", "textile", "fashion"],
  ["timber", "sawmill", "furniture"],
] as const;
export const tradeRules = {
  perWorker: 8,
  clientsPerSlot: 4,
  localBonus: 0.3,
  rawBonus: 0.15,
  baseStaff: 0.25,
};

export const projects = [
  "plaza",
  "commons",
  "stadium",
  "station",
  "airport",
  "bridge",
] as const;
export type Project = (typeof projects)[number];
export const joint = (k: string): k is Project =>
  (projects as readonly string[]).includes(k);
export const plotCost = 100;
export const projectPrice = (k: Project) => (k === "bridge" ? 2400 : config[k]);

export const progression = {
  population: [0, 8, 16, 32, 48, 64, 90, 120, 150],
  prizes: [0, 60, 90, 120, 150, 180, 220, 260, 320],
  homes: { mansion: 32, residence: 48, tower: 64 },
  personal: [
    [2, 50],
    [1, 60],
    [3, 100],
  ],
  shared: [
    [2, 90],
    [5, 120],
    [75, 160],
  ],
  editionDays: 3,
};

export const retail = {
  prices: {
    low: { appeal: 1.75, revenue: 0.8 },
    normal: { appeal: 1, revenue: 1 },
    high: { appeal: 0.55, revenue: 1.15 },
  },
  targets: [12, 32],
  categories: [
    ["market", "mall"],
    ["cafe", "ice", "patisserie", "bakery"],
    ["burger", "restaurant", "pizza"],
  ],
  levelBonus: 0.15,
};
