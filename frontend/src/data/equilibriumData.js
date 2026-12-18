// Lesson 8 — Physical and Chemical Equilibrium. All lesson text and game data.

/* ---------- navigation ---------- */

export const sideNavItems = [
  { id: "eq-hero", label: "Top" },
  { id: "eq-sec-obj", label: "Learning outcomes" },
  { id: "eq-sec-intro", label: "Dynamic equilibrium" },
  { id: "eq-sec-physical", label: "Physical equilibrium" },
  { id: "eq-sec-gas", label: "Gas in a liquid" },
  { id: "eq-sec-chem", label: "Chemical equilibrium" },
  { id: "eq-sec-mass", label: "Law of mass action" },
  { id: "eq-sec-kc", label: "Kc and ICE tables" },
  { id: "eq-sec-kp", label: "Kp and Kc" },
  { id: "eq-sec-k", label: "What K tells you" },
  { id: "eq-sec-q", label: "Reaction quotient" },
  { id: "eq-sec-lech", label: "Le Chatelier" },
  { id: "eq-sec-no2", label: "The brown gas" },
  { id: "eq-sec-cat", label: "Catalyst & inert gas" },
  { id: "eq-sec-haber", label: "Haber process" },
  { id: "eq-sec-vant", label: "Van't Hoff" },
  { id: "eq-sec-worked", label: "Worked examples" },
  { id: "eq-sec-daily", label: "Everyday & industry" },
  { id: "eq-sec-higher", label: "Higher education" },
  { id: "eq-sec-global", label: "Careers" },
  { id: "eq-sec-think", label: "Think & answer" },
  { id: "eq-sec-quiz", label: "Quick quiz" },
  { id: "eq-sec-check", label: "Self-evaluation" },
  { id: "eq-sec-memory", label: "Memory sheet" },
];

export const objectives = [
  "Explain reversible reactions and dynamic equilibrium.",
  "Describe solid–liquid, liquid–vapour and solid–vapour equilibria.",
  "Explain dissolution equilibrium for solids and gases in liquids.",
  "Distinguish homogeneous and heterogeneous chemical equilibria.",
  "State the law of mass action and write Kc and Kp expressions.",
  "Use the relationship between Kp and Kc.",
  "Use the reaction quotient Q to predict the direction of a reaction.",
  "Apply Le Chatelier's principle to concentration, pressure and temperature.",
  "Explain the effects of catalysts and inert gases.",
  "Describe the Van't Hoff equation and how K depends on temperature.",
];

/* ---------- prediction challenges ---------- */

export const PREDICT = {
  dynamic: { q: "A reversible reaction has reached equilibrium. What are the molecules doing now?", options: ["Nothing — the reaction has stopped", "Still changing both ways at equal rates", "Only the forward reaction continues"], correct: 1, why: "Both reactions keep running. They run at the same rate, so the amounts stop changing." },
  equal: { q: "At equilibrium, must the amounts of reactant and product be equal?", options: ["Yes, always 50 : 50", "Yes, if the reaction is reversible", "No — only the rates are equal"], correct: 2, why: "The rates are equal. The amounts depend on K, and can be very unequal." },
  soda: { q: "You open a bottle of soda. What happens to the dissolved carbon dioxide?", options: ["It slowly escapes", "More of it dissolves", "Nothing changes"], correct: 0, why: "Opening removes the high CO₂ pressure above the liquid, so dissolved gas comes out." },
  catalyst: { q: "You add a catalyst to a reaction that is already at equilibrium. What happens to the amounts?", options: ["More product forms", "More reactant forms", "Nothing changes"], correct: 2, why: "A catalyst speeds up both directions equally. It never changes the equilibrium composition." },
  syringe: { q: "A sealed syringe of brown NO₂ / colourless N₂O₄ is squeezed to half its volume. What do you see after a moment?", options: ["It goes darker and stays that dark", "It goes darker, then fades a little", "It goes paler at once"], correct: 1, why: "Squeezing first crowds the NO₂ (darker). Then equilibrium shifts to the side with fewer gas molecules, N₂O₄, so some colour fades." },
  vant: { q: "A forward reaction is exothermic. You raise the temperature. What happens to K?", options: ["K decreases", "K increases", "K stays the same"], correct: 0, why: "Heating favours the endothermic direction — here the reverse one — so K falls." },
};

/* ---------- sorting games ---------- */

export const SORT_CLASSES = {
  physical: [
    { id: "sl", label: "Solid–liquid", tone: "#22d3ee" },
    { id: "lv", label: "Liquid–vapour", tone: "#fb923c" },
    { id: "sv", label: "Solid–vapour", tone: "#a78bfa" },
    { id: "ds", label: "Dissolution", tone: "#4ade80" },
  ],
  phase: [
    { id: "homo", label: "Homogeneous", tone: "#22d3ee" },
    { id: "hetero", label: "Heterogeneous", tone: "#fb923c" },
  ],
  dn: [
    { id: "pos", label: "Δn(g) > 0", tone: "#4ade80" },
    { id: "zero", label: "Δn(g) = 0", tone: "#facc15" },
    { id: "neg", label: "Δn(g) < 0", tone: "#fb7185" },
  ],
  shift: [
    { id: "right", label: "Shifts right →", tone: "#4ade80" },
    { id: "none", label: "No shift", tone: "#facc15" },
    { id: "left", label: "← Shifts left", tone: "#fb7185" },
  ],
};

export const SORT_PHYSICAL = [
  { t: "Ice(s) ⇌ Water(l) at 0 °C", k: "sl", why: "A solid and its liquid: melting and freezing at equal rates." },
  { t: "Water(l) ⇌ Water vapour(g) in a closed flask", k: "lv", why: "Evaporation and condensation balance." },
  { t: "Iodine(s) ⇌ Iodine vapour(g)", k: "sv", why: "Sublimation and deposition balance." },
  { t: "Sugar(s) ⇌ Sugar(aq) in a saturated solution", k: "ds", why: "Dissolving and crystallising balance." },
  { t: "CO₂(g) ⇌ CO₂(aq) in a sealed soft drink", k: "ds", why: "A gas dissolving in a liquid is also a dissolution equilibrium." },
  { t: "Camphor(s) ⇌ Camphor vapour(g) in a closed jar", k: "sv", why: "Camphor sublimes directly to vapour." },
];

export const SORT_PHASE = [
  { t: "H₂(g) + I₂(g) ⇌ 2HI(g)", k: "homo", why: "All three are gases." },
  { t: "CaCO₃(s) ⇌ CaO(s) + CO₂(g)", k: "hetero", why: "Solids and a gas." },
  { t: "N₂(g) + 3H₂(g) ⇌ 2NH₃(g)", k: "homo", why: "All gases." },
  { t: "Fe³⁺(aq) + SCN⁻(aq) ⇌ FeSCN²⁺(aq)", k: "homo", why: "Everything is in one aqueous phase." },
  { t: "3Fe(s) + 4H₂O(g) ⇌ Fe₃O₄(s) + 4H₂(g)", k: "hetero", why: "Solids and gases together." },
  { t: "H₂O(l) ⇌ H₂O(g)", k: "hetero", why: "Liquid and gas are two different phases." },
];

export const SORT_DN = [
  { t: "PCl₅(g) ⇌ PCl₃(g) + Cl₂(g)", k: "pos", why: "Δn = 2 − 1 = +1." },
  { t: "H₂(g) + I₂(g) ⇌ 2HI(g)", k: "zero", why: "Δn = 2 − 2 = 0, so Kp = Kc." },
  { t: "N₂(g) + 3H₂(g) ⇌ 2NH₃(g)", k: "neg", why: "Δn = 2 − 4 = −2." },
  { t: "2SO₂(g) + O₂(g) ⇌ 2SO₃(g)", k: "neg", why: "Δn = 2 − 3 = −1." },
  { t: "CaCO₃(s) ⇌ CaO(s) + CO₂(g)", k: "pos", why: "Only gases count: Δn = 1 − 0 = +1." },
  { t: "N₂(g) + O₂(g) ⇌ 2NO(g)", k: "zero", why: "Δn = 2 − 2 = 0." },
];

export const SORT_SHIFT = [
  { t: "N₂ + 3H₂ ⇌ 2NH₃: pressure is increased by shrinking the vessel.", k: "right", why: "The product side has fewer gas moles (2 versus 4)." },
  { t: "H₂ + I₂ ⇌ 2HI: pressure is increased.", k: "none", why: "2 moles of gas on each side — no side is favoured." },
  { t: "PCl₅ ⇌ PCl₃ + Cl₂: some Cl₂ is added.", k: "left", why: "Adding a product pushes the reaction backwards." },
  { t: "N₂ + 3H₂ ⇌ 2NH₃: argon is added at constant volume.", k: "none", why: "The partial pressures of the reacting gases do not change." },
  { t: "PCl₅ ⇌ PCl₃ + Cl₂: argon is added at constant pressure.", k: "right", why: "The volume grows, which favours the side with more gas moles." },
  { t: "N₂ + 3H₂ ⇌ 2NH₃ + heat: the temperature is raised.", k: "left", why: "Heating favours the endothermic (reverse) direction." },
  { t: "2SO₂ + O₂ ⇌ 2SO₃: a catalyst (V₂O₅) is added.", k: "none", why: "A catalyst only changes how fast equilibrium is reached." },
  { t: "N₂ + 3H₂ ⇌ 2NH₃: ammonia is removed as it forms.", k: "right", why: "Removing a product pulls the reaction forwards." },
];

/* ---------- law of mass action builder ---------- */
// side: "r" reactant, "p" product. phase: g, aq, s, l. Pure solids and liquids are left out.

export const KC_REACTIONS = [
  { id: "hi", eq: "H₂(g) + I₂(g) ⇌ 2HI(g)", species: [{ f: "H₂(g)", side: "r", n: 1, phase: "g" }, { f: "I₂(g)", side: "r", n: 1, phase: "g" }, { f: "HI(g)", side: "p", n: 2, phase: "g" }] },
  { id: "nh3", eq: "N₂(g) + 3H₂(g) ⇌ 2NH₃(g)", species: [{ f: "N₂(g)", side: "r", n: 1, phase: "g" }, { f: "H₂(g)", side: "r", n: 3, phase: "g" }, { f: "NH₃(g)", side: "p", n: 2, phase: "g" }] },
  { id: "pcl5", eq: "PCl₅(g) ⇌ PCl₃(g) + Cl₂(g)", species: [{ f: "PCl₅(g)", side: "r", n: 1, phase: "g" }, { f: "PCl₃(g)", side: "p", n: 1, phase: "g" }, { f: "Cl₂(g)", side: "p", n: 1, phase: "g" }] },
  { id: "caco3", eq: "CaCO₃(s) ⇌ CaO(s) + CO₂(g)", species: [{ f: "CaCO₃(s)", side: "r", n: 1, phase: "s" }, { f: "CaO(s)", side: "p", n: 1, phase: "s" }, { f: "CO₂(g)", side: "p", n: 1, phase: "g" }] },
  { id: "fe", eq: "3Fe(s) + 4H₂O(g) ⇌ Fe₃O₄(s) + 4H₂(g)", species: [{ f: "Fe(s)", side: "r", n: 3, phase: "s" }, { f: "H₂O(g)", side: "r", n: 4, phase: "g" }, { f: "Fe₃O₄(s)", side: "p", n: 1, phase: "s" }, { f: "H₂(g)", side: "p", n: 4, phase: "g" }] },
];

/* ---------- Kp and Kc ---------- */

export const KP_REACTIONS = [
  { id: "pcl5", eq: "PCl₅(g) ⇌ PCl₃(g) + Cl₂(g)", products: 2, reactants: 1, kc: 0.04 },
  { id: "hi", eq: "H₂(g) + I₂(g) ⇌ 2HI(g)", products: 2, reactants: 2, kc: 54 },
  { id: "so3", eq: "2SO₂(g) + O₂(g) ⇌ 2SO₃(g)", products: 2, reactants: 3, kc: 280 },
  { id: "nh3", eq: "N₂(g) + 3H₂(g) ⇌ 2NH₃(g)", products: 2, reactants: 4, kc: 0.5 },
];

/* ---------- worked examples ---------- */

export const EXAMPLES = [
  { law: "Write Kc", q: "For N₂(g) + 3H₂(g) ⇌ 2NH₃(g), write the equilibrium expression.", steps: [["Balanced equation", "N₂ + 3H₂ ⇌ 2NH₃ — all gases, so nothing is left out"], ["Rule", "products over reactants, each raised to its coefficient"], ["Answer", "Kc = [NH₃]² / ([N₂][H₂]³)"]] },
  { law: "Δn(g)", q: "For 2SO₂(g) + O₂(g) ⇌ 2SO₃(g), calculate Δn(g) and relate Kp to Kc.", steps: [["Count gas moles", "products = 2, reactants = 2 + 1 = 3"], ["Δn(g)", "2 − 3 = −1"], ["Formula", "Kp = Kc (RT)^Δn(g)"], ["Answer", "Δn(g) = −1, so Kp = Kc / (RT)"]] },
  { law: "Reaction quotient", q: "K = 5.0 and Q = 2.0. Predict the direction of reaction.", steps: [["Compare", "Q (2.0) is less than K (5.0)"], ["Meaning", "there is not yet enough product"], ["Answer", "The forward reaction runs, forming more products"]] },
  { law: "Reverse reaction", q: "K = 4 for A ⇌ B. Find K for B ⇌ A.", steps: [["Rule", "reversing a reaction turns K into 1/K"], ["Answer", "K(reverse) = 1/4 = 0.25"]] },
  { law: "Multiply coefficients", q: "K = 3 for A ⇌ B. Find K for 2A ⇌ 2B.", steps: [["Rule", "multiplying every coefficient by n turns K into Kⁿ"], ["Answer", "K(new) = 3² = 9"]] },
  { law: "Pressure shift", q: "For N₂ + 3H₂ ⇌ 2NH₃, predict the effect of increasing the pressure.", steps: [["Count gas moles", "left = 4, right = 2"], ["Principle", "higher pressure favours the side with fewer gas moles"], ["Answer", "Equilibrium shifts to the right, forming more NH₃"]] },
];

/* ---------- applications ---------- */

export const everyday = [
  { ic: "🥤", t: "Carbonated drinks", where: "Any sealed soft-drink bottle", why: "Dissolved carbon dioxide is in equilibrium with the gas above the liquid." },
  { ic: "🩸", t: "Oxygen transport in blood", where: "Your lungs and tissues", why: "Oxygen binds reversibly to haemoglobin: it loads in the lungs and unloads where it is needed." },
  { ic: "🏭", t: "Chemical manufacture", where: "Haber process and other plants", why: "Conditions are chosen to push reversible reactions towards the product." },
  { ic: "🪨", t: "Lime kilns", where: "Making quicklime from limestone", why: "Temperature and carbon dioxide pressure control how far CaCO₃ decomposes." },
  { ic: "🌊", t: "Natural waters", where: "Rivers, lakes and oceans", why: "Gas dissolution and acid–base equilibria affect water chemistry." },
  { ic: "🧪", t: "Laboratory chemistry", where: "Research and testing", why: "Equilibrium constants predict composition and direction of reaction." },
];

export const industrial = [
  { t: "Ammonia", d: "High pressure, a compromise temperature and an iron catalyst; NH₃ is removed as it forms." },
  { t: "Sulfuric acid", d: "SO₂ is oxidised to SO₃ over a vanadium catalyst at a controlled temperature." },
  { t: "Quicklime", d: "Kilns sweep CO₂ away so limestone keeps decomposing." },
  { t: "Soft drinks", d: "CO₂ is filled under pressure so more of it dissolves." },
  { t: "Methanol", d: "Made from CO and H₂ under pressure, where fewer gas moles are favoured." },
];

export const higherEd = [
  { t: "Physical chemistry", d: "Thermodynamics of equilibrium and reaction rates.", c: "c1" },
  { t: "Chemical engineering", d: "Reactor design, recycle streams and separation.", c: "c2" },
  { t: "Biochemistry & medicine", d: "Haemoglobin, enzymes and buffers in the body.", c: "c3" },
  { t: "Environmental science", d: "Gas exchange, ocean chemistry and water quality.", c: "c1" },
  { t: "Pharmacy", d: "Drug solubility, ionisation and formulation.", c: "c2" },
  { t: "Materials & metallurgy", d: "Furnace atmospheres and decomposition of ores.", c: "c3" },
];

export const globalOps = [
  { i: "🏭", t: "Fertiliser and chemical process industries." },
  { i: "💊", t: "Pharmaceutical development and quality control." },
  { i: "🥤", t: "Food and beverage processing." },
  { i: "🩺", t: "Clinical and biomedical laboratories." },
  { i: "🌍", t: "Water treatment and environmental monitoring." },
  { i: "🔬", t: "Research in catalysis and green chemistry." },
];

export const skills = ["Writing expressions", "ICE tables", "Unit sense", "Graph reading", "Prediction", "Laboratory observation", "Modelling", "Communication"];

/* ---------- questions ---------- */

export const thinkQs = [
  { q: "Why can equilibrium not be reached when water boils away from an open pan?", a: "The system is open. Vapour leaves the pan, so condensation can never catch up with evaporation. Equilibrium needs a closed system." },
  { q: "A catalyst makes a factory far more productive. Yet it does not change the equilibrium yield. How?", a: "It speeds up forward and reverse reactions equally, so the same equilibrium is reached in much less time — more batches per day." },
  { q: "Why does a warm soft drink lose its fizz faster than a cold one?", a: "Dissolving a gas in water releases heat. Raising the temperature favours the endothermic direction — gas coming out of solution." },
  { q: "Why do mountaineers breathe with difficulty at great heights?", a: "The partial pressure of oxygen is low, so the haemoglobin–oxygen equilibrium lies further towards unloaded haemoglobin." },
  { q: "Why does industry not use a very low temperature for ammonia, though it would give a higher yield?", a: "At low temperature the reaction is far too slow. A compromise temperature with a catalyst gives the most ammonia per hour." },
  { q: "If K = 1 × 10⁵⁰, will the reaction definitely be fast?", a: "No. K tells how far a reaction goes, not how fast. A reaction with a huge K can still be extremely slow." },
];

export const midQuizData = [
  { q: "At equilibrium, which is always true?", options: ["Amounts are equal", "Rates of both reactions are equal", "Reactions have stopped", "Only products remain"], correct: 1, explain: "Forward rate = reverse rate." },
  { q: "Which is left out of the Kc expression for CaCO₃(s) ⇌ CaO(s) + CO₂(g)?", options: ["CO₂ only", "CaO only", "Both solids", "Nothing"], correct: 2, explain: "Pure solids are omitted, so Kc = [CO₂]." },
  { q: "For A ⇌ B, K = 10. If Q = 50, the reaction goes…", options: ["Forward", "Reverse", "Nowhere", "Both ways unequally for ever"], correct: 1, explain: "Q > K: too much product, so reverse." },
  { q: "For N₂ + 3H₂ ⇌ 2NH₃, expanding the vessel…", options: ["Favours NH₃", "Favours N₂ and H₂", "Has no effect", "Changes K"], correct: 1, explain: "Lower pressure favours the side with more gas moles." },
  { q: "Which change alters the value of K?", options: ["Adding a reactant", "Changing pressure", "Adding a catalyst", "Changing temperature"], correct: 3, explain: "Only temperature changes K." },
];

export const fullQuizData = [
  { chapter: "Basics", q: "At chemical equilibrium, the forward and reverse reaction rates are:", options: ["Zero", "Equal", "Unequal", "Infinite"], correct: 1, explain: "Equal rates define equilibrium." },
  { chapter: "Dynamic", q: "Chemical equilibrium is dynamic because:", options: ["Reactions stop", "Concentrations become zero", "Temperature changes", "Both directions continue"], correct: 3, explain: "Both reactions keep going." },
  { chapter: "Physical", q: "Which is a liquid–vapour equilibrium?", options: ["Ice melting", "Rusting iron", "Water evaporating in a closed vessel", "Burning fuel"], correct: 2, explain: "Evaporation and condensation balance in a closed vessel." },
  { chapter: "Kc", q: "For H₂ + I₂ ⇌ 2HI, Kc is:", options: ["[HI]²/([H₂][I₂])", "[H₂][I₂]/[HI]²", "[HI]/[H₂]", "[HI]²"], correct: 0, explain: "Products over reactants, with powers from the equation." },
  { chapter: "Heterogeneous", q: "Pure solids in a heterogeneous K expression are:", options: ["Always in the numerator", "Always in the denominator", "Omitted", "Taken as zero"], correct: 2, explain: "Their active mass is constant, so they are left out." },
  { chapter: "Kp–Kc", q: "If Δn(g) = 0, then:", options: ["Kp = Kc", "Kp = 0", "Kc = 0", "Kp = 1/Kc"], correct: 0, explain: "(RT)⁰ = 1." },
  { chapter: "Q", q: "If Q is less than K, the reaction proceeds mainly:", options: ["In reverse", "Neither way", "It stops", "Forward"], correct: 3, explain: "More product is needed." },
  { chapter: "Catalyst", q: "A catalyst changes the:", options: ["Value of K", "Equilibrium composition", "Time taken to reach equilibrium", "Reaction enthalpy"], correct: 2, explain: "Only the speed changes." },
  { chapter: "Pressure", q: "Increasing the pressure favours the side with:", options: ["More gas moles", "Fewer gas moles", "More solids", "Higher temperature"], correct: 1, explain: "The system reduces the number of gas molecules." },
  { chapter: "Temperature", q: "Increasing the temperature favours the:", options: ["Endothermic direction", "Exothermic direction", "Forward direction always", "Reverse direction always"], correct: 0, explain: "The extra heat is absorbed." },
  { chapter: "Van't Hoff", q: "For an exothermic reaction, raising the temperature generally makes K:", options: ["Increase", "Stay unchanged", "Become zero", "Decrease"], correct: 3, explain: "The reverse, endothermic direction is favoured." },
  { chapter: "K rules", q: "If a reaction is reversed, the new equilibrium constant is:", options: ["K", "2K", "1/K", "K²"], correct: 2, explain: "Numerator and denominator swap." },
];

export const tfItems = [
  { q: "At equilibrium both reactions have stopped.", a: false, why: "Both continue at equal rates." },
  { q: "Reactant and product concentrations must be equal at equilibrium.", a: false, why: "They stay constant, but need not be equal." },
  { q: "Equilibrium can be approached from either side.", a: true, why: "Start with reactants only or products only." },
  { q: "Pure liquids are left out of heterogeneous K expressions.", a: true, why: "Their active mass is constant." },
  { q: "A catalyst increases the value of K.", a: false, why: "It only helps equilibrium to be reached faster." },
  { q: "A large K means the reaction is fast.", a: false, why: "K tells the extent, not the rate." },
  { q: "Adding an inert gas at constant volume does not shift the equilibrium.", a: true, why: "Partial pressures of the reacting gases are unchanged." },
  { q: "For an endothermic reaction, K increases with temperature.", a: true, why: "Heating favours the endothermic direction." },
];

export const flashcards = [
  ["What is equilibrium in a reversible reaction?", "Forward and reverse rates are equal"],
  ["Is chemical equilibrium static or dynamic?", "Dynamic"],
  ["Equilibrium between ice and water?", "Solid–liquid equilibrium"],
  ["Name the concentration equilibrium constant.", "Kc"],
  ["Name the partial-pressure equilibrium constant.", "Kp"],
  ["What is omitted from heterogeneous K expressions?", "Pure solids and pure liquids"],
  ["What does Q represent?", "Reaction quotient"],
  ["Condition for equilibrium using Q and K?", "Q = K"],
  ["Which principle predicts equilibrium shifts?", "Le Chatelier's principle"],
  ["What does a catalyst change?", "The rate of reaching equilibrium"],
  ["Which direction does heating favour?", "The endothermic direction"],
  ["Which equation links K and temperature?", "Van't Hoff equation"],
];

export const selfChecks = [
  "I can explain physical and dynamic chemical equilibrium.",
  "I can distinguish homogeneous and heterogeneous equilibria.",
  "I can write Kc and Kp expressions.",
  "I can use the Kp–Kc relationship.",
  "I can compare Q with K to predict the direction of reaction.",
  "I can apply Le Chatelier's principle.",
  "I can explain the effects of a catalyst and an inert gas.",
  "I can interpret the Van't Hoff equation.",
];

export const examTips = [
  "At equilibrium, forward rate = reverse rate; concentrations stay constant.",
  "Physical and chemical equilibria are both dynamic.",
  "Kc uses equilibrium concentrations; Kp uses equilibrium partial pressures.",
  "Omit pure solids and pure liquids from heterogeneous K expressions.",
  "Kp = Kc (RT)^Δn(g), counting gaseous species only.",
  "Q < K: forward. Q > K: reverse. Q = K: equilibrium.",
  "A catalyst does not change K or the equilibrium composition.",
  "Heating favours the endothermic direction.",
  "Higher pressure favours the side with fewer gaseous moles.",
  "The Van't Hoff equation describes how K depends on temperature.",
];

export const chain = ["Reversible reaction", "Equal rates", "Law of mass action", "Kc & Kp", "Q versus K", "Le Chatelier", "Van't Hoff"];

export const MATCH_PAIRS = [
  ["Concentration constant", "Kc = [C]^c[D]^d / [A]^a[B]^b"],
  ["Pressure constant", "Kp = PC^c·PD^d / PA^a·PB^b"],
  ["Kp and Kc", "Kp = Kc (RT)^Δn(g)"],
  ["Forward favoured", "Q < K"],
  ["Reverse favoured", "Q > K"],
  ["Reversed equation", "K′ = 1/K"],
  ["Coefficients × n", "K′ = Kⁿ"],
  ["Van't Hoff", "ln(K₂/K₁) = (ΔH°/R)(1/T₁ − 1/T₂)"],
];

/* ---------- media ---------- */

export const VIDEOS = {
  dynamic: "equilibrium/Dynamic Equilibrium.mp4",
  constant: "equilibrium/Equilibrium Constant and Reaction Quotient.mp4",
  shift: "equilibrium/Le Chatelier's Principle.mp4",
  haber: "equilibrium/Haber Process and Van't Hoff Equation.mp4",
};
