// Pure data and helpers for the Lesson 14 labs (no React).

export const HAL = {
  F: { prefix: "fluoro", name: "fluorine", len: 139, bond: 452, en: 3.98, dip: "1.85", bp: -78 },
  Cl: { prefix: "chloro", name: "chlorine", len: 178, bond: 351, en: 3.16, dip: "1.86", bp: -24 },
  Br: { prefix: "bromo", name: "bromine", len: 193, bond: 293, en: 2.96, dip: "1.83", bp: 4 },
  I: { prefix: "iodo", name: "iodine", len: 214, bond: 234, en: 2.66, dip: "1.64", bp: 42 },
};

const SUBS = "₀₁₂₃₄₅₆₇₈₉";
export const sb = (k) => String(k).split("").map((d) => SUBS[+d]).join("");
const ROOTS = ["", "meth", "eth", "prop", "but", "pent", "hex"];
export const rootOf = (n) => ROOTS[n];

/* ---------- molecule layouts: { atoms: [{x, y, e, t}], bonds: [[a, b, order]] } ---------- */

// A zig-zag carbon chain. subs: { carbonIndex(0-based): ["Cl", "CH₃", ...] }.
export function chainMol(n, subs = {}, orders = []) {
  const atoms = [], bonds = [];
  for (let i = 0; i < n; i++) {
    const h = 4 - (i > 0 ? orders[i - 1] || 1 : 0) - (i < n - 1 ? orders[i] || 1 : 0) - (subs[i]?.length || 0);
    atoms.push({ x: i * 74, y: n === 1 ? 0 : i % 2 ? 0 : 36, e: "C", t: "C" + (h > 0 ? "H" + (h > 1 ? sb(h) : "") : "") });
    if (i) bonds.push([i - 1, i, orders[i - 1] || 1]);
  }
  Object.entries(subs).forEach(([key, list]) => {
    const i = +key, host = atoms[i];
    const dir = n === 1 || i % 2 === 0 ? 1 : -1;      // point away from the chain
    const spots = list.length === 1 ? [[0, 68]] : list.length === 2 ? [[-34, 62], [34, 62]] : [[-60, 40], [0, 70], [60, 40]];
    list.forEach((t, k) => {
      const [dx, dy] = spots[k];
      atoms.push({ x: host.x + dx, y: host.y + dy * dir, e: t.startsWith("CH") ? "C" : t, t });
      bonds.push([i, atoms.length - 1, 1]);
    });
  });
  return { atoms, bonds };
}

// A benzene ring. subs: { position 1..6: label }. Position 1 is at the top.
export function ringMol(subs = {}, R = 62) {
  const atoms = [], bonds = [];
  for (let k = 0; k < 6; k++) {
    const a = (-90 + 60 * k) * (Math.PI / 180);
    atoms.push({ x: Math.cos(a) * R, y: Math.sin(a) * R, e: "C", t: "" });
  }
  for (let k = 0; k < 6; k++) bonds.push([k, (k + 1) % 6, k % 2 ? 1 : 2]);
  Object.entries(subs).forEach(([pos, t]) => {
    const k = +pos - 1, a = (-90 + 60 * k) * (Math.PI / 180);
    const e = t.startsWith("NO") ? "N" : t.startsWith("Mg") ? "Mg" : t.startsWith("C") && t !== "Cl" ? "C" : t;
    atoms.push({ x: Math.cos(a) * (R + 66), y: Math.sin(a) * (R + 66), e, t });
    bonds.push([k, atoms.length - 1, 1]);
  });
  return { atoms, bonds };
}

/* ---------- IUPAC names for halo (and methyl) substituted chains ----------
   n = carbons in the parent chain, subs = [{ pos: 1..n, t: "F"|"Cl"|"Br"|"I"|"methyl" }] */
const MULT = ["", "", "di", "tri", "tetra", "penta", "hexa"];
const word = (t) => (t === "methyl" ? "methyl" : HAL[t].prefix);
const compare = (a, b) => { for (let k = 0; k < a.length; k++) if (a[k] !== b[k]) return a[k] - b[k]; return 0; };

export function nameHalo(n, subs) {
  if (!subs.length) return { name: `${ROOTS[n]}ane`, flipped: false };
  const view = (flip) => {
    const list = subs.map((s) => ({ t: s.t, pos: flip ? n + 1 - s.pos : s.pos }));
    const all = list.map((s) => s.pos).sort((a, b) => a - b);
    // tie-break: locants read in alphabetical order of the substituent names
    const alpha = [...list].sort((a, b) => word(a.t).localeCompare(word(b.t)) || a.pos - b.pos).map((s) => s.pos);
    return { list, all, alpha };
  };
  const L = view(false), R = view(true);
  const d = compare(R.all, L.all) || compare(R.alpha, L.alpha);
  const best = d < 0 ? R : L;
  const groups = {};
  best.list.forEach((s) => { (groups[s.t] = groups[s.t] || []).push(s.pos); });
  const omit = subs.length === 1 && n <= 2;
  const parts = Object.keys(groups).sort((a, b) => word(a).localeCompare(word(b))).map((t) => {
    const p = groups[t].sort((a, b) => a - b);
    return `${omit ? "" : p.join(",") + "-"}${MULT[p.length]}${word(t)}`;
  });
  return { name: parts.join("-") + `${ROOTS[n]}ane`, flipped: d < 0 };
}

// class of the carbon that carries a group, in a chain of n carbons with methyl branches
export function classOf(n, pos, methyls = []) {
  if (n === 1) return "methyl";
  const nb = (pos > 1 ? 1 : 0) + (pos < n ? 1 : 0) + methyls.filter((p) => p === pos).length;
  return ["methyl", "primary (1°)", "secondary (2°)", "tertiary (3°)"][nb];
}
