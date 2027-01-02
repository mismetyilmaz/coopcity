import { loadHistory } from "./rtdb.ts";

type Replay = Awaited<ReturnType<typeof loadHistory>>;
export async function restoreRoom(
  orders: Parameters<typeof loadHistory>[0],
): Promise<Replay> {
  if (!orders.e15 || typeof Worker === "undefined") return loadHistory(orders);
  let worker: Worker | undefined;
  try {
    worker = new Worker(new URL("./history-worker.ts", import.meta.url), {
      type: "module",
    });
    const job = worker;
    const result = await new Promise<Replay | null>((resolve, reject) => {
      job.onmessage = (e) => resolve(e.data);
      job.onerror = (e) => {
        e.preventDefault();
        reject(e);
      };
      job.onmessageerror = reject;
      job.postMessage(orders);
    });
    if (result) return result;
  } catch {
    // A worker may be unavailable under the site's content security policy.
  } finally {
    worker?.terminate();
  }
  return loadHistory(orders);
}
