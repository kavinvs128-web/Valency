// Lesson 9 — Solutions. All lesson text and game data.

/* ---------- navigation ---------- */

export const sideNavItems = [
  { id: "so-hero", label: "Top" },
  { id: "so-sec-obj", label: "Learning outcomes" },
  { id: "so-sec-intro", label: "What is a solution?" },
  { id: "so-sec-types", label: "Kinds of solutions" },
  { id: "so-sec-conc", label: "Concentration" },
  { id: "so-sec-temp", label: "Temperature and units" },
  { id: "so-sec-prep", label: "Make and dilute" },
  { id: "so-sec-solub", label: "Solubility" },
  { id: "so-sec-henry", label: "Henry's law" },
  { id: "so-sec-raoult", label: "Raoult's law" },
  { id: "so-sec-ideal", label: "Ideal and non-ideal" },
  { id: "so-sec-coll", label: "Colligative properties" },
  { id: "so-sec-bpfp", label: "Boiling and freezing" },
  { id: "so-sec-osmosis", label: "Osmosis" },
  { id: "so-sec-ro", label: "Reverse osmosis" },
  { id: "so-sec-abn", label: "Abnormal molar mass" },
  { id: "so-sec-worked", label: "Worked examples" },
  { id: "so-sec-daily", label: "Everyday & industry" },
  { id: "so-sec-higher", label: "Higher education" },
  { id: "so-sec-global", label: "Careers" },
  { id: "so-sec-think", label: "Think & answer" },
  { id: "so-sec-quiz", label: "Quick quiz" },
  { id: "so-sec-check", label: "Self-evaluation" },
  { id: "so-sec-memory", label: "Memory sheet" },
];

export const objectives = [
  "Describe solutions and classify different types of solutions.",
  "Express concentration using percentage, ppm, mole fraction, molarity, molality, normality and formality.",
  "Prepare solutions by diluting stock solutions.",
  "Explain solubility and the factors affecting it.",
  "State and apply Henry's law and Raoult's law.",
  "Distinguish ideal and non-ideal solutions and explain deviations.",
  "Explain colligative properties and calculate molar mass.",
  "Explain osmosis, osmotic pressure, reverse osmosis and abnormal molar mass.",
];

/* ---------- prediction challenges ---------- */

export const PREDICT = {
  spoon: { q: "You stir sugar into water until it seems to vanish. You sip from the top of the glass, then from the bottom. What do you find?", options: ["The top is sweeter", "The bottom is sweeter", "Both are equally sweet"], correct: 2, why: "A solution is homogeneous: its composition is uniform throughout, so every sip is the same." },
  dilute: { q: "You add 900 mL of water to 100 mL of a 1.0 M solution. Compared with before, how many moles of solute does it hold?", options: ["Ten times fewer", "The same", "Ten times more"], correct: 1, why: "Only solvent was added. The moles of solute stay the same, which is why M₁V₁ = M₂V₂." },
  hot: { q: "A 0.10 M solution is warmed and expands slightly. What happens to its molarity and its molality?", options: ["Both stay the same", "Molarity falls, molality stays the same", "Molality falls, molarity stays the same"], correct: 1, why: "Molarity divides by volume, which changes with temperature. Molality uses the mass of solvent, which does not." },
  cool: { q: "A hot, nearly saturated potassium nitrate solution is cooled to room temperature. What do you see?", options: ["Nothing at all", "Crystals form", "More solid dissolves"], correct: 1, why: "Solubility falls as it cools, so the solution now holds more than it can, and the extra crystallises out." },
  henry: { q: "The CO₂ pressure above a soft drink is doubled at the same temperature. What happens to the dissolved CO₂?", options: ["It roughly doubles", "It is cut in half", "It does not change"], correct: 0, why: "Henry's law: at constant temperature, solubility is directly proportional to partial pressure." },
  fizz: { q: "Which fizzes more when you open it: a warm soft drink or a cold one?", options: ["The warm one", "The cold one", "They fizz the same"], correct: 0, why: "Gas solubility usually decreases as temperature rises, so the warm drink holds less CO₂ and loses it faster." },
  raoult: { q: "You dissolve sugar, which is non-volatile, in water. What happens to the vapour pressure of the water?", options: ["It rises", "It falls", "It stays the same"], correct: 1, why: "Sugar particles occupy part of the surface, so fewer water molecules escape: the vapour pressure is lowered." },
  warm: { q: "When two liquids are mixed, the solution gets warmer. What does that tell you about the A–B attractions?", options: ["Weaker than A–A and B–B", "Stronger than A–A and B–B", "Exactly the same as A–A and B–B"], correct: 1, why: "Warming means exothermic mixing: negative deviation, with A–B attractions stronger than A–A and B–B." },
  freeze: { q: "Which freezes at the lower temperature: 0.1 mol/kg glucose or 0.1 mol/kg NaCl in water?", options: ["Glucose", "NaCl", "They freeze at the same temperature"], correct: 1, why: "NaCl gives about two particles per formula unit, and freezing-point depression depends on the number of particles." },
  raisin: { q: "A shrivelled raisin is dropped into pure water. What happens?", options: ["It shrinks more", "It swells up", "Nothing happens"], correct: 1, why: "Water moves through the skin (a semipermeable membrane) from the pure water into the more concentrated raisin: osmosis." },
  ro: { q: "To make fresh water from seawater by reverse osmosis, the pressure applied to the seawater must be…", options: ["Smaller than its osmotic pressure", "Equal to its osmotic pressure", "Greater than its osmotic pressure"], correct: 2, why: "Only a pressure above the osmotic pressure can push water back through the membrane against osmosis." },
  dimer: { q: "Ethanoic acid molecules pair up (associate) in benzene. Is the van't Hoff factor above or below 1?", options: ["Above 1", "Below 1", "Exactly 1"], correct: 1, why: "Association reduces the number of particles, so the colligative effect is smaller than calculated: i < 1." },
};

/* ---------- sorting games ---------- */

export const SORT_CLASSES = {
  role: [
    { id: "solvent", label: "Solvent", tone: "#22d3ee" },
    { id: "solute", label: "Solute", tone: "#fb923c" },
  ],
  type: [
    { id: "gg", label: "Gas in gas", tone: "#22d3ee" },
    { id: "gl", label: "Gas in liquid", tone: "#4ade80" },
    { id: "ll", label: "Liquid in liquid", tone: "#fb923c" },
    { id: "sl", label: "Solid in liquid", tone: "#a78bfa" },
    { id: "ss", label: "Solid in solid", tone: "#facc15" },
  ],
  like: [
    { id: "yes", label: "Dissolves", tone: "#4ade80" },
    { id: "no", label: "Stays separate", tone: "#fb7185" },
  ],
  tdep: [
    { id: "dep", label: "Changes with temperature", tone: "#fb923c" },
    { id: "ind", label: "Independent of temperature", tone: "#22d3ee" },
  ],
  dev: [
    { id: "ideal", label: "Ideal", tone: "#facc15" },
    { id: "pos", label: "Positive deviation", tone: "#fb923c" },
    { id: "neg", label: "Negative deviation", tone: "#22d3ee" },
  ],
  coll: [
    { id: "yes", label: "Colligative", tone: "#4ade80" },
    { id: "no", label: "Not colligative", tone: "#fb7185" },
  ],
  ifac: [
    { id: "gt", label: "i > 1", tone: "#4ade80" },
    { id: "eq", label: "i ≈ 1", tone: "#facc15" },
    { id: "lt", label: "i < 1", tone: "#fb7185" },
  ],
};

export const SORT_ROLE = [
  { t: "Water in salt water", k: "solvent", why: "Water is present in the larger amount." },
  { t: "Salt in salt water", k: "solute", why: "Salt is present in the smaller amount." },
  { t: "Nitrogen in air (about 78 %)", k: "solvent", why: "It is the main component of air." },
  { t: "Oxygen in air (about 21 %)", k: "solute", why: "The smaller component." },
  { t: "Zinc in brass (the smaller part)", k: "solute", why: "Brass is mostly copper, with zinc as the smaller component." },
  { t: "Copper in brass (the larger part)", k: "solvent", why: "The larger component is generally the solvent." },
];

export const SORT_TYPE = [
  { t: "Air: oxygen and nitrogen", k: "gg", why: "Both are gases; the mixture is a gas." },
  { t: "Carbon dioxide in a soft drink", k: "gl", why: "A gas dissolved in a liquid." },
  { t: "Ethanol in water", k: "ll", why: "Both are liquids." },
  { t: "Salt in water", k: "sl", why: "A solid dissolved in a liquid." },
  { t: "Brass: zinc in copper", k: "ss", why: "Both are solids: a solid solution (an alloy)." },
  { t: "Oxygen dissolved in river water", k: "gl", why: "A gas in a liquid, which fish depend on." },
  { t: "Sugar in tea", k: "sl", why: "A solid dissolved in a liquid." },
  { t: "Vinegar: ethanoic acid in water", k: "ll", why: "Both are liquids." },
];

export const SORT_LIKE = [
  { t: "Sugar in water", k: "yes", why: "Sugar's –OH groups form hydrogen bonds with water." },
  { t: "Cooking oil in water", k: "no", why: "Oil is non-polar and cannot compete with water's hydrogen bonds." },
  { t: "Iodine in carbon tetrachloride", k: "yes", why: "Both are non-polar, so the attractions are compatible." },
  { t: "NaCl in hexane", k: "no", why: "Hexane is non-polar and cannot pull ions out of the crystal." },
  { t: "Ethanol in water", k: "yes", why: "Ethanol forms hydrogen bonds with water." },
  { t: "Wax in water", k: "no", why: "Non-polar wax and polar water do not mix." },
];

export const SORT_TDEP = [
  { t: "Molarity (mol per litre of solution)", k: "dep", why: "It divides by volume, which changes with temperature." },
  { t: "Molality (mol per kg of solvent)", k: "ind", why: "Mass does not change when you heat a solution." },
  { t: "Mole fraction", k: "ind", why: "It counts only moles." },
  { t: "Mass percentage (% w/w)", k: "ind", why: "It uses masses only." },
  { t: "Normality (equivalents per litre)", k: "dep", why: "It also divides by the volume of solution." },
  { t: "Parts per million by mass", k: "ind", why: "Mass divided by mass." },
];

export const SORT_DEV = [
  { t: "Benzene and toluene", k: "ideal", why: "Very similar molecules; the classic near-ideal pair." },
  { t: "A–B attractions weaker than A–A and B–B", k: "pos", why: "Molecules escape more easily: pressure higher than Raoult's law." },
  { t: "A–B attractions stronger than A–A and B–B", k: "neg", why: "Molecules hold on harder: pressure lower than Raoult's law." },
  { t: "ΔHmix > 0 (the mixture feels cooler)", k: "pos", why: "Endothermic mixing goes with positive deviation." },
  { t: "ΔHmix < 0 (the mixture warms up)", k: "neg", why: "Exothermic mixing goes with negative deviation." },
  { t: "ΔHmix = 0 and ΔVmix = 0", k: "ideal", why: "Both are zero for an ideal solution." },
];

export const SORT_COLL = [
  { t: "Elevation of boiling point", k: "yes", why: "Depends on the number of solute particles." },
  { t: "Viscosity of the solution", k: "no", why: "It depends on the kind of molecule, not only the number." },
  { t: "Osmotic pressure", k: "yes", why: "π = CRT depends on the concentration of particles." },
  { t: "Colour of the solution", k: "no", why: "Colour depends on what the solute is." },
  { t: "Depression of freezing point", k: "yes", why: "Depends on the number of solute particles." },
  { t: "Relative lowering of vapour pressure", k: "yes", why: "Equals the mole fraction of the solute." },
  { t: "Density of the solution", k: "no", why: "Depends on the mass of the particles, so on their identity." },
];

export const SORT_IFAC = [
  { t: "NaCl dissolving in water", k: "gt", why: "It dissociates into Na⁺ and Cl⁻: more particles." },
  { t: "Glucose in water", k: "eq", why: "It stays as one molecule: no association or dissociation." },
  { t: "Ethanoic acid forming dimers in benzene", k: "lt", why: "Association: fewer particles." },
  { t: "CaCl₂ in water", k: "gt", why: "It dissociates into three ions." },
  { t: "Urea in water", k: "eq", why: "A non-electrolyte: i is about 1." },
  { t: "Benzoic acid pairing up in benzene", k: "lt", why: "Pairs of molecules count as one particle." },
];

/* ---------- the nine kinds of solutions ---------- */

export const STATES = ["Gas", "Liquid", "Solid"];

// KINDS[solute][solvent]. extra: true means it is not in the lesson notes.
export const KINDS = {
  Gas: {
    Gas: { name: "Gas in gas", ex: "Air (oxygen and nitrogen)", note: "Any mixture of gases is a solution." },
    Liquid: { name: "Gas in liquid", ex: "Carbon dioxide in soft drinks", note: "Fish breathe oxygen dissolved in water." },
    Solid: { name: "Gas in solid", ex: "Hydrogen in palladium", note: "Palladium soaks up hydrogen like a sponge.", extra: true },
  },
  Liquid: {
    Gas: { name: "Liquid in gas", ex: "Water vapour in air (humid air)", note: "A little liquid evaporated into a gas.", extra: true },
    Liquid: { name: "Liquid in liquid", ex: "Ethanol in water", note: "Spirit and water mix in any proportion." },
    Solid: { name: "Liquid in solid", ex: "Mercury in sodium (an amalgam)", note: "A solid that has absorbed a liquid.", extra: true },
  },
  Solid: {
    Gas: { name: "Solid in gas", ex: "Camphor in nitrogen", note: "A solid that has sublimed into a gas.", extra: true },
    Liquid: { name: "Solid in liquid", ex: "Sugar or salt in water", note: "The most familiar kind." },
    Solid: { name: "Solid in solid", ex: "Brass (zinc in copper)", note: "Alloys are solid solutions." },
  },
};

/* ---------- concentration terms ---------- */

export const CONC_TERMS = [
  { id: "wPct", name: "Mass percentage (% w/w)", f: "(mass of solute ÷ mass of solution) × 100", dep: false },
  { id: "vPct", name: "Volume percentage (% v/v)", f: "(volume of solute ÷ volume of solution) × 100", dep: true },
  { id: "wvPct", name: "Mass by volume (% w/v)", f: "grams of solute in 100 mL of solution", dep: true },
  { id: "ppm", name: "Parts per million (ppm)", f: "(mass of solute ÷ mass of solution) × 10⁶", dep: false },
  { id: "x", name: "Mole fraction (x)", f: "moles of component ÷ total moles", dep: false },
  { id: "M", name: "Molarity (M)", f: "moles of solute ÷ volume of solution in litres", dep: true },
  { id: "m", name: "Molality (m)", f: "moles of solute ÷ mass of solvent in kg", dep: false },
  { id: "N", name: "Normality (N)", f: "gram equivalents ÷ volume of solution in litres", dep: true },
  { id: "F", name: "Formality (F)", f: "formula mass units ÷ volume of solution in litres", dep: true },
];

/* ---------- Make and dilute ---------- */

// Tasks for the solution-maker: the student works out the grams to weigh.
export const PREP_TASKS = [
  { solute: "NaCl", mm: 58.5, M: 0.2, V: 500 },
  { solute: "Glucose", mm: 180, M: 0.1, V: 250 },
  { solute: "NaOH", mm: 40, M: 0.5, V: 200 },
  { solute: "NaCl", mm: 58.5, M: 1.0, V: 100 },
  { solute: "Glucose", mm: 180, M: 0.25, V: 400 },
  { solute: "NaOH", mm: 40, M: 0.1, V: 1000 },
];

export const STOCKS = [
  { id: "s12", M1: 12, label: "12 M stock (like concentrated HCl)" },
  { id: "s6", M1: 6, label: "6 M stock" },
  { id: "s2", M1: 2, label: "2 M stock" },
];

/* ---------- worked examples ---------- */

export const EXAMPLES = [
  { law: "Molarity", q: "Find the molarity of 5.85 g NaCl in 500 mL of solution. Molar mass = 58.5 g mol⁻¹.", steps: [["Moles", "5.85 ÷ 58.5 = 0.10 mol"], ["Volume", "500 mL = 0.500 L"], ["Molarity", "M = 0.10 ÷ 0.500"], ["Answer", "0.20 M"]] },
  { law: "Molality", q: "Find the molality of 18 g glucose in 500 g water. Molar mass = 180 g mol⁻¹.", steps: [["Moles", "18 ÷ 180 = 0.10 mol"], ["Solvent mass", "500 g = 0.500 kg"], ["Molality", "m = 0.10 ÷ 0.500"], ["Answer", "0.20 mol kg⁻¹"]] },
  { law: "Dilution (extra)", q: "How much 2.0 M stock is needed to make 500 mL of 0.40 M solution?", steps: [["Moles stay constant", "M₁V₁ = M₂V₂"], ["Substitute", "2.0 × V₁ = 0.40 × 500"], ["Solve", "V₁ = 200 ÷ 2.0 = 100 mL"], ["Answer", "Take 100 mL of stock and add water to make 500 mL"]] },
  { law: "Mole fraction", q: "Find the mole fraction of ethanol when 2 mol ethanol is mixed with 3 mol water.", steps: [["Total moles", "2 + 3 = 5 mol"], ["Formula", "x = moles of ethanol ÷ total moles"], ["Answer", "x(ethanol) = 2 ÷ 5 = 0.4"]] },
  { law: "Henry's law", q: "If KH = 2.0 × 10⁵ atm and p = 0.20 atm, calculate x.", steps: [["Formula", "p = KH x, so x = p ÷ KH"], ["Substitute", "x = 0.20 ÷ (2.0 × 10⁵)"], ["Answer", "x = 1.0 × 10⁻⁶"]] },
  { law: "Boiling point elevation", q: "For m = 0.50 mol kg⁻¹ and Kb = 0.52 K kg mol⁻¹, find ΔTb.", steps: [["Formula", "ΔTb = Kb m"], ["Substitute", "ΔTb = 0.52 × 0.50"], ["Answer", "ΔTb = 0.26 K"]] },
  { law: "Freezing point depression", q: "For m = 0.20 mol kg⁻¹ and Kf = 1.86 K kg mol⁻¹, find ΔTf.", steps: [["Formula", "ΔTf = Kf m"], ["Substitute", "ΔTf = 1.86 × 0.20"], ["Answer", "ΔTf = 0.372 K"]] },
  { law: "Van't Hoff factor", q: "A solute has a normal molar mass of 60 g mol⁻¹ and an observed molar mass of 30 g mol⁻¹. Find i.", steps: [["Formula", "i = normal molar mass ÷ observed molar mass"], ["Substitute", "i = 60 ÷ 30"], ["Answer", "i = 2: the particle number has increased, commonly due to dissociation"]] },
  { law: "Practice: molarity", q: "Calculate the molarity of 9.8 g H₂SO₄ in 500 mL of solution (molar mass 98 g mol⁻¹).", steps: [["Moles", "9.8 ÷ 98 = 0.10 mol"], ["Volume", "0.500 L"], ["Answer", "M = 0.10 ÷ 0.500 = 0.20 M"]] },
  { law: "Practice: Henry's law", q: "A gas has p = 0.5 atm and KH = 1.0 × 10⁵ atm. Find its mole fraction.", steps: [["Formula", "x = p ÷ KH"], ["Substitute", "x = 0.5 ÷ (1.0 × 10⁵)"], ["Answer", "x = 5 × 10⁻⁶"]] },
  { law: "Practice: freezing point", q: "For m = 0.25 and Kf = 1.86 K kg mol⁻¹, calculate the freezing-point depression.", steps: [["Formula", "ΔTf = Kf m"], ["Substitute", "ΔTf = 1.86 × 0.25"], ["Answer", "ΔTf = 0.465 K"]] },
];

/* ---------- applications ---------- */

export const everyday = [
  { ic: "🥤", t: "Soft drinks", where: "Bottled cola and soda", why: "CO₂ is dissolved under high pressure (Henry's law). Open the bottle and the pressure drops, so gas escapes." },
  { ic: "💧", t: "Saline drips", where: "Hospitals", why: "A 0.9 % w/v NaCl solution matches the osmotic pressure of blood, so cells neither swell nor shrink." },
  { ic: "🚗", t: "Antifreeze", where: "Car radiators", why: "A dissolved solute lowers the freezing point of the coolant (and raises its boiling point)." },
  { ic: "🧂", t: "Salt on icy roads", where: "Cold countries", why: "Salt lowers the freezing point of water, so ice melts at temperatures below 0 °C." },
  { ic: "🚰", t: "Water purifiers", where: "Homes and desalination plants", why: "Reverse osmosis pushes water through a membrane against its osmotic pressure and leaves the salts behind." },
  { ic: "🥒", t: "Pickles and jam", where: "Kitchens", why: "Strong salt or sugar solutions draw water out of microbes by osmosis, which helps to preserve food." },
  { ic: "🤿", t: "Deep-sea diving", where: "Under the sea", why: "More pressure dissolves more gas in the blood, so divers must come up slowly." },
  { ic: "🌱", t: "Plant roots", where: "Fields and forests", why: "Water moves into root cells by osmosis because the cell sap is more concentrated than the soil water." },
];

export const industrial = [
  { t: "Medicines and saline", d: "Accurate concentration is essential in preparing medicines, saline solutions and laboratory reagents." },
  { t: "Carbonated drinks", d: "Bottled under pressure so that carbon dioxide stays dissolved." },
  { t: "Coolants", d: "Antifreeze lowers the freezing point of engine coolant." },
  { t: "Water treatment", d: "Reverse osmosis removes dissolved salts from brackish water and seawater." },
  { t: "Molar-mass determination", d: "Colligative properties help determine molar masses." },
];

export const higherEd = [
  { t: "Physical chemistry", d: "Thermodynamics of mixing, activity and phase equilibria.", c: "c1" },
  { t: "Chemical engineering", d: "Distillation, extraction, membranes and desalination.", c: "c2" },
  { t: "Pharmacy", d: "Drug solubility, dosing and intravenous fluids.", c: "c3" },
  { t: "Biochemistry & medicine", d: "Osmotic balance, dialysis and body fluids.", c: "c1" },
  { t: "Environmental science", d: "Water quality, gas exchange and desalination.", c: "c2" },
  { t: "Food technology", d: "Preservation with salt and sugar, and beverage carbonation.", c: "c3" },
];

export const globalOps = [
  { i: "💊", t: "Pharmaceutical formulation and quality control." },
  { i: "🚰", t: "Water treatment and desalination." },
  { i: "🥤", t: "Food and beverage processing." },
  { i: "🩺", t: "Clinical and hospital laboratories." },
  { i: "🏭", t: "Chemical process industries." },
  { i: "🔬", t: "Research in membranes and separation science." },
];

export const skills = ["Unit conversion", "Careful measurement", "Dilution calculations", "Graph reading", "Prediction", "Laboratory technique", "Safety habits", "Communication"];

/* ---------- questions ---------- */

export const thinkQs = [
  { q: "Why is molality used, rather than molarity, when a solution is studied over a range of temperatures?", a: "Molality uses the mass of solvent, which does not change when the solution is heated or cooled. Molarity uses volume, which does." },
  { q: "Why must you always add acid to water, never water to concentrated acid?", a: "Diluting a strong acid releases a lot of heat. Adding acid slowly to a large amount of water spreads the heat; adding water to acid can make the first drops boil and spit." },
  { q: "Why does a bottle of soda fizz when you open it?", a: "Opening the bottle lowers the pressure of CO₂ above the liquid. By Henry's law the solubility falls, so dissolved gas escapes as bubbles." },
  { q: "Why does salt on icy roads melt the ice?", a: "Dissolved salt lowers the freezing point of water, so at the same temperature the ice is above its new freezing point and melts." },
  { q: "Why do 0.1 mol/kg NaCl and 0.1 mol/kg glucose have different freezing points?", a: "Colligative properties depend on the number of particles. NaCl gives about two ions per formula unit, so the effect is nearly double." },
  { q: "Why can a pressure of 40 atm purify seawater, but 10 atm cannot?", a: "Seawater has an osmotic pressure of roughly 25–30 atm. Reverse osmosis only works when the applied pressure is greater than that." },
];

export const midQuizData = [
  { q: "A solution is a…", options: ["Heterogeneous mixture", "Homogeneous mixture", "Pure element", "Compound"], correct: 1, explain: "It has a uniform composition throughout." },
  { q: "Which unit changes when the temperature changes?", options: ["Molality", "Mole fraction", "Mass percentage", "Molarity"], correct: 3, explain: "Molarity depends on volume, which changes with temperature." },
  { q: "In M₁V₁ = M₂V₂, what stays constant on dilution?", options: ["Volume", "Moles of solute", "Concentration", "Mass of solvent"], correct: 1, explain: "Only solvent is added, so the moles of solute do not change." },
  { q: "Adding a non-volatile solute to a solvent…", options: ["Raises its vapour pressure", "Lowers its vapour pressure", "Does not change it", "Makes it zero"], correct: 1, explain: "Relative lowering of vapour pressure equals the mole fraction of the solute." },
  { q: "For a solute that dissociates in solution, the van't Hoff factor is…", options: ["Above 1", "Below 1", "Exactly 0", "Negative"], correct: 0, explain: "Dissociation increases the number of particles." },
];

// Correct positions are spread across A–D on purpose.
export const fullQuizData = [
  { chapter: "Basics", q: "A solution is a", options: ["Heterogeneous mixture", "Homogeneous mixture", "Pure element", "Compound"], correct: 1, explain: "A solution is a homogeneous mixture of two or more substances." },
  { chapter: "Units", q: "Which unit is based on solution volume?", options: ["Molality", "Mole fraction", "Mass percentage", "Molarity"], correct: 3, explain: "Molarity is moles of solute per litre of solution." },
  { chapter: "Units", q: "Which is independent of temperature?", options: ["Molality", "Molarity", "Volume percentage", "Normality"], correct: 0, explain: "Molality uses mass of solvent, which does not change with temperature." },
  { chapter: "Units", q: "The unit of molality is", options: ["mol L⁻¹", "g L⁻¹", "mol kg⁻¹", "atm"], correct: 2, explain: "Moles of solute per kilogram of solvent." },
  { chapter: "Henry's law", q: "Henry's law relates gas solubility to", options: ["Temperature only", "Partial pressure", "Density", "Viscosity"], correct: 1, explain: "The solubility of a gas is directly proportional to its partial pressure." },
  { chapter: "Ideal solutions", q: "For an ideal solution, ΔHmix is", options: ["Positive", "Negative", "Infinite", "Zero"], correct: 3, explain: "An ideal solution has zero enthalpy and volume change on mixing." },
  { chapter: "Raoult's law", q: "Raoult's law is", options: ["pA = xA pA°", "pA = KH xA", "pA = nRT", "pA = Kf m"], correct: 0, explain: "The partial vapour pressure equals the mole fraction times the pure vapour pressure." },
  { chapter: "Colligative", q: "Which is NOT a colligative property?", options: ["Osmotic pressure", "Boiling point elevation", "Viscosity", "Freezing point depression"], correct: 2, explain: "Viscosity depends on the kind of solute, not just the number of particles." },
  { chapter: "Colligative", q: "Boiling point elevation is", options: ["ΔTf = Kf m", "ΔTb = Kb m", "π = CRT", "p = KH x"], correct: 1, explain: "ΔTb = Kb m, where m is the molality." },
  { chapter: "Osmosis", q: "Reverse osmosis is used for", options: ["Sieving stones", "Combustion", "Rusting", "Water desalination"], correct: 3, explain: "A pressure above the osmotic pressure pushes water out of seawater through the membrane." },
  { chapter: "Van't Hoff", q: "For dissociation, the van't Hoff factor is generally", options: ["Above 1", "Below 1", "Zero", "Negative"], correct: 0, explain: "More particles means a larger colligative effect." },
  { chapter: "Osmosis", q: "Osmotic pressure is", options: ["ΔH = mcΔT", "M = mass ÷ volume", "π = CRT", "P = nRT"], correct: 2, explain: "π = CRT, where C is the molar concentration of the solute." },
];

export const tfItems = [
  { q: "A solution has a uniform composition throughout.", a: true, why: "It is a homogeneous mixture." },
  { q: "Molarity does not depend on temperature.", a: false, why: "Volume changes with temperature, so molarity changes." },
  { q: "On dilution, the number of moles of solute changes.", a: false, why: "Only the volume of solvent changes; moles are constant." },
  { q: "The solubility of most gases in liquids rises as the temperature rises.", a: false, why: "Gas solubility usually decreases with temperature." },
  { q: "An ideal solution has ΔHmix = 0 and ΔVmix = 0.", a: true, why: "Both are zero." },
  { q: "Positive deviation means A–B attractions are stronger than A–A and B–B.", a: false, why: "It means they are weaker." },
  { q: "Colligative properties depend on the number of solute particles.", a: true, why: "They do not depend on the chemical identity of the solute." },
  { q: "A van't Hoff factor below 1 suggests association of solute molecules.", a: true, why: "Association reduces the number of particles." },
];

export const flashcards = [
  ["What do we call the component present in the larger amount?", "The solvent"],
  ["What is the unit of molality?", "mol kg⁻¹"],
  ["Which concentration unit depends on temperature?", "Molarity"],
  ["What is conserved during dilution?", "Moles of solute"],
  ["Which law links gas solubility and pressure?", "Henry's law"],
  ["Which law links vapour pressure and mole fraction?", "Raoult's law"],
  ["ΔHmix for an ideal solution?", "Zero"],
  ["Name the four colligative properties.", "Vapour-pressure lowering, boiling elevation, freezing depression, osmotic pressure"],
  ["What is osmotic pressure?", "The minimum pressure needed to stop osmosis"],
  ["What does reverse osmosis need?", "A pressure above the osmotic pressure"],
  ["What does i > 1 suggest?", "Dissociation"],
  ["What does i < 1 suggest?", "Association"],
];

export const selfChecks = [
  "I can classify solutions and identify solute and solvent.",
  "I can calculate molarity, molality and mole fraction.",
  "I can solve dilution problems using M₁V₁ = M₂V₂.",
  "I can explain Henry's law and Raoult's law.",
  "I can distinguish ideal and non-ideal solutions.",
  "I can calculate boiling point elevation and freezing point depression.",
  "I can explain osmosis, osmotic pressure and reverse osmosis.",
  "I can explain abnormal molar mass using the van't Hoff factor.",
];

export const examTips = [
  "For every numerical, write: given data, required quantity, formula, substitution and final unit.",
  "Molarity uses volume of solution and changes with temperature; molality uses mass of solvent and does not.",
  "On dilution, moles are unchanged: M₁V₁ = M₂V₂.",
  "Always add acid to water, never water to concentrated acid.",
  "Henry's law: p = KH x. Raoult's law: pA = xA pA°.",
  "Positive deviation: weaker A–B, higher pressure. Negative deviation: stronger A–B, lower pressure.",
  "ΔTb = Kb m and ΔTf = Kf m, with m in mol kg⁻¹.",
  "Osmotic pressure π = CRT. Reverse osmosis needs a pressure above π.",
  "i > 1 means dissociation; i < 1 means association.",
  "Practise a graph comparing ideal, positive-deviation and negative-deviation behaviour.",
];

export const chain = ["Solutions", "Concentration units", "Solubility", "Henry's law", "Raoult's law", "Colligative properties", "Osmosis", "Van't Hoff factor"];

export const MATCH_PAIRS = [
  ["Molarity", "M = n ÷ V(L)"],
  ["Molality", "m = n ÷ mass of solvent (kg)"],
  ["Mole fraction", "xA = nA ÷ (nA + nB)"],
  ["Dilution", "M₁V₁ = M₂V₂"],
  ["Henry's law", "p = KH x"],
  ["Raoult's law", "pA = xA pA°"],
  ["Relative lowering", "(pA° − pA) ÷ pA° = xB"],
  ["Boiling point elevation", "ΔTb = Kb m"],
  ["Freezing point depression", "ΔTf = Kf m"],
  ["Osmotic pressure", "π = CRT"],
  ["Van't Hoff factor", "i = observed ÷ calculated property"],
];

/* ---------- media ---------- */

export const VIDEOS = {
  concentration: "solutions/Solutions and Concentration.mp4",
  laws: "solutions/Henry's Law and Raoult's Law.mp4",
  colligative: "solutions/Colligative Properties.mp4",
  osmosis: "solutions/Osmosis and Reverse Osmosis.mp4",
};
