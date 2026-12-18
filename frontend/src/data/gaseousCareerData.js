// ============================================================================
// GASEOUS STATE (Class 11, Unit 6) — CAREER PAGE DATA
// ============================================================================
// VERIFICATION KEY — every object below carries a `verified` field:
//   "search"       = taken from a web search in the 13 Dec 2026 research pass
//                    (or carried over from the earlier passes on the Periodic /
//                    Alkali pages, which say so). Names a source.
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
// HONEST GAPS: no pay figures specific to industrial-gas, city-gas or LPG work
// in India; senior pay is estimated throughout; no IMD Scientist B advertisement
// was found. Exam dates are shared with the Periodic page (same EXAMS list).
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
      "Gas laws, kinetic theory and real gases are core physical chemistry. The same ideas return later in thermodynamics and chemical kinetics.",
    details: {
      topColleges: ["Miranda House (DU)", "St. Stephen's (DU)", "Presidency University Kolkata", "Loyola College Chennai", "Fergusson College Pune"],
      careerExits: ["Quality-control / analytical chemist", "Gas-analysis laboratory", "M.Sc Chemistry (IIT JAM / CUET-PG)", "Teaching (B.Ed / NET)"],
      keySubjects: ["Physical Chemistry (states of matter)", "Thermodynamics", "Chemical Kinetics", "Analytical Chemistry"],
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
      "Separating air into oxygen and nitrogen, liquefying gases and running high-pressure reactors all start from PV = nRT and its real-gas corrections.",
    details: {
      topColleges: ["IIT Bombay", "IIT Madras", "IIT Kanpur", "ICT Mumbai", "NIT Trichy"],
      careerExits: ["Process engineer (industrial gases)", "Oil, gas and petrochemical plants", "Gas pipeline and storage design", "M.Tech / MS / MBA"],
      keySubjects: ["Chemical Engineering Thermodynamics", "Fluid Mechanics", "Mass & Heat Transfer", "Process Safety"],
      furtherStudy: ["M.Tech (GATE)", "MS/PhD abroad", "MBA (CAT)", "PSU recruitment via GATE"],
    },
  },
  {
    id: "btech-mechanical",
    title: "B.Tech Mechanical Engineering (cooling and cryogenics)",
    subtitle: "4 yrs · IITs, NITs and state engineering colleges",
    entranceExams: ["JEE Main + Advanced", "State engineering CETs"],
    duration: "4 years",
    salary: "₹1.5L – ₹8L (fresher base, wide spread) — Payscale entry-level Mechanical Engineer avg ≈₹3.0L",
    salaryPercent: 36,
    verified: "search",
    verifiedNote:
      "Payscale India (2026) entry-level Mechanical Engineer avg base ≈₹3,03,575; the range shown is roughly its 10th–90th percentile. Top-institute placements can be far higher.",
    whyBlurb:
      "Refrigerators, air conditioners, compressors and engines all work by squeezing and expanding gases. Cryogenics, the science of very low temperatures, is how gases are stored as liquids.",
    details: {
      topColleges: ["IIT Madras", "IIT Bombay", "IIT Kharagpur", "NIT Trichy", "Your state engineering colleges"],
      careerExits: ["HVAC and refrigeration engineer", "Compressor and pipeline design", "Cryogenic equipment", "M.Tech Cryogenic / Thermal Engineering"],
      keySubjects: ["Engineering Thermodynamics", "Refrigeration and Air Conditioning", "Fluid Mechanics", "Heat Transfer"],
      furtherStudy: ["M.Tech (GATE)", "MS abroad", "PSU recruitment via GATE", "ISRO recruitment"],
    },
  },
  {
    id: "btech-petroleum",
    title: "B.Tech Petroleum Engineering",
    subtitle: "4 yrs · IIT (ISM) Dhanbad, RGIPT, PDEU and a few other colleges",
    entranceExams: ["JEE Main + Advanced", "University entrance tests"],
    duration: "4 years",
    salary: "Payscale entry-level avg ≈₹7.1L, but the median is only ≈₹2.2L — a few very high salaries pull the average up",
    salaryPercent: 55,
    verified: "search",
    verifiedNote:
      "Payscale India entry-level Petroleum Engineer: average ≈₹7,08,246, median ≈₹2.2L. The big gap means the average is not what a typical fresher earns. Check each college's placement report and current intake.",
    whyBlurb:
      "Natural gas is found, compressed, piped and liquefied using gas laws. Real-gas behaviour matters because pipelines run at high pressure.",
    details: {
      topColleges: ["IIT (ISM) Dhanbad", "Rajiv Gandhi Institute of Petroleum Technology", "Pandit Deendayal Energy University"],
      careerExits: ["Reservoir or production engineer", "Natural gas processing", "Pipeline operations", "M.Tech / MS"],
      keySubjects: ["Reservoir Engineering", "Natural Gas Engineering", "Fluid Flow", "Drilling and Production"],
      furtherStudy: ["M.Tech (GATE)", "MS abroad", "PSU recruitment via GATE"],
    },
  },
  {
    id: "bsc-physics-met",
    title: "B.Sc Physics (route to meteorology)",
    subtitle: "3-4 yrs · Universities and colleges across India",
    entranceExams: ["CUET-UG", "College-specific merit"],
    duration: "3 years (4 with Honours/research add-on under NEP)",
    salary: "Government route: IMD Scientific Assistant, Pay Level 6 — basic ≈ ₹35,400/month (7th CPC)",
    salaryPercent: 40,
    verified: "public-scale",
    verifiedNote:
      "IMD's recruitment rules place Scientific Assistant at Level 6 (2020 version); newer 2025 rules and a proposal to move it to Level 7 were also mentioned. The ₹35,400 figure is the standard Level 6 starting basic. Read the current IMD advertisement for eligibility.",
    whyBlurb:
      "The atmosphere is a huge mixture of gases. Pressure, temperature and volume changes drive wind, clouds and rain — and weather balloons expand as they rise.",
    details: {
      topColleges: ["Delhi University colleges", "Presidency University Kolkata", "Cochin University (atmospheric sciences, mainly PG)"],
      careerExits: ["IMD (government recruitment)", "M.Sc Atmospheric Science / Meteorology", "Environment and climate research"],
      keySubjects: ["Thermal Physics", "Kinetic Theory", "Fluid Dynamics", "Mathematical Methods"],
      furtherStudy: ["M.Sc Atmospheric Science / Physics", "M.Tech Atmospheric Science (GATE)", "PhD"],
    },
  },
  {
    id: "bsc-anaesthesia",
    title: "B.Sc Anaesthesia / Operation Theatre Technology",
    subtitle: "3-4 yrs · Medical colleges and paramedical institutes",
    entranceExams: ["State paramedical admission", "University test / merit"],
    duration: "3 years + internship (varies)",
    salary: "≈ ₹3L (fresher) — Payscale entry-level anaesthesia technician avg ≈₹3.0L, median lower",
    salaryPercent: 32,
    verified: "search",
    verifiedNote:
      "Payscale India (2026) entry-level Anesthesia Technician: average ≈₹3,02,524, median ≈₹1.5L–₹3.0L depending on the page. The data looks thin, so treat it as a rough benchmark. Course names and admission rules differ by state.",
    whyBlurb:
      "Oxygen and anaesthetic gases are supplied from cylinders at controlled pressure and flow. Technologists check the cylinders, gauges and mixtures.",
    details: {
      topColleges: ["Government medical colleges (paramedical courses)", "CMC Vellore", "AIIMS (allied health courses)"],
      careerExits: ["Anaesthesia technologist", "Intensive-care and respiratory support", "Medical-equipment application specialist"],
      keySubjects: ["Anatomy and Physiology", "Medical Gases", "Anaesthesia Equipment", "Patient Safety"],
      furtherStudy: ["M.Sc Anaesthesia Technology", "Hospital administration"],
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
        title: "M.Tech Cryogenic Engineering",
        desc: "Liquefying gases, storing liquid oxygen, nitrogen and hydrogen, and designing very-low-temperature equipment. IIT Kharagpur has a dedicated Cryogenic Engineering Centre.",
        badges: ["GATE", "IIT Kharagpur"],
        salary: "₹5L – ₹12L (estimate)",
        tag: "Specialist-track",
        verified: "estimate",
        verifiedNote:
          "Admission through GATE was confirmed from third-party listings; check iitkgp.ac.in for current eligibility. The salary range is NOT verified.",
        details: {
          topColleges: ["IIT Kharagpur (Cryogenic Engineering Centre)"],
          careerExits: ["Industrial-gas companies", "Space and cryogenic-engine work", "Cryogenic tank manufacturers"],
          keySubjects: ["Cryogenics", "Gas Liquefaction", "Vacuum Technology", "Heat Transfer"],
          furtherStudy: ["PhD", "MS abroad"],
        },
      },
      {
        title: "M.Sc / M.Tech Atmospheric Science",
        desc: "Studies how air masses, pressure and temperature create weather and climate, and how to model and forecast them.",
        badges: ["CUET-PG", "GATE", "University tests"],
        salary: "₹4L – ₹9L (estimate)",
        tag: "Climate-track",
        verified: "estimate",
        verifiedNote: "NOT independently searched. Programme names and entry tests differ between institutes.",
      },
      {
        title: "M.Sc Chemistry (Physical)",
        desc: "Goes deep into kinetic theory, thermodynamics, equations of state and reaction kinetics in the gas phase.",
        badges: ["IIT JAM (Chemistry)", "CUET-PG"],
        salary: "Direct-job pay ≈ ₹3L – ₹7L (estimate)",
        tag: "Research-track",
        verified: "estimate",
        verifiedNote:
          "Salary NOT independently verified. Exam details are on the Exams tab (shared with the Periodic page); read the official JAM brochure.",
      },
    ],
  },
  {
    group: "PhD",
    steps: [
      {
        title: "PhD in Chemistry / Chemical or Mechanical Engineering / Atmospheric Science",
        desc: "4–6 years of original research: capturing carbon dioxide, membranes that separate gases, hydrogen storage, and air-quality and climate studies.",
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
        title: "MS / PhD Abroad (Chemical, Mechanical or Atmospheric Science)",
        desc: "Research groups worldwide work on carbon capture, hydrogen, gas separation and climate modelling.",
        badges: ["GRE (often optional)", "IELTS/TOEFL"],
        salary: "US median pay: chemical engineer $125,040 · mechanical engineer $104,110 (BLS, May 2025)",
        tag: "Global track",
        verified: "search",
        verifiedNote:
          "Via web-search summaries of the U.S. Bureau of Labor Statistics: the chemical-engineer figure is carried over from the Alkali page; the mechanical-engineer May 2025 figure is from the BLS handbook. Confirm on bls.gov.",
      },
    ],
  },
  {
    group: "MBA / Non-traditional",
    steps: [
      {
        title: "Gas-plant safety, technical sales, operations management",
        desc: "Gas companies need people who can manage cylinder and plant safety, explain products and run supply networks.",
        badges: ["Safety diploma", "CAT/MAT (MBA)"],
        salary: "Entry safety officer ≈ ₹2.4L – ₹2.8L (Payscale city pages)",
        tag: "Pivot",
        verified: "search",
        verifiedNote:
          "Payscale India entry-level Safety Officer: Hyderabad ≈₹2.4L, Chennai ≈₹2.5L, Bangalore ≈₹2.8L. These are not specific to gas plants. MBA pay was not searched.",
      },
    ],
  },
];

// ----------------------------------------------------------------------------
// 3. JOBS — INDIA
// ----------------------------------------------------------------------------
export const JOBS_INDIA = [
  {
    id: "industrial-gas-engineer",
    title: "Process Engineer — Industrial Gases",
    subtitle: "Runs air-separation plants that produce oxygen, nitrogen and argon",
    employers: ["INOX Air Products", "Linde India", "Air Liquide India", "Air Water India", "Ellenbarrie"],
    qualifications: ["B.Tech Chemical / Mechanical", "Diploma", "M.Tech Cryogenic"],
    fresherSalary: "₹3L – ₹6L (estimate; Payscale chemical engineer entry ≈₹4.4L)",
    fresherPercent: 46,
    seniorSalary: "₹12L – ₹28L (10+ yrs, estimate)",
    seniorPercent: 68,
    verified: "estimate",
    verifiedNote:
      "No pay figure specific to industrial-gas work was found. The fresher range is anchored on the general Payscale chemical-engineer average. Which companies are hiring right now was not checked.",
    details: {
      dayToDay: ["Watch temperatures, pressures and gas purity", "Fill and dispatch liquid tankers and cylinders", "Follow oxygen and cryogenic safety rules"],
      growthPath: ["Shift engineer", "Plant manager", "Regional operations head"],
      keySkills: ["Thermodynamics", "Process control", "Cryogenic safety", "Data handling"],
    },
  },
  {
    id: "city-gas-engineer",
    title: "City Gas Distribution Engineer (CNG / PNG)",
    subtitle: "Builds and runs gas pipelines to homes, industry and CNG stations",
    employers: ["Indraprastha Gas", "Mahanagar Gas", "Gujarat Gas", "Adani Total Gas", "Indian Oil"],
    qualifications: ["B.Tech Mechanical / Chemical / Petroleum", "Diploma"],
    fresherSalary: "₹2.5L – ₹5L (estimate; Payscale mechanical engineer entry ≈₹3.0L)",
    fresherPercent: 38,
    seniorSalary: "₹10L – ₹24L (estimate)",
    seniorPercent: 62,
    verified: "estimate",
    verifiedNote:
      "No pay figure specific to city gas was found. The fresher range is anchored on the general Payscale mechanical-engineer average; the senior range has no source.",
    details: {
      dayToDay: ["Monitor pipeline pressure and leaks", "Maintain compressors at CNG stations", "Plan new household connections"],
      growthPath: ["Field engineer", "Area manager", "Head of network operations"],
      keySkills: ["Gas flow and pressure", "Leak detection", "Safety standards", "Project planning"],
    },
  },
  {
    id: "lpg-natural-gas",
    title: "Oil & Gas Engineer (LPG, natural gas, LNG)",
    subtitle: "Processes, liquefies, stores and fills fuel gases",
    employers: ["Indian Oil", "HPCL", "BPCL", "ONGC", "GAIL", "Petronet LNG"],
    qualifications: ["B.Tech Petroleum / Chemical / Mechanical", "Recruitment often via GATE"],
    fresherSalary: "Wide spread: Payscale petroleum engineer entry avg ≈₹7.1L, median ≈₹2.2L",
    fresherPercent: 55,
    seniorSalary: "₹15L – ₹35L (estimate)",
    seniorPercent: 76,
    verified: "search",
    verifiedNote:
      "Payscale India entry-level Petroleum Engineer figures. PSU pay follows each company's own pay scales and was not searched; read the recruitment notice. Senior range is an estimate.",
    details: {
      dayToDay: ["Run processing and bottling units", "Check storage-tank pressure and temperature", "Manage hazardous-area safety"],
      growthPath: ["Graduate engineer", "Plant in-charge", "General manager"],
      keySkills: ["Real-gas behaviour", "Process safety", "Instrumentation", "Teamwork in shifts"],
    },
  },
  {
    id: "hvac-engineer",
    title: "HVAC & Refrigeration Engineer",
    subtitle: "Designs cooling and ventilation by compressing and expanding refrigerant gases",
    employers: ["Voltas", "Blue Star", "Daikin", "Carrier", "Building-services consultants"],
    qualifications: ["B.Tech Mechanical", "Diploma Mechanical / RAC"],
    fresherSalary: "₹1.8L – ₹2.8L (Payscale entry-level HVAC engineer pages)",
    fresherPercent: 26,
    seniorSalary: "₹8L – ₹18L (estimate)",
    seniorPercent: 52,
    verified: "search",
    verifiedNote:
      "Payscale India entry-level pages: HVAC Mechanical Engineer avg ≈₹2.1L (2026), HVAC Design Engineer ≈₹2.0L (2025), HVAC Engineer in Bangalore ≈₹2.75L (2026). Senior range is an estimate.",
    details: {
      dayToDay: ["Calculate cooling loads", "Select compressors and ducts", "Test and commission systems on site"],
      growthPath: ["Design / site engineer", "Project lead", "HVAC consultant"],
      keySkills: ["Thermodynamics", "AutoCAD / Revit", "Refrigerant handling", "Energy efficiency"],
    },
  },
  {
    id: "meteorologist",
    title: "Meteorologist (IMD)",
    subtitle: "Observes pressure, temperature and humidity and forecasts weather",
    employers: ["India Meteorological Department", "IITM Pune", "Research institutes"],
    qualifications: ["B.Sc / M.Sc Physics, Maths or Meteorology", "Government recruitment exam"],
    fresherSalary: "Pay Level 6 (Scientific Assistant, ≈ ₹35,400/month basic) or Level 10 (Scientist B, ≈ ₹56,100/month basic)",
    fresherPercent: 52,
    seniorSalary: "Rises through fixed government pay levels",
    seniorPercent: 74,
    verified: "public-scale",
    verifiedNote:
      "Standard 7th CPC starting basic for Levels 6 and 10; allowances are extra. The Level 10 entry for IMD Scientist B is from general knowledge — no current advertisement was found. Read the official IMD notice.",
    details: {
      dayToDay: ["Read instruments, radar and satellite data", "Release and track weather balloons", "Issue forecasts and warnings"],
      growthPath: ["Scientific Assistant / Scientist B", "Senior scientist", "Regional centre head"],
      keySkills: ["Physics of gases", "Data analysis", "Programming", "Clear communication"],
    },
  },
  {
    id: "isro-cryo",
    title: "ISRO Scientist / Engineer 'SC' (propulsion and cryogenics)",
    subtitle: "Rocket stages use liquid hydrogen and liquid oxygen, gases cooled into liquids",
    employers: ["ISRO centres (for example LPSC)"],
    qualifications: ["B.E / B.Tech (usually Mechanical for propulsion)", "ISRO recruitment test + interview"],
    fresherSalary: "Pay Level 10 — basic ≈ ₹56,100/month",
    fresherPercent: 62,
    seniorSalary: "Rises along ISRO's scientific grades (fixed scales)",
    seniorPercent: 84,
    verified: "public-scale",
    verifiedNote:
      "Level 10 starting basic of ₹56,100 matches the 2026 ISRO recruitment notices found in search. No advertisement specifically for cryogenic propulsion was found; check isro.gov.in.",
    details: {
      dayToDay: ["Design and test tanks, valves and engines", "Handle cryogenic propellants safely", "Analyse test data"],
      growthPath: ["Scientist/Engineer SC", "Section head", "Project director"],
      keySkills: ["Thermodynamics", "Fluid mechanics", "Testing", "Careful documentation"],
    },
  },
  {
    id: "anaesthesia-tech",
    title: "Anaesthesia Technologist",
    subtitle: "Prepares medical gas supplies and anaesthesia machines in operating theatres",
    employers: ["Hospitals", "Medical colleges", "Surgical centres"],
    qualifications: ["B.Sc Anaesthesia / OT Technology", "Diploma"],
    fresherSalary: "≈ ₹3L (Payscale entry-level average; median can be much lower)",
    fresherPercent: 32,
    seniorSalary: "₹5L – ₹9L (estimate)",
    seniorPercent: 44,
    verified: "search",
    verifiedNote:
      "Payscale India (2026) entry-level Anesthesia Technician avg ≈₹3,02,524; the sample looks thin. Senior range is an estimate with no source.",
    details: {
      dayToDay: ["Check cylinder pressure and gas pipelines", "Set up and test anaesthesia machines", "Assist the anaesthetist"],
      growthPath: ["Technologist", "Senior technologist", "OT supervisor"],
      keySkills: ["Gas cylinder handling", "Equipment checks", "Calm attention to detail", "Infection control"],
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
    title: "US — Engineering, weather and healthcare careers",
    entries: [
      {
        title: "Chemical Engineer",
        desc: "Designs processes, including gas production, separation and storage.",
        badges: ["Bachelor's degree typical", "F-1 OPT / H-1B routes"],
        salary: "$125,040 median (BLS, May 2025)",
        inrTag: "≈ ₹1.06Cr (rough, rate-dependent)",
        verified: "search",
        verifiedNote: "BLS Occupational Outlook Handbook, via web-search summaries (carried over from the Alkali page). Confirm on bls.gov.",
      },
      {
        title: "Mechanical Engineer",
        desc: "Works on engines, compressors, cooling systems and pressure equipment.",
        badges: ["Bachelor's degree typical", "F-1 OPT / H-1B routes"],
        salary: "$104,110 median (BLS, May 2025)",
        inrTag: "≈ ₹88L (rough, rate-dependent)",
        verified: "search",
        verifiedNote: "BLS Occupational Outlook Handbook, via web-search summary. Confirm on bls.gov.",
      },
      {
        title: "Atmospheric Scientist / Meteorologist",
        desc: "Forecasts weather and studies climate. This is a small field with slow projected growth (about 1% for 2024–34).",
        badges: ["Bachelor's degree typical"],
        salary: "$97,450 median (BLS, May 2024)",
        inrTag: "≈ ₹83L (rough, rate-dependent)",
        verified: "search",
        verifiedNote: "BLS Occupational Outlook Handbook (May 2024 figure), via web-search summary. Confirm on bls.gov.",
      },
      {
        title: "Respiratory Therapist",
        desc: "Manages oxygen therapy and ventilators for patients with breathing problems. A US licence is needed in most states.",
        badges: ["Associate's degree or higher", "State licence"],
        salary: "$80,450 median (BLS, May 2024)",
        inrTag: "≈ ₹68L (rough, rate-dependent)",
        verified: "search",
        verifiedNote:
          "BLS Occupational Outlook Handbook (May 2024). The licence remark is general knowledge; rules for foreign-trained applicants were not researched.",
      },
    ],
  },
  {
    country: "Canada",
    flag: "🇨🇦",
    title: "Canada — Natural gas and engineering",
    entries: [
      {
        title: "Mechanical Engineer",
        desc: "British Columbia is developing liquefied natural gas (LNG) projects, which need compression and cooling expertise.",
        badges: ["Licensing: provincial engineering body", "Work-permit / Express Entry routes"],
        salary: "C$46.41/hour national median (Job Bank); British Columbia C$43.27",
        inrTag: "Convert at the live CAD rate",
        verified: "search",
        verifiedNote:
          "Government of Canada Job Bank wage pages (table updated December 2024). The figure is for all mechanical engineers, not only gas work. Visa and licensing rules were not researched — check official Canadian sites.",
      },
    ],
  },
];

// ----------------------------------------------------------------------------
// 5. INDUSTRIES
// ----------------------------------------------------------------------------
export const INDUSTRIES = [
  {
    id: "industrial-gases",
    title: "Industrial Gases",
    desc: "Air is cooled until it liquefies and is then separated into oxygen, nitrogen and argon for steel, electronics, food and hospitals. Market researchers put India's industrial-gas market near US$1.5 billion in 2025, though their estimates differ.",
    companies: ["INOX Air Products", "Linde India", "Air Liquide India", "Ellenbarrie"],
  },
  {
    id: "city-gas",
    title: "City Gas — CNG and Piped Gas",
    desc: "Compressed natural gas for vehicles and piped gas for kitchens. India had 8,916 CNG stations in the PNGRB annual report for 2025-26, and about 1.74 crore domestic piped-gas connections in August 2026 (PIB).",
    companies: ["Indraprastha Gas", "Mahanagar Gas", "Gujarat Gas", "Adani Total Gas"],
  },
  {
    id: "lpg-lng",
    title: "LPG and Natural Gas",
    desc: "LPG is stored as a liquid under pressure and comes out of the cylinder as a gas. India had about 33.3 crore active domestic LPG consumers in April 2026 and imports much of its supply.",
    companies: ["Indian Oil", "HPCL", "BPCL", "GAIL", "Petronet LNG"],
  },
  {
    id: "cooling-hvac",
    title: "Cooling, Refrigeration & HVAC",
    desc: "Air conditioners and cold storage work by compressing and expanding gases. Industry leaders at ACREX India 2026 expected the market to grow about 15% a year; market reports give lower and higher figures.",
    companies: ["Voltas", "Blue Star", "Daikin", "Carrier"],
  },
  {
    id: "medical",
    title: "Healthcare and Medical Gases",
    desc: "Hospitals depend on oxygen, nitrous oxide and medical air delivered at controlled pressure. (No sector figures were searched.)",
    companies: ["Hospitals", "Medical-gas suppliers", "Ventilator makers"],
  },
  {
    id: "space-cryo",
    title: "Space and Cryogenics",
    desc: "ISRO's cryogenic upper stages burn liquid hydrogen with liquid oxygen. Keeping these gases liquid needs very low temperatures and careful pressure control.",
    companies: ["ISRO", "Cryogenic tank and equipment makers", "INOX India"],
  },
  {
    id: "weather-environment",
    title: "Weather and Environment",
    desc: "Weather services track air pressure and launch balloons, and environment labs measure polluting and greenhouse gases. (No sector figures were searched.)",
    companies: ["India Meteorological Department", "Pollution Control Boards", "Environment testing labs"],
  },
];

// ----------------------------------------------------------------------------
// 6. SKILLS EMPLOYERS WANT + FREE RESOURCES
// ----------------------------------------------------------------------------
export const SKILLS = [
  {
    id: "gas-calculations",
    color: "#22d3ee",
    name: "Gas-law Calculations & Units",
    why: "Plants and labs convert between atm, bar, pascal, litres and kelvin every day. A unit mistake can be dangerous.",
    topics: ["Unit conversion", "PV = nRT", "Partial pressures", "Significant figures"],
    priority: "High",
    percent: 92,
  },
  {
    id: "pressure-safety",
    color: "#f87171",
    name: "Gas and Pressure Safety",
    why: "A cylinder stores a lot of energy. Heat raises its pressure, some gases burn, and others can suffocate without any smell.",
    topics: ["Cylinder handling", "Leak checks", "Ventilation", "Emergency response"],
    priority: "High",
    percent: 90,
  },
  {
    id: "instrumentation",
    color: "#fbbf24",
    name: "Instruments & Measurement",
    why: "Pressure gauges, temperature sensors and flow meters are how a plant sees what its gas is doing.",
    topics: ["Pressure and temperature sensors", "Flow meters", "Calibration", "Gas chromatography basics"],
    priority: "High",
    percent: 80,
  },
  {
    id: "thermodynamics",
    color: "#a78bfa",
    name: "Thermodynamics",
    why: "Compression heats a gas and expansion cools it. Refrigeration, liquefaction and engines all depend on this.",
    topics: ["Heat and work", "Refrigeration cycle", "Liquefaction", "Energy efficiency"],
    priority: "Medium",
    percent: 76,
  },
  {
    id: "python-data",
    color: "#4ade80",
    name: "Spreadsheets, Python & Data",
    why: "Plotting a P–V curve or a speed distribution is a good first project, and plants and weather offices log data all day.",
    topics: ["Spreadsheets", "Python plotting", "Reading open datasets", "Reporting"],
    priority: "Medium",
    percent: 66,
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
    name: "Gas Properties simulation",
    provider: "PhET, University of Colorado (phet.colorado.edu)",
    type: "Simulation",
    desc: "Free. Pump particles into a box, heat it and watch pressure, volume and temperature respond.",
  },
  {
    name: "Physical chemistry and thermodynamics courses",
    provider: "NPTEL / SWAYAM (IIT-led)",
    type: "Video course",
    desc: "IIT faculty courses. Search the current catalogue at nptel.ac.in — run dates change, and certificate exams may carry a fee.",
  },
  {
    name: "Daily weather data",
    provider: "India Meteorological Department (mausam.imd.gov.in)",
    type: "Open data",
    desc: "Follow air pressure and temperature where you live and see how they change with the weather.",
  },
  {
    name: "Lab or plant visits",
    provider: "Local industrial-gas, LPG bottling or testing units, weather stations",
    type: "Visit",
    desc: "Even a short visit shows how this chemistry is used. Ask your school to arrange it.",
  },
];

// Entrance exams are the same as on the Periodic Classification page, so that
// list is reused instead of copied — one place to update when dates change.
export { EXAMS } from "./periodicCareerData";
