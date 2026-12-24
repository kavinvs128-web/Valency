// ============================================================================
// Lesson 14 — Haloalkanes and Haloarenes: the 15 multiple-choice questions from
// the lesson PDF. The options are re-ordered so the right answer is not always
// in the same place (the printed key is mostly "B").
// ============================================================================
export const fullQuizData = [
  { chapter: "Classification", q: "The general representation of a haloalkane is", options: ["Ar–OH", "R–COOH", "R–NH₂", "R–X"], correct: 3, explain: "R is an alkyl group and X is a halogen." },
  { chapter: "Classification", q: "In a primary haloalkane, the halogen-bearing carbon is attached to", options: ["one carbon", "two carbons", "three carbons", "four carbons"], correct: 0, explain: "Primary: one other carbon. Secondary: two. Tertiary: three." },
  { chapter: "C–X bond", q: "C–X bond polarity is mainly due to", options: ["carbon electronegativity", "metallic bonding", "halogen electronegativity", "hydrogen bonding"], correct: 2, explain: "The halogen is more electronegative than carbon." },
  { chapter: "Preparation", q: "The Finkelstein reaction commonly uses", options: ["NaOH", "NaI in acetone", "H₂/Ni", "KMnO₄"], correct: 1, explain: "R–Cl + NaI → R–I + NaCl in acetone." },
  { chapter: "Mechanisms", q: "The SN1 rate law is", options: ["k[R–X][Nu⁻]", "k[Nu⁻]", "k[R–X]", "k[R–X]²"], correct: 2, explain: "Only the haloalkane takes part in the slow step." },
  { chapter: "Mechanisms", q: "SN2 involves", options: ["a carbocation", "a radical chain", "no nucleophile", "backside attack"], correct: 3, explain: "The nucleophile attacks opposite to the leaving group in one step." },
  { chapter: "Mechanisms", q: "Tertiary haloalkanes commonly favour", options: ["SN1", "SN2 only", "addition", "polymerisation"], correct: 0, explain: "They form stable carbocations and are too crowded for SN2." },
  { chapter: "Elimination", q: "Alcoholic KOH and heat favour", options: ["hydration", "hydrogenation", "nitration", "elimination"], correct: 3, explain: "Dehydrohalogenation gives an alkene." },
  { chapter: "Grignard", q: "The formula of a Grignard reagent is", options: ["RCOOH", "RMgX", "RX₂", "R₂O"], correct: 1, explain: "An organomagnesium halide." },
  { chapter: "Grignard", q: "A Grignard reagent must be protected from", options: ["nitrogen", "argon", "moisture", "helium"], correct: 2, explain: "Water destroys it, giving R–H and Mg(OH)X." },
  { chapter: "Haloarenes", q: "Haloarenes are less reactive because the C–X bond has", options: ["partial double-bond character", "no electrons", "ionic character only", "a hydrogen bond"], correct: 0, explain: "Resonance between the halogen lone pair and the ring." },
  { chapter: "Haloarenes", q: "Halogens on benzene are", options: ["activating meta directors", "activating ortho/para directors", "deactivating ortho/para directors", "always meta directors"], correct: 2, explain: "They withdraw electrons by induction but donate a lone pair by resonance." },
  { chapter: "Environment", q: "CFCs contribute to", options: ["nitrogen fixation", "photosynthesis", "hard water", "ozone depletion"], correct: 3, explain: "They release chlorine radicals in the stratosphere." },
  { chapter: "Environment", q: "DDT is known for", options: ["rapid biodegradation", "persistence and bioaccumulation", "use as a fertiliser", "being a noble gas"], correct: 1, explain: "It accumulates in fatty tissue and magnifies up the food chain." },
  { chapter: "Grignard", q: "RMgX + CO₂ followed by acid work-up gives", options: ["a carboxylic acid", "an alkane", "an ether", "an alkene"], correct: 0, explain: "The product is RCOOH." },
];
