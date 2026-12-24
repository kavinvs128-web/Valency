// ============================================================================
// Organic chemistry engine for the Lesson 11 page.
// Pure JavaScript, no React. Three jobs:
//   1. describe an open-chain molecule with a small "spec" object,
//   2. name it with simplified IUPAC rules (and explain the numbering),
//   3. lay it out as a skeletal drawing.
//
// spec = {
//   n:    chain length 1..8, carbons are numbered 1..n from left to right as drawn
//   bond: null | { type: 2 | 3, pos }     C(pos)=C(pos+1)  or  C(pos)≡C(pos+1)
//   grp:  null | { type: "ol" | "al" | "one" | "oic", pos }
//   subs: [ { type: "CH3" | "Cl" | "Br", pos } ]   at most two
// }
// Rules kept deliberately simple so that every name the page shows is correct:
//   - one attachment on an inside carbon, two on an end carbon;
//   - no methyl on an end carbon (it would just make the chain longer);
//   - no -OH on a carbon that is part of a double or triple bond (enols are unstable).
// ============================================================================

export const ROOTS = ["", "meth", "eth", "prop", "but", "pent", "hex", "hept", "oct", "non", "dec"];
export const SUBSCRIPT = "₀₁₂₃₄₅₆₇₈₉";
export const sub = (k) => String(k).split("").map((d) => SUBSCRIPT[+d]).join("");

const SUB_NAME = { CH3: "methyl", Cl: "chloro", Br: "bromo" };
const MULT = ["", "", "di", "tri", "tetra"];

// ---------------------------------------------------------------------------
// attachments on each carbon
// ---------------------------------------------------------------------------
function attachmentsByCarbon(spec) {
  const at = Array.from({ length: spec.n + 1 }, () => []);
  if (spec.grp) {
    const { type, pos } = spec.grp;
    if (type === "ol") at[pos].push({ kind: "OH", order: 1, slots: ["ext", "v"] });
    if (type === "one") at[pos].push({ kind: "O", order: 2, slots: ["v"] });
    if (type === "al") at[pos].push({ kind: "O", order: 2, slots: ["ext"] });
    if (type === "oic") {
      at[pos].push({ kind: "OH", order: 1, slots: ["ext"] });
      at[pos].push({ kind: "O", order: 2, slots: ["v"] });
    }
  }
  (spec.subs || []).forEach((s) => {
    at[s.pos].push({ kind: s.type, order: 1, slots: ["ext", "v"] });
  });
  return at;
}

function chainBondOrder(spec, i) {
  // bond between carbon i and i+1
  if (spec.bond && spec.bond.pos === i) return spec.bond.type;
  return 1;
}

function carbonUsed(spec, at, i) {
  let used = 0;
  if (i > 1) used += chainBondOrder(spec, i - 1);
  if (i < spec.n) used += chainBondOrder(spec, i);
  at[i].forEach((a) => { used += a.order; });
  return used;
}

// assign each attachment to a drawing slot ("ext" = continues the chain line at an end, "v" = vertical branch)
function assignSlots(spec, at) {
  const placed = Array.from({ length: spec.n + 1 }, () => []);
  for (let i = 1; i <= spec.n; i++) {
    const terminal = i === 1 || i === spec.n;
    const free = terminal ? ["ext", "v"] : ["v"];
    // restricted attachments first
    const list = [...at[i]].sort((a, b) => a.slots.length - b.slots.length);
    for (const a of list) {
      const slot = a.slots.find((s) => free.includes(s));
      if (!slot) return null;
      free.splice(free.indexOf(slot), 1);
      placed[i].push({ ...a, slot });
    }
  }
  return placed;
}

// ---------------------------------------------------------------------------
// validation
// ---------------------------------------------------------------------------
export function validate(spec) {
  const { n, bond, grp, subs = [] } = spec;
  if (!(n >= 1 && n <= 8)) return "Chain length must be 1 to 8.";
  if (bond) {
    if (n < 2) return "A double or triple bond needs at least 2 carbons.";
    if (bond.pos < 1 || bond.pos > n - 1) return "The multiple bond must sit between two carbons.";
  }
  if (grp) {
    if (grp.pos < 1 || grp.pos > n) return "That group is not on the chain.";
    if ((grp.type === "al" || grp.type === "oic") && grp.pos !== 1 && grp.pos !== n) return "-CHO and -COOH must sit at the end of the chain.";
    if (grp.type === "one" && (n < 3 || grp.pos === 1 || grp.pos === n)) return "A ketone C=O must be inside the chain (not at an end).";
    if (grp.type === "ol" && bond && (grp.pos === bond.pos || grp.pos === bond.pos + 1)) return "An -OH on a C=C carbon is an unstable enol, so it is not allowed here.";
    if ((grp.type === "al" || grp.type === "oic") && bond && (grp.pos === bond.pos || grp.pos === bond.pos + 1)) return "The end carbon of -CHO or -COOH cannot also be in a C=C.";
    if (grp.type === "one" && bond && (grp.pos === bond.pos || grp.pos === bond.pos + 1)) return "The C=O carbon cannot also be in a C=C here.";
  }
  for (const s of subs) {
    if (s.pos < 1 || s.pos > n) return "A substituent is not on the chain.";
    if (s.type === "CH3" && (s.pos === 1 || s.pos === n)) return "A methyl on an end carbon only makes the chain longer, so put it on an inside carbon.";
  }
  if (n === 1 && (subs.length > 1 || (grp && subs.length))) return "Keep the one-carbon molecules simple: one group only.";
  const at = attachmentsByCarbon(spec);
  const placed = assignSlots(spec, at);
  if (!placed) return "That carbon has no room for another group. Try a different carbon.";
  for (let i = 1; i <= n; i++) {
    if (carbonUsed(spec, at, i) > 4) return `Carbon ${i} would have more than four bonds.`;
  }
  return null;
}

// ---------------------------------------------------------------------------
// numbering and naming
// ---------------------------------------------------------------------------
function cmpArr(a, b) {
  const L = Math.max(a.length, b.length);
  for (let i = 0; i < L; i++) {
    const x = a[i] ?? Infinity, y = b[i] ?? Infinity;
    if (x !== y) return x - y;
  }
  return 0;
}

function numberingFor(spec, reverse) {
  const n = spec.n;
  const loc = (p) => (reverse ? n + 1 - p : p);
  const grp = spec.grp ? loc(spec.grp.pos) : null;
  const bond = spec.bond ? Math.min(loc(spec.bond.pos), loc(spec.bond.pos + 1)) : null;
  const subs = (spec.subs || []).map((s) => ({ type: s.type, loc: loc(s.pos) }));
  return { grp, bond, subs };
}

function alphaKey(type) { return SUB_NAME[type]; }

function compareNumbering(a, b) {
  // 1. principal group, 2. multiple bond, 3. all substituents together, 4. first cited (alphabetical)
  if ((a.grp ?? 0) !== (b.grp ?? 0)) return (a.grp ?? 0) - (b.grp ?? 0);
  if ((a.bond ?? 0) !== (b.bond ?? 0)) return (a.bond ?? 0) - (b.bond ?? 0);
  const sa = a.subs.map((s) => s.loc).sort((x, y) => x - y);
  const sb = b.subs.map((s) => s.loc).sort((x, y) => x - y);
  const c = cmpArr(sa, sb);
  if (c !== 0) return c;
  const oa = [...a.subs].sort((x, y) => alphaKey(x.type).localeCompare(alphaKey(y.type)) || x.loc - y.loc).map((s) => s.loc);
  const ob = [...b.subs].sort((x, y) => alphaKey(x.type).localeCompare(alphaKey(y.type)) || x.loc - y.loc).map((s) => s.loc);
  return cmpArr(oa, ob);
}

export function nameOf(spec, force) {
  const fwd = numberingFor(spec, false);
  const rev = numberingFor(spec, true);
  const cmp = compareNumbering(fwd, rev);
  // `force` ('fwd' | 'rev') is only used to build deliberately wrong answer options for practice questions
  const reverse = force ? force === "rev" : cmp > 0;
  const num = reverse ? rev : fwd;
  const n = spec.n;

  const features = (spec.subs || []).length + (spec.bond ? 1 : 0) + (spec.grp && (spec.grp.type === "ol" || spec.grp.type === "one") ? 1 : 0);
  const dropLocants = n <= 2 && features <= 1;

  // prefixes
  const groups = {};
  num.subs.forEach((s) => { (groups[s.type] = groups[s.type] || []).push(s.loc); });
  const prefixParts = Object.keys(groups)
    .sort((a, b) => alphaKey(a).localeCompare(alphaKey(b)))
    .map((t) => {
      const locs = groups[t].sort((x, y) => x - y);
      const word = (locs.length > 1 ? MULT[locs.length] : "") + SUB_NAME[t];
      return dropLocants ? word : `${locs.join(",")}-${word}`;
    });

  const root = ROOTS[n];
  // unsaturation
  let unsat = "an";
  if (spec.bond) {
    const stem = spec.bond.type === 2 ? "en" : "yn";
    unsat = dropLocants || n === 2 ? stem : `-${num.bond}-${stem}`;
  }
  // principal group suffix
  let suffix = "e";
  let suffixLoc = "";
  if (spec.grp) {
    const t = spec.grp.type;
    if (t === "ol") { suffix = "ol"; suffixLoc = dropLocants ? "" : `-${num.grp}-`; }
    if (t === "one") { suffix = "one"; suffixLoc = n === 3 ? "" : `-${num.grp}-`; }
    if (t === "al") suffix = "al";
    if (t === "oic") suffix = "oic acid";
  }
  // stem + suffix. The final "e" of -ane/-ene/-yne is dropped before a suffix that starts with a vowel
  // (ol, al, one, oic acid all do), e.g. ethanol, but-3-en-1-ol, but-3-enoic acid, propanone.
  const mid = spec.grp ? unsat + suffixLoc : unsat;
  const end = spec.grp ? suffix : "e";
  const parent = root + mid + end;
  const prefix = prefixParts.join("-");
  const name = prefix + parent;

  const parts = [];
  if (prefix) parts.push({ t: "prefix", s: prefix });
  parts.push({ t: "root", s: root });
  parts.push({ t: "mid", s: mid });
  parts.push({ t: "suffix", s: end });

  return { name, parts, reverse, num, dropLocants, root, parent };
}

// numbering reasons, in plain words
export function explain(spec) {
  const nm = nameOf(spec);
  const lines = [];
  lines.push({ step: 1, title: "Longest chain", text: `The parent chain has ${spec.n} carbon${spec.n > 1 ? "s" : ""}, so the word root is "${nm.root}".` });
  const bits = [];
  if (spec.bond) bits.push(spec.bond.type === 2 ? "a C=C double bond (ending -ene)" : "a C≡C triple bond (ending -yne)");
  else bits.push("only single C–C bonds (ending -ane)");
  if (spec.grp) {
    const label = { ol: "an –OH alcohol (suffix -ol)", al: "an –CHO aldehyde (suffix -al)", one: "a C=O ketone (suffix -one)", oic: "a –COOH acid (suffix -oic acid)" }[spec.grp.type];
    bits.push(label);
  }
  lines.push({ step: 2, title: "What is it called", text: `The chain has ${bits.join(" and ")}.` });
  const fwd = numberingFor(spec, false), rev = numberingFor(spec, true);
  const desc = (nb) => {
    const p = [];
    if (nb.grp != null) p.push(`group at C${nb.grp}`);
    if (nb.bond != null) p.push(`multiple bond at C${nb.bond}`);
    if (nb.subs.length) p.push(`substituents at ${nb.subs.map((s) => s.loc).sort((a, b) => a - b).join(",")}`);
    return p.length ? p.join(", ") : "nothing to compare";
  };
  const same = compareNumbering(fwd, rev) === 0;
  if (!spec.grp && !spec.bond && !(spec.subs || []).length) {
    lines.push({ step: 3, title: "Number the carbons", text: "Nothing is attached, so either end gives the same numbers." });
  } else if (same) {
    lines.push({ step: 3, title: "Number the carbons", text: `Both directions give the same numbers (${desc(fwd)}), so we keep left to right.` });
  } else {
    lines.push({
      step: 3,
      title: "Number the carbons",
      text: `Left to right gives: ${desc(fwd)}. Right to left gives: ${desc(rev)}. We choose the direction with the lowest number for the main group first, then the multiple bond, then the substituents. ${nm.reverse ? "That is right to left here." : "That is left to right here."}`,
    });
  }
  const subs = nm.num.subs;
  if (subs.length) {
    const order = Object.keys(subs.reduce((o, s) => ({ ...o, [s.type]: 1 }), {})).sort((a, b) => alphaKey(a).localeCompare(alphaKey(b)));
    lines.push({ step: 4, title: "Prefixes in alphabetical order", text: `Substituents: ${order.map((t) => SUB_NAME[t]).join(", ")}. Use di-, tri- for repeats and write the carbon numbers before each name.` });
  } else {
    lines.push({ step: 4, title: "Prefixes", text: "There are no substituents, so no prefixes are needed." });
  }
  lines.push({ step: 5, title: "Put it together", text: `${nm.name}` });
  return lines;
}

// ---------------------------------------------------------------------------
// molecular formula
// ---------------------------------------------------------------------------
export function formulaOf(spec) {
  const at = attachmentsByCarbon(spec);
  let C = spec.n, H = 0, O = 0, Cl = 0, Br = 0;
  for (let i = 1; i <= spec.n; i++) {
    H += 4 - carbonUsed(spec, at, i);
    at[i].forEach((a) => {
      if (a.kind === "OH") { O += 1; H += 1; }
      if (a.kind === "O") O += 1;
      if (a.kind === "CH3") { C += 1; H += 3; }
      if (a.kind === "Cl") Cl += 1;
      if (a.kind === "Br") Br += 1;
    });
  }
  return { C, H, O, Cl, Br, text: formulaText({ C, H, O, Cl, Br }) };
}
export function formulaText(f) {
  let s = "C" + (f.C > 1 ? sub(f.C) : "");
  if (f.H) s += "H" + (f.H > 1 ? sub(f.H) : "");
  if (f.Br) s += "Br" + (f.Br > 1 ? sub(f.Br) : "");
  if (f.Cl) s += "Cl" + (f.Cl > 1 ? sub(f.Cl) : "");
  if (f.N) s += "N" + (f.N > 1 ? sub(f.N) : "");
  if (f.O) s += "O" + (f.O > 1 ? sub(f.O) : "");
  return s;
}

// ---------------------------------------------------------------------------
// layout: skeletal drawing of a spec
// ---------------------------------------------------------------------------
export const BL = 62;               // bond length in drawing units
const DX = BL * 0.866, DY = BL * 0.5;

export function layoutSpec(spec) {
  const at = attachmentsByCarbon(spec);
  const placed = assignSlots(spec, at);
  if (!placed) return null;
  const atoms = [], bonds = [];
  const cy = (i) => (i % 2 === 1 ? DY : 0);           // odd carbons low, even high
  const cIdx = {};
  for (let i = 1; i <= spec.n; i++) {
    cIdx[i] = atoms.length;
    atoms.push({ x: (i - 1) * DX, y: cy(i), label: null, el: "C", chain: i });
  }
  for (let i = 1; i < spec.n; i++) bonds.push({ a: cIdx[i], b: cIdx[i + 1], order: chainBondOrder(spec, i) });
  for (let i = 1; i <= spec.n; i++) {
    const up = i % 2 === 0;                          // even carbon is a "peak": branch goes up
    placed[i].forEach((a) => {
      let x, y;
      if (a.slot === "v") { x = (i - 1) * DX; y = cy(i) + (up ? -BL : BL); }
      else if (i === 1) { x = -DX; y = cy(0); }
      else { x = i * DX; y = cy(i + 1); }
      const label = a.kind === "CH3" ? null : a.kind;
      const idx = atoms.length;
      atoms.push({ x, y, label, el: a.kind === "CH3" ? "C" : a.kind.replace("OH", "O"), sub: true, kind: a.kind });
      bonds.push({ a: cIdx[i], b: idx, order: a.order });
    });
  }
  return { atoms, bonds };
}

export function specKey(spec) {
  return JSON.stringify({ n: spec.n, bond: spec.bond, grp: spec.grp, subs: [...(spec.subs || [])].sort((a, b) => a.pos - b.pos || a.type.localeCompare(b.type)) });
}

// all valid single-feature specs for a given chain length (used to make quiz questions)
export function randomSpec(rnd) {
  for (let tries = 0; tries < 400; tries++) {
    const n = 3 + Math.floor(rnd() * 5);              // 3..7
    const spec = { n, bond: null, grp: null, subs: [] };
    const r = rnd();
    if (r < 0.28) spec.bond = { type: rnd() < 0.7 ? 2 : 3, pos: 1 + Math.floor(rnd() * (n - 1)) };
    const g = rnd();
    if (g < 0.22) spec.grp = { type: "ol", pos: 1 + Math.floor(rnd() * n) };
    else if (g < 0.34) spec.grp = { type: "one", pos: 2 + Math.floor(rnd() * (n - 2)) };
    else if (g < 0.44) spec.grp = { type: "al", pos: rnd() < 0.5 ? 1 : n };
    else if (g < 0.54) spec.grp = { type: "oic", pos: rnd() < 0.5 ? 1 : n };
    const ns = rnd() < 0.55 ? 1 : (rnd() < 0.5 ? 2 : 0);
    for (let k = 0; k < ns; k++) {
      const type = ["CH3", "CH3", "Cl", "Br"][Math.floor(rnd() * 4)];
      const pos = type === "CH3" ? 2 + Math.floor(rnd() * (n - 2)) : 1 + Math.floor(rnd() * n);
      spec.subs.push({ type, pos });
    }
    if (validate(spec)) continue;
    if (!spec.bond && !spec.grp && spec.subs.length === 0) continue;
    return spec;
  }
  return { n: 4, bond: null, grp: null, subs: [{ type: "CH3", pos: 2 }] };
}
