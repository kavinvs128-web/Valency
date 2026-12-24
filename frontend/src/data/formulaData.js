// Lesson 1.3 — Empirical and Molecular Formula

export const sideNavItems = [
  { id: "emf-hero", label: "Intro" },
  { id: "emf-sec-obj", label: "Your mission" },
  { id: "emf-sec-what", label: "What are they" },
  { id: "emf-sec-method", label: "Golden method" },
  { id: "emf-sec-worked1", label: "Worked example" },
  { id: "emf-sec-fractions", label: "Fractional ratios" },
  { id: "emf-sec-worked2", label: "Simple ratio" },
  { id: "emf-sec-molecular", label: "Molecular formula" },
  { id: "emf-sec-combined", label: "Combined example" },
  { id: "emf-sec-mistakes", label: "Common mistakes" },
  { id: "emf-sec-industry", label: "Applications" },
  { id: "emf-sec-practice", label: "Practice" },
  { id: "emf-sec-mindmap", label: "Higher education" },
  { id: "emf-sec-play", label: "Revision games" },
  { id: "emf-sec-quiz", label: "Quiz" },
];

export const MISSIONS = ["recipe", "golden", "fraction", "builder", "mistake"];

export const objectives = [
  "Tell an empirical formula apart from a molecular formula",
  "Turn percentage composition into an empirical formula",
  "Clear fractional ratios such as 1 : 1.5",
  "Find the molecular formula from the molecular mass",
  "Spot the common mistakes before they cost marks",
];

export const comparisonRows = [
  { compound: "Glucose", empirical: "CH₂O", molecular: "C₆H₁₂O₆" },
  { compound: "Acetic acid", empirical: "CH₂O", molecular: "C₂H₄O₂" },
  { compound: "Benzene", empirical: "CH", molecular: "C₆H₆" },
  { compound: "Hydrogen peroxide", empirical: "HO", molecular: "H₂O₂" },
  { compound: "Water", empirical: "H₂O", molecular: "H₂O" },
];

export const RECIPES = [
  { id: "glu", name: "Glucose", f: "C₆H₁₂O₆", n: 6, unit: [["C", 1], ["H", 2], ["O", 1]], uf: "CH₂O" },
  { id: "ace", name: "Acetic acid", f: "C₂H₄O₂", n: 2, unit: [["C", 1], ["H", 2], ["O", 1]], uf: "CH₂O" },
  { id: "ben", name: "Benzene", f: "C₆H₆", n: 6, unit: [["C", 1], ["H", 1]], uf: "CH" },
  { id: "per", name: "Hydrogen peroxide", f: "H₂O₂", n: 2, unit: [["H", 1], ["O", 1]], uf: "HO" },
  { id: "wat", name: "Water", f: "H₂O", n: 1, unit: [["H", 2], ["O", 1]], uf: "H₂O" },
];

export const METHOD_STEPS = [
  "Assume 100 g of the compound",
  "Each % becomes a mass in grams",
  "moles = mass ÷ atomic mass",
  "Divide every mole value by the smallest",
  "Round to the nearest whole-number ratio",
  "Write the formula with those numbers as subscripts",
];

export const METHOD_SAMPLES = [
  {
    id: "a", label: "C 40% · H 6.67% · O 53.33%", formula: "CH₂O", smallest: "3.33",
    rows: [
      { el: "C", pct: 40, atomic: 12, moles: "3.33", ratio: 1 },
      { el: "H", pct: 6.67, atomic: 1, moles: "6.67", ratio: 2 },
      { el: "O", pct: 53.33, atomic: 16, moles: "3.33", ratio: 1 },
    ],
  },
  {
    id: "b", label: "C 92.3% · H 7.7%", formula: "CH", smallest: "7.69",
    rows: [
      { el: "C", pct: 92.3, atomic: 12, moles: "7.69", ratio: 1 },
      { el: "H", pct: 7.7, atomic: 1, moles: "7.70", ratio: 1 },
    ],
  },
  {
    id: "c", label: "C 54.55% · H 9.09% · O 36.36%", formula: "C₂H₄O", smallest: "2.27",
    rows: [
      { el: "C", pct: 54.55, atomic: 12, moles: "4.55", ratio: 2 },
      { el: "H", pct: 9.09, atomic: 1, moles: "9.09", ratio: 4 },
      { el: "O", pct: 36.36, atomic: 16, moles: "2.27", ratio: 1 },
    ],
  },
];

export const fractionRows = [
  { id: "f1", decimal: "0.5", multiplyBy: 2, ratio: [1, 1.5, 1], example: "1 : 1.5 : 1", whole: "2 : 3 : 2" },
  { id: "f2", decimal: "0.33 or 0.34", multiplyBy: 3, ratio: [1, 1.33, 1], example: "1 : 1.33 : 1", whole: "3 : 4 : 3" },
  { id: "f3", decimal: "0.25", multiplyBy: 4, ratio: [1, 1.25], example: "1 : 1.25", whole: "4 : 5" },
  { id: "f4", decimal: "0.20", multiplyBy: 5, ratio: [1, 1.2], example: "1 : 1.20", whole: "5 : 6" },
  { id: "f5", decimal: "0.67", multiplyBy: 3, ratio: [1, 1.67], example: "1 : 1.67", whole: "3 : 5" },
];

export const empiricalPresets = [
  { id: "ch2o", label: "CH₂O", mass: 30, atoms: [["C", 1], ["H", 2], ["O", 1]] },
  { id: "ch", label: "CH", mass: 13, atoms: [["C", 1], ["H", 1]] },
  { id: "ch2", label: "CH₂", mass: 14, atoms: [["C", 1], ["H", 2]] },
  { id: "c2h4o", label: "C₂H₄O", mass: 44, atoms: [["C", 2], ["H", 4], ["O", 1]] },
];

// Each solution has exactly one wrong line (index `bad`).
export const MISTAKE_CASES = [
  {
    q: "C = 40%, H = 6.67%, O = 53.33%. Find the empirical formula.",
    lines: ["Assume 100 g: C = 40 g, H = 6.67 g, O = 53.33 g", "Ratio of atoms = 40 : 6.67 : 53.33", "Empirical formula = C₄₀H₇O₅₃"],
    bad: 1,
    fix: "Percentages are masses, not atom counts. Divide each mass by the atomic mass first.",
  },
  {
    q: "A mole ratio comes out as C : H = 1 : 1.5. Write the formula.",
    lines: ["Both values are already divided by the smallest", "Multiply only H by 2, so C : H = 1 : 3", "Empirical formula = CH₃"],
    bad: 1,
    fix: "Multiply every part by 2: C : H = 2 : 3, giving C₂H₃.",
  },
  {
    q: "Empirical formula CH₂O, molecular mass 180. Find the molecular formula.",
    lines: ["Empirical formula mass = 12 + 2 + 16 = 30", "n = 30 ÷ 180", "Multiply every subscript by n"],
    bad: 1,
    fix: "n = molecular mass ÷ empirical formula mass = 180 ÷ 30 = 6, giving C₆H₁₂O₆.",
  },
];

export const mistakes = [
  "Do not use percentage values directly as the atom ratio.",
  "Always convert mass to moles using mass ÷ atomic mass.",
  "Always divide every mole value by the smallest mole value.",
  "Never leave decimal subscripts in the final empirical formula.",
  "When multiplying a fractional ratio, multiply every element by the same number.",
  "For molecular formula, use molecular mass ÷ empirical formula mass — never guess.",
];

export const flashcards = [
  ["What is an empirical formula?", "The simplest whole-number ratio of atoms in a compound"],
  ["What is a molecular formula?", "The actual number of atoms of each element in one molecule"],
  ["How do you find n?", "n = molecular mass ÷ empirical formula mass"],
  ["A ratio is 1 : 1.5. What do you multiply by?", "2, giving 2 : 3"],
  ["Which two formulas in this lesson share the empirical formula CH₂O?", "Glucose (C₆H₁₂O₆) and acetic acid (C₂H₄O₂)"],
];

export const tfItems = [
  { q: "Two different compounds can have the same empirical formula.", a: true, why: "Glucose and acetic acid are both CH₂O." },
  { q: "The molecular formula can be the same as the empirical formula.", a: true, why: "Water is H₂O for both (n = 1)." },
  { q: "Percentages can be used directly as subscripts.", a: false, why: "Convert to moles first." },
  { q: "n is the empirical formula mass divided by the molecular mass.", a: false, why: "It is the other way round: molecular mass ÷ empirical formula mass." },
  { q: "Benzene's empirical formula is CH.", a: true, why: "C₆H₆ divided by 6 gives CH." },
];

export const midQuizData = [
  {
    q: "What is the empirical formula of a compound with C = 40%, H = 6.67%, O = 53.33%?",
    options: ["CH₂O", "C₂H₄O₂", "CH", "C₆H₁₂O₆"],
    correct: 0,
    explain: "Moles: C = 40/12 = 3.33, H = 6.67/1 = 6.67, O = 53.33/16 = 3.33. Divide by 3.33 → C:H:O = 1:2:1 → CH₂O.",
  },
  {
    q: "A mole ratio comes out to 1 : 1.33 : 1. What should you multiply by to clear the fraction?",
    options: ["2", "3", "4", "5"],
    correct: 1,
    explain: "0.33 (≈1/3) needs ×3 to become a whole number: 1 : 1.33 : 1 → 3 : 4 : 3.",
  },
  {
    q: "CH₂O has an empirical formula mass of 30. If the molecular mass is 180, what is n?",
    options: ["3", "4", "6", "9"],
    correct: 2,
    explain: "n = molecular mass ÷ empirical formula mass = 180 ÷ 30 = 6.",
  },
  {
    q: "Benzene has empirical formula CH and molecular mass 78. What is its molecular formula?",
    options: ["C₂H₂", "C₄H₄", "C₆H₆", "C₃H₃"],
    correct: 2,
    explain: "Empirical mass of CH = 13. n = 78/13 = 6. Multiply CH by 6 → C₆H₆.",
  },
  {
    q: "What is the correct first step of the Golden Method when given percentage composition?",
    options: ["Divide moles by the smallest mole value", "Assume 100 g of the compound", "Multiply by molecular mass", "Write the formula directly"],
    correct: 1,
    explain: "Always start by assuming 100 g of the compound, so each percentage becomes a mass in grams.",
  },
];

export const fullQuizData = [
  {
    q: "What does an empirical formula represent?",
    options: ["The actual number of atoms in one molecule", "The simplest whole-number ratio of atoms", "The molecular mass of a compound", "The percentage composition by mass"],
    correct: 1,
    explain: "Empirical formula is the simplest whole-number ratio of atoms of each element — molecular formula gives the actual count.",
    chapter: "Basics",
  },
  {
    q: "A compound is 92.3% C and 7.7% H. What is its empirical formula?",
    options: ["CH", "CH₂", "CH₃", "C₂H₃"],
    correct: 0,
    explain: "Moles: C = 92.3/12 = 7.69, H = 7.7/1 = 7.70. Dividing both by 7.69 gives ≈1:1 → CH.",
    chapter: "Percentage → Formula",
  },
  {
    q: "A ratio comes out as 1 : 1.25. What whole-number ratio does this become?",
    options: ["1 : 1.25 stays as is", "2 : 3", "4 : 5", "5 : 6"],
    correct: 2,
    explain: "0.25 = 1/4, so multiply every part by 4: 1×4 : 1.25×4 = 4 : 5.",
    chapter: "Fractional ratios",
  },
  {
    q: "Empirical formula C₂H₄O has empirical mass 44, and the molecular mass is 88. What is the molecular formula?",
    options: ["C₂H₄O", "C₄H₈O₂", "C₆H₁₂O₃", "C₃H₆O"],
    correct: 1,
    explain: "n = 88 ÷ 44 = 2. Multiply every subscript in C₂H₄O by 2 → C₄H₈O₂.",
    chapter: "Molecular formula",
  },
  {
    q: "Which industry relies on this kind of composition analysis to check additive and nutrient levels?",
    options: ["Petrochemical industry", "Food industry", "Metallurgy", "Environmental analysis"],
    correct: 1,
    explain: "The food industry analyzes carbohydrates, proteins, fats and additives — composition checks rely on empirical/molecular formula work.",
    chapter: "Applications",
  },
];

export const industryCards = [
  { num: "01", title: "Pharmaceutical Industry", desc: "Determines the composition and analysis of chemical substances and drug-related compounds." },
  { num: "02", title: "Food Industry", desc: "Analyzes carbohydrates, proteins, fats and additives against labelled composition." },
  { num: "03", title: "Fertilizer Industry", desc: "Checks composition and elemental analysis of fertilizer chemicals." },
  { num: "04", title: "Petrochemical Industry", desc: "Analyzes fuels, hydrocarbons and petroleum products by formula." },
  { num: "05", title: "Metallurgy", desc: "Determines composition of compounds formed during extraction and processing of metals." },
  { num: "06", title: "Environmental Analysis", desc: "Analyzes water, soil, air and industrial waste for chemical composition." },
  { num: "07", title: "Research Laboratories", desc: "Determines empirical composition of unknown substances from analytical data." },
];

export const practiceQuestions = [
  { q: "Find the empirical formula of a compound containing C = 40%, H = 6.67%, O = 53.33%.", a: "CH₂O" },
  { q: "Find the empirical formula of a compound containing C = 92.3%, H = 7.7%.", a: "CH" },
  { q: "Empirical formula = CH₂O and molecular mass = 180. Find the molecular formula.", a: "n = 6, so C₆H₁₂O₆" },
  { q: "Empirical formula = CH₂ and molecular mass = 42. Find the molecular formula.", a: "n = 3, so C₃H₆" },
  { q: "A compound contains 52.17% C, 13.04% H and 34.78% O. Molecular mass = 46. Find both formulas.", a: "Ratio 2 : 6 : 1, so the empirical formula is C₂H₆O (mass 46); n = 1, so the molecular formula is also C₂H₆O" },
  { q: "Two compounds share the empirical formula CH₂O but have different molecular formulas. Explain why, with examples.", a: "Their n values differ: acetic acid C₂H₄O₂ (n = 2) and glucose C₆H₁₂O₆ (n = 6)" },
];

export const higherEdBranches = [
  { c: "c1", title: "B.Sc Chemistry", desc: "Organic, inorganic, analytical & physical chemistry — lab calculations and composition analysis." },
  { c: "c2", title: "B.Pharm / Pharmacy", desc: "Chemical composition, pharmaceutical analysis, and understanding molecular formulas." },
  { c: "c3", title: "Engineering", desc: "Chemical engineering, materials engineering, metallurgy and fuel analysis." },
  { c: "c1", title: "Biochemistry / Life Sciences", desc: "Molecular composition of organic and biological substances." },
  { c: "c2", title: "Research", desc: "Identification and characterization of unknown compounds." },
];
