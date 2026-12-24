// hydrogenData.js
// All the text content for Lesson 4 — Hydrogen (Class 11, Unit 4).
// Source: Class 11 Chemistry Unit 4 – Hydrogen (Tamil Nadu State Board, English medium) lesson notes.
// A few clearly labelled "extra" facts (density of ice, D2O values, ortho/para split) are standard textbook figures, rounded.

export const sideNavItems = [
  { id: "hy-hero", label: "Start" },
  { id: "hy-sec-obj", label: "Objectives" },
  { id: "hy-sec-intro", label: "Why hydrogen is special" },
  { id: "hy-sec-position", label: "Position in the periodic table" },
  { id: "hy-sec-isotopes", label: "Isotopes" },
  { id: "hy-sec-prep", label: "Preparation" },
  { id: "hy-sec-props", label: "Properties" },
  { id: "hy-sec-uses", label: "Uses" },
  { id: "hy-sec-hydrides", label: "Hydrides" },
  { id: "hy-sec-water", label: "Water" },
  { id: "hy-sec-hard", label: "Hard and soft water" },
  { id: "hy-sec-heavy", label: "Heavy water" },
  { id: "hy-sec-h2o2", label: "Hydrogen peroxide" },
  { id: "hy-sec-hbond", label: "Hydrogen bonding" },
  { id: "hy-sec-daily", label: "Everyday and industrial uses" },
  { id: "hy-sec-higher", label: "Higher education" },
  { id: "hy-sec-global", label: "Global opportunities" },
  { id: "hy-sec-activity", label: "Student activity" },
  { id: "hy-sec-think", label: "Think and answer" },
  { id: "hy-sec-quiz", label: "Quick quiz" },
  { id: "hy-sec-check", label: "Self-evaluation" },
  { id: "hy-sec-memory", label: "Memory sheet" },
];

export const objectives = [
  "Explain the unique position of hydrogen in the periodic table.",
  "Identify the isotopes of hydrogen and distinguish ortho- and para-hydrogen.",
  "Describe the preparation, properties and uses of hydrogen.",
  "Classify hydrides and explain the structure and properties of water.",
  "Differentiate temporary and permanent hardness and describe water-softening methods.",
  "Explain heavy water, hydrogen peroxide and hydrogen bonding.",
];

export const keyTerms = [
  { t: "Isotopes", d: "Atoms of the same element with the same number of protons but different numbers of neutrons.", c: "#fb923c" },
  { t: "Hydride", d: "A binary compound of hydrogen with another element.", c: "#22d3ee" },
  { t: "Hard water", d: "Water that does not lather easily because it contains dissolved calcium and/or magnesium ions.", c: "#a78bfa" },
  { t: "Hydrogen bond", d: "An attraction between hydrogen bonded to more electronegativity elements like N, O or F and a lone pair on another N, O or F.", c: "#4ade80" },
];

/* ---------- 2. intro ---------- */

// atoms counted from the molecular formula
export const HUNT = [
  { id: "water", name: "Water", f: "H₂O", H: 2, other: 1, otherLabel: "O" },
  { id: "methane", name: "Methane", f: "CH₄", H: 4, other: 1, otherLabel: "C" },
  { id: "ammonia", name: "Ammonia", f: "NH₃", H: 3, other: 1, otherLabel: "N" },
  { id: "ethanol", name: "Ethanol", f: "C₂H₆O", H: 6, other: 3, otherLabel: "C, O" },
  ];

/* ---------- 3. position ---------- */

// periods 1 to 3 of the table: [symbol, atomic number, group, period]
export const MINI_TABLE = [
  ["H", 1, 1, 1], ["He", 2, 18, 1],
  ["Li", 3, 1, 2], ["Be", 4, 2, 2], ["B", 5, 13, 2], ["C", 6, 14, 2], ["N", 7, 15, 2], ["O", 8, 16, 2], ["F", 9, 17, 2], ["Ne", 10, 18, 2],
  ["Na", 11, 1, 3], ["Mg", 12, 2, 3], ["Al", 13, 13, 3], ["Si", 14, 14, 3], ["P", 15, 15, 3], ["S", 16, 16, 3], ["Cl", 17, 17, 3], ["Ar", 18, 18, 3],
];

export const POSITION_MODES = [
  {
    id: "g1", label: "Like Group 1",
    head: "One valence electron, like the alkali metals",
    points: [
      "Hydrogen has the configuration 1s¹ — one valence electron, just like Li (2s¹) and Na (3s¹).",
      "It can lose that electron to form H⁺.",
      "It is therefore often placed above Group 1.",
    ],
    eq: "H → H⁺ + e⁻",
  },
  {
    id: "g17", label: "Like Group 17",
    head: "One electron short of a stable shell, like the halogens",
    points: [
      "Hydrogen needs one more electron to reach the stable, helium-like 1s² configuration.",
      "It can gain an electron to form H⁻ in ionic hydrides (for example NaH).",
      "Like the halogens, it also shares electrons in covalent bonds and forms diatomic molecules.",
    ],
    eq: "H + e⁻ → H⁻",
  },
  {
    id: "none", label: "Unlike both",
    head: "A one-of-a-kind element",
    points: [
      "Unlike the alkali metals, hydrogen is a non-metal.",
      "It forms positive and negative oxidation states, and shares electrons in covalent bonds.",
      "Its unique properties mean it does not fit perfectly into any one group.",
    ],
    eq: "H · H → H₂",
  },
];

export const positionRows = [
  ["Valence configuration", "ns¹ (Na: 3s¹)", "1s¹", "ns² np⁵ (Cl: 3s² 3p⁵)"],
  ["Typical ion formed", "M⁺ (Na⁺)", "H⁺ and H⁻", "X⁻ (Cl⁻)"],
  ["Nature", "Reactive metals", "Non-metal", "Reactive non-metals"],
  ["Usual form", "Solid metals", "H₂ gas", "Diatomic molecules (Cl₂)"],
];

/* ---------- 4. isotopes ---------- */

export const ISOTOPES = [
  { name: "Protium", sym: "H", mass: 1, p: 1, n: 0, stable: true, note: "Most abundant; ordinary hydrogen." },
  { name: "Deuterium", sym: "D", mass: 2, p: 1, n: 1, stable: true, note: "Stable; present in small amounts in natural water." },
  { name: "Tritium", sym: "T", mass: 3, p: 1, n: 2, stable: false, note: "Radioactive; used in specialised research." },
];

// approximate equilibrium para-hydrogen fraction of H2 at each temperature
export const ORTHO_PARA = [
  { K: 300, para: 25 },
  { K: 77, para: 52 },
  { K: 40, para: 89 },
  { K: 20, para: 99.8 },
];

/* ---------- 5/6. preparation and properties ---------- */

export const SPECIES = {
  H2: { label: "H₂", atoms: { H: 2 } },
  O2: { label: "O₂", atoms: { O: 2 } },
  H2O: { label: "H₂O", atoms: { H: 2, O: 1 } },
  Cl2: { label: "Cl₂", atoms: { Cl: 2 } },
  HCl: { label: "HCl", atoms: { H: 1, Cl: 1 } },
  N2: { label: "N₂", atoms: { N: 2 } },
  NH3: { label: "NH₃", atoms: { N: 1, H: 3 } },
  CuO: { label: "CuO", atoms: { Cu: 1, O: 1 } },
  Cu: { label: "Cu", atoms: { Cu: 1 } },
};

export const REACTIONS = [
  { id: "comb", name: "Combustion", left: ["H2", "O2"], right: ["H2O"], target: [2, 1, 2], arrow: "→", icon: "🔥", meaning: "Hydrogen burns in oxygen to form water and release energy." },
  { id: "cl", name: "With chlorine", left: ["H2", "Cl2"], right: ["HCl"], target: [1, 1, 2], arrow: "→", icon: "🟢", meaning: "Forms hydrogen chloride." },
  { id: "haber", name: "With nitrogen", left: ["N2", "H2"], right: ["NH3"], target: [1, 3, 2], arrow: "⇌", icon: "🌾", meaning: "Ammonia formation in the Haber process (a reversible reaction)." },
  { id: "red", name: "Reducing action", left: ["CuO", "H2"], right: ["Cu", "H2O"], target: [1, 1, 1, 1], arrow: "→", icon: "🧪", meaning: "Hydrogen reduces selected heated metal oxides — here it takes the oxygen from copper oxide." },
];

export const physicalProps = [
  ["Appearance", "Colourless, odourless and tasteless gas under ordinary conditions."],
  ["Density", "Very low — the lightest element."],
  ["Form", "Exists mainly as H₂; only slightly soluble in water."],
  ["Melting and boiling points", "Very low."],
];

/* ---------- 7. uses ---------- */

export const USES = [
  { ic: "🌾", t: "Ammonia manufacture", d: "Raw material in the Haber process; ammonia is used for fertilisers.", eq: "N₂ + 3H₂ ⇌ 2NH₃" },
  { ic: "🛢️", t: "Petroleum refining", d: "Used in hydrocracking and desulfurisation.", eq: "Heavy fractions → lighter products; sulphur removed" },
  { ic: "🧈", t: "Hydrogenation", d: "Used in selected industrial processes to add hydrogen to unsaturated compounds.", eq: "C=C + H₂ → C–C (with a catalyst)" },
  { ic: "🔋", t: "Fuel cells", d: "Generate electricity; water is the main point-of-use product.", eq: "2H₂ + O₂ → 2H₂O + electrical energy" },
  { ic: "⚙️", t: "Metallurgy", d: "A reducing agent in selected metal-processing operations.", eq: "CuO + H₂ → Cu + H₂O" },
  { ic: "🚀", t: "Rocket propulsion", d: "Liquid hydrogen is used with liquid oxygen in some rocket engines.", eq: "2H₂ + O₂ → 2H₂O + energy" },
  { ic: "⚡", t: "Energy storage", d: "Renewable electricity can be converted into hydrogen for later use.", eq: "Electricity → H₂ (stored) → electricity or heat" },
];

/* ---------- 8. hydrides ---------- */

export const HYDRIDE_TYPES = [
  "Ionic (saline)",
  "Covalent: electron-precise",
  "Covalent: electron-rich",
  "Covalent: electron-deficient",
  "Metallic / interstitial",
];

export const HYDRIDES = [
  { f: "NaH", name: "Sodium hydride", type: 0, why: "A very electropositive metal gives an ionic hydride containing H⁻ ions. It reacts with water to release hydrogen." },
  { f: "CaH₂", name: "Calcium hydride", type: 0, why: "Another ionic (saline) hydride with H⁻ ions; it reacts with water to release hydrogen." },
  { f: "CH₄", name: "Methane", type: 1, why: "Carbon has exactly the electrons needed for normal two-centre bonds — electron-precise." },
  { f: "NH₃", name: "Ammonia", type: 2, why: "Nitrogen has a lone pair left over after bonding — electron-rich." },
  { f: "H₂O", name: "Water", type: 2, why: "Oxygen has two lone pairs — electron-rich." },
  { f: "B₂H₆", name: "Diborane", type: 3, why: "Boron has fewer electrons than conventional two-centre bonds need — electron-deficient." },
  { f: "PdHₓ", name: "Palladium–hydrogen", type: 4, why: "Hydrogen sits in the spaces of the metal lattice and the composition can vary — metallic / interstitial." },
];

export const hydrideRows = [
  ["Ionic (saline)", "Usually formed by electropositive metals; contain H⁻ ions.", "NaH, CaH₂; react with water to release hydrogen."],
  ["Covalent (molecular)", "Hydrogen forms covalent bonds with non-metals and some metalloids.", "CH₄, NH₃, H₂O, HCl."],
  ["Metallic / interstitial", "Hydrogen occupies spaces in metal lattices; composition may vary.", "Some transition-metal hydrides; relevant to storage research."],
];

/* ---------- 9. water ---------- */

export const waterFacts = [
  "Pure water is colourless, odourless and nearly neutral at 25 °C.",
  "It has an unusually high boiling point and specific heat capacity compared with many similar-sized molecules.",
  "Ice is less dense than liquid water, so ice floats.",
  "Water is an excellent solvent for many ionic and polar substances.",
];

export const waterReactions = [
  ["Active metals", "2Na + 2H₂O → 2NaOH + H₂↑", "Sodium forms a metal hydroxide and hydrogen gas."],
  ["Some metal oxides", "CaO + H₂O → Ca(OH)₂", "Form hydroxides with water."],
  ["Some non-metal oxides", "SO₃ + H₂O → H₂SO₄", "Form acids with water."],
];

/* ---------- 10. hard water ---------- */

export const hardRows = [
  ["Temporary", "Calcium and magnesium hydrogencarbonates.", "Boiling; lime treatment (Clark's method)."],
  ["Permanent", "Calcium and magnesium chlorides or sulphates.", "Washing soda, zeolite / ion exchange."],
];

export const SOFTENING = [
  {
    id: "boil", label: "Boiling", kind: "ppt", removes: "Temporary hardness",
    how: "Heating decomposes the hydrogencarbonates and precipitates insoluble substances.",
    eq: "Ca(HCO₃)₂ → CaCO₃↓ + H₂O + CO₂↑",
    out: "CaCO₃ precipitate (scale)",
  },
  {
    id: "clark", label: "Clark's method", kind: "ppt", removes: "Temporary hardness",
    how: "A calculated amount of lime, Ca(OH)₂, precipitates CaCO₃ and Mg(OH)₂.",
    eq: "Ca(HCO₃)₂ + Ca(OH)₂ → 2CaCO₃↓ + 2H₂O",
    out: "CaCO₃ and Mg(OH)₂ precipitates",
  },
  {
    id: "soda", label: "Washing soda", kind: "ppt", removes: "Permanent hardness",
    how: "Sodium carbonate precipitates calcium and magnesium as insoluble carbonates.",
    eq: "CaCl₂ + Na₂CO₃ → CaCO₃↓ + 2NaCl",
    out: "CaCO₃ and MgCO₃ precipitates",
  },
  {
    id: "zeolite", label: "Zeolite / ion exchange", kind: "swap", removes: "Permanent hardness",
    how: "Calcium and magnesium ions are exchanged for sodium (or other suitable) ions.",
    eq: "Ca²⁺ + Na₂Z → CaZ + 2Na⁺   (Z = zeolite framework)",
    out: "Ca²⁺ and Mg²⁺ stay on the zeolite; Na⁺ goes into the water",
  },
];

export const hardApplications = "Softening prevents scale in kettles, heaters, pipes and boilers, and supports quality in textile, paper, food and laboratory processes.";

/* ---------- 11. heavy water ---------- */

export const WATER_COMPARE = {
  h2o: { name: "Ordinary water", f: "H₂O", density: "1.00 g/cm³", bp: "100 °C", mp: "0 °C", dens: 1.0 },
  d2o: { name: "Heavy water", f: "D₂O", density: "1.11 g/cm³", bp: "101.4 °C", mp: "3.8 °C", dens: 1.11 },
};

export const heavyPoints = [
  "Occurs naturally in small amounts in ordinary water; concentrated by specialised industrial processes.",
  "Has greater density and a higher boiling point than ordinary water.",
  "Used as a moderator and/or coolant in certain nuclear reactors and in scientific research.",
  "Not ordinary drinking water for routine use; large amounts can affect biological processes.",
];

/* ---------- 12. hydrogen peroxide ---------- */

export const peroxideProps = [
  "Pale blue in pure form; commonly met as a dilute aqueous solution.",
  "An oxidising agent, and it can act as a reducing agent in some reactions.",
  "Miscible with water; decomposes slowly, faster with light, heat and some catalysts.",
];

export const peroxideUses = [
  { ic: "👕", t: "Bleaching", d: "Textiles and paper pulp." },
  { ic: "🧴", t: "Disinfection", d: "Approved disinfection products." },
  { ic: "🚰", t: "Wastewater treatment", d: "Controlled oxidation of pollutants." },
  { ic: "⚗️", t: "Chemical synthesis", d: "Used as an oxidising agent." },
];

/* ---------- 13. hydrogen bonding ---------- */

export const HBOND_TYPES = {
  inter: {
    label: "Intermolecular",
    meaning: "Between different molecules.",
    example: "Between water molecules; contributes to its high boiling point.",
  },
  intra: {
    label: "Intramolecular",
    meaning: "Within the same molecule.",
    example: "Found in suitably arranged molecules, including some ortho-substituted compounds (for example o-nitrophenol).",
  },
};

// boiling points of the Group 16 hydrides (°C, rounded)
export const BOILING = [
  { f: "H₂O", el: "O", bp: 100 },
  { f: "H₂S", el: "S", bp: -60 },
  { f: "H₂Se", el: "Se", bp: -41 },
  { f: "H₂Te", el: "Te", bp: -2 },
];

export const hbondExplains = [
  "The unusually high boiling point of water.",
  "The structure and properties of proteins and nucleic acids.",
  "Solubility, viscosity and other physical properties.",
];

/* ---------- 14. everyday + industrial ---------- */

export const everyday = [
  { ic: "💧", t: "Hydrogen in water", where: "Drinking, cooking, washing", why: "Hydrogen is part of water molecules." },
  { ic: "🔋", t: "Fuel cells", where: "Some transport and backup power", why: "Convert chemical energy into electricity." },
  { ic: "🌾", t: "Ammonia", where: "Fertilisers and agriculture", why: "Hydrogen is a feedstock for ammonia." },
  { ic: "🫖", t: "Water hardness", where: "Kettles, taps, boilers", why: "Scale reduces heating efficiency." },
  { ic: "🧴", t: "Hydrogen peroxide", where: "Selected disinfectants and bleaches", why: "Oxidising action removes colour or microbes." },
  { ic: "🧬", t: "Hydrogen bonding", where: "Water and biological molecules", why: "Influences boiling point and structure." },
];

export const industrial = [
  { t: "Fertiliser industry", d: "Hydrogen combines with nitrogen to manufacture ammonia(Haber process)." },
  { t: "Refineries", d: "Removes sulphur and helps convert heavy hydrocarbon fractions into lighter products." },
  { t: "Chemical processing", d: "Hydrogenation is used in selected chemical and food-processing applications." },
  { t: "Energy", d: "Fuel cells and hydrogen storage are being developed for transport, industry and grid balancing." },
  { t: "Water treatment", d: "Hydrogen peroxide is used in controlled oxidation and treatment." },
  { t: "Nuclear power", d: "Heavy water is used in selected reactor designs." },
];

/* ---------- 15/16. higher education + global ---------- */

export const higherEd = [
  { t: "Physical chemistry", d: "Isotopes, molecular structure, bonding, equilibrium and redox chemistry.", c: "c1" },
  { t: "Inorganic chemistry", d: "Hydrides, oxidation states and coordination chemistry.", c: "c2" },
  { t: "Organic chemistry", d: "Hydrogenation, reduction and catalytic mechanisms.", c: "c3" },
  { t: "Environmental chemistry", d: "Green hydrogen, water purification and life-cycle assessment.", c: "c1" },
  { t: "Materials science", d: "Metal hydrides, hydrogen-storage materials and fuel-cell membranes.", c: "c2" },
  { t: "Nuclear science", d: "Deuterium, tritium and heavy-water applications.", c: "c3" },
];

export const globalOps = [
  { i: "🌱", t: "Green hydrogen production and renewable-energy integration." },
  { i: "🏭", t: "Electrolyser design, operation and maintenance." },
  { i: "🚌", t: "Fuel-cell development for transport and stationary power." },
  { i: "🛢️", t: "Hydrogen storage, compression, transport and materials compatibility." },
  { i: "⚙️", t: "Refinery, fertiliser and chemical-process engineering." },
  { i: "🚰", t: "Water treatment, environmental monitoring and industrial safety." },
  { i: "🔬", t: "Research in fusion science, isotope chemistry and advanced materials." },
];

export const skills = ["Chemistry", "Physics", "Mathematics", "Process control", "Instrumentation", "Data analysis", "Laboratory safety", "Engineering fundamentals"];

/* ---------- 18. think and answer ---------- */

export const thinkQs = [
  {
    q: "Why does hydrogen show similarities to both Group 1 and Group 17 elements?",
    a: "It has one valence electron (1s¹) and can lose it to form H⁺, like Group 1. It is also one electron short of the helium-like 1s² configuration, so it can gain an electron to form H⁻ and share electrons in covalent bonds, like Group 17.",
  },
  {
    q: "Why is tritium different from protium and deuterium?",
    a: "Tritium has two neutrons (with one proton), and its nucleus is unstable, so it is radioactive. Protium and deuterium are stable.",
  },
  {
    q: "How does temporary hardness differ from permanent hardness?",
    a: "Temporary hardness is caused by calcium and magnesium hydrogencarbonates and is removed by boiling or Clark's method. Permanent hardness is caused by their chlorides or sulphates and needs washing soda or zeolite / ion exchange.",
  },
  {
    q: "Why is hydrogen considered a possible energy carrier for a low-carbon future?",
    a: "In a fuel cell it produces electricity with water as the main point-of-use product, and it can be made by electrolysis using renewable electricity and stored. The climate benefit depends on the electricity source and the whole production chain.",
  },
  {
    q: "How does hydrogen bonding influence the properties of water?",
    a: "It gives water an unusually high boiling point and specific heat capacity, makes ice less dense than liquid water (so ice floats), and helps water dissolve many polar and ionic substances.",
  },
];

/* ---------- 19. quizzes ---------- */

export const midQuizData = [
  { q: "How many neutrons does tritium have?", options: ["0", "1", "2", "3"], correct: 2, explain: "Tritium is ³H: mass number 3 minus 1 proton leaves 2 neutrons." },
  { q: "B₂H₆ is an example of which kind of covalent hydride?", options: ["Electron-precise", "Electron-rich", "Electron-deficient", "Ionic"], correct: 2, explain: "Boron has fewer electrons than conventional two-centre bonds need, so B₂H₆ is electron-deficient." },
  { q: "When water is electrolysed, what is the volume ratio H₂ : O₂?", options: ["1 : 1", "2 : 1", "1 : 2", "3 : 1"], correct: 1, explain: "2H₂O → 2H₂ + O₂, so twice as much hydrogen gas forms as oxygen." },
  { q: "Why does ice float on liquid water?", options: ["Ice is less dense than liquid water", "Ice is heavier than liquid water", "Ice contains no hydrogen", "Ice dissolves in water"], correct: 0, explain: "In ice, hydrogen bonds hold the molecules in an open arrangement, so ice is less dense than liquid water." },
  { q: "In some nuclear reactors, heavy water is used as…", options: ["a moderator and/or coolant", "the fuel", "an indicator", "a bleaching agent"], correct: 0, explain: "Heavy water (D₂O) is used as a moderator and/or coolant in certain reactor designs." },
];

export const fullQuizData = [
  { chapter: "Atomic number", q: "Atomic number of hydrogen?", options: ["0", "1", "2", "3"], correct: 1, explain: "Hydrogen has one proton, so its atomic number is 1." },
  { chapter: "Isotopes", q: "Most abundant isotope?", options: ["Tritium", "Deuterium", "Protium", "Helium"], correct: 2, explain: "Protium (¹H) is the most abundant isotope — it is ordinary hydrogen." },
  { chapter: "Isotopes", q: "Which isotope is radioactive?", options: ["Protium", "Deuterium", "Tritium", "All stable"], correct: 2, explain: "Tritium (1 proton, 2 neutrons) is radioactive." },
  { chapter: "Molecular hydrogen", q: "Formula of hydrogen gas?", options: ["H", "H₂", "H₃", "H₂O"], correct: 1, explain: "Hydrogen gas exists mainly as diatomic H₂ molecules." },
  { chapter: "Heavy water", q: "Heavy water is:", options: ["H₂O₂", "D₂O", "HDO₂", "H₃O"], correct: 1, explain: "Heavy water is D₂O — deuterium replaces ordinary hydrogen." },
  { chapter: "Hard water", q: "Temporary hardness is mainly due to:", options: ["Chlorides", "Sulphates", "Hydrogencarbonates", "Nitrates"], correct: 2, explain: "Temporary hardness is due to calcium and magnesium hydrogencarbonates; boiling removes it." },
  { chapter: "Uses of hydrogen", q: "Industrial ammonia manufacture uses:", options: ["Contact process", "Haber process", "Solvay process", "Ostwald process"], correct: 1, explain: "The Haber process: N₂ + 3H₂ ⇌ 2NH₃." },
  { chapter: "Hydrogen peroxide", q: "Formula of hydrogen peroxide?", options: ["HO", "H₂O", "H₂O₂", "H₃O₂"], correct: 2, explain: "Hydrogen peroxide is H₂O₂." },
  { chapter: "Hydrogen bonding", q: "Hydrogen bonding is important in:", options: ["Water", "Sodium", "Argon", "Neon"], correct: 0, explain: "Hydrogen bonding strongly affects water and biological molecules." },
  { chapter: "Preparation", q: "A common laboratory preparation uses zinc and:", options: ["Dilute HCl", "NaCl", "Ethanol", "Nitrogen"], correct: 0, explain: "Zn + 2HCl → ZnCl₂ + H₂↑." },
];

/* ---------- 20. self-evaluation ---------- */

export const tfItems = [
  { q: "Hydrogen has one proton in its nucleus.", a: true, why: "Atomic number 1 means one proton." },
  { q: "Deuterium contains two neutrons.", a: false, why: "Deuterium has one neutron. Tritium has two." },
  { q: "Hydrogen gas is normally diatomic.", a: true, why: "It exists mainly as H₂ molecules." },
  { q: "Hydrogen is used in ammonia manufacture.", a: true, why: "It is the raw material in the Haber process." },
  { q: "Permanent hardness is mainly due to hydrogencarbonates.", a: false, why: "That is temporary hardness. Permanent hardness is mainly chlorides and sulphates of calcium and magnesium." },
  { q: "Heavy water has the formula D₂O.", a: true, why: "Deuterium replaces ordinary hydrogen." },
  { q: "Hydrogen peroxide can release oxygen on decomposition.", a: true, why: "2H₂O₂ → 2H₂O + O₂." },
  { q: "Hydrogen bonding occurs only between ions.", a: false, why: "It occurs between molecules (or within a molecule) when hydrogen is bonded to N, O or F." },
];

export const flashcards = [
  ["Atomic number of hydrogen?", "1"],
  ["Isotope with no neutron?", "Protium"],
  ["Isotope with one neutron?", "Deuterium"],
  ["Radioactive isotope?", "Tritium"],
  ["Formula of heavy water?", "D₂O"],
  ["Formula of hydrogen gas?", "H₂"],
  ["Process used to manufacture ammonia?", "Haber process"],
  ["Negative ion in ionic hydrides?", "H⁻"],
  ["Ions mainly responsible for hard water?", "Ca²⁺ and Mg²⁺"],
  ["Method removing temporary hardness by heating?", "Boiling"],
  ["Formula of hydrogen peroxide?", "H₂O₂"],
  ["Gas released when H₂O₂ decomposes?", "Oxygen"],
  ["Interaction responsible for water's high boiling point?", "Hydrogen bonding"],
  ["Product when hydrogen burns in oxygen?", "Water"],
  ["Two spin forms of molecular hydrogen?", "Ortho and para"],
];

/* ---------- 21. memory sheet ---------- */

export const examTips = [
  "Practise isotope notation and neutron-number calculations.",
  "Learn equations for hydrogen preparation, combustion and hydrogen peroxide decomposition.",
  "Compare ionic, covalent and metallic hydrides.",
  "Distinguish temporary and permanent hardness with causes and removal methods.",
  "Learn formula, properties and uses of heavy water and hydrogen peroxide.",
  "Practise diagrams for water structure and hydrogen bonding.",
  "Include safety precautions when describing experiments involving hydrogen or concentrated hydrogen peroxide.",
];

export const chain = [
  "Atomic structure", "Isotopes", "Preparation", "Properties and uses", "Hydrides",
  "Water", "Hardness", "Heavy water and H₂O₂", "Hydrogen bonding",
];
