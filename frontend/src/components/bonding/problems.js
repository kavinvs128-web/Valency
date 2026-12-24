// Random numerical problems for the practice arena.
const rnd = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
const r2 = (x) => Math.round(x * 100) / 100;
const pick = (list) => list[rnd(0, list.length - 1)];

const MAKERS = [
  () => { const [f, ans, parts] = pick([["CO₂", 16, "C: 4, 2 × O: 12"], ["NH₃", 8, "N: 5, 3 × H: 3"], ["H₂O", 8, "O: 6, 2 × H: 2"], ["NO₃⁻", 24, "N: 5, 3 × O: 18, plus 1 for the charge"], ["SO₄²⁻", 32, "S: 6, 4 × O: 24, plus 2 for the charge"], ["NH₄⁺", 8, "N: 5, 4 × H: 4, minus 1 for the charge"], ["CO₃²⁻", 24, "C: 4, 3 × O: 18, plus 2 for the charge"], ["PCl₃", 26, "P: 5, 3 × Cl: 21"], ["HCN", 10, "H: 1, C: 4, N: 5"]]); return { law: "Valence electrons", q: `How many valence electrons must be shown in the Lewis structure of ${f}?`, ans, unit: "electrons", hint: `Add the valence electrons of every atom (${parts}).` }; },
  () => { const V = rnd(3, 7); const N = pick([0, 2, 4, 6].filter((n) => n <= 8 - 0)); const B = pick([2, 4, 6, 8]); return { law: "Formal charge", q: `An atom has ${V} valence electrons when free. In a structure it has ${N} non-bonding electrons and ${B} bonding electrons. Find its formal charge (with sign).`, ans: V - N - B / 2, unit: "", hint: "FC = V − N − ½B" }; },
  () => { const Nb = rnd(4, 8), Na = rnd(0, Math.min(4, Nb - 2)); return { law: "Bond order (MOT)", q: `A species has ${Nb} bonding electrons and ${Na} antibonding electrons. Find its bond order.`, ans: (Nb - Na) / 2, unit: "", hint: "Bond order = (Nb − Na) ÷ 2" }; },
  () => { const q = pick([1.6, 3.2, 4.8, 6.4]); const r = pick([0.74, 0.92, 1.1, 1.27, 1.41]); return { law: "Dipole moment", q: `Charges of ${q} × 10⁻²⁰ C are separated by ${r} × 10⁻¹⁰ m. Find the dipole moment in debye (1 D = 3.336 × 10⁻³⁰ C m).`, ans: r2((q * r * 1e-30) / 3.336e-30), unit: "D", hint: "μ = q × r, then divide by 3.336 × 10⁻³⁰ to convert to debye" }; },
  () => { const x = rnd(1, 6), y = rnd(0, 3), z = rnd(0, 2); const ask = pick(["σ", "π"]); return { law: "Sigma and pi bonds", q: `A molecule has ${x} single, ${y} double and ${z} triple bonds. How many ${ask} bonds does it have?`, ans: ask === "σ" ? x + y + z : y + 2 * z, unit: `${ask} bonds`, hint: "Every bond has one σ; each double bond adds one π and each triple bond adds two π." }; },
  () => { const bp = rnd(2, 5), lp = rnd(0, 6 - bp > 3 ? 3 : 6 - bp); return { law: "Electron domains", q: `A central atom has ${bp} bond pairs and ${lp} lone pair${lp === 1 ? "" : "s"}. How many hybrid orbitals does it use?`, ans: bp + lp, unit: "orbitals", hint: "Number of hybrid orbitals = bond pairs + lone pairs (the electron domains)." }; },
  () => { const sub = rnd(90, 150), ie = rnd(400, 520), half = rnd(100, 130), ea = -rnd(300, 360), hf = -rnd(300, 450); return { law: "Born–Haber cycle", q: `For an MX solid: ΔHf = ${hf} kJ mol⁻¹, sublimation = +${sub}, ionisation = +${ie}, ½ bond dissociation = +${half} and electron gain = ${ea} kJ mol⁻¹. Find the lattice enthalpy in kJ mol⁻¹ (with sign).`, ans: hf - (sub + ie + half + ea), unit: "kJ/mol", hint: "ΔHf = ΔHsub + IE + ½D + EA + lattice, so lattice = ΔHf − (the other four)." }; },
  () => { const e = pick([[12, "O₂", 2], [10, "N₂", 3], [14, "F₂", 1], [16, "Ne₂", 0], [8, "C₂", 2]]); return { law: "Bond order (MOT)", q: `Using molecular orbital theory, find the bond order of ${e[1]} (${e[0]} valence electrons).`, ans: e[2], unit: "", hint: "Fill the levels from the bottom, then use (Nb − Na) ÷ 2." }; },
];

export const PROBLEMS = MAKERS.map((make) => () => ({ ...make(), tol: 0.005 }));

export const FIRST_PROBLEM = { law: "Valence electrons", q: "How many valence electrons must be shown in the Lewis structure of CO₂?", ans: 16, unit: "electrons", hint: "C has 4 and each O has 6: 4 + 2 × 6." };
