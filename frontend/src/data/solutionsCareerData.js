// ============================================================================
// SOLUTIONS (Class 11, Unit 9) — CAREER PAGE DATA
// ============================================================================
// VERIFICATION KEY — every object below carries a `verified` field:
//   "search"       = taken from a web search in the 18 Dec 2026 research pass
//                    (or carried over from the earlier passes on the Periodic /
//                    Gaseous / Thermodynamics / Equilibrium pages, which say so).
//                    Names a source.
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
// HONEST GAPS: senior pay in India is estimated unless stated; Payscale
// figures are self-reported and the pages did not show sample sizes; no pay
// figure was found for dialysis technicians, formulation scientists or
// coolant chemists; market-size numbers for water treatment and desalination
// differ widely between market-research firms and are NOT quoted as facts;
// college lists and intake were not checked institute by institute; only the
// US and Canada were researched for jobs abroad.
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
      "Evaporators, distillation columns and reverse-osmosis units all rely on vapour pressure, boiling points and osmotic pressure. A chemical engineer designs them using the ideas of this unit.",
    details: {
      topColleges: ["IIT Bombay", "IIT Madras", "ICT Mumbai", "NIT Trichy", "A.C. Tech, Anna University"],
      careerExits: ["Process engineer", "Water and desalination plants", "Pharma and food plants", "M.Tech / MS / MBA"],
      keySubjects: ["Mass Transfer", "Chemical Engineering Thermodynamics", "Separation Processes", "Process Control"],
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
      "Solutions come back in physical chemistry, analytical chemistry and electrochemistry. Preparing standard solutions and calculating molarity is the first skill every lab asks for.",
    details: {
      topColleges: ["Miranda House (DU)", "St. Stephen's (DU)", "Presidency University Kolkata", "Loyola College Chennai", "Fergusson College Pune"],
      careerExits: ["Analytical / QC chemist", "Research assistant", "M.Sc Chemistry (IIT JAM / CUET-PG)", "Teaching (B.Ed / NET)"],
      keySubjects: ["Physical Chemistry", "Solutions and Colligative Properties", "Analytical Chemistry", "Organic Chemistry"],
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
      "Saline drips, eye drops and injections are made to match the osmotic pressure of body fluids, and every dose depends on solubility and concentration. Pharmacists work with these every day.",
    details: {
      topColleges: ["ICT Mumbai", "BITS Pilani", "Jamia Hamdard", "Manipal College of Pharmaceutical Sciences", "Check current intake at each institute"],
      careerExits: ["Quality control / quality assurance", "Formulation and production", "Regulatory affairs", "M.Pharm (GPAT) or MBA"],
      keySubjects: ["Physical Pharmaceutics", "Pharmaceutical Analysis", "Pharmaceutics", "Pharmacology"],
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
      "Carried over from the Equilibrium page: Payscale India (2026) entry-level Environmental Engineer avg base ≈₹3,09,273. Which colleges offer the course was not searched.",
    whyBlurb:
      "Purifying drinking water, treating wastewater and desalinating seawater all use solution chemistry: dissolved salts, osmotic pressure, and reverse-osmosis membranes.",
    details: {
      topColleges: ["Check current intake at each institute — the branch is offered in far fewer places than Civil or Chemical"],
      careerExits: ["Water and wastewater treatment", "Desalination and RO plants", "Environmental consulting", "M.Tech / MS"],
      keySubjects: ["Environmental Chemistry", "Water Treatment", "Membrane Processes", "Solid-Waste Management"],
      furtherStudy: ["M.Tech (GATE)", "MS/PhD abroad", "Civil-services and PSU routes"],
    },
  },
  {
    id: "btech-food",
    title: "B.Tech / B.Sc Food Technology",
    subtitle: "3-4 yrs · Offered by agricultural universities, food-technology institutes and some engineering colleges",
    entranceExams: ["CUET-UG", "State CETs", "JEE Main (some institutes)"],
    duration: "3–4 years",
    salary: "≈ ₹3.5L (Payscale early-career Food Technologist; 10th–90th ≈₹1.0L–₹10L)",
    salaryPercent: 38,
    verified: "search",
    verifiedNote:
      "Payscale India (2026): early-career Food Technologist avg base ≈₹3,52,341 (10th–90th ≈₹1.03L–₹10L); entry-level with quality-assurance skills ≈₹3.05L and with product-development skills ≈₹3.5L. Self-reported, no sample sizes shown. Which colleges offer the course and which exams they accept were not searched — check each admission notice.",
    whyBlurb:
      "Freezing and concentrating juices, preserving with salt and sugar, and carbonating drinks all depend on freezing-point depression, osmosis and gas solubility.",
    details: {
      topColleges: ["Check current intake at each institute — examples to look up include ICT Mumbai, agricultural universities and NIFTEM"],
      careerExits: ["Food quality and safety", "Product development", "Food-processing plants", "M.Tech / MBA / regulatory roles"],
      keySubjects: ["Food Chemistry", "Food Processing and Preservation", "Food Microbiology", "Quality Assurance"],
      furtherStudy: ["M.Tech Food Technology (GATE)", "MS/PhD abroad", "MBA"],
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
        title: "M.Tech Chemical / Environmental Engineering (separation processes, membranes, water treatment)",
        desc: "Goes deep into membrane separation, evaporation and distillation, with design projects.",
        badges: ["GATE (Chemical Engineering / Environmental Science and Engineering)"],
        salary: "₹6L – ₹12L (estimate)",
        tag: "Specialist-track",
        verified: "estimate",
        verifiedNote: "NOT independently searched. Programme names and placements differ widely between institutes.",
      },
      {
        title: "M.Sc Chemistry (Physical / Analytical)",
        desc: "Goes deep into solution thermodynamics, electrochemistry and instrumental analysis.",
        badges: ["IIT JAM (Chemistry)", "CUET-PG"],
        salary: "Direct-job pay ≈ ₹3L – ₹7L (estimate)",
        tag: "Research-track",
        verified: "estimate",
        verifiedNote: "Salary NOT independently verified. Exam details are on the Exams tab.",
      },
      {
        title: "M.Tech / M.Sc Food Technology",
        desc: "Food processing, preservation and quality systems, with industry projects.",
        badges: ["GATE (check the current paper list)", "University entrance tests"],
        salary: "₹4L – ₹9L (estimate)",
        tag: "Food-track",
        verified: "estimate",
        verifiedNote: "NOT independently searched. Check the current GATE paper list and each institute's admission rules.",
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
        title: "PhD in Chemistry / Chemical Engineering / Materials",
        desc: "4–6 years of original research: better membranes for desalination, cheaper antifreezes, and new drug-delivery systems.",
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
        title: "MS / PhD Abroad (Chemical Engineering, Chemistry, Food Science or Environmental Engineering)",
        desc: "Research groups worldwide work on membrane desalination, food preservation and drug formulation.",
        badges: ["GRE (often optional)", "IELTS/TOEFL"],
        salary: "US median pay: chemical engineer $125,040 · chemist $91,240 (BLS, May 2025)",
        tag: "Global track",
        verified: "search",
        verifiedNote:
          "Via web-search summaries of the U.S. Bureau of Labor Statistics, carried over from the Thermodynamics and Equilibrium pages. Confirm on bls.gov.",
      },
    ],
  },
  {
    group: "Certification / Non-traditional",
    steps: [
      {
        title: "Food-safety and water-quality certification",
        desc: "Short courses on food-safety systems such as HACCP and on testing water quality. Useful for graduates entering food plants, water-treatment firms and testing labs.",
        badges: ["Degree or diploma", "Offered by approved training bodies"],
        salary: "No Indian pay figure found",
        tag: "Quality track",
        verified: "estimate",
        verifiedNote:
          "NOT researched. Course names, providers and eligibility change, so look up the current list from the food-safety regulator and recognised training bodies before choosing one.",
      },
    ],
  },
];

// ----------------------------------------------------------------------------
// 3. JOBS — INDIA
// ----------------------------------------------------------------------------
export const JOBS_INDIA = [
  {
    id: "water-engineer",
    title: "Water Treatment / Desalination (RO) Engineer",
    subtitle: "Designs and runs plants that remove dissolved salts using membranes, applying pressure above the osmotic pressure",
    employers: ["State water boards", "Water-treatment contractors", "Industrial plants", "Municipal bodies"],
    qualifications: ["B.Tech Environmental / Chemical / Civil", "M.Tech Environmental or Chemical"],
    fresherSalary: "≈ ₹5.5L average (Payscale Water/Wastewater Engineer, all experience levels)",
    fresherPercent: 52,
    seniorSalary: "₹15L – ₹30L (10+ yrs, estimate)",
    seniorPercent: 72,
    verified: "search",
    verifiedNote:
      "Payscale India (2026) Water/Wastewater Engineer: avg ≈₹5,50,000 (base range ≈₹1.2L–₹20L). This is an all-levels average, not a fresher figure; AmbitionBox shows ≈₹3.6L–₹8.4L for water-treatment project engineers. Senior range is an estimate.",
    details: {
      dayToDay: ["Check membrane pressure and salt rejection", "Plan pre-treatment and cleaning cycles", "Monitor water quality and energy use"],
      growthPath: ["Graduate engineer", "Project engineer", "Plant or project head"],
      keySkills: ["Osmotic pressure and reverse osmosis", "Water chemistry", "Process control", "Reporting and compliance"],
    },
  },
  {
    id: "water-technician",
    title: "Water-Treatment Plant Operator / Technician",
    subtitle: "Runs the daily operation of treatment and purification plants, taking samples and adjusting dosing",
    employers: ["Municipal and state water boards", "Industrial plants", "Packaged-water makers", "Treatment contractors"],
    qualifications: ["Diploma / ITI", "B.Sc Chemistry", "On-the-job training"],
    fresherSalary: "≈ ₹2.1L average (Payscale Water Treatment Operator; ≈₹1.2L–₹6.9L)",
    fresherPercent: 24,
    seniorSalary: "≈ ₹5.9L average (Payscale Water Treatment Plant Manager)",
    seniorPercent: 48,
    verified: "search",
    verifiedNote:
      "Payscale India (2026): Water Treatment Operator avg ≈₹2,07,133 (base ≈₹1.19L–₹6.9L); Water Treatment Plant Manager avg ≈₹5,89,581 (base ≈₹3.55L–₹20L). Self-reported; confirm on payscale.com.",
    details: {
      dayToDay: ["Test pH, TDS and chlorine", "Adjust chemical dosing", "Clean membranes and filters", "Keep daily logs"],
      growthPath: ["Operator", "Shift supervisor", "Plant manager"],
      keySkills: ["Solution preparation and dilution", "Water testing", "Safe handling of chemicals", "Careful record keeping"],
    },
  },
  {
    id: "food-technologist",
    title: "Food Technologist / Food Quality Chemist",
    subtitle: "Develops and checks processed foods, controlling sugar, salt, freezing, concentration and shelf life",
    employers: ["Food-processing companies", "Beverage makers", "Dairy and frozen-food firms", "Testing laboratories"],
    qualifications: ["B.Tech / B.Sc Food Technology", "B.Sc / M.Sc Chemistry", "Food-safety training"],
    fresherSalary: "≈ ₹3.5L average (Payscale early-career Food Technologist)",
    fresherPercent: 38,
    seniorSalary: "₹8L – ₹18L (estimate)",
    seniorPercent: 52,
    verified: "search",
    verifiedNote:
      "Payscale India (2026) early-career Food Technologist avg base ≈₹3,52,341 (10th–90th ≈₹1.03L–₹10L). Cities differ a lot (entry-level pages show ≈₹1.8L in Delhi and ≈₹5.9L in Chennai, thin samples). Senior range is an estimate.",
    details: {
      dayToDay: ["Test sugar, salt and acidity levels", "Trial new recipes and preservation methods", "Check batches against food-safety limits"],
      growthPath: ["Executive / trainee", "Product development lead", "Head of quality or R&D"],
      keySkills: ["Concentration units and dilution", "Preservation science", "Food-safety rules", "Sensory and lab testing"],
    },
  },
  {
    id: "process-engineer",
    title: "Process Engineer — Chemical, Pharma and Food Plants",
    subtitle: "Runs evaporators, distillation columns and membrane units, choosing conditions that separate and concentrate cleanly",
    employers: ["Chemical makers", "Pharma plants", "Food and beverage plants", "Engineering consultancies"],
    qualifications: ["B.Tech Chemical", "M.Tech for design and R&D roles"],
    fresherSalary: "≈ ₹4.4L average (Payscale entry-level Chemical Engineer)",
    fresherPercent: 46,
    seniorSalary: "₹15L – ₹30L (10+ yrs, estimate)",
    seniorPercent: 74,
    verified: "search",
    verifiedNote:
      "Fresher figure is the Payscale India entry-level Chemical Engineer average carried over from the Periodic and Equilibrium pages; no figure specific to separation-plant roles was found. Senior range is an estimate.",
    details: {
      dayToDay: ["Watch temperatures, pressures and flows", "Improve energy use in evaporation and distillation", "Troubleshoot membrane and heat-exchanger problems"],
      growthPath: ["Graduate engineer", "Shift in-charge", "Plant head"],
      keySkills: ["Vapour pressure and boiling points", "Mass and energy balances", "Process safety", "Data reading"],
    },
  },
  {
    id: "qc-chemist",
    title: "Quality Control / Analytical Chemist",
    subtitle: "Prepares standard solutions and tests that every batch of a medicine, food or chemical meets its limits",
    employers: ["Pharma manufacturers", "Testing laboratories", "Food and chemical companies"],
    qualifications: ["B.Sc / M.Sc Chemistry", "B.Pharm", "Diploma in analytical chemistry"],
    fresherSalary: "≈ ₹1.9L average (Payscale entry-level QC Chemist; 10th–90th ≈₹1.2L–₹2.9L)",
    fresherPercent: 22,
    seniorSalary: "₹6L – ₹14L (estimate)",
    seniorPercent: 44,
    verified: "search",
    verifiedNote:
      "Carried over from the Equilibrium page: Payscale India 2026 entry-level QC Chemist avg base ≈₹1,87,352. Senior range is an estimate.",
    details: {
      dayToDay: ["Prepare standard solutions and dilutions", "Run titrations, pH tests and HPLC", "Record data carefully for audits"],
      growthPath: ["Chemist", "Senior analyst", "QC head"],
      keySkills: ["Molarity and dilution", "Instrument handling", "Good lab practice", "Data integrity"],
    },
  },
  {
    id: "formulation",
    title: "Formulation Scientist — Injectables, Eye Drops and Oral Liquids",
    subtitle: "Designs liquid medicines so that they dissolve, stay stable and match the body's osmotic pressure",
    employers: ["Pharma manufacturers", "Contract development and manufacturing firms", "Research centres"],
    qualifications: ["M.Pharm Pharmaceutics", "M.Sc Chemistry", "PhD for senior R&D roles"],
    fresherSalary: "₹3L – ₹6L (estimate)",
    fresherPercent: 40,
    seniorSalary: "₹15L – ₹35L (estimate)",
    seniorPercent: 76,
    verified: "estimate",
    verifiedNote: "No pay figure for this role in India was found. Both ranges are estimates.",
    details: {
      dayToDay: ["Choose solvents and concentrations", "Adjust tonicity and pH", "Run stability and solubility tests"],
      growthPath: ["Research associate", "Team leader", "Head of formulation"],
      keySkills: ["Solubility and osmolarity", "Analytical methods", "Regulatory guidelines", "Lab notebooks and GMP"],
    },
  },
  {
    id: "dialysis-tech",
    title: "Dialysis Technician / Clinical Laboratory Scientist",
    subtitle: "Runs dialysis machines and lab tests, where solutes pass through membranes between blood and fluid",
    employers: ["Government and private hospitals", "Dialysis centres", "Diagnostic chains"],
    qualifications: ["Diploma / B.Sc in dialysis or medical lab technology", "B.Sc Biochemistry"],
    fresherSalary: "₹1.8L – ₹3.5L (estimate)",
    fresherPercent: 24,
    seniorSalary: "₹6L – ₹14L (estimate)",
    seniorPercent: 44,
    verified: "estimate",
    verifiedNote:
      "No pay figure for this role in India was found, so both ranges are estimates. The size of the national dialysis programme is on the Industries tab.",
    details: {
      dayToDay: ["Set up and monitor dialysis machines", "Prepare dialysis fluids to the right concentration", "Record patient data and machine checks"],
      growthPath: ["Technician", "Senior technologist", "Unit in-charge"],
      keySkills: ["Concentration and tonicity", "Machine handling", "Infection control", "Patient care"],
    },
  },
  {
    id: "coolant-chemist",
    title: "Formulation Chemist — Coolants, Paints and Cosmetics",
    subtitle: "Blends solvents and solutes to get the freezing point, boiling point and stability a product needs",
    employers: ["Specialty-chemical makers", "Automotive suppliers", "Paint and personal-care companies"],
    qualifications: ["B.Sc / M.Sc Chemistry", "B.Tech Chemical or Polymer"],
    fresherSalary: "₹2.5L – ₹5L (estimate)",
    fresherPercent: 34,
    seniorSalary: "₹10L – ₹25L (estimate)",
    seniorPercent: 62,
    verified: "estimate",
    verifiedNote: "No pay figure for this role in India was found. Both ranges are estimates.",
    details: {
      dayToDay: ["Mix and test trial blends", "Measure freezing point, viscosity and stability", "Scale a recipe to plant batches"],
      growthPath: ["Lab chemist", "Senior formulator", "R&D head"],
      keySkills: ["Colligative properties", "Solution preparation", "Analytical methods", "Documentation"],
    },
  },
  {
    id: "membrane-scientist",
    title: "Membrane / Separation Research Scientist (CSIR labs and industry)",
    subtitle: "Develops better membranes and separation methods for desalination, medicine and food",
    employers: ["CSIR laboratories", "IITs and IISERs", "Industrial R&D centres"],
    qualifications: ["PhD in Chemistry, Chemical Engineering or Materials", "CSIR-NET (JRF) / GATE route"],
    fresherSalary: "₹37,000/month (JRF) → ₹42,000/month (SRF) during PhD",
    fresherPercent: 40,
    seniorSalary: "Rises along fixed scientist grades or industry pay",
    seniorPercent: 78,
    verified: "public-scale",
    verifiedNote:
      "Carried over from the Periodic page: CSIR-HRDG circular, JRF ₹37,000/month rising to SRF ₹42,000/month. Pay after the PhD depends on the employer and was not searched.",
    details: {
      dayToDay: ["Make and test membranes", "Measure salt rejection and flow", "Publish and file patents"],
      growthPath: ["PhD scholar", "Postdoctoral fellow", "Scientist / professor"],
      keySkills: ["Osmosis and transport", "Polymer and surface chemistry", "Characterisation tools", "Scientific writing"],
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
    title: "US — Chemicals, food, pharma and water",
    entries: [
      {
        title: "Chemical Engineer",
        desc: "Designs separation and membrane units, choosing conditions that give the best yield and safety.",
        badges: ["Bachelor's degree typical", "F-1 OPT / H-1B routes"],
        salary: "$125,040 median (BLS, May 2025)",
        inrTag: "≈ ₹1.06Cr (rough, rate-dependent)",
        verified: "search",
        verifiedNote: "Carried over from the Thermodynamics and Equilibrium pages (BLS handbook via web-search summaries). Confirm on bls.gov.",
      },
      {
        title: "Chemist",
        desc: "Analyses and develops chemicals, foods and drugs, from quality control to research.",
        badges: ["Bachelor's degree for entry, often more for research", "F-1 OPT / H-1B routes"],
        salary: "$91,240 median (BLS, May 2025)",
        inrTag: "≈ ₹78L (rough, rate-dependent)",
        verified: "search",
        verifiedNote: "BLS Occupational Outlook Handbook, via web-search summaries (carried over from the Equilibrium page). Confirm on bls.gov.",
      },
      {
        title: "Food Scientist / Technologist",
        desc: "Develops and tests foods and beverages for safety, taste and shelf life.",
        badges: ["Bachelor's degree typical", "F-1 OPT / H-1B routes"],
        salary: "≈ $88,350 mean annual wage (BLS OEWS, May 2023; median ≈ $39.47/hour)",
        inrTag: "≈ ₹75L (rough, rate-dependent)",
        verified: "search",
        verifiedNote:
          "BLS Occupational Employment and Wage Statistics, May 2023, via web-search summary (≈14,100 jobs; 10th–90th hourly ≈$23.31–$65.11). It is a mean, not a median, and a newer release may exist. The handbook's wider group of agricultural and food scientists had a median of $78,770 in May 2024. Confirm on bls.gov.",
      },
    ],
  },
  {
    country: "Canada",
    flag: "🇨🇦",
    title: "Canada — Chemistry, water and process industries",
    entries: [
      {
        title: "Chemist",
        desc: "Works in laboratories for industry, government and universities, from analysis to product development.",
        badges: ["Degree in chemistry typical", "Work-permit / Express Entry routes"],
        salary: "C$38.46/hour national median (Job Bank)",
        inrTag: "Convert at the live CAD rate",
        verified: "search",
        verifiedNote:
          "Government of Canada Job Bank wage page for Chemists (national row, page dated Nov 2025, via web-search summary; low C$24.00, high C$65.93). Provincial medians differ (Alberta ≈ C$43.74, Ontario ≈ C$35.90 on an older page). Visa and licensing rules were not researched — check official sites.",
      },
      {
        title: "Chemical Engineer",
        desc: "Works in refining, mining chemicals, water and energy projects.",
        badges: ["Licensing: provincial engineering body", "Work-permit / Express Entry routes"],
        salary: "C$51.92/hour national median (Job Bank)",
        inrTag: "Convert at the live CAD rate",
        verified: "search",
        verifiedNote:
          "Carried over from the Equilibrium page: Government of Canada Job Bank wage page for Chemical Engineers (low C$27.45, high C$76.92). Provincial medians are lower.",
      },
    ],
  },
];

// ----------------------------------------------------------------------------
// 5. INDUSTRIES
// ----------------------------------------------------------------------------
export const INDUSTRIES = [
  {
    id: "water",
    title: "Drinking Water, Purification and Desalination",
    desc: "Reverse osmosis is the leading technology in desalination and purification, according to market-research summaries (their market-size estimates differ widely, so none is quoted here). Government reporting cites about 15 crore rural families with tap-water connections under the Jal Jeevan Mission by August 2024, about 78% of rural households (via web-search summary; confirm on the mission's site). Tamil Nadu runs large seawater RO plants at Minjur (100 MLD) and Nemmeli (150 MLD).",
    companies: ["State water boards", "Municipal bodies", "Water-treatment firms", "Industrial plants"],
  },
  {
    id: "food",
    title: "Food Processing and Beverages",
    desc: "Preservation, concentration, freezing and carbonation all use solution ideas. Processed food was about 20.4% of India's roughly $49.4 billion agricultural and processed-food exports in FY2024-25, and the registered sector employs about 2.23 million people (Ministry of Food Processing Industries release, via web-search summary). Market-size estimates vary by source and are not quoted.",
    companies: ["Food-processing companies", "Beverage makers", "Dairy and frozen-food firms", "Packaging firms"],
  },
  {
    id: "pharma",
    title: "Pharmaceuticals and Medical Fluids",
    desc: "Injectable and oral liquids are made with exact concentrations and the right osmotic pressure. India's pharma exports were about $30.5 billion (Economic Survey, as summarised by IBEF, for FY25), and India ranks third in the world by volume.",
    companies: ["Large pharma makers", "Bulk-drug makers", "Contract research and manufacturing firms"],
  },
  {
    id: "dialysis",
    title: "Healthcare and Dialysis",
    desc: "Dialysis is osmosis and diffusion across a membrane in a machine. Under the national dialysis programme, as of 31 Dec 2024 there were 1,575 centres with 10,850 haemodialysis machines across 748 districts (Government of India answer in Parliament, Feb 2025, via web-search summary).",
    companies: ["Government hospitals", "Private hospital groups", "Dialysis centres", "Diagnostic chains"],
  },
  {
    id: "coolants",
    title: "Automotive Coolants and Specialty Chemicals",
    desc: "Antifreeze lowers the freezing point and raises the boiling point of the coolant in a car engine, the same colligative effects as in your lesson. (No sector figures were searched.)",
    companies: ["Specialty-chemical makers", "Automotive suppliers", "Lubricant and fluid makers"],
  },
  {
    id: "chemicals",
    title: "Chemicals, Salt and Heavy Industry",
    desc: "Evaporation, crystallisation and solvent recovery shape how salts, fertilisers and dyes are made, using solubility and vapour-pressure data. (No sector figures were searched.)",
    companies: ["Chemical manufacturers", "Salt and marine-chemical producers", "Fertiliser complexes"],
  },
  {
    id: "diving",
    title: "Diving, Scuba and Underwater Work",
    desc: "Henry's law explains why divers use gas mixtures and slow ascents to avoid the bends. Commercial and sport diving depend on training and strict dive tables. (No sector figures were searched.)",
    companies: ["Diving schools", "Offshore services firms", "Naval and coast-guard services"],
  },
];

// ----------------------------------------------------------------------------
// 6. SKILLS EMPLOYERS WANT + FREE RESOURCES
// ----------------------------------------------------------------------------
export const SKILLS = [
  {
    id: "solution-prep",
    color: "#22d3ee",
    name: "Preparing and Diluting Solutions Accurately",
    why: "Every lab and plant starts with a solution made to an exact concentration. Mistakes at this step spoil every later result.",
    topics: ["Molarity", "Dilution M₁V₁ = M₂V₂", "Standard solutions", "Safe handling of acids"],
    priority: "High",
    percent: 92,
  },
  {
    id: "unit-conversion",
    color: "#fb923c",
    name: "Concentration Units and Calculations",
    why: "Reports mix % w/w, ppm, molarity and molality. Professionals move between them without losing track of units.",
    topics: ["% w/w and ppm", "Mole fraction", "Molarity ↔ molality", "Significant figures"],
    priority: "High",
    percent: 88,
  },
  {
    id: "membranes",
    color: "#a78bfa",
    name: "Membranes and Separation Ideas",
    why: "Water purification, dialysis, food concentration and drug delivery all use membranes and osmotic pressure.",
    topics: ["Osmosis", "Osmotic pressure π = CRT", "Reverse osmosis", "Distillation"],
    priority: "High",
    percent: 84,
  },
  {
    id: "water-quality",
    color: "#4ade80",
    name: "Water Quality Testing",
    why: "Salinity, hardness and dissolved gases decide whether water is safe to drink or use in a plant.",
    topics: ["TDS and conductivity", "Hardness and pH", "Dissolved oxygen (Henry's law)", "Sampling"],
    priority: "Medium",
    percent: 76,
  },
  {
    id: "lab-methods",
    color: "#fbbf24",
    name: "Analytical Lab Methods",
    why: "Titration, osmometry, refractometry and spectroscopy give the numbers behind every quality report.",
    topics: ["Titration", "Refractometer", "Colorimetry", "Error estimation"],
    priority: "Medium",
    percent: 74,
  },
  {
    id: "python-data",
    color: "#f87171",
    name: "Spreadsheets, Python and Plotting",
    why: "Plotting solubility curves, fitting a straight line for Henry's law or computing ΔTf for many samples is a good first project.",
    topics: ["Spreadsheets", "Python plotting", "Curve fitting", "Data tables"],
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
    name: "Concentration and Sugar and Salt Solutions simulations",
    provider: "PhET, University of Colorado (phet.colorado.edu)",
    type: "Simulation",
    desc: "Free. Add solute, change the volume and watch the concentration change; compare how sugar and salt dissolve.",
  },
  {
    name: "Chemical engineering and chemistry courses",
    provider: "NPTEL / SWAYAM (IIT-led)",
    type: "Video course",
    desc: "IIT faculty courses on physical chemistry and separation processes. Search the current catalogue at nptel.ac.in — run dates change, and certificate exams may carry a fee.",
  },
  {
    name: "Jal Jeevan Mission",
    provider: "Government of India (jaljeevanmission.gov.in)",
    type: "Reading",
    desc: "Read about India's drinking-water programme and look up the latest coverage figures, then think about which chemistry each purification step uses.",
  },
  {
    name: "A kitchen solutions test",
    provider: "You",
    type: "Project",
    desc: "Put plain water and salty water in identical cups in the freezer and compare when they freeze, or compare how fast sugar dissolves in cold and hot water. Write down what you see and explain it with this unit's ideas.",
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
