import { geometryStream } from "./geometry-stream.ts";
import { canBuild, constructionStage } from "./climate.ts";
import type { Quality } from "./graphics.ts";
import { decks } from "./viaduct.ts";
import { Scene } from "three";
import type { Board, Piece } from "./city";
import { regionSize, region, type viewport } from "./graphics.ts";
import type { Cuts } from "./world";
import { layer } from "./buildings.ts";

// Geometry is local, but frontage, junctions and bridge ends use the full board.
function happyStage(n: number) {
  return n >= 70 ? 2 : n >= 50 ? 1 : 0;
}
// Daily growth counters and prices do not alter a model.
function looksSame(a?: Piece, b?: Piece) {
  if (a === b) return true;
  if (!a || !b) return false;
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)]) as Set<
    keyof Piece
  >)
    if (k !== "progress" && k !== "price" && a[k] !== b[k]) return false;
  return true;
}
export function districts(scene: Scene) {
  const stream = geometryStream();
  function batch() {
    const group = new Scene();
    return { group, draw: layer(group) };
  }
  type Batch = ReturnType<typeof batch>;
  const parked = new Set<string>();
  const active = new Map<string, Batch>(),
    spare: Batch[] = [];
  const index = new Map<string, Piece[]>();
  let board: Board = {},
    cuts: Cuts = [],
    late = false;
  const lods = new Map<string, number>();
  const dirty = new Set<string>();
  const starts = new Map<string, number>(),
    stages = new Map<string, number>();
  function track(before: Board | undefined, after: Board, now: number) {
    if (!before) {
      starts.clear();
      stages.clear();
      for (const id of active.keys()) dirty.add(id);
      return;
    }
    for (const id of starts.keys())
      if (before[id]?.kind !== after[id]?.kind) {
        starts.delete(id);
        stages.delete(id);
      }
    for (const [id, p] of Object.entries(after))
      if (!before[id] && canBuild(p.kind)) {
        stages.set(id, 1);
        starts.set(id, now);
      }
  }
  function progress(now: number, quality: Quality, reduced: boolean) {
    let changed = false;
    for (const [id, t] of starts) {
      const stage = reduced ? 0 : constructionStage(now - t, quality);
      if (stage === stages.get(id)) continue;
      if (stage) stages.set(id, stage);
      else {
        starts.delete(id);
        stages.delete(id);
      }
      const p = board[id];
      if (p) dirty.add(region(p.x) + "," + region(p.z));
      changed = true;
    }
    if (changed) stream.invalidate();
    return changed;
  }
  let moods = new Map<Piece, { happy: number }>();
  function reset(
    next: Board,
    terrain: Cuts,
    homes: Map<Piece, { happy: number }>,
  ) {
    for (const [p, h] of homes)
      if (happyStage(h.happy) !== happyStage(moods.get(p)?.happy ?? 0))
        dirty.add(region(p.x) + "," + region(p.z));
    stream.reset(terrain);
    moods = homes;
    index.clear();
    if (cuts !== terrain) for (const id of active.keys()) dirty.add(id);
    for (const p of [...Object.values(next), ...decks(next).values()]) {
      const id = region(p.x) + "," + region(p.z);
      if (!index.has(id)) index.set(id, []);
      index.get(id)!.push(p);
    }
    for (const id of new Set([...Object.keys(board), ...Object.keys(next)])) {
      const old = board[id],
        now = next[id];
      if (looksSame(old, now)) continue;
      const p = old ?? now;
      if (
        old?.span ||
        now?.span ||
        decks(next).has(id) ||
        decks(board).has(id) ||
        old?.kind === "bridge" ||
        now?.kind === "bridge"
      ) {
        for (const id of active.keys()) dirty.add(id);
        break;
      }
      for (let i = region(p.x - 1); i <= region(p.x + 1); i++)
        for (let j = region(p.z - 1); j <= region(p.z + 1); j++)
          dirty.add(i + "," + j);
    }
    board = next;
    cuts = terrain;
  }
  function display(
    view: ReturnType<typeof viewport>,
    lod: boolean,
    far = false,
  ) {
    const detail = far ? 2 : lod ? 1 : 0;
    const visible = new Set(view.regions().filter((id) => index.has(id)));
    let changed = false;
    const began = performance.now();
    // Detach recently departed batches. A short reverse pan costs no rebuild.
    for (const [id, entry] of active) {
      if (visible.has(id) || parked.has(id)) continue;
      scene.remove(entry.group);
      parked.add(id);
      changed = true;
    }
    const pending: string[] = [];
    for (const id of visible) {
      const entry = active.get(id);
      if (entry && parked.delete(id)) {
        scene.add(entry.group);
        changed = true;
      }
      if (!entry || lods.get(id) !== detail || dirty.has(id)) pending.push(id);
    }
    function retire() {
      const id = parked.values().next().value!;
      parked.delete(id);
      const entry = active.get(id)!;
      active.delete(id);
      lods.delete(id);
      return entry;
    }
    const priorities = new Map<string, number>();
    for (const id of pending) {
      const [i, j] = id.split(",").map(Number);
      const dx = (i + 0.5) * regionSize - 0.5 - view.x,
        dz = (j + 0.5) * regionSize - 0.5 - view.z;
      priorities.set(id, dx * dx + dz * dz);
    }
    pending.sort((a, b) => priorities.get(a)! - priorities.get(b)!);
    stream.begin(detail);
    late = false;
    let built = 0;
    for (const id of pending) {
      // New and existing regions share the budget. Always make progress.
      if (built && performance.now() - began >= 4) {
        late = true;
        break;
      }
      const prepared = stream.take(id);
      if (stream.enabled && !prepared) {
        late = true;
        continue;
      }
      let entry = active.get(id);
      if (!entry) {
        entry = spare.pop() ?? (parked.size > 12 ? retire() : batch());
        active.set(id, entry);
        scene.add(entry.group);
      }
      entry.draw(
        board,
        index.get(id),
        false,
        cuts,
        detail > 0,
        moods,
        stages,
        far,
        prepared,
      );
      built++;
      lods.set(id, detail);
      dirty.delete(id);
      changed = true;
    }
    // Refill immediately after attaching completed batches, without an idle frame.
    if (stream.enabled)
      stream.schedule(
        pending.filter(
          (id) => !active.has(id) || lods.get(id) !== detail || dirty.has(id),
        ),
        index,
        board,
        cuts,
        stages,
      );
    while (parked.size > 12) {
      const entry = retire();
      entry.draw({});
      spare.push(entry);
    }
    for (const id of dirty) if (!active.has(id)) dirty.delete(id);
    return changed;
  }
  return {
    get late() {
      return late;
    },
    stopWorker: stream.stop,
    get workerActive() {
      return stream.enabled;
    },
    invalidate() {
      stream.invalidate();
      for (const id of active.keys()) dirty.add(id);
    },
    reset,
    display,
    track,
    progress,
    stages,
  };
}
