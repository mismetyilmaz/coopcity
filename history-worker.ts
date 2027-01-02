import { loadHistory } from "./rtdb.ts";

// Use the same command reducer as live play. No Firebase writes or credentials.
self.onmessage = async ({ data }) => {
  try {
    self.postMessage(await loadHistory(data, Infinity));
  } catch {
    self.postMessage(null);
  }
};
