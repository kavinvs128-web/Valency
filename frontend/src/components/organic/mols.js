// ============================================================================
// Molecule graphs for the Lesson 11 drawings. Pure data and helpers (no React).
//   mol = { atoms: [{x, y, label, el}], bonds: [{a, b, order, c?}] }
//   label === null  ->  a plain skeletal carbon (no letter drawn)
// ============================================================================
import { BL, formulaText } from "./chem.js";

const DX = BL * 0.866, DY = BL * 0.5;

export const fmt = (s) => String(s).replace(/\d/g, (d) => "₀₁₂₃₄₅₆₇₈₉"[+d]);

export function elOf(label) {
  if (!label) return "C";
  if (label.startsWith("Cl")) return "Cl";
  if (label.startsWith("Br")) return "Br";
  const c = label[0];
  return "CONSPFI".includes(c) ? c : "C";
}
const atom = (x, y, label = null) => ({ x, y, label, el: elOf(label) });

// zigzag chain; labels[i] === null is a carbon vertex
export function zig(labels, o = {}) {
  const orders = o.orders || [];
  const startHigh = !!o.startHigh;
  const atoms = labels.map((lab, i) => {
    const hi = startHigh ? i % 2 === 0 : i % 2 === 1;
    const a = atom(i * DX, hi ? 0 : DY, lab);
    a.hi = hi;
    return a;
  });
  const bonds = [];
  for (let i = 0; i < labels.length - 1; i++) bonds.push({ a: i, b: i + 1, order: orders[i] || 1 });
  Object.entries(o.br || {}).forEach(([idx, list]) => {
    const host = atoms[+idx];
    list.forEach(([label, order = 1, dx, dy], k) => {
      const up = host.hi;
      const x = host.x + (dx ?? 0);
      const y = host.y + (dy ?? (up ? -BL : BL) * (k ? -1 : 1));
      atoms.push(atom(x, y, label));
      bonds.push({ a: +idx, b: atoms.length - 1, order });
    });
  });
  return { atoms, bonds };
}

// free drawing from unit-coordinates (x, y in bond lengths)
export function graph(points, labels, bondList) {
  const atoms = points.map(([x, y], i) => atom(x * BL, y * BL, labels?.[i] ?? null));
  const bonds = bondList.map(([a, b, order = 1]) => ({ a, b, order }));
  return { atoms, bonds };
}

// regular ring (pointy top); orders[i] is the bond from vertex i to i+1
export function ring(n, labels = [], orders = []) {
  const R = BL / (2 * Math.sin(Math.PI / n));
  const atoms = [];
  for (let i = 0; i < n; i++) {
    const ang = -Math.PI / 2 + (i * 2 * Math.PI) / n;
    atoms.push(atom(R * Math.cos(ang), R * Math.sin(ang), labels[i] ?? null));
  }
  const bonds = [];
  for (let i = 0; i < n; i++) bonds.push({ a: i, b: (i + 1) % n, order: orders[i] || 1, c: [0, 0] });
  return { atoms, bonds };
}

// ---------------------------------------------------------------------------
// valence bookkeeping
// ---------------------------------------------------------------------------
const VALENCE = { C: 4, N: 3, O: 2, S: 2, Cl: 1, Br: 1, F: 1, I: 1 };

export function degreeSum(mol, i) {
  let s = 0;
  mol.bonds.forEach((b) => { if (b.a === i || b.b === i) s += b.order; });
  return s;
}
export function neighbours(mol, i) {
  const out = [];
  mol.bonds.forEach((b) => { if (b.a === i) out.push(b.b); else if (b.b === i) out.push(b.a); });
  return out;
}
export function hCount(mol, i) {
  const a = mol.atoms[i];
  if (a.label && /H/.test(a.label.replace(/Cl|Br/g, ""))) return 0;   // label already carries its hydrogens (OH, NH2)
  if (a.label && a.el !== "C" && a.label.length > 1 && /\d/.test(a.label)) return 0;   // NO2 and similar groups are complete
  return Math.max(0, (VALENCE[a.el] ?? 0) - degreeSum(mol, i));
}
// number of sigma bonds around carbon i = heavy neighbours + hydrogens
export function sigmaCount(mol, i) { return neighbours(mol, i).length + hCount(mol, i); }
export function hybridOf(mol, i) {
  const s = sigmaCount(mol, i);
  return s === 4 ? "sp³" : s === 3 ? "sp²" : "sp";
}
export function graphFormula(mol) {
  const f = { C: 0, H: 0, O: 0, N: 0, Cl: 0, Br: 0 };
  mol.atoms.forEach((a, i) => {
    f[a.el] = (f[a.el] || 0) + 1;
    if (a.label && /H/.test(a.label.replace(/Cl|Br/g, ""))) {
      const m = a.label.match(/H(\d)?/);
      f.H += m && m[1] ? +m[1] : 1;
    } else if (a.el === "C" || a.el === "O" || a.el === "N") f.H += hCount(mol, i);
  });
  return formulaText(f);
}

// ---------------------------------------------------------------------------
// a library of named molecules, drawn once, used by many activities
// ---------------------------------------------------------------------------
const lin = (labels, orders) => graph(labels.map((_, i) => [i, 0]), labels, labels.slice(1).map((_, i) => [i, i + 1, orders[i] || 1]));

export const MOL = {
  // classification
  butane: { name: "butane", ...zig([null, null, null, null]) },
  butene: { name: "but-1-ene", ...zig([null, null, null, null], { orders: [2, 1, 1] }) },
  isobutane: { name: "2-methylpropane", ...zig([null, null, null], { br: { 1: [[null]] } }) },
  cyclohexane: { name: "cyclohexane", ...ring(6) },
  benzene: { name: "benzene", ...ring(6, [], [2, 1, 2, 1, 2, 1]) },
  pyridine: { name: "pyridine", ...ring(6, ["N"], [2, 1, 2, 1, 2, 1]) },
  furan: { name: "furan", ...ring(5, ["O"], [1, 2, 1, 2, 1]) },
  // functional-group examples (drawn with every carbon shown)
  ethene: { name: "ethene", ...zig([null, null], { orders: [2] }) },
  ethyne: { name: "ethyne", ...lin([null, null], [3]) },
  chloromethane: { name: "chloromethane", ...zig([null, "Cl"]) },
  methanol: { name: "methanol", ...zig([null, "OH"]) },
  methoxymethane: { name: "methoxymethane", ...zig([null, "O", null]) },
  ethanal: { name: "ethanal", ...zig([null, null, "O"], { orders: [1, 2] }) },
  propanone: { name: "propanone", ...zig([null, null, null], { br: { 1: [["O", 2]] } }) },
  ethanoicAcid: { name: "ethanoic acid", ...zig([null, null, "OH"], { br: { 1: [["O", 2]] } }) },
  methylEthanoate: { name: "methyl ethanoate", ...zig([null, null, "O", null], { br: { 1: [["O", 2]] } }) },
  methanamine: { name: "methanamine", ...zig([null, "NH2"]) },
  ethanamide: { name: "ethanamide", ...zig([null, null, "NH2"], { br: { 1: [["O", 2]] } }) },
  ethanenitrile: { name: "ethanenitrile", ...lin([null, null, "N"], [1, 3]) },
  nitromethane: { name: "nitromethane", ...zig([null, "NO2"]) },
  // hybridisation taps
  propene: { name: "propene", ...zig([null, null, null], { orders: [1, 2] }) },
  propyne: { name: "propyne", ...graph([[0, 0], [0.866, 0.5], [1.866, 0.5]], [], [[0, 1, 1], [1, 2, 3]]) },
  // solved-example molecules
  ethanol: { name: "ethanol", ...zig([null, null, "OH"]) },
  propan2ol: { name: "propan-2-ol", ...zig([null, null, null], { br: { 1: [["OH"]] } }) },
};

// ---------------------------------------------------------------------------
// the 13 functional-group cards
// ---------------------------------------------------------------------------
export const GROUPS = [
  { id: "alkene", cls: "Alkene", fg: "C=C", mol: "ethene", hl: [0, 1], end: "-ene", ex: "CH₂=CH₂, ethene", clue: "A double bond between two carbons. It is the reactive spot." },
  { id: "alkyne", cls: "Alkyne", fg: "C≡C", mol: "ethyne", hl: [0, 1], end: "-yne", ex: "HC≡CH, ethyne", clue: "A triple bond between two carbons. The carbons sit in a straight line." },
  { id: "halo", cls: "Halo compound", fg: "–X", mol: "chloromethane", hl: [1], end: "chloro- / bromo-", ex: "CH₃Cl, chloromethane", clue: "A halogen (F, Cl, Br, I) replaces a hydrogen. It is named as a prefix." },
  { id: "alcohol", cls: "Alcohol", fg: "–OH", mol: "methanol", hl: [1], end: "-ol", ex: "CH₃OH, methanol", clue: "An OH group on a carbon that has only single bonds." },
  { id: "ether", cls: "Ether", fg: "–O–", mol: "methoxymethane", hl: [1], end: "alkoxy-alkane", ex: "CH₃OCH₃, methoxymethane", clue: "An oxygen sitting between two carbon groups." },
  { id: "aldehyde", cls: "Aldehyde", fg: "–CHO", mol: "ethanal", hl: [1, 2], end: "-al", ex: "CH₃CHO, ethanal", clue: "C=O at the end of the chain, so the carbon also holds an H." },
  { id: "ketone", cls: "Ketone", fg: ">C=O", mol: "propanone", hl: [1, 3], end: "-one", ex: "CH₃COCH₃, propanone", clue: "C=O in the middle of the chain, between two carbons." },
  { id: "acid", cls: "Carboxylic acid", fg: "–COOH", mol: "ethanoicAcid", hl: [1, 2, 3], end: "-oic acid", ex: "CH₃COOH, ethanoic acid", clue: "A carbon with both a C=O and an OH on it." },
  { id: "ester", cls: "Ester", fg: "–COO–", mol: "methylEthanoate", hl: [1, 2, 4], end: "-oate", ex: "CH₃COOCH₃, methyl ethanoate", clue: "Like an acid, but the OH hydrogen is replaced by a carbon group." },
  { id: "amine", cls: "Amine", fg: "–NH₂", mol: "methanamine", hl: [1], end: "-amine", ex: "CH₃NH₂, methanamine", clue: "Nitrogen with hydrogens, attached to carbon by single bonds." },
  { id: "amide", cls: "Amide", fg: "–CONH₂", mol: "ethanamide", hl: [1, 2, 3], end: "-amide", ex: "CH₃CONH₂, ethanamide", clue: "A C=O carbon that is also joined to an NH₂." },
  { id: "nitrile", cls: "Nitrile", fg: "–C≡N", mol: "ethanenitrile", hl: [1, 2], end: "-nitrile", ex: "CH₃CN, ethanenitrile", clue: "A carbon triple-bonded to nitrogen." },
  { id: "nitro", cls: "Nitro compound", fg: "–NO₂", mol: "nitromethane", hl: [1], end: "nitro-", ex: "CH₃NO₂, nitromethane", clue: "A nitrogen carrying two oxygens, joined to carbon through the nitrogen." },
];

// ---------------------------------------------------------------------------
// classification tree molecules
// ---------------------------------------------------------------------------
export const ZOO = [
  { id: "butane", mol: "butane", name: "Butane", open: true, unsat: false },
  { id: "butene", mol: "butene", name: "But-1-ene", open: true, unsat: true },
  { id: "isobutane", mol: "isobutane", name: "2-Methylpropane", open: true, unsat: false },
  { id: "cyclohexane", mol: "cyclohexane", name: "Cyclohexane", open: false, hetero: false, aromatic: false },
  { id: "benzene", mol: "benzene", name: "Benzene", open: false, hetero: false, aromatic: true },
  { id: "pyridine", mol: "pyridine", name: "Pyridine", open: false, hetero: true, aromatic: true },
  { id: "furan", mol: "furan", name: "Furan", open: false, hetero: true, aromatic: true },
];

// ---------------------------------------------------------------------------
// isomer pools. Every candidate is a drawing; "key" says which real compound it is.
// Some drawings are the SAME compound drawn bent or turned: rotating a drawing never makes a new isomer.
// ---------------------------------------------------------------------------
const T4 = [null, null, null, null];
const Y3 = (c) => c; // readability helper
export const ISOMER_SETS = [
  {
    id: "c4h10", formula: "C₄H₁₀", targetKeys: ["butane", "isobutane"],
    names: { butane: "butane", isobutane: "2-methylpropane" },
    cands: [
      { id: "a", key: "butane", ...zig(T4) },
      { id: "b", key: "butane", ...graph([[0, 0], [1, 0], [1, 1], [0, 1]], [], [[0, 1], [1, 2], [2, 3]]) },
      { id: "c", key: "isobutane", ...graph([[0, 0], [-0.866, 0.5], [0.866, 0.5], [0, -1]], [], [[0, 1], [0, 2], [0, 3]]) },
      { id: "d", key: "butane", ...graph([[0, 0], [1, 0], [2, 0], [3, 0]], [], [[0, 1], [1, 2], [2, 3]]) },
      { id: "e", key: "isobutane", ...graph([[0, 0], [1, 0], [2, 0], [1, -1]], [], [[0, 1], [1, 2], [1, 3]]) },
      { id: "f", key: "pentane", ...zig([null, null, null, null, null]) },
      { id: "g", key: "butene", ...zig(T4, { orders: [1, 2, 1] }) },
    ],
  },
  {
    id: "c5h12", formula: "C₅H₁₂", targetKeys: ["pentane", "isopentane", "neopentane"],
    names: { pentane: "pentane", isopentane: "2-methylbutane", neopentane: "2,2-dimethylpropane" },
    cands: [
      { id: "a", key: "pentane", ...zig([null, null, null, null, null]) },
      { id: "b", key: "isopentane", ...zig(T4, { br: { 1: [[null]] } }) },
      { id: "c", key: "neopentane", ...graph([[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]], [], [[0, 1], [0, 2], [0, 3], [0, 4]]) },
      { id: "d", key: "pentane", ...graph([[0, 0], [1, 0], [1, 1], [0, 1], [-1, 1]], [], [[0, 1], [1, 2], [2, 3], [3, 4]]) },
      { id: "e", key: "isopentane", ...graph([[0, 0], [1, 0], [2, 0], [3, 0], [1, 1]], [], [[0, 1], [1, 2], [2, 3], [1, 4]]) },
      { id: "f", key: "hexane", ...zig([null, null, null, null, null, null]) },
    ],
  },
  {
    id: "c2h6o", formula: "C₂H₆O", targetKeys: ["ethanol", "methoxymethane"],
    names: { ethanol: "ethanol", methoxymethane: "methoxymethane" },
    cands: [
      { id: "a", key: "ethanol", ...zig([null, null, "OH"]) },
      { id: "b", key: "methoxymethane", ...zig([null, "O", null]) },
      { id: "c", key: "ethanol", ...graph([[0, 0], [0.866, 0.5], [0.866, 1.5]], [null, null, "OH"], [[0, 1], [1, 2]]) },
      { id: "d", key: "ethanal", ...zig([null, null, "O"], { orders: [1, 2] }) },
      { id: "e", key: "methoxymethane", ...graph([[0, 0], [1, 0], [1, 1]], [null, "O", null], [[0, 1], [1, 2]]) },
    ],
  },
  {
    id: "c3h8o", formula: "C₃H₈O", targetKeys: ["propan1ol", "propan2ol", "methoxyethane"],
    names: { propan1ol: "propan-1-ol", propan2ol: "propan-2-ol", methoxyethane: "methoxyethane" },
    cands: [
      { id: "a", key: "propan1ol", ...zig([null, null, null, "OH"]) },
      { id: "b", key: "propan2ol", ...zig([null, null, null], { br: { 1: [["OH"]] } }) },
      { id: "c", key: "methoxyethane", ...zig([null, null, "O", null]) },
      { id: "d", key: "propan1ol", ...graph([[0, 0], [1, 0], [1, 1], [0, 1]], [null, null, null, "OH"], [[0, 1], [1, 2], [2, 3]]) },
      { id: "e", key: "propan2ol", ...graph([[0, 0], [1, 0], [2, 0], [1, -1]], [null, null, null, "OH"], [[0, 1], [1, 2], [1, 3]]) },
      { id: "f", key: "propanone", ...zig([null, null, null], { br: { 1: [["O", 2]] } }) },
    ],
  },
];
void Y3;

export const SET_FORMULAS = {
  butane: "C₄H₁₀", isobutane: "C₄H₁₀", pentane: "C₅H₁₂", isopentane: "C₅H₁₂", neopentane: "C₅H₁₂", hexane: "C₆H₁₄",
  butene: "C₄H₈", ethanol: "C₂H₆O", methoxymethane: "C₂H₆O", ethanal: "C₂H₄O", propan1ol: "C₃H₈O", propan2ol: "C₃H₈O",
  methoxyethane: "C₃H₈O", propanone: "C₃H₆O",
};

// how two real isomers relate (keys sorted alphabetically)
export const RELATION = {
  "butane|isobutane": "chain isomers (a straight skeleton against a branched one)",
  "isopentane|pentane": "chain isomers", "neopentane|pentane": "chain isomers", "isopentane|neopentane": "chain isomers",
  "ethanol|methoxymethane": "functional isomers (alcohol against ether)",
  "propan1ol|propan2ol": "position isomers (the –OH sits on a different carbon)",
  "methoxyethane|propan1ol": "functional isomers (ether against alcohol)",
  "methoxyethane|propan2ol": "functional isomers (ether against alcohol)",
};

// pairs for the "twin spotter"
export const PAIRS = [
  { a: { name: "butane", mol: zig(T4) }, b: { name: "2-methylpropane", mol: zig([null, null, null], { br: { 1: [[null]] } }) }, type: "chain", f: "C₄H₁₀", why: "Same atoms, but the carbon skeleton is a straight chain in one and branched in the other." },
  { a: { name: "propan-1-ol", mol: zig([null, null, null, "OH"]) }, b: { name: "propan-2-ol", mol: zig([null, null, null], { br: { 1: [["OH"]] } }) }, type: "position", f: "C₃H₈O", why: "Same skeleton and the same –OH group, but it sits on carbon 1 in one and on carbon 2 in the other." },
  { a: { name: "ethanol", mol: zig([null, null, "OH"]) }, b: { name: "methoxymethane", mol: zig([null, "O", null]) }, type: "functional", f: "C₂H₆O", why: "One is an alcohol (–OH) and the other is an ether (–O–): different functional groups." },
  { a: { name: "ethoxyethane", mol: zig([null, null, "O", null, null]) }, b: { name: "methoxypropane", mol: zig([null, "O", null, null, null]) }, type: "metamerism", f: "C₄H₁₀O", why: "Both are ethers, but the carbon groups on the two sides of the oxygen differ: 2 + 2 carbons against 1 + 3." },
  { a: { name: "propanone (keto form)", mol: zig([null, null, null], { br: { 1: [["O", 2]] } }) }, b: { name: "prop-1-en-2-ol (enol form)", mol: zig([null, null, null], { orders: [2, 1], br: { 1: [["OH"]] } }) }, type: "tautomerism", f: "C₃H₆O", why: "The two forms switch into each other: one hydrogen moves and the double bond changes place (C=O ⇌ C=C–OH)." },
  { a: { name: "pentane", mol: zig([null, null, null, null, null]) }, b: { name: "2-methylbutane", mol: zig(T4, { br: { 1: [[null]] } }) }, type: "chain", f: "C₅H₁₂", why: "A straight five-carbon chain against a four-carbon chain with a methyl branch." },
  { a: { name: "but-1-ene", mol: zig(T4, { orders: [2, 1, 1] }) }, b: { name: "but-2-ene", mol: zig(T4, { orders: [1, 2, 1] }) }, type: "position", f: "C₄H₈", why: "Same skeleton and the same C=C group, but the double bond sits between different carbons." },
  { a: { name: "propanal", mol: zig([null, null, null, "O"], { orders: [1, 1, 2] }) }, b: { name: "propanone", mol: zig([null, null, null], { br: { 1: [["O", 2]] } }) }, type: "functional", f: "C₃H₆O", why: "An aldehyde (–CHO) and a ketone (>C=O) with the same formula." },
  { a: { name: "butane", mol: zig(T4) }, b: { name: "but-1-ene", mol: zig(T4, { orders: [2, 1, 1] }) }, type: "none", f: "C₄H₁₀ and C₄H₈", why: "Different molecular formulas, so they are not isomers at all." },
];
