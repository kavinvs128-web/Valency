import { useEffect, useState } from "react";

export const DT = 0.1; // seconds of model time per tick
export const KEEP = 150; // ticks kept for the graphs (15 s)

const start = (n, fracA) => {
  const nA = Math.round(n * fracA);
  return {
    inA: Array.from({ length: n }, (_, i) => ((i * 37) % n) < nA), // evenly mixed, no randomness
    flips: 0, // how often molecule 0 (the "tagged" one) has changed
    hist: [{ a: nA, b: n - nA }],
  };
};

/*
 * n molecules that are either A or B and keep hopping between the two:
 * A → B with rate constant kf, B → A with kr. Equilibrium: B / A = kf / kr.
 */
export function useFlip({ n, kf, kr, fracA = 1, running = true }) {
  const [sim, setSim] = useState(() => start(n, fracA));

  useEffect(() => {
    if (!running) return undefined;
    const id = setInterval(() => {
      setSim((prev) => {
        const inA = prev.inA.map((a) => (Math.random() < (a ? kf : kr) * DT ? !a : a));
        const a = inA.reduce((s, x) => s + (x ? 1 : 0), 0);
        const hist = [...prev.hist, { a, b: n - a }];
        if (hist.length > KEEP + 1) hist.shift();
        return { inA, flips: prev.flips + (inA[0] !== prev.inA[0] ? 1 : 0), hist };
      });
    }, DT * 1000);
    return () => clearInterval(id);
  }, [n, kf, kr, running]);

  const reset = (f) => setSim(start(n, f));
  const a = sim.hist[sim.hist.length - 1].a;
  return { ...sim, a, b: n - a, reset };
}
