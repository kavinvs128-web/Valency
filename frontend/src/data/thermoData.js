// Lesson 7 — Thermodynamics. All lesson text, constants and the small physics helpers.

/* ---------- constants ---------- */

export const R_SI = 8.314; // J mol⁻¹ K⁻¹
export const L_ATM_TO_J = 101.325; // 1 L atm in joules

/* ---------- navigation ---------- */

export const sideNavItems = [
  { id: "td-hero", label: "Top" },
  { id: "td-sec-obj", label: "Learning outcomes" },
  { id: "td-sec-intro", label: "What is thermodynamics?" },
  { id: "td-sec-system", label: "System & surroundings" },
  { id: "td-sec-props", label: "Properties & functions" },
  { id: "td-sec-process", label: "Processes" },
  { id: "td-sec-first", label: "Heat, work & first law" },
  { id: "td-sec-enthalpy", label: "Enthalpy" },
  { id: "td-sec-thermochem", label: "Thermochemical equations" },
  { id: "td-sec-hess", label: "Hess's law" },
  { id: "td-sec-born", label: "Born–Haber cycle" },
  { id: "td-sec-calor", label: "Calorimetry" },
  { id: "td-sec-entropy", label: "Entropy" },
  { id: "td-sec-gibbs", label: "Gibbs free energy" },
  { id: "td-sec-k", label: "ΔG and K" },
  { id: "td-sec-worked", label: "Worked examples" },
  { id: "td-sec-daily", label: "Everyday & industry" },
  { id: "td-sec-higher", label: "Higher education" },
  { id: "td-sec-global", label: "Careers" },
  { id: "td-sec-think", label: "Think & answer" },
  { id: "td-sec-quiz", label: "Quick quiz" },
  { id: "td-sec-check", label: "Self-evaluation" },
  { id: "td-sec-memory", label: "Memory sheet" },
];

/* ---------- introduction ---------- */

export const objectives = [
  "Identify a thermodynamic system, its surroundings and the boundary.",
  "Classify open, closed and isolated systems and describe common processes.",
  "Distinguish state functions from path functions, and intensive from extensive properties.",
  "Apply the first law, ΔU = q + w, with the chemistry sign convention.",
  "Explain internal energy, pressure–volume work and enthalpy changes.",
  "Use thermochemical equations and Hess's law to calculate reaction enthalpy.",
  "Describe calorimetry, heat capacity, entropy and Gibbs free energy.",
  "Predict spontaneity using ΔH, ΔS and ΔG.",
];

/* ---------- prediction challenges ---------- */

export const PREDICT = {
  system: { q: "Hot tea sits in an open cup. It loses heat and steam escapes into the room. What kind of system is the tea?", options: ["Open", "Closed", "Isolated"], correct: 0, why: "Both energy (heat) and matter (steam) cross the boundary — that makes it an open system." },
  firstlaw: { q: "A gas absorbs 500 J of heat and does 200 J of work on its surroundings. What is ΔU?", options: ["+700 J", "+300 J", "−300 J"], correct: 1, why: "q = +500 J (absorbed). Work done BY the system is negative, w = −200 J. So ΔU = 500 + (−200) = +300 J." },
  hess: { q: "A reaction can be carried out in one step or in three steps. How do the two ΔH values compare?", options: ["Three steps give a larger ΔH", "They are equal", "One step gives a larger ΔH"], correct: 1, why: "Enthalpy is a state function, so ΔH depends only on the start and the end — not the route." },
  calor: { q: "100 g of water absorbs 4180 J of heat. How much does its temperature rise? (c = 4.18 J g⁻¹ K⁻¹)", options: ["1 K", "10 K", "100 K"], correct: 1, why: "ΔT = q / (m c) = 4180 / (100 × 4.18) = 10 K." },
  entropy: { q: "A partition is removed and a gas spreads into an empty chamber. What happens to its entropy?", options: ["It decreases", "It stays the same", "It increases"], correct: 2, why: "The molecules can now be arranged in many more ways, so the entropy rises." },
  gibbs: { q: "ΔH is positive and ΔS is positive. You raise the temperature. The reaction becomes…", options: ["More likely to be spontaneous", "Less likely to be spontaneous", "No different"], correct: 0, why: "ΔG = ΔH − TΔS. A bigger T makes the −TΔS term more negative, so ΔG eventually turns negative." },
};

/* ---------- sorting games ---------- */

export const SORT_THERMO_KINETICS = [
  { t: "Is the reaction exothermic or endothermic?", k: "thermo", why: "Energy changes are thermodynamics." },
  { t: "How quickly does the reaction finish?", k: "kinetics", why: "Speed is the business of chemical kinetics." },
  { t: "How much heat is released on burning 1 mol of methane?", k: "thermo", why: "That is an enthalpy change." },
  { t: "Does a catalyst make the reaction run faster?", k: "kinetics", why: "A catalyst changes the rate, not the energy balance." },
  { t: "Is the process spontaneous at 300 K?", k: "thermo", why: "Spontaneity is decided by ΔG." },
  { t: "How long will an iron nail take to rust?", k: "kinetics", why: "A time scale means a rate." },
];

export const SORT_SYSTEMS = [
  { t: "Water boiling in an open vessel", k: "open", why: "Steam (matter) and heat both cross the boundary." },
  { t: "Gas sealed in a cylinder with a movable piston", k: "closed", why: "Heat and work cross the boundary, but the gas cannot escape." },
  { t: "An ideal, perfectly insulated, sealed container", k: "isolated", why: "Neither matter nor energy can cross." },
  { t: "A burning candle in open air", k: "open", why: "Gases leave and enter, and heat escapes." },
  { t: "A closed bottle of cold drink on a table", k: "closed", why: "It warms up by exchanging energy, but nothing leaves the bottle." },
  { t: "A sealed, ideal vacuum flask holding hot tea", k: "isolated", why: "In the ideal case nothing is exchanged. (A real flask only comes close.)" },
];

export const SORT_PROPERTIES = [
  { t: "Temperature", k: "intensive", why: "A cup of water and a bath of water can have the same temperature." },
  { t: "Mass", k: "extensive", why: "Double the sample, double the mass." },
  { t: "Pressure", k: "intensive", why: "It does not depend on how much gas you have." },
  { t: "Volume", k: "extensive", why: "More matter occupies more space." },
  { t: "Density", k: "intensive", why: "Mass ÷ volume stays the same for any amount." },
  { t: "Internal energy", k: "extensive", why: "More matter holds more total energy." },
  { t: "Boiling point", k: "intensive", why: "Water boils at the same temperature whether you have a cup or a bucket. (extra)" },
  { t: "Enthalpy", k: "extensive", why: "H = U + PV grows with the amount of substance. (extra)" },
];

export const SORT_FUNCTIONS = [
  { t: "Internal energy, U", k: "state", why: "Depends only on the state of the system." },
  { t: "Heat, q", k: "path", why: "The heat transferred depends on how the change is carried out." },
  { t: "Pressure, P", k: "state", why: "Fixed by the state." },
  { t: "Work, w", k: "path", why: "Different paths do different amounts of work." },
  { t: "Enthalpy, H", k: "state", why: "A state function — that is why Hess's law works." },
  { t: "Volume, V", k: "state", why: "Fixed by the state." },
  { t: "Entropy, S", k: "state", why: "Depends only on the state." },
  { t: "Temperature, T", k: "state", why: "Fixed by the state." },
];

export const SORT_SIGNS = [
  { t: "q when the system ABSORBS heat", k: "plus", why: "Heat in is positive." },
  { t: "q when the system RELEASES heat", k: "minus", why: "Heat out is negative." },
  { t: "w when the gas EXPANDS and pushes the piston out", k: "minus", why: "Work done BY the system is negative." },
  { t: "w when the surroundings COMPRESS the gas", k: "plus", why: "Work done ON the system is positive." },
  { t: "q for an exothermic reaction in a beaker", k: "minus", why: "The system loses heat to the beaker." },
  { t: "q when a rigid sealed gas is heated", k: "plus", why: "Heat flows into the gas." },
  { t: "w when a gas is compressed to a smaller volume", k: "plus", why: "ΔV is negative, so w = −PΔV is positive." },
  { t: "w for a gas heated in a rigid (fixed-volume) vessel", k: "zero", why: "ΔV = 0, so there is no pressure–volume work." },
];

export const SORT_EXO = [
  { t: "Combustion of methane", k: "exo", why: "Heat is released: ΔH is negative." },
  { t: "Thermal decomposition of calcium carbonate", k: "endo", why: "Heat must be supplied: ΔH is positive." },
  { t: "Neutralisation of an acid by a base", k: "exo", why: "The mixture warms up. (extra)" },
  { t: "Melting of ice", k: "endo", why: "Ice absorbs heat from its surroundings. (extra)" },
  { t: "Condensation of steam", k: "exo", why: "Steam gives out heat as it turns to liquid. (extra)" },
  { t: "Dissolving ammonium nitrate (an instant cold pack)", k: "endo", why: "The pack feels cold because it absorbs heat. (extra)" },
  { t: "Burning glucose in your cells (respiration)", k: "exo", why: "This is how your body gets its energy. (extra)" },
  { t: "Photosynthesis", k: "endo", why: "Plants must absorb light energy. (extra)" },
];

export const SORT_ENTROPY = [
  { t: "A solid melts", k: "up", why: "Particles gain freedom." },
  { t: "A liquid vaporises", k: "up", why: "Gas particles have far more arrangements." },
  { t: "A gas expands into a bigger volume", k: "up", why: "More room means more arrangements." },
  { t: "N₂(g) + 3H₂(g) → 2NH₃(g)", k: "down", why: "4 mol of gas become 2 mol — fewer gas particles." },
  { t: "2H₂O(l) → 2H₂(g) + O₂(g)", k: "up", why: "A liquid becomes 3 mol of gas — more gas particles." },
  { t: "Water freezes to ice", k: "down", why: "The particles lock into a fixed pattern." },
  { t: "Steam condenses to liquid water", k: "down", why: "The particles lose freedom." },
  { t: "Sugar dissolves in water", k: "up", why: "The molecules spread through the solution. (extra)" },
];

export const SORT_CLASSES = {
  thermo: [{ id: "thermo", label: "🌡️ Thermodynamics", tone: "#fb923c" }, { id: "kinetics", label: "⏱️ Kinetics", tone: "#22d3ee" }],
  systems: [{ id: "open", label: "Open", tone: "#4ade80" }, { id: "closed", label: "Closed", tone: "#22d3ee" }, { id: "isolated", label: "Isolated", tone: "#a78bfa" }],
  props: [{ id: "intensive", label: "Intensive", tone: "#22d3ee" }, { id: "extensive", label: "Extensive", tone: "#fb923c" }],
  funcs: [{ id: "state", label: "State function", tone: "#4ade80" }, { id: "path", label: "Path function", tone: "#fb7185" }],
  signs: [{ id: "plus", label: "Positive (+)", tone: "#4ade80" }, { id: "minus", label: "Negative (−)", tone: "#fb7185" }, { id: "zero", label: "Zero", tone: "#94a3b8" }],
  exo: [{ id: "exo", label: "🔥 Exothermic", tone: "#fb7185" }, { id: "endo", label: "❄️ Endothermic", tone: "#22d3ee" }],
  entropy: [{ id: "up", label: "Entropy increases ↑", tone: "#4ade80" }, { id: "down", label: "Entropy decreases ↓", tone: "#fb7185" }],
};

/* ---------- system types ---------- */

export const SYSTEM_TYPES = [
  { id: "open", label: "Open system", matter: true, energy: true, eg: "Water boiling in an open vessel", c: "#4ade80" },
  { id: "closed", label: "Closed system", matter: false, energy: true, eg: "Gas sealed in a cylinder with a movable piston", c: "#22d3ee" },
  { id: "isolated", label: "Isolated system", matter: false, energy: false, eg: "An ideal, perfectly insulated, sealed container", c: "#a78bfa" },
];

/* ---------- thermodynamic processes ---------- */

// Every process starts from the same state of 1 mol-equivalent ideal gas: P = 2 atm, V = 2 L (so T = 300 K).
const P0 = 2;
const V0 = 2;
const line = (a, b, n = 24) => Array.from({ length: n + 1 }, (_, i) => [a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n]);
const curve = (f, v1, v2, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const v = v1 + ((v2 - v1) * i) / n; return [v, f(v)]; });
const GAMMA = 5 / 3; // monatomic ideal gas

// Each path is a list of [V, P] points.
export const PROCESSES = [
  {
    id: "isothermal", label: "Isothermal", cond: "T constant, ΔT = 0", icon: "🧊",
    note: "Heat flows in or out so that the temperature stays fixed. For an ideal gas ΔU = 0, so q = −w.",
    pts: curve((v) => (P0 * V0) / v, V0, 4),
  },
  {
    id: "adiabatic", label: "Adiabatic", cond: "q = 0 (no heat exchange)", icon: "🧯",
    note: "No heat crosses the boundary, so any energy change is carried by work: ΔU = w. An expanding gas cools down.",
    pts: curve((v) => P0 * Math.pow(V0 / v, GAMMA), V0, 4),
  },
  {
    id: "isobaric", label: "Isobaric", cond: "P constant, ΔP = 0", icon: "🎈",
    note: "The volume changes at constant pressure. Here the heat exchanged equals ΔH.",
    pts: line([V0, P0], [4, P0]),
  },
  {
    id: "isochoric", label: "Isochoric", cond: "V constant, ΔV = 0", icon: "🔒",
    note: "The volume cannot change, so pressure–volume work is zero and q = ΔU.",
    pts: line([V0, P0], [V0, 4]),
  },
  {
    id: "cyclic", label: "Cyclic", cond: "final state = initial state", icon: "🔄",
    note: "The system goes round a loop and returns to its start, so the net change in every state function is zero. The net work is the area of the loop.",
    pts: [...line([2, 2], [4, 2], 18), ...line([4, 2], [4, 1], 9).slice(1), ...line([4, 1], [2, 1], 18).slice(1), ...line([2, 1], [2, 2], 9).slice(1)],
  },
];

/* ---------- enthalpy-change types ---------- */

export const ENTH_TYPES = [
  { id: "formation", label: "Formation", def: "Enthalpy change when one mole of a compound is formed from its constituent elements in their standard states.", eq: "C(graphite) + O₂(g) → CO₂(g)", val: "−393.5 kJ mol⁻¹" },
  { id: "combustion", label: "Combustion", def: "Enthalpy change when one mole of a substance is completely burnt in oxygen.", eq: "CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l)", val: "−890 kJ mol⁻¹" },
  { id: "neutral", label: "Neutralisation", def: "Enthalpy change when an acid and a base react to form one mole of water in dilute solution.", eq: "H⁺(aq) + OH⁻(aq) → H₂O(l)", val: "about −57 kJ mol⁻¹ (strong acid + strong base)" },
  { id: "solution", label: "Solution", def: "Enthalpy change when one mole of solute dissolves in a specified amount of solvent.", eq: "NH₄NO₃(s) → NH₄⁺(aq) + NO₃⁻(aq)", val: "+25.7 kJ mol⁻¹ (the cold pack)" },
  { id: "fusion", label: "Fusion", def: "Enthalpy change when one mole of solid changes into liquid at its melting point.", eq: "H₂O(s) → H₂O(l)", val: "+6.0 kJ mol⁻¹" },
  { id: "vapour", label: "Vaporisation", def: "Enthalpy change when one mole of liquid changes into vapour at its boiling point.", eq: "H₂O(l) → H₂O(g)", val: "+40.7 kJ mol⁻¹" },
  { id: "sublime", label: "Sublimation", def: "Enthalpy change when one mole of solid changes directly into gas.", eq: "I₂(s) → I₂(g)", val: "about +62 kJ mol⁻¹" },
  { id: "transition", label: "Transition", def: "Enthalpy change when one form of a substance changes into another form.", eq: "C(graphite) → C(diamond)", val: "about +1.9 kJ mol⁻¹" },
];

// Standard enthalpies of formation, kJ mol⁻¹ (typical data-table values). ν = coefficient.
export const HF_REACTIONS = [
  {
    id: "ch4", label: "Burning methane", eq: "CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l)",
    reactants: [{ f: "CH₄(g)", nu: 1, hf: -74.8 }, { f: "O₂(g)", nu: 2, hf: 0 }],
    products: [{ f: "CO₂(g)", nu: 1, hf: -393.5 }, { f: "H₂O(l)", nu: 2, hf: -285.8 }],
  },
  {
    id: "caco3", label: "Heating limestone", eq: "CaCO₃(s) → CaO(s) + CO₂(g)",
    reactants: [{ f: "CaCO₃(s)", nu: 1, hf: -1206.9 }],
    products: [{ f: "CaO(s)", nu: 1, hf: -635.1 }, { f: "CO₂(g)", nu: 1, hf: -393.5 }],
  },
  {
    id: "nh3", label: "Making ammonia", eq: "N₂(g) + 3H₂(g) → 2NH₃(g)",
    reactants: [{ f: "N₂(g)", nu: 1, hf: 0 }, { f: "H₂(g)", nu: 3, hf: 0 }],
    products: [{ f: "NH₃(g)", nu: 2, hf: -46.1 }],
  },
];

/* ---------- Hess's law ---------- */

export const HESS = {
  direct: { eq: "C(s) + O₂(g) → CO₂(g)", dh: -393.5 },
  step1: { eq: "C(s) + ½O₂(g) → CO(g)", dh: -110.5 },
  step2: { eq: "CO(g) + ½O₂(g) → CO₂(g)", dh: -283.0 },
};

export const HESS_PUZZLE = {
  target: "C(s) + ½O₂(g) → CO(g)",
  givens: [
    { eq: "C(s) + O₂(g) → CO₂(g)", dh: -393.5, need: 1 },
    { eq: "CO(g) + ½O₂(g) → CO₂(g)", dh: -283.0, need: -1 },
  ],
  answer: -110.5,
};

/* ---------- Born–Haber cycle for NaCl (kJ mol⁻¹) ---------- */

export const BORN_STEPS = [
  { id: "sub", label: "Sublimation of sodium", eq: "Na(s) → Na(g)", dh: 107, c: "#fb923c" },
  { id: "bde", label: "Dissociation of chlorine (½ Cl₂)", eq: "½Cl₂(g) → Cl(g)", dh: 122, c: "#facc15" },
  { id: "ie", label: "Ionisation of sodium", eq: "Na(g) → Na⁺(g) + e⁻", dh: 496, c: "#fb7185" },
  { id: "ea", label: "Electron gain by chlorine", eq: "Cl(g) + e⁻ → Cl⁻(g)", dh: -349, c: "#22d3ee" },
];
export const BORN_FORMATION = -411; // ΔHf of NaCl(s)
export const BORN_LATTICE = BORN_FORMATION - BORN_STEPS.reduce((s, x) => s + x.dh, 0); // −787

/* ---------- heat capacity and calorimetry ---------- */

export const MATERIALS = [
  { id: "water", label: "Water", c: 4.18, col: "#38bdf8" },
  { id: "ethanol", label: "Ethanol", c: 2.44, col: "#a78bfa" },
  { id: "aluminium", label: "Aluminium", c: 0.9, col: "#94a3b8" },
  { id: "iron", label: "Iron", c: 0.45, col: "#78716c" },
  { id: "copper", label: "Copper", c: 0.385, col: "#fb923c" },
];

// Molar heat capacity at constant pressure, J mol⁻¹ K⁻¹ (near room temperature).
export const GAS_CP = [
  { id: "He", f: "He", cp: 20.8, c: "#a78bfa" },
  { id: "N2", f: "N₂", cp: 29.1, c: "#60a5fa" },
  { id: "CO2", f: "CO₂", cp: 37.1, c: "#4ade80" },
];

/* ---------- entropy ---------- */

export const ENTROPY_CHANGES = [
  { id: "melt", label: "Ice melts at 273.15 K", q: 6010, T: 273.15 },
  { id: "freeze", label: "Water freezes at 273.15 K", q: -6010, T: 273.15 },
  { id: "boil", label: "Water boils at 373.15 K", q: 40700, T: 373.15 },
  { id: "cond", label: "Steam condenses at 373.15 K", q: -40700, T: 373.15 },
];

/* ---------- Gibbs free energy ---------- */

export const GIBBS_CASES = [
  { id: "a", dH: -100, dS: 150, T: 400, head: "ΔH −, ΔS +", result: "Spontaneous at all temperatures", eg: "Burning fuels, e.g. a candle. Heat is released and disorder rises.", tone: "#4ade80" },
  { id: "b", dH: 100, dS: -150, T: 400, head: "ΔH +, ΔS −", result: "Non-spontaneous at all temperatures", eg: "Making ozone from oxygen: it absorbs energy and becomes more ordered.", tone: "#fb7185" },
  { id: "c", dH: -80, dS: -200, T: 300, head: "ΔH −, ΔS −", result: "Spontaneous at sufficiently low temperature", eg: "Water freezing: it favours ice only when cold enough.", tone: "#22d3ee" },
  { id: "d", dH: 60, dS: 200, T: 500, head: "ΔH +, ΔS +", result: "Spontaneous at sufficiently high temperature", eg: "Ice melting, or limestone decomposing: heat makes it go.", tone: "#fb923c" },
  { id: "e", dH: 40, dS: 150, T: 300, head: "Textbook example 4", result: "ΔG = 40 − (300 × 0.150) = −5 kJ mol⁻¹", eg: "Spontaneous under the stated conditions.", tone: "#facc15" },
];

/* ---------- worked examples ---------- */

export const EXAMPLES = [
  { law: "First law", q: "A system absorbs 500 J of heat and 200 J of work is done on it. Find ΔU.", steps: [["Given", "q = +500 J, w = +200 J (work done on the system is positive)"], ["Formula", "ΔU = q + w"], ["Substitute", "ΔU = 500 + 200"], ["Answer", "ΔU = 700 J"]] },
  { law: "PV work", q: "A gas expands by 2.0 L against 1.0 atm external pressure. Find the work. Use 1 L atm = 101.325 J.", steps: [["Given", "ΔV = +2.0 L, P(ext) = 1.0 atm"], ["Formula", "w = −P(ext) × ΔV"], ["Substitute", "w = −1.0 × 2.0 = −2.0 L atm"], ["Convert", "−2.0 × 101.325 = −202.65 J"], ["Answer", "w = −202.65 J (the system does work)"]] },
  { law: "Heat absorbed", q: "100 g of water is heated from 25 °C to 35 °C. Take c = 4.18 J g⁻¹ K⁻¹.", steps: [["Given", "m = 100 g, ΔT = 10 K, c = 4.18 J g⁻¹ K⁻¹"], ["Formula", "q = m c ΔT"], ["Substitute", "q = 100 × 4.18 × 10"], ["Answer", "q = 4180 J"]] },
  { law: "Gibbs energy", q: "ΔH = 40 kJ mol⁻¹, ΔS = 150 J mol⁻¹ K⁻¹ and T = 300 K. Is the reaction spontaneous?", steps: [["Convert", "ΔS = 150 J = 0.150 kJ mol⁻¹ K⁻¹"], ["Formula", "ΔG = ΔH − TΔS"], ["Substitute", "ΔG = 40 − (300 × 0.150) = 40 − 45"], ["Answer", "ΔG = −5 kJ mol⁻¹ → spontaneous under these conditions"]] },
  { law: "ΔH and ΔU", q: "ΔU = −100 kJ mol⁻¹, Δn(g) = 2 and T = 300 K. R = 8.314 J mol⁻¹ K⁻¹. Find ΔH.", steps: [["Formula", "ΔH = ΔU + Δn(g) R T"], ["Work term", "Δn(g) R T = 2 × 8.314 × 300 = 4988 J = 4.99 kJ"], ["Substitute", "ΔH = −100 + 4.99"], ["Answer", "ΔH = −95.01 kJ mol⁻¹"]] },
];

/* ---------- applications and careers ---------- */

export const everyday = [
  { ic: "🔥", t: "Combustion and fuels", where: "Cooking gas, petrol, coal", why: "Enthalpy of combustion tells us how much heat a fuel releases." },
  { ic: "🍚", t: "Food and metabolism", where: "Your own body", why: "Cells release energy from glucose in carefully controlled steps." },
  { ic: "❄️", t: "Refrigerators and air conditioners", where: "Homes, shops, hospitals", why: "They move heat from a cold place to a warm one by using work." },
  { ic: "🚂", t: "Power plants and engines", where: "Thermal power stations, vehicles", why: "Heat is converted into work, and efficiency is analysed with thermodynamics." },
  { ic: "🏭", t: "Industrial chemical processes", where: "Ammonia, fertiliser, cement", why: "Plants choose conditions that favour products and manage heat loads." },
  { ic: "⚙️", t: "Materials and metallurgy", where: "Steel, alloys, ceramics", why: "Phase changes, stability and energy needs decide how metals are made." },
];

export const industrial = [
  { t: "Fuel selection", d: "Engineers compare fuels by the heat each releases per mole or per kilogram." },
  { t: "Heat management", d: "Reactors are cooled or heated based on their enthalpy changes." },
  { t: "Process design", d: "Temperature and pressure are chosen so that ΔG favours the product." },
  { t: "Energy audits", d: "Factories track heat flows to cut waste and save fuel." },
  { t: "Cold chains", d: "Refrigeration for vaccines and food depends on thermodynamic cycles." },
];

export const higherEd = [
  { t: "Physical chemistry", d: "Thermodynamics, equilibrium and kinetics.", c: "c1" },
  { t: "Chemical engineering", d: "Reactor design, heat exchangers and process energy.", c: "c2" },
  { t: "Mechanical engineering", d: "Engines, turbines, refrigeration and HVAC.", c: "c3" },
  { t: "Materials science", d: "Phase diagrams, stability and metallurgy.", c: "c1" },
  { t: "Biochemistry", d: "Energy changes in metabolism and ATP.", c: "c2" },
  { t: "Energy & environment", d: "Fuels, power generation and climate.", c: "c3" },
];

export const globalOps = [
  { i: "⚡", t: "Power generation and energy engineering." },
  { i: "🏭", t: "Chemical and petrochemical process industries." },
  { i: "❄️", t: "Refrigeration, air conditioning and cold-chain logistics." },
  { i: "🔩", t: "Metallurgy and materials manufacturing." },
  { i: "🧪", t: "Calorimetry, research and quality-control laboratories." },
  { i: "🌍", t: "Fuel science, renewable energy and climate research." },
];

export const skills = ["Unit conversion", "Problem solving", "Sign conventions", "Graph reading", "Laboratory measurement", "Data handling", "Modelling", "Communication"];

/* ---------- questions ---------- */

export const thinkQs = [
  { q: "A gas expands isothermally but its temperature does not fall, even though it does work. Where does the energy come from?", a: "From the surroundings as heat. For an ideal gas at constant temperature ΔU = 0, so q = −w: the heat absorbed equals the work done." },
  { q: "Why can Hess's law be used to find a ΔH that cannot be measured directly?", a: "Enthalpy is a state function, so ΔH depends only on the start and end states. Any series of steps that links them gives the same total." },
  { q: "Why does an instant cold pack get cold, even though it dissolves 'by itself'?", a: "Dissolving is endothermic (ΔH > 0), but the entropy rises so much that ΔG = ΔH − TΔS is negative. It is driven by the rise in disorder." },
  { q: "Is a spontaneous reaction always fast?", a: "No. Spontaneity (ΔG < 0) only says the reaction is allowed. How fast it goes is decided by kinetics — diamond slowly turning into graphite is spontaneous but far too slow to see." },
  { q: "Why does ice melt above 0 °C but freeze below it?", a: "Melting has ΔH > 0 and ΔS > 0. ΔG = ΔH − TΔS only becomes negative once T is above ΔH/ΔS ≈ 273 K." },
  { q: "A bomb calorimeter measures ΔU, but a coffee-cup calorimeter measures ΔH. Why?", a: "The bomb is a sealed rigid vessel (constant volume, no PV work), so heat = ΔU. The coffee cup is open to the air (constant pressure), so heat = ΔH." },
];

export const midQuizData = [
  { q: "A system absorbs 300 J of heat and does 100 J of work on the surroundings. ΔU is…", options: ["+400 J", "+200 J", "−200 J", "−400 J"], correct: 1, explain: "ΔU = q + w = +300 + (−100) = +200 J." },
  { q: "Which of these is a path function?", options: ["Enthalpy", "Entropy", "Work", "Temperature"], correct: 2, explain: "Heat and work are path functions." },
  { q: "The standard enthalpy of formation of an element in its most stable standard state is…", options: ["Positive", "Negative", "Zero", "Equal to ΔU"], correct: 2, explain: "It is zero by definition." },
  { q: "If ΔH is negative and ΔS is positive, the reaction is…", options: ["Spontaneous only at high T", "Spontaneous only at low T", "Spontaneous at all temperatures", "Never spontaneous"], correct: 2, explain: "Both terms push ΔG negative at every temperature." },
  { q: "At equilibrium, ΔG for the reaction mixture is…", options: ["Positive", "Negative", "Zero", "Infinite"], correct: 2, explain: "At equilibrium ΔG = 0 for the mixture." },
];

export const fullQuizData = [
  { chapter: "System", q: "The part of the universe selected for study is called the:", options: ["Surroundings", "System", "Boundary", "Universe"], correct: 1, explain: "The system is the part chosen for investigation." },
  { chapter: "Systems", q: "A system that exchanges energy but not matter is:", options: ["Open", "Closed", "Isolated", "Adiabatic"], correct: 1, explain: "A closed system exchanges energy only." },
  { chapter: "Path functions", q: "Which is a path function?", options: ["Enthalpy", "Entropy", "Heat", "Pressure"], correct: 2, explain: "Heat and work depend on the path followed." },
  { chapter: "First law", q: "The first law is expressed as:", options: ["ΔU = q + w", "ΔU = q − w", "G = H − TS", "q = mcΔT"], correct: 0, explain: "With the chemistry sign convention, ΔU = q + w." },
  { chapter: "Processes", q: "In an adiabatic process:", options: ["ΔT = 0", "q = 0", "ΔV = 0", "w = 0"], correct: 1, explain: "No heat is exchanged: q = 0." },
  { chapter: "PV work", q: "During expansion against constant external pressure, pressure–volume work is:", options: ["Positive", "Negative", "Always zero", "Infinite"], correct: 1, explain: "w = −P(ext)ΔV, and ΔV is positive for expansion." },
  { chapter: "Enthalpy", q: "At constant pressure (PV work only), the heat exchanged is equal to:", options: ["ΔU", "ΔH", "ΔS", "ΔG"], correct: 1, explain: "q(p) = ΔH." },
  { chapter: "Exothermic", q: "The enthalpy change of an exothermic reaction is:", options: ["Positive", "Negative", "Zero", "Always one"], correct: 1, explain: "Heat is released, so ΔH < 0." },
  { chapter: "Hess's law", q: "Hess's law follows because enthalpy is a:", options: ["Path function", "State function", "Catalyst", "Rate"], correct: 1, explain: "A state function depends only on the initial and final states." },
  { chapter: "Entropy", q: "The SI unit of molar entropy is:", options: ["J mol⁻¹ K⁻¹", "J mol⁻¹", "kJ", "Pa"], correct: 0, explain: "Entropy is energy per kelvin per mole." },
  { chapter: "Gibbs energy", q: "At constant T and P, a spontaneous process has:", options: ["ΔG positive", "ΔG negative", "ΔG always zero", "ΔH zero"], correct: 1, explain: "A spontaneous process has ΔG < 0." },
  { chapter: "Third law", q: "The entropy of a perfect crystal at 0 K is:", options: ["Maximum", "Zero", "Infinite", "Negative"], correct: 1, explain: "That is the third law of thermodynamics." },
];

export const tfItems = [
  { q: "Thermodynamics tells us how fast a reaction goes.", a: false, why: "It predicts direction and energy changes; speed belongs to kinetics." },
  { q: "Temperature and pressure are intensive properties.", a: true, why: "They do not depend on the amount of matter." },
  { q: "Heat and work are state functions.", a: false, why: "They are path functions; U, H, S and G are state functions." },
  { q: "Work done by the system is negative in the chemistry sign convention.", a: true, why: "Work done ON the system is positive." },
  { q: "For an expansion, ΔV is positive and w is negative.", a: true, why: "w = −P(ext)ΔV." },
  { q: "The enthalpy of formation of O₂(g) in its standard state is zero.", a: true, why: "Elements in their most stable standard state have ΔHf = 0." },
  { q: "A positive ΔG means the forward reaction is spontaneous.", a: false, why: "Positive ΔG: the forward direction is non-spontaneous." },
  { q: "If K > 1, then ΔG° is negative.", a: true, why: "ΔG° = −RT ln K." },
];

export const flashcards = [
  ["Define the system.", "The part of the universe selected for study."],
  ["What is outside the system?", "The surroundings."],
  ["Name a system that exchanges neither matter nor energy.", "Isolated system"],
  ["Give one intensive property.", "Temperature or pressure"],
  ["Give one path function.", "Heat or work"],
  ["Write the first law.", "ΔU = q + w"],
  ["What is q in an adiabatic process?", "Zero"],
  ["Write the enthalpy definition.", "H = U + PV"],
  ["State Hess's law briefly.", "Enthalpy change is independent of the path."],
  ["SI unit of molar entropy?", "J mol⁻¹ K⁻¹"],
  ["Write the Gibbs energy equation.", "G = H − TS"],
  ["What is ΔG at equilibrium?", "Zero for the reaction mixture"],
];

export const selfChecks = [
  "I can identify system, surroundings and boundary.",
  "I can classify open, closed and isolated systems.",
  "I can distinguish state functions and path functions.",
  "I can use the first law and the correct sign convention.",
  "I can calculate pressure–volume work and heat changes.",
  "I can explain enthalpy, Hess's law and calorimetry.",
  "I can explain entropy and the second and third laws.",
  "I can use Gibbs free energy to predict spontaneity.",
];

export const examTips = [
  "Thermodynamic universe = system + surroundings.",
  "Open systems exchange matter and energy; closed systems exchange energy but not matter; isolated systems exchange neither.",
  "Heat and work are path functions; U, H, S and G are state functions.",
  "First law: ΔU = q + w.",
  "Expansion work: w = −P(external) ΔV.",
  "At constant pressure, q(p) = ΔH for the usual pressure–volume-work-only case.",
  "Hess's law follows because enthalpy is a state function.",
  "For spontaneity at constant T and P, ΔG must be negative.",
  "At equilibrium, ΔG for the reaction mixture is zero.",
  "Entropy of a perfect crystal at 0 K is zero.",
];

export const chain = ["System & surroundings", "Heat & work", "First law", "Enthalpy", "Hess's law", "Entropy", "Gibbs energy", "Spontaneity"];

export const MATCH_PAIRS = [
  ["First law", "ΔU = q + w"],
  ["Expansion work", "w = −P(ext) ΔV"],
  ["Enthalpy", "H = U + PV"],
  ["ΔH and ΔU", "ΔH = ΔU + Δn(g)RT"],
  ["Heat change", "q = m c ΔT"],
  ["Entropy change", "ΔS = q(rev) / T"],
  ["Gibbs energy", "ΔG = ΔH − TΔS"],
  ["Equilibrium", "ΔG° = −RT ln K"],
];
