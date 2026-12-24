import { useState, useEffect, useCallback } from "react";

function load(store, missions) {
  try {
    const saved = JSON.parse(localStorage.getItem(store));
    return Array.isArray(saved) ? saved.filter((m) => missions.includes(m)) : [];
  } catch {
    return [];
  }
}

// Which activities the student has finished, remembered on this device.
export function useMissions(store, missions) {
  const [done, setDone] = useState(() => load(store, missions));

  useEffect(() => {
    try { localStorage.setItem(store, JSON.stringify(done)); } catch { /* storage may be unavailable */ }
  }, [store, done]);

  const win = useCallback((id) => setDone((d) => (d.includes(id) ? d : [...d, id])), []);
  const has = (id) => done.includes(id);

  return { win, has, count: done.length, total: missions.length };
}
