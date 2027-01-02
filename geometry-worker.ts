import { Scene } from "three";
import { layer } from "./buildings.ts";
import type { GeometryJob, GeometryData } from "./geometry-data.ts";
import { key, type Board } from "./city.ts";
const draw = layer(new Scene());
self.onmessage = ({ data: job }: MessageEvent<GeometryJob>) => {
  const board: Board = {};
  for (const p of job.context) board[key(p)] = p;
  const out: GeometryData = { batches: [], signs: [], inserts: [] };
  job.cuts.seed = job.seed;
  draw(
    board,
    job.points,
    false,
    job.cuts,
    job.detail > 0,
    undefined,
    new Map(job.stages),
    job.detail === 2,
    undefined,
    out,
    new Set(job.modules),
  );
  const transfer: Transferable[] = [];
  for (const part of [...out.batches, out.roads, out.streets])
    if (part)
      for (const attr of Object.values(part)) transfer.push(attr.buffer);
  self.postMessage(out, { transfer });
};
