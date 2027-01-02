import type { GeometryJob, GeometryData } from "./geometry-data.ts";
import type { Board, Piece } from "./city.ts";
import { loadedModules } from "./district.ts";
import { regionSize } from "./graphics.ts";
import { terrainIndex, type Cuts } from "./world.ts";

// Bound both queued work and returned buffers. Each job has a single FIFO reply.
export function geometryStream() {
  let worker: Worker | undefined;
  const queue: { id: string; detail: number; epoch: number }[] = [];
  const results = new Map<string, GeometryData>();
  let epoch = 0,
    detail = -1,
    timeout: ReturnType<typeof setTimeout> | undefined;
  function invalidate() {
    epoch++;
    results.clear();
  }
  function stop() {
    clearTimeout(timeout);
    worker?.terminate();
    worker = undefined;
    queue.length = 0;
    invalidate();
  }
  function watchdog() {
    clearTimeout(timeout);
    if (queue.length) timeout = setTimeout(stop, 10000);
  }
  if (typeof Worker !== "undefined" && typeof document !== "undefined") {
    try {
      worker = new Worker(new URL("./geometry-worker.ts", import.meta.url), {
        type: "module",
      });
      worker.addEventListener("error", stop);
      worker.addEventListener("messageerror", stop);
      worker.onmessage = ({ data }: MessageEvent<GeometryData>) => {
        const job = queue.shift();
        if (job && job.epoch === epoch && job.detail === detail)
          results.set(job.id, data);
        watchdog();
      };
    } catch {
      stop();
    }
  }
  let localCuts: ReturnType<typeof terrainIndex> | undefined;
  let previous: Cuts | undefined;
  function reset(cuts: Cuts) {
    invalidate();
    if (worker && cuts !== previous) {
      previous = cuts;
      localCuts = terrainIndex(cuts, regionSize);
    }
  }
  function begin(lod: number) {
    if (detail !== lod) {
      invalidate();
      detail = lod;
    }
  }
  function schedule(
    pending: string[],
    index: Map<string, Piece[]>,
    board: Board,
    cuts: Cuts,
    stages: Map<string, number>,
  ) {
    if (!worker) return;
    const wanted = new Set(pending);
    for (const id of results.keys()) if (!wanted.has(id)) results.delete(id);
    for (const id of pending) {
      if (queue.length + results.size >= 4) break;
      if (
        results.has(id) ||
        queue.some((j) => j.id === id && j.epoch === epoch)
      )
        continue;
      const points = index.get(id)!;
      const [i, j] = id.split(",").map(Number);
      const context = new Set<Piece>();
      function include(p?: Piece) {
        if (p) context.add(p);
      }
      include(board["20,0"]);
      // Include adjacent regions for plots, junctions, ramps and frontage.
      for (let x = i - 1; x <= i + 1; x++)
        for (let z = j - 1; z <= j + 1; z++)
          for (const p of index.get(x + "," + z) ?? []) {
            if (p.deck) {
              for (const q of [p.deck.start, p.deck.end])
                include(board[q.x + "," + q.z]);
            } else include(p);
          }
      const progress: GeometryJob["stages"] = [];
      for (const p of points) {
        const key = p.x + "," + p.z,
          stage = stages.get(key);
        if (stage) progress.push([key, stage]);
        // Suspension cables depend on the entire continuous bridge span.
        if (p.kind === "bridge")
          for (const sign of [-1, 1]) {
            for (let n = sign; ; n += sign) {
              const q =
                board[
                  p.x +
                    (p.axis === "z" ? 0 : n) +
                    "," +
                    (p.z + (p.axis === "z" ? n : 0))
                ];
              if (q?.kind !== "bridge" || q.axis !== p.axis) break;
              include(q);
            }
          }
      }
      const terrain = points.some((p) => p.deck || p.span)
        ? cuts
        : localCuts!(i * regionSize + "," + j * regionSize);
      const job: GeometryJob = {
        id,
        detail,
        points,
        context: [...context],
        cuts: terrain,
        seed: cuts.seed,
        stages: progress,
        modules: loadedModules(),
      };
      try {
        worker.postMessage(job);
      } catch {
        stop();
        return;
      }
      queue.push({ id, detail, epoch });
      if (queue.length === 1) watchdog();
    }
  }
  return {
    begin,
    schedule,
    reset,
    invalidate,
    stop,
    get enabled() {
      return !!worker;
    },
    take(id: string) {
      const data = results.get(id);
      results.delete(id);
      return data;
    },
  };
}
