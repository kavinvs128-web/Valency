// ============================================================================
// Lesson 15 — Environmental Chemistry (Tamil Nadu State Board, Class XI)
// Follows the lesson PDF. Values marked "textbook guide value" or "illustrative"
// are standard textbook figures that are not in the PDF.
// ============================================================================

export const sideNavItems = [
  { id: "ev-hero", label: "Start" },
  { id: "ev-sec-obj", label: "Objectives" },
  { id: "ev-sec-env", label: "Environment" },
  { id: "ev-sec-pollutants", label: "Pollutants" },
  { id: "ev-sec-air", label: "Air pollution" },
  { id: "ev-sec-smog", label: "Smog" },
  { id: "ev-sec-control", label: "Clean air" },
  { id: "ev-sec-acid", label: "Acid rain" },
  { id: "ev-sec-climate", label: "Greenhouse" },
  { id: "ev-sec-ozone", label: "Ozone" },
  { id: "ev-sec-water", label: "Water" },
  { id: "ev-sec-eutro", label: "Eutrophication" },
  { id: "ev-sec-sewage", label: "Sewage" },
  { id: "ev-sec-soil", label: "Soil" },
  { id: "ev-sec-waste", label: "Waste & 3R" },
  { id: "ev-sec-green", label: "Green chemistry" },
  { id: "ev-sec-global", label: "Where it leads" },
  { id: "ev-sec-pledge", label: "My pledge" },
  { id: "ev-sec-revise", label: "Revision games" },
  { id: "ev-sec-think", label: "Think" },
  { id: "ev-sec-quiz", label: "Quick quiz" },
  { id: "ev-sec-memory", label: "Memory sheet" },
];

// Activities that count towards "planet health".
export const MISSIONS = [
  "spheres", "hunt", "sorter", "match", "smog", "chimney", "acid", "ph", "greenhouse", "ozone",
  "water", "eutro", "sewage", "ddt", "bins", "threeR", "greenpick", "pledge", "scramble",
];

export const objectives = [
  "Define environmental chemistry and say why the environment is worth studying",
  "Identify the main sources and effects of air, water and soil pollution",
  "Explain smog, acid rain, the greenhouse effect, global warming and ozone depletion",
  "Describe water-quality indicators and ways to control pollution",
  "Understand solid-waste management, biodegradability and the 3R principle",
  "Suggest practical steps for pollution prevention and sustainable development",
];

export const SPHERES = [
  { id: "atmo", name: "Atmosphere", c: "#38bdf8", ic: "☁️", text: "The layer of gases surrounding Earth.", eg: "Air we breathe, the ozone layer, clouds" },
  { id: "hydro", name: "Hydrosphere", c: "#3b82f6", ic: "🌊", text: "Oceans, rivers, lakes, groundwater and other water bodies.", eg: "A lake, a well, a glacier" },
  { id: "litho", name: "Lithosphere", c: "#d97706", ic: "⛰️", text: "Earth's crust, rocks and soil.", eg: "Farm soil, mountains, minerals" },
  { id: "bio", name: "Biosphere", c: "#4ade80", ic: "🌳", text: "The regions where living organisms exist.", eg: "A forest, a coral reef, you" },
];

// x, y are positions inside the 800 × 420 town picture.
export const HUNT = [
  { id: "car", x: 210, y: 345, ic: "🚗", name: "Vehicle exhaust", note: "Transport: gives out CO, NOx and particulate matter." },
  { id: "factory", x: 110, y: 205, ic: "🏭", name: "Factory and power plant", note: "Industry: SO₂, NOx, smoke and dust." },
  { id: "effluent", x: 250, y: 255, ic: "🚰", name: "Factory drain into the river", note: "Industrial effluent: chemicals, dyes, acids and toxic metals enter water." },
  { id: "farm", x: 640, y: 250, ic: "🌾", name: "Too much fertiliser and pesticide", note: "Agriculture: runoff carries nitrates, phosphates and pesticides." },
  { id: "stubble", x: 725, y: 190, ic: "🔥", name: "Stubble burning", note: "Agriculture: smoke and particulate matter fill the air." },
  { id: "cattle", x: 560, y: 195, ic: "🐄", name: "Livestock", note: "Livestock give out methane (CH₄), a greenhouse gas." },
  { id: "dump", x: 470, y: 350, ic: "🗑️", name: "Open rubbish dump", note: "Household and market waste: plastics and e-waste stay in the soil." },
  { id: "volcano", x: 420, y: 92, ic: "🌋", name: "Volcano", note: "A natural source: gases and ash, without any human activity." },
];

export const POLLUTANT_ROUNDS = [
  {
    q: "Is it emitted directly, or formed later?",
    bins: [{ id: "a", label: "Primary", sub: "emitted directly" }, { id: "b", label: "Secondary", sub: "formed by reactions" }],
    cards: [
      { t: "Carbon monoxide from a car", a: "a", why: "It comes straight out of the exhaust." },
      { t: "Ground-level ozone", a: "b", why: "It forms from NOx and VOCs in sunlight." },
      { t: "Sulphur dioxide from coal", a: "a", why: "It is released directly on burning." },
      { t: "PAN (peroxyacetyl nitrate)", a: "b", why: "PAN is made in photochemical smog." },
      { t: "Particulate matter from a site", a: "a", why: "Dust is emitted directly." },
      { t: "Nitric oxide from an engine", a: "a", why: "High engine temperatures make it, and it leaves directly." },
    ],
  },
  {
    q: "Can microorganisms break it down?",
    bins: [{ id: "a", label: "Biodegradable", sub: "microbes break it down" }, { id: "b", label: "Persistent", sub: "resists breakdown" }],
    cards: [
      { t: "Banana peel", a: "a", why: "Microbes digest it." },
      { t: "Synthetic plastic bag", a: "b", why: "Many plastics resist natural breakdown." },
      { t: "Domestic sewage", a: "a", why: "Its organic matter is broken down by microbes." },
      { t: "Mercury compounds", a: "b", why: "Toxic metals stay and can enter food chains." },
      { t: "DDT", a: "b", why: "A persistent organic chemical that builds up in living things." },
      { t: "Fallen leaves", a: "a", why: "They rot and return nutrients to soil." },
    ],
  },
];

export const airRows = [
  ["Carbon monoxide (CO)", "Incomplete combustion; vehicle exhaust", "Binds to haemoglobin, so blood carries less oxygen"],
  ["Sulphur dioxide (SO₂)", "Burning sulphur-containing coal and oil", "Irritates breathing; causes acid deposition"],
  ["Nitrogen oxides (NOx)", "High-temperature combustion; vehicles, power plants", "Breathing problems; photochemical smog and acid deposition"],
  ["Particulate matter (PM10 / PM2.5)", "Dust, combustion, industry, traffic", "Lung and heart effects; poor visibility"],
  ["Ground-level ozone (O₃)", "Secondary: NOx + VOCs in sunlight", "Irritates lungs; damages crops and materials"],
  ["Volatile organic compounds (VOCs)", "Fuel vapours, solvents, industry", "Some are toxic; help form photochemical smog"],
];

export const MATCH = [
  { p: "CO", e: "Blocks haemoglobin" },
  { p: "SO₂", e: "Makes rain acidic (H₂SO₄)" },
  { p: "PM2.5", e: "Tiny particles deep in the lungs" },
  { p: "VOCs", e: "Fuel and solvent vapours that feed smog" },
  { p: "Ground-level O₃", e: "Secondary gas that damages crops" },
  { p: "CFCs", e: "Destroy stratospheric ozone" },
];

export const DEVICES = [
  { id: "esp", name: "Electrostatic precipitator", how: "Gives particles an electric charge and collects them on oppositely charged plates.", best: "Fine dust and smoke particles" },
  { id: "bag", name: "Bag filter", how: "Passes gas through fabric bags that trap the dust, like a giant vacuum cleaner.", best: "Dry dust" },
  { id: "scrub", name: "Scrubber", how: "Sprays a liquid through the gas. A lime or alkali spray absorbs acidic gases.", best: "Acidic gases such as SO₂" },
];

export const CHIMNEY_JOBS = [
  { t: "A power station must remove fine fly-ash from hot smoke.", a: "esp", why: "Charged plates pull fine particles out of a large flow of gas." },
  { t: "A cement mill must catch dry cement dust before it leaves the bag house.", a: "bag", why: "Fabric bags filter dry dust very well." },
  { t: "A smelter must remove sulphur dioxide gas from its exhaust.", a: "scrub", why: "A gas slips past fabric bags and charged plates, but an alkali spray absorbs it." },
];

export const airControl = [
  "Use cleaner fuels and renewable energy; improve energy efficiency",
  "Maintain vehicles; use public transport, walk or cycle when practical",
  "Fit electrostatic precipitators, bag filters and scrubbers in industry",
  "Control dust at construction sites and factories",
  "Enforce emission standards and monitor air quality",
  "Do not burn waste or crop residues in the open",
];

export const ACID_STEPS = [
  "Coal, oil and engines release SO₂ and NOx",
  "Wind carries the gases high and far",
  "SO₂ is oxidised: 2SO₂ + O₂ → 2SO₃",
  "Water joins in: SO₃ + H₂O → H₂SO₄  (and 4NO₂ + O₂ + 2H₂O → 4HNO₃)",
  "Acid falls as rain, snow, fog or dry particles",
  "Lakes, soil, leaves and marble are damaged",
];

export const PH_ITEMS = [
  { n: "Lemon juice", ph: 2.3 },
  { n: "Vinegar", ph: 2.9 },
  { n: "Acid rain (example)", ph: 4.2 },
  { n: "Normal rain", ph: 5.6 },
  { n: "Pure water", ph: 7 },
  { n: "Soap solution", ph: 10 },
];

export const acidEffects = [
  "Acidifies lakes and streams, harming aquatic organisms",
  "Washes nutrients out of soil and can release toxic aluminium ions",
  "Damages leaves and slows plant growth",
  "Corrodes metals and eats into limestone and marble monuments",
];

export const GHG = [
  { f: "CO₂", n: "Carbon dioxide", src: "Fossil fuels, cement, deforestation" },
  { f: "CH₄", n: "Methane", src: "Livestock, rice fields, landfills, fossil-fuel production" },
  { f: "N₂O", n: "Nitrous oxide", src: "Farm soils, fertilisers, some industry" },
  { f: "H₂O", n: "Water vapour", src: "The most abundant one; its amount depends strongly on temperature" },
  { f: "F-gases", n: "Fluorinated gases", src: "Some industrial gases with very high warming potential" },
];

export const warmingImpacts = [
  "Sea level rises as water expands and land ice melts",
  "Rainfall patterns change; more risk of some extreme heat and heavy-rain events",
  "Stress on ecosystems, farming, water supply and health",
  "Oceans warm, affecting marine life",
];

export const warmingActions = [
  "Burn less fossil fuel and use energy efficiently",
  "Expand renewable energy; protect and restore forests",
  "Stop methane leaks and manage waste better",
  "Adapt: climate-resilient crops, water planning, early warnings",
];

export const WATER_SAMPLES = [
  { id: "A", name: "Sample A — mountain stream", look: "#7dd3fc", do: 8.5, bod: 2, ph: 7.2, turb: "Clear" },
  { id: "B", name: "Sample B — canal near a drain", look: "#a3a06a", do: 2.4, bod: 24, ph: 6.6, turb: "Very cloudy" },
  { id: "C", name: "Sample C — village pond", look: "#86d5b0", do: 6.2, bod: 4, ph: 7.6, turb: "Slightly cloudy" },
];

export const WATER_TESTS = [
  { id: "do", name: "Dissolved oxygen", unit: "mg/L", info: "Oxygen available for fish and other aquatic life. Low DO warns of pollution." },
  { id: "bod", name: "BOD", unit: "mg/L", info: "Oxygen microbes use to break down organic matter. High BOD means a lot of organic waste." },
  { id: "ph", name: "pH", unit: "", info: "How acidic or alkaline the water is. Sudden changes harm aquatic life." },
  { id: "turb", name: "Turbidity", unit: "", info: "Cloudiness caused by suspended particles." },
];

export const EUTRO_STEPS = [
  "Fertiliser and sewage wash nitrates and phosphates into a lake",
  "Algae feed on the extra nutrients and grow fast (algal bloom)",
  "The green layer blocks sunlight from plants below",
  "Algae and plants die and sink",
  "Microbes decompose them and use up dissolved oxygen",
  "Fish and other aquatic animals suffocate",
];

export const SEWAGE = [
  { id: "p", name: "Primary", what: "Screening, grit removal and sedimentation", removes: "Large objects, sand and settled solids", color: "#8b7d5a", clear: 40 },
  { id: "s", name: "Secondary", what: "Microorganisms in activated sludge or trickling filters", removes: "Biodegradable organic matter", color: "#9bb892", clear: 75 },
  { id: "t", name: "Tertiary", what: "Extra nutrient removal, filtration, adsorption or disinfection", removes: "Nutrients, fine particles and germs", color: "#8fd3f4", clear: 96 },
];

export const soilSources = [
  "Too much fertiliser and pesticide harms soil life and reaches groundwater",
  "Industrial waste and toxic metals persist and enter food chains",
  "Plastic and electronic waste stay for a long time and release harmful substances",
  "Oil spills and careless chemical disposal spoil the soil",
];

export const soilPrevention = [
  "Use integrated pest management; apply fertiliser according to soil tests",
  "Treat industrial waste; dispose of hazardous waste safely",
  "Segregate waste; stop open dumping and burning",
  "Compost suitable waste; restore land by approved methods",
];

// Illustrative DDT levels (ppm) along a food chain — the pattern is what matters.
export const CHAIN = [
  { n: "Water", ic: "💧", ppm: 0.000003 },
  { n: "Plankton", ic: "🦠", ppm: 0.04 },
  { n: "Small fish", ic: "🐟", ppm: 0.5 },
  { n: "Large fish", ic: "🐠", ppm: 2 },
  { n: "Fish-eating bird", ic: "🦅", ppm: 25 },
];

export const BINS = [
  { id: "wet", name: "Wet waste", sub: "biodegradable", ic: "🟢" },
  { id: "dry", name: "Dry waste", sub: "recyclable", ic: "🔵" },
  { id: "haz", name: "Hazardous", sub: "special collection", ic: "🔴" },
  { id: "bio", name: "Sanitary / biomedical", sub: "handled by rules", ic: "🟡" },
];

export const WASTE = [
  { t: "Vegetable peels", ic: "🥕", b: "wet" },
  { t: "Glass bottle", ic: "🍾", b: "dry" },
  { t: "Used battery", ic: "🔋", b: "haz" },
  { t: "Used bandage", ic: "🩹", b: "bio" },
  { t: "Newspaper", ic: "📰", b: "dry" },
  { t: "Dry leaves", ic: "🍂", b: "wet" },
  { t: "Old paint tin", ic: "🎨", b: "haz" },
  { t: "Aluminium can", ic: "🥫", b: "dry" },
  { t: "Used syringe", ic: "💉", b: "bio" },
  { t: "Leftover rice", ic: "🍚", b: "wet" },
  { t: "Old mobile circuit board", ic: "📱", b: "haz" },
  { t: "Sanitary pad", ic: "🧻", b: "bio" },
];

export const SCENARIOS = [
  { s: "A shop offers you a new plastic carry bag, but you have a cloth bag with you.", a: 0, why: "Saying no means the waste is never made." },
  { s: "Your school bag has a broken zip. The rest of it is fine.", a: 1, why: "Repairing and using it again keeps it out of the bin." },
  { s: "A pile of old notebooks has every page filled.", a: 2, why: "Clean paper can be made into new paper." },
  { s: "You are printing a 10-page project that only needs to be read once.", a: 0, why: "Reading on screen or printing both sides uses less to begin with." },
  { s: "An empty glass jam jar is in good condition.", a: 1, why: "Wash it and use it for storage." },
  { s: "A crushed aluminium can is lying near the bus stop.", a: 2, why: "Aluminium can be melted and made into new cans." },
];

export const GREEN_PICKS = [
  { q: "A factory makes a product and gets a lot of unwanted by-product.", a: "Use a catalytic route that gives very little by-product", b: "Keep the old route and build a bigger waste tank", why: "Prevent waste rather than treating it after it forms." },
  { q: "A lab needs a solvent for a reaction.", a: "A more toxic solvent that is a little cheaper", b: "Water or another safer solvent that works", why: "Choose safer solvents and reagents." },
  { q: "A company is choosing a raw material.", a: "A renewable plant-based material", b: "A material from a limited fossil source", why: "Prefer renewable raw materials." },
  { q: "A packaging designer has two films.", a: "One that breaks down safely after use", b: "One that stays in the soil for a very long time", why: "Design products that degrade safely." },
  { q: "A reaction can be run two ways.", a: "At very high temperature and pressure", b: "Near room temperature using a catalyst", why: "Improve energy efficiency." },
];
// Which option (0 = a, 1 = b) is the greener one, in the same order as above.
export const GREEN_ANSWERS = [0, 1, 0, 0, 1];

export const greenPrinciples = [
  "Prevent waste instead of treating it later",
  "Use safer solvents and reagents",
  "Save energy and prefer renewable raw materials",
  "Design products that break down safely",
  "Use catalysts and efficient routes to cut by-products",
];

export const PLEDGES = [
  "I will carry a cloth bag and avoid single-use plastic",
  "I will segregate wet, dry and hazardous waste at home",
  "I will switch off lights and fans when I leave a room",
  "I will close the tap while brushing and report leaks",
  "I will walk, cycle or use public transport when it is safe and practical",
  "I will never burn plastic or mixed waste",
  "I will never pour chemicals, oil or paint into drains",
  "I will plant a tree or take care of one",
];

export const SCRAMBLE = [
  { w: "SMOG", clue: "Smoke and fog: polluted air" },
  { w: "OZONE", clue: "Shields us from UV-B, high above" },
  { w: "METHANE", clue: "Greenhouse gas from cattle and rice fields" },
  { w: "EFFLUENT", clue: "Liquid waste let out by an industry" },
  { w: "COMPOST", clue: "What food scraps can become" },
  { w: "ALGAE", clue: "They bloom when a lake gets too many nutrients" },
  { w: "SCRUBBER", clue: "Washes acidic gases out of exhaust" },
  { w: "RECYCLE", clue: "The third R" },
];

export const higherEd = [
  { c: "c1", t: "Environmental engineering", d: "Treating water, air and solid waste" },
  { c: "c2", t: "Analytical chemistry", d: "Measuring pollutants at very low levels" },
  { c: "c3", t: "Atmospheric and climate science", d: "Ozone, greenhouse gases and air quality" },
  { c: "c4", t: "Toxicology and public health", d: "How pollutants affect living things" },
  { c: "c5", t: "Green chemistry and materials", d: "Safer products and processes" },
];

export const thinkQs = [
  { q: "Define environmental chemistry and pollutant.", a: "Environmental chemistry studies chemical processes in air, water and soil and how human activities affect them. A pollutant is a substance or agent that causes pollution." },
  { q: "Differentiate primary and secondary pollutants with examples.", a: "Primary pollutants are emitted directly (CO, SO₂, NOx, particulates). Secondary pollutants form in the environment by reactions (ground-level ozone, PAN)." },
  { q: "What is photochemical smog? Name two pollutants in it.", a: "Polluted air formed when NOx and VOCs react in sunlight. It contains ozone, aldehydes and PAN (any two)." },
  { q: "Explain acid deposition and state two effects.", a: "SO₂ and NOx turn into sulphuric and nitric acids that return in rain, snow, fog or dry particles. It acidifies lakes and damages marble, leaves and metals." },
  { q: "What is the greenhouse effect? Name four greenhouse gases.", a: "Certain gases absorb and re-emit infrared radiation and keep the surface warm. CO₂, CH₄, N₂O and water vapour." },
  { q: "What is BOD and why is it important?", a: "The oxygen microbes use to break down biodegradable organic matter in water. A high value shows heavy organic pollution and a risk of low dissolved oxygen." },
  { q: "Define eutrophication.", a: "Excessive enrichment of water with nutrients, mainly nitrates and phosphates, leading to algal blooms and loss of dissolved oxygen." },
  { q: "Write the 3R principle with one example each.", a: "Reduce: avoid extra packaging. Reuse: refill or repair an item. Recycle: send clean paper, glass or metal to be made into new products." },
  { q: "Why is ground-level ozone harmful when stratospheric ozone protects us?", a: "It is the same molecule in a different place. High up it absorbs UV-B; at ground level we breathe it, and it irritates lungs and damages crops." },
];

export const flashcards = [
  ["Gas that binds to haemoglobin", "Carbon monoxide"],
  ["Smog that needs sunlight", "Photochemical smog"],
  ["Two gases mainly behind acid rain", "SO₂ and NOx"],
  ["Radiation trapped by greenhouse gases", "Infrared"],
  ["Radical that destroys ozone from CFCs", "Chlorine, Cl•"],
  ["International ozone agreement of 1987", "Montreal Protocol"],
  ["Oxygen used by microbes on organic waste", "BOD"],
  ["Nutrient overload leading to algal bloom", "Eutrophication"],
  ["Sewage stage that uses microorganisms", "Secondary treatment"],
  ["Reduce, Reuse and …", "Recycle"],
];

export const tfItems = [
  { q: "Normal rain is slightly acidic.", a: true, why: "Dissolved carbon dioxide makes it mildly acidic." },
  { q: "The greenhouse effect is entirely man-made.", a: false, why: "It is natural; human activities have made it stronger." },
  { q: "A high BOD means the water is very clean.", a: false, why: "High BOD shows a lot of biodegradable organic matter." },
  { q: "One chlorine radical can destroy many ozone molecules.", a: true, why: "It is regenerated in a catalytic cycle." },
  { q: "Ground-level ozone is a primary pollutant.", a: false, why: "It is secondary: formed from NOx and VOCs in sunlight." },
  { q: "Liming an acidified lake removes the source of the pollution.", a: false, why: "It gives temporary relief only; emissions must be cut." },
  { q: "Batteries should not go into ordinary household waste.", a: true, why: "They are hazardous waste and need special collection." },
  { q: "Green chemistry aims to prevent hazardous waste.", a: true, why: "Prevention is better than treatment after the fact." },
];

export const midQuizData = [
  { q: "Which of these is a secondary pollutant?", options: ["Carbon monoxide", "Sulphur dioxide", "PAN", "Dust"], correct: 2, explain: "PAN is made by reactions in photochemical smog." },
  { q: "A scrubber is most useful for removing…", options: ["Acidic gases", "Noise", "Sunlight", "Heat only"], correct: 0, explain: "A liquid spray absorbs acidic gases such as SO₂." },
  { q: "Which reaction starts ozone destruction by CF₂Cl₂?", options: ["Reaction with water", "Splitting by UV light to give Cl•", "Burning in air", "Dissolving in the sea"], correct: 1, explain: "UV light breaks a C–Cl bond and releases a chlorine radical." },
  { q: "Water with high BOD usually has…", options: ["More oxygen for fish", "No microbes", "Falling dissolved oxygen", "No organic matter"], correct: 2, explain: "Microbes use up oxygen while decomposing the waste." },
  { q: "Which stage removes sand and large solids?", options: ["Primary", "Secondary", "Tertiary", "Disinfection"], correct: 0, explain: "Screening, grit removal and sedimentation are primary treatment." },
];

export const fullQuizData = [
  { chapter: "Basics", q: "Environmental chemistry studies…", options: ["Only metals", "Chemical processes in the environment", "Only medicines", "Only minerals"], correct: 1, explain: "It covers chemical processes in air, water and soil." },
  { chapter: "Pollutants", q: "Which is a primary air pollutant?", options: ["Ground-level ozone", "PAN", "Carbon monoxide", "Photochemical oxidant"], correct: 2, explain: "CO is emitted directly; the others form by reactions." },
  { chapter: "Smog", q: "Photochemical smog forms mainly due to…", options: ["Oxygen and nitrogen only", "Water vapour only", "Salt spray", "NOx, VOCs and sunlight"], correct: 3, explain: "Sunlight drives reactions between NOx and VOCs." },
  { chapter: "Acid rain", q: "Acid deposition is associated mainly with…", options: ["SO₂ and NOx", "Helium and neon", "Hydrogen and argon", "Methane only"], correct: 0, explain: "They become sulphuric and nitric acids." },
  { chapter: "Greenhouse", q: "Which major greenhouse gas is given out by burning fossil fuels?", options: ["Neon", "Helium", "CO₂", "Hydrogen"], correct: 2, explain: "Fossil-fuel combustion releases carbon dioxide." },
  { chapter: "Ozone", q: "Stratospheric ozone protects life by absorbing…", options: ["Sound waves", "UV radiation", "Radio waves", "All visible light"], correct: 1, explain: "It absorbs much of the harmful UV-B." },
  { chapter: "Ozone", q: "CFCs harm the ozone layer by releasing…", options: ["Sodium ions", "Calcium ions", "Nitrogen gas", "Chlorine radicals"], correct: 3, explain: "Cl• destroys ozone in a catalytic cycle." },
  { chapter: "Water", q: "BOD measures the oxygen used by…", options: ["Rocks", "Microorganisms decomposing organic matter", "Pure water", "Sunlight"], correct: 1, explain: "That is the definition of biochemical oxygen demand." },
  { chapter: "Eutrophication", q: "Eutrophication is commonly caused by excess…", options: ["Sand", "Oxygen", "Nitrates and phosphates", "Noble gases"], correct: 2, explain: "These nutrients feed algal blooms." },
  { chapter: "Water", q: "A high BOD in water generally shows…", options: ["High biodegradable organic pollution", "No organic matter", "Always pure water", "No microorganisms"], correct: 0, explain: "More waste means more oxygen is needed to break it down." },
  { chapter: "Sewage", q: "Which is a method of secondary sewage treatment?", options: ["Only screening", "Only grit removal", "Manual sorting", "Biological treatment"], correct: 3, explain: "Microorganisms break down organic matter." },
  { chapter: "Waste", q: "Which is biodegradable waste?", options: ["Glass bottle", "Vegetable peels", "Aluminium can", "Synthetic plastic"], correct: 1, explain: "Microbes can break down vegetable peels." },
  { chapter: "3R", q: "The 3R principle means…", options: ["Read, Repeat, Recall", "React, Reduce, Refine", "Reduce, Reuse, Recycle", "Remove, Replace, Return"], correct: 2, explain: "Reduce first, then reuse, then recycle." },
  { chapter: "Soil", q: "A major environmental concern about DDT is…", options: ["Persistence and biomagnification", "It breaks down instantly and harmlessly", "It produces oxygen", "It purifies water"], correct: 0, explain: "It stays and builds up along food chains." },
  { chapter: "Green chemistry", q: "Green chemistry aims to…", options: ["Increase toxic by-products", "Waste more energy", "Increase pollution", "Prevent hazardous waste and reduce harm"], correct: 3, explain: "It designs safer products and processes." },
];

export const revision = [
  ["Primary pollutant", "Emitted directly from a source"],
  ["Secondary pollutant", "Formed by reactions in the environment"],
  ["Photochemical smog", "NOx + VOCs + sunlight; may contain ozone and PAN"],
  ["Acid deposition", "Mainly from SO₂ and NOx"],
  ["Greenhouse effect", "Infrared radiation absorbed and re-emitted"],
  ["Ozone depletion", "Catalytic destruction by chlorine / bromine radicals"],
  ["BOD", "Oxygen used by microbes to degrade organic matter"],
  ["Eutrophication", "Nutrient enrichment → algal bloom → oxygen loss"],
  ["3R", "Reduce, Reuse, Recycle"],
];

export const examTips = [
  "Link every pollutant to four things: source, path, effect and control.",
  "Write the three ozone-cycle equations and point out that Cl• comes back.",
  "Practise flow charts: photochemical smog, sewage treatment and source segregation.",
  "Do not mix up the greenhouse effect with ozone depletion: they are different problems.",
];

export const flowPractice = [
  { id: "smog", title: "Flow chart: photochemical smog", steps: ["Vehicles release NOx and VOCs", "Sunlight splits NO₂ into NO and O", "O combines with O₂ to give O₃", "VOCs react further, giving aldehydes and PAN", "Photochemical smog irritates eyes and lungs"] },
  { id: "segregate", title: "Flow chart: segregation and 3R", steps: ["Refuse what you do not need (Reduce)", "Use items again or repair them (Reuse)", "Separate wet, dry and hazardous waste at home", "Compost wet waste; send dry waste for recycling", "Only the remainder goes to a sanitary landfill"] },
];
