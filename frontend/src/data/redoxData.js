// Lesson 1.1 — Oxidation and Reduction

export const sideNavItems = [
  { id: "or-hero", label: "Intro" },
  { id: "or-sec-obj", label: "Your mission" },
  { id: "or-sec-redox", label: "Redox" },
  { id: "or-sec-electron", label: "Electron transfer" },
  { id: "or-sec-rules", label: "Definitions" },
  { id: "or-sec-agents", label: "Agents" },
  { id: "or-sec-number", label: "Oxidation number" },
  { id: "or-sec-special", label: "Special cases" },
  { id: "or-sec-worked", label: "Worked examples" },
  { id: "or-sec-industry", label: "Applications" },
  { id: "or-sec-practice", label: "Practice" },
  { id: "or-sec-play", label: "Revision games" },
  { id: "or-sec-quiz", label: "Quiz" },
];

export const MISSIONS = ["lab", "oilrig", "agents", "number", "roles"];

export const objectives = [
  "Define oxidation and reduction in four different ways",
  "Follow the electrons in a redox reaction",
  "Pick out the oxidising agent and the reducing agent",
  "Calculate the oxidation number of an element",
  "Recognise disproportionation and comproportionation",
];

export const flashcards = [
  ["What does OIL stand for?", "Oxidation Is Loss of electrons"],
  ["What does RIG stand for?", "Reduction Is Gain of electrons"],
  ["Oxidation number of free elements?", "Always 0 — e.g. Na, Fe, He, Ne"],
  ["Oxidation number of O in a peroxide?", "−1 (e.g. in H₂O₂)"],
  ["In CuO + H₂ → Cu + H₂O, who's the reducing agent?", "H₂ — it gets oxidized to H₂O"],
  ["Mn oxidation number in KMnO₄?", "+7"],
];

export const tfItems = [
  { q: "Oxidation can happen on its own, without any reduction.", a: false, why: "The electrons lost by one species must be taken by another." },
  { q: "The reducing agent is itself oxidised.", a: true, why: "It gives electrons away, so it is oxidised while it reduces the other species." },
  { q: "The oxidation number of chlorine in Cl₂ is −1.", a: false, why: "Cl₂ is a free element, so each atom is 0." },
  { q: "Gaining hydrogen is a form of reduction.", a: true, why: "Loss of hydrogen is oxidation; gain of hydrogen is reduction." },
  { q: "Oxygen always has oxidation number −2 in its compounds.", a: false, why: "It is −1 in peroxides and −1/2 in superoxides." },
];

export const midQuizData = [
  {
    q: "Cu + Cl₂ → CuCl₂ — what is Cl₂ here?",
    options: ["Oxidizing agent", "Reducing agent", "Neither", "Both"],
    correct: 0,
    explain: "Cl₂ gets reduced (gains electrons) while causing Cu to be oxidized — so it's the oxidizing agent.",
  },
  {
    q: "Which species undergoes disproportionation?",
    options: ["HCl", "NaCl", "H₂O₂", "NH₃"],
    correct: 2,
    explain: "In H₂O₂, oxygen (−1) splits into O at −2 (H₂O) and 0 (O₂) — both oxidized and reduced at once.",
  },
  {
    q: "Oxidation number of Cr in K₂Cr₂O₇?",
    options: ["+3", "+6", "+7", "+2"],
    correct: 1,
    explain: "2(+1) + 2x + 7(−2) = 0 → 2x = 12 → x = +6.",
  },
  {
    q: "In Zn + CuSO₄ → ZnSO₄ + Cu, who is the reducing agent?",
    options: ["Cu²⁺", "SO₄²⁻", "Zn", "ZnSO₄"],
    correct: 2,
    explain: "Zn loses electrons (gets oxidized) — by giving electrons away, it reduces Cu²⁺. That makes Zn the reducing agent.",
  },
  {
    q: "Oxidation number of O in KO₂ (superoxide)?",
    options: ["−2", "−1", "−1/2", "0"],
    correct: 2,
    explain: "Superoxide ion O₂⁻ splits charge across two oxygens: −1/2 each.",
  },
];

export const fullQuizData = [
  {
    q: "In the reaction Zn + CuSO₄ → ZnSO₄ + Cu, which species is oxidized?",
    options: ["Cu²⁺", "Zn", "SO₄²⁻", "Cu"],
    correct: 1,
    explain: "Zn loses 2 electrons (Zn → Zn²⁺ + 2e⁻), so it is oxidized. The reducing agent is always the species that gets oxidized.",
    chapter: "Redox basics",
  },
  {
    q: "According to the OIL RIG mnemonic, which statement correctly defines reduction?",
    options: [
      "Reduction Is Loss of electrons",
      "Reduction Is Gain of electrons",
      "Oxidation Is Loss of electrons",
      "Oxidation Is Gain of electrons",
    ],
    correct: 1,
    explain: "RIG = Reduction Is Gain of electrons. OIL = Oxidation Is Loss of electrons.",
    chapter: "OIL RIG mnemonic",
  },
  {
    q: "What is the oxidation number of Mn in KMnO₄?",
    options: ["+4", "+5", "+6", "+7"],
    correct: 3,
    explain: "(+1) + x + 4(−2) = 0 → 1 + x − 8 = 0 → x = +7.",
    chapter: "Oxidation numbers",
  },
  {
    q: "In the reaction CuO + H₂ → Cu + H₂O, which is the oxidizing agent?",
    options: ["H₂", "Cu", "CuO", "H₂O"],
    correct: 2,
    explain: "CuO is reduced (loses oxygen → Cu), so it is the oxidizing agent. H₂ is oxidized, making it the reducing agent.",
    chapter: "Oxidizing & reducing agents",
  },
  {
    q: "Which of the following reactions is an example of disproportionation?",
    options: ["Fe + 2Fe³⁺ → 3Fe²⁺", "2H₂O₂ → 2H₂O + O₂", "Zn + CuSO₄ → ZnSO₄ + Cu", "CuO + H₂ → Cu + H₂O"],
    correct: 1,
    explain: "In 2H₂O₂ → 2H₂O + O₂, oxygen goes from −1 to both −2 and 0 simultaneously. Option A is comproportionation.",
    chapter: "Disproportionation",
  },
];

export const industryCards = [
  { num: "01", title: "Extraction of iron", eq: "Fe₂O₃ + 3CO → 2Fe + 3CO₂", use: "Blast furnace process — Fe₂O₃ is reduced, CO is oxidized." },
  { num: "02", title: "Sulphuric acid (Contact Process)", eq: "2SO₂ + O₂ → 2SO₃", use: "Fertilizer and chemical industries." },
  { num: "03", title: "Nitric oxide (Ostwald Process)", eq: "4NH₃ + 5O₂ → 4NO + 6H₂O", use: "Explosives and fertilizer manufacturing." },
  { num: "04", title: "Electroplating", eq: "Ag⁺ + e⁻ → Ag", use: "Jewellery, automobile parts, electronics." },
  { num: "05", title: "Batteries & fuel cells", eq: "Lead-acid · Lithium-ion", use: "Phones, laptops, electric vehicles." },
  { num: "06", title: "Bleaching industry", eq: "Bleaching powder · H₂O₂", use: "Paper, textiles, water treatment." },
];

export const practiceQuestions = [
  { q: "Find the oxidation state of Cl in HClO₄.", a: "+7, from (+1) + x + 4(−2) = 0" },
  { q: "Find the oxidation state of N in NH₄NO₂.", a: "−3 in NH₄⁺ and +3 in NO₂⁻" },
  { q: "Identify oxidizing & reducing agents in: MnO₂ + 4HCl → MnCl₂ + Cl₂ + 2H₂O", a: "MnO₂ is the oxidizing agent (Mn +4 → +2); HCl is the reducing agent (Cl −1 → 0)" },
  { q: "Balance: Cr₂O₇²⁻ + Fe²⁺ → Cr³⁺ + Fe³⁺", a: "In acid: Cr₂O₇²⁻ + 6Fe²⁺ + 14H⁺ → 2Cr³⁺ + 6Fe³⁺ + 7H₂O" },
  { q: "Why is H₂O₂ called both an oxidizing and a reducing agent?", a: "Oxygen is −1, between −2 and 0, so it can be reduced to −2 or oxidized to 0" },
  { q: "Calculate the oxidation number of S in S₂O₈²⁻.", a: "+6. Two of the oxygens form a peroxide link and are −1: 2x + 6(−2) + 2(−1) = −2" },
  { q: "Which is the stronger oxidizing agent — KMnO₄ or O₂?", a: "KMnO₄ in acidic solution (E° = +1.51 V, against +1.23 V for O₂)" },
];

/* ---------- activity data ---------- */

export const LAB_PAIRS = [
  {
    id: "zn", label: "Zinc in copper sulphate", metal: "Zn", ion: "Cu²⁺", after: "Cu",
    rod: "#94a3b8", deposit: "#c2703d", from: "rgba(56,189,248,.62)", to: "rgba(186,230,253,.14)",
    eq: "Zn + Cu²⁺ → Zn²⁺ + Cu", ox: "Zn → Zn²⁺ + 2e⁻", red: "Cu²⁺ + 2e⁻ → Cu",
    see: "The blue colour fades and reddish-brown copper coats the zinc.",
  },
  {
    id: "mg", label: "Magnesium in copper sulphate", metal: "Mg", ion: "Cu²⁺", after: "Cu",
    rod: "#cbd5e1", deposit: "#c2703d", from: "rgba(56,189,248,.62)", to: "rgba(186,230,253,.14)",
    eq: "Mg + Cu²⁺ → Mg²⁺ + Cu", ox: "Mg → Mg²⁺ + 2e⁻", red: "Cu²⁺ + 2e⁻ → Cu",
    see: "Magnesium gives its electrons even more readily than zinc, so copper appears quickly.",
  },
  {
    id: "cu", label: "Copper in silver nitrate", metal: "Cu", ion: "Ag⁺", after: "Ag",
    rod: "#c2703d", deposit: "#f1f5f9", from: "rgba(186,230,253,.14)", to: "rgba(56,189,248,.55)",
    eq: "Cu + 2Ag⁺ → Cu²⁺ + 2Ag", ox: "Cu → Cu²⁺ + 2e⁻", red: "2Ag⁺ + 2e⁻ → 2Ag",
    see: "Silver crystals grow on the copper and the solution turns blue as Cu²⁺ forms.",
  },
];

export const OILRIG_CARDS = [
  { q: "Fe²⁺ → Fe³⁺ + e⁻", a: "ox", why: "An electron is lost and the oxidation number rises." },
  { q: "Cl₂ + 2e⁻ → 2Cl⁻", a: "red", why: "Electrons are gained." },
  { q: "2Mg + O₂ → 2MgO  (think about Mg)", a: "ox", why: "Magnesium gains oxygen." },
  { q: "CuO → Cu  (using H₂)", a: "red", why: "Copper oxide loses oxygen." },
  { q: "CH₃CH₂OH → CH₃CHO + H₂", a: "ox", why: "Ethanol loses hydrogen." },
  { q: "CH₂=CH₂ + H₂ → CH₃–CH₃", a: "red", why: "Ethene gains hydrogen." },
  { q: "Mn goes from +7 to +2", a: "red", why: "The oxidation number falls." },
  { q: "Zn → Zn²⁺ + 2e⁻", a: "ox", why: "Zinc loses two electrons." },
];

export const AGENT_REACTIONS = [
  { eq: "CuO + H₂ → Cu + H₂O", species: ["CuO", "H₂"], oa: "CuO", ra: "H₂", why: "CuO loses oxygen (reduced). H₂ gains oxygen (oxidised)." },
  { eq: "Zn + CuSO₄ → ZnSO₄ + Cu", species: ["Zn", "CuSO₄"], oa: "CuSO₄", ra: "Zn", why: "Cu²⁺ takes electrons; Zn gives them away." },
  { eq: "Cu + Cl₂ → CuCl₂", species: ["Cu", "Cl₂"], oa: "Cl₂", ra: "Cu", why: "Chlorine gains electrons from copper." },
  { eq: "Fe₂O₃ + 3CO → 2Fe + 3CO₂", species: ["Fe₂O₃", "CO"], oa: "Fe₂O₃", ra: "CO", why: "In the blast furnace, CO takes the oxygen away from iron(III) oxide." },
];

// parts: [symbol, how many, known oxidation number]; a known value of null marks the unknown x
export const OX_COMPOUNDS = [
  { id: "kmno4", f: "KMnO₄", find: "Mn", charge: 0, x: 7, parts: [["K", 1, 1], ["Mn", 1, null], ["O", 4, -2]] },
  { id: "k2cr2o7", f: "K₂Cr₂O₇", find: "Cr", charge: 0, x: 6, parts: [["K", 2, 1], ["Cr", 2, null], ["O", 7, -2]] },
  { id: "hno3", f: "HNO₃", find: "N", charge: 0, x: 5, parts: [["H", 1, 1], ["N", 1, null], ["O", 3, -2]] },
  { id: "nh3", f: "NH₃", find: "N", charge: 0, x: -3, parts: [["N", 1, null], ["H", 3, 1]] },
  { id: "so4", f: "SO₄²⁻", find: "S", charge: -2, x: 6, parts: [["S", 1, null], ["O", 4, -2]] },
  { id: "na2s4o6", f: "Na₂S₄O₆", find: "S (average)", charge: 0, x: 2.5, parts: [["Na", 2, 1], ["S", 4, null], ["O", 6, -2]] },
];
