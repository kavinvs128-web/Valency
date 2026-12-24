// Random numerical problems for the practice arena.
import { R_ATM } from "./model.js";

const rnd = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
const r3 = (x) => Math.round(x * 1000) / 1000;
const pick = (list) => list[rnd(0, list.length - 1)];

const MAKERS = [
  () => { const [name, mm] = pick([["NaCl", 58.5], ["NaOH", 40], ["H₂SO₄", 98], ["glucose", 180]]); const mol = rnd(1, 8) / 10; const V = pick([250, 500, 1000]); return { law: "Molarity", q: `Find the molarity of ${r3(mol * mm)} g ${name} (molar mass ${mm} g mol⁻¹) in ${V} mL of solution.`, ans: r3(mol / (V / 1000)), unit: "M", hint: "M = moles ÷ volume in litres" }; },
  () => { const mol = rnd(1, 8) / 10; const kg = pick([0.25, 0.5, 1]); return { law: "Molality", q: `${r3(mol * 180)} g of glucose (180 g mol⁻¹) is dissolved in ${kg * 1000} g of water. Find the molality.`, ans: r3(mol / kg), unit: "mol kg⁻¹", hint: "m = moles ÷ mass of solvent in kg" }; },
  () => { const a = rnd(1, 5), b = rnd(1, 6); return { law: "Mole fraction", q: `${a} mol of ethanol is mixed with ${b} mol of water. Find the mole fraction of ethanol.`, ans: r3(a / (a + b)), unit: "", hint: "x = moles of ethanol ÷ total moles" }; },
  () => { const M1 = pick([2, 4, 6, 10]); const M2 = pick([0.1, 0.2, 0.5]); const V2 = pick([100, 200, 500]); return { law: "Dilution", q: `How many mL of ${M1} M stock are needed to make ${V2} mL of ${M2} M solution?`, ans: r3((M2 * V2) / M1), unit: "mL", hint: "M₁V₁ = M₂V₂, so V₁ = M₂V₂ ÷ M₁" }; },
  () => { const KH = pick([1, 2, 4, 5]); const p = pick([0.2, 0.4, 0.5, 1]); return { law: "Henry's law", q: `A gas has KH = ${KH} × 10⁵ atm and p = ${p} atm. Find x, giving the answer in units of 10⁻⁶.`, ans: r3((p / (KH * 1e5)) * 1e6), unit: "× 10⁻⁶", hint: "x = p ÷ KH; then write it in millionths" }; },
  () => { const p0 = pick([20, 24, 40, 100]); const x = pick([0.1, 0.2, 0.25, 0.4]); return { law: "Raoult's law", q: `A non-volatile solute has mole fraction ${x} in a solvent whose pure vapour pressure is ${p0} mm Hg. Find the vapour pressure of the solution.`, ans: r3(p0 * (1 - x)), unit: "mm Hg", hint: "pA = xA pA° with xA = 1 − xB" }; },
  () => { const [name, kb] = pick([["water", 0.52], ["benzene", 2.53], ["ethanoic acid", 3.07]]); const m = pick([0.1, 0.2, 0.25, 0.5]); return { law: "Boiling point elevation", q: `Kb of ${name} is ${kb} K kg mol⁻¹. Find ΔTb for a ${m} mol kg⁻¹ solution.`, ans: r3(kb * m), unit: "K", hint: "ΔTb = Kb m" }; },
  () => { const [name, kf] = pick([["water", 1.86], ["benzene", 5.12], ["ethanoic acid", 3.9]]); const m = pick([0.1, 0.2, 0.25, 0.5]); return { law: "Freezing point depression", q: `Kf of ${name} is ${kf} K kg mol⁻¹. Find ΔTf for a ${m} mol kg⁻¹ solution.`, ans: r3(kf * m), unit: "K", hint: "ΔTf = Kf m" }; },
  () => { const C = pick([0.05, 0.1, 0.2, 0.5]); const T = pick([273, 298, 310]); return { law: "Osmotic pressure", q: `Find the osmotic pressure of a ${C} M non-electrolyte solution at ${T} K (R = 0.08206 L atm mol⁻¹ K⁻¹).`, ans: r3(C * R_ATM * T), unit: "atm", hint: "π = CRT" }; },
  () => { const normal = pick([60, 100, 120, 180]); const i = pick([2, 3, 1.5, 4]); return { law: "Van't Hoff factor", q: `A solute with normal molar mass ${normal} g mol⁻¹ shows an observed molar mass of ${r3(normal / i)} g mol⁻¹. Find i.`, ans: i, unit: "", hint: "i = normal molar mass ÷ observed molar mass" }; },
  () => { const ms = pick([5, 10, 20, 25]); const mw = pick([95, 90, 80, 75]); return { law: "Mass percentage", q: `${ms} g of solute is dissolved in ${mw} g of solvent. Find the mass percentage (% w/w) of solute.`, ans: r3((ms / (ms + mw)) * 100), unit: "%", hint: "(mass of solute ÷ mass of solution) × 100" }; },
];

// answers can be small, so only allow rounding slips
export const PROBLEMS = MAKERS.map((make) => () => ({ ...make(), tol: 0.005 }));

export const FIRST_PROBLEM = { law: "Molarity", q: "Find the molarity of 11.7 g NaCl (molar mass 58.5 g mol⁻¹) in 500 mL of solution.", ans: 0.4, unit: "M", hint: "M = moles ÷ volume in litres" };
