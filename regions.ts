import { canBuild, constructionStage } from "./climate.ts";
import type { Quality } from "./graphics.ts";
import { decks } from "./viaduct.ts";
import type { Scene } from "three";
import type { Board, Piece } from "./city";
import { region, type viewport } from "./graphics.ts";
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
  type Batch = ReturnType<typeof layer>;
  const active = new Map<string, Batch>(),
    spare: Batch[] = [];
  const index = new Map<string, Piece[]>();
  let board: Board = {},
    cuts: Cuts = [],
    late = false;
  const lods = new Map<string, boolean>();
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
  function display(view: ReturnType<typeof viewport>, lod: boolean) {
    const visible = new Set(view.regions().filter((id) => index.has(id)));
    let changed = false;
    const began = performance.now();
    for (const [id, draw] of active)
      if (!visible.has(id)) {
        draw({});
        active.delete(id);
        spare.push(draw);
        changed = true;
      }
    late = false;
    for (const id of visible) {
      let draw = active.get(id);
      if (draw && lods.get(id) === lod && !dirty.has(id)) continue;
      // Spread large updates over frames. Regions already on screen keep
      // their previous model until their turn comes.
      if (draw && performance.now() - began > 9) {
        dirty.add(id);
        late = true;
        continue;
      }
      if (!draw) {
        draw = spare.pop() ?? layer(scene);
        active.set(id, draw);
      }
      draw(board, index.get(id), false, cuts, lod, moods, stages);
      lods.set(id, lod);
      dirty.delete(id);
      changed = true;
    }
    for (const id of dirty) if (!active.has(id)) dirty.delete(id);
    return changed;
  }
  return {
    get late() {
      return late;
    },
    invalidate() {
      for (const id of active.keys()) dirty.add(id);
    },
    reset,
    display,
    track,
    progress,
    stages,
  };
}
