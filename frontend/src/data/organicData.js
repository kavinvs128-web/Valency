// Lesson 11: Fundamentals of Organic Chemistry. Static data used by the page.

// The 14 board-style questions from the lesson PDF. The options are re-ordered so that the
// correct answer is not always in the same place (the original key was mostly "B").
export const fullQuizData = [
  { chapter: "Carbon", q: "The ability of carbon to form chains is", options: ["allotropy", "ionisation", "catenation", "sublimation"], correct: 2, explain: "Catenation is the property of joining atoms of the same element into chains and rings." },
  { chapter: "Carbon", q: "Carbon is tetravalent because it has", options: ["4 valence electrons", "1 valence electron", "2 valence electrons", "8 valence electrons"], correct: 0, explain: "Four valence electrons let carbon form four covalent bonds." },
  { chapter: "Homologous series", q: "Successive homologues differ by", options: ["CH₃", "H₂", "C₂H₂", "CH₂"], correct: 3, explain: "Each member differs from the next by a –CH₂– unit (14 u)." },
  { chapter: "Functional groups", q: "The functional group of an alcohol is", options: ["–CHO", "–OH", "–COOH", "–NH₂"], correct: 1, explain: "–OH on a saturated carbon is the alcohol group. –CHO is an aldehyde, –COOH an acid, –NH₂ an amine." },
  { chapter: "IUPAC naming", q: "CH₃CH₂OH is", options: ["methanol", "propanol", "ethanol", "ethanal"], correct: 2, explain: "Two carbons (eth) with the –OH suffix (ol) gives ethanol." },
  { chapter: "Isomerism", q: "Same molecular formula but different connectivity describes", options: ["constitutional isomers", "isotopes", "allotropes", "polymers"], correct: 0, explain: "Constitutional (structural) isomers have the same formula but the atoms are joined in a different order." },
  { chapter: "Isomerism", q: "Butane and 2-methylpropane show", options: ["optical isomerism", "geometrical isomerism", "tautomerism", "chain isomerism"], correct: 3, explain: "Both are C₄H₁₀, but one has a straight carbon chain and the other a branched chain." },
  { chapter: "Isomerism", q: "Cis-trans isomerism results from", options: ["free rotation", "restricted rotation", "ionic bonding", "hydrogen bonding"], correct: 1, explain: "Rotation around a C=C bond (or in a ring) is locked, so two arrangements exist." },
  { chapter: "Detection", q: "Lassaigne's test uses", options: ["copper", "zinc", "sodium", "silver"], correct: 2, explain: "Sodium fusion turns the covalently bonded elements into ionic sodium salts that can be tested in water." },
  { chapter: "Detection", q: "AgNO₃ after suitable acidification detects", options: ["halogens", "carbon", "hydrogen", "oxygen"], correct: 0, explain: "Silver ions precipitate halide ions as AgCl (white), AgBr (pale yellow) or AgI (yellow)." },
  { chapter: "Estimation", q: "The Kjeldahl method estimates", options: ["carbon", "chlorine", "hydrogen", "nitrogen"], correct: 3, explain: "Kjeldahl converts nitrogen to ammonia, which is titrated. Dumas is the other nitrogen method." },
  { chapter: "Purification", q: "Rf value is used in", options: ["distillation", "chromatography", "sublimation", "crystallisation"], correct: 1, explain: "Rf = distance moved by the spot ÷ distance moved by the solvent front." },
  { chapter: "Purification", q: "Fractional distillation separates liquids with", options: ["no boiling point", "the same density only", "close boiling points", "no vapour pressure"], correct: 2, explain: "A fractionating column repeats evaporation and condensation, which separates liquids whose boiling points are close." },
  { chapter: "Purification", q: "A common TLC stationary phase is", options: ["NaCl", "water vapour", "copper", "silica gel"], correct: 3, explain: "Silica gel or alumina coated on a plate is the usual stationary phase for thin layer chromatography." },
];
