import { createContext, useContext } from "react";

// award(key, xp): gives XP once per key. done: map of keys already earned.
export const OrgCtx = createContext({ award: () => {}, done: {} });
export const useOrg = () => useContext(OrgCtx);

// small deterministic random generator so a practice round can be replayed
export function makeRng(seed = 1) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
}
export const pick = (arr, rnd = Math.random) => arr[Math.floor(rnd() * arr.length)];
export function shuffle(arr, rnd = Math.random) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
