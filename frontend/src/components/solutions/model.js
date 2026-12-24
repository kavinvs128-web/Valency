// Small chemistry models behind the Solutions widgets (no React here).
export { spread } from "../equilibrium/model.js";

export const R_ATM = 0.08206; // L atm mol⁻¹ K⁻¹
export const M_WATER = 18.015; // g mol⁻¹

/* ---------- concentration units ---------- */

// Solutes for the concentration lab. nf = equivalents per mole (for normality); null means "not an acid or base".
export const SOLUTES = [
  { id: "nacl", name: "NaCl", mm: 58.5, nf: null },
  { id: "glucose", name: "Glucose", mm: 180, nf: null },
  { id: "h2so4", name: "H₂SO₄", mm: 98, nf: 2 },
  { id: "naoh", name: "NaOH", mm: 40, nf: 1 },
];

// All the usual units from the mass of solute and the mass of water, assuming 1 mL of solution weighs 1 g (fine when dilute).
export function concentrations(solute, gSolute, gWater) {
  const n = gSolute / solute.mm;
  const nw = gWater / M_WATER;
  const mass = gSolute + gWater;
  const litres = mass / 1000;
  return {
    n, nw, mass, litres,
    wPct: (gSolute / mass) * 100,
    wvPct: (gSolute / mass) * 100, // grams per 100 mL, using 1 g = 1 mL
    ppm: (gSolute / mass) * 1e6,
    x: n / (n + nw),
    M: n / litres,
    m: n / (gWater / 1000),
    N: solute.nf ? (n * solute.nf) / litres : null,
    F: n / litres,
  };
}

/* ---------- temperature and volume ---------- */

const WATER_DENSITY = [[0, 0.99984], [10, 0.9997], [20, 0.99821], [30, 0.99565], [40, 0.99222], [50, 0.98803], [60, 0.9832], [70, 0.97778], [80, 0.97182], [90, 0.96535]];

export function waterDensity(T) {
  for (let i = 1; i < WATER_DENSITY.length; i++) {
    const [t1, d1] = WATER_DENSITY[i];
    const [t0, d0] = WATER_DENSITY[i - 1];
    if (T <= t1) return d0 + ((d1 - d0) * (T - t0)) / (t1 - t0);
  }
  return WATER_DENSITY[WATER_DENSITY.length - 1][1];
}

/* ---------- solubility tables (g per 100 g water; typical textbook values) ---------- */

export const SOLUBILITY = {
  kno3: { name: "Potassium nitrate (solid)", unit: "g / 100 g water", T: [0, 20, 40, 60, 80, 100], S: [13.3, 31.6, 63.9, 110, 169, 246], yMax: 250, preset: { T: 80, amount: 100 }, color: "#fb923c" },
  nacl: { name: "Sodium chloride (solid)", unit: "g / 100 g water", T: [0, 20, 40, 60, 80, 100], S: [35.7, 35.9, 36.4, 37.1, 38, 39.2], yMax: 50, preset: { T: 80, amount: 38 }, color: "#22d3ee" },
  co2: { name: "Carbon dioxide (gas, 1 atm)", unit: "g / 100 g water", T: [0, 20, 40, 60], S: [0.335, 0.169, 0.097, 0.058], yMax: 0.4, preset: { T: 0, amount: 0.3 }, color: "#4ade80" },
};

export function solubilityAt(sub, T) {
  const { T: ts, S: ss } = sub;
  const t = Math.min(Math.max(T, ts[0]), ts[ts.length - 1]);
  for (let i = 1; i < ts.length; i++) {
    if (t <= ts[i]) return ss[i - 1] + ((ss[i] - ss[i - 1]) * (t - ts[i - 1])) / (ts[i] - ts[i - 1]);
  }
  return ss[ss.length - 1];
}

/* ---------- Henry's law ---------- */

// Typical KH in atm for gases in water at 298 K (standard data-table values, rounded).
export const GASES = [
  { id: "n2", name: "Nitrogen", f: "N₂", kh: 76000, color: "#a78bfa" },
  { id: "o2", name: "Oxygen", f: "O₂", kh: 35000, color: "#22d3ee" },
  { id: "co2", name: "Carbon dioxide", f: "CO₂", kh: 1650, color: "#4ade80" },
];

// Model: KH grows with temperature, so less gas dissolves when it is warm.
export const khAt = (kh298, T) => kh298 * Math.exp(0.025 * (T - 298));

/* ---------- Raoult's law ---------- */

export const P_WATER_25 = 23.8; // mm Hg, water at 25 °C

export const NONVOLATILES = [
  { id: "urea", name: "Urea", mm: 60 },
  { id: "glucose", name: "Glucose", mm: 180 },
  { id: "sucrose", name: "Sucrose", mm: 342 },
];

export const BENZENE = 95; // mm Hg at 25 °C, rounded
export const TOLUENE = 28; // mm Hg at 25 °C, rounded

// Illustrative non-ideal pair: A has p° = 100, B has p° = 60 mm Hg. s is the deviation size in mm Hg.
export const PA0 = 100;
export const PB0 = 60;
export const totalPressure = (xB, s) => (1 - xB) * PA0 + xB * PB0 + 4 * s * xB * (1 - xB);

/* ---------- boiling and freezing ---------- */

export const SOLVENTS = [
  { id: "water", name: "Water", kb: 0.52, kf: 1.86, tb: 100, tf: 0 },
  { id: "benzene", name: "Benzene", kb: 2.53, kf: 5.12, tb: 80.1, tf: 5.5 },
  { id: "acetic", name: "Ethanoic acid", kb: 3.07, kf: 3.9, tb: 118.1, tf: 16.6 },
  { id: "ethanol", name: "Ethanol", kb: 1.2, kf: 1.99, tb: 78.4, tf: -114.6 },
];

export const SOLUTES_COLL = [
  { id: "glucose", name: "Glucose", i: 1, note: "does not split into ions" },
  { id: "nacl", name: "NaCl", i: 2, note: "Na⁺ + Cl⁻ (assumed fully dissociated)" },
  { id: "cacl2", name: "CaCl₂", i: 3, note: "Ca²⁺ + 2Cl⁻ (assumed fully dissociated)" },
];

/* ---------- van't Hoff factor ---------- */

export const I_CASES = [
  { id: "nacl", name: "NaCl in water", kind: "dissociation", n: 2, mm: 58.5, kf: 1.86, solvent: "water" },
  { id: "cacl2", name: "CaCl₂ in water", kind: "dissociation", n: 3, mm: 111, kf: 1.86, solvent: "water" },
  { id: "alcl3", name: "AlCl₃ in water", kind: "dissociation", n: 4, mm: 133.5, kf: 1.86, solvent: "water" },
  { id: "acetic", name: "Ethanoic acid in benzene", kind: "association", n: 2, mm: 60, kf: 5.12, solvent: "benzene" },
  { id: "glucose", name: "Glucose in water", kind: "none", n: 1, mm: 180, kf: 1.86, solvent: "water" },
];

export const iFactor = (c, alpha) => (c.kind === "dissociation" ? 1 + (c.n - 1) * alpha : c.kind === "association" ? 1 - alpha * (1 - 1 / c.n) : 1);

/* ---------- osmosis ---------- */

export const osmotic = (c, T) => c * R_ATM * T; // atm, c in mol/L
