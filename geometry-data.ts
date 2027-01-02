import type { Piece } from "./city.ts";
import type { Cuts } from "./world.ts";
import type { Insert } from "./district.ts";
import type { shopSigns } from "./signs.ts";

export type GeometryJob = {
  id: string;
  detail: number;
  points: Piece[];
  context: Piece[];
  cuts: Cuts;
  seed?: number;
  stages: [string, number][];
  modules: string[];
};
export type Surface = {
  position: Float32Array;
  normal: Float32Array;
  color?: Float32Array;
  lane?: Float32Array;
  index?: Uint16Array | Uint32Array;
};
export type GeometryData = {
  batches: (null | { matrix: Float32Array; color: Float32Array })[];
  roads?: Surface;
  streets?: Surface;
  signs: [
    Parameters<ReturnType<typeof shopSigns>["add"]>[0],
    number[],
    boolean,
  ][];
  inserts: [number[], Parameters<Insert>][];
};
