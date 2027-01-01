import type * as T from "three";

/** Graphics time per frame, without stalling. Silent where unsupported. */
export function gpuMeter(renderer: T.WebGLRenderer) {
  const gl = renderer.getContext() as WebGL2RenderingContext,
    ext = gl.getExtension("EXT_disjoint_timer_query_webgl2");
  const waiting: WebGLQuery[] = [];
  let open = false,
    sum = 0,
    count = 0,
    turn = 0;
  return {
    supported: !!ext,
    begin() {
      // One frame in four is plenty and keeps the query pool small.
      if (!ext || open || waiting.length > 3 || turn++ % 4) return;
      const q = gl.createQuery();
      if (!q) return;
      gl.beginQuery(ext.TIME_ELAPSED_EXT, q);
      waiting.push(q);
      open = true;
    },
    end() {
      if (!ext || !open) return;
      gl.endQuery(ext.TIME_ELAPSED_EXT);
      open = false;
    },
    /** Average over at least twelve samples, then starts again. */
    read() {
      if (!ext) return;
      while (waiting.length > +open && gl.getQueryParameter(waiting[0], gl.QUERY_RESULT_AVAILABLE)) {
        const q = waiting.shift()!;
        if (!gl.getParameter(ext.GPU_DISJOINT_EXT)) {
          sum += gl.getQueryParameter(q, gl.QUERY_RESULT) / 1e6;
          count++;
        }
        gl.deleteQuery(q);
      }
      if (count < 12) return;
      const ms = sum / count;
      sum = count = 0;
      return ms;
    },
    clear() {
      sum = count = 0;
    },
  };
}
