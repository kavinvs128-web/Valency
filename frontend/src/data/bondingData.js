// Lesson 10 — Chemical Bonding. All lesson text and game data.

/* ---------- navigation ---------- */

export const sideNavItems = [
  { id: "cb-hero", label: "Top" },
  { id: "cb-sec-obj", label: "Learning outcomes" },
  { id: "cb-sec-why", label: "Why atoms bond" },
  { id: "cb-sec-octet", label: "Octet rule" },
  { id: "cb-sec-lewis", label: "Lewis structures" },
  { id: "cb-sec-ionic", label: "Ionic bond" },
  { id: "cb-sec-cov", label: "Covalent and coordinate" },
  { id: "cb-sec-metal", label: "Metallic bond" },
  { id: "cb-sec-param", label: "Bond parameters" },
  { id: "cb-sec-reson", label: "Resonance" },
  { id: "cb-sec-polar", label: "Polarity" },
  { id: "cb-sec-vsepr", label: "VSEPR shapes" },
  { id: "cb-sec-vbt", label: "Orbital overlap" },
  { id: "cb-sec-hyb", label: "Hybridisation" },
  { id: "cb-sec-mot", label: "Molecular orbitals" },
  { id: "cb-sec-compare", label: "Compare bonds" },
  { id: "cb-sec-worked", label: "Worked examples" },
  { id: "cb-sec-daily", label: "Everyday & industry" },
  { id: "cb-sec-higher", label: "Higher education" },
  { id: "cb-sec-global", label: "Careers" },
  { id: "cb-sec-think", label: "Think & answer" },
  { id: "cb-sec-quiz", label: "Quick quiz" },
  { id: "cb-sec-check", label: "Self-evaluation" },
  { id: "cb-sec-memory", label: "Memory sheet" },
];

export const objectives = [
  "Explain the Kossel-Lewis approach and the octet rule.",
  "Draw Lewis dot structures of simple molecules and ions.",
  "Describe ionic, covalent and coordinate covalent bonds.",
  "Explain bond parameters, resonance and polarity.",
  "Apply VSEPR theory to predict molecular shapes.",
  "Explain valence bond theory, orbital overlap, sigma and pi bonds.",
  "Describe hybridisation involving s, p and d orbitals.",
  "Use molecular orbital theory to calculate bond order and magnetic behaviour, and describe metallic bonding briefly.",
];

/* ---------- prediction challenges ---------- */

export const PREDICT = {
  why: { q: "Four solids: table salt, ice, diamond and copper. Which one melts at the lowest temperature?", options: ["Table salt", "Ice", "Diamond", "Copper"], correct: 1, why: "Ice is held together only by weak forces between separate H₂O molecules. Salt, diamond and copper are held by strong bonds that run through the whole solid." },
  octet: { q: "A sodium atom has 1 valence electron and a chlorine atom has 7. What is the simplest way for both to reach eight?", options: ["Sodium gives its electron to chlorine", "Both give their electrons away", "Both gain an electron"], correct: 0, why: "Sodium loses one electron (leaving a full shell beneath) and chlorine gains it (making eight). The result is Na⁺ and Cl⁻." },
  lattice: { q: "Magnesium oxide (Mg²⁺, O²⁻) and sodium chloride (Na⁺, Cl⁻) are both ionic. Which has the higher melting point?", options: ["Sodium chloride", "Magnesium oxide", "They are the same"], correct: 1, why: "Doubly charged ions attract each other far more strongly, so the lattice enthalpy is much larger. MgO melts above 2800 °C; NaCl melts at about 801 °C." },
  hammer: { q: "You hit a salt crystal sharply with a hammer. What happens?", options: ["It bends like a metal", "It shatters along flat faces", "It turns into a liquid"], correct: 1, why: "Moving a layer by one ion puts like charges side by side, which repel and split the crystal." },
  coord: { q: "In NH₃ + H⁺ → NH₄⁺, where do the two electrons of the new N–H bond come from?", options: ["One from N and one from H⁺", "Both from the N atom", "Both from the H⁺ ion"], correct: 1, why: "H⁺ has no electrons at all. Nitrogen donates its lone pair, so this is a coordinate (dative) bond." },
  order: { q: "Compare C–C, C=C and C≡C. Which bond is the shortest?", options: ["C–C", "C=C", "C≡C"], correct: 2, why: "A higher bond order pulls the nuclei closer together, so the triple bond is the shortest and the strongest." },
  reson: { q: "In the carbonate ion CO₃²⁻, how do the three C–O bond lengths compare?", options: ["One short, two long", "All three equal", "Two short, one long"], correct: 1, why: "The real ion is a resonance hybrid: all three bonds are the same length, between a single and a double bond." },
  co2: { q: "Each C=O bond in CO₂ is polar. Is the CO₂ molecule polar overall?", options: ["Yes", "No", "Only when heated"], correct: 1, why: "CO₂ is linear, so the two equal bond dipoles point in opposite directions and cancel." },
  lp: { q: "Methane (CH₄), ammonia (NH₃) and water (H₂O) all have four electron pairs around the centre. Which has the smallest bond angle?", options: ["CH₄", "NH₃", "H₂O"], correct: 2, why: "Lone pairs repel more strongly than bond pairs, and water has two of them, which squeeze the H–O–H angle to about 104.5°." },
  sigma: { q: "How many sigma (σ) and pi (π) bonds make up one triple bond?", options: ["3 σ", "1 σ and 2 π", "2 σ and 1 π"], correct: 1, why: "The first bond is always σ (head-on overlap). Each extra bond is a π bond (sideways overlap)." },
  hyb: { q: "Carbon in CH₄ forms four identical bonds, although it has one s and three p valence orbitals. What explains this?", options: ["Hybridisation", "Resonance", "Ionisation"], correct: 0, why: "One s and three p orbitals mix to give four equivalent sp³ hybrid orbitals pointing to the corners of a tetrahedron." },
  o2: { q: "Liquid oxygen is poured between the poles of a strong magnet. What happens?", options: ["It is pulled in and sticks", "It is pushed away", "Nothing happens"], correct: 0, why: "O₂ has two unpaired electrons, so it is paramagnetic. Valence bond theory cannot explain this, but molecular orbital theory can." },
  metal: { q: "A copper wire is bent without breaking. What lets the metal layers slide past each other?", options: ["Ions of opposite charge lock together", "A shared sea of electrons holds every layer", "Weak forces between molecules"], correct: 1, why: "Delocalised electrons surround all the metal ions, so the bonding does not depend on any particular neighbour." },
};

/* ---------- sorting games ---------- */

export const SORT_CLASSES = {
  octet: [
    { id: "obey", label: "Obeys the octet", tone: "#4ade80" },
    { id: "inc", label: "Incomplete octet", tone: "#facc15" },
    { id: "odd", label: "Odd-electron", tone: "#fb923c" },
    { id: "exp", label: "Expanded octet", tone: "#a78bfa" },
  ],
  bkind: [
    { id: "ion", label: "Ionic", tone: "#fb923c" },
    { id: "pol", label: "Polar covalent", tone: "#22d3ee" },
    { id: "non", label: "Non-polar covalent", tone: "#4ade80" },
  ],
  hyb: [
    { id: "sp", label: "sp", tone: "#22d3ee" },
    { id: "sp2", label: "sp²", tone: "#4ade80" },
    { id: "sp3", label: "sp³", tone: "#facc15" },
    { id: "sp3d", label: "sp³d", tone: "#fb923c" },
    { id: "sp3d2", label: "sp³d²", tone: "#a78bfa" },
  ],
  solid: [
    { id: "ionic", label: "Ionic crystal", tone: "#fb923c" },
    { id: "mol", label: "Molecular solid", tone: "#22d3ee" },
    { id: "net", label: "Giant covalent", tone: "#a78bfa" },
    { id: "metal", label: "Metallic", tone: "#facc15" },
  ],
  mag: [
    { id: "para", label: "Paramagnetic", tone: "#fb923c" },
    { id: "dia", label: "Diamagnetic", tone: "#22d3ee" },
  ],
  pol: [
    { id: "polar", label: "Polar molecule", tone: "#fb923c" },
    { id: "non", label: "Non-polar molecule", tone: "#22d3ee" },
  ],
};

export const SORT_OCTET = [
  { t: "H₂O", k: "obey", why: "Oxygen has eight electrons around it and each hydrogen has two (a duplet)." },
  { t: "BeCl₂", k: "inc", why: "Beryllium has only four electrons around it." },
  { t: "BF₃", k: "inc", why: "Boron has only six electrons around it." },
  { t: "NO", k: "odd", why: "Nitrogen and oxygen together have 11 valence electrons: an odd number." },
  { t: "NO₂", k: "odd", why: "It has 17 valence electrons, so one electron stays unpaired." },
  { t: "PCl₅", k: "exp", why: "Phosphorus has ten electrons around it." },
  { t: "SF₆", k: "exp", why: "Sulphur has twelve electrons around it." },
  { t: "CH₄", k: "obey", why: "Carbon has eight electrons around it and each hydrogen has two." },
];

export const SORT_BKIND = [
  { t: "Na–Cl (ΔEN = 2.23)", k: "ion", why: "A very large electronegativity difference: electron transfer." },
  { t: "H–H (ΔEN = 0)", k: "non", why: "Identical atoms share the pair equally." },
  { t: "H–Cl (ΔEN = 0.96)", k: "pol", why: "Chlorine pulls the pair harder, giving δ⁺ on H and δ⁻ on Cl." },
  { t: "O–H (ΔEN = 1.24)", k: "pol", why: "Oxygen attracts the shared pair more strongly." },
  { t: "Cl–Cl (ΔEN = 0)", k: "non", why: "Two identical atoms: no charge separation." },
  { t: "K–F (ΔEN = 3.16)", k: "ion", why: "A metal with a very electronegative non-metal." },
  { t: "N–H (ΔEN = 0.84)", k: "pol", why: "Nitrogen is more electronegative than hydrogen." },
  { t: "C–H (ΔEN = 0.35)", k: "non", why: "A very small difference: usually treated as practically non-polar." },
];

export const SORT_HYB = [
  { t: "BeCl₂ (Be)", k: "sp", why: "Two bond pairs, 180°: one s and one p orbital mix." },
  { t: "Carbon in ethyne, C₂H₂", k: "sp", why: "Each carbon has two σ bonds and two π bonds: sp." },
  { t: "BF₃ (B)", k: "sp2", why: "Three bond pairs in a plane, 120°." },
  { t: "Carbon in ethene, C₂H₄", k: "sp2", why: "Each carbon has three σ bonds and one π bond: sp²." },
  { t: "CH₄ (C)", k: "sp3", why: "Four bond pairs, tetrahedral." },
  { t: "NH₃ (N), counting its lone pair (extra)", k: "sp3", why: "Four electron domains (3 bond pairs + 1 lone pair): sp³." },
  { t: "PCl₅ (P)", k: "sp3d", why: "Five bond pairs: trigonal bipyramidal." },
  { t: "SF₆ (S)", k: "sp3d2", why: "Six bond pairs: octahedral." },
];

export const SORT_SOLID = [
  { t: "Sodium chloride, NaCl", k: "ionic", why: "Oppositely charged ions in a lattice." },
  { t: "Copper", k: "metal", why: "Metal ions in a sea of delocalised electrons." },
  { t: "Diamond", k: "net", why: "Every carbon is covalently bonded to four others in a giant network." },
  { t: "Ice", k: "mol", why: "Separate H₂O molecules held by weak forces between them." },
  { t: "Magnesium oxide, MgO", k: "ionic", why: "Mg²⁺ and O²⁻ ions in a lattice." },
  { t: "Iron", k: "metal", why: "A metal: delocalised electrons." },
  { t: "Silicon dioxide (quartz)", k: "net", why: "A giant covalent network of Si–O bonds." },
  { t: "Dry ice (solid CO₂)", k: "mol", why: "Separate CO₂ molecules held by weak forces." },
];

export const SORT_MAG = [
  { t: "O₂", k: "para", why: "Two unpaired electrons in the π* orbitals." },
  { t: "N₂", k: "dia", why: "All electrons are paired." },
  { t: "H₂", k: "dia", why: "Its two electrons are paired in σ(1s)." },
  { t: "NO", k: "para", why: "It has 11 valence electrons: one unpaired electron." },
  { t: "B₂", k: "para", why: "Two electrons sit singly in the two π(2p) orbitals." },
  { t: "C₂", k: "dia", why: "All eight valence electrons are paired." },
  { t: "O₂⁺", k: "para", why: "Eleven valence electrons: one unpaired electron." },
  { t: "F₂", k: "dia", why: "All electrons are paired." },
];

export const SORT_POL = [
  { t: "H₂O", k: "polar", why: "Bent, so the two O–H dipoles do not cancel." },
  { t: "CO₂", k: "non", why: "Linear: the two C=O dipoles cancel." },
  { t: "NH₃", k: "polar", why: "Pyramidal: the dipoles add up towards the nitrogen." },
  { t: "BF₃", k: "non", why: "Trigonal planar and symmetrical: the three dipoles cancel." },
  { t: "CH₄", k: "non", why: "Perfectly tetrahedral: the dipoles cancel." },
  { t: "HCl", k: "polar", why: "One polar bond, nothing to cancel it." },
  { t: "CCl₄", k: "non", why: "Tetrahedral: four equal bond dipoles cancel." },
  { t: "CH₃Cl", k: "polar", why: "The C–Cl bond differs from the C–H bonds, so the dipoles do not cancel." },
];

/* ---------- four substances (opening hook) ---------- */

export const SUBSTANCES = [
  { id: "salt", ic: "🧂", name: "Table salt (NaCl)", mp: "801 °C", hard: "Hard but brittle", cond: "Solid: no. Molten or dissolved: yes", bond: "Ionic bond", why: "Na⁺ and Cl⁻ ions are held in a lattice by strong electrostatic attraction. Moving the ions needs a lot of heat; a sharp blow shifts a layer and the crystal cracks." },
  { id: "ice", ic: "🧊", name: "Ice (H₂O)", mp: "0 °C", hard: "Soft and brittle", cond: "Poor conductor", bond: "Covalent bonds inside each molecule, weak forces between molecules", why: "Each H₂O molecule is held together by covalent bonds, but molecules cling to each other only weakly, so ice melts easily and does not conduct." },
  { id: "diamond", ic: "💎", name: "Diamond (C)", mp: "about 3550 °C", hard: "The hardest natural material", cond: "Non-conductor", bond: "Giant covalent network", why: "Every carbon is covalently bonded to four others, forming one huge molecule. Melting means breaking strong covalent bonds." },
  { id: "copper", ic: "🔶", name: "Copper (Cu)", mp: "1085 °C", hard: "Malleable and ductile", cond: "Excellent conductor", bond: "Metallic bond", why: "Copper ions sit in a sea of delocalised valence electrons. The electrons conduct, and the layers can slide without breaking the bond." },
];

/* ---------- Kossel-Lewis: dot symbols ---------- */

// kind: how the atom usually reaches a stable shell. v = valence electrons.
export const DOT_ELEMENTS = [
  { s: "H", v: 1, kind: "duplet", name: "Hydrogen" },
  { s: "He", v: 2, kind: "noble", name: "Helium" },
  { s: "Li", v: 1, kind: "lose", name: "Lithium" },
  { s: "Be", v: 2, kind: "share", name: "Beryllium" },
  { s: "B", v: 3, kind: "share", name: "Boron" },
  { s: "C", v: 4, kind: "share", name: "Carbon" },
  { s: "N", v: 5, kind: "gain", name: "Nitrogen" },
  { s: "O", v: 6, kind: "gain", name: "Oxygen" },
  { s: "F", v: 7, kind: "gain", name: "Fluorine" },
  { s: "Ne", v: 8, kind: "noble", name: "Neon" },
  { s: "Na", v: 1, kind: "lose", name: "Sodium" },
  { s: "Mg", v: 2, kind: "lose", name: "Magnesium" },
  { s: "Al", v: 3, kind: "lose", name: "Aluminium" },
  { s: "Si", v: 4, kind: "share", name: "Silicon" },
  { s: "P", v: 5, kind: "gain", name: "Phosphorus" },
  { s: "S", v: 6, kind: "gain", name: "Sulphur" },
  { s: "Cl", v: 7, kind: "gain", name: "Chlorine" },
  { s: "Ar", v: 8, kind: "noble", name: "Argon" },
];

/* ---------- ionic pairs ---------- */

export const IONIC_PAIRS = [
  { id: "nacl", metal: "Na", mv: 1, nonmetal: "Cl", nv: 7, name: "Sodium chloride", lattice: 788 },
  { id: "mgo", metal: "Mg", mv: 2, nonmetal: "O", nv: 6, name: "Magnesium oxide", lattice: 3791 },
  { id: "mgcl2", metal: "Mg", mv: 2, nonmetal: "Cl", nv: 7, name: "Magnesium chloride", lattice: 2526 },
  { id: "alo", metal: "Al", mv: 3, nonmetal: "O", nv: 6, name: "Aluminium oxide", lattice: 15916 },
  { id: "caf2", metal: "Ca", mv: 2, nonmetal: "F", nv: 7, name: "Calcium fluoride", lattice: 2651 },
  { id: "kbr", metal: "K", mv: 1, nonmetal: "Br", nv: 7, name: "Potassium bromide", lattice: 691 },
];

// Typical lattice enthalpy values (magnitudes, kJ mol⁻¹) for the comparison bars.
export const LATTICE_BARS = [
  { f: "KBr", v: 691, c: "#22d3ee", note: "K⁺ Br⁻" },
  { f: "NaCl", v: 788, c: "#4ade80", note: "Na⁺ Cl⁻" },
  { f: "LiF", v: 1037, c: "#facc15", note: "Li⁺ F⁻" },
  { f: "MgCl₂", v: 2526, c: "#fb923c", note: "Mg²⁺ 2Cl⁻" },
  { f: "MgO", v: 3791, c: "#fb7185", note: "Mg²⁺ O²⁻" },
];

// Born–Haber cycle for NaCl(s); typical data-table values in kJ mol⁻¹.
export const BORN_HABER = [
  { id: "sub", label: "Sublimation of sodium", eq: "Na(s) → Na(g)", dH: 108, color: "#fb923c" },
  { id: "ie", label: "Ionisation of sodium", eq: "Na(g) → Na⁺(g) + e⁻", dH: 496, color: "#facc15" },
  { id: "diss", label: "Half the Cl–Cl bond energy", eq: "½Cl₂(g) → Cl(g)", dH: 122, color: "#22d3ee" },
  { id: "ea", label: "Electron gain by chlorine", eq: "Cl(g) + e⁻ → Cl⁻(g)", dH: -349, color: "#4ade80" },
  { id: "lat", label: "Lattice enthalpy", eq: "Na⁺(g) + Cl⁻(g) → NaCl(s)", dH: -788, color: "#a78bfa" },
];
export const BH_FORMATION = -411; // ΔHf of NaCl(s) in kJ mol⁻¹

/* ---------- conductivity ---------- */

export const CONDUCT = [
  { id: "nacl", name: "NaCl (ionic)", solid: [false, "The ions are locked in the lattice and cannot move."], molten: [true, "The ions are free to move, so they carry current."], water: [true, "Dissolved ions are mobile."] },
  { id: "sugar", name: "Sugar (molecular)", solid: [false, "No ions or free electrons."], molten: [false, "It melts, but there are still no charged particles."], water: [false, "It dissolves as neutral molecules, not ions."] },
  { id: "copper", name: "Copper (metal)", solid: [true, "Delocalised electrons carry the current."], molten: [true, "The electron sea is still there."], water: [null, "Copper does not dissolve in water."] },
  { id: "diamond", name: "Diamond (network)", solid: [false, "All four valence electrons of each carbon are tied up in bonds."], molten: [null, "It does not melt in the lab; at very high temperatures it turns to graphite or vapour."], water: [null, "Diamond does not dissolve in water."] },
];

/* ---------- bond parameters ---------- */

// Typical data-table values.
export const CARBON_BONDS = [
  { id: "single", label: "C–C", order: 1, length: 154, enthalpy: 347, ex: "ethane, C₂H₆" },
  { id: "double", label: "C=C", order: 2, length: 134, enthalpy: 614, ex: "ethene, C₂H₄" },
  { id: "triple", label: "C≡C", order: 3, length: 120, enthalpy: 839, ex: "ethyne, C₂H₂" },
];

export const PARAMS = [
  ["Bond length", "The equilibrium distance between the nuclei of two bonded atoms (usually in pm)."],
  ["Bond angle", "The angle between two bonds around a central atom."],
  ["Bond enthalpy", "The energy needed to break one mole of a specified bond in gaseous molecules (kJ mol⁻¹)."],
  ["Bond order", "The number of bonds between two atoms. In MO theory it is calculated from the electron populations."],
  ["Dipole moment", "A measure of charge separation: μ = q × r."],
];

/* ---------- polarity ---------- */

// Pauling electronegativities.
export const EN = { H: 2.2, Be: 1.57, B: 2.04, Li: 0.98, Na: 0.93, K: 0.82, C: 2.55, N: 3.04, O: 3.44, F: 3.98, Cl: 3.16, Br: 2.96, I: 2.66, S: 2.58, P: 2.19, Mg: 1.31, Ca: 1.0 };

export const HX = [
  { f: "HF", r: 92, mu: 1.82 },
  { f: "HCl", r: 127, mu: 1.08 },
  { f: "HBr", r: 141, mu: 0.82 },
  { f: "HI", r: 161, mu: 0.44 },
];

/* ---------- VSEPR ---------- */

export const SHAPES = [
  { id: "BeCl2", f: "BeCl₂", bp: 2, lp: 0, shape: "Linear", angle: "180°", hyb: "sp", note: "" },
  { id: "BF3", f: "BF₃", bp: 3, lp: 0, shape: "Trigonal planar", angle: "120°", hyb: "sp²", note: "" },
  { id: "CH4", f: "CH₄", bp: 4, lp: 0, shape: "Tetrahedral", angle: "109.5°", hyb: "sp³", note: "" },
  { id: "NH3", f: "NH₃", bp: 3, lp: 1, shape: "Trigonal pyramidal", angle: "107°", hyb: "sp³", note: "" },
  { id: "H2O", f: "H₂O", bp: 2, lp: 2, shape: "Bent (V-shaped)", angle: "104.5°", hyb: "sp³", note: "" },
  { id: "PCl5", f: "PCl₅", bp: 5, lp: 0, shape: "Trigonal bipyramidal", angle: "90° and 120°", hyb: "sp³d", note: "" },
  { id: "SF6", f: "SF₆", bp: 6, lp: 0, shape: "Octahedral", angle: "90°", hyb: "sp³d²", note: "" },
  { id: "XeF4", f: "XeF₄", bp: 4, lp: 2, shape: "Square planar", angle: "90°", hyb: "sp³d²", note: "" },
  { id: "SO2", f: "SO₂", bp: 2, lp: 1, shape: "Bent (V-shaped)", angle: "about 119°", hyb: "sp²", note: "extra" },
  { id: "SF4", f: "SF₄", bp: 4, lp: 1, shape: "See-saw", angle: "about 90° and 120°", hyb: "sp³d", note: "extra" },
  { id: "ClF3", f: "ClF₃", bp: 3, lp: 2, shape: "T-shaped", angle: "about 90°", hyb: "sp³d", note: "extra" },
  { id: "XeF2", f: "XeF₂", bp: 2, lp: 3, shape: "Linear", angle: "180°", hyb: "sp³d", note: "extra" },
  { id: "BrF5", f: "BrF₅", bp: 5, lp: 1, shape: "Square pyramidal", angle: "about 90°", hyb: "sp³d²", note: "extra" },
];

export const DOMAIN_NAMES = { 2: "Linear", 3: "Trigonal planar", 4: "Tetrahedral", 5: "Trigonal bipyramidal", 6: "Octahedral" };

export const SHAPE_QS = [
  { f: "BF₃", bp: 3, lp: 0, ans: "Trigonal planar", opts: ["Trigonal planar", "Trigonal pyramidal", "T-shaped", "Bent"], why: "Three domains, no lone pairs: flat, 120° apart." },
  { f: "NH₃", bp: 3, lp: 1, ans: "Trigonal pyramidal", opts: ["Trigonal planar", "Tetrahedral", "Trigonal pyramidal", "Linear"], why: "Four domains (tetrahedral arrangement), but one is a lone pair: the molecule is a pyramid." },
  { f: "H₂O", bp: 2, lp: 2, ans: "Bent", opts: ["Linear", "Bent", "Tetrahedral", "Trigonal planar"], why: "Four domains with two lone pairs, so only two atoms are visible: V-shaped." },
  { f: "PCl₅", bp: 5, lp: 0, ans: "Trigonal bipyramidal", opts: ["Octahedral", "Square planar", "Trigonal bipyramidal", "Tetrahedral"], why: "Five bond pairs: three in the equatorial plane and two axial." },
  { f: "XeF₄", bp: 4, lp: 2, ans: "Square planar", opts: ["Tetrahedral", "Square planar", "See-saw", "Octahedral"], why: "Six domains (octahedral), with two lone pairs opposite each other: the four atoms form a flat square." },
  { f: "CH₄", bp: 4, lp: 0, ans: "Tetrahedral", opts: ["Tetrahedral", "Square planar", "Trigonal pyramidal", "Linear"], why: "Four bond pairs and no lone pairs." },
  { f: "SF₆", bp: 6, lp: 0, ans: "Octahedral", opts: ["Trigonal bipyramidal", "Octahedral", "Square planar", "Tetrahedral"], why: "Six bond pairs, 90° apart." },
  { f: "BeCl₂", bp: 2, lp: 0, ans: "Linear", opts: ["Bent", "Linear", "Trigonal planar", "Tetrahedral"], why: "Two bond pairs with no lone pairs: 180°." },
];

/* ---------- sigma and pi ---------- */

export const SIGPI = [
  { id: "h2", f: "H₂", bonds: [["H–H", 1]], sigma: 1, pi: 0 },
  { id: "o2", f: "O₂", bonds: [["O=O", 2]], sigma: 1, pi: 1 },
  { id: "n2", f: "N₂", bonds: [["N≡N", 3]], sigma: 1, pi: 2 },
  { id: "h2o", f: "H₂O", bonds: [["O–H", 1], ["O–H", 1]], sigma: 2, pi: 0 },
  { id: "co2", f: "CO₂", bonds: [["C=O", 2], ["C=O", 2]], sigma: 2, pi: 2 },
  { id: "hcn", f: "HCN", bonds: [["H–C", 1], ["C≡N", 3]], sigma: 2, pi: 2 },
  { id: "c2h4", f: "C₂H₄ (ethene)", bonds: [["C=C", 2], ["C–H", 1], ["C–H", 1], ["C–H", 1], ["C–H", 1]], sigma: 5, pi: 1 },
  { id: "c2h2", f: "C₂H₂ (ethyne)", bonds: [["C≡C", 3], ["C–H", 1], ["C–H", 1]], sigma: 3, pi: 2 },
  { id: "c2h6", f: "C₂H₆ (ethane)", bonds: [["C–C", 1], ["C–H", 1], ["C–H", 1], ["C–H", 1], ["C–H", 1], ["C–H", 1], ["C–H", 1]], sigma: 7, pi: 0 },
];

/* ---------- hybridisation ---------- */

export const HYBRIDS = [
  { id: "sp", name: "sp", mix: ["s", "p"], n: 2, geometry: "Linear", angle: "180°", ex: "BeCl₂, C₂H₂", shapeId: "BeCl2" },
  { id: "sp2", name: "sp²", mix: ["s", "p", "p"], n: 3, geometry: "Trigonal planar", angle: "120°", ex: "BF₃, C₂H₄", shapeId: "BF3" },
  { id: "sp3", name: "sp³", mix: ["s", "p", "p", "p"], n: 4, geometry: "Tetrahedral", angle: "109.5°", ex: "CH₄", shapeId: "CH4" },
  { id: "dsp2", name: "dsp²", mix: ["d", "s", "p", "p"], n: 4, geometry: "Square planar", angle: "90°", ex: "[Ni(CN)₄]²⁻ (model)", shapeId: "XeF4", flat: true },
  { id: "sp3d", name: "sp³d", mix: ["s", "p", "p", "p", "d"], n: 5, geometry: "Trigonal bipyramidal", angle: "90° and 120°", ex: "PCl₅", shapeId: "PCl5" },
  { id: "sp3d2", name: "sp³d²", mix: ["s", "p", "p", "p", "d", "d"], n: 6, geometry: "Octahedral", angle: "90°", ex: "SF₆", shapeId: "SF6" },
];

/* ---------- worked examples ---------- */

export const EXAMPLES = [
  { law: "Valence electrons", q: "Find the total number of valence electrons to draw the Lewis structure of CO₂.", steps: [["Carbon", "1 × 4 = 4"], ["Oxygen", "2 × 6 = 12"], ["Charge", "none"], ["Answer", "4 + 12 = 16 valence electrons, drawn as O=C=O"]] },
  { law: "Formal charge (N)", q: "Calculate the formal charge on nitrogen in NH₄⁺.", steps: [["Formula", "FC = V − N − ½B"], ["Nitrogen", "V = 5, non-bonding electrons N = 0, bonding electrons B = 8"], ["Substitute", "FC = 5 − 0 − ½(8)"], ["Answer", "FC = +1, which is the charge on the ion"]] },
  { law: "Formal charge (O)", q: "Find the formal charge on a singly bonded oxygen in CO₃²⁻ (it has three lone pairs).", steps: [["Formula", "FC = V − N − ½B"], ["Oxygen", "V = 6, N = 6, B = 2"], ["Substitute", "FC = 6 − 6 − ½(2)"], ["Answer", "FC = −1"]] },
  { law: "VSEPR shapes", q: "Find the shape and approximate bond angle of NH₃ and H₂O.", steps: [["NH₃", "3 bond pairs + 1 lone pair: four domains"], ["NH₃ shape", "Trigonal pyramidal, about 107°"], ["H₂O", "2 bond pairs + 2 lone pairs: four domains"], ["Answer", "H₂O is bent, about 104.5°; more lone pairs, smaller angle"]] },
  { law: "Bond order (MOT)", q: "Calculate the bond order for a species with 10 bonding electrons and 4 antibonding electrons.", steps: [["Formula", "Bond order = (Nb − Na) ÷ 2"], ["Substitute", "(10 − 4) ÷ 2"], ["Answer", "Bond order = 3"]] },
  { law: "H₂ by MOT", q: "Find the bond order and magnetic behaviour of H₂.", steps: [["Electrons", "Two electrons in σ(1s), none in σ*(1s)"], ["Bond order", "(2 − 0) ÷ 2 = 1"], ["Answer", "H₂ is stable; all electrons are paired, so it is diamagnetic"]] },
  { law: "O₂ by MOT", q: "Find the bond order and magnetic behaviour of O₂.", steps: [["Valence electrons", "6 + 6 = 12 in total"], ["Bonding electrons", "σ(2s)² + σ(2p)² + π(2p)⁴ = 8, so Nb = 8"], ["Antibonding electrons", "σ*(2s)² + π*(2p)² = 4, so Na = 4"], ["Bond order", "(8 − 4) ÷ 2 = 2"], ["Answer", "The two π* electrons sit in different orbitals: two unpaired, paramagnetic"]] },
  { law: "Hybridisation", q: "State the hybridisation of the central atom in BeCl₂, BF₃, CH₄, PCl₅ and SF₆.", steps: [["BeCl₂", "2 bond pairs: sp"], ["BF₃", "3 bond pairs: sp²"], ["CH₄", "4 bond pairs: sp³"], ["PCl₅", "5 bond pairs: sp³d"], ["Answer", "SF₆: 6 bond pairs, sp³d²"]] },
  { law: "Sigma and pi bonds", q: "How many σ and π bonds are there in ethene, C₂H₄?", steps: [["Structure", "H₂C=CH₂: one C=C and four C–H bonds"], ["Sigma", "Each single bond is 1 σ (4); the double bond has 1 σ, so 4 + 1 = 5"], ["Pi", "The double bond has 1 π"], ["Answer", "5 σ bonds and 1 π bond"]] },
  { law: "Dipole moment", q: "A bond has charges of 3.2 × 10⁻²⁰ C separated by 1.27 × 10⁻¹⁰ m. Find μ in debye (1 D = 3.336 × 10⁻³⁰ C m).", steps: [["Formula", "μ = q × r"], ["Substitute", "μ = 3.2 × 10⁻²⁰ × 1.27 × 10⁻¹⁰ = 4.06 × 10⁻³⁰ C m"], ["Convert", "4.06 × 10⁻³⁰ ÷ 3.336 × 10⁻³⁰"], ["Answer", "μ ≈ 1.22 D"]] },
  { law: "Born–Haber cycle", q: "Using ΔHf(NaCl) = −411 kJ mol⁻¹ and the steps +108, +496, +122, −349 kJ mol⁻¹, find the lattice enthalpy of NaCl (extra).", steps: [["Hess's law", "ΔHf = ΔHsub + IE + ½D + EA + lattice"], ["Substitute", "−411 = 108 + 496 + 122 − 349 + lattice"], ["Sum", "108 + 496 + 122 − 349 = +377"], ["Answer", "lattice = −411 − 377 = −788 kJ mol⁻¹"]] },
  { law: "Practice: electrons", q: "How many valence electrons must be shown in the Lewis structure of the carbonate ion CO₃²⁻?", steps: [["Atoms", "C: 4, three O: 3 × 6 = 18"], ["Charge", "2− adds two electrons"], ["Answer", "4 + 18 + 2 = 24"]] },
];

/* ---------- applications ---------- */

export const everyday = [
  { ic: "🧂", t: "Salt and ceramics", where: "Kitchens, tiles and pottery", why: "Ionic bonding gives high melting points and hardness, so salts and ceramics survive heat." },
  { ic: "💧", t: "Water", where: "Oceans, rain and our bodies", why: "Water's bent, polar molecules form hydrogen bonds, giving it a high boiling point and making it a superb solvent." },
  { ic: "🧬", t: "DNA and proteins", where: "Every living cell", why: "Hydrogen bonds hold the two strands of DNA together and shape proteins." },
  { ic: "🛢️", t: "Plastics and fuels", where: "Bags, bottles and petrol", why: "Covalent bonding in long carbon chains forms polymers and organic molecules." },
  { ic: "💎", t: "Diamond tools", where: "Drills and cutters", why: "A giant covalent network makes diamond the hardest natural material." },
  { ic: "🔌", t: "Copper wires", where: "Homes and power lines", why: "Delocalised electrons make metals conduct, and let them be drawn into wires." },
  { ic: "🧲", t: "Liquid oxygen and magnets", where: "Laboratories and rockets", why: "Molecular orbital theory explains why O₂ is paramagnetic." },
  { ic: "🔋", t: "Battery electrolytes", where: "Phones and vehicles", why: "Mobile ions in salts and electrolytes carry the current." },
];

export const industrial = [
  { t: "Salts, ceramics and electrolytes", d: "Ionic bonding gives materials that are hard, high-melting and, when molten or dissolved, conducting." },
  { t: "Organic chemicals and polymers", d: "Covalent bonding builds the carbon frameworks of fuels, medicines and plastics." },
  { t: "Metals and alloys", d: "Metallic bonding allows conductivity, ductility and malleability." },
  { t: "Pharmaceutical design", d: "Molecular shape and polarity decide whether a drug fits its target." },
  { t: "Water and solvents", d: "Hydrogen bonding and polarity control solubility, boiling points and separation processes." },
];

export const higherEd = [
  { t: "Inorganic chemistry", d: "Coordination compounds, crystal structures and bonding models.", c: "c1" },
  { t: "Organic chemistry", d: "Hybridisation, resonance and reaction mechanisms.", c: "c2" },
  { t: "Physical chemistry", d: "Quantum chemistry, molecular spectroscopy and bond energies.", c: "c3" },
  { t: "Materials science", d: "Semiconductors, ceramics, alloys and nanomaterials.", c: "c1" },
  { t: "Pharmacy and biochemistry", d: "Drug design, enzymes and protein structure.", c: "c2" },
  { t: "Computational chemistry", d: "Modelling molecules from their orbitals and energies.", c: "c3" },
];

export const globalOps = [
  { i: "💊", t: "Drug design and pharmaceutical research." },
  { i: "🔬", t: "Materials and nanotechnology research." },
  { i: "💻", t: "Computational chemistry and molecular modelling." },
  { i: "🏭", t: "Chemical and polymer industries." },
  { i: "⚡", t: "Battery, semiconductor and energy-materials development." },
  { i: "🧪", t: "Analytical and quality-control laboratories." },
];

export const skills = ["Drawing structures", "3D visualisation", "Pattern recognition", "Reading data tables", "Reasoning from models", "Laboratory technique", "Safety habits", "Communication"];

/* ---------- questions ---------- */

export const thinkQs = [
  { q: "Why do atoms form bonds at all?", a: "A bonded arrangement has lower energy than the separated atoms, so it is more stable. Energy is released when a bond forms." },
  { q: "Why does sodium chloride conduct electricity when molten but not as a solid?", a: "In the solid the ions are locked in the lattice. When molten (or dissolved) the ions are free to move and carry the current." },
  { q: "Why is the bond angle in H₂O (104.5°) smaller than in CH₄ (109.5°)?", a: "Both have four electron pairs, but water has two lone pairs. Lone pairs repel more strongly than bond pairs, which squeezes the H–O–H angle." },
  { q: "CO₂ has polar bonds. Why is the molecule non-polar?", a: "It is linear, so the two equal C=O bond dipoles point in opposite directions and cancel." },
  { q: "Why is O₂ paramagnetic?", a: "In molecular orbital theory, two electrons occupy separate π* antibonding orbitals with parallel spins, so O₂ has two unpaired electrons." },
  { q: "Why can metals be hammered into sheets, but salt crystals shatter?", a: "In a metal, layers slide while the delocalised electrons keep holding the ions. In an ionic crystal, sliding puts like charges together and the crystal cracks." },
];

export const midQuizData = [
  { q: "A bond formed by the transfer of electrons is called…", options: ["Covalent", "Ionic", "Coordinate", "Hydrogen"], correct: 1, explain: "Electron transfer makes oppositely charged ions that attract each other." },
  { q: "In a coordinate bond, the shared pair is donated by…", options: ["Both atoms", "One atom", "Neither atom", "A metal lattice"], correct: 1, explain: "The donor supplies both electrons to an electron-deficient acceptor." },
  { q: "Which shape does NH₃ have?", options: ["Trigonal planar", "Tetrahedral", "Trigonal pyramidal", "Linear"], correct: 2, explain: "Three bond pairs and one lone pair." },
  { q: "A triple bond consists of…", options: ["3 σ", "1 σ and 2 π", "2 σ and 1 π", "3 π"], correct: 1, explain: "One σ bond from head-on overlap plus two π bonds from sideways overlap." },
  { q: "The bond order of N₂ is…", options: ["1", "2", "3", "0"], correct: 2, explain: "(10 − 4) ÷ 2 = 3." },
];

// Correct positions are spread across A–D on purpose.
export const fullQuizData = [
  { chapter: "Octet rule", q: "The octet rule is associated with", options: ["Kossel-Lewis approach", "Boyle's law", "Hess's law", "Raoult's law"], correct: 0, explain: "The Kossel-Lewis approach explains bonding by transfer or sharing of valence electrons to reach eight." },
  { chapter: "Types of bonds", q: "A coordinate bond has a shared pair donated by", options: ["both atoms equally", "one atom", "neither atom", "a metal lattice"], correct: 1, explain: "The donor supplies both electrons to the acceptor." },
  { chapter: "Shapes", q: "The shape of BF₃ is", options: ["linear", "tetrahedral", "trigonal planar", "bent"], correct: 2, explain: "Three bond pairs and no lone pair: trigonal planar, 120°." },
  { chapter: "Shapes", q: "The shape of CH₄ is", options: ["square planar", "trigonal pyramidal", "linear", "tetrahedral"], correct: 3, explain: "Four bond pairs and no lone pairs: tetrahedral, 109.5°." },
  { chapter: "Shapes", q: "The bond angle in a linear molecule is", options: ["90°", "180°", "120°", "109.5°"], correct: 1, explain: "The two bonds point in opposite directions." },
  { chapter: "VSEPR", q: "The strongest electron-pair repulsion is", options: ["BP-BP", "LP-BP", "LP-LP", "equal"], correct: 2, explain: "Repulsion order: LP-LP > LP-BP > BP-BP." },
  { chapter: "Valence bond", q: "A double bond consists of", options: ["two sigma", "two pi", "one pi", "one sigma and one pi"], correct: 3, explain: "One σ bond and one π bond." },
  { chapter: "Hybridisation", q: "The hybridisation of carbon in methane is", options: ["sp³", "sp", "sp²", "dsp²"], correct: 0, explain: "Four σ bonds: one s and three p orbitals mix." },
  { chapter: "Hybridisation", q: "The geometry of sp hybridisation is", options: ["tetrahedral", "linear", "octahedral", "square planar"], correct: 1, explain: "Two hybrid orbitals point 180° apart." },
  { chapter: "MOT", q: "The molecular orbital bond order is", options: ["Nb + Na", "Nb × Na", "(Nb − Na)/2", "Na − Nb"], correct: 2, explain: "Bond order = (Nb − Na) ÷ 2." },
  { chapter: "MOT", q: "O₂ is paramagnetic because it has", options: ["no electrons", "ionic bonds", "all paired electrons", "two unpaired electrons"], correct: 3, explain: "Two electrons occupy separate π* orbitals." },
  { chapter: "MOT", q: "Which has bond order 3?", options: ["H₂", "N₂", "O₂", "He₂"], correct: 1, explain: "N₂: (10 − 4) ÷ 2 = 3." },
  { chapter: "Polarity", q: "Polar bonds can form a non-polar molecule when", options: ["it is ionic", "it has a lone pair", "the dipoles cancel by symmetry", "no atoms exist"], correct: 2, explain: "In a symmetrical molecule the bond dipoles cancel, as in CO₂." },
  { chapter: "Metallic bond", q: "Metallic bonding involves", options: ["delocalised valence electrons", "proton pairs", "water transfer", "hydrogen ions"], correct: 0, explain: "Positive metal ions are held by a sea of delocalised valence electrons." },
];

export const tfItems = [
  { q: "Atoms bond because the bonded arrangement has lower energy than the separated atoms.", a: true, why: "That is the driving force." },
  { q: "BF₃ obeys the octet rule.", a: false, why: "Boron has only six electrons around it: an incomplete octet." },
  { q: "Solid sodium chloride conducts electricity.", a: false, why: "The ions are fixed in the lattice. It conducts when molten or dissolved." },
  { q: "A higher bond order generally means a shorter and stronger bond.", a: true, why: "For the same pair of atoms." },
  { q: "The resonance hybrid is a molecule that rapidly flips between structures.", a: false, why: "It is a single structure that is a blend of the contributing structures." },
  { q: "A molecule with polar bonds can be non-polar overall.", a: true, why: "The dipoles can cancel by symmetry, as in CO₂." },
  { q: "A lone pair occupies more space than a bond pair.", a: true, why: "That is why bond angles shrink when lone pairs are present." },
  { q: "In molecular orbital theory, O₂ is diamagnetic.", a: false, why: "It has two unpaired electrons, so it is paramagnetic." },
];

export const flashcards = [
  ["What does the octet rule say?", "Atoms tend to gain, lose or share electrons to get eight in the valence shell"],
  ["Formula for formal charge?", "V − N − ½B"],
  ["What is a coordinate bond?", "A covalent bond in which one atom supplies both electrons"],
  ["What is bond enthalpy?", "Energy needed to break one mole of a specified bond in gaseous molecules"],
  ["Repulsion order of electron pairs?", "LP-LP > LP-BP > BP-BP"],
  ["Shape and angle of NH₃?", "Trigonal pyramidal, about 107°"],
  ["Shape and angle of H₂O?", "Bent, about 104.5°"],
  ["How is a σ bond formed?", "Head-on (axial) overlap along the bond axis"],
  ["How is a π bond formed?", "Sideways overlap of parallel p orbitals"],
  ["Hybridisation and geometry of SF₆?", "sp³d², octahedral"],
  ["Formula for MO bond order?", "(Nb − Na) ÷ 2"],
  ["Is O₂ paramagnetic or diamagnetic?", "Paramagnetic (two unpaired electrons)"],
];

export const selfChecks = [
  "I can explain the octet rule and its exceptions.",
  "I can draw Lewis structures and calculate formal charge.",
  "I can distinguish ionic, covalent and coordinate bonds.",
  "I can explain bond parameters, resonance and polarity.",
  "I can predict molecular shapes using VSEPR theory.",
  "I can distinguish sigma and pi bonds.",
  "I can identify hybridisation from molecular geometry.",
  "I can calculate MO bond order and predict magnetic behaviour.",
];

export const examTips = [
  "Count the electron domains around the central atom before predicting the VSEPR shape.",
  "Distinguish the electron-domain geometry from the molecular shape when lone pairs are present.",
  "Connect hybridisation with geometry and with sigma and pi bond formation.",
  "Repulsion order: LP-LP > LP-BP > BP-BP; lone pairs reduce bond angles.",
  "For MO calculations, count the bonding and antibonding electrons first, then use (Nb − Na) ÷ 2.",
  "For B₂, C₂ and N₂ the π(2p) orbitals lie below σ(2p); for O₂ and F₂ the order is reversed.",
  "Check every Lewis structure: total electron count first, then formal charges.",
  "Practise drawing orbital overlaps, molecular shapes and Lewis structures on paper.",
  "Revise definitions, examples, diagrams and the textbook evaluation questions.",
];

export const chain = ["Chemical bond", "Octet rule", "Ionic · covalent · coordinate", "Bond parameters", "VSEPR shapes", "Valence bond theory", "Hybridisation", "Molecular orbitals"];

export const MATCH_PAIRS = [
  ["Formal charge", "V − N − ½B"],
  ["Dipole moment", "μ = q × r"],
  ["Bond order (MO theory)", "(Nb − Na) ÷ 2"],
  ["Repulsion order", "LP-LP > LP-BP > BP-BP"],
  ["Single bond", "1 σ"],
  ["Double bond", "1 σ + 1 π"],
  ["Triple bond", "1 σ + 2 π"],
  ["sp hybridisation", "Linear, 180°"],
  ["sp² hybridisation", "Trigonal planar, 120°"],
  ["sp³ hybridisation", "Tetrahedral, 109.5°"],
  ["sp³d² hybridisation", "Octahedral, 90°"],
];

/* ---------- media ---------- */

export const VIDEOS = {
  types: "bonding/Ionic Covalent and Coordinate Bonds.mp4",
  shapes: "bonding/VSEPR and Molecular Shapes.mp4",
  hybrid: "bonding/Orbital Overlap and Hybridisation.mp4",
  mot: "bonding/Molecular Orbital Theory.mp4",
};
