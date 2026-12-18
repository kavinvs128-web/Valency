// Random numerical problems for the practice arena.
import { R_ATM, vantHoff } from "./model.js";

const rnd = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
const r3 = (x) => Math.round(x * 1000) / 1000;

const MAKERS = [
  () => { const h = rnd(1, 4) / 10, i = rnd(1, 4) / 10, hi = rnd(10, 30) / 10; return { law: "Kc from data", q: `At equilibrium [H₂] = ${h} M, [I₂] = ${i} M and [HI] = ${hi} M. Find Kc for H₂ + I₂ ⇌ 2HI.`, ans: r3((hi * hi) / (h * i)), unit: "", hint: "Kc = [HI]² / ([H₂][I₂])" }; },
  () => { const c = rnd(1, 9) / 10, b = rnd(1, 4), a = rnd(5, 10) / 10; return { law: "Kc from data", q: `For PCl₅ ⇌ PCl₃ + Cl₂ at equilibrium [PCl₅] = ${a} M, [PCl₃] = ${b} M, [Cl₂] = ${c} M. Find Kc.`, ans: r3((b * c) / a), unit: "M", hint: "Kc = [PCl₃][Cl₂] / [PCl₅]" }; },
  () => { const n = [[1, 2, "PCl₅ ⇌ PCl₃ + Cl₂"], [4, 2, "N₂ + 3H₂ ⇌ 2NH₃"], [3, 2, "2SO₂ + O₂ ⇌ 2SO₃"], [2, 2, "H₂ + I₂ ⇌ 2HI"]][rnd(0, 3)]; return { law: "Δn(g)", q: `Find Δn(g) for ${n[2]} (all gases). Include the sign.`, ans: n[1] - n[0], unit: "", hint: "gaseous product moles − gaseous reactant moles" }; },
  () => { const kc = rnd(2, 20) / 100, T = rnd(5, 8) * 100; return { law: "Kp from Kc", q: `Kc = ${kc} for PCl₅(g) ⇌ PCl₃(g) + Cl₂(g) at ${T} K. Find Kp (R = 0.08206 L atm mol⁻¹ K⁻¹).`, ans: r3(kc * R_ATM * T), unit: "atm", hint: "Δn(g) = +1, so Kp = Kc × RT" }; },
  () => { const k = [2, 4, 5, 8, 10, 20][rnd(0, 5)]; return { law: "Reverse", q: `K = ${k} for A ⇌ B. Find K for B ⇌ A.`, ans: r3(1 / k), unit: "", hint: "K(reverse) = 1/K" }; },
  () => { const k = rnd(2, 7), n = rnd(2, 3); return { law: "Multiply", q: `K = ${k} for A ⇌ B. Find K for ${n}A ⇌ ${n}B.`, ans: k ** n, unit: "", hint: "Multiply the coefficients by n → Kⁿ" }; },
  () => { const a = rnd(2, 8), b = rnd(2, 6); return { law: "Add reactions", q: `A ⇌ B has K = ${a} and B ⇌ C has K = ${b}. Find K for A ⇌ C.`, ans: a * b, unit: "", hint: "Adding reactions multiplies their constants." }; },
  () => { const a = rnd(2, 8) / 10, b = rnd(10, 40) / 10; return { law: "Q", q: `For A ⇌ 2B, at this moment [A] = ${a} M and [B] = ${b} M. Find the reaction quotient Q.`, ans: r3((b * b) / a), unit: "M", hint: "Q = [B]² / [A]" }; },
  () => { const dH = rnd(2, 8) * 10, T2 = rnd(31, 36) * 10; return { law: "Van't Hoff", q: `K = 1.00 at 300 K and ΔH° = +${dH} kJ mol⁻¹. Find K at ${T2} K (R = 8.314).`, ans: r3(vantHoff(1, 300, T2, dH * 1000)), unit: "", hint: "ln(K₂/K₁) = (ΔH°/R)(1/T₁ − 1/T₂), ΔH° in joules; then K₂ = e^(that)." }; },
];

// many answers here are small, so only allow rounding slips
export const PROBLEMS = MAKERS.map((make) => () => ({ ...make(), tol: 0.005 }));

export const FIRST_PROBLEM = { law: "Kc from data", q: "At equilibrium [H₂] = 0.2 M, [I₂] = 0.2 M and [HI] = 1.4 M. Find Kc for H₂ + I₂ ⇌ 2HI.", ans: 49, unit: "", hint: "Kc = [HI]² / ([H₂][I₂])" };
