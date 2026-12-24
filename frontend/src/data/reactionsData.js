// ============================================================================
// Lesson 12 — Basic Concepts of Organic Reactions: the 15 board-style questions
// from the lesson PDF. The options are re-ordered so the right answer is not
// always in the same place (the printed key is mostly "B").
// ============================================================================
export const fullQuizData = [
  { chapter: "Bond fission", q: "Homolytic cleavage produces", options: ["cations", "anions", "salts", "free radicals"], correct: 3, explain: "In homolysis each atom keeps one bonding electron, so two free radicals form." },
  { chapter: "Bond fission", q: "In heterolysis, the bonding pair goes to", options: ["both atoms equally", "neither atom", "one atom", "light"], correct: 2, explain: "One atom takes both electrons, giving a cation and an anion." },
  { chapter: "Electrophiles and nucleophiles", q: "An electron-pair acceptor is a", options: ["electrophile", "nucleophile", "radical", "carbanion"], correct: 0, explain: "An electrophile accepts an electron pair to form a covalent bond." },
  { chapter: "Electrophiles and nucleophiles", q: "Which is a nucleophile?", options: ["H⁺", "OH⁻", "BF₃", "NO₂⁺"], correct: 1, explain: "OH⁻ has lone pairs to donate. H⁺, BF₃ and NO₂⁺ are all electron-deficient electrophiles." },
  { chapter: "Intermediates", q: "A carbocation has", options: ["negative carbon", "no charge", "positive carbon", "one unpaired electron only"], correct: 2, explain: "A carbocation is an organic ion in which carbon carries a positive charge, with a vacant p orbital." },
  { chapter: "Intermediates", q: "A carbanion contains", options: ["a lone pair on carbon", "electron-deficient carbon", "no electrons", "only a positive charge"], correct: 0, explain: "A carbanion has a negatively charged carbon with a lone pair." },
  { chapter: "Electron effects", q: "Inductive effect is transmitted through", options: ["pi bonds only", "nuclei", "solvent only", "sigma bonds"], correct: 3, explain: "The inductive effect is a permanent shift of sigma electrons along a carbon chain and it fades quickly with distance." },
  { chapter: "Electron effects", q: "Electromeric effect involves", options: ["sigma electrons", "pi electrons", "neutrons", "protons"], correct: 1, explain: "It is the temporary, complete transfer of a pi pair when a reagent attacks." },
  { chapter: "Electron effects", q: "Resonance involves", options: ["nuclear rearrangement", "proton emission", "electron delocalisation", "an ionic lattice"], correct: 2, explain: "Electrons spread over adjacent atoms, so the real molecule is a resonance hybrid." },
  { chapter: "Electron effects", q: "Hyperconjugation commonly involves", options: ["sigma electrons", "neutrons", "core electrons", "protons"], correct: 0, explain: "It is the delocalisation of sigma electrons, usually from a C–H bond, into an adjacent empty p orbital or pi system." },
  { chapter: "Reaction types", q: "Replacement of one group by another is", options: ["addition", "elimination", "rearrangement", "substitution"], correct: 3, explain: "Substitution replaces an atom or group with another atom or group." },
  { chapter: "Reaction types", q: "Hydrogenation of ethene is", options: ["addition", "substitution", "elimination", "neutralisation"], correct: 0, explain: "H₂ adds across the C=C double bond: CH₂=CH₂ + H₂ → CH₃–CH₃." },
  { chapter: "Reaction types", q: "Dehydration of ethanol to ethene is", options: ["addition", "substitution", "elimination", "oxidation"], correct: 2, explain: "Water is removed from adjacent carbons and a C=C double bond forms." },
  { chapter: "Intermediates", q: "More substituted simple alkyl carbocations are generally", options: ["less stable", "more stable", "always unstable", "neutral"], correct: 1, explain: "More alkyl groups give more electron release (+I) and more hyperconjugation, so tertiary > secondary > primary > methyl." },
  { chapter: "Functional group interconversion", q: "Oxidation of a primary alcohol can ultimately give", options: ["an alkane only", "an ether only", "a haloalkane only", "a carboxylic acid"], correct: 3, explain: "CH₃CH₂OH → CH₃CHO → CH₃COOH: alcohol, then aldehyde, then carboxylic acid." },
];
