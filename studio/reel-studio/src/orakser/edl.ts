// clip "in" seconds are source-clip times, so every word below can use WhisperX clip times directly
const raw = [
  { id: 's1', in: 0.36, n: 57 }, { id: 's2', in: 5.32, n: 51 }, { id: 's3', in: 1.28, n: 147 },
  { id: 's4', in: 1.64, n: 105 }, { id: 's5a', in: 1.76, n: 22 }, { id: 'g2', in: 0, n: 64 },
  { id: 's5b', in: 2.92, n: 89 }, { id: 's6', in: 2.72, n: 124 }, { id: 's7', in: 0, n: 87 },
  { id: 's8', in: 0.36, n: 134 }, { id: 'end', in: 0, n: 95 },
];
let t = 0;
export const SEGS = raw.map((r) => { const s = { ...r, from: t }; t += r.n; return s; });
export const TOTAL = t;
export const seg = (id: string) => SEGS.find((s) => s.id === id)!;
export const at = (id: string, clip: number) => Math.round((clip - seg(id).in) * 25); // local frame of a spoken word
