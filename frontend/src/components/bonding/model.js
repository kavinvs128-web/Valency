// Small chemistry models behind the Chemical Bonding widgets (no React here).
export { spread } from "../equilibrium/model.js";
import { EN } from "../../data/bondingData.js";

export const VALENCE = { H: 1, He: 2, Li: 1, Be: 2, B: 3, C: 4, N: 5, O: 6, F: 7, Ne: 8, Na: 1, Mg: 2, Al: 3, Si: 4, P: 5, S: 6, Cl: 7, Ar: 8, K: 1, Ca: 2, Br: 7, Xe: 8 };

/* ---------- Lewis structures ---------- */

// atoms: s = symbol, x/y = position (300 × 200 box), lp1 = lone pairs after the terminal atoms are completed, lp = final lone pairs.
// bonds: [a, b, order in the skeleton, final order]. center = index of the central atom.
export const LEWIS = [
  { id: "h2o", f: "H₂O", charge: 0, center: 0, atoms: [{ s: "O", x: 150, y: 80, lp1: 0, lp: 2 }, { s: "H", x: 80, y: 140, lp1: 0, lp: 0 }, { s: "H", x: 220, y: 140, lp1: 0, lp: 0 }], bonds: [[0, 1, 1, 1], [0, 2, 1, 1]], note: "Hydrogen needs only two electrons, so nothing is added to the H atoms. Oxygen takes the rest." },
  { id: "nh3", f: "NH₃", charge: 0, center: 0, atoms: [{ s: "N", x: 150, y: 80, lp1: 0, lp: 1 }, { s: "H", x: 70, y: 150, lp1: 0, lp: 0 }, { s: "H", x: 150, y: 170, lp1: 0, lp: 0 }, { s: "H", x: 230, y: 150, lp1: 0, lp: 0 }], bonds: [[0, 1, 1, 1], [0, 2, 1, 1], [0, 3, 1, 1]], note: "The three N–H bonds use six electrons; the last two form a lone pair on nitrogen." },
  { id: "ch4", f: "CH₄", charge: 0, center: 0, atoms: [{ s: "C", x: 150, y: 100, lp1: 0, lp: 0 }, { s: "H", x: 150, y: 28, lp1: 0, lp: 0 }, { s: "H", x: 150, y: 172, lp1: 0, lp: 0 }, { s: "H", x: 72, y: 100, lp1: 0, lp: 0 }, { s: "H", x: 228, y: 100, lp1: 0, lp: 0 }], bonds: [[0, 1, 1, 1], [0, 2, 1, 1], [0, 3, 1, 1], [0, 4, 1, 1]], note: "All eight electrons are used in the four C–H bonds, so no lone pairs are left." },
  { id: "co2", f: "CO₂", charge: 0, center: 1, atoms: [{ s: "O", x: 62, y: 100, lp1: 3, lp: 2 }, { s: "C", x: 150, y: 100, lp1: 0, lp: 0 }, { s: "O", x: 238, y: 100, lp1: 3, lp: 2 }], bonds: [[0, 1, 1, 2], [1, 2, 1, 2]], note: "Carbon has only four electrons around it after step 3, so each oxygen shares one lone pair to make a double bond." },
  { id: "n2", f: "N₂", charge: 0, center: 0, atoms: [{ s: "N", x: 98, y: 100, lp1: 2, lp: 1 }, { s: "N", x: 202, y: 100, lp1: 2, lp: 1 }], bonds: [[0, 1, 1, 3]], note: "Each nitrogen has only six electrons around it after step 3, so two more pairs are shared: a triple bond." },
  { id: "nh4", f: "NH₄⁺", charge: 1, center: 0, atoms: [{ s: "N", x: 150, y: 100, lp1: 0, lp: 0 }, { s: "H", x: 150, y: 28, lp1: 0, lp: 0 }, { s: "H", x: 150, y: 172, lp1: 0, lp: 0 }, { s: "H", x: 72, y: 100, lp1: 0, lp: 0 }, { s: "H", x: 228, y: 100, lp1: 0, lp: 0 }], bonds: [[0, 1, 1, 1], [0, 2, 1, 1], [0, 3, 1, 1], [0, 4, 1, 1]], note: "One electron is taken away for the positive charge. Four N–H bonds use all eight; one of them is a coordinate bond." },
  { id: "co3", f: "CO₃²⁻", charge: -2, center: 0, atoms: [{ s: "C", x: 150, y: 100, lp1: 0, lp: 0 }, { s: "O", x: 150, y: 28, lp1: 3, lp: 2 }, { s: "O", x: 88, y: 140, lp1: 3, lp: 3 }, { s: "O", x: 212, y: 140, lp1: 3, lp: 3 }], bonds: [[0, 1, 1, 2], [0, 2, 1, 1], [0, 3, 1, 1]], note: "Carbon is one pair short, so one oxygen forms a double bond. Which oxygen is arbitrary: see the resonance section." },
  { id: "bf3", f: "BF₃", charge: 0, center: 0, atoms: [{ s: "B", x: 150, y: 100, lp1: 0, lp: 0 }, { s: "F", x: 150, y: 28, lp1: 3, lp: 3 }, { s: "F", x: 88, y: 140, lp1: 3, lp: 3 }, { s: "F", x: 212, y: 140, lp1: 3, lp: 3 }], bonds: [[0, 1, 1, 1], [0, 2, 1, 1], [0, 3, 1, 1]], note: "All 24 electrons are used. Boron has only six electrons around it: an incomplete octet, one of the exceptions." },
];

export const totalElectrons = (sp) => sp.atoms.reduce((n, a) => n + VALENCE[a.s], 0) - sp.charge;

// Formal charge = V − N − ½B for the final structure.
export function formalCharges(sp) {
  return sp.atoms.map((a, i) => {
    const B = 2 * sp.bonds.filter((b) => b[0] === i || b[1] === i).reduce((n, b) => n + b[3], 0);
    return VALENCE[a.s] - 2 * a.lp - B / 2;
  });
}
export const formalCharge = (V, N, B) => V - N - B / 2;

/* ---------- electronegativity ---------- */

export const enDiff = (a, b) => Math.abs(EN[a] - EN[b]);
export function bondKind(d) {
  if (d < 0.4) return { id: "non", label: "Non-polar covalent" };
  if (d <= 1.7) return { id: "pol", label: "Polar covalent" };
  return { id: "ion", label: "Largely ionic" };
}
// μ (debye) from the charge (in units of e) and the bond length in pm.
export const DEBYE_PER_E_PM = 0.04803;
export const muDebye = (q, rPm) => q * rPm * DEBYE_PER_E_PM;

/* ---------- molecular dipoles (3D vectors, centre at the origin) ---------- */

const T = [[0.943, 0, -0.333], [-0.471, 0.816, -0.333], [-0.471, -0.816, -0.333]]; // three tetrahedral corners
export const DIPOLE_MOLS = [
  { id: "co2", f: "CO₂", c: "C", outer: "O", dirs: [[1, 0, 0], [-1, 0, 0]], shape: "Linear" },
  { id: "bf3", f: "BF₃", c: "B", outer: "F", dirs: [[1, 0, 0], [-0.5, 0, 0.866], [-0.5, 0, -0.866]], shape: "Trigonal planar" },
  { id: "ch4", f: "CH₄", c: "C", outer: "H", dirs: [[0, 1, 0], ...T.map(([x, y, z]) => [x, z, y])], shape: "Tetrahedral" },
  { id: "h2o", f: "H₂O", c: "O", outer: "H", dirs: [[0.79, -0.613, 0], [-0.79, -0.613, 0]], shape: "Bent" },
  { id: "nh3", f: "NH₃", c: "N", outer: "H", dirs: T.map(([x, y, z]) => [x, z, y]), shape: "Trigonal pyramidal" },
  { id: "ch3cl", f: "CH₃Cl", c: "C", outer: ["Cl", "H", "H", "H"], dirs: [[0, 1, 0], ...T.map(([x, y, z]) => [x, z, y])], shape: "Tetrahedral, but not symmetrical" },
];

// Bond dipole vectors: they point towards the more electronegative atom, with a length that grows with ΔEN.
export function bondDipoles(m) {
  return m.dirs.map((d, i) => {
    const o = Array.isArray(m.outer) ? m.outer[i] : m.outer;
    const diff = EN[o] - EN[m.c];
    const sign = diff >= 0 ? 1 : -1;
    const mag = Math.abs(diff);
    return { dir: d, outer: o, sign, mag, vec: d.map((c) => c * sign * mag) };
  });
}
export function netDipole(m) {
  const v = [0, 0, 0];
  bondDipoles(m).forEach((b) => b.vec.forEach((c, k) => { v[k] += c; }));
  return v;
}

/* ---------- electron-domain geometries (y is up) ---------- */

export const GEOM = {
  2: [[1, 0, 0], [-1, 0, 0]],
  3: [[1, 0, 0], [-0.5, 0, 0.866], [-0.5, 0, -0.866]],
  4: [[0.943, -0.333, 0], [-0.471, -0.333, 0.816], [-0.471, -0.333, -0.816], [0, 1, 0]],
  5: [[0, 1, 0], [0, -1, 0], [1, 0, 0], [-0.5, 0, 0.866], [-0.5, 0, -0.866]],
  6: [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]],
};
// Which positions the lone pairs take, in order (equatorial first in a trigonal bipyramid, opposite sides in an octahedron).
export const LP_ORDER = { 3: [2], 4: [3, 2, 1], 5: [4, 3, 2], 6: [3, 2] };

export function domainLayout(bp, lp) {
  const n = bp + lp;
  const pos = GEOM[n];
  const lpIdx = (LP_ORDER[n] || []).slice(0, lp);
  return pos.map((v, i) => ({ v, lone: lpIdx.includes(i) }));
}

// Rotate about the vertical axis by deg, then tilt slightly towards the viewer; returns screen x, y and depth.
export function project([x, y, z], deg, tilt = 0.35) {
  const t = (deg * Math.PI) / 180;
  const x1 = x * Math.cos(t) + z * Math.sin(t);
  const z1 = -x * Math.sin(t) + z * Math.cos(t);
  return { x: x1, y: -(y * Math.cos(tilt)) + z1 * Math.sin(tilt) * 0.55, z: z1 };
}

/* ---------- orbital overlap by sampling ---------- */

// Orbital shapes as lobes: { cx, cy, rx, ry, sign }.
export function orbitalLobes(kind, cx) {
  const S = 30; // lobe offset for p orbitals
  if (kind === "s") return [{ cx, cy: 0, rx: 34, ry: 34, sign: 1 }];
  if (kind === "px") return [{ cx: cx - S, cy: 0, rx: 30, ry: 18, sign: 1 }, { cx: cx + S, cy: 0, rx: 30, ry: 18, sign: -1 }];
  if (kind === "pxr") return [{ cx: cx - S, cy: 0, rx: 30, ry: 18, sign: -1 }, { cx: cx + S, cy: 0, rx: 30, ry: 18, sign: 1 }];
  return [{ cx, cy: -S, rx: 18, ry: 30, sign: 1 }, { cx, cy: S, rx: 18, ry: 30, sign: -1 }]; // py
}
export const OVERLAPS = [
  { id: "ss", label: "s + s (H₂)", a: "s", b: "s", kind: "σ", dOpt: 40, ex: "In H₂, two 1s orbitals overlap head-on to form a σ bond." },
  { id: "sp", label: "s + p, head-on (HF)", a: "s", b: "px", kind: "σ", dOpt: 55, ex: "The s orbital meets one lobe of the p orbital along the bond axis: a σ bond." },
  { id: "pp", label: "p + p, head-on (F₂)", a: "px", b: "pxr", kind: "σ", dOpt: 70, ex: "Two p orbitals pointing at each other overlap end to end: a σ bond." },
  { id: "pi", label: "p + p, sideways (π)", a: "py", b: "py", kind: "π", dOpt: 20, ex: "Two parallel p orbitals overlap side by side: a π bond, with density above and below the axis." },
];
const inLobe = (l, x, y) => ((x - l.cx) / l.rx) ** 2 + ((y - l.cy) / l.ry) ** 2 <= 1;
// Fraction of an orbital's area that overlaps the other orbital (same-sign lobes only).
export function overlapFraction(def, d) {
  const A = orbitalLobes(def.a, -d / 2);
  const B = orbitalLobes(def.b, d / 2);
  let both = 0;
  let area = 0;
  for (let x = -160; x <= 160; x += 2) {
    for (let y = -70; y <= 70; y += 2) {
      const a = A.find((l) => inLobe(l, x, y));
      if (a) area += 1;
      const b = B.find((l) => inLobe(l, x, y));
      if (a && b && a.sign === b.sign) both += 1;
    }
  }
  return area ? both / area : 0;
}

/* ---------- molecular orbitals ---------- */

// Each level: { id, label, n: number of orbitals, anti }. Listed from lowest to highest energy.
const L = {
  s1: { id: "s1", label: "σ(1s)", n: 1, anti: false }, s1a: { id: "s1a", label: "σ*(1s)", n: 1, anti: true },
  s2: { id: "s2", label: "σ(2s)", n: 1, anti: false }, s2a: { id: "s2a", label: "σ*(2s)", n: 1, anti: true },
  p2s: { id: "p2s", label: "σ(2p)", n: 1, anti: false }, p2p: { id: "p2p", label: "π(2p)", n: 2, anti: false },
  p2pa: { id: "p2pa", label: "π*(2p)", n: 2, anti: true }, p2sa: { id: "p2sa", label: "σ*(2p)", n: 1, anti: true },
};
export const MO_ORDER = {
  H: [L.s1, L.s1a],
  NN: [L.s2, L.s2a, L.p2p, L.p2s, L.p2pa, L.p2sa], // B₂, C₂, N₂ (and CO, NO treated alike)
  OO: [L.s2, L.s2a, L.p2s, L.p2p, L.p2pa, L.p2sa], // O₂, F₂
};

export const MO_SPECIES = [
  { id: "h2", name: "H₂", e: 2, order: "H" },
  { id: "he2", name: "He₂", e: 4, order: "H" },
  { id: "li2", name: "Li₂", e: 2, order: "NN" },
  { id: "b2", name: "B₂", e: 6, order: "NN" },
  { id: "c2", name: "C₂", e: 8, order: "NN" },
  { id: "n2", name: "N₂", e: 10, order: "NN" },
  { id: "o2", name: "O₂", e: 12, order: "OO" },
  { id: "f2", name: "F₂", e: 14, order: "OO" },
  { id: "ne2", name: "Ne₂", e: 16, order: "OO" },
  { id: "co", name: "CO", e: 10, order: "NN", hetero: true },
  { id: "no", name: "NO", e: 11, order: "NN", hetero: true },
  { id: "o2p", name: "O₂⁺", e: 11, order: "OO" },
  { id: "o2m", name: "O₂⁻", e: 13, order: "OO" },
];

// Fill the levels with `e` electrons, following the Aufbau, Pauli and Hund rules.
// Returns [{ ...level, occ: [0|1|2, ...] }]
export function fillMO(order, e) {
  let left = e;
  return MO_ORDER[order].map((lv) => {
    const k = lv.n;
    const put = Math.min(left, 2 * k);
    left -= put;
    const occ = Array.from({ length: k }, (_, j) => (j < Math.min(put, k) ? 1 : 0) + (j < put - k ? 1 : 0));
    return { ...lv, occ };
  });
}
export function moStats(levels) {
  let Nb = 0, Na = 0, unpaired = 0;
  levels.forEach((lv) => {
    const n = lv.occ.reduce((a, b) => a + b, 0);
    if (lv.anti) Na += n; else Nb += n;
    unpaired += lv.occ.filter((o) => o === 1).length;
  });
  return { Nb, Na, order: (Nb - Na) / 2, unpaired, para: unpaired > 0 };
}

/* ---------- Born–Haber ---------- */
export const sum = (xs) => xs.reduce((a, b) => a + b, 0);
