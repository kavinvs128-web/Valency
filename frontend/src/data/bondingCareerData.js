// ============================================================================
// CHEMICAL BONDING (Class 11, Unit 10) — CAREER PAGE DATA
// ============================================================================
// VERIFICATION KEY — every object below carries a `verified` field:
//   "search"       = taken from a web search in the 20 Dec 2026 research pass
//                    (or carried over from the earlier passes on the Periodic /
//                    Thermodynamics / Equilibrium / Solutions pages, which say so).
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
// HONEST GAPS: Payscale has no India page for "computational chemist",
// "medicinal chemist" or "polymer chemist", so those pay ranges are estimates
// or thin secondary figures; the Payscale early-career Materials Scientist
// page showed inconsistent chart labels, so treat the exact range loosely; no
// pay figure was found for semiconductor-materials or battery-materials
// roles in India; the semiconductor and battery programme figures are
// approval/award figures, NOT proof that plants are running; college lists and
// intake were not checked institute by institute; only the US and Canada were
// researched for jobs abroad.
// ============================================================================

import { EXAMS as SHARED_EXAMS } from "./periodicCareerData";

// ----------------------------------------------------------------------------
// 1. UNDERGRADUATE COURSES
// ----------------------------------------------------------------------------
export const UG_COURSES = [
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
      "Bonding is the core of inorganic and physical chemistry: orbitals, hybridisation, molecular shapes and spectroscopy all grow from this unit.",
    details: {
      topColleges: ["Miranda House (DU)", "St. Stephen's (DU)", "Presidency University Kolkata", "Loyola College Chennai", "Fergusson College Pune"],
      careerExits: ["Analytical / QC chemist", "Research assistant", "M.Sc Chemistry (IIT JAM / CUET-PG)", "Teaching (B.Ed / NET)"],
      keySubjects: ["Inorganic Chemistry", "Physical Chemistry", "Spectroscopy", "Organic Chemistry"],
      furtherStudy: ["M.Sc Chemistry", "Integrated PhD", "CSIR-NET (JRF)"],
    },
  },
  {
    id: "bs-ms-iiser",
    title: "BS-MS Dual Degree (IISER / NISER)",
    subtitle: "5 yrs · IISER Pune, Mohali, Kolkata, Bhopal, Thiruvananthapuram · NISER Bhubaneswar",
    entranceExams: ["IISER Aptitude Test (IAT)", "NEST (NISER / UM-DAE CEBS)", "JEE Advanced / KVPY-route (alternate)"],
    duration: "5 years",
    salary: "Stipend rather than salary: DST INSPIRE-SHE ₹80,000/yr (top 1% in Class 12 boards, plus alternate routes)",
    salaryPercent: 55,
    verified: "search",
    verifiedNote:
      "Carried over from the Oct 2026 research pass (Quantum page). DST pages and Indian scholarship portals consistently cite INSPIRE-SHE at ₹80,000/yr for natural/basic sciences, for the top 1% of Class 12 board scorers (and some alternate routes); the cash vs. mentorship split varies by source and year, so check online-inspire.gov.in for current terms. IAT 2026 was held on June 7, 2026 and NEST 2026 on June 6, 2026. The 2027 cycle dates were NOT searched — confirm on iiseradmission.in and nestexam.in.",
    whyBlurb:
      "The most research-heavy way to study this unit: courses on bonding, molecular orbital theory and spectroscopy lead straight into research projects on new molecules and materials.",
    details: {
      topColleges: ["IISER Pune", "IISER Mohali", "IISER Kolkata", "NISER Bhubaneswar", "IISER Thiruvananthapuram"],
      careerExits: ["PhD in India or abroad", "Research scientist", "Materials / catalysis research", "Data science and tech roles"],
      keySubjects: ["Chemical Bonding & Spectroscopy", "Quantum Chemistry", "Solid-State Chemistry", "Mathematical Methods"],
      furtherStudy: ["PhD (IISc, IISERs, abroad)", "CSIR-NET (JRF)", "Industry R&D"],
    },
  },
  {
    id: "btech-materials",
    title: "B.Tech Metallurgical and Materials Engineering / Materials Science",
    subtitle: "4 yrs · Offered at several IITs and NITs under names such as Metallurgical & Materials Engineering or Materials Science",
    entranceExams: ["JEE Main + Advanced", "State engineering CETs"],
    duration: "4 years",
    salary: "≈ ₹3L – ₹7L (fresher, estimate) — no Payscale page for fresher materials engineers was checked",
    salaryPercent: 44,
    verified: "estimate",
    verifiedNote:
      "NOT independently searched for fresher pay. Branch names, intake and placements differ a lot between institutes, so read each institute's placement report. The Payscale figure found for research-level Materials Scientists is on the Jobs — India tab.",
    whyBlurb:
      "Why steel is strong, why silicon is a semiconductor and why ceramics are hard all come from the type of bonding between atoms: metallic, covalent network or ionic. This course turns that idea into new materials.",
    details: {
      topColleges: ["IIT Bombay", "IIT Madras", "IIT Kanpur", "IIT Kharagpur", "NIT Trichy — check current intake at each institute"],
      careerExits: ["Materials and process engineer", "Semiconductor and electronics materials", "Steel, ceramics and polymers", "M.Tech / MS / MBA"],
      keySubjects: ["Structure of Materials", "Thermodynamics of Materials", "Mechanical Behaviour", "Materials Characterisation"],
      furtherStudy: ["M.Tech (GATE)", "MS/PhD abroad", "MBA (CAT)"],
    },
  },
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
      "Plants make polymers, fertilisers, drugs and battery chemicals. Engineers choose conditions by thinking about which bonds form and break and how much energy that costs.",
    details: {
      topColleges: ["IIT Bombay", "IIT Madras", "ICT Mumbai", "NIT Trichy", "A.C. Tech, Anna University"],
      careerExits: ["Process engineer", "Polymer and specialty chemicals", "Pharma and battery plants", "M.Tech / MS / MBA"],
      keySubjects: ["Chemical Engineering Thermodynamics", "Reaction Engineering", "Mass Transfer", "Process Control"],
      furtherStudy: ["M.Tech (GATE)", "MS/PhD abroad", "MBA (CAT)", "PSU recruitment via GATE"],
    },
  },
  {
    id: "bpharm",
    title: "B.Pharm (Pharmacy)",
    subtitle: "4 yrs · Pharmacy colleges and universities across India (state-level admissions)",
    entranceExams: ["State pharmacy CETs", "BITSAT (for BITS)", "University entrance tests"],
    duration: "4 years",
    salary: "≈ ₹2L – ₹4L (fresher, estimate) — no Payscale page for B.Pharm freshers was checked",
    salaryPercent: 32,
    verified: "estimate",
    verifiedNote:
      "NOT independently searched. Routes differ by state and institute (some need Physics–Chemistry–Maths or Biology at Class 12), so read each college's current admission notice.",
    whyBlurb:
      "A drug works because its shape and polarity fit a target in the body. Medicinal chemistry in a pharmacy degree builds directly on shapes, polarity and hybridisation.",
    details: {
      topColleges: ["ICT Mumbai", "BITS Pilani", "Jamia Hamdard", "Manipal College of Pharmaceutical Sciences", "Check current intake at each institute"],
      careerExits: ["Quality control / quality assurance", "Formulation and production", "Regulatory affairs", "M.Pharm (GPAT) or MBA"],
      keySubjects: ["Medicinal Chemistry", "Pharmaceutical Analysis", "Pharmaceutics", "Pharmacology"],
      furtherStudy: ["M.Pharm (GPAT)", "MS/PhD abroad", "Pharmacist licence (state pharmacy council)"],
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
        title: "M.Sc Chemistry (Inorganic / Physical / Computational specialisations)",
        desc: "Goes deep into molecular orbital theory, group theory, spectroscopy and quantum chemistry.",
        badges: ["IIT JAM (Chemistry)", "CUET-PG"],
        salary: "Direct-job pay ≈ ₹3L – ₹7L (estimate)",
        tag: "Research-track",
        verified: "estimate",
        verifiedNote: "Salary NOT independently verified. Exam details are on the Exams tab.",
      },
      {
        title: "M.Tech Materials Science / Nanotechnology / Metallurgical Engineering",
        desc: "Studies how bonding and structure decide strength, conductivity and stability, with lab and design projects.",
        badges: ["GATE (check the current paper list)", "Institute entrance tests"],
        salary: "₹6L – ₹14L (estimate)",
        tag: "Materials-track",
        verified: "estimate",
        verifiedNote: "NOT independently searched. Programme names, GATE papers and placements differ widely between institutes.",
      },
      {
        title: "M.Tech Chemical Engineering (polymers, catalysis, energy storage)",
        desc: "Applies reaction and bonding knowledge to plants for polymers, catalysts and batteries.",
        badges: ["GATE (Chemical Engineering)"],
        salary: "₹6L – ₹12L (estimate)",
        tag: "Specialist-track",
        verified: "estimate",
        verifiedNote: "NOT independently searched. Check each institute's specialisations and placement reports.",
      },
      {
        title: "M.Pharm (Medicinal Chemistry / Pharmaceutics)",
        desc: "Designs and tests new drug molecules and the ways they are delivered.",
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
        title: "PhD in Chemistry / Materials Science / Chemical Engineering",
        desc: "4–6 years of original research: new catalysts, battery materials, semiconductors, drug molecules or computer models of bonding.",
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
        title: "MS / PhD Abroad (Materials Science, Chemistry, Chemical Engineering or Computational Chemistry)",
        desc: "Research groups worldwide work on battery chemistry, chip materials, catalysts and quantum-chemistry software.",
        badges: ["GRE (often optional)", "IELTS/TOEFL"],
        salary: "US median pay: materials scientist $117,790 · chemical engineer $125,040 · chemist $91,240 (BLS, May 2025)",
        tag: "Global track",
        verified: "search",
        verifiedNote:
          "Via web-search summaries of the U.S. Bureau of Labor Statistics (materials scientist figure from the 20 Dec 2026 pass; the other two carried over from earlier pages). Confirm on bls.gov.",
      },
    ],
  },
  {
    group: "Certification / Non-traditional",
    steps: [
      {
        title: "Computational chemistry and data-skills short courses",
        desc: "Short courses in Python, molecular modelling and data analysis. Useful for chemistry graduates moving towards computational drug design and materials discovery.",
        badges: ["Any science degree", "Online, self-paced options exist"],
        salary: "No Indian pay figure found",
        tag: "Skills track",
        verified: "estimate",
        verifiedNote:
          "NOT researched. Course names, providers and fees change, so check the current catalogue of recognised providers (for example NPTEL / SWAYAM) before choosing one.",
      },
    ],
  },
];

// ----------------------------------------------------------------------------
// 3. JOBS — INDIA
// ----------------------------------------------------------------------------
export const JOBS_INDIA = [
  {
    id: "materials-scientist",
    title: "Materials Scientist / R&D Scientist (advanced materials)",
    subtitle: "Develops new metals, ceramics, polymers and coatings, linking the type of bonding to the properties a product needs",
    employers: ["CSIR laboratories", "IITs and research institutes", "Industrial R&D centres", "Steel, auto and electronics makers"],
    qualifications: ["M.Tech / M.Sc Materials or Chemistry", "PhD for senior research roles"],
    fresherSalary: "≈ ₹8.3L average (Payscale early-career Materials Scientist; base ≈₹7L–₹10L)",
    fresherPercent: 66,
    seniorSalary: "≈ ₹12L average, all levels (Payscale; base range ≈₹10L–₹20L)",
    seniorPercent: 76,
    verified: "search",
    verifiedNote:
      "Payscale India (2026) Materials Scientist: early-career avg base ≈₹8,31,674; all-levels avg ≈₹12,00,000 (Bangalore ≈₹11.75L). The early-career page had inconsistent chart labels, so treat the exact range loosely. A second site (Talentup) showed ≈₹12.5L for all levels. Self-reported, no sample sizes shown; confirm on payscale.com.",
    details: {
      dayToDay: ["Make and test new material samples", "Study structure with XRD and electron microscopes", "Link bonding and structure to strength or conductivity", "Write reports and file patents"],
      growthPath: ["Research associate", "Scientist", "Principal scientist / R&D head"],
      keySkills: ["Bonding and crystal structure", "Characterisation tools", "Data analysis", "Scientific writing"],
    },
  },
  {
    id: "semiconductor-materials",
    title: "Semiconductor and Electronic-Materials Process Engineer",
    subtitle: "Works with silicon, compound semiconductors and the chemicals used to etch and coat chips, in India's new chip plants",
    employers: ["Tata Electronics", "Micron (Sanand)", "CG Power–Renesas–Stars (Sanand)", "Equipment and materials suppliers"],
    qualifications: ["B.Tech Materials / Chemical / Electronics", "M.Tech or M.Sc for process R&D"],
    fresherSalary: "₹4L – ₹8L (estimate)",
    fresherPercent: 52,
    seniorSalary: "₹15L – ₹35L (estimate)",
    seniorPercent: 78,
    verified: "estimate",
    verifiedNote:
      "No pay figure for this role in India was found, so both ranges are estimates. The plant approvals are on the Industries tab; approvals are not the same as plants running.",
    details: {
      dayToDay: ["Run and tune deposition and etching steps", "Check film purity and thickness", "Track defects and improve yield"],
      growthPath: ["Process engineer", "Senior engineer", "Module or fab manager"],
      keySkills: ["Covalent and ionic solids", "Clean-room discipline", "Statistics and yield analysis", "Safe handling of gases and acids"],
    },
  },
  {
    id: "battery-scientist",
    title: "Battery and Energy-Storage Materials Scientist",
    subtitle: "Develops and tests electrode and electrolyte materials, where ions and bonding decide how much charge a cell stores",
    employers: ["Battery-cell makers", "EV makers", "CSIR labs (for example CECRI)", "IITs and research institutes"],
    qualifications: ["M.Sc / M.Tech Chemistry or Materials", "PhD for research roles"],
    fresherSalary: "₹4L – ₹9L (estimate)",
    fresherPercent: 54,
    seniorSalary: "₹15L – ₹35L (estimate)",
    seniorPercent: 78,
    verified: "estimate",
    verifiedNote:
      "No pay figure for this role in India was found, so both ranges are estimates. The national battery programme is on the Industries tab.",
    details: {
      dayToDay: ["Mix and coat electrode materials", "Assemble and cycle test cells", "Study why capacity fades"],
      growthPath: ["Research associate", "Scientist", "Head of cell development"],
      keySkills: ["Ionic and covalent solids", "Electrochemistry", "Characterisation", "Lab safety with reactive materials"],
    },
  },
  {
    id: "pharma-process-chemist",
    title: "Process Development / Medicinal Chemist (pharma and fine chemicals)",
    subtitle: "Designs and scales up reactions that make drug molecules, reasoning about shape, polarity and bond formation",
    employers: ["Pharma manufacturers", "Contract research and manufacturing firms", "Fine-chemical companies"],
    qualifications: ["M.Sc Organic / Medicinal Chemistry", "M.Pharm", "PhD for discovery roles"],
    fresherSalary: "≈ ₹4.5L average (Payscale Process Development Chemist, all levels; middle half ≈₹3.1L–₹5.1L)",
    fresherPercent: 44,
    seniorSalary: "₹12L – ₹30L (estimate)",
    seniorPercent: 70,
    verified: "search",
    verifiedNote:
      "Payscale India (2025 page) Process Development Chemist avg ≈₹4,50,000, middle half of base ≈₹3.14L–₹5.14L. It is not split by experience level, so it is a rough guide to early pay. There is no Payscale page for 'medicinal chemist' in India. Senior range is an estimate.",
    details: {
      dayToDay: ["Plan and run multi-step syntheses", "Improve yield and purity", "Hand over methods to plant teams", "Keep GMP records"],
      growthPath: ["Chemist", "Senior scientist", "Head of process development"],
      keySkills: ["Organic reactions and mechanisms", "Spectroscopy (NMR, IR, MS)", "Purification methods", "Good lab practice"],
    },
  },
  {
    id: "computational-chemist",
    title: "Computational Chemist / Molecular Modelling Scientist",
    subtitle: "Uses software to predict shapes, charges and energies of molecules before anyone makes them in the lab",
    employers: ["Pharma and biotech R&D", "Contract research firms", "Materials and chemicals R&D", "IITs and research institutes"],
    qualifications: ["M.Sc / M.Tech Chemistry", "PhD for most modelling roles", "Python and programming skills"],
    fresherSalary: "No reliable India pay page found; ₹5L – ₹12L (estimate)",
    fresherPercent: 52,
    seniorSalary: "₹20L – ₹45L (estimate)",
    seniorPercent: 84,
    verified: "estimate",
    verifiedNote:
      "Payscale has no India page for this title. The nearest benchmark, a general Chemist at ≈₹3L, understates it, and a Jooble page for computational chemistry (≈₹2.1L) rests on very little data, so neither is used. Both ranges are estimates.",
    details: {
      dayToDay: ["Build and run molecular models", "Compare predicted and measured data", "Screen thousands of molecules by computer", "Present results to lab chemists"],
      growthPath: ["Research associate", "Computational scientist", "Modelling group lead"],
      keySkills: ["Molecular orbital theory", "Python and data handling", "Quantum chemistry software", "Clear communication with experimentalists"],
    },
  },
  {
    id: "polymer-chemist",
    title: "Polymer and Specialty-Chemicals R&D Chemist",
    subtitle: "Designs plastics, adhesives, coatings and fibres by choosing the bonds and chain structures that give the right properties",
    employers: ["Specialty-chemical makers", "Paint and coatings firms", "Plastics and packaging companies", "Automotive suppliers"],
    qualifications: ["M.Sc Chemistry / Polymer Science", "B.Tech Chemical or Polymer", "PhD for senior R&D"],
    fresherSalary: "≈ ₹4.7L average (Jooble 'polymer chemistry', range ≈₹2.5L–₹6.8L; thin data)",
    fresherPercent: 46,
    seniorSalary: "₹12L – ₹28L (estimate)",
    seniorPercent: 66,
    verified: "estimate",
    verifiedNote:
      "No Payscale page for polymer chemists in India was found. The fresher figure is from Jooble, an aggregator with an unclear sample, so it is flagged as an estimate. Senior range is an estimate.",
    details: {
      dayToDay: ["Synthesise and test polymer samples", "Measure strength, flexibility and heat resistance", "Scale a formula to plant batches"],
      growthPath: ["Lab chemist", "Senior formulator", "R&D head"],
      keySkills: ["Covalent bonding and chain structure", "Polymer testing", "Spectroscopy", "Documentation"],
    },
  },
  {
    id: "analytical-scientist",
    title: "Analytical Scientist — Spectroscopy and Structure (IR, NMR, UV-Vis, XRD)",
    subtitle: "Identifies and checks molecules by how bonds absorb light and how crystals scatter X-rays",
    employers: ["Testing laboratories", "Pharma and chemical companies", "Instrument makers", "Research institutes"],
    qualifications: ["B.Sc / M.Sc Chemistry", "B.Pharm", "Instrument-specific training"],
    fresherSalary: "≈ ₹3.5L average (Payscale entry-level Analytical Chemist, 2026)",
    fresherPercent: 36,
    seniorSalary: "₹8L – ₹18L (estimate)",
    seniorPercent: 56,
    verified: "search",
    verifiedNote:
      "Payscale India (2026) entry-level Analytical Chemist avg base ≈₹3,50,000 (a nearby early-career page clusters around ₹2L–₹3.4L depending on skills). Self-reported; confirm on payscale.com. Senior range is an estimate.",
    details: {
      dayToDay: ["Run IR, UV-Vis and HPLC samples", "Interpret spectra to confirm a structure", "Keep calibration and audit records"],
      growthPath: ["Analyst", "Senior analyst", "Lab head"],
      keySkills: ["Bond vibrations and absorption", "Instrument handling", "Data integrity", "Method validation"],
    },
  },
  {
    id: "csir-scientist",
    title: "Research Scientist in CSIR labs, IITs and IISERs (chemistry and materials)",
    subtitle: "Does fundamental and applied research on new molecules, catalysts and materials",
    employers: ["CSIR laboratories", "IITs and IISERs", "IISc", "National research institutes"],
    qualifications: ["PhD in Chemistry, Materials or Chemical Engineering", "CSIR-NET (JRF) / GATE route"],
    fresherSalary: "₹37,000/month (JRF) → ₹42,000/month (SRF) during PhD",
    fresherPercent: 40,
    seniorSalary: "Rises along fixed scientist grades or industry pay",
    seniorPercent: 78,
    verified: "public-scale",
    verifiedNote:
      "Carried over from the Periodic page: CSIR-HRDG circular, JRF ₹37,000/month rising to SRF ₹42,000/month. Pay after the PhD depends on the employer and was not searched.",
    details: {
      dayToDay: ["Design and run experiments", "Analyse data and model results", "Publish papers and guide students"],
      growthPath: ["PhD scholar", "Postdoctoral fellow", "Scientist / professor"],
      keySkills: ["Bonding and quantum chemistry", "Characterisation tools", "Research design", "Scientific writing"],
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
    title: "US — Materials, chemicals, pharma and electronics",
    entries: [
      {
        title: "Materials Scientist",
        desc: "Studies the structure and properties of materials and develops new ones for batteries, chips, aircraft and medicine.",
        badges: ["Master's or PhD common", "F-1 OPT / H-1B routes"],
        salary: "$117,790 median (BLS, May 2025)",
        inrTag: "≈ ₹1.0Cr (rough, rate-dependent)",
        verified: "search",
        verifiedNote:
          "BLS Occupational Outlook Handbook and the matching BLS/O*NET wage data, via web-search summary: median $117,790 for materials scientists in May 2025 (10th–90th percentile about $66,820–$197,290). The handbook's combined 'chemists and materials scientists' group has a lower median (about $95,060), which is a different measure. Confirm on bls.gov.",
      },
      {
        title: "Chemical Engineer",
        desc: "Designs plants for polymers, fuels, drugs and battery chemicals, choosing conditions for safety and yield.",
        badges: ["Bachelor's degree typical", "F-1 OPT / H-1B routes"],
        salary: "$125,040 median (BLS, May 2025)",
        inrTag: "≈ ₹1.06Cr (rough, rate-dependent)",
        verified: "search",
        verifiedNote: "Carried over from the Thermodynamics, Equilibrium and Solutions pages (BLS handbook via web-search summaries). Confirm on bls.gov.",
      },
      {
        title: "Chemist",
        desc: "Analyses and develops chemicals and drugs, from quality control to research.",
        badges: ["Bachelor's degree for entry, often more for research", "F-1 OPT / H-1B routes"],
        salary: "$91,240 median (BLS, May 2025)",
        inrTag: "≈ ₹78L (rough, rate-dependent)",
        verified: "search",
        verifiedNote: "BLS Occupational Outlook Handbook, via web-search summaries (carried over from the Equilibrium and Solutions pages). Confirm on bls.gov.",
      },
    ],
  },
  {
    country: "Canada",
    flag: "🇨🇦",
    title: "Canada — Chemistry, materials and process industries",
    entries: [
      {
        title: "Chemist",
        desc: "Works in laboratories for industry, government and universities, from analysis to product development.",
        badges: ["Degree in chemistry typical", "Work-permit / Express Entry routes"],
        salary: "C$38.46/hour national median (Job Bank)",
        inrTag: "Convert at the live CAD rate",
        verified: "search",
        verifiedNote:
          "Carried over from the Solutions page: Government of Canada Job Bank wage page for Chemists (national row, page dated Nov 2025, via web-search summary; low C$24.00, high C$65.93). Provincial medians differ. Visa and licensing rules were not researched — check official sites.",
      },
      {
        title: "Chemical Engineer",
        desc: "Works in refining, mining chemicals, water and energy projects.",
        badges: ["Licensing: provincial engineering body", "Work-permit / Express Entry routes"],
        salary: "C$51.92/hour national median (Job Bank)",
        inrTag: "Convert at the live CAD rate",
        verified: "search",
        verifiedNote:
          "Carried over from the Equilibrium and Solutions pages: Government of Canada Job Bank wage page for Chemical Engineers (low C$27.45, high C$76.92). Provincial medians are lower.",
      },
    ],
  },
];

// ----------------------------------------------------------------------------
// 5. INDUSTRIES
// ----------------------------------------------------------------------------
export const INDUSTRIES = [
  {
    id: "semiconductors",
    title: "Semiconductors and Electronics",
    desc: "Chips depend on the bonding in silicon and compound semiconductors, and on ultra-pure chemicals. India's Cabinet approved three chip units in February 2024 with a combined investment of about ₹1.26 lakh crore: a Tata–PSMC fab in Dholera (₹91,000 crore), a Tata packaging unit in Morigaon, Assam (₹27,000 crore) and a CG Power–Renesas–Stars unit in Sanand (₹7,600 crore). Micron's Sanand unit was approved earlier, in June 2023 (via PIB and news summaries). These are approvals, not output figures; progress was not searched, so check the India Semiconductor Mission pages.",
    companies: ["Tata Electronics", "Micron", "CG Power–Renesas–Stars", "Chemical and gas suppliers"],
  },
  {
    id: "batteries",
    title: "Batteries, EVs and Clean Energy",
    desc: "Cell performance depends on the bonding and ion movement in electrode and electrolyte materials. The Cabinet approved a ₹18,100 crore PLI scheme for Advanced Chemistry Cell battery storage in May 2021, aiming at 50 GWh of manufacturing capacity (via PIB summary). A February 2025 PIB release said 40 GWh had been awarded to four firms, and a 2026 release listed about 1 GWh installed, so the real build-out is slower than the plan. Dates and figures come from search summaries and the original PIB pages should be checked.",
    companies: ["Cell manufacturers", "EV makers", "CSIR labs", "Materials and chemicals suppliers"],
  },
  {
    id: "pharma",
    title: "Pharmaceuticals and Drug Design",
    desc: "A drug must have the right shape and polarity to fit its target, and chemists use VSEPR ideas and hybridisation to reason about it. India's pharma exports were about $30.5 billion (Economic Survey, as summarised by IBEF, for FY25), and India ranks third in the world by volume (carried over from the Solutions page).",
    companies: ["Large pharma makers", "Bulk-drug makers", "Contract research and manufacturing firms", "Computer-aided drug-design firms"],
  },
  {
    id: "polymers",
    title: "Polymers, Plastics and Advanced Materials",
    desc: "Plastics, rubbers, fibres, adhesives and composites all depend on covalent chains and the weaker forces between them. Ceramics, glass and alloys depend on ionic, covalent-network and metallic bonding. (No sector figures were searched.)",
    companies: ["Plastics and packaging makers", "Paint and coatings firms", "Steel and alloy makers", "Ceramics and glass makers"],
  },
  {
    id: "catalysis",
    title: "Catalysts, Refining and Petrochemicals",
    desc: "Catalysts work by bonding reactants briefly to a surface so that old bonds break and new ones form more easily. They are used to refine fuels, make plastics and fertilisers, and clean exhaust gases. (No sector figures were searched.)",
    companies: ["Refiners", "Petrochemical makers", "Catalyst manufacturers", "Fertiliser complexes"],
  },
  {
    id: "magnets",
    title: "Magnets, MRI and Instruments",
    desc: "Oxygen is attracted to a magnet because of its two unpaired electrons in molecular orbital theory. The same ideas explain magnetic materials, MRI contrast agents and why spectroscopy can identify molecules by the way their bonds absorb light. (No sector figures were searched.)",
    companies: ["Instrument makers", "Hospitals and diagnostic chains", "Testing laboratories", "Magnet and electronics firms"],
  },
  {
    id: "salts-fertilisers",
    title: "Salts, Fertilisers and Heavy Chemicals",
    desc: "Large plants make salts such as sodium chloride and ammonium compounds. Lattice enthalpy and the strong attraction between ions govern how these ionic solids dissolve and crystallise. (No sector figures were searched.)",
    companies: ["Chemical manufacturers", "Salt and marine-chemical producers", "Fertiliser complexes"],
  },
];

// ----------------------------------------------------------------------------
// 6. SKILLS EMPLOYERS WANT + FREE RESOURCES
// ----------------------------------------------------------------------------
export const SKILLS = [
  {
    id: "structure-shape",
    color: "#22d3ee",
    name: "Reading Molecular Structure and Shape",
    why: "Drawing a Lewis structure, finding the shape and spotting polarity is the first step in explaining why a substance behaves as it does.",
    topics: ["Lewis structures", "Formal charge", "VSEPR shapes", "Dipole moment"],
    priority: "High",
    percent: 92,
  },
  {
    id: "spectroscopy",
    color: "#a78bfa",
    name: "Interpreting Spectra",
    why: "IR, NMR, UV-Vis and mass spectra are how labs confirm a molecule's structure, and they all trace back to bonds and orbitals.",
    topics: ["IR bond vibrations", "NMR basics", "UV-Vis and orbitals", "XRD patterns"],
    priority: "High",
    percent: 86,
  },
  {
    id: "orbitals-theory",
    color: "#fb923c",
    name: "Orbital Thinking: Hybridisation and MO Theory",
    why: "Researchers use orbital pictures to predict reactivity, colour, magnetism and conductivity.",
    topics: ["Hybridisation", "σ and π bonds", "MO diagrams", "Bond order"],
    priority: "High",
    percent: 82,
  },
  {
    id: "comp-modelling",
    color: "#4ade80",
    name: "Molecular Modelling and Python",
    why: "Free software lets students build molecules, optimise their geometry and plot orbitals, which is the doorway to computational chemistry and drug design.",
    topics: ["Python basics", "Molecule editors", "Geometry optimisation", "Plotting data"],
    priority: "Medium",
    percent: 76,
  },
  {
    id: "lab-synthesis",
    color: "#fbbf24",
    name: "Safe Lab Synthesis and Characterisation",
    why: "Making a compound, purifying it and proving what it is are the everyday tasks in pharma, polymer and materials labs.",
    topics: ["Reaction set-up", "Purification", "Melting point and TLC", "Lab safety"],
    priority: "Medium",
    percent: 74,
  },
  {
    id: "reading-writing",
    color: "#f87171",
    name: "Reading and Writing Scientific Papers",
    why: "Research teams run on reports and papers. Being able to read a methods section and write a clear summary is a skill employers check in interviews.",
    topics: ["Reading papers", "Lab notebooks", "Figures and tables", "Short reports"],
    priority: "Medium",
    percent: 66,
  },
];

export const FREE_RESOURCES = [
  {
    name: "Your State Board Class 11 Chemistry textbook",
    provider: "State textbook corporation",
    type: "Textbook",
    desc: "Use it as the main reference for this unit, and practise drawing Lewis structures and shapes for every molecule in the chapter.",
  },
  {
    name: "Molecule Shapes, Molecule Polarity and Build a Molecule simulations",
    provider: "PhET, University of Colorado (phet.colorado.edu)",
    type: "Simulation",
    desc: "Free. Add bonds and lone pairs and watch the shape change, then see how electronegativity decides polarity.",
  },
  {
    name: "Avogadro molecule editor",
    provider: "Open-source project (avogadro.cc)",
    type: "Software",
    desc: "Free. Build molecules, optimise their geometry and measure bond lengths and angles. Compare the numbers with the values in your lesson. Check the site for the current version.",
  },
  {
    name: "Materials Project",
    provider: "Lawrence Berkeley National Laboratory (materialsproject.org)",
    type: "Database",
    desc: "Free account. Look up crystal structures and computed properties of real materials, such as NaCl, diamond and silicon. Check the site for current terms.",
  },
  {
    name: "Chemistry and materials courses",
    provider: "NPTEL / SWAYAM (IIT-led)",
    type: "Video course",
    desc: "IIT faculty courses on inorganic chemistry, quantum chemistry and materials science. Search the current catalogue at nptel.ac.in — run dates change, and certificate exams may carry a fee.",
  },
  {
    name: "A ball-and-stick model kit project",
    provider: "You",
    type: "Project",
    desc: "Use toothpicks and clay balls (or a school model kit) to build CH₄, NH₃, H₂O, CO₂ and SF₆. Photograph each, name the shape and bond angle, and say whether the molecule is polar.",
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
