// Small chemistry models behind the equilibrium widgets (no React here).

export const R_SI = 8.314; // J mol⁻¹ K⁻¹
export const R_ATM = 0.08206; // L atm mol⁻¹ K⁻¹

// A repeatable "random" number in [0, 1) for placing particle i.
export function spread(i, a, b) {
  const x = Math.sin((i + 1) * a + b * 7.13) * 43758.5453;
  return x - Math.floor(x);
}

// Root of an increasing function on (lo, hi) by bisection.
export function bisect(f, lo, hi, steps = 90) {
  let a = lo;
  let b = hi;
  for (let i = 0; i < steps; i++) {
    const m = (a + b) / 2;
    if (f(m) > 0) b = m; else a = m;
  }
  return (a + b) / 2;
}

/* ---------- van't Hoff ---------- */

// K at temperature T, given K1 at T1 and ΔH° in J mol⁻¹ (taken as constant).
export const vantHoff = (K1, T1, T, dH) => K1 * Math.exp((dH / R_SI) * (1 / T1 - 1 / T));

/* ---------- H₂ + I₂ ⇌ 2HI ---------- */

// x = mol/L of H₂ that reacts (negative means HI breaks up).
export function solveHI({ h2, i2, hi }, K) {
  const lo = -hi / 2;
  const up = Math.min(h2, i2);
  if (up - lo < 1e-9) return { x: 0, h2, i2, hi };
  const f = (x) => (hi + 2 * x) ** 2 - K * (h2 - x) * (i2 - x);
  const x = bisect(f, lo, up);
  return { x, h2: h2 - x, i2: i2 - x, hi: hi + 2 * x };
}

export const quotientHI = ({ h2, i2, hi }) => (h2 * i2 > 0 ? (hi * hi) / (h2 * i2) : hi > 0 ? Infinity : NaN);

/* ---------- Haber vessel used by the Le Chatelier lab ---------- */

export const HABER_DH = -92200; // J mol⁻¹
const K_REF = 0.5; // Kc (L² mol⁻²) at 700 K — a teaching value
export const haberKc = (T) => vantHoff(K_REF, 700, T, HABER_DH);

export const haberQ = ({ n2, h2, nh3, V }) => (n2 > 0 && h2 > 0 ? ((nh3 / V) ** 2) / ((n2 / V) * (h2 / V) ** 3) : Infinity);

const total = (s) => s.n2 + s.h2 + s.nh3 + s.inert;

/*
 * Move a vessel { n2, h2, nh3, inert, V, T } to equilibrium.
 * constantP: the volume follows the total number of moles (piston free to move).
 */
export function equilibrate(s, constantP = false) {
  const K = haberKc(s.T);
  const n0 = total(s);
  const volume = (xi) => (constantP ? s.V * ((n0 - 2 * xi) / n0) : s.V);
  const lo = -s.nh3 / 2;
  const up = Math.min(s.n2, s.h2 / 3);
  if (up - lo < 1e-9) return { ...s, xi: 0 };
  const f = (xi) => haberQ({ n2: s.n2 - xi, h2: s.h2 - 3 * xi, nh3: s.nh3 + 2 * xi, V: volume(xi) }) - K;
  const xi = bisect(f, lo, up);
  return { ...s, n2: s.n2 - xi, h2: s.h2 - 3 * xi, nh3: s.nh3 + 2 * xi, V: volume(xi), xi };
}

export const HABER_START = equilibrate({ n2: 1.5, h2: 3.5, nh3: 0, inert: 0, V: 1, T: 700 });

/* ---------- 2NO₂ (brown) ⇌ N₂O₄ (colourless) ---------- */

const NO2_DH = -57200; // J mol⁻¹
const NO2_K298 = 6.76 * R_ATM * 298; // Kp = 6.76 atm⁻¹ turned into Kc (L mol⁻¹)

// total = mol of NO₂ units in the syringe, V in litres, T in kelvin.
export function no2Mixture(totalUnits, V, T) {
  const K = vantHoff(NO2_K298, 298, T, NO2_DH);
  const c = totalUnits / V;
  const no2 = (-1 + Math.sqrt(1 + 8 * K * c)) / (4 * K);
  return { no2, n2o4: (c - no2) / 2, K };
}

/* ---------- industrial Haber reactor (ideal gas, 1 : 3 feed) ---------- */

export const haberKp = (T) => vantHoff(1.6e-4, 673, T, -105000); // atm⁻²

// Mole fraction of NH₃ at equilibrium.
export function haberYield(T, P) {
  const K = haberKp(T);
  const f = (xi) => {
    const n = 4 - 2 * xi;
    const yA = (2 * xi) / n;
    const xN = (1 - xi) / n;
    const xH = (3 * (1 - xi)) / n;
    return (yA * yA) / (xN * xH ** 3 * P * P) - K;
  };
  const xi = bisect(f, 0, 1);
  return (2 * xi) / (4 - 2 * xi);
}

// Fraction of the equilibrium yield actually reached during one pass (model numbers).
export function haberReached(T, catalyst) {
  const k = (catalyst ? 1.5 : 0.02) * Math.exp((-(catalyst ? 80000 : 160000) / R_SI) * (1 / T - 1 / 723));
  return 1 - Math.exp(-k);
}

/* ---------- vapour pressure of water (Antoine), mmHg ---------- */

export const waterVP = (celsius) => 10 ** (8.07131 - 1730.63 / (233.426 + celsius));
