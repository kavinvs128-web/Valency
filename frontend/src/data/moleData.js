// Lesson 1.2 — Mole Concept

export const NA = 6.022e23;

export const sideNavItems = [
  { id: "mc-hero", label: "Intro" },
  { id: "mc-sec-obj", label: "Your mission" },
  { id: "mc-sec-what", label: "What is a mole" },
  { id: "mc-sec-formulas", label: "Formulas" },
  { id: "mc-sec-stage", label: "See it happen" },
  { id: "mc-sec-molar", label: "Molar mass" },
  { id: "mc-sec-calculator", label: "Try it yourself" },
  { id: "mc-sec-worked", label: "Worked examples" },
  { id: "mc-sec-equations", label: "Mole & equations" },
  { id: "mc-sec-industry", label: "Applications" },
  { id: "mc-sec-practice", label: "Practice" },
  { id: "mc-sec-mindmap", label: "Future plan" },
  { id: "mc-sec-play", label: "Revision games" },
  { id: "mc-sec-quiz", label: "Quiz" },
];

export const MISSIONS = ["count", "journey", "molar", "balance", "reactor", "match"];

export const objectives = [
  "Explain what one mole means and why chemists need it",
  "Work out the molar mass of a compound",
  "Convert between mass, moles and number of particles",
  "Read a balanced equation as a ratio of moles",
  "Use the mole concept to solve exam problems",
];

export const substances = [
  { id: "h2o", label: "H₂O", name: "Water", M: 18 },
  { id: "co2", label: "CO₂", name: "Carbon dioxide", M: 44 },
  { id: "nacl", label: "NaCl", name: "Salt", M: 58.5 },
  { id: "o2", label: "O₂", name: "Oxygen gas", M: 32 },
  { id: "nh3", label: "NH₃", name: "Ammonia", M: 17 },
  { id: "n2", label: "N₂", name: "Nitrogen gas", M: 28 },
];

export const JOURNEYS = [
  { id: "h2o", label: "18 g of water", f: "H₂O", mass: 18, M: 18, unit: "molecules" },
  { id: "co2", label: "22 g of CO₂", f: "CO₂", mass: 22, M: 44, unit: "molecules" },
  { id: "nh3", label: "34 g of ammonia", f: "NH₃", mass: 34, M: 17, unit: "molecules" },
  { id: "nacl", label: "117 g of salt", f: "NaCl", mass: 117, M: 58.5, unit: "formula units" },
];

export const ATOMS = [
  { s: "H", m: 1, color: "#e2e8f0" },
  { s: "C", m: 12, color: "#94a3b8" },
  { s: "N", m: 14, color: "#60a5fa" },
  { s: "O", m: 16, color: "#f87171" },
  { s: "Na", m: 23, color: "#c084fc" },
  { s: "Cl", m: 35.5, color: "#4ade80" },
];

export const TARGETS = [
  { f: "H₂O", name: "water", need: { H: 2, O: 1 } },
  { f: "CO₂", name: "carbon dioxide", need: { C: 1, O: 2 } },
  { f: "NH₃", name: "ammonia", need: { N: 1, H: 3 } },
  { f: "NaCl", name: "salt", need: { Na: 1, Cl: 1 } },
  { f: "CH₄", name: "methane", need: { C: 1, H: 4 } },
];

export const COUNT_SPEEDS = [
  { id: "one", label: "1 per second", rate: 1 },
  { id: "world", label: "8 billion people, 1 each per second", rate: 8e9 },
  { id: "million", label: "1 million per second", rate: 1e6 },
  { id: "billion", label: "1 billion per second", rate: 1e9 },
];

// per "batch": how many moles of each species the balanced equation uses or makes
export const REACTIONS = [
  {
    id: "water", label: "Hydrogen + oxygen", eq: "2H₂ + O₂ → 2H₂O",
    left: [{ f: "H₂", n: 2, color: "#7dd3fc" }, { f: "O₂", n: 1, color: "#f87171" }],
    right: [{ f: "H₂O", n: 2, color: "#a78bfa" }],
    goal: { f: "H₂O", moles: 8 },
  },
  {
    id: "haber", label: "Haber process", eq: "N₂ + 3H₂ → 2NH₃",
    left: [{ f: "N₂", n: 1, color: "#60a5fa" }, { f: "H₂", n: 3, color: "#7dd3fc" }],
    right: [{ f: "NH₃", n: 2, color: "#4ade80" }],
    goal: { f: "NH₃", moles: 6 },
  },
];

export const memoryPairs = [
  { id: 1, term: "n = m ÷ M", meaning: "Moles from mass" },
  { id: 2, term: "m = n × M", meaning: "Mass from moles" },
  { id: 3, term: "N = n × Nₐ", meaning: "Particles from moles" },
  { id: 4, term: "n = N ÷ Nₐ", meaning: "Moles from particles" },
  { id: 5, term: "Nₐ = 6.022 × 10²³", meaning: "Avogadro's constant" },
  { id: 6, term: "MASS → MOLES → PARTICLES", meaning: "The golden sequence" },
];

export const flashcards = [
  ["What is one mole?", "6.022 × 10²³ particles of a substance"],
  ["What is the molar mass of water?", "18 g/mol"],
  ["How do you get moles from mass?", "n = m ÷ M"],
  ["How do you get particles from moles?", "N = n × Nₐ"],
  ["What do the coefficients in a balanced equation tell you?", "The ratio of moles that react and form"],
];

export const tfItems = [
  { q: "One mole of water and one mole of carbon dioxide have the same mass.", a: false, why: "They have the same number of molecules, but 18 g and 44 g." },
  { q: "One mole of O₂ contains 6.022 × 10²³ molecules.", a: true, why: "A mole counts the particles named, here O₂ molecules." },
  { q: "One mole of O₂ contains 6.022 × 10²³ oxygen atoms.", a: false, why: "Each molecule has two atoms, so there are 1.204 × 10²⁴ atoms." },
  { q: "To convert mass into moles you divide by the molar mass.", a: true, why: "n = m ÷ M." },
  { q: "In N₂ + 3H₂ → 2NH₃, 1 g of N₂ reacts with 3 g of H₂.", a: false, why: "The ratio 1 : 3 is in moles, not grams." },
];

export const midQuizData = [
  {
    q: "How many moles are in 36 g of H₂O? (M = 18 g/mol)",
    options: ["0.5 mol", "1 mol", "2 mol", "36 mol"],
    correct: 2,
    explain: "n = m / M = 36 / 18 = 2 mol.",
  },
  {
    q: "What is the value of the Avogadro constant?",
    options: ["6.022 × 10²²", "6.022 × 10²³", "3.011 × 10²³", "1.602 × 10⁻¹⁹"],
    correct: 1,
    explain: "Nₐ = 6.022 × 10²³ mol⁻¹ — the number of particles in one mole of anything.",
  },
  {
    q: "Find the mass of 0.5 mole of CO₂. (M = 44 g/mol)",
    options: ["11 g", "22 g", "44 g", "88 g"],
    correct: 1,
    explain: "m = n × M = 0.5 × 44 = 22 g.",
  },
  {
    q: "How many molecules are in 2 moles of any molecular substance?",
    options: ["6.022 × 10²³", "1.204 × 10²⁴", "3.011 × 10²³", "6.022 × 10²⁴"],
    correct: 1,
    explain: "N = n × Nₐ = 2 × 6.022 × 10²³ = 1.204 × 10²⁴ molecules.",
  },
  {
    q: "A sample has 1.505 × 10²³ particles. How many moles is that?",
    options: ["0.25 mol", "0.5 mol", "1 mol", "2 mol"],
    correct: 0,
    explain: "n = N / Nₐ = 1.505 × 10²³ ÷ 6.022 × 10²³ ≈ 0.25 mol.",
  },
];

export const fullQuizData = [
  {
    q: "What does 1 mole of any substance always contain?",
    options: ["12 particles", "6.022 × 10²³ particles", "1 gram of substance", "Avogadro's number of grams"],
    correct: 1,
    explain: "By definition, 1 mole = Avogadro's number = 6.022 × 10²³ particles, no matter the substance.",
    chapter: "Mole basics",
  },
  {
    q: "Find the number of moles in 88 g of CO₂. (M = 44 g/mol)",
    options: ["0.5 mol", "1 mol", "2 mol", "4 mol"],
    correct: 2,
    explain: "n = m / M = 88 / 44 = 2 mol.",
    chapter: "Mass → Moles",
  },
  {
    q: "How many molecules are present in 1 mole of H₂O?",
    options: ["1", "18", "6.022 × 10²³", "3.011 × 10²³"],
    correct: 2,
    explain: "N = n × Nₐ = 1 × 6.022 × 10²³ = 6.022 × 10²³ molecules.",
    chapter: "Moles → Particles",
  },
  {
    q: "In N₂ + 3H₂ → 2NH₃, how many moles of NH₃ form from 6 moles of H₂ (excess N₂)?",
    options: ["2 mol", "3 mol", "4 mol", "6 mol"],
    correct: 2,
    explain: "Mole ratio H₂ : NH₃ = 3 : 2, so 6 mol H₂ × (2/3) = 4 mol NH₃.",
    chapter: "Mole ratios",
  },
  {
    q: "What is the mass of 0.25 mole of NaOH? (M = 40 g/mol)",
    options: ["4 g", "8 g", "10 g", "40 g"],
    correct: 2,
    explain: "m = n × M = 0.25 × 40 = 10 g.",
    chapter: "Moles → Mass",
  },
];

export const industryCards = [
  { num: "01", title: "Fertilizer Industry", eq: "N₂ + 3H₂ → 2NH₃  (ratio 1:3:2)", use: "Determines exactly how much nitrogen and hydrogen is needed to manufacture ammonia for fertilizers." },
  { num: "02", title: "Pharmaceutical Industry", eq: "n = m / M", use: "Used to prepare medicines, calculate reactant quantities, and control the purity of drugs." },
  { num: "03", title: "Chemical Industries", eq: "Raw materials → Reaction → Products", use: "Selects the correct amount of raw material, predicts product quantity, and reduces wastage." },
  { num: "04", title: "Laboratory Applications", eq: "Titration · Solution preparation", use: "Chemists use mole calculations for solution preparation, titration, and quantitative analysis." },
];

export const practiceQuestions = [
  { q: "Find the number of moles in 9 g of water (H₂O).", a: "n = 9 ÷ 18 = 0.5 mol" },
  { q: "How many molecules are present in 0.5 mole of CO₂?", a: "0.5 × 6.022 × 10²³ = 3.011 × 10²³ molecules" },
  { q: "Calculate the mass of 3 moles of NaCl. (M = 58.5 g mol⁻¹)", a: "m = 3 × 58.5 = 175.5 g" },
  { q: "How many moles are present in 3.011 × 10²³ atoms of sodium?", a: "0.5 mol" },
  { q: "If 6 mol of H₂ reacts completely with excess N₂, how many moles of NH₃ form?", a: "4 mol (H₂ : NH₃ = 3 : 2)" },
  { q: "Calculate the number of moles in 4.4 g of CO₂.", a: "n = 4.4 ÷ 44 = 0.1 mol" },
  { q: "Which contains more particles — 1 mole of O₂ or 1 mole of Fe? Explain your reasoning.", a: "Equal numbers: 6.022 × 10²³ O₂ molecules and 6.022 × 10²³ Fe atoms. Counted as atoms, the O₂ has twice as many." },
];

export const careerMapRows = [
  { id: "ug", c: "c1", title: "UG courses", badge: { text: "mostly estimated", tone: "amber" }, items: "B.Sc Chemistry, B.Tech Chemical Engg, B.Pharm, B.Tech Metallurgy, B.Sc Biotech, B.Tech Food Tech" },
  { id: "pg", c: "c1", title: "PG & research", badge: { text: "mostly estimated", tone: "amber" }, items: "M.Sc/M.Tech → PhD → MS abroad → MBA pivot" },
  { id: "jobsIndia", c: "c1", title: "Jobs — India", badge: { text: "mostly verified", tone: "olive" }, items: "QC/Analytical Chemist, Process Chemist, Metallurgist, Environmental Chemist, Lecturer, CSIR/DRDO Scientist" },
  { id: "jobsAbroad", c: "c1", title: "Jobs — abroad", badge: { text: "1 of 5 verified", tone: "amber" }, items: "US · Germany · Canada · Australia · Gulf (UAE/Saudi)" },
  { id: "industries", c: "c2", title: "Industries", badge: null, items: "Fertilizer, Pharma dosage, Petrochemical, Food & beverage, Cement, Metal extraction" },
  { id: "skills", c: "c2", title: "Skills & resources", badge: null, items: "Stoichiometric calc, Titration/gravimetric, Python, Scientific communication + NPTEL, Coursera, internships" },
  { id: "exams", c: "c2", title: "Entrance exams", badge: null, items: "JEE · NEET · CUET · IIT JAM · CSIR-NET · GATE · BARC OCES · GRE" },
];
