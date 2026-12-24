// Pure helpers for the Lesson 13 labs (no React): subscripts, roots and a small chain-naming engine.
export const SUBS = "₀₁₂₃₄₅₆₇₈₉";
export const sb = (k) => String(k).split("").map((d) => SUBS[+d]).join("");
const ROOTS = ["", "meth", "eth", "prop", "but", "pent", "hex", "hept", "oct", "non", "dec", "undec", "dodec"];
export const rootOf = (n) => ROOTS[n];

/* ====================================================================
   Chain naming engine (simplified IUPAC) so every name shown is right.
   n carbons, orders[k] = bond between carbon k+1 and k+2,
   branches = positions (1-based, numbered left to right) of methyl groups.
   ==================================================================== */
const cmp = (a, b) => { for (let k = 0; k < Math.max(a.length, b.length); k++) { if ((a[k] ?? 99) !== (b[k] ?? 99)) return (a[k] ?? 99) - (b[k] ?? 99); } return 0; };
export function numbering(n, orders, branches = [], force) {
  const mi = orders.findIndex((o) => o > 1);
  const left = { mult: mi < 0 ? 0 : mi + 1, subs: [...branches].sort((a, b) => a - b) };
  const right = { mult: mi < 0 ? 0 : n - (mi + 1), subs: branches.map((p) => n + 1 - p).sort((a, b) => a - b) };
  let useRight;
  if (mi >= 0 && left.mult !== right.mult) useRight = right.mult < left.mult;
  else useRight = cmp(right.subs, left.subs) < 0;
  if (force !== undefined) useRight = force;
  return { useRight, left, right, chosen: useRight ? right : left };
}
export function nameChain(n, orders, branches = [], force) {
  const mi = orders.findIndex((o) => o > 1);
  const { chosen } = numbering(n, orders, branches, force);
  const root = ROOTS[n];
  const fam = mi < 0 ? "ane" : orders[mi] === 2 ? "ene" : "yne";
  const mult = ["", "", "di", "tri"][chosen.subs.length] || "";
  const subPart = chosen.subs.length ? `${chosen.subs.join(",")}-${mult}methyl` : "";
  const body = mi < 0 ? `${root}ane` : n === 2 ? `${root}${fam}` : `${root}-${chosen.mult}-${fam}`;
  return subPart + body;
}
export function condensed(n, orders, branches = []) {
  const parts = [];
  for (let i = 0; i < n; i++) {
    const left = i > 0 ? orders[i - 1] : 0, right = i < n - 1 ? orders[i] : 0;
    const br = branches.filter((p) => p === i + 1).length;
    const h = 4 - left - right - br;
    let s = "C" + (h > 0 ? "H" + (h > 1 ? sb(h) : "") : "");
    if (br) s += br > 1 ? `(CH₃)${sb(br)}` : "(CH₃)";
    parts.push(s);
    if (i < n - 1) parts.push(orders[i] === 3 ? "≡" : orders[i] === 2 ? "=" : "–");
  }
  return parts.join("");
}
export function formulaOf(n, orders, branches = []) {
  const c = n + branches.length;
  const unsat = orders.reduce((a, o) => a + (o - 1), 0);
  const h = 2 * c + 2 - 2 * unsat;
  return `C${sb(c)}H${sb(h)}`;
}

