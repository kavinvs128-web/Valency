// ============================================================================
// ALKALI AND ALKALINE EARTH METALS (Class 11, Unit 5) — CAREER PAGE DATA
// ============================================================================
// VERIFICATION KEY — every object below carries a `verified` field:
//   "search"       = taken from a web search in the 12 Dec 2026 research pass
//                    (or carried over from the earlier passes on the Hydrogen /
//                    Periodic Classification pages). Names a source.
//   "public-scale" = a fixed, published government pay scale or fellowship
//                    (7th CPC level / CSIR), not a market estimate.
//   "estimate"     = NOT independently verified. General knowledge or weak
//                    secondary sources. Treat as a placeholder and re-check
//                    before presenting to students as fact.
// All Indian figures are annual CTC / base pay in INR unless marked otherwise.
// "%" fields are 0–100 values for the progress-bar UI — a rough relative
// indicator, NOT an official statistic. USD→INR conversions are rough.
//
// Search tools returned summaries, not the pages themselves, so every "search"
// note says or implies "confirm on the source".
//
// HONEST GAPS: no pay figures specific to chlor-alkali, soda-ash or potash work
// in India; no ceramic-engineer figure from Payscale; senior pay is estimated
// throughout. Exam dates are shared with the Periodic page (same EXAMS list).
// ============================================================================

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
      "Carried over from the Nov 2026 pass on the Periodic Classification page: Payscale India entry-level Chemist avg base ≈₹2,39,284 (10th–90th percentile ₹1.27L–₹5.13L). Other sites show higher figures on different methods. Read it as a range, not a promise.",
    whyBlurb:
      "This is the home of s-block chemistry: group trends, ionic bonding, solubility of carbonates and sulphates, flame tests and the analysis of hard water all appear in the inorganic and analytical papers.",
    details: {
      topColleges: ["Miranda House (DU)", "St. Stephen's (DU)", "Presidency University Kolkata", "Loyola College Chennai", "Fergusson College Pune"],
      careerExits: ["Quality-control / analytical chemist", "M.Sc Chemistry (IIT JAM / CUET-PG)", "Lab technician / research assistant", "Teaching (B.Ed / NET)"],
      keySubjects: ["Inorganic Chemistry (s-block)", "Analytical Chemistry", "Physical Chemistry", "Environmental Chemistry"],
      furtherStudy: ["M.Sc Chemistry", "Integrated PhD", "CSIR-NET (JRF)"],
    },
  },
  {
    id: "btech-chemical",
    title: "B.Tech Chemical Engineering",
    subtitle: "4 yrs · IITs, NITs, ICT Mumbai, BITS Pilani, state engineering colleges",
    entranceExams: ["JEE Main + Advanced", "State engineering CETs", "BITSAT"],
    duration: "4 years",
    salary: "₹3L – ₹6L (fresher base) — Payscale entry-level Chemical Engineer avg ≈₹4.4L (10th–90th ₹1.8L–₹10L)",
    salaryPercent: 48,
    verified: "search",
    verifiedNote:
      "Carried over from the Nov 2026 pass on the Periodic page: Payscale India entry-level Chemical Engineer avg base ≈₹4,35,553. Campus placements at top IITs sit well above this base-pay survey figure — check each institute's placement report.",
    whyBlurb:
      "The chlor-alkali process, the Solvay process for washing soda, lime kilns and cement are all chemical-engineering plants. The brine electrolysis in this lesson is the first page of that story.",
    details: {
      topColleges: ["IIT Bombay", "IIT Madras", "IIT Kanpur", "ICT Mumbai", "NIT Trichy"],
      careerExits: ["Process engineer (chlor-alkali, soda ash)", "Fertiliser and salt-chemical plants", "Water treatment", "M.Tech / MS / MBA"],
      keySubjects: ["Chemical Reaction Engineering", "Electrochemical Engineering", "Mass & Heat Transfer", "Process Safety"],
      furtherStudy: ["M.Tech (GATE)", "MS/PhD abroad", "MBA (CAT)", "PSU recruitment via GATE"],
    },
  },
  {
    id: "btech-ceramic",
    title: "B.Tech Ceramic Engineering",
    subtitle: "4 yrs · IIT (BHU) Varanasi (JEE Advanced), NIT Rourkela (JEE Main) and a few state colleges",
    entranceExams: ["JEE Main + Advanced", "State engineering CETs"],
    duration: "4 years",
    salary: "₹1.5L – ₹4.4L (fresher, estimate) — ambitionbox ceramic engineer start ≈₹1.5L; Payscale entry-level Materials Engineer ≈₹4.4L",
    salaryPercent: 36,
    verified: "estimate",
    verifiedNote:
      "Weak data. No Payscale page for entry-level ceramic engineers was found; AmbitionBox (crowd-sourced) reports a starting average near ₹1.5L, while the adjacent Payscale Materials Engineer title is about ₹4.4L. Institute placements can differ a lot from both — check placement reports.",
    whyBlurb:
      "Cement, glass, lime, plaster and magnesia furnace linings are ceramic materials made from s-block compounds. This branch studies how to make them stronger and more heat-resistant.",
    details: {
      topColleges: ["IIT (BHU) Varanasi", "NIT Rourkela", "State ceramic-technology colleges (check current intake)"],
      careerExits: ["Cement, glass and refractory industry", "Quality-control engineer", "Advanced-ceramics R&D", "M.Tech / MS in materials"],
      keySubjects: ["Ceramic Processing", "Glass and Cement Technology", "Refractories", "Materials Characterisation"],
      furtherStudy: ["M.Tech Ceramic / Materials (GATE)", "MS/PhD abroad", "PSU recruitment via GATE"],
    },
  },
  {
    id: "bsc-agriculture",
    title: "B.Sc Agriculture",
    subtitle: "4 yrs · State agricultural universities and ICAR institutes",
    entranceExams: ["CUET-UG (ICAR quota)", "State agriculture entrance / merit"],
    duration: "4 years",
    salary: "₹2L – ₹4L (fresher) — Payscale: agriculture specialist entry ≈₹3.0L, early-career agronomist ≈₹3.8L–₹4.0L",
    salaryPercent: 34,
    verified: "search",
    verifiedNote:
      "Payscale India (2026) shows entry-level Agriculture Specialist avg ≈₹2,97,476 and early-career Agronomist pages near ₹3.8L–₹4.0L (skill-specific). AmbitionBox shows a lower starting figure near ₹1.9L. Admission routes differ between states — check your state's agricultural university.",
    whyBlurb:
      "Potassium, magnesium and calcium are plant nutrients. Potash fertiliser, liming acidic soil and the magnesium at the centre of chlorophyll are everyday topics in soil science.",
    details: {
      topColleges: ["Tamil Nadu Agricultural University", "Punjab Agricultural University", "IARI New Delhi (mainly PG)", "Your state agricultural university"],
      careerExits: ["Soil-testing laboratory", "Fertiliser company agronomist", "Agriculture officer (state exams)", "M.Sc Soil Science"],
      keySubjects: ["Soil Science", "Agronomy", "Plant Nutrition", "Agricultural Chemistry"],
      furtherStudy: ["M.Sc Soil Science / Agronomy", "PhD", "Agri-business MBA"],
    },
  },
  {
    id: "bsc-mlt",
    title: "B.Sc Medical Laboratory Technology",
    subtitle: "3-4 yrs · Medical colleges, paramedical institutes and universities",
    entranceExams: ["State paramedical admission", "University test / merit"],
    duration: "3 years + internship (varies)",
    salary: "₹2L – ₹3L (fresher) — Payscale entry-level lab technician ≈₹2.3L, lab technologist ≈₹3.0L",
    salaryPercent: 30,
    verified: "search",
    verifiedNote:
      "Payscale India: entry-level Medical Laboratory Technician avg ≈₹2,33,492 (2026); entry-level Medical/Clinical Laboratory Technologist avg ≈₹3,00,000 (2025 page). Course length and admission rules differ by state.",
    whyBlurb:
      "A routine blood report lists sodium, potassium and calcium. Lab technologists measure these ions, because too much or too little affects the heart, nerves and muscles.",
    details: {
      topColleges: ["Government medical colleges (paramedical courses)", "CMC Vellore", "AIIMS (allied health courses)"],
      careerExits: ["Hospital and diagnostic labs", "Blood-bank technician", "Lab-instrument application specialist", "M.Sc MLT"],
      keySubjects: ["Clinical Biochemistry", "Haematology", "Microbiology", "Lab Quality Control"],
      furtherStudy: ["M.Sc MLT / Biochemistry", "Quality management courses"],
    },
  },
  {
    id: "bs-ms-iiser",
    title: "BS-MS Dual Degree (IISER / NISER)",
    subtitle: "5 yrs · IISER Pune, Mohali, Kolkata, Bhopal, Thiruvananthapuram · NISER Bhubaneswar",
    entranceExams: ["IISER Aptitude Test (IAT)", "NEST (NISER / UM-DAE CEBS)", "JEE Advanced (alternate route)"],
    duration: "5 years",
    salary: "Stipend rather than salary: DST INSPIRE-SHE ₹80,000/yr (top 1% in Class 12 boards, plus alternate routes)",
    salaryPercent: 55,
    verified: "search",
    verifiedNote:
      "Carried over from the Periodic page: DST pages cite INSPIRE-SHE at ₹80,000/yr for the top 1% of Class 12 board scorers (and some alternate routes). Check online-inspire.gov.in, iiseradmission.in and nestexam.in for current terms and dates.",
    whyBlurb:
      "The research route: ion channels in cells, sodium-ion battery materials and new inorganic compounds are all active research areas built on s-block chemistry.",
    details: {
      topColleges: ["IISER Pune", "IISER Mohali", "IISER Kolkata", "NISER Bhubaneswar", "IISER Thiruvananthapuram"],
      careerExits: ["PhD in India or abroad", "Battery-materials research", "Bio-inorganic chemistry research", "Data-science and tech roles"],
      keySubjects: ["Inorganic Chemistry", "Solid-State Chemistry", "Biochemistry", "Mathematical Methods"],
      furtherStudy: ["PhD (IISc, IISERs, abroad)", "CSIR-NET (JRF)", "Industry R&D"],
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
        title: "M.Sc Chemistry (Inorganic / Analytical)",
        desc: "2-year postgraduate degree that takes metal chemistry into depth: coordination compounds (like chlorophyll), solubility, crystal structures and instrumental analysis.",
        badges: ["IIT JAM (Chemistry)", "CUET-PG"],
        salary: "Direct-job pay ≈ ₹3L – ₹7L (estimate)",
        tag: "Research-track",
        verified: "estimate",
        verifiedNote:
          "Salary NOT independently verified. Exam details are on the Exams tab (shared with the Periodic page); read the official JAM brochure at jam.iitkgp.ac.in.",
      },
      {
        title: "M.Sc Biochemistry",
        desc: "Studies how sodium, potassium, magnesium and calcium work in nerves, muscles, enzymes and bone.",
        badges: ["CUET-PG", "University tests"],
        salary: "≈ ₹3L – ₹6L (estimate)",
        tag: "Health-track",
        verified: "estimate",
        verifiedNote: "NOT independently searched. Treat as a placeholder range.",
      },
      {
        title: "M.Tech Chemical / Ceramic / Materials",
        desc: "Specialises into electrochemical processes, cement and glass technology, refractories, or battery materials.",
        badges: ["GATE (CH / XE / MT)"],
        salary: "₹5L – ₹12L (estimate); GATE-qualified PSU entry can be higher",
        tag: "Industry-track",
        verified: "estimate",
        verifiedNote:
          "NOT independently searched — general knowledge of M.Tech-level pay bands. Programme names differ between institutes.",
        details: {
          topColleges: ["IIT Bombay", "IIT Madras", "IIT (BHU) Varanasi", "NIT Rourkela"],
          careerExits: ["Plant process engineer", "Cement / glass R&D", "Battery-materials engineer"],
          keySubjects: ["Electrochemical Engineering", "Materials Processing", "Phase Equilibria", "Process Safety"],
          furtherStudy: ["PhD", "MS abroad"],
        },
      },
    ],
  },
  {
    group: "PhD",
    steps: [
      {
        title: "PhD in Chemistry / Chemical Engineering / Materials Science",
        desc: "4–6 years of original research: sodium-ion battery materials, membranes for chlor-alkali cells and desalination, recovering potash and magnesium from sea bittern.",
        badges: ["CSIR-NET (JRF)", "GATE", "Institute entrance tests"],
        salary: "₹37,000/month fellowship → ₹42,000/month as SRF",
        tag: "Deep research",
        verified: "public-scale",
        verifiedNote:
          "CSIR-HRDG circular (carried over from the Periodic page): JRF ₹37,000/month rising to SRF ₹42,000/month plus annual contingency and HRA. CSIR-CSMCRI in Bhavnagar is a CSIR lab that works on salt, marine chemicals and membranes.",
      },
    ],
  },
  {
    group: "International",
    steps: [
      {
        title: "MS / PhD Abroad (Chemistry, Chemical or Materials Engineering)",
        desc: "Research groups in the US, Germany, the UK, Japan and Australia work on batteries, functional materials and sustainable mineral processing.",
        badges: ["GRE (often optional)", "IELTS/TOEFL"],
        salary: "US median pay: chemical engineer $125,040 · materials engineer $112,860 · chemist $91,240 (BLS data, May 2025)",
        tag: "Global track",
        verified: "search",
        verifiedNote:
          "Via web-search summaries: chemical engineer and chemist medians from the U.S. Bureau of Labor Statistics (carried over from the Hydrogen page); the materials-engineer May 2025 figure is from O*NET citing BLS, while the BLS handbook page still showed $108,310 (May 2024). Confirm on bls.gov.",
      },
    ],
  },
  {
    group: "MBA / Non-traditional",
    steps: [
      {
        title: "Technical sales, quality management, environment & safety, science communication",
        desc: "Cement, fertiliser and chemical companies also hire people who can explain products, run quality systems and manage environmental compliance.",
        badges: ["CAT/MAT (MBA)", "Institute-specific"],
        salary: "₹6L – ₹18L+ (estimate)",
        tag: "Pivot",
        verified: "estimate",
        verifiedNote: "NOT independently searched. Treat as a placeholder range; check live job postings before quoting pay.",
      },
    ],
  },
];

// ----------------------------------------------------------------------------
// 3. JOBS — INDIA
// ----------------------------------------------------------------------------
export const JOBS_INDIA = [
  {
    id: "chloralkali-engineer",
    title: "Process Engineer — Chlor-alkali & Soda Ash",
    subtitle: "Runs brine purification, electrolysis cells and soda-ash units — NaOH, Cl₂, H₂ and Na₂CO₃",
    employers: ["Gujarat Alkalies (GACL)", "DCM Shriram", "Grasim", "Tata Chemicals", "GHCL", "Nirma"],
    qualifications: ["B.Tech Chemical", "Diploma Chemical Engg", "M.Tech Chemical"],
    fresherSalary: "₹3L – ₹6L (estimate; Payscale chemical engineer entry ≈₹4.4L)",
    fresherPercent: 46,
    seniorSalary: "₹12L – ₹30L (10+ yrs, estimate)",
    seniorPercent: 70,
    verified: "estimate",
    verifiedNote:
      "No pay figure specific to chlor-alkali or soda-ash work was found. The fresher range is anchored on the general Payscale chemical-engineer average; the senior range is not verified. Which companies are hiring right now was not checked.",
    details: {
      dayToDay: ["Watch cell voltage, temperature and brine purity", "Handle chlorine and caustic soda safely", "Improve energy use per tonne"],
      growthPath: ["Shift engineer", "Process lead", "Plant head"],
      keySkills: ["Electrochemistry", "Process control", "Hazard analysis (HAZOP)", "Data handling"],
    },
  },
  {
    id: "cement-engineer",
    title: "Cement & Lime Plant Engineer / QC Chemist",
    subtitle: "Controls kilns and raw-mix chemistry: CaCO₃ → CaO, clinker, gypsum and setting time",
    employers: ["UltraTech", "Ramco Cements", "Heidelberg Cement India", "Wonder Cement", "Other cement makers"],
    qualifications: ["B.Tech Chemical / Ceramic / Mechanical", "B.Sc / M.Sc Chemistry", "Diploma"],
    fresherSalary: "₹1.8L – ₹6.8L (wide spread: QC chemist at the low end, engineer at the top)",
    fresherPercent: 38,
    seniorSalary: "₹10L – ₹28L (estimate)",
    seniorPercent: 64,
    verified: "search",
    verifiedNote:
      "Aggregator figures, which disagree a lot: AmbitionBox shows QC chemists at UltraTech ₹1.8L–₹5.6L (1–5 yrs) and Ramco ₹3.5L–₹4.2L (0–2 yrs); Salary.com puts entry-level cement engineer near ₹6.8L (April 2025). Senior range is an estimate.",
    details: {
      dayToDay: ["Test limestone, clinker and cement samples", "Control kiln temperature and raw-mix ratio", "Check setting time and strength"],
      growthPath: ["Chemist / graduate engineer", "Section head", "Plant technical manager"],
      keySkills: ["Analytical chemistry", "Process control", "Quality systems", "Plant safety"],
    },
  },
  {
    id: "agronomist",
    title: "Agronomist / Soil & Fertiliser Specialist",
    subtitle: "Tests soil and advises farmers on potash, magnesium and lime",
    employers: ["IFFCO", "Indian Potash Ltd", "Coromandel", "State agriculture departments", "Soil-testing labs"],
    qualifications: ["B.Sc Agriculture", "M.Sc Soil Science / Agronomy"],
    fresherSalary: "₹1.9L – ₹4L (AmbitionBox start ≈₹1.9L; Payscale early-career ≈₹3.8L–₹4.0L)",
    fresherPercent: 32,
    seniorSalary: "₹8L – ₹18L (estimate)",
    seniorPercent: 56,
    verified: "search",
    verifiedNote:
      "Payscale India (2026) early-career Agronomist pages show averages near ₹3.8L–₹4.0L; AmbitionBox (updated March 2025) shows a starting average near ₹1.9L. Senior range is an estimate. Government posts follow their own pay scales.",
    details: {
      dayToDay: ["Collect and test soil samples", "Recommend fertiliser doses", "Run field trials and farmer training"],
      growthPath: ["Field officer", "Area / crop manager", "Regional head of agronomy"],
      keySkills: ["Soil science", "Plant nutrition", "Local-language communication", "Field work"],
    },
  },
  {
    id: "med-lab-tech",
    title: "Medical Laboratory Technologist",
    subtitle: "Measures blood electrolytes (Na⁺, K⁺, Ca²⁺, Mg²⁺) and other tests",
    employers: ["Hospitals", "Diagnostic-lab chains", "Medical colleges", "Blood banks"],
    qualifications: ["B.Sc MLT", "DMLT"],
    fresherSalary: "₹2L – ₹3L (Payscale: technician ≈₹2.3L, technologist ≈₹3.0L)",
    fresherPercent: 28,
    seniorSalary: "₹5L – ₹10L (estimate)",
    seniorPercent: 45,
    verified: "search",
    verifiedNote:
      "Payscale India entry-level pages: Medical Laboratory Technician ≈₹2.33L (2026); Medical/Clinical Laboratory Technologist ≈₹3.0L (2025). Senior range is an estimate with no source.",
    details: {
      dayToDay: ["Run electrolyte analysers", "Calibrate instruments with standards", "Record and report results"],
      growthPath: ["Technologist", "Senior technologist", "Lab manager / quality lead"],
      keySkills: ["Accuracy", "Instrument handling", "Quality control (NABL)", "Biosafety"],
    },
  },
  {
    id: "analytical-water-chemist",
    title: "Analytical / Water-Quality Chemist",
    subtitle: "Measures hardness (Ca²⁺ and Mg²⁺), sodium and potassium in water, food and products",
    employers: ["NABL-accredited testing labs", "Water-treatment companies", "Pharma and food companies", "CSIR labs"],
    qualifications: ["B.Sc Chemistry", "M.Sc Analytical Chemistry"],
    fresherSalary: "₹1.9L – ₹3.5L (Payscale: QC chemist entry ≈₹1.9L, analytical chemist ≈₹2.0L–₹3.5L)",
    fresherPercent: 28,
    seniorSalary: "₹6L – ₹14L (8+ yrs, estimate)",
    seniorPercent: 58,
    verified: "search",
    verifiedNote:
      "Fresher range carried over from the Periodic page (Payscale India, 2026 pages). Senior range is an estimate with no source.",
    details: {
      dayToDay: ["Titrate hardness with EDTA", "Run flame photometry for Na and K", "Calibrate instruments and write reports"],
      growthPath: ["Chemist", "Senior chemist / lab lead", "Quality manager"],
      keySkills: ["Titration", "Flame photometry", "Documentation (NABL / ISO 17025)", "Safety"],
    },
  },
  {
    id: "csmcri-scientist",
    title: "Scientist — Salt & Marine Chemicals Research",
    subtitle: "Public research: better solar salt, potash and magnesium from sea water, desalination membranes",
    employers: ["CSIR-CSMCRI (Bhavnagar)", "Other CSIR labs", "Universities"],
    qualifications: ["M.Tech / PhD", "Recruitment notice + interview"],
    fresherSalary: "Pay Level 11 — basic ≈ ₹67,700/month for an entry Scientist (7th CPC)",
    fresherPercent: 66,
    seniorSalary: "Rises along the CSIR scientific ladder (fixed scales)",
    seniorPercent: 82,
    verified: "public-scale",
    verifiedNote:
      "The Level 11 figure is the standard 7th CPC starting basic for a CSIR Scientist post, from general knowledge — it was not checked against a current CSMCRI advertisement. Allowances are extra. Always read the official recruitment notice for eligibility and vacancies.",
    details: {
      dayToDay: ["Run experiments on brine and bittern", "Design and test membranes", "Publish papers and transfer technology to industry"],
      growthPath: ["Scientist", "Senior / Principal Scientist", "Head of division"],
      keySkills: ["Research methods", "Analytical chemistry", "Separation processes", "Scientific writing"],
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
    title: "US — Chemical, Materials, Lab and Soil careers",
    entries: [
      {
        title: "Chemical Engineer",
        desc: "Designs processes for chemicals, minerals, batteries, food and pharma.",
        badges: ["Bachelor's degree typical", "F-1 OPT / H-1B routes"],
        salary: "$125,040 median (BLS, May 2025)",
        inrTag: "≈ ₹1.06Cr (rough, rate-dependent)",
        verified: "search",
        verifiedNote: "BLS Occupational Outlook Handbook, via web-search summaries (carried over from the Hydrogen page). Confirm on bls.gov.",
      },
      {
        title: "Materials Engineer",
        desc: "Develops ceramics, glass, refractories, alloys and battery materials.",
        badges: ["Bachelor's degree typical", "F-1 OPT / H-1B routes"],
        salary: "$112,860 median (May 2025)",
        inrTag: "≈ ₹96L (rough, rate-dependent)",
        verified: "search",
        verifiedNote: "O*NET national wage table citing BLS 2025 data. The BLS handbook page still showed $108,310 (May 2024). Confirm on bls.gov.",
      },
      {
        title: "Soil and Plant Scientist",
        desc: "Studies soil fertility and crop nutrition. A bachelor's degree is the usual entry requirement.",
        badges: ["Bachelor's degree typical"],
        salary: "$71,410 median (BLS)",
        inrTag: "≈ ₹61L (rough, rate-dependent)",
        verified: "search",
        verifiedNote: "BLS table of STEM occupations (published 2026), via web-search summary; the reference year of this line was not stated. Confirm on bls.gov.",
      },
      {
        title: "Clinical Laboratory Technologist",
        desc: "Performs blood and body-fluid tests, including electrolytes. US states and employers may require certification.",
        badges: ["Bachelor's degree typical", "Certification / licence may apply"],
        salary: "$61,890 median (BLS, May 2024)",
        inrTag: "≈ ₹53L (rough, rate-dependent)",
        verified: "search",
        verifiedNote: "BLS Occupational Outlook Handbook (May 2024 figure; technologists and technicians combined). Licensing for foreign-trained applicants was not researched.",
      },
    ],
  },
  {
    country: "Canada",
    flag: "🇨🇦",
    title: "Canada — Potash and mineral processing",
    entries: [
      {
        title: "Chemical / Process Engineer (Saskatchewan)",
        desc: "Saskatchewan is a major potash-mining region, and India buys much of its potash from Canada. Engineers run the plants that turn ore into potassium chloride.",
        badges: ["Licensing: provincial engineering body", "Work-permit / Express Entry routes"],
        salary: "C$45.63/hour median (Saskatoon–Biggar region, Job Bank)",
        inrTag: "Convert at the live CAD rate",
        verified: "search",
        verifiedNote:
          "Government of Canada Job Bank summary for chemical engineers; the page showed no update date and the figure is not potash-specific. Visa and licensing rules were not researched — check official Canadian sites.",
      },
    ],
  },
];

// ----------------------------------------------------------------------------
// 5. INDUSTRIES
// ----------------------------------------------------------------------------
export const INDUSTRIES = [
  {
    id: "chlor-alkali",
    title: "Chlor-alkali",
    desc: "Electrolysis of brine gives sodium hydroxide, chlorine and hydrogen. One industry source puts India's caustic soda capacity near 6.7 million tonnes a year, much of it in Gujarat, and capacity is growing faster than demand (Argus). A new 220,000-tonne plant was commissioned for Kutch Chemical at Padana, Gujarat, in 2026.",
    companies: ["Gujarat Alkalies", "DCM Shriram", "Grasim", "Reliance", "Kutch Chemical"],
  },
  {
    id: "soda-ash-glass",
    title: "Soda Ash, Glass & Detergents",
    desc: "Washing soda (sodium carbonate) goes into glass and cleaning powders. India's soda ash capacity was about 4.65 million tonnes a year in FY2026, with announced additions that could take it to about 6.8 million by FY2030. Tata Chemicals' Mithapur plant passed 1 million tonnes of output in FY2025–26 (company release).",
    companies: ["Tata Chemicals", "GHCL", "Nirma"],
  },
  {
    id: "cement-construction",
    title: "Cement, Lime & Construction",
    desc: "Limestone, quicklime, slaked lime and gypsum are the calcium chemistry of building. India produced about 453 million tonnes of cement in FY25 (IBEF), and UltraTech reported 200 million tonnes of domestic capacity in April 2026 (S&P Global).",
    companies: ["UltraTech", "Ambuja / ACC", "Shree Cement", "Ramco"],
  },
  {
    id: "potash-fertilisers",
    title: "Fertilisers & Potash",
    desc: "Potassium is one of the three main plant nutrients. India imports essentially all of its muriate of potash (ICRIER, 2024-25), mainly from Canada, Russia, Belarus and Jordan — so finding Indian sources is a real research problem.",
    companies: ["Indian Potash Ltd", "IFFCO", "Coromandel"],
  },
  {
    id: "salt-water",
    title: "Salt, Marine Chemicals & Water Treatment",
    desc: "Sea water and brine give common salt, and the left-over bittern holds magnesium and potassium. CSIR-CSMCRI in Bhavnagar researches salt, marine chemicals and desalination membranes. (No sector figures were searched.)",
    companies: ["Salt producers", "CSIR-CSMCRI (research)", "Water-treatment companies"],
  },
  {
    id: "sodium-batteries",
    title: "Sodium-ion Batteries (emerging)",
    desc: "Sodium is far more plentiful than lithium. Reliance bought the UK sodium-ion company Faradion, and a Pune start-up, Rechargion, has built its own cells. Large-scale Indian production had not been confirmed in the search, so treat this as a growing field rather than a big employer today.",
    companies: ["Reliance (Faradion)", "Rechargion", "Battery research labs"],
  },
  {
    id: "health-pharma",
    title: "Healthcare & Pharmaceuticals",
    desc: "Oral rehydration salts, antacids such as Mg(OH)₂, Epsom salt, calcium supplements and plaster of Paris casts all come from s-block compounds. (No sector figures were searched.)",
    companies: ["Pharma companies", "Hospitals", "Diagnostic labs"],
  },
];

// ----------------------------------------------------------------------------
// 6. SKILLS EMPLOYERS WANT + FREE RESOURCES
// ----------------------------------------------------------------------------
export const SKILLS = [
  {
    id: "equations-stoichiometry",
    color: "#22d3ee",
    name: "Balancing Equations & Stoichiometry",
    why: "Lime kilns, brine cells and soda-ash units are all mole calculations at large scale: how much product comes from each tonne of raw material.",
    topics: ["Balancing equations", "Mole-to-mass conversion", "Limiting reagent", "Percentage yield"],
    priority: "High",
    percent: 92,
  },
  {
    id: "safety-hazards",
    color: "#f87171",
    name: "Chemical Safety",
    why: "Caustic soda burns skin and eyes, chlorine is toxic, and sodium and potassium react violently with water. Safe handling is expected in every one of these workplaces.",
    topics: ["SDS / hazard labels", "Corrosives and reactive metals", "Protective equipment", "Emergency response"],
    priority: "High",
    percent: 90,
  },
  {
    id: "lab-analysis",
    color: "#fbbf24",
    name: "Lab Analysis",
    why: "Flame tests, flame photometry and EDTA titration are how Na, K, Ca and Mg are measured in water, soil, blood and cement.",
    topics: ["Flame test and photometry", "EDTA titration", "Calibration and error", "Lab records"],
    priority: "High",
    percent: 84,
  },
  {
    id: "electrochemistry",
    color: "#a78bfa",
    name: "Electrochemistry",
    why: "Sodium is made by electrolysing molten salt, caustic soda by electrolysing brine, and new sodium-ion batteries are electrochemical cells.",
    topics: ["Electrolysis", "Oxidation and reduction", "Electrode reactions", "Battery basics"],
    priority: "Medium",
    percent: 74,
  },
  {
    id: "python-data",
    color: "#4ade80",
    name: "Spreadsheets, Python & Data",
    why: "Plants and labs log data all day. Plotting ionisation enthalpy or solubility down Group 2 is a good first project.",
    topics: ["Spreadsheets", "Python plotting", "Reading open datasets", "Reporting"],
    priority: "Medium",
    percent: 64,
  },
];

export const FREE_RESOURCES = [
  {
    name: "Your State Board Class 11 Chemistry textbook",
    provider: "State textbook corporation",
    type: "Textbook",
    desc: "Use it as the main reference for this unit. Several sources report that NCERT's rationalised Class 11 book no longer includes the s-Block chapter, so older NCERT editions are only extra reading.",
  },
  {
    name: "Interactive Periodic Table — Groups 1 and 2",
    provider: "Royal Society of Chemistry (periodic-table.rsc.org)",
    type: "Interactive reference",
    desc: "Free data, uses and history for every s-block element, with trends you can compare.",
  },
  {
    name: "Chemistry video courses",
    provider: "NPTEL / SWAYAM (IIT-led)",
    type: "Video course",
    desc: "IIT faculty courses on inorganic and industrial chemistry. Search the current catalogue at nptel.ac.in — run dates change, and certificate exams may carry a fee.",
  },
  {
    name: "Salt and marine-chemical research",
    provider: "CSIR-CSMCRI (csmcri.res.in)",
    type: "Research institute",
    desc: "A good place to see what scientists actually do with sea water, salt and membranes.",
  },
  {
    name: "Lab or plant visits and internships",
    provider: "Local testing labs, cement or chemical plants, soil-testing labs, diagnostic labs",
    type: "Internship",
    desc: "Even a short visit shows how this chemistry is used. Ask your school to arrange an industrial visit.",
  },
];

// Entrance exams are the same as on the Periodic Classification page, so that
// list is reused instead of copied — one place to update when dates change.
export { EXAMS } from "./periodicCareerData";
