// ============================================================================
// THERMODYNAMICS (Class 11, Unit 7) — CAREER PAGE DATA
// ============================================================================
// VERIFICATION KEY — every object below carries a `verified` field:
//   "search"       = taken from a web search in the 16 Dec 2026 research pass
//                    (or carried over from the earlier passes on the Gaseous /
//                    Periodic pages, which say so). Names a source.
//   "public-scale" = a fixed, published government pay scale or fellowship
//                    (7th CPC level / CSIR), not a market estimate.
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
// HONEST GAPS: senior pay in India is estimated throughout; college lists and
// intake were not checked institute by institute; no pay figure specific to
// calorimetry labs or battery thermal work was found.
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
      "Every reactor, distillation column and heat exchanger is designed with energy balances: ΔH tells you how much heat to add or remove, and ΔG whether the reaction can go at all.",
    details: {
      topColleges: ["IIT Bombay", "IIT Madras", "ICT Mumbai", "NIT Trichy", "A.C. Tech, Anna University"],
      careerExits: ["Process engineer", "Refinery and petrochemical plants", "Process safety", "M.Tech / MS / MBA"],
      keySubjects: ["Chemical Engineering Thermodynamics", "Heat Transfer", "Reaction Engineering", "Mass Transfer"],
      furtherStudy: ["M.Tech (GATE)", "MS/PhD abroad", "MBA (CAT)", "PSU recruitment via GATE"],
    },
  },
  {
    id: "btech-mechanical",
    title: "B.Tech Mechanical Engineering (thermal)",
    subtitle: "4 yrs · IITs, NITs and state engineering colleges",
    entranceExams: ["JEE Main + Advanced", "State engineering CETs"],
    duration: "4 years",
    salary: "₹1.5L – ₹8L (fresher base, wide spread) — Payscale entry-level Mechanical Engineer avg ≈₹3.0L",
    salaryPercent: 36,
    verified: "search",
    verifiedNote:
      "Carried over from the Dec 2026 pass on the Gaseous page: Payscale India entry-level Mechanical Engineer avg base ≈₹3,03,575; the range is roughly its 10th–90th percentile.",
    whyBlurb:
      "Engines, turbines, boilers and air conditioners are the first law at work: heat in, work out, and the rest rejected to the surroundings.",
    details: {
      topColleges: ["IIT Madras", "IIT Bombay", "IIT Kharagpur", "NIT Trichy", "College of Engineering Guindy"],
      careerExits: ["Power-plant engineer", "HVAC and refrigeration", "Automobile and engine thermal design", "M.Tech Thermal Engineering"],
      keySubjects: ["Engineering Thermodynamics", "Heat Transfer", "Internal Combustion Engines", "Refrigeration"],
      furtherStudy: ["M.Tech (GATE)", "MS abroad", "PSU recruitment via GATE"],
    },
  },
  {
    id: "btech-energy",
    title: "B.Tech / B.E Energy Engineering",
    subtitle: "4 yrs · A small number of IITs, central universities and engineering colleges",
    entranceExams: ["JEE Main + Advanced", "State engineering CETs"],
    duration: "4 years",
    salary: "≈ ₹4.5L – ₹6L (early career) — two Payscale Energy Engineer pages give averages of ≈₹4.5L and ≈₹5.7L",
    salaryPercent: 50,
    verified: "search",
    verifiedNote:
      "Payscale India (2026) Energy Engineer pages: early-career (energy conservation and efficiency) avg ≈₹5.7L with a very wide range; energy-utilities avg ≈₹4.5L. These are not figures for fresh energy-engineering graduates only. Which colleges offer the course was not searched.",
    whyBlurb:
      "Solar heat, fuel cells, batteries and biofuels are all judged by the same questions: how much energy, how much of it is usable, and will the change happen on its own?",
    details: {
      topColleges: ["IIT Bombay (energy science)", "IIT Delhi (energy science)", "Check current intake at each institute"],
      careerExits: ["Renewable-energy engineer", "Energy efficiency and audit", "Battery and fuel-cell R&D", "M.Tech Energy"],
      keySubjects: ["Thermodynamics", "Energy Conversion", "Heat Transfer", "Electrochemistry"],
      furtherStudy: ["M.Tech (GATE)", "MS/PhD abroad", "Energy Auditor certification (after experience)"],
    },
  },
  {
    id: "btech-metallurgy",
    title: "B.Tech Metallurgical & Materials Engineering",
    subtitle: "4 yrs · IIT Bombay, IIT Kharagpur, IIT Madras, IIT (BHU), NIT Trichy, NIT Rourkela",
    entranceExams: ["JEE Main + Advanced", "State engineering CETs"],
    duration: "4 years",
    salary: "₹3L – ₹5.6L (fresher base) — Payscale entry-level Metallurgical Engineer avg ≈₹3.0L; Materials Engineer entry ≈₹4.4L",
    salaryPercent: 42,
    verified: "search",
    verifiedNote:
      "Payscale India (2026 pages): entry-level Metallurgical Engineer avg base ≈₹3,02,588 (10th–90th ≈₹1.21L–₹9.86L). The Materials Engineer figure is carried over from the Periodic page.",
    whyBlurb:
      "Getting a metal out of its ore is a Gibbs-energy problem. Lattice energies, Born–Haber cycles and Ellingham diagrams decide which reducing agent works and at what temperature.",
    details: {
      topColleges: ["IIT Bombay", "IIT Kharagpur", "IIT Madras", "IIT (BHU) Varanasi", "NIT Trichy"],
      careerExits: ["Steel / metals plant metallurgist", "Materials testing and quality", "Battery-materials R&D", "MS/PhD"],
      keySubjects: ["Metallurgical Thermodynamics", "Extractive Metallurgy", "Phase Diagrams", "Corrosion"],
      furtherStudy: ["M.Tech (GATE)", "MS/PhD abroad", "PSU recruitment via GATE"],
    },
  },
  {
    id: "btech-food",
    title: "B.Tech Food Technology",
    subtitle: "4 yrs · NIFTEM (Kundli, Thanjavur), ICT Mumbai, agricultural and state universities",
    entranceExams: ["JEE Main", "State CETs", "University entrance tests"],
    duration: "4 years",
    salary: "≈ ₹3.9L average, but median ≈₹2.0L (Payscale entry-level Food Technologist)",
    salaryPercent: 38,
    verified: "search",
    verifiedNote:
      "Payscale India (2026) entry-level Food Technologist: average base ≈₹3,93,883, median ≈₹1.96L. The gap means a typical fresher earns less than the average. Admission routes differ by institute and were not checked.",
    whyBlurb:
      "Food energy is measured with a bomb calorimeter. Pasteurising, drying and freezing are all controlled heat transfer.",
    details: {
      topColleges: ["NIFTEM Kundli", "NIFTEM Thanjavur", "ICT Mumbai", "State agricultural universities"],
      careerExits: ["Food-process technologist", "Quality and food safety", "Product development", "M.Tech / MBA"],
      keySubjects: ["Food Chemistry", "Food Process Engineering", "Thermal Processing", "Food Safety"],
      furtherStudy: ["M.Tech Food Technology (GATE)", "MS abroad", "MBA"],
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
      "Thermochemistry, spontaneity and equilibrium are the heart of physical chemistry, and every later chemistry topic uses them.",
    details: {
      topColleges: ["Miranda House (DU)", "St. Stephen's (DU)", "Presidency University Kolkata", "Loyola College Chennai", "Fergusson College Pune"],
      careerExits: ["Analytical / QC chemist", "Thermal-analysis laboratory", "M.Sc Chemistry (IIT JAM / CUET-PG)", "Teaching (B.Ed / NET)"],
      keySubjects: ["Physical Chemistry", "Chemical Thermodynamics", "Electrochemistry", "Analytical Chemistry"],
      furtherStudy: ["M.Sc Chemistry", "Integrated PhD", "CSIR-NET (JRF)"],
    },
  },
];

// ----------------------------------------------------------------------------
// 2. PG / RESEARCH PATHWAY (grouped, step-ladder style)
// ----------------------------------------------------------------------------
export const PG_STEPS = [
  {
    group: "M.Sc / M.Tech",
    steps: [
      {
        title: "M.Tech Thermal Engineering",
        desc: "Heat transfer, engines, refrigeration and power cycles in depth, with simulation and laboratory work.",
        badges: ["GATE (Mechanical)"],
        salary: "₹5L – ₹11L (estimate)",
        tag: "Specialist-track",
        verified: "estimate",
        verifiedNote: "NOT independently searched. Programme names and placements differ widely between institutes.",
      },
      {
        title: "M.Tech / M.Sc Energy Science and Engineering",
        desc: "Solar and thermal energy, batteries, fuel cells, hydrogen and energy systems.",
        badges: ["GATE", "Institute tests"],
        salary: "₹6L – ₹12L (estimate)",
        tag: "Clean-energy track",
        verified: "estimate",
        verifiedNote: "NOT independently searched. Check each institute's eligibility and placement report.",
      },
      {
        title: "M.Sc Chemistry (Physical)",
        desc: "Goes deep into thermodynamics, statistical mechanics, electrochemistry and reaction kinetics.",
        badges: ["IIT JAM (Chemistry)", "CUET-PG"],
        salary: "Direct-job pay ≈ ₹3L – ₹7L (estimate)",
        tag: "Research-track",
        verified: "estimate",
        verifiedNote: "Salary NOT independently verified. Exam details are on the Exams tab.",
      },
    ],
  },
  {
    group: "PhD",
    steps: [
      {
        title: "PhD in Chemistry / Chemical, Mechanical, Metallurgical or Energy Engineering",
        desc: "4–6 years of original research: better battery and fuel-cell materials, hydrogen storage, carbon capture and new refrigerants.",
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
        title: "MS / PhD Abroad (Chemical, Mechanical, Materials or Energy)",
        desc: "Research groups worldwide work on energy storage, hydrogen, carbon capture and efficient cooling.",
        badges: ["GRE (often optional)", "IELTS/TOEFL"],
        salary: "US median pay: chemical engineer $125,040 · mechanical engineer $104,110 (BLS, May 2025)",
        tag: "Global track",
        verified: "search",
        verifiedNote:
          "Via web-search summaries of the U.S. Bureau of Labor Statistics. The mechanical-engineer figure is carried over from the Gaseous page. Confirm on bls.gov.",
      },
    ],
  },
  {
    group: "Certification / Non-traditional",
    steps: [
      {
        title: "BEE Certified Energy Manager / Energy Auditor",
        desc: "A national exam for working engineers who find where a factory or building wastes energy. It comes after your degree and some work experience, not straight after Class 12.",
        badges: ["BEE National Certification Exam", "Degree + experience"],
        salary: "Payscale averages: Energy Auditor ≈₹6.1L · Energy Manager ≈₹8.3L (all experience levels)",
        tag: "Efficiency track",
        verified: "search",
        verifiedNote:
          "BEE's eligibility document lists graduate engineers with about 2 years (Manager) or 3 years (Auditor) of energy-related experience; older prospectuses differ, so read the current notification on beeindia.gov.in. Salary figures are Payscale India 2026 averages across all experience levels, not fresher pay.",
      },
    ],
  },
];

// ----------------------------------------------------------------------------
// 3. JOBS — INDIA
// ----------------------------------------------------------------------------
export const JOBS_INDIA = [
  {
    id: "process-engineer",
    title: "Process Engineer — Chemicals and Refining",
    subtitle: "Keeps reactors, furnaces and columns at the right temperature and pressure",
    employers: ["Indian Oil", "BPCL", "HPCL", "Reliance Industries", "Chemical manufacturers"],
    qualifications: ["B.Tech Chemical", "Diploma Chemical"],
    fresherSalary: "≈ ₹4.4L average (Payscale entry-level Chemical Engineer)",
    fresherPercent: 46,
    seniorSalary: "₹15L – ₹30L (10+ yrs, estimate)",
    seniorPercent: 74,
    verified: "search",
    verifiedNote:
      "Fresher figure is the Payscale India entry-level Chemical Engineer average carried over from the Periodic page. PSU pay follows each company's own scales. Senior range is an estimate.",
    details: {
      dayToDay: ["Do heat and material balances", "Watch temperatures and pressures", "Cut fuel and steam waste"],
      growthPath: ["Graduate engineer", "Unit in-charge", "Plant head"],
      keySkills: ["Energy balances", "Process safety", "Instrumentation", "Troubleshooting"],
    },
  },
  {
    id: "power-engineer",
    title: "Power Plant Engineer (NTPC and others)",
    subtitle: "Turns heat from fuel into electricity through steam and turbines",
    employers: ["NTPC", "TANGEDCO / state utilities", "Tata Power", "Adani Power"],
    qualifications: ["B.Tech Mechanical / Electrical / Instrumentation", "PSU recruitment often via GATE"],
    fresherSalary: "NTPC executive trainee: E1 grade, basic ₹40,000/month (scale ₹40,000–₹1,40,000) plus allowances",
    fresherPercent: 62,
    seniorSalary: "Rises through fixed company grades",
    seniorPercent: 78,
    verified: "search",
    verifiedNote:
      "NTPC pay scale as reported by recruitment-news sites, not read from NTPC's own notice. Vacancies and branches change every year (some 2026 drives were only for Civil and Mining), so check the NTPC careers page. Private-company pay was not searched.",
    details: {
      dayToDay: ["Run boilers and turbines", "Track heat rate and efficiency", "Plan maintenance and safety checks"],
      growthPath: ["Executive trainee", "Shift in-charge", "Station head"],
      keySkills: ["First law and power cycles", "Heat transfer", "Control-room discipline", "Safety"],
    },
  },
  {
    id: "energy-auditor",
    title: "Energy Auditor / Energy Manager",
    subtitle: "Measures where heat and power are lost, and how to save them",
    employers: ["Large factories", "Energy consultancies", "Building and facility firms"],
    qualifications: ["B.E / B.Tech", "BEE certification after experience"],
    fresherSalary: "≈ ₹4.5L – ₹6L (Payscale energy-engineer / auditor averages)",
    fresherPercent: 50,
    seniorSalary: "₹10L – ₹20L (estimate)",
    seniorPercent: 66,
    verified: "search",
    verifiedNote:
      "Payscale India 2026: Energy Auditor avg ≈₹6.1L (10th–90th ≈₹3.3L–₹10L), across all experience levels; AmbitionBox lists a much lower starting average (≈₹1.5L). Senior range is an estimate.",
    details: {
      dayToDay: ["Measure fuel, steam and electricity use", "Calculate losses", "Write a savings report"],
      growthPath: ["Audit engineer", "Certified Energy Auditor", "Consultant / energy head"],
      keySkills: ["Energy balance", "Measurement", "Report writing", "Explaining costs clearly"],
    },
  },
  {
    id: "hvac-engineer",
    title: "HVAC & Refrigeration Engineer",
    subtitle: "Designs cooling: moving heat from a cold place to a warm one needs work",
    employers: ["Voltas", "Blue Star", "Daikin", "Carrier", "Building-services consultants"],
    qualifications: ["B.Tech Mechanical", "Diploma Mechanical / RAC"],
    fresherSalary: "₹1.8L – ₹2.8L (Payscale entry-level HVAC engineer pages)",
    fresherPercent: 26,
    seniorSalary: "₹8L – ₹18L (estimate)",
    seniorPercent: 52,
    verified: "search",
    verifiedNote:
      "Carried over from the Gaseous page: Payscale India entry-level HVAC pages ≈₹2.0L–₹2.75L. Senior range is an estimate.",
    details: {
      dayToDay: ["Calculate cooling loads", "Select compressors and ducts", "Test systems on site"],
      growthPath: ["Design / site engineer", "Project lead", "HVAC consultant"],
      keySkills: ["Thermodynamics", "AutoCAD / Revit", "Refrigerant handling", "Energy efficiency"],
    },
  },
  {
    id: "metallurgist",
    title: "Metallurgical Engineer — Steel and Metals",
    subtitle: "Controls furnaces where ores are reduced to metals",
    employers: ["SAIL", "Tata Steel", "JSW Steel", "Hindalco", "Vedanta"],
    qualifications: ["B.Tech Metallurgy / Materials", "Diploma Metallurgy"],
    fresherSalary: "≈ ₹3.0L average (Payscale entry-level); PSU scales differ",
    fresherPercent: 36,
    seniorSalary: "₹12L – ₹28L (estimate)",
    seniorPercent: 68,
    verified: "search",
    verifiedNote:
      "Payscale India 2026 entry-level Metallurgical Engineer avg base ≈₹3,02,588 (10th–90th ≈₹1.21L–₹9.86L). Senior range is an estimate.",
    details: {
      dayToDay: ["Control furnace temperature and slag", "Test metal samples", "Reduce fuel use per tonne"],
      growthPath: ["Shift metallurgist", "Area manager", "Plant head"],
      keySkills: ["Gibbs energy and reduction", "Phase diagrams", "Quality control", "Safety"],
    },
  },
  {
    id: "food-technologist",
    title: "Food Technologist",
    subtitle: "Designs safe heating, chilling and drying of food",
    employers: ["Dairy cooperatives (for example Aavin, Amul)", "Food manufacturers", "Testing laboratories"],
    qualifications: ["B.Tech Food Technology", "B.Sc / M.Sc Food Science"],
    fresherSalary: "≈ ₹3.9L average, median ≈₹2.0L (Payscale entry-level)",
    fresherPercent: 38,
    seniorSalary: "₹8L – ₹18L (estimate)",
    seniorPercent: 52,
    verified: "search",
    verifiedNote:
      "Payscale India 2026 entry-level Food Technologist page. Employer names are examples of the sector, not current openings. Senior range is an estimate.",
    details: {
      dayToDay: ["Set pasteurisation times and temperatures", "Check nutrition and calorie values", "Run quality and hygiene checks"],
      growthPath: ["Trainee technologist", "Quality manager", "Head of production or R&D"],
      keySkills: ["Heat transfer in food", "Food safety", "Lab methods", "Record keeping"],
    },
  },
  {
    id: "battery-thermal",
    title: "Battery Thermal and Energy-Storage Engineer",
    subtitle: "Keeps battery packs cool and safe, and improves their usable energy",
    employers: ["Electric-vehicle makers", "Battery-cell and pack makers", "Grid-storage firms"],
    qualifications: ["B.Tech Mechanical / Chemical / Energy", "M.Tech helpful"],
    fresherSalary: "₹4L – ₹8L (estimate)",
    fresherPercent: 50,
    seniorSalary: "₹15L – ₹35L (estimate)",
    seniorPercent: 76,
    verified: "estimate",
    verifiedNote: "No pay figure specific to battery thermal work in India was found. Both ranges are estimates.",
    details: {
      dayToDay: ["Measure heat given out while charging", "Design cooling paths", "Run abuse and safety tests"],
      growthPath: ["Design engineer", "Thermal lead", "Battery programme head"],
      keySkills: ["Thermochemistry", "Heat transfer", "Electrochemistry", "Simulation"],
    },
  },
  {
    id: "isro-scientist",
    title: "ISRO Scientist / Engineer 'SC' (propulsion)",
    subtitle: "Rocket engines turn the enthalpy of propellants into thrust",
    employers: ["ISRO centres (for example LPSC, VSSC)"],
    qualifications: ["B.E / B.Tech (often Mechanical or Chemical)", "ISRO recruitment test + interview"],
    fresherSalary: "Pay Level 10 — basic ≈ ₹56,100/month",
    fresherPercent: 62,
    seniorSalary: "Rises along ISRO's scientific grades (fixed scales)",
    seniorPercent: 84,
    verified: "public-scale",
    verifiedNote:
      "Carried over from the Gaseous page: Level 10 starting basic of ₹56,100 matched 2026 ISRO recruitment notices found in search. Check isro.gov.in for eligible branches.",
    details: {
      dayToDay: ["Calculate combustion energy and temperatures", "Design cooling for engine walls", "Analyse test data"],
      growthPath: ["Scientist/Engineer SC", "Section head", "Project director"],
      keySkills: ["Thermochemistry", "Heat transfer", "Testing", "Careful documentation"],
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
    title: "US — Energy, process and materials engineering",
    entries: [
      {
        title: "Chemical Engineer",
        desc: "Designs reaction and separation processes and their energy use. About 5% growth projected for 2025–35.",
        badges: ["Bachelor's degree typical", "F-1 OPT / H-1B routes"],
        salary: "$125,040 median (BLS, May 2025)",
        inrTag: "≈ ₹1.06Cr (rough, rate-dependent)",
        verified: "search",
        verifiedNote: "BLS Occupational Outlook Handbook, via web-search summaries. Confirm on bls.gov.",
      },
      {
        title: "Mechanical Engineer",
        desc: "Works on engines, turbines, cooling systems and pressure equipment.",
        badges: ["Bachelor's degree typical", "F-1 OPT / H-1B routes"],
        salary: "$104,110 median (BLS, May 2025)",
        inrTag: "≈ ₹88L (rough, rate-dependent)",
        verified: "search",
        verifiedNote: "Carried over from the Gaseous page (BLS handbook via web-search summary). Confirm on bls.gov.",
      },
      {
        title: "Nuclear Engineer",
        desc: "Designs and runs systems that carry heat safely from a reactor. A small field with little or no projected growth for 2025–35.",
        badges: ["Bachelor's degree typical", "Some roles need US citizenship"],
        salary: "$133,970 median (BLS, May 2025)",
        inrTag: "≈ ₹1.14Cr (rough, rate-dependent)",
        verified: "search",
        verifiedNote:
          "BLS Occupational Outlook Handbook via web-search summary. The citizenship remark is general knowledge and applies mainly to security-related work.",
      },
      {
        title: "Materials Engineer",
        desc: "Develops metals, ceramics and battery materials, using thermodynamics to predict which phases are stable.",
        badges: ["Bachelor's degree typical"],
        salary: "$108,310 median (BLS, May 2024)",
        inrTag: "≈ ₹92L (rough, rate-dependent)",
        verified: "search",
        verifiedNote: "BLS Occupational Outlook Handbook still showed the May 2024 figure in this pass. Confirm on bls.gov.",
      },
    ],
  },
  {
    country: "Canada",
    flag: "🇨🇦",
    title: "Canada — Energy and engineering",
    entries: [
      {
        title: "Mechanical Engineer",
        desc: "Heating, cooling, power and natural-gas projects need thermal design skills.",
        badges: ["Licensing: provincial engineering body", "Work-permit / Express Entry routes"],
        salary: "C$46.41/hour national median (Job Bank)",
        inrTag: "Convert at the live CAD rate",
        verified: "search",
        verifiedNote:
          "Carried over from the Gaseous page: Government of Canada Job Bank wage pages (table updated December 2024). Visa and licensing rules were not researched — check official Canadian sites.",
      },
    ],
  },
];

// ----------------------------------------------------------------------------
// 5. INDUSTRIES
// ----------------------------------------------------------------------------
export const INDUSTRIES = [
  {
    id: "power",
    title: "Power Generation",
    desc: "Thermal, nuclear and solar-thermal stations turn heat into work. India's installed capacity was about 554 GW in August 2026 (CEA figure as reported), with more than half now non-fossil.",
    companies: ["NTPC", "NPCIL", "State utilities", "Tata Power"],
  },
  {
    id: "refining",
    title: "Oil Refining and Petrochemicals",
    desc: "Refineries heat, crack and separate crude oil, so energy balances decide cost. India's capacity is about 270 million tonnes a year (Petroleum Minister, August 2026); sources differ a little.",
    companies: ["Indian Oil", "BPCL", "HPCL", "Reliance Industries"],
  },
  {
    id: "steel",
    title: "Steel and Metals",
    desc: "Blast furnaces and electric furnaces reduce ores at high temperature. India produced about 168 million tonnes of crude steel in 2025-26 (Ministry of Steel, provisional).",
    companies: ["SAIL", "Tata Steel", "JSW Steel", "Jindal"],
  },
  {
    id: "storage",
    title: "Batteries and Energy Storage",
    desc: "Battery chemistry is free energy turned into electricity. The National Electricity Plan projects a need for 208 GWh of battery storage by 2030 (Ministry of Power, PIB).",
    companies: ["Battery-cell and pack makers", "Electric-vehicle makers", "Grid-storage developers"],
  },
  {
    id: "cooling",
    title: "Refrigeration and Air Conditioning",
    desc: "Cold storage for vaccines and food, and cooling for buildings and data centres. Industry leaders at ACREX India 2026 expected about 15% yearly growth; market reports give lower and higher figures.",
    companies: ["Voltas", "Blue Star", "Daikin", "Carrier"],
  },
  {
    id: "food",
    title: "Food Processing and Dairy",
    desc: "Pasteurising, spray drying and freezing are controlled heat transfer, and food labels state energy values. (No sector figures were searched.)",
    companies: ["Dairy cooperatives", "Food manufacturers", "Cold-chain firms"],
  },
  {
    id: "chemicals",
    title: "Fertilisers, Cement and Chemicals",
    desc: "Ammonia synthesis balances equilibrium against speed, and cement kilns decompose limestone, an endothermic reaction. (No sector figures were searched.)",
    companies: ["Fertiliser plants", "Cement makers", "Specialty-chemical firms"],
  },
];

// ----------------------------------------------------------------------------
// 6. SKILLS EMPLOYERS WANT + FREE RESOURCES
// ----------------------------------------------------------------------------
export const SKILLS = [
  {
    id: "energy-balance",
    color: "#fb923c",
    name: "Energy Balances",
    why: "Engineers must account for every joule: what went in, what came out, and what was lost.",
    topics: ["q = mcΔT", "Enthalpy changes", "Hess's law", "Efficiency"],
    priority: "High",
    percent: 92,
  },
  {
    id: "units-signs",
    color: "#22d3ee",
    name: "Units and Sign Discipline",
    why: "Mixing J with kJ, or losing a minus sign, can reverse the answer of a design calculation.",
    topics: ["J and kJ", "Kelvin", "Sign conventions", "Sanity checks"],
    priority: "High",
    percent: 86,
  },
  {
    id: "thermal-safety",
    color: "#f87171",
    name: "Thermal and Process Safety",
    why: "A fast exothermic reaction can run away if heat is not removed quickly enough.",
    topics: ["Runaway reactions", "Pressure relief", "Hot-surface safety", "Emergency response"],
    priority: "High",
    percent: 88,
  },
  {
    id: "instrumentation",
    color: "#fbbf24",
    name: "Measurement and Instruments",
    why: "Thermocouples, flow meters and calorimeters supply the numbers that every calculation depends on.",
    topics: ["Calorimetry", "Temperature sensors", "Calibration", "Error estimation"],
    priority: "Medium",
    percent: 74,
  },
  {
    id: "python-data",
    color: "#4ade80",
    name: "Spreadsheets, Python and Simulation",
    why: "Plotting ΔG against T or logging a cooling curve is a good first project.",
    topics: ["Spreadsheets", "Python plotting", "Process simulators", "Reporting"],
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
    name: "Energy Forms and Changes simulation",
    provider: "PhET, University of Colorado (phet.colorado.edu)",
    type: "Simulation",
    desc: "Free. Heat and cool blocks of material and watch energy move between them.",
  },
  {
    name: "Thermodynamics courses",
    provider: "NPTEL / SWAYAM (IIT-led)",
    type: "Video course",
    desc: "IIT faculty courses. Search the current catalogue at nptel.ac.in — run dates change, and certificate exams may carry a fee.",
  },
  {
    name: "NIST Chemistry WebBook",
    provider: "US National Institute of Standards and Technology (webbook.nist.gov)",
    type: "Data",
    desc: "Real enthalpy and heat-capacity data. Try checking a value used in your textbook.",
  },
  {
    name: "A home or school energy check",
    provider: "You",
    type: "Project",
    desc: "List the appliances, their power ratings and hours of use, then estimate where the energy goes. This is a first energy audit.",
  },
];

// ----------------------------------------------------------------------------
// 7. EXAMS — shared list (one place to update when dates change) plus BEE.
// ----------------------------------------------------------------------------
export const EXAMS = [
  ...SHARED_EXAMS,
  {
    badge: "BEE",
    color: "#f97316",
    title: "BEE National Certification Examination (Energy Manager / Auditor)",
    desc: "For working engineers, not for school leavers: it needs a degree or diploma plus energy-related work experience. Four papers for Auditor, three for Manager. Read the current notification at beeindia.gov.in — the 2027 dates were not found.",
    meta: ["After degree + experience", "National level", "Energy certification"],
  },
];
