import * as T from "three";

/**
 * Keep every nth separate leaf card of a scanned tree and enlarge what stays.
 * The crown covers the same area with a fraction of the triangles.
 */
export function thin(source: T.BufferGeometry, keep: number) {
  const index = source.index,
    at = source.attributes.position,
    total = index ? index.count : at.count;
  const vertex = (i: number) => (index ? index.getX(i) : i);
  // Exporters split vertices along seams, so weld by position first.
  const same = new Map<string, number>(),
    weld = new Int32Array(at.count),
    parent = new Int32Array(at.count);
  for (let i = 0; i < at.count; i++) {
    const id = [at.getX(i), at.getY(i), at.getZ(i)].map((v) => Math.round(v * 20000)).join();
    if (!same.has(id)) same.set(id, i);
    weld[i] = same.get(id)!;
    parent[i] = i;
  }
  const root = (i: number) => {
    while (parent[i] !== i) i = parent[i] = parent[parent[i]];
    return i;
  };
  for (let i = 0; i < total; i += 3) {
    const a = root(weld[vertex(i)]);
    for (const j of [i + 1, i + 2]) parent[root(weld[vertex(j)])] = a;
  }
  const islands = new Map<number, number[]>();
  for (let i = 0; i < total; i += 3) {
    const id = root(weld[vertex(i)]);
    if (!islands.has(id)) islands.set(id, []);
    islands.get(id)!.push(i);
  }
  const names = Object.keys(source.attributes),
    out: Record<string, number[]> = Object.fromEntries(names.map((n) => [n, []])),
    grow = Math.min(2.1, Math.sqrt(1 / keep) * 0.8),
    mid = new T.Vector3();
  let due = 0;
  for (const faces of islands.values()) {
    due += keep;
    if (due < 1) continue;
    due--;
    mid.set(0, 0, 0);
    for (const f of faces)
      for (let j = 0; j < 3; j++) {
        const v = vertex(f + j);
        mid.x += at.getX(v);
        mid.y += at.getY(v);
        mid.z += at.getZ(v);
      }
    mid.divideScalar(faces.length * 3);
    for (const f of faces)
      for (let j = 0; j < 3; j++) {
        const v = vertex(f + j);
        for (const n of names) {
          const a = source.attributes[n];
          for (let k = 0; k < a.itemSize; k++) {
            const value = a.getComponent(v, k),
              c = mid.getComponent(Math.min(k, 2));
            out[n].push(n === "position" ? c + (value - c) * grow : value);
          }
        }
      }
  }
  const g = new T.BufferGeometry();
  for (const n of names)
    g.setAttribute(n, new T.Float32BufferAttribute(out[n], source.attributes[n].itemSize));
  return { geometry: g, islands: islands.size };
}
