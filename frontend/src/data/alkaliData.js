// alkaliData.js
// Text content for Lesson 5 — Alkali and Alkaline Earth Metals (Class 11).
// Source: Class 11 Chemistry Lesson 5 (Tamil Nadu State Board, English medium) video-lesson notes.
// Items marked "extra" on screen (radius / ionisation / hydration values, Group 2 flame colours,
// diagonal relationship, Downs cell conditions) are standard textbook facts that are not in the notes.

export const sideNavItems = [
  { id: "al-hero", label: "Start" },
  { id: "al-sec-obj", label: "Learning outcomes" },
  { id: "al-sec-intro", label: "What are s-block elements?" },
  { id: "al-sec-g1", label: "Alkali metals" },
  { id: "al-sec-g2", label: "Alkaline earth metals" },
  { id: "al-sec-compare", label: "Group 1 vs Group 2" },
  { id: "al-sec-trends", label: "Periodic trends" },
  { id: "al-sec-occur", label: "Occurrence and extraction" },
  { id: "al-sec-na", label: "Sodium compounds" },
  { id: "al-sec-kmg", label: "Potassium and magnesium" },
  { id: "al-sec-ca", label: "Calcium compounds" },
  { id: "al-sec-bio", label: "Biological importance" },
  { id: "al-sec-daily", label: "Everyday and industrial uses" },
  { id: "al-sec-higher", label: "Higher education" },
  { id: "al-sec-global", label: "Global opportunities" },
  { id: "al-sec-activity", label: "Student activity" },
  { id: "al-sec-think", label: "Think and answer" },
  { id: "al-sec-quiz", label: "Quick quiz" },
  { id: "al-sec-check", label: "Self-evaluation" },
  { id: "al-sec-memory", label: "Memory sheet" },
];

export const objectives = [
  "Identify the position of s-block elements in the periodic table.",
  "Explain the electronic configurations and trends of Groups 1 and 2.",
  "Compare alkali and alkaline earth metals in physical and chemical properties.",
  "Describe important compounds of sodium, potassium, magnesium and calcium.",
  "Explain the biological, everyday and industrial importance of selected s-block elements.",
  "Connect the topic with higher education, materials science and modern technology.",
];

export const keyTerms = [
  { t: "s-block element", d: "An element in which the last electron enters an s-subshell.", c: "#fb923c" },
  { t: "Alkali metals", d: "Group 1: Li, Na, K, Rb, Cs, Fr. Configuration ns¹; they commonly form M⁺.", c: "#f472b6" },
  { t: "Alkaline earth metals", d: "Group 2: Be, Mg, Ca, Sr, Ba, Ra. Configuration ns²; they commonly form M²⁺.", c: "#22d3ee" },
  { t: "Electropositive", d: "Loses outer electrons easily to form positive ions (cations).", c: "#4ade80" },
];

/* ---------- elements ---------- */

// shells: electrons per shell. r = atomic (metallic) radius / pm, ie = first ionisation enthalpy kJ/mol,
// hyd = magnitude of hydration enthalpy of the ion kJ/mol. Rounded textbook values ("extra").
export const ELEMENTS = [
  { sym: "Li", name: "Lithium", z: 3, g: 1, period: 2, shells: [2, 1], config: "[He] 2s¹", r: 152, ie: 520, hyd: 506 },
  { sym: "Na", name: "Sodium", z: 11, g: 1, period: 3, shells: [2, 8, 1], config: "[Ne] 3s¹", r: 186, ie: 496, hyd: 406 },
  { sym: "K", name: "Potassium", z: 19, g: 1, period: 4, shells: [2, 8, 8, 1], config: "[Ar] 4s¹", r: 227, ie: 419, hyd: 330 },
  { sym: "Rb", name: "Rubidium", z: 37, g: 1, period: 5, shells: [2, 8, 18, 8, 1], config: "[Kr] 5s¹", r: 248, ie: 403, hyd: 310 },
  { sym: "Cs", name: "Caesium", z: 55, g: 1, period: 6, shells: [2, 8, 18, 18, 8, 1], config: "[Xe] 6s¹", r: 265, ie: 376, hyd: 276 },
  { sym: "Fr", name: "Francium", z: 87, g: 1, period: 7, shells: [2, 8, 18, 32, 18, 8, 1], config: "[Rn] 7s¹" },
  { sym: "Be", name: "Beryllium", z: 4, g: 2, period: 2, shells: [2, 2], config: "[He] 2s²", r: 112, ie: 899, hyd: 2494 },
  { sym: "Mg", name: "Magnesium", z: 12, g: 2, period: 3, shells: [2, 8, 2], config: "[Ne] 3s²", r: 160, ie: 737, hyd: 1921 },
  { sym: "Ca", name: "Calcium", z: 20, g: 2, period: 4, shells: [2, 8, 8, 2], config: "[Ar] 4s²", r: 197, ie: 590, hyd: 1577 },
  { sym: "Sr", name: "Strontium", z: 38, g: 2, period: 5, shells: [2, 8, 18, 8, 2], config: "[Kr] 5s²", r: 215, ie: 549, hyd: 1443 },
  { sym: "Ba", name: "Barium", z: 56, g: 2, period: 6, shells: [2, 8, 18, 18, 8, 2], config: "[Xe] 6s²", r: 222, ie: 503, hyd: 1305 },
  { sym: "Ra", name: "Radium", z: 88, g: 2, period: 7, shells: [2, 8, 18, 32, 18, 8, 2], config: "[Rn] 7s²" },
];

export const TRENDS = [
  { id: "r", label: "Atomic radius", unit: "pm", dir: "Increases down the group", why: "New electron shells are added.", color: "#22d3ee" },
  { id: "ie", label: "Ionisation enthalpy", unit: "kJ/mol", dir: "Generally decreases down the group", why: "Outer electrons are farther from the nucleus and more shielded.", color: "#fb923c" },
  { id: "hyd", label: "Hydration enthalpy (size)", unit: "kJ/mol", dir: "Magnitude generally decreases down the group", why: "Larger ions have lower charge density.", color: "#a78bfa" },
];

export const trendRows = [
  ["Atomic radius", "Increases", "New electron shells are added."],
  ["Ionisation enthalpy", "Generally decreases", "Outer electrons are farther from the nucleus and more shielded."],
  ["Metallic character", "Increases", "Loss of valence electrons becomes easier."],
  ["Reactivity", "Generally increases", "Outer electrons are removed more easily."],
  ["Hydration enthalpy (magnitude)", "Generally decreases", "Larger ions have lower charge density."],
];

export const g1Facts = [
  "One valence electron; common oxidation state +1.",
  "Soft metals — many can be cut with a knife (not a student activity).",
  "Relatively low densities and melting points compared with many metals.",
  "Reactivity generally increases down the group.",
  "Strong reducing agents. Their oxides and hydroxides are generally basic.",
];

export const g2Facts = [
  "General valence configuration ns²; common oxidation state +2.",
  "Generally harder, with higher melting points, than Group 1 metals.",
  "Less reactive than the Group 1 metal in the same period.",
  "Reactivity generally increases down the group.",
  "Called “alkaline earth” because their oxides and hydroxides are generally basic and many occur in the Earth's crust.",
];

export const anomalies = [
  { sym: "Li", title: "Lithium is the odd one in Group 1", why: "Very small size and high hydration enthalpy.", extra: "It resembles magnesium (a diagonal relationship): for example, both form nitrides." },
  { sym: "Be", title: "Beryllium is the odd one in Group 2", why: "Small size and high charge density.", extra: "It resembles aluminium (a diagonal relationship): for example, its hydroxide is amphoteric." },
];

export const compareRows = [
  ["Valence configuration", "ns¹", "ns²"],
  ["Common oxidation state", "+1", "+2"],
  ["Hardness", "Generally softer", "Generally harder"],
  ["Melting points", "Generally lower", "Generally higher"],
  ["Reaction with water", "Often vigorous; increases down group", "Generally less vigorous; increases down group"],
  ["Hydroxides", "MOH; strongly basic", "M(OH)₂; basic, with varying solubility"],
];

/* ---------- flame colours ---------- */

export const FLAMES = [
  { sym: "Li", name: "Lithium", colour: "Crimson red", hex: "#ef2f4f", g: 1 },
  { sym: "Na", name: "Sodium", colour: "Golden yellow", hex: "#ffc21a", g: 1 },
  { sym: "K", name: "Potassium", colour: "Lilac", hex: "#c4a1f5", g: 1 },
  { sym: "Rb", name: "Rubidium", colour: "Red-violet", hex: "#c0399f", g: 1 },
  { sym: "Cs", name: "Caesium", colour: "Blue-violet", hex: "#6d5cf0", g: 1 },
  { sym: "Ca", name: "Calcium", colour: "Brick red", hex: "#e4572e", g: 2, extra: true },
  { sym: "Sr", name: "Strontium", colour: "Crimson", hex: "#e11d48", g: 2, extra: true },
  { sym: "Ba", name: "Barium", colour: "Apple green", hex: "#86d93c", g: 2, extra: true },
];

/* ---------- water reactions ---------- */

// vigour 0 (none) .. 5 (violent)
export const WATER_METALS = [
  { sym: "Li", g: 1, vigour: 2, eq: "2Li + 2H₂O → 2LiOH + H₂↑", see: "Fizzes steadily and floats. The gentlest of Group 1." },
  { sym: "Na", g: 1, vigour: 3, flame: "gold", eq: "2Na + 2H₂O → 2NaOH + H₂↑", see: "Melts into a ball and darts about, fizzing. The hydrogen can catch fire, burning with a golden-yellow flame." },
  { sym: "K", g: 1, vigour: 5, flame: "lilac", eq: "2K + 2H₂O → 2KOH + H₂↑", see: "Very vigorous. The hydrogen ignites and burns with a lilac flame." },
  { sym: "Be", g: 2, vigour: 0, eq: "Be + H₂O → no reaction", see: "Beryllium does not react with water." },
  { sym: "Mg", g: 2, vigour: 1, eq: "Mg + 2H₂O → Mg(OH)₂ + H₂↑", see: "Very slow with cold water: only a few tiny bubbles.", hot: { vigour: 3, eq: "Mg + H₂O(steam) → MgO + H₂↑", see: "Much faster with steam, giving magnesium oxide and hydrogen." } },
  { sym: "Ca", g: 2, vigour: 2, eq: "Ca + 2H₂O → Ca(OH)₂ + H₂↑", see: "Bubbles steadily in cold water and the water turns cloudy." },
  { sym: "Sr", g: 2, vigour: 3, eq: "Sr + 2H₂O → Sr(OH)₂ + H₂↑", see: "Reacts faster than calcium in cold water." },
  { sym: "Ba", g: 2, vigour: 4, eq: "Ba + 2H₂O → Ba(OH)₂ + H₂↑", see: "The most vigorous of these Group 2 metals in cold water." },
];

/* ---------- occurrence ---------- */

export const MINERALS = [
  { metal: "Na", name: "Common salt", f: "NaCl", ic: "🧂", d: "The main source of sodium. Found in seawater and rock salt." },
  { metal: "Na", name: "Sodium nitrate", f: "NaNO₃", ic: "🏜️", d: "A sodium mineral found in dry desert deposits (Chile saltpetre)." },
  { metal: "K", name: "Sylvite", f: "KCl", ic: "💎", d: "A potassium chloride mineral and a source of potash." },
  { metal: "K", name: "Carnallite", f: "KCl·MgCl₂·6H₂O", ic: "🪨", d: "A mineral containing both potassium and magnesium." },
  { metal: "Mg", name: "Magnesite", f: "MgCO₃", ic: "⛰️", d: "A magnesium carbonate mineral. Magnesium also occurs in seawater." },
  { metal: "Mg", name: "Dolomite", f: "CaCO₃·MgCO₃", ic: "🗻", d: "A double carbonate of calcium and magnesium." },
  { metal: "Ca", name: "Limestone, chalk, marble", f: "CaCO₃", ic: "🏛️", d: "Three forms of calcium carbonate used in building and industry." },
  { metal: "Ca", name: "Gypsum", f: "CaSO₄·2H₂O", ic: "🤍", d: "Hydrated calcium sulphate, used in cement and plaster." },
];

/* ---------- compounds ---------- */

export const NA_COMPOUNDS = [
  { ic: "🧂", f: "NaCl", name: "Sodium chloride", common: "Common salt", uses: ["Source of sodium and chloride ions in the diet (in suitable amounts)", "Raw material for chlor-alkali manufacture and other sodium chemicals"] },
  { ic: "🧼", f: "NaOH", name: "Sodium hydroxide", common: "Caustic soda", uses: ["Made by electrolysis of brine (chlor-alkali process)", "Soap, paper, textile and chemical manufacture", "Highly corrosive"] },
  { ic: "🧺", f: "Na₂CO₃", name: "Sodium carbonate", common: "Washing soda (Na₂CO₃·10H₂O)", uses: ["Glass and detergents", "Paper manufacture", "Water softening"] },
  { ic: "🧁", f: "NaHCO₃", name: "Sodium hydrogen carbonate", common: "Baking soda", uses: ["Baking powder", "Some antacid products", "Selected fire extinguishers"] },
];

export const K_COMPOUNDS = [
  { ic: "🌱", f: "KCl", name: "Potassium chloride", d: "Important potash fertiliser and source of potassium." },
  { ic: "🔋", f: "KOH", name: "Potassium hydroxide", d: "Soft-soap manufacture and alkaline batteries." },
  { ic: "🌾", f: "KNO₃", name: "Potassium nitrate", d: "Fertilisers and selected industrial applications." },
  { ic: "🟣", f: "KMnO₄", name: "Potassium permanganate", d: "Strong oxidising agent for laboratory analysis and controlled water treatment." },
];

export const MG_COMPOUNDS = [
  { ic: "🔥", f: "MgO", name: "Magnesium oxide", d: "Refractory lining for high-temperature furnaces." },
  { ic: "🥛", f: "Mg(OH)₂", name: "Magnesium hydroxide (Milk of Magnesia)", d: "Some antacid products; flame-retardant filler." },
  { ic: "🛁", f: "MgSO₄·7H₂O", name: "Magnesium sulphate (Epsom salt)", d: "Agriculture and selected medical uses." },
  { ic: "🤸", f: "MgCO₃", name: "Magnesium carbonate", d: "Sports chalk, fillers and industrial products." },
];

export const CA_COMPOUNDS = [
  { f: "CaCO₃", common: "Limestone / chalk / marble", d: "Also in shells and coral. Used in cement and construction." },
  { f: "CaO", common: "Quicklime", d: "Cement, steelmaking and treating acidic soil." },
  { f: "Ca(OH)₂", common: "Slaked lime", d: "Whitewashing, water treatment and mortar." },
  { f: "CaSO₄·½H₂O", common: "Plaster of Paris", d: "Casts and moulds." },
  { f: "CaSO₄·2H₂O", common: "Gypsum", d: "Cement and plaster products." },
];

export const SULPHATE_USES = [
  {
    name: "Gypsum", f: "CaSO₄·2H₂O", ic: "🪨", tone: "#38bdf8",
    uses: [
      { ic: "🏗️", t: "Cement", d: "Added to Portland cement to slow down its setting." },
      { ic: "🔥", t: "Making plaster of Paris", d: "Heated to about 393 K, it loses water and becomes plaster of Paris." },
      { ic: "🧱", t: "Wall and ceiling boards", d: "Used in plasterboard (drywall) and false-ceiling panels." },
      { ic: "🌾", t: "Agriculture", d: "Improves alkaline soil and supplies calcium and sulphur to crops." },
      { ic: "🗿", t: "Carving", d: "Alabaster, a fine-grained form of gypsum, is carved into ornaments." },
    ],
  },
  {
    name: "Plaster of Paris", f: "CaSO₄·½H₂O", ic: "🩹", tone: "#fbbf24",
    uses: [
      { ic: "🦴", t: "Plaster casts", d: "Holds broken or sprained bones still while they heal." },
      { ic: "🦷", t: "Dentistry", d: "Makes models and impressions of teeth." },
      { ic: "🏺", t: "Moulds", d: "Moulds for pottery, ceramics and metal casting." },
      { ic: "🎭", t: "Statues and decoration", d: "Statues, toys, busts and ornamental ceiling work." },
      { ic: "🧰", t: "Building finish", d: "Gives walls and ceilings a smooth surface and fills small cracks." },
    ],
  },
];

export const LIME_STEPS = [
  { id: "heat", from: "CaCO₃", to: "CaO", name: "Heat limestone", eq: "CaCO₃ → CaO + CO₂↑", note: "Thermal decomposition gives quicklime and releases carbon dioxide." },
  { id: "slake", from: "CaO", to: "Ca(OH)₂", name: "Add water (slaking)", eq: "CaO + H₂O → Ca(OH)₂", note: "Quicklime reacts with water, giving out heat, to form slaked lime." },
  { id: "set", from: "Ca(OH)₂", to: "CaCO₃", name: "Take in CO₂", eq: "Ca(OH)₂ + CO₂ → CaCO₃ + H₂O", note: "Whitewash and lime mortar slowly absorb CO₂ and turn back into calcium carbonate.", extra: true },
];

// pairs for the "name it" game
export const NAME_PAIRS = [
  ["Caustic soda", "NaOH"],
  ["Washing soda", "Na₂CO₃·10H₂O"],
  ["Baking soda", "NaHCO₃"],
  ["Quicklime", "CaO"],
  ["Slaked lime", "Ca(OH)₂"],
  ["Plaster of Paris", "CaSO₄·½H₂O"],
];

/* ---------- biology ---------- */

export const BIO_IONS = [
  { id: "na", ion: "Na⁺", name: "Sodium ion", role: "Fluid balance and nerve impulse transmission.", color: "#fbbf24", spot: "nerve" },
  { id: "k", ion: "K⁺", name: "Potassium ion", role: "Major intracellular cation; nerve and muscle function.", color: "#c4a1f5", spot: "muscle" },
  { id: "mg", ion: "Mg²⁺", name: "Magnesium ion", role: "Central ion in chlorophyll; cofactor for many enzymes.", color: "#4ade80", spot: "leaf" },
  { id: "ca", ion: "Ca²⁺", name: "Calcium ion", role: "Bones and teeth, muscle contraction, blood clotting and cell signalling.", color: "#22d3ee", spot: "bone" },
];

/* ---------- applications ---------- */

export const everyday = [
  { ic: "🧂", t: "Sodium chloride", where: "Food seasoning and preservation", why: "Common sodium salt." },
  { ic: "🧁", t: "Sodium bicarbonate", where: "Baking and some antacid products", why: "Releases CO₂ on heating or with acids." },
  { ic: "🧺", t: "Sodium carbonate", where: "Detergents and water softening", why: "Helps remove hardness ions." },
  { ic: "🌾", t: "Potassium salts", where: "Crop fertilisers", why: "Potassium is an essential plant nutrient (the K in NPK)." },
  { ic: "🔥", t: "Magnesium compounds", where: "Antacid and refractory products", why: "Useful basic and heat-resistant compounds." },
  { ic: "🧱", t: "Calcium compounds", where: "Cement, plaster, chalk and lime", why: "Important construction materials." },
];

export const industrial = [
  { t: "Glass and detergents", d: "Sodium carbonate is used in glass manufacture and cleaning products." },
  { t: "Chlor-alkali", d: "Electrolysis of brine produces chlorine, hydrogen and sodium hydroxide." },
  { t: "Fertilisers", d: "Potassium salts are important potash fertilisers." },
  { t: "Steel and refractories", d: "Magnesium oxide lines furnaces; lime is used in steelmaking." },
  { t: "Cement and construction", d: "Limestone, quicklime, slaked lime, gypsum and plaster are key raw materials." },
  { t: "Water treatment", d: "Lime and soda ash are used in selected softening and pH-adjustment processes." },
];

export const higherEd = [
  { t: "Inorganic chemistry", d: "s-block trends, ionic bonding, lattice and hydration enthalpy, solubility.", c: "c1" },
  { t: "Analytical chemistry", d: "Flame tests and identification of metal ions.", c: "c2" },
  { t: "Materials science", d: "Ceramics, refractory oxides, glass and construction materials.", c: "c3" },
  { t: "Biochemistry", d: "Electrolyte balance, enzyme function, chlorophyll and mineral nutrition.", c: "c1" },
  { t: "Chemical engineering", d: "Electrolysis, brine processing, crystallisation and process control.", c: "c2" },
  { t: "Environmental chemistry", d: "Mineral resources, water softening, waste management and sustainable extraction.", c: "c3" },
];

export const globalOps = [
  { i: "🏭", t: "Glass, ceramics and advanced refractory-material manufacturing." },
  { i: "🌾", t: "Fertiliser production, soil science and agricultural chemistry." },
  { i: "⚗️", t: "Chemical-process industries, including chlor-alkali and inorganic chemicals." },
  { i: "🏗️", t: "Cement, lime, construction materials and quality-control laboratories." },
  { i: "🚰", t: "Water treatment, environmental testing and industrial safety." },
  { i: "🔋", t: "Research in batteries, functional materials and sustainable mineral processing." },
];

export const skills = ["Chemistry", "Mathematics", "Laboratory practice", "Process control", "Analytical instruments", "Safety procedures", "Data interpretation", "Communication"];

/* ---------- questions ---------- */

export const thinkQs = [
  { q: "Why are Group 1 metals more reactive down the group?", a: "Atoms get larger because shells are added. The single outer electron is farther from the nucleus and more shielded, so ionisation enthalpy falls and the electron is lost more easily." },
  { q: "Why does hydrogen not behave exactly like an alkali metal?", a: "Hydrogen also has one electron (1s¹), but it is a non-metal gas. Its ionisation enthalpy is much higher, it forms H₂ molecules and covalent compounds, and it can also gain an electron to form H⁻." },
  { q: "Compare the reactions of magnesium and calcium with water.", a: "Magnesium reacts very slowly with cold water and more readily with steam (forming MgO). Calcium reacts steadily with cold water, forming Ca(OH)₂ and hydrogen. Calcium is more reactive because it is lower in the group." },
  { q: "Why are sodium carbonate and sodium hydrogen carbonate useful in daily life?", a: "Sodium carbonate (washing soda) removes hardness ions and is used in detergents. Sodium hydrogen carbonate (baking soda) releases CO₂ on heating or with acids, which makes dough rise, and it is used in some antacids." },
  { q: "Explain the biological importance of Na⁺, K⁺, Mg²⁺ and Ca²⁺.", a: "Na⁺ helps fluid balance and nerve impulses. K⁺ is the major ion inside cells, needed for nerves and muscles. Mg²⁺ is at the centre of chlorophyll and helps many enzymes. Ca²⁺ builds bones and teeth and is needed for muscle contraction, clotting and cell signalling." },
];

export const midQuizData = [
  { q: "Which metal gives a lilac flame?", options: ["Lithium", "Sodium", "Potassium", "Calcium"], correct: 2, explain: "Potassium gives a lilac flame; sodium gives golden yellow." },
  { q: "Which of these does not react with water?", options: ["Sodium", "Beryllium", "Calcium", "Potassium"], correct: 1, explain: "Beryllium does not react with water, one sign of its unusual behaviour." },
  { q: "Down Group 1, ionisation enthalpy generally…", options: ["increases", "decreases", "stays the same", "becomes zero"], correct: 1, explain: "The outer electron is farther from the nucleus and more shielded, so it is easier to remove." },
  { q: "Sodium metal is extracted by…", options: ["heating with carbon", "electrolysis of molten salt", "filtering seawater", "heating in air"], correct: 1, explain: "Very reactive metals are obtained by electrolysis of suitable molten salts." },
  { q: "Heating baking soda releases which gas?", options: ["Hydrogen", "Oxygen", "Carbon dioxide", "Chlorine"], correct: 2, explain: "2NaHCO₃ → Na₂CO₃ + CO₂ + H₂O." },
];

export const fullQuizData = [
  { chapter: "Configuration", q: "General valence configuration of Group 1?", options: ["ns⁰", "ns¹", "ns²", "np¹"], correct: 1, explain: "Group 1 elements have one electron in the outer s-subshell: ns¹." },
  { chapter: "Oxidation state", q: "Group 2 elements commonly form:", options: ["+1", "+2", "−1", "−2"], correct: 1, explain: "They lose two outer electrons to form M²⁺." },
  { chapter: "Flame colours", q: "Which metal gives a golden-yellow flame?", options: ["Li", "Na", "K", "Ca"], correct: 1, explain: "Sodium gives the golden-yellow flame." },
  { chapter: "Biology", q: "Which element is central to chlorophyll?", options: ["Na", "K", "Mg", "Ca"], correct: 2, explain: "Mg²⁺ sits at the centre of the chlorophyll molecule." },
  { chapter: "Sodium compounds", q: "Formula of washing soda?", options: ["NaHCO₃", "Na₂CO₃·10H₂O", "NaCl", "NaOH"], correct: 1, explain: "Washing soda crystals are Na₂CO₃·10H₂O." },
  { chapter: "Sodium compounds", q: "Baking soda is:", options: ["Na₂CO₃", "NaOH", "NaHCO₃", "K₂CO₃"], correct: 2, explain: "Baking soda is sodium hydrogen carbonate, NaHCO₃." },
  { chapter: "Calcium compounds", q: "Quicklime is:", options: ["CaO", "Ca(OH)₂", "CaCO₃", "CaSO₄"], correct: 0, explain: "CaO is quicklime; Ca(OH)₂ is slaked lime." },
  { chapter: "Calcium compounds", q: "Plaster of Paris is:", options: ["CaCO₃", "CaSO₄·½H₂O", "CaSO₄·2H₂O", "MgSO₄"], correct: 1, explain: "Plaster of Paris is calcium sulphate hemihydrate." },
  { chapter: "Biology", q: "Major intracellular cation?", options: ["Na⁺", "K⁺", "Ca²⁺", "Cl⁻"], correct: 1, explain: "K⁺ is the main positive ion inside cells." },
  { chapter: "Industry", q: "The chlor-alkali process uses electrolysis of:", options: ["molten CaCl₂", "brine", "pure water", "limestone"], correct: 1, explain: "Electrolysis of brine gives chlorine, hydrogen and sodium hydroxide." },
];

export const tfItems = [
  { q: "Group 1 elements have one valence electron.", a: true, why: "Their configuration is ns¹." },
  { q: "Group 2 elements commonly form +1 ions.", a: false, why: "They commonly form +2 ions." },
  { q: "Reactivity generally increases down Group 1.", a: true, why: "The outer electron is removed more easily." },
  { q: "Sodium gives a lilac flame.", a: false, why: "Sodium gives golden yellow; potassium gives lilac." },
  { q: "Magnesium is present in chlorophyll.", a: true, why: "It is the central metal ion." },
  { q: "Washing soda is Na₂CO₃·10H₂O.", a: true, why: "It is sodium carbonate decahydrate." },
  { q: "Quicklime is Ca(OH)₂.", a: false, why: "Quicklime is CaO. Ca(OH)₂ is slaked lime." },
  { q: "Calcium is important in bones and teeth.", a: true, why: "Ca²⁺ is a key part of bones and teeth." },
];

export const flashcards = [
  ["Block containing Groups 1 and 2?", "s-block"],
  ["Group 1 valence configuration?", "ns¹"],
  ["Group 2 valence configuration?", "ns²"],
  ["Common oxidation state of alkali metals?", "+1"],
  ["Common oxidation state of alkaline earth metals?", "+2"],
  ["Alkali metal giving a crimson-red flame?", "Lithium"],
  ["Element giving a lilac flame?", "Potassium"],
  ["Common name of NaOH?", "Caustic soda"],
  ["Common name of Na₂CO₃·10H₂O?", "Washing soda"],
  ["Common name of NaHCO₃?", "Baking soda"],
  ["Metal at the centre of chlorophyll?", "Magnesium"],
  ["Formula of quicklime?", "CaO"],
  ["Formula of slaked lime?", "Ca(OH)₂"],
  ["Formula of plaster of Paris?", "CaSO₄·½H₂O"],
  ["Process producing NaOH and chlorine from brine?", "Chlor-alkali process"],
];

export const examTips = [
  "Memorise the ns¹ and ns² configurations.",
  "Practise periodic trends with reasons.",
  "Learn flame colours and the important reactions of Groups 1 and 2.",
  "Make a table of Na, K, Mg and Ca compounds with formula, common name and uses.",
  "Practise balanced equations for reactions with water and decomposition of carbonates or bicarbonates.",
  "Revise biological roles and industrial applications.",
  "Use correct chemical formulae and balanced equations.",
];

export const chain = [
  "s-block", "ns¹ and ns²", "Lose electrons", "Trends", "Occurrence",
  "Na and K compounds", "Mg and Ca compounds", "Life and industry",
];
