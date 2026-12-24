// ============================================================================
// BASIC CONCEPTS OF ORGANIC REACTIONS (Class 11, Unit 12) — CAREER PAGE DATA
// ============================================================================
// This page leans on the reaction-focused careers: synthesis and process
// chemistry, drug discovery, polymers and materials, computational chemistry
// and electrochemical (redox) technology. Entries that are identical to the
// Fundamentals of Organic Chemistry page are IMPORTED from organicCareerData.js
// so their verification notes stay in one place; only the 'why this matters'
// blurb is rewritten for reactions.
//
// VERIFICATION KEY — every object below carries a `verified` field:
//   "search"       = taken from a web search in the 22 Dec 2026 research pass,
//                    or carried over from the earlier pages (which say so).
//   "public-scale" = a fixed, published government pay scale or fellowship
//                    (CSIR), not a market estimate.
//   "estimate"     = NOT independently verified. General knowledge or weak
//                    secondary sources. Treat as a placeholder and re-check
//                    before presenting to students as fact.
// All Indian figures are annual CTC / base pay in INR unless marked otherwise.
// "%" fields are 0–100 values for the progress-bar UI — a rough relative
// indicator, NOT an official statistic. USD/CAD→INR conversions are rough.
//
// Search tools returned summaries, not the pages themselves, so every "search"
// note says or implies "confirm on the source".
//
// HONEST GAPS (22 Dec 2026 pass): Payscale has no India page for 'polymer
// chemist' or 'computational chemist', so the polymer figure comes from
// AmbitionBox / Jooble (self-reported, wide ranges) and the computational,
// battery and process-safety figures are estimates; the pharma CRDMO size
// (IBEF projection) and the ICRA figure measure different things and are not
// added together; specialty-chemical market sizes differ by source (about
// US$64–67 billion for 2024–25 in third-party reports, with growth forecasts
// from about 3.8% to 12.4% a year depending on the report and year), so no
// single size is quoted as fact; no sector figures were searched for
// polymers or batteries; only the US and Canada were researched for jobs
// abroad.
// ============================================================================

import {
  UG_COURSES as ORG_UG,
  JOBS_INDIA as ORG_JOBS,
  JOBS_ABROAD as ORG_ABROAD,
  EXAMS as ORG_EXAMS,
} from "./organicCareerData";

const pick = (list, id, patch = {}) => ({ ...list.find((x) => x.id === id), ...patch });

// ----------------------------------------------------------------------------
// 1. UNDERGRADUATE COURSES
// ----------------------------------------------------------------------------
export const UG_COURSES = [
  pick(ORG_UG, "bsc-chemistry", {
    whyBlurb:
      "Reaction mechanisms are the heart of a chemistry degree. Curved arrows, reactive intermediates and the six reaction types you just learned come back in every organic paper, from substitution and elimination to named reactions.",
  }),
  pick(ORG_UG, "bs-ms-iiser", {
    whyBlurb:
      "The most research-heavy route to the mechanisms side of chemistry: physical organic chemistry, catalysis and synthesis labs where students propose and test new reactions from the first years.",
  }),
  pick(ORG_UG, "bpharm", {
    whyBlurb:
      "Drug molecules are made, broken down and modified by the reaction types in this lesson. Medicinal chemistry, drug metabolism (oxidation, reduction, hydrolysis) and synthesis of drug intermediates all rest on them.",
  }),
  pick(ORG_UG, "btech-chemical", {
    whyBlurb:
      "Plants run these reactions at tonne scale. Chemical engineers pick conditions that favour substitution over elimination, control heat from exothermic reactions and keep unwanted by-products down.",
  }),
  {
    id: "polymer-materials",
    title: "B.Tech / B.Sc Polymer Science, Plastics or Materials Science",
    subtitle: "3-4 yrs · Institutes with polymer, plastics or materials programmes (check current intake at each institute)",
    entranceExams: ["JEE Main (B.Tech routes)", "CUET-UG (B.Sc routes)", "State CETs / institute tests"],
    duration: "3–4 years",
    salary: "≈ ₹2L – ₹4L (fresher, estimate) — AmbitionBox Polymer Technologist overall range ₹1.5L – ₹9L",
    salaryPercent: 34,
    verified: "estimate",
    verifiedNote:
      "NOT searched course by course. The only pay evidence is AmbitionBox's self-reported Polymer Technologist range (about ₹1.5L–₹9L, very wide) and Jooble's polymer-chemistry page (about ₹2.5L–₹6.8L). Programme names, entrance routes and intake differ by institute — read each admission notice.",
    whyBlurb:
      "Plastics, rubbers and fibres are made by addition and condensation reactions. Polymer scientists use the same ideas about reactive intermediates, initiators and electron-rich or electron-poor sites to design new materials.",
    details: {
      topColleges: ["Check current intake at each institute", "Institutes with polymer / plastics technology departments", "IITs with materials science programmes"],
      careerExits: ["Polymer and plastics processing", "Materials testing", "Packaging and coatings R&D", "M.Tech / MS / PhD"],
      keySubjects: ["Polymer Chemistry", "Organic Chemistry", "Materials Characterisation", "Polymer Processing"],
      furtherStudy: ["M.Tech Polymer / Materials (GATE)", "MS/PhD abroad", "MBA"],
    },
  },
];

// ----------------------------------------------------------------------------
// 2. PG / RESEARCH PATHWAY (grouped, step-ladder style)
// ----------------------------------------------------------------------------
export const PG_STEPS = [
  {
    group: "M.Sc / M.Tech / M.Pharm",
    steps: [
      {
        title: "M.Sc Chemistry (Organic specialisation)",
        desc: "Goes deep into mechanisms: SN1 / SN2, E1 / E2, addition and rearrangement reactions, named reactions, stereochemistry and retrosynthesis.",
        badges: ["IIT JAM (Chemistry)", "CUET-PG"],
        salary: "Direct-job pay ≈ ₹3L – ₹7L (estimate)",
        tag: "Mechanism-track",
        verified: "estimate",
        verifiedNote: "Salary NOT independently verified. Exam details are on the Exams tab.",
      },
      {
        title: "M.Pharm / M.S. (Pharm) in Medicinal Chemistry (NIPER and others)",
        desc: "Designs drug molecules by changing functional groups, then plans the reaction routes to make them.",
        badges: ["GPAT", "NIPER JEE"],
        salary: "₹3L – ₹8L (estimate)",
        tag: "Pharma-track",
        verified: "estimate",
        verifiedNote:
          "Salary NOT independently searched. NIPER JEE eligibility (including whether a GPAT score is compulsory for each programme) was reported inconsistently, so read the current official notification.",
      },
      {
        title: "M.Tech Polymer / Materials / Chemical Engineering",
        desc: "Scales reactions from flask to plant and designs polymers and materials: reactors, heat control, polymerisation and processing.",
        badges: ["GATE (Chemical Engineering / Materials)", "Institute entrance tests"],
        salary: "₹6L – ₹12L (estimate)",
        tag: "Specialist-track",
        verified: "estimate",
        verifiedNote: "NOT independently searched. Programme names, GATE papers and placements differ widely between institutes.",
      },
    ],
  },
  {
    group: "PhD",
    steps: [
      {
        title: "PhD in Organic Synthesis, Catalysis, Physical Organic or Polymer Chemistry",
        desc: "4–6 years inventing new reactions and catalysts, proving mechanisms with spectroscopy and kinetics, or building new polymers and materials.",
        badges: ["CSIR-NET (JRF)", "GATE", "Institute entrance tests"],
        salary: "₹37,000/month fellowship → ₹42,000/month as SRF",
        tag: "Deep research",
        verified: "public-scale",
        verifiedNote:
          "CSIR-HRDG circular (carried over from the Periodic and Organic pages): JRF ₹37,000/month rising to SRF ₹42,000/month plus annual contingency and HRA.",
      },
    ],
  },
  {
    group: "International",
    steps: [
      {
        title: "MS / PhD Abroad (Organic Chemistry, Catalysis, Materials Science or Chemical Engineering)",
        desc: "Research groups worldwide work on new reactions, green catalysts, drug synthesis, polymers and battery materials.",
        badges: ["GRE (often optional)", "IELTS/TOEFL"],
        salary: "US median pay: chemist $91,240 · materials scientist $117,790 (BLS, May 2025)",
        tag: "Global track",
        verified: "search",
        verifiedNote:
          "U.S. Bureau of Labor Statistics Occupational Outlook Handbook via web-search summary (22 Dec 2026 pass): chemists $91,240 and materials scientists $117,790, both May 2025 medians. Confirm on bls.gov.",
      },
    ],
  },
  {
    group: "Certification / Non-traditional",
    steps: [
      {
        title: "Cheminformatics, computational chemistry and process-safety short courses",
        desc: "Short courses on modelling molecules and reactions on a computer, or on spotting reaction hazards such as runaway heat. Useful for chemistry graduates moving into computational or safety roles.",
        badges: ["Any chemistry / chemical-engineering degree", "Online and classroom options exist"],
        salary: "No single Indian pay figure — see the Jobs tab (estimate)",
        tag: "Skills track",
        verified: "estimate",
        verifiedNote:
          "NOT researched as a course. Course names, providers and fees change, so check the current catalogue of recognised providers (for example NPTEL / SWAYAM or university certificate programmes) before choosing one.",
      },
    ],
  },
];

// ----------------------------------------------------------------------------
// 3. JOBS — INDIA
// ----------------------------------------------------------------------------
export const JOBS_INDIA = [
  pick(ORG_JOBS, "organic-process-chemist", {
    subtitle: "Chooses and tunes the reactions that make drug intermediates and fine chemicals: which reagent, which solvent, how hot, how to avoid side products",
  }),
  pick(ORG_JOBS, "medicinal-chemist", {
    subtitle: "Plans the routes that build new drug-like molecules, using substitution, addition, oxidation and reduction steps to change functional groups one at a time",
  }),
  {
    id: "polymer-chemist",
    title: "Polymer / Materials Chemist (plastics, coatings, adhesives)",
    subtitle: "Designs the reactions that join small molecules into polymers and tests how the final material behaves",
    employers: ["Plastics and polymer makers", "Paint, coatings and adhesives companies", "Packaging firms", "Materials R&D labs"],
    qualifications: ["M.Sc Chemistry (Organic / Polymer)", "B.Tech Polymer / Plastics / Chemical", "PhD for senior R&D"],
    fresherSalary: "≈ ₹2.5L – ₹4L (Jooble polymer-chemistry range ≈₹2.5L–₹6.8L; AmbitionBox Polymer Technologist ≈₹1.5L–₹9L)",
    fresherPercent: 38,
    seniorSalary: "₹10L – ₹25L (estimate)",
    seniorPercent: 62,
    verified: "estimate",
    verifiedNote:
      "No Payscale India page for 'polymer chemist' was found. The lower range comes from Jooble (≈₹2,50,574–₹6,83,699, a job-board estimate) and AmbitionBox (self-reported, ≈₹1.5L–₹9L, very wide). Payscale Chemist (all types, 2026) averages ≈₹3.0L. The senior range is an estimate.",
    details: {
      dayToDay: ["Run polymerisation reactions and control temperature and initiator", "Test strength, flexibility and heat resistance", "Cut waste and cost in plant processes", "Solve customer problems with new formulations"],
      growthPath: ["Chemist", "Senior scientist", "R&D or technical head"],
      keySkills: ["Addition and condensation reactions", "Reactive intermediates", "Materials testing", "Spectroscopy and thermal analysis"],
    },
  },
  {
    id: "computational-chemist",
    title: "Computational / Cheminformatics Chemist",
    subtitle: "Uses software to model molecules and reactions, predict which routes will work and screen drug candidates before anyone enters the lab",
    employers: ["Pharma and biotech R&D", "Software and data firms serving chemistry", "Research institutes", "Contract research firms"],
    qualifications: ["M.Sc Chemistry with programming skills", "PhD for most modelling roles", "Short courses in cheminformatics"],
    fresherSalary: "₹4L – ₹9L (estimate)",
    fresherPercent: 48,
    seniorSalary: "₹15L – ₹40L (estimate)",
    seniorPercent: 78,
    verified: "estimate",
    verifiedNote:
      "NOT verified. Payscale has no India page for this title, and the only job-board figure found (Jooble, about ₹2.1L, with inconsistent hourly and annual numbers) was not trusted. Both ranges are placeholders — check live job postings before quoting a number.",
    details: {
      dayToDay: ["Model reaction pathways and energies", "Screen large sets of molecules", "Work with chemists to pick targets", "Write scripts and report results"],
      growthPath: ["Research associate", "Scientist", "Principal scientist / modelling lead"],
      keySkills: ["Reaction mechanisms", "Python and data handling", "Chemistry databases", "Clear scientific writing"],
    },
  },
  {
    id: "electrochem-battery",
    title: "Electrochemistry / Battery Materials Chemist",
    subtitle: "Works on redox reactions in cells and batteries: electrode materials, electrolytes, charging cycles and safety",
    employers: ["Battery and cell makers", "Electric-vehicle supply chains", "CSIR and research institutes", "Materials R&D labs"],
    qualifications: ["M.Sc Chemistry (Physical / Inorganic / Materials)", "B.Tech Chemical / Materials", "PhD for research roles"],
    fresherSalary: "₹4L – ₹8L (estimate)",
    fresherPercent: 46,
    seniorSalary: "₹15L – ₹35L (estimate)",
    seniorPercent: 72,
    verified: "estimate",
    verifiedNote:
      "NOT searched. This field is growing but pay figures for chemistry roles in cell and battery work in India were not checked. Both ranges are placeholders — check live postings and each employer's notice.",
    details: {
      dayToDay: ["Make and test electrode and electrolyte materials", "Measure how cells charge and fade", "Study oxidation and reduction at surfaces", "Follow safety rules for reactive materials"],
      growthPath: ["Research associate", "Scientist", "Technology or R&D lead"],
      keySkills: ["Oxidation and reduction", "Electrochemical methods", "Materials characterisation", "Lab and process safety"],
    },
  },
  pick(ORG_JOBS, "agro-specialty-chemist", {
    subtitle: "Develops dyes, pesticides, flavours and other fine chemicals through multi-step reaction routes, and cuts waste in the process",
  }),
  pick(ORG_JOBS, "csir-scientist", {
    title: "Research Scientist in CSIR labs, IITs and IISERs (organic synthesis and catalysis)",
    subtitle: "Does research on new reactions, catalysts and mechanisms, from fundamental studies to drug-lead and materials work",
  }),
];

// ----------------------------------------------------------------------------
// 4. JOBS — ABROAD (grouped by country)
// ----------------------------------------------------------------------------
export const JOBS_ABROAD = [
  {
    country: "United States",
    flag: "🇺🇸",
    title: "US — Chemicals, pharma, materials and process industries",
    entries: [
      ORG_ABROAD[0].entries.find((e) => e.title === "Chemist"),
      {
        title: "Materials Scientist",
        desc: "Studies and designs polymers, ceramics, metals and battery materials, including the reactions that form them.",
        badges: ["Bachelor's for entry, master's or PhD common", "F-1 OPT / H-1B routes"],
        salary: "$117,790 median (BLS, May 2025)",
        inrTag: "≈ ₹1.0Cr (rough, rate-dependent)",
        verified: "search",
        verifiedNote:
          "BLS Occupational Outlook Handbook, via web-search summary (22 Dec 2026 pass): median $117,790 for May 2025. The handbook also reports about 6,500 openings a year for chemists and materials scientists together over the decade. Confirm on bls.gov.",
      },
      ORG_ABROAD[0].entries.find((e) => e.title === "Chemical Engineer"),
    ],
  },
  {
    country: "Canada",
    flag: "🇨🇦",
    title: "Canada — Chemistry and process industries",
    entries: [
      ORG_ABROAD[1].entries.find((e) => e.title === "Chemist"),
      ORG_ABROAD[1].entries.find((e) => e.title === "Chemical Engineer"),
    ],
  },
];

// ----------------------------------------------------------------------------
// 5. INDUSTRIES
// ----------------------------------------------------------------------------
export const INDUSTRIES = [
  {
    id: "pharma-crdmo",
    title: "Pharmaceuticals and Contract Drug Development (CRDMO)",
    desc: "Making a drug means running a chain of reactions, each chosen for yield and purity. Many global drug firms outsource this to contract research, development and manufacturing organisations (CRDMOs). IBEF's February 2025 report projects India's pharma CRDMO market at about US$22–25 billion by 2035, growing about 15% a year; ICRA puts the domestic CRDMO market at about US$3.4–4.0 billion in calendar 2025. These are projections from different sources, not the same measure, so do not add them. The Fundamentals page carries the wider pharma export, API and PLI figures.",
    companies: ["Contract research and manufacturing firms", "Bulk-drug (API) makers", "Large pharma makers", "Drug-discovery start-ups"],
  },
  {
    id: "specialty-fine",
    title: "Specialty and Fine Chemicals, Dyes and Pigments",
    desc: "Dyes, additives, intermediates and performance chemicals come from multi-step organic synthesis, where each step is a substitution, addition, elimination, oxidation or reduction. Third-party reports put India's specialty-chemicals market at about US$64–67 billion for 2024–25, but forecasts range from about 3.8% to 12.4% growth a year depending on the report, so no single outlook is quoted. The government's stated goal is a 5–6% share of the global chemical value chain by 2030 (NITI Aayog, July 2025, via the Fundamentals page).",
    companies: ["Specialty-chemical makers", "Dye and pigment companies", "Fine-chemical and intermediate producers", "Chemical parks and clusters"],
  },
  {
    id: "agrochem",
    title: "Agrochemicals and Crop Protection",
    desc: "Herbicides, insecticides and fungicides are designed organic molecules made by multi-step routes, then tuned by changing one functional group at a time. India exported about US$3.3 billion of agrochemicals in FY25 and was the third-largest exporter after China and the US (Agro-Chemicals Federation of India report, via IBEF and Business Standard, carried over from the Fundamentals page).",
    companies: ["Agrochemical makers", "Intermediate and technical-grade producers", "Formulation companies", "Contract research firms"],
  },
  {
    id: "polymers-plastics",
    title: "Polymers, Plastics, Coatings and Adhesives",
    desc: "Polythene, PVC and polystyrene are made by addition polymerisation (a chain of addition reactions on C=C bonds); nylons and polyesters by condensation. Free radicals, carbocations and carbanions from this lesson are the active ends of growing chains. Companies pick the reaction type and conditions to control chain length and strength. (No sector figures were searched.)",
    companies: ["Plastics and polymer makers", "Paint and coatings firms", "Adhesives and sealants makers", "Packaging companies"],
  },
  {
    id: "energy-redox",
    title: "Batteries, Fuel Cells and Electrochemical Technology",
    desc: "Every battery is an oxidation–reduction reaction kept in two separate places so that the electrons do work in between. The ox/red idea from this lesson, losing or gaining electrons or C–H / C–O bonds, scales up to electrodes, electrolytes and charging cycles. Chemists also work on electro-organic synthesis, which uses electricity instead of chemical oxidants. (No sector figures were searched.)",
    companies: ["Battery and cell makers", "Electric-vehicle supply chains", "Energy-storage start-ups", "Research institutes"],
  },
  {
    id: "green-chem",
    title: "Green Chemistry and Sustainable Processes",
    desc: "Chemists redesign reactions to use fewer steps, safer solvents, less waste and renewable feedstocks, and look for catalysts that make a reaction go in one clean step instead of three messy ones. Choosing between substitution and elimination, or controlling where an addition goes, is exactly the kind of judgement this work needs. (No sector figures were searched.)",
    companies: ["Specialty-chemical R&D teams", "Biofuel and bio-based chemical firms", "Research institutes", "Waste and water-treatment companies"],
  },
];

// ----------------------------------------------------------------------------
// 6. SKILLS EMPLOYERS WANT + FREE RESOURCES
// ----------------------------------------------------------------------------
export const SKILLS = [
  {
    id: "arrow-pushing",
    color: "#fb923c",
    name: "Arrow Pushing and Mechanism Thinking",
    why: "Drawing curved arrows from electron-rich to electron-poor sites is how chemists predict what happens next and explain surprises in the lab. Always start the arrow at electrons, never at an atom.",
    topics: ["Curved arrows", "Nucleophile and electrophile", "Reactive intermediates", "Stability of carbocations and radicals"],
    priority: "High",
    percent: 92,
  },
  {
    id: "reaction-types",
    color: "#a78bfa",
    name: "Recognising Reaction Types and Reagents",
    why: "Telling substitution from addition, elimination, rearrangement and oxidation or reduction at a glance turns a long list of reactions into a few patterns. Know the reagents that trigger each.",
    topics: ["Six reaction types", "Common reagents", "Functional-group interconversion", "Oxidation and reduction in organic chemistry"],
    priority: "High",
    percent: 88,
  },
  {
    id: "synthesis-planning",
    color: "#22d3ee",
    name: "Synthesis Planning and Route Thinking",
    why: "Medicinal and process chemists work backwards from a target molecule, choosing steps that give the best yield and fewest side products. Your map of functional-group conversions is the first version of this.",
    topics: ["Route planning", "Retrosynthesis basics", "Yield and selectivity", "Protecting reactive groups"],
    priority: "High",
    percent: 82,
  },
  {
    id: "electron-effects",
    color: "#4ade80",
    name: "Electron Effects and Reactivity",
    why: "Inductive effect, resonance and hyperconjugation explain why one site reacts and another does not, and why some products are more stable. Employers expect this to be second nature.",
    topics: ["Inductive effect", "Resonance", "Hyperconjugation", "Acid and base strength"],
    priority: "High",
    percent: 80,
  },
  {
    id: "lab-safety",
    color: "#f87171",
    name: "Safe Lab Practice and Reaction Hazards",
    why: "Exothermic reactions, reactive intermediates and strong oxidisers are hazards. Careful notes, small test scales and clear safety habits are non-negotiable in any lab or plant.",
    topics: ["Heat of reaction", "Handling oxidisers and reducing agents", "Waste and solvents", "Lab notebooks"],
    priority: "High",
    percent: 76,
  },
  {
    id: "chem-software",
    color: "#fbbf24",
    name: "Chemistry Software and Data Basics",
    why: "Drawing tools, free molecule databases and basic Python help chemists draw, search and model structures and reactions faster. This is the doorway to cheminformatics and computer-aided synthesis planning.",
    topics: ["Structure drawing tools", "Chemical databases", "Python basics", "Plotting data"],
    priority: "Medium",
    percent: 68,
  },
];

export const FREE_RESOURCES = [
  {
    name: "Your Class 11 Chemistry textbook: the organic reactions chapter",
    provider: "NCERT / State textbook corporation",
    type: "Textbook",
    desc: "Use it as the main reference. Redraw every curved-arrow example from memory and work through the end-of-chapter questions twice.",
  },
  {
    name: "Organic reaction mechanisms and organic chemistry courses",
    provider: "NPTEL / SWAYAM (IIT-led)",
    type: "Video course",
    desc: "IIT faculty courses on organic chemistry and mechanisms. Search the current catalogue at nptel.ac.in — run dates change, and certificate exams may carry a fee.",
  },
  {
    name: "PubChem",
    provider: "U.S. National Library of Medicine (pubchem.ncbi.nlm.nih.gov)",
    type: "Database",
    desc: "Free. Look up any reagent or product from a reaction by name or formula and see its structure, properties and safety information.",
  },
  {
    name: "A free online molecule editor (for example MolView)",
    provider: "Open web tool (molview.org)",
    type: "Software",
    desc: "Free. Draw a starting material and a product, then compare them to see which bonds broke and formed. Check the site for current features and terms.",
  },
  {
    name: "Reaction-type card game",
    provider: "You",
    type: "Project",
    desc: "Write 24 reactions on cards (4 each of substitution, addition, elimination, rearrangement, oxidation, reduction). Shuffle, sort them against the clock, and note which ones you mix up.",
  },
  {
    name: "Curved-arrow journal",
    provider: "You",
    type: "Project",
    desc: "Each day, pick one reaction from your textbook, redraw it with curved arrows, label the nucleophile, electrophile and intermediate, and write one line on why it goes that way.",
  },
];

// ----------------------------------------------------------------------------
// 7. EXAMS — same shared list as the Fundamentals page (one place to update
//    dates), including GPAT and NIPER JEE.
// ----------------------------------------------------------------------------
export const EXAMS = ORG_EXAMS;
