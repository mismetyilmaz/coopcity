export const config = {
  cash: 3000,
  road: 10,
  bridge: 40,
  refund: 0.5,
  daySeconds: 30,
  house: 100,
  family: 250,
  flats: 600,
  park: 250,
  school: 800,
  clinic: 900,
  fire: 700,
  library: 600,
  homes: {
    house: { tax: 15, people: 4, unlock: 0 },
    family: { tax: 35, people: 8, unlock: 8 },
    flats: { tax: 80, people: 20, unlock: 32 },
  },
  services: {
    park: { fee: 5, bonus: 10, radius: 3, unlock: 0 },
    school: { fee: 30, bonus: 20, radius: 5, unlock: 12 },
    clinic: { fee: 35, bonus: 20, radius: 5, unlock: 24 },
    fire: { fee: 25, bonus: 15, radius: 4, unlock: 20 },
    library: { fee: 20, bonus: 15, radius: 4, unlock: 16 },
  },
  rates: {
    low: { factor: 0.8, mood: 10 },
    normal: { factor: 1, mood: 0 },
    high: { factor: 1.25, mood: -20 },
  },
  levels: [1, 1.5, 2],
  maxBonus: 75,
  baseMood: 60,
  minMood: 70,
  growthDays: 2,
  zones: [
    { people: 0, size: 10, price: 0 },
    { people: 16, size: 15, price: 500 },
    { people: 40, size: 20, price: 1000 },
  ],
};
export const lots = { ...config.homes, ...config.services };
export type Rate = keyof typeof config.rates;
export type Lot = keyof typeof lots;
export const building = (k: string): k is Lot => Object.hasOwn(lots, k);
export const service = (k: string): k is keyof typeof config.services =>
  Object.hasOwn(config.services, k);
export const home = (k: string): k is keyof typeof config.homes =>
  Object.hasOwn(config.homes, k);
export const zone = (peak: number) =>
  config.zones.filter((v) => peak >= v.people).at(-1)!.size;
