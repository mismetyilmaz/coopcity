import { building, type Lot } from "./config.ts";
export const fold = (s: string) =>
  s
    .trim()
    .toLocaleLowerCase("tr")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replaceAll("ı", "i");
export function readList(key: string): Lot[] {
  try {
    const data = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(data)
      ? data.filter((k) => typeof k === "string" && building(k))
      : [];
  } catch {
    return [];
  }
}
export function updateList(list: Lot[], k: Lot, toggle: boolean) {
  const rest = list.filter((item) => item !== k);
  return toggle && list.includes(k)
    ? rest
    : [k, ...rest].slice(0, toggle ? Infinity : 8);
}
