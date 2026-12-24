// Lesson 6 — Gaseous State. All lesson text, constants and the small physics helpers.

/* ---------- constants and helpers ---------- */

export const R_ATM = 0.0821; // L atm mol⁻¹ K⁻¹
export const R_SI = 8.314; // J mol⁻¹ K⁻¹
export const K_B = 1.380649e-23; // J K⁻¹

// M is the molar mass in g/mol; speeds come out in m/s.
export const speedMP = (T, M) => Math.sqrt((2 * R_SI * T) / (M / 1000));
export const speedAvg = (T, M) => Math.sqrt((8 * R_SI * T) / (Math.PI * (M / 1000)));
export const speedRMS = (T, M) => Math.sqrt((3 * R_SI * T) / (M / 1000));

// Maxwell–Boltzmann distribution of molecular speeds.
export const maxwell = (v, T, M) => {
  const m = M / 1000;
  return 4 * Math.PI * Math.pow(m / (2 * Math.PI * R_SI * T), 1.5) * v * v * Math.exp((-m * v * v) / (2 * R_SI * T));
};

// van der Waals pressure (atm) of 1 mol in V litres.
export const vdwP = (V, T, a, b) => (R_ATM * T) / (V - b) - a / (V * V);

/* ---------- navigation ---------- */

export const sideNavItems = [
  { id: "gs-hero", label: "Top" },
  { id: "gs-sec-obj", label: "Learning outcomes" },
  { id: "gs-sec-intro", label: "What is a gas?" },
  { id: "gs-sec-boyle", label: "Boyle's law" },
  { id: "gs-sec-charles", label: "Charles's law" },
  { id: "gs-sec-plaw", label: "Pressure law" },
  { id: "gs-sec-avogadro", label: "Avogadro's law" },
  { id: "gs-sec-ideal", label: "Combined & ideal gas" },
  { id: "gs-sec-dalton", label: "Dalton's law" },
  { id: "gs-sec-kmt", label: "Kinetic theory" },
  { id: "gs-sec-speed", label: "Molecular speeds" },
  { id: "gs-sec-graham", label: "Diffusion & effusion" },
  { id: "gs-sec-real", label: "Real gases" },
  { id: "gs-sec-worked", label: "Worked examples" },
  { id: "gs-sec-daily", label: "Everyday & industry" },
  { id: "gs-sec-higher", label: "Higher education" },
  { id: "gs-sec-global", label: "Careers" },
  { id: "gs-sec-think", label: "Think & answer" },
  { id: "gs-sec-quiz", label: "Quick quiz" },
  { id: "gs-sec-check", label: "Self-evaluation" },
  { id: "gs-sec-memory", label: "Memory sheet" },
];

/* ---------- introduction ---------- */

export const objectives = [
  "Define pressure, volume, temperature and amount of a gas.",
  "Explain Boyle's law, Charles's law, the pressure law and Avogadro's law.",
  "Apply the combined gas equation and the ideal gas equation to numerical problems.",
  "Explain Dalton's law and gases collected over water.",
  "Describe the kinetic molecular theory and relate temperature to average kinetic energy.",
  "Distinguish ideal gases from real gases and explain the deviations.",
];

export const variables = [
  { q: "Pressure", s: "P", u: "Pa, kPa, atm, bar, mmHg", d: "Force per unit area exerted by gas particles on the container walls.", c: "#fb7185", ic: "🧱" },
  { q: "Volume", s: "V", u: "m³, L, mL", d: "Space occupied by the gas.", c: "#22d3ee", ic: "📦" },
  { q: "Temperature", s: "T", u: "K", d: "Thermal state of the gas. Always use kelvin in gas-law calculations.", c: "#fb923c", ic: "🌡️" },
  { q: "No. of moles", s: "n", u: "mol", d: "The number of moles of the gas.", c: "#4ade80", ic: "⚛️" },
];

export const examplesOfGases = ["Oxygen", "Nitrogen", "Carbon dioxide", "Water vapour", "LPG vapour"];

export const STATES = [
  { id: "solid", label: "Solid", shape: "Fixed shape", volume: "Fixed volume", note: "Particles are packed in place and only vibrate." },
  { id: "liquid", label: "Liquid", shape: "No fixed shape", volume: "Fixed volume", note: "Particles stay close together but slide past one another." },
  { id: "gas", label: "Gas", shape: "No fixed shape", volume: "No fixed volume", note: "Particles are far apart and move continuously in random directions, filling the whole container." },
];

/* ---------- prediction challenges ---------- */

export const PREDICT = {
  boyle: { q: "You push a closed syringe to half the volume at constant temperature. What happens to the pressure?", options: ["Halves", "Stays the same", "Doubles"], correct: 2, why: "Same molecules in half the space hit the walls twice as often: P₁V₁ = P₂V₂." },
  charles: { q: "A balloon goes from a warm room into a freezer (pressure stays the same). What happens to its volume?", options: ["It shrinks", "It grows", "No change"], correct: 0, why: "At constant pressure V ∝ T, so cooling makes the gas take up less space." },
  plaw: { q: "A sealed steel cylinder is left in the hot sun. What happens inside?", options: ["Volume rises", "Pressure rises", "Moles increase"], correct: 1, why: "The container cannot expand, so faster molecules hit the walls harder and more often: P ∝ T." },
  avogadro: { q: "You add twice as many moles of gas to a flexible balloon at the same T and P. The volume…", options: ["Doubles", "Halves", "Stays the same"], correct: 0, why: "V ∝ n when temperature and pressure are constant." },
};

/* ---------- Dalton / gas over water ---------- */

export const MIX_GASES = [
  { id: "o2", label: "Oxygen", f: "O₂", c: "#fb7185" },
  { id: "n2", label: "Nitrogen", f: "N₂", c: "#60a5fa" },
  { id: "co2", label: "Carbon dioxide", f: "CO₂", c: "#4ade80" },
];

// Saturated water-vapour pressure in mmHg (standard data-table values).
export const VAPOUR = [[10, 9.2], [15, 12.8], [20, 17.5], [25, 23.8], [30, 31.8], [35, 42.2], [40, 55.3]];

/* ---------- kinetic theory ---------- */

export const KMT = [
  { ic: "🐝", t: "Constant random motion", d: "A gas has a very large number of tiny particles moving continuously and randomly.", x: "If they stopped moving, the gas would settle at the bottom instead of filling the container." },
  { ic: "🔬", t: "Negligible particle volume", d: "The actual volume of the particles is negligible compared with the volume of the container.", x: "At high pressure this stops being true — one reason real gases deviate." },
  { ic: "🧲", t: "No intermolecular forces", d: "There are no significant forces between particles except during collisions.", x: "If attractions were strong, particles would stick together — the gas would condense." },
  { ic: "🎱", t: "Perfectly elastic collisions", d: "Collisions between particles and with the walls lose no total kinetic energy.", x: "If energy were lost, the particles would slow down and the pressure would slowly die away." },
  { ic: "⚡", t: "Collisions are instant", d: "The time spent colliding is negligible compared with the time between collisions.", x: "Particles spend almost all their time flying freely." },
  { ic: "🌡️", t: "Temperature means kinetic energy", d: "The average translational kinetic energy is directly proportional to absolute temperature.", x: "Average KE per molecule = (3/2) kT. Double the kelvin temperature, double the average KE." },
];

export const SPEED_GASES = [
  { id: "H2", f: "H₂", M: 2.016, c: "#22d3ee" },
  { id: "He", f: "He", M: 4.003, c: "#a78bfa" },
  { id: "N2", f: "N₂", M: 28.02, c: "#60a5fa" },
  { id: "O2", f: "O₂", M: 32.0, c: "#fb7185" },
  { id: "CO2", f: "CO₂", M: 44.01, c: "#4ade80" },
];

/* ---------- real gases ---------- */

// van der Waals constants: a in L² atm mol⁻², b in L mol⁻¹.
export const VDW = [
  { id: "H2", f: "H₂", a: 0.244, b: 0.0266, c: "#22d3ee" },
  { id: "He", f: "He", a: 0.034, b: 0.0237, c: "#a78bfa" },
  { id: "N2", f: "N₂", a: 1.39, b: 0.0391, c: "#60a5fa" },
  { id: "CO2", f: "CO₂", a: 3.59, b: 0.0427, c: "#4ade80" },
];

// Vapour pressure of liquid CO₂ (°C, atm), rounded data-table values.
export const CO2_VP = [[-50, 6.7], [-40, 9.9], [-30, 14.1], [-20, 19.4], [-10, 26.1], [0, 34.4], [10, 44.4], [20, 56.5], [25, 63.5], [30, 71.2], [31.1, 72.8]];

/* ---------- worked examples ---------- */

export const EXAMPLES = [
  { law: "Boyle's law", q: "A gas occupies 2.0 L at 1.0 atm. Find its volume when the pressure is increased to 2.0 atm at constant temperature.", steps: [["Given", "V₁ = 2.0 L, P₁ = 1.0 atm, P₂ = 2.0 atm"], ["Formula", "P₁V₁ = P₂V₂"], ["Substitute", "V₂ = (1.0 × 2.0) / 2.0"], ["Answer", "V₂ = 1.0 L"]] },
  { law: "Charles's law", q: "A gas has a volume of 300 mL at 300 K. Find its volume at 450 K at constant pressure.", steps: [["Given", "V₁ = 300 mL, T₁ = 300 K, T₂ = 450 K"], ["Formula", "V₁/T₁ = V₂/T₂"], ["Substitute", "V₂ = (300 × 450) / 300"], ["Answer", "V₂ = 450 mL"]] },
  { law: "Ideal gas equation", q: "Find the volume occupied by 1.0 mol of an ideal gas at 300 K and 1.0 atm. R = 0.0821 L atm mol⁻¹ K⁻¹.", steps: [["Given", "n = 1.0 mol, T = 300 K, P = 1.0 atm"], ["Formula", "V = nRT / P"], ["Substitute", "V = (1.0 × 0.0821 × 300) / 1.0"], ["Answer", "V = 24.63 L"]] },
  { law: "Dalton's law", q: "A mixture contains oxygen at 0.30 atm and nitrogen at 0.70 atm. Find the total pressure.", steps: [["Given", "p(O₂) = 0.30 atm, p(N₂) = 0.70 atm"], ["Formula", "P(total) = p₁ + p₂"], ["Substitute", "P(total) = 0.30 + 0.70"], ["Answer", "P(total) = 1.00 atm"]] },
  { law: "Graham's law", q: "Compare the rates of effusion of hydrogen (M = 2) and oxygen (M = 32).", steps: [["Given", "M(H₂) = 2, M(O₂) = 32"], ["Formula", "r₁/r₂ = √(M₂/M₁)"], ["Substitute", "r(H₂)/r(O₂) = √(32/2) = √16"], ["Answer", "Hydrogen effuses 4 times as fast as oxygen"]] },
];

/* ---------- applications and careers ---------- */

export const everyday = [
  { ic: "🚗", t: "Tyres", where: "Cars, bikes, buses", why: "Air pressure supports the vehicle, and it changes with temperature." },
  { ic: "🎈", t: "Balloons", where: "Parties, weather stations", why: "Gas volume changes with temperature and with the amount of gas." },
  { ic: "🤿", t: "Scuba diving", where: "Underwater", why: "Pressure–volume relationships are important for safe breathing and gas handling." },
  { ic: "🏥", t: "Medical oxygen", where: "Hospitals, ambulances", why: "Oxygen is stored under pressure and supplied through pressure regulators." },
  { ic: "🌦️", t: "Weather", where: "The atmosphere", why: "Pressure, temperature and gas composition are central to meteorology." },
  { ic: "🍳", t: "Cooking gas", where: "Kitchens", why: "LPG is stored as a liquid under pressure and leaves the cylinder as a gas." },
];

export const industrial = [
  { t: "Gas storage", d: "Cylinders and tanks are sized and rated using gas laws." },
  { t: "Gas transport", d: "Pipelines and tankers depend on pressure, temperature and real-gas behaviour." },
  { t: "Reaction design", d: "Reactors for gases such as ammonia are designed using pressure and temperature relationships." },
  { t: "Gas separation", d: "Differences in liquefaction and diffusion help separate gas mixtures." },
  { t: "Pollution monitoring", d: "Partial pressures and concentrations of gases are measured in air-quality work." },
];

export const higherEd = [
  { t: "Physical chemistry", d: "Gas laws, kinetic theory and thermodynamics.", c: "c1" },
  { t: "Chemical engineering", d: "Industrial reactors, gas storage and separation.", c: "c2" },
  { t: "Environmental science", d: "Air pollution and gas monitoring.", c: "c3" },
  { t: "Atmospheric science", d: "Pressure, temperature and composition of the air.", c: "c1" },
  { t: "Petroleum & natural gas", d: "Gas production, compression and transport.", c: "c2" },
  { t: "Pharma, materials & safety", d: "Sterile gases, material synthesis and process safety.", c: "c3" },
];

export const globalOps = [
  { i: "🛢️", t: "Natural gas, LPG and petroleum technology." },
  { i: "🏭", t: "Chemical process industries and industrial-gas production." },
  { i: "💊", t: "Pharmaceutical manufacturing and clean-room gas systems." },
  { i: "🌍", t: "Environmental testing and atmospheric research." },
  { i: "🧪", t: "Laboratory measurement and instrumentation." },
  { i: "🦺", t: "Process safety for compressed and flammable gases." },
];

export const skills = ["Unit conversion", "Problem solving", "Graph reading", "Laboratory measurement", "Process safety", "Data handling", "Modelling", "Communication"];

/* ---------- questions ---------- */

export const thinkQs = [
  { q: "Why does a tyre's pressure rise after a long drive on a hot day?", a: "Friction and the hot road warm the air. The tyre's volume hardly changes, so pressure rises with kelvin temperature (P ∝ T)." },
  { q: "Why must we use kelvin and not °C in V₁/T₁ = V₂/T₂?", a: "Volume is proportional to absolute temperature. Celsius has an arbitrary zero, so doubling °C does not double the volume." },
  { q: "Why do gas bubbles grow as they rise in water?", a: "The pressure falls as the bubble rises, so its volume increases (Boyle's law)." },
  { q: "Why does a perfume smell reach the other side of the room?", a: "Its molecules move randomly and spread through the air — this is diffusion." },
  { q: "At the same temperature, do H₂ and O₂ molecules have the same energy and the same speed?", a: "They have the same average translational kinetic energy, but not the same speed: the lighter H₂ molecules move faster." },
  { q: "Why do real gases behave most differently from ideal gases at high pressure and low temperature?", a: "Molecules are crowded, so their own volume matters, and they move slowly, so attractions matter." },
];

export const midQuizData = [
  { q: "At constant temperature, if the pressure of a gas is tripled, its volume becomes ________ decreases.", options: ["3 times", "one third", "7 times", "9 times"], correct: 1, explain: "Boyle's law: PV is constant." },
  { q: "27 °C in kelvin is…", options: ["27 K", "246 K", "300 K", "327 K"], correct: 2, explain: "27 + 273.15 ≈ 300 K." },
  { q: "Which value of R matches P in atm and V in litres?", options: ["8.314", "0.0821", "0.08314", "1.987"], correct: 1, explain: "R = 0.0821 L atm mol⁻¹ K⁻¹." },
  { q: "The dry-gas pressure for a gas collected over water is…", options: ["P(total) + P(water)", "P(total) − P(water)", "P(water) − P(total)", "P(total) × P(water)"], correct: 1, explain: "Subtract the water-vapour pressure." },
  { q: "Which gas effuses fastest?", options: ["O₂", "CO₂", "He", "N₂"], correct: 2, explain: "Helium has the lowest molar mass of these." },
];

export const fullQuizData = [
  { chapter: "Boyle's law", q: "Which quantity remains constant in Boyle's law?", options: ["Pressure", "Volume", "Temperature", "Density"], correct: 2, explain: "Boyle's law is stated at constant temperature (and fixed amount)." },
  { chapter: "Units", q: "The SI unit of pressure is:", options: ["atm", "pascal", "litre", "mmHg"], correct: 1, explain: "The SI unit is the pascal (Pa)." },
  { chapter: "Charles's law", q: "In Charles's law, volume is directly proportional to:", options: ["Pressure", "Celsius temperature", "Kelvin temperature", "Density"], correct: 2, explain: "Use absolute (kelvin) temperature." },
  { chapter: "Ideal gas", q: "The ideal gas equation is:", options: ["PV = nRT", "P/T = V", "PV = R/n", "PT = nRV"], correct: 0, explain: "PV = nRT." },
  { chapter: "Avogadro's law", q: "Equal gas volumes at the same temperature and pressure contain equal numbers of:", options: ["atoms only", "molecules", "grams", "ions only"], correct: 1, explain: "Avogadro's law is about molecules." },
  { chapter: "Partial pressure", q: "The total pressure of a mixture of non-reacting gases is described by:", options: ["Graham's law", "Dalton's law", "Boyle's law", "Charles's law"], correct: 1, explain: "Dalton: total = sum of partial pressures." },
  { chapter: "Kinetic theory", q: "The average translational kinetic energy of an ideal gas molecule depends on:", options: ["Molar mass", "Pressure only", "Absolute temperature", "Volume only"], correct: 2, explain: "Average KE = (3/2) kT." },
  { chapter: "Real gases", q: "Real gases generally show maximum deviation from ideal behaviour at:", options: ["Low pressure, high temperature", "High pressure, low temperature", "Low pressure only", "High temperature only"], correct: 1, explain: "Crowded and slow molecules deviate the most." },
  { chapter: "Compressibility", q: "The compressibility factor of an ideal gas is:", options: ["0", "1", "2", "Depends on molar mass"], correct: 1, explain: "Z = PV/nRT = 1 for an ideal gas." },
  { chapter: "Graham's law", q: "By Graham's law, the rate of effusion is inversely proportional to the square root of:", options: ["Pressure", "Volume", "Molar mass", "Temperature"], correct: 2, explain: "r ∝ 1/√M at the same T and P." },
];

export const tfItems = [
  { q: "Gas particles are far apart and move continuously.", a: true, why: "That is why gases are easy to compress." },
  { q: "Boyle's law applies at constant temperature.", a: true, why: "Temperature and amount are both fixed." },
  { q: "Charles's law works with temperature in degrees Celsius.", a: false, why: "Temperature must be in kelvin." },
  { q: "In a sealed rigid container, heating raises the pressure.", a: true, why: "P ∝ T at constant volume." },
  { q: "Dry gas pressure = total pressure + water-vapour pressure.", a: false, why: "Subtract the water-vapour pressure." },
  { q: "At the same temperature, all ideal gases have the same average speed.", a: false, why: "Same average kinetic energy — lighter molecules are faster." },
  { q: "A gas can be liquefied by pressure alone above its critical temperature.", a: false, why: "Above the critical temperature, pressure alone cannot liquefy it." },
  { q: "The van der Waals constant b accounts for molecular volume.", a: true, why: "a accounts for attraction, b for volume." },
];

export const flashcards = [
  ["What is the SI unit of pressure?", "Pascal (Pa)"],
  ["Which law relates pressure and volume at constant temperature?", "Boyle's law"],
  ["What is the SI unit of temperature?", "Kelvin (K)"],
  ["Write the ideal gas equation.", "PV = nRT"],
  ["Equal volumes at the same T and P contain equal numbers of molecules — whose law?", "Avogadro's law"],
  ["What is the sum of the partial pressures called?", "Total pressure"],
  ["What is the escape of gas through a tiny hole called?", "Effusion"],
  ["What is the value of Z for an ideal gas?", "1"],
  ["Which van der Waals constant accounts for attractions?", "a"],
  ["Which van der Waals constant accounts for molecular volume?", "b"],
  ["Which temperature scale is used in gas-law calculations?", "The kelvin scale"],
  ["Approximate molar volume at 273.15 K and 1 atm?", "22.4 L mol⁻¹"],
];

export const selfChecks = [
  "I can state and explain the four basic gas laws.",
  "I can convert Celsius temperature into kelvin.",
  "I can solve simple numerical problems using PV = nRT.",
  "I can calculate total pressure using Dalton's law.",
  "I can explain the assumptions of kinetic molecular theory.",
  "I can distinguish ideal and real gases.",
];

export const examTips = [
  "Boyle's law: pressure and volume are inversely proportional at constant temperature.",
  "Charles's law: volume and kelvin temperature are directly proportional at constant pressure.",
  "Pressure law: pressure and kelvin temperature are directly proportional at constant volume.",
  "Avogadro's law: volume is proportional to the number of moles at constant T and P.",
  "Ideal gas equation: PV = nRT — pick the R that matches your units.",
  "Dalton's law: total pressure equals the sum of the partial pressures.",
  "Graham's law: rate is inversely proportional to the square root of molar mass.",
  "Real gases deviate most at high pressure and low temperature.",
];

export const chain = ["Particles in motion", "Pressure", "Gas laws", "PV = nRT", "Mixtures", "Kinetic theory", "Real gases"];

export const MATCH_PAIRS = [
  ["Boyle's law", "P₁V₁ = P₂V₂"],
  ["Charles's law", "V₁/T₁ = V₂/T₂"],
  ["Gay-Lussac's law", "P₁/T₁ = P₂/T₂"],
  ["Avogadro's law", "V₁/n₁ = V₂/n₂"],
  ["Dalton's law", "P = p₁ + p₂ + …"],
  ["Graham's law", "r₁/r₂ = √(M₂/M₁)"],
];
