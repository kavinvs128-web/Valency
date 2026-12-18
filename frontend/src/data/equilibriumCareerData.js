// ============================================================================
// PHYSICAL AND CHEMICAL EQUILIBRIUM (Class 11, Unit 8) — CAREER PAGE DATA
// ============================================================================
// VERIFICATION KEY — every object below carries a `verified` field:
//   "search"       = taken from a web search in the 18 Dec 2026 research pass
//                    (or carried over from the earlier passes on the Periodic /
//                    Gaseous / Thermodynamics pages, which say so). Names a source.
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
// HONEST GAPS: senior pay in India is estimated throughout; no Payscale page
// was found for "Process Chemist", so QC Chemist is used for lab pay; no pay
// figure specific to hydrogen, carbon-capture or clinical-biochemistry roles in
// India was found; college lists and intake were not checked institute by
// institute; only the US and Canada were researched for jobs abroad.
// ============================================================================

import { EXAMS as SHARED_EXAMS } from "./periodicCareerData";

// ----------------------------------------------------------------------------
// 1. UNDERGRADUATE COURSES
// ----------------------------------------------------------------------------
export const UG_COURSES = [
  {
    id: "btech-chemical",
    title: "B.Tech Chemical Engineering",
    subtitle: "4 yrs · IITs, NITs, ICT Mumbai, Anna University colleges, BITS Pilani",
    entranceExams: ["JEE Main + Advanced", "State engineering CETs", "BITSAT"],
    duration: "4 years",
    salary: "₹3L – ₹6L (fresher base) — Payscale entry-level Chemical Engineer avg ≈₹4.4L (10th–90th ₹1.8L–₹10L)",
    salaryPercent: 48,
    verified: "search",
    verifiedNote:
      "Carried over from the Nov 2026 pass on the Periodic Classification page: Payscale India entry-level Chemical Engineer avg base ≈₹4,35,553. Campus placements at top IITs sit well above this survey figure — check each institute's placement report.",
    whyBlurb:
      "A chemical engineer decides the temperature, pressure and catalyst that push an equilibrium towards the product. Le Chatelier's principle and Kc are used in every reactor design.",
    details: {
      topColleges: ["IIT Bombay", "IIT Madras", "ICT Mumbai", "NIT Trichy", "A.C. Tech, Anna University"],
      careerExits: ["Process engineer", "Fertiliser and petrochemical plants", "Process safety", "M.Tech / MS / MBA"],
      keySubjects: ["Chemical Reaction Engineering", "Chemical Engineering Thermodynamics", "Mass Transfer", "Process Control"],
      furtherStudy: ["M.Tech (GATE)", "MS/PhD abroad", "MBA (CAT)", "PSU recruitment via GATE"],
    },
  },
  {
    id: "bsc-chemistry",
    title: "B.Sc Chemistry (Hons)",
    subtitle: "3-4 yrs · Delhi University, Presidency, Loyola, St. Stephen's, Fergusson",
    entranceExams: ["CUET-UG", "College-specific merit"],
    duration: "3 years (4 with Honours/research add-on under NEP)",
    salary: "₹2L – ₹4.5L (fresher, direct job) — Payscale entry-level Chemist avg ≈₹2.4L; many graduates continue to M.Sc",
    salaryPercent: 30,
    verified: "search",
    verifiedNote:
      "Carried over from the Nov 2026 pass on the Periodic Classification page: Payscale India entry-level Chemist avg base ≈₹2,39,284 (10th–90th ₹1.27L–₹5.13L). Read it as a range, not a promise.",
    whyBlurb:
      "Equilibrium returns in ionic equilibrium, solubility, acids and bases, and kinetics. The ICE table and the reaction quotient are the tools for all of them.",
    details: {
      topColleges: ["Miranda House (DU)", "St. Stephen's (DU)", "Presidency University Kolkata", "Loyola College Chennai", "Fergusson College Pune"],
      careerExits: ["Analytical / QC chemist", "Research assistant", "M.Sc Chemistry (IIT JAM / CUET-PG)", "Teaching (B.Ed / NET)"],
      keySubjects: ["Physical Chemistry", "Chemical Equilibrium and Ionic Equilibrium", "Analytical Chemistry", "Organic Chemistry"],
      furtherStudy: ["M.Sc Chemistry", "Integrated PhD", "CSIR-NET (JRF)"],
    },
  },
  {
    id: "bpharm",
    title: "B.Pharm (Bachelor of Pharmacy)",
    subtitle: "4 yrs · ICT Mumbai, BITS Pilani, Jamia Hamdard, Manipal, state pharmacy colleges",
    entranceExams: ["State pharmacy CETs", "BITSAT (for BITS)", "University entrance tests"],
    duration: "4 years",
    salary: "≈ ₹2L – ₹4L (fresher, estimate) — no Payscale page for B.Pharm freshers was checked",
    salaryPercent: 32,
    verified: "estimate",
    verifiedNote:
      "NOT independently searched. Routes differ by state and institute (some need Physics–Chemistry–Maths or Biology at Class 12), so read each college's current admission notice.",
    whyBlurb:
      "A drug is only useful if it dissolves and stays stable. Solubility equilibrium, pKa and the pH of the stomach and blood decide how much of a drug reaches the body.",
    details: {
      topColleges: ["ICT Mumbai", "BITS Pilani", "Jamia Hamdard", "Manipal College of Pharmaceutical Sciences", "Check current intake at each institute"],
      careerExits: ["Quality control / quality assurance", "Pharmaceutical production", "Regulatory affairs", "M.Pharm (GPAT) or MBA"],
      keySubjects: ["Physical Pharmaceutics", "Pharmaceutical Analysis", "Medicinal Chemistry", "Pharmacology"],
      furtherStudy: ["M.Pharm (GPAT)", "MS/PhD abroad", "Pharmacist licence (state pharmacy council)"],
    },
  },
  {
    id: "btech-environmental",
    title: "B.Tech / B.E Environmental Engineering",
    subtitle: "4 yrs · Offered by some NITs, state universities and private engineering colleges",
    entranceExams: ["JEE Main", "State engineering CETs"],
    duration: "4 years",
    salary: "≈ ₹3.1L (Payscale entry-level Environmental Engineer; 10th–90th ≈₹1.2L–₹7.0L)",
    salaryPercent: 40,
    verified: "search",
    verifiedNote:
      "Payscale India (2026) entry-level Environmental Engineer: avg base ≈₹3,09,273. City and skill pages show higher averages (for example ≈₹5.0L in Chennai) but with thin samples. Which colleges offer the course was not searched.",
    whyBlurb:
      "Carbon dioxide dissolving in the sea, hardness of water and the carbonate buffer in rivers are all equilibria. Cleaning water means moving them on purpose.",
    details: {
      topColleges: ["Check current intake at each institute — the branch is offered in far fewer places than Civil or Chemical"],
      careerExits: ["Water and wastewater treatment", "Pollution-control compliance", "Environmental consulting", "M.Tech / MS"],
      keySubjects: ["Environmental Chemistry", "Water Treatment", "Air Pollution Control", "Solid-Waste Management"],
      furtherStudy: ["M.Tech (GATE)", "MS/PhD abroad", "Civil-services and PSU routes"],
    },
  },
  {
    id: "bsc-biochem",
    title: "B.Sc Biochemistry / Biotechnology",
    subtitle: "3 yrs · Delhi and Mumbai university colleges, state universities, private universities",
    entranceExams: ["CUET-UG", "University entrance tests", "College-specific merit"],
    duration: "3 years (4 with Honours/research add-on under NEP)",
    salary: "≈ ₹2L – ₹3.5L (fresher, estimate) — many graduates continue to M.Sc",
    salaryPercent: 28,
    verified: "estimate",
    verifiedNote:
      "NOT independently searched. Colleges and eligibility vary, and Class 12 Biology is often required.",
    whyBlurb:
      "Your blood is a buffered equilibrium, and haemoglobin picking up and releasing oxygen is a reversible equilibrium. Biochemists measure and protect such balances.",
    details: {
      topColleges: ["Check current intake at each institute"],
      careerExits: ["Clinical or diagnostic laboratory", "Research assistant", "Quality control (biotech / pharma)", "M.Sc (IIT JAM / CUET-PG)"],
      keySubjects: ["Biochemistry", "Enzyme Kinetics", "Molecular Biology", "Analytical Methods"],
      furtherStudy: ["M.Sc Biochemistry / Biotechnology", "PhD", "CSIR-NET (JRF)"],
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
        title: "M.Tech Chemical Engineering (process design, catalysis, reaction engineering)",
        desc: "Goes deep into reactors, catalysts and separation, with simulation and plant case studies.",
        badges: ["GATE (Chemical Engineering)"],
        salary: "₹6L – ₹12L (estimate)",
        tag: "Specialist-track",
        verified: "estimate",
        verifiedNote: "NOT independently searched. Programme names and placements differ widely between institutes.",
      },
      {
        title: "M.Sc Chemistry (Physical / Analytical)",
        desc: "Goes deep into equilibrium, ionic equilibria, kinetics and instrumental analysis.",
        badges: ["IIT JAM (Chemistry)", "CUET-PG"],
        salary: "Direct-job pay ≈ ₹3L – ₹7L (estimate)",
        tag: "Research-track",
        verified: "estimate",
        verifiedNote: "Salary NOT independently verified. Exam details are on the Exams tab.",
      },
      {
        title: "M.Pharm (Pharmaceutics / Pharmaceutical Analysis)",
        desc: "Drug formulation, solubility, stability and quality-control methods.",
        badges: ["GPAT"],
        salary: "₹3L – ₹8L (estimate)",
        tag: "Pharma-track",
        verified: "estimate",
        verifiedNote: "NOT independently searched. Check the current GPAT notification and each institute's rules.",
      },
    ],
  },
  {
    group: "PhD",
    steps: [
      {
        title: "PhD in Chemistry / Chemical Engineering / Environmental Science",
        desc: "4–6 years of original research: better catalysts for ammonia and hydrogen, carbon capture, and new drug formulations.",
        badges: ["CSIR-NET (JRF)", "GATE", "Institute entrance tests"],
        salary: "₹37,000/month fellowship → ₹42,000/month as SRF",
        tag: "Deep research",
        verified: "public-scale",
        verifiedNote:
          "CSIR-HRDG circular (carried over from the Periodic page): JRF ₹37,000/month rising to SRF ₹42,000/month plus annual contingency and HRA.",
      },
    ],
  },
  {
    group: "International",
    steps: [
      {
        title: "MS / PhD Abroad (Chemical Engineering, Chemistry or Environmental Engineering)",
        desc: "Research groups worldwide work on green ammonia, hydrogen, carbon capture and water treatment.",
        badges: ["GRE (often optional)", "IELTS/TOEFL"],
        salary: "US median pay: chemical engineer $125,040 · chemist $91,240 (BLS, May 2025)",
        tag: "Global track",
        verified: "search",
        verifiedNote:
          "Via web-search summaries of the U.S. Bureau of Labor Statistics. The chemical-engineer figure is carried over from the Thermodynamics page. Confirm on bls.gov.",
      },
    ],
  },
  {
    group: "Certification / Non-traditional",
    steps: [
      {
        title: "Process-safety certification (after a degree and plant experience)",
        desc: "Courses and certificates on hazards in chemical plants, such as runaway reactions and pressure build-up. Useful for engineers working in fertiliser, refinery and pharma plants.",
        badges: ["Degree + experience", "Offered by professional bodies"],
        salary: "No Indian pay figure found",
        tag: "Safety track",
        verified: "estimate",
        verifiedNote:
          "NOT researched. Certificate names, providers and eligibility change, so look up the current list from the professional bodies before choosing one.",
      },
    ],
  },
];

// ----------------------------------------------------------------------------
// 3. JOBS — INDIA
// ----------------------------------------------------------------------------
export const JOBS_INDIA = [
  {
    id: "fertiliser-engineer",
    title: "Fertiliser / Ammonia Plant Engineer",
    subtitle: "Runs the Haber–Bosch loop: choosing the pressure, temperature and catalyst that give the most ammonia",
    employers: ["IFFCO", "RCF", "NFL", "Chambal Fertilisers", "Other fertiliser makers"],
    qualifications: ["B.Tech Chemical", "Diploma Chemical", "PSU recruitment often via GATE"],
    fresherSalary: "≈ ₹4.4L average (Payscale entry-level Chemical Engineer)",
    fresherPercent: 46,
    seniorSalary: "₹15L – ₹30L (10+ yrs, estimate)",
    seniorPercent: 74,
    verified: "search",
    verifiedNote:
      "Fresher figure is the Payscale India entry-level Chemical Engineer average carried over from the Periodic page; no fertiliser-specific pay page was found. Company names are examples of the sector, not current openings. PSU pay follows each company's own scales. Senior range is an estimate.",
    details: {
      dayToDay: ["Watch temperatures, pressures and gas ratios", "Track catalyst performance", "Cut natural-gas and energy use per tonne"],
      growthPath: ["Graduate engineer", "Shift in-charge", "Plant head"],
      keySkills: ["Equilibrium and Le Chatelier's principle", "Catalysis", "Process safety", "Troubleshooting"],
    },
  },
  {
    id: "process-chemist",
    title: "Process Development Chemist — Pharma and Fine Chemicals",
    subtitle: "Finds conditions that push a reaction to a high yield before it is made in tonnes",
    employers: ["Large pharma makers", "Bulk-drug and intermediate makers", "Contract research and manufacturing firms"],
    qualifications: ["M.Sc Organic / Industrial Chemistry", "B.Tech Chemical", "PhD for R&D roles"],
    fresherSalary: "₹3L – ₹6L (estimate)",
    fresherPercent: 40,
    seniorSalary: "₹15L – ₹35L (estimate)",
    seniorPercent: 76,
    verified: "estimate",
    verifiedNote:
      "No Payscale page for 'Process Chemist' in India was found, so both ranges are estimates. See the QC Chemist row for a verified lab figure.",
    details: {
      dayToDay: ["Test temperature, solvent and catalyst changes", "Measure yield and impurities", "Scale a lab method to a plant"],
      growthPath: ["Research associate", "Team leader", "Head of process development"],
      keySkills: ["Equilibrium and yield", "Organic synthesis", "Analytical methods", "Lab notebooks and GMP"],
    },
  },
  {
    id: "qc-chemist",
    title: "Quality Control / Analytical Chemist",
    subtitle: "Tests that every batch of a medicine or chemical meets its limits",
    employers: ["Pharma manufacturers", "Testing laboratories", "Food and chemical companies"],
    qualifications: ["B.Sc / M.Sc Chemistry", "B.Pharm", "Diploma in analytical chemistry"],
    fresherSalary: "≈ ₹1.9L average (Payscale entry-level QC Chemist; 10th–90th ≈₹1.2L–₹2.9L)",
    fresherPercent: 22,
    seniorSalary: "₹6L – ₹14L (estimate)",
    seniorPercent: 44,
    verified: "search",
    verifiedNote:
      "Payscale India 2026 entry-level QC Chemist: avg base ≈₹1,87,352. Pages with HPLC or QA/QC skills show ≈₹1.9L–₹2.1L. Senior range is an estimate.",
    details: {
      dayToDay: ["Run titrations, pH tests and HPLC", "Check results against limits", "Record data carefully for audits"],
      growthPath: ["Chemist", "Senior analyst", "QC head"],
      keySkills: ["Titration and pH", "Instrument handling", "Good lab practice", "Data integrity"],
    },
  },
  {
    id: "process-safety",
    title: "Process Safety Engineer",
    subtitle: "Finds out what happens if temperature or pressure goes outside the normal range",
    employers: ["Fertiliser plants", "Refineries", "Chemical and pharma plants", "Safety consultancies"],
    qualifications: ["B.Tech Chemical", "Experience in a plant", "Safety certification"],
    fresherSalary: "₹4L – ₹7L (estimate)",
    fresherPercent: 46,
    seniorSalary: "₹15L – ₹32L (estimate)",
    seniorPercent: 74,
    verified: "estimate",
    verifiedNote: "No Indian pay figure for this role was found. Both ranges are estimates.",
    details: {
      dayToDay: ["Study hazards and what could go wrong", "Check relief valves and alarms", "Investigate incidents"],
      growthPath: ["Safety engineer", "Process-safety lead", "Head of safety"],
      keySkills: ["Le Chatelier — how a plant responds to a change", "Reaction hazards", "Regulations", "Clear reporting"],
    },
  },
  {
    id: "environmental-engineer",
    title: "Environmental / Water-Treatment Engineer",
    subtitle: "Treats water and waste by shifting equilibria: precipitating metals, adjusting pH, softening hard water",
    employers: ["Water-treatment companies", "Industrial plants", "Pollution-control boards", "Environmental consultancies"],
    qualifications: ["B.Tech Environmental / Chemical / Civil", "M.Sc Environmental Science"],
    fresherSalary: "≈ ₹3.1L average (Payscale entry-level Environmental Engineer)",
    fresherPercent: 38,
    seniorSalary: "₹10L – ₹22L (estimate)",
    seniorPercent: 58,
    verified: "search",
    verifiedNote:
      "Payscale India 2026 entry-level Environmental Engineer avg base ≈₹3,09,273 (10th–90th ≈₹1.2L–₹7.0L). Government board pay follows its own scales and was not searched. Senior range is an estimate.",
    details: {
      dayToDay: ["Test pH, hardness and dissolved metals", "Design treatment steps", "Prepare compliance reports"],
      growthPath: ["Graduate engineer", "Project engineer", "Plant or consultancy head"],
      keySkills: ["Solubility and pH", "Water chemistry", "Instruments", "Environmental regulations"],
    },
  },
  {
    id: "clinical-biochemist",
    title: "Clinical Biochemist / Diagnostic Laboratory Scientist",
    subtitle: "Measures blood gases, pH and salts that doctors use to decide treatment",
    employers: ["Hospital laboratories", "Diagnostic chains", "Research institutes"],
    qualifications: ["B.Sc / M.Sc Biochemistry", "Medical lab technology"],
    fresherSalary: "₹2L – ₹4L (estimate)",
    fresherPercent: 28,
    seniorSalary: "₹8L – ₹18L (estimate)",
    seniorPercent: 50,
    verified: "estimate",
    verifiedNote: "No pay figure for this role in India was found. Both ranges are estimates.",
    details: {
      dayToDay: ["Run blood and urine analysers", "Check quality controls", "Report results to doctors"],
      growthPath: ["Lab technologist", "Section in-charge", "Laboratory director"],
      keySkills: ["Buffers and pH", "Analyser handling", "Accuracy", "Patient confidentiality"],
    },
  },
  {
    id: "hydrogen-engineer",
    title: "Green Hydrogen / Green Ammonia Engineer",
    subtitle: "Makes hydrogen with renewable power and turns it into ammonia, using the same equilibrium you studied",
    employers: ["Renewable-energy developers", "Fertiliser makers", "Large energy and industrial groups"],
    qualifications: ["B.Tech Chemical / Mechanical / Energy", "M.Tech or PhD for R&D"],
    fresherSalary: "₹5L – ₹9L (estimate)",
    fresherPercent: 54,
    seniorSalary: "₹18L – ₹40L (estimate)",
    seniorPercent: 80,
    verified: "estimate",
    verifiedNote:
      "No India pay figure for hydrogen roles was found, and the sector is young, so both ranges are estimates. The national target behind this field is in the Industries tab.",
    details: {
      dayToDay: ["Model electrolyser and ammonia loops", "Optimise pressure and temperature", "Plan plants with variable renewable power"],
      growthPath: ["Process engineer", "Project lead", "Head of green-fuels projects"],
      keySkills: ["Equilibrium and catalysis", "Electrochemistry basics", "Process simulation", "Project management"],
    },
  },
  {
    id: "catalyst-scientist",
    title: "Catalyst / Research Scientist (CSIR labs and industry)",
    subtitle: "Designs catalysts that reach equilibrium faster, so plants run at milder conditions",
    employers: ["CSIR laboratories", "IITs and IISERs", "Industrial R&D centres"],
    qualifications: ["PhD in Chemistry or Chemical Engineering", "CSIR-NET (JRF) / GATE route"],
    fresherSalary: "₹37,000/month (JRF) → ₹42,000/month (SRF) during PhD",
    fresherPercent: 40,
    seniorSalary: "Rises along fixed scientist grades or industry pay",
    seniorPercent: 78,
    verified: "public-scale",
    verifiedNote:
      "Carried over from the Periodic page: CSIR-HRDG circular, JRF ₹37,000/month rising to SRF ₹42,000/month. Pay after the PhD depends on the employer and was not searched.",
    details: {
      dayToDay: ["Make and test catalysts", "Measure reaction rates and yields", "Publish and file patents"],
      growthPath: ["PhD scholar", "Postdoctoral fellow", "Scientist / professor"],
      keySkills: ["Equilibrium versus rate", "Surface chemistry", "Characterisation tools", "Scientific writing"],
    },
  },
];

// ----------------------------------------------------------------------------
// 4. JOBS — ABROAD (grouped by country)
// ----------------------------------------------------------------------------
export const JOBS_ABROAD = [
  {
    country: "United States",
    flag: "🇺🇸",
    title: "US — Chemicals, pharma, water and energy",
    entries: [
      {
        title: "Chemical Engineer",
        desc: "Designs reactors and separation steps, choosing conditions that give the best yield and safety.",
        badges: ["Bachelor's degree typical", "F-1 OPT / H-1B routes"],
        salary: "$125,040 median (BLS, May 2025)",
        inrTag: "≈ ₹1.06Cr (rough, rate-dependent)",
        verified: "search",
        verifiedNote: "Carried over from the Thermodynamics page (BLS handbook via web-search summaries). Confirm on bls.gov.",
      },
      {
        title: "Chemist",
        desc: "Analyses and develops chemicals and drugs, from quality control to research.",
        badges: ["Bachelor's degree for entry, often more for research", "F-1 OPT / H-1B routes"],
        salary: "$91,240 median (BLS, May 2025)",
        inrTag: "≈ ₹78L (rough, rate-dependent)",
        verified: "search",
        verifiedNote:
          "BLS Occupational Outlook Handbook, via web-search summaries. The same page gives $117,790 for materials scientists. Confirm on bls.gov.",
      },
      {
        title: "Environmental Engineer",
        desc: "Designs water, waste and air-pollution control systems. About 4% growth was projected for 2024–34.",
        badges: ["Bachelor's degree typical", "Licensing varies by state"],
        salary: "$104,170 median (BLS, May 2024)",
        inrTag: "≈ ₹89L (rough, rate-dependent)",
        verified: "search",
        verifiedNote:
          "BLS handbook via web-search summary; the figure is for May 2024 and a newer one may exist. Confirm on bls.gov.",
      },
    ],
  },
  {
    country: "Canada",
    flag: "🇨🇦",
    title: "Canada — Chemicals, energy and mining",
    entries: [
      {
        title: "Chemical Engineer",
        desc: "Works in refining, fertiliser, mining chemicals and energy projects.",
        badges: ["Licensing: provincial engineering body", "Work-permit / Express Entry routes"],
        salary: "C$51.92/hour national median (Job Bank)",
        inrTag: "Convert at the live CAD rate",
        verified: "search",
        verifiedNote:
          "Government of Canada Job Bank wage page for Chemical Engineers (national figure via web-search summary; low C$27.45, high C$76.92). Provincial medians are lower. Visa and licensing rules were not researched — check official Canadian sites.",
      },
    ],
  },
];

// ----------------------------------------------------------------------------
// 5. INDUSTRIES
// ----------------------------------------------------------------------------
export const INDUSTRIES = [
  {
    id: "fertiliser",
    title: "Fertilisers and Ammonia",
    desc: "The Haber process makes the ammonia behind urea and other fertilisers. India's urea output was about 293 lakh tonnes in 2025-26 (government release; a March 2026 report gave a lower, part-year figure). Total fertiliser output slipped slightly that year as gas supply was disrupted.",
    companies: ["IFFCO", "RCF", "NFL", "Chambal Fertilisers"],
  },
  {
    id: "pharma",
    title: "Pharmaceuticals and Fine Chemicals",
    desc: "Every drug is made, purified and tested under equilibrium rules. India's pharma exports were about $30.5 billion (Economic Survey, as summarised by IBEF, for FY25), and India ranks third in the world by volume.",
    companies: ["Large pharma makers", "Bulk-drug makers", "Contract research firms"],
  },
  {
    id: "hydrogen",
    title: "Green Hydrogen and Green Ammonia",
    desc: "The National Green Hydrogen Mission targets 5 million tonnes of green hydrogen a year by 2030 (PIB). Hydrogen is turned into ammonia in the same Haber loop, now powered by renewable electricity.",
    companies: ["Renewable-energy developers", "Fertiliser makers", "Large industrial groups"],
  },
  {
    id: "acid",
    title: "Sulfuric Acid and Heavy Chemicals",
    desc: "The contact process for sulfuric acid is a textbook case of an exothermic equilibrium run at a compromise temperature with a catalyst. (No sector figures were searched.)",
    companies: ["Chemical manufacturers", "Fertiliser complexes", "Metal-processing plants"],
  },
  {
    id: "water",
    title: "Water Treatment and the Environment",
    desc: "Hardness, pH control, removal of metals by precipitation, and carbon dioxide dissolving in water are all equilibria. (No sector figures were searched.)",
    companies: ["Water-treatment firms", "Municipal bodies", "Industrial plants", "Pollution-control boards"],
  },
  {
    id: "health",
    title: "Healthcare and Diagnostics",
    desc: "Blood is buffered, haemoglobin binds oxygen reversibly, and many lab tests rely on measured equilibria. (No sector figures were searched.)",
    companies: ["Hospital laboratories", "Diagnostic chains", "Medical-device makers"],
  },
  {
    id: "beverage",
    title: "Beverages and Food",
    desc: "A fizzy drink is carbon dioxide held in equilibrium with the gas above it, and it goes flat when you open it. Carbonation, preservation and packaging all use this idea. (No sector figures were searched.)",
    companies: ["Beverage makers", "Food manufacturers", "Packaging firms"],
  },
];

// ----------------------------------------------------------------------------
// 6. SKILLS EMPLOYERS WANT + FREE RESOURCES
// ----------------------------------------------------------------------------
export const SKILLS = [
  {
    id: "predict-shifts",
    color: "#22d3ee",
    name: "Predicting How a System Responds",
    why: "Engineers must say in advance whether a change in temperature, pressure or concentration will raise or lower the yield.",
    topics: ["Le Chatelier's principle", "Reaction quotient Q", "Q versus K", "Van't Hoff equation"],
    priority: "High",
    percent: 92,
  },
  {
    id: "equilibrium-calcs",
    color: "#fb923c",
    name: "Equilibrium Calculations",
    why: "Plant yields and drug solubilities come from solving for concentrations, which is exactly what an ICE table does.",
    topics: ["ICE tables", "Kc and Kp", "Quadratic equations", "Significant figures"],
    priority: "High",
    percent: 88,
  },
  {
    id: "rate-vs-yield",
    color: "#a78bfa",
    name: "Rate Versus Yield Thinking",
    why: "A catalyst speeds up reaching equilibrium but does not change it. Choosing conditions means balancing speed against yield.",
    topics: ["Catalysts", "Temperature trade-offs", "Cost and energy use", "Optimisation"],
    priority: "High",
    percent: 86,
  },
  {
    id: "process-safety",
    color: "#f87171",
    name: "Process and Chemical Safety",
    why: "High-pressure, high-temperature loops need careful limits, alarms and clear rules.",
    topics: ["Pressure relief", "Runaway reactions", "Hazard reviews", "Emergency response"],
    priority: "High",
    percent: 84,
  },
  {
    id: "lab-methods",
    color: "#fbbf24",
    name: "Analytical Lab Methods",
    why: "Titration, pH measurement and spectroscopy supply the numbers used to find a real equilibrium constant.",
    topics: ["Titration", "pH meters", "Colorimetry", "Error estimation"],
    priority: "Medium",
    percent: 74,
  },
  {
    id: "python-data",
    color: "#4ade80",
    name: "Spreadsheets, Python and Simulation",
    why: "Solving an equilibrium with a solver, or plotting yield against temperature, is a good first project.",
    topics: ["Spreadsheets", "Python plotting", "Root finding", "Process simulators"],
    priority: "Medium",
    percent: 68,
  },
];

export const FREE_RESOURCES = [
  {
    name: "Your State Board Class 11 Chemistry textbook",
    provider: "State textbook corporation",
    type: "Textbook",
    desc: "Use it as the main reference for this unit, and work through every numerical problem.",
  },
  {
    name: "Reversible Reactions simulation",
    provider: "PhET, University of Colorado (phet.colorado.edu)",
    type: "Simulation",
    desc: "Free. Watch a reaction run both ways and change the temperature or amounts to see the equilibrium move.",
  },
  {
    name: "Chemical engineering and chemistry courses",
    provider: "NPTEL / SWAYAM (IIT-led)",
    type: "Video course",
    desc: "IIT faculty courses on reaction engineering and physical chemistry. Search the current catalogue at nptel.ac.in — run dates change, and certificate exams may carry a fee.",
  },
  {
    name: "The Nobel Prize in Chemistry 1918 — Fritz Haber",
    provider: "NobelPrize.org",
    type: "Reading",
    desc: "Read the official biography to see how ammonia synthesis was first made to work, then compare it with the Haber plant in your lesson.",
  },
  {
    name: "A kitchen equilibrium test",
    provider: "You",
    type: "Project",
    desc: "Open a cold and a warm fizzy drink, or a sealed and an open bottle, and compare how fast they go flat. Write down what you see and explain it with Le Chatelier's principle.",
  },
];

// ----------------------------------------------------------------------------
// 7. EXAMS — shared list (one place to update when dates change) plus GPAT.
// ----------------------------------------------------------------------------
export const EXAMS = [
  ...SHARED_EXAMS,
  {
    badge: "GPAT",
    color: "#14b8a6",
    title: "GPAT (Graduate Pharmacy Aptitude Test)",
    desc: "A national test taken after B.Pharm for M.Pharm admission. The 2027 pattern and dates were not searched — read the current notification from the conducting agency.",
    meta: ["After B.Pharm", "National level", "Pharmacy entry"],
  },
];
