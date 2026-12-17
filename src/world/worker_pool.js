// v7.11 / v7.13: Inline Blob Web Worker pool with zero-copy Transferable ArrayBuffers
// and throttled arrival queues to eliminate main-thread streaming stalls.
export function createTerrainWorkerPool(workerScriptSource) {
  let workers = [];
  let rr = 0;
  let ok = false;
  let genId = 1;
  const inFlight = new Set();
  const readyChunks = [];
  const readyLods = [];

  try {
    if (typeof Worker !== 'undefined' && typeof Blob !== 'undefined' && typeof URL !== 'undefined') {
      const count = Math.max(1, Math.min(4, (navigator.hardwareConcurrency || 4) - 1));
      const blob = new Blob([workerScriptSource], { type: 'application/javascript' });
      const url = URL.createObjectURL(blob);
      for (let i = 0; i < count; i++) {
        const w = new Worker(url);
        w.onmessage = (e) => {
          const d = e.data;
          inFlight.delete(d.key);
          if (d.genId !== genId) return;
          if (d.type === 'chunk') readyChunks.push(d);
          else readyLods.push(d);
        };
        w.onerror = () => { ok = false; };
        workers.push(w);
      }
      ok = workers.length > 0;
    }
  } catch {
    workers = [];
    ok = false;
  }

  return {
    get enabled() { return ok; },
    get genId() { return genId; },
    inFlight,
    readyChunks,
    readyLods,
    dispatch(type, seed, cx, cz, key) {
      if (!ok || inFlight.has(key)) return false;
      inFlight.add(key);
      workers[rr++ % workers.length].postMessage({ type, genId, seed, cx, cz, key });
      return true;
    },
    reset() {
      inFlight.clear();
      readyChunks.length = 0;
      readyLods.length = 0;
      genId++;
    },
  };
}
