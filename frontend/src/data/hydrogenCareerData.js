// ============================================================================
// HYDROGEN (Class 11, Unit 4) — CAREER PAGE DATA
// ============================================================================
// VERIFICATION KEY — every object below carries a `verified` field:
//   "search"       = taken from a web search in the Dec 2026 research pass (or
//                    carried over from the earlier passes on the Periodic
//                    Classification page, which say so). Names a source.
//   "public-scale" = a fixed, published government pay scale or fellowship
//                    (7th CPC level / CSIR), not a market estimate.
//   "estimate"     = NOT independently verified. General knowledge or weak
//                    secondary sources. Treat as a placeholder and re-check
//                    before presenting to students as fact.
// All Indian figures are annual CTC / base pay in INR unless marked otherwise.
// "%" fields are 0–100 values for the progress-bar UI — a rough relative
// indicator, NOT an official statistic. USD→INR conversions are rough.
//
// Research pass: Dec 2026. Search tools returned summaries, not the pages
// themselves, so every "search" note says "confirm on the source".
//
// HONEST GAPS: no Payscale page exists for "hydrogen engineer" or
// "electrolyser engineer" in India, so hydrogen-specific pay is an ESTIMATE
// anchored on adjacent Payscale / Salary.com titles. No German salary figure
// was found. Reliance / Adani / L&T electrolyser plans were not verified.
// Exam dates are shared with the Periodic page (same EXAMS list is imported).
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
    salary: "₹2L – ₹4.5L (fresher, direct job) — Payscale entry-level Chemist avg ≈₹2.4L; most graduates continue to M.Sc",
    salaryPercent: 30,
    verified: "search",
    verifiedNote:
      "Carried over from the Nov 2026 pass on the Periodic Classification page: Payscale India entry-level Chemist avg base ≈₹2,39,284 (10th–90th percentile ₹1.27L–₹5.13L); Salary.com shows a much higher figure (≈₹6.2L) on a different methodology. Read it as a range, not a promise.",
    whyBlurb:
      "Hydrogen is where this course starts being practical: preparation and reactions of H₂, hydrides, hydrogen bonding, hard water and the analysis of H₂O₂ all appear in the inorganic, physical and analytical papers — and the same chemistry runs every green-hydrogen and ammonia plant.",
    details: {
      topColleges: ["Miranda House (DU)", "St. Stephen's (DU)", "Presidency University Kolkata", "Loyola College Chennai", "Fergusson College Pune"],
      careerExits: ["Analytical / water-quality chemist", "M.Sc Chemistry (IIT JAM / CUET-PG)", "Lab technician / research assistant", "Teaching (B.Ed / NET)"],
      keySubjects: ["Inorganic Chemistry (hydrides, s-block)", "Physical Chemistry (electrochemistry)", "Analytical Chemistry", "Environmental Chemistry"],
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
      "Carried over from the Nov 2026 pass on the Periodic page: Payscale India entry-level Chemical Engineer avg base ≈₹4,35,553 (10th percentile ≈₹1.82L, 90th ≈₹10L). Campus placements at top IITs sit well above this base-pay survey figure — check each institute's placement report.",
    whyBlurb:
      "The most direct route to hydrogen at scale: steam reforming, the Haber process, electrolysers, refinery hydrotreating and fuel-cell systems are all chemical-engineering problems. The hydrogen production and Haber reactions in this lesson are the first pages of that syllabus.",
    details: {
      topColleges: ["IIT Bombay", "IIT Madras", "IIT Kanpur", "ICT Mumbai", "NIT Trichy"],
      careerExits: ["Process / plant engineer (fertiliser, refinery)", "Green-hydrogen & electrolyser projects", "Petrochemical & specialty chemicals", "M.Tech / MS / MBA"],
      keySubjects: ["Chemical Reaction Engineering", "Thermodynamics", "Mass & Heat Transfer", "Process Safety"],
      furtherStudy: ["M.Tech (GATE)", "MS/PhD abroad", "MBA (CAT)", "PSU recruitment via GATE"],
    },
  },
  {
    id: "btech-metallurgy",
    title: "B.Tech Metallurgical & Materials Engineering",
    subtitle: "4 yrs · IIT Bombay, IIT Kharagpur, IIT Madras, IIT BHU, NIT Rourkela (programme names vary)",
    entranceExams: ["JEE Main + Advanced", "State engineering CETs"],
    duration: "4 years",
    salary: "₹3L – ₹5.6L (fresher base) — Payscale entry-level Metallurgical Engineer avg ≈₹3.0L; Materials Engineer entry ≈₹4.4L",
    salaryPercent: 42,
    verified: "search",
    verifiedNote:
      "Carried over from the Nov 2026 pass on the Periodic page: Payscale India entry-level Metallurgical Engineer avg ≈₹3.0L; entry-level Materials Engineer avg ≈₹4.4L. Programme names and intake differ between institutes and were not checked one by one.",
    whyBlurb:
      "Hydrogen is also a materials problem: metal hydrides store it inside alloys (the metallic hydrides you studied), while hydrogen embrittlement makes steel pipelines and tanks crack. Materials engineers work on both.",
    details: {
      topColleges: ["IIT Bombay", "IIT Kharagpur", "IIT Madras", "IIT (BHU) Varanasi", "NIT Rourkela"],
      careerExits: ["Hydrogen storage & pipeline materials", "Steel / metals plant metallurgist", "Battery & fuel-cell materials R&D", "MS/PhD in materials"],
      keySubjects: ["Physical Metallurgy", "Corrosion & Failure Analysis", "Materials Characterisation", "Electrochemistry of Materials"],
      furtherStudy: ["M.Tech Materials / Metallurgy (GATE)", "MS/PhD abroad", "PSU recruitment via GATE"],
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
      "Carried over from the Periodic page: DST pages cite INSPIRE-SHE at ₹80,000/yr for the top 1% of Class 12 board scorers (and some alternate routes); check online-inspire.gov.in for current terms. Admission dates for the next cycle were not searched — confirm on iiseradmission.in and nestexam.in.",
    whyBlurb:
      "The research route to hydrogen science: catalysts for splitting water, new storage materials, electrochemistry and fuel-cell chemistry are all active research areas where an IISER/NISER graduate goes straight into a PhD.",
    details: {
      topColleges: ["IISER Pune", "IISER Mohali", "IISER Kolkata", "NISER Bhubaneswar", "IISER Thiruvananthapuram"],
      careerExits: ["PhD in India or abroad", "Catalysis / electrochemistry research", "Energy-materials research scientist", "Data-science and tech roles"],
      keySubjects: ["Inorganic Chemistry", "Physical & Electrochemistry", "Solid-State Chemistry", "Mathematical Methods"],
      furtherStudy: ["PhD (IISc, IISERs, abroad)", "CSIR-NET (JRF)", "Industry R&D"],
    },
  },
  {
    id: "btech-energy",
    title: "B.Tech Energy / Renewable Energy / Electrical-Mechanical (fuel-cell and clean-energy focus)",
    subtitle: "4 yrs · Offered by some IITs, NITs and private universities (programme names and availability vary — check each institute)",
    entranceExams: ["JEE Main + Advanced", "State engineering CETs", "University-specific tests"],
    duration: "4 years",
    salary: "₹4L – ₹8L (fresher, estimate) — adjacent Payscale titles: Renewable-energy project engineer ≈₹5.0L, power-plant engineer ≈₹8.0L",
    salaryPercent: 50,
    verified: "estimate",
    verifiedNote:
      "NOT verified for this exact title. Payscale India (2026) shows Project Engineer, Renewable Energy avg base ≈₹5,00,505 and Power Plant Engineer ≈₹8,03,788 — adjacent roles, not hydrogen-specific. No Payscale page exists for 'hydrogen engineer'. Programme availability was not checked institute by institute.",
    whyBlurb:
      "Green hydrogen is made by electrolysing water with renewable electricity, so the people who build the solar/wind plant, the electrolyser stack and the grid connection come from energy, electrical and mechanical streams — all working with the water-splitting chemistry in this lesson.",
    details: {
      topColleges: ["Check current IIT / NIT / university offerings", "Programmes in Energy Engineering or Renewable Energy"],
      careerExits: ["Electrolyser & hydrogen-plant engineer", "Solar / wind project engineer", "Fuel-cell and EV powertrain roles", "M.Tech Energy (GATE)"],
      keySubjects: ["Thermodynamics", "Electrochemical Energy Systems", "Power Electronics", "Renewable Energy Systems"],
      furtherStudy: ["M.Tech Energy / Chemical (GATE)", "MS/PhD abroad", "MBA (energy management)"],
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
        title: "M.Sc Chemistry (Inorganic / Physical / Analytical)",
        desc: "2-year postgraduate degree that takes hydrogen chemistry into depth: hydrides, catalysis, electrochemistry, spectroscopy and water analysis.",
        badges: ["IIT JAM (Chemistry)", "CUET-PG"],
        salary: "Fee waiver / stipend at IITs; direct-job pay ≈ ₹3L – ₹7L (estimate)",
        tag: "Research-track",
        verified: "estimate",
        verifiedNote:
          "Salary NOT independently verified — general knowledge, overlapping the Payscale chemist pages in the UG tab. Exam details are on the Exams tab (shared with the Periodic page); always read the official JAM brochure at jam.iitkgp.ac.in.",
      },
      {
        title: "M.Tech Chemical / Energy / Materials (hydrogen, fuel cells, storage)",
        desc: "Specialises into reforming, electrolysis, fuel cells, hydrogen storage and process safety — the technical route into the hydrogen economy.",
        badges: ["GATE (CH / XE / MT / CY)"],
        salary: "₹5L – ₹12L (estimate); GATE-qualified PSU entry is higher — see the Exams tab",
        tag: "Industry-track",
        verified: "estimate",
        verifiedNote:
          "NOT independently searched — general knowledge of M.Tech-level pay bands. Programme names that focus specifically on hydrogen vary by institute and were not checked; many students reach the field through Chemical, Energy or Materials M.Tech tracks.",
        details: {
          topColleges: ["IIT Bombay", "IIT Madras", "IIT Kharagpur", "IISc Bengaluru"],
          careerExits: ["Electrolyser / fuel-cell R&D", "Hydrogen-plant process engineer", "Energy-systems consultant"],
          keySubjects: ["Electrochemical Engineering", "Reaction Engineering", "Hydrogen Storage Materials", "Process Safety"],
          furtherStudy: ["PhD", "MS abroad"],
        },
      },
      {
        title: "Green-hydrogen & clean-energy specialisations (M.Tech / PhD)",
        desc: "Water electrolysis, green ammonia, hydrogen storage and fuel cells — the research frontier that India's national hydrogen mission is trying to grow.",
        badges: ["GATE / institute test", "CSIR-NET"],
        salary: "PhD fellowship ₹37,000–₹42,000/month (see PhD row); industry pay not reliably available",
        tag: "Frontier / industry",
        verified: "search",
        verifiedNote:
          "Policy facts from PIB / Cabinet documents (via web-search summaries; confirm on pib.gov.in): the National Green Hydrogen Mission was approved with an initial outlay of ₹19,744 crore (₹17,490 crore for the SIGHT incentive programme, ₹1,466 crore for pilots, ₹400 crore for R&D, ₹388 crore for other components). Its target is at least 5 million tonnes of green hydrogen a year by 2030, with about 125 GW of associated renewable capacity. Outlay was not re-checked for changes after 2024.",
      },
    ],
  },
  {
    group: "PhD",
    steps: [
      {
        title: "PhD in Chemistry / Chemical Engineering / Materials Science",
        desc: "4–6 years of original research: catalysts for splitting water, new storage materials, membranes for fuel cells and electrolysers, better analytical methods.",
        badges: ["CSIR-NET (JRF)", "GATE", "Institute entrance tests"],
        salary: "₹37,000/month fellowship → ₹42,000/month after registration/SRF → ₹9.6L–15L+ post-PhD (Scientist B / faculty entry)",
        tag: "Deep research",
        verified: "public-scale",
        verifiedNote:
          "CSIR-HRDG circular (carried over from the Periodic page): JRF ₹37,000/month rising to SRF ₹42,000/month plus annual contingency and HRA. Confirm current cycle dates on csirnet.nta.nic.in.",
      },
    ],
  },
  {
    group: "International",
    steps: [
      {
        title: "MS / PhD Abroad (Chemistry, Chemical Engineering, Energy)",
        desc: "The US, Germany, the Netherlands, the UK, Japan and Australia run large hydrogen and fuel-cell research programmes.",
        badges: ["GRE (often optional)", "IELTS/TOEFL"],
        salary: "US chemical engineer median $125,040 · chemist median $91,240 (BLS, May 2025)",
        tag: "Global track",
        verified: "search",
        verifiedNote:
          "U.S. Bureau of Labor Statistics Occupational Outlook Handbook, via web-search summaries (confirm on bls.gov): chemical engineers median $125,040 (May 2025); chemists median $91,240 (May 2025). The BLS 'chemists and materials scientists' quick-facts box shows $95,060 for the combined group — the two pages differ and the reason was not resolved.",
      },
    ],
  },
  {
    group: "MBA / Non-traditional",
    steps: [
      {
        title: "Energy policy, project finance, safety consulting & science communication",
        desc: "Hydrogen needs more than chemists: project developers, safety and risk consultants, policy analysts, carbon-market specialists and science writers all use this chemistry.",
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
    id: "process-engineer-ammonia",
    title: "Process Engineer — Ammonia / Fertiliser & Refinery",
    subtitle: "Runs and optimises steam-reforming, Haber-process and hydrotreating units — hydrogen is the key raw material",
    employers: ["IFFCO", "Chambal Fertilisers", "Coromandel", "Indian Oil", "Other fertiliser and refinery companies"],
    qualifications: ["B.Tech Chemical", "M.Tech Chemical", "GATE (PSU route)"],
    fresherSalary: "₹4L – ₹8L (Payscale chemical engineer entry ≈₹4.4L; PSU entry higher — see Exams tab)",
    fresherPercent: 46,
    seniorSalary: "₹15L – ₹35L (10+ yrs, estimate)",
    seniorPercent: 72,
    verified: "estimate",
    verifiedNote:
      "Fresher figure anchored on the carried-over Payscale chemical-engineer entry average (≈₹4.4L); the upper end and the senior range are NOT verified. Demand context (reported by S&P Global-linked summaries): India consumes about 17–19 million tonnes of ammonia a year and meets over half its hydrogen needs from imported natural gas. Confirm before quoting.",
    details: {
      dayToDay: ["Monitor reformer and synthesis-loop temperature and pressure", "Troubleshoot catalyst performance", "Run safety and energy-efficiency studies"],
      growthPath: ["Shift engineer", "Process lead", "Plant manager / technical services head"],
      keySkills: ["Thermodynamics", "Process control", "Hazard analysis (HAZOP)", "Data handling"],
    },
  },
  {
    id: "green-hydrogen-engineer",
    title: "Green-Hydrogen / Electrolyser Project Engineer",
    subtitle: "Designs, commissions or operates water-electrolysis plants powered by solar or wind",
    employers: ["NTPC", "Indian Oil", "L&T", "Reliance", "Adani Group", "Green-energy developers and start-ups"],
    qualifications: ["B.Tech Chemical / Electrical / Mechanical / Energy", "M.Tech Energy"],
    fresherSalary: "₹5L – ₹10L (estimate; adjacent titles: renewable-energy project engineer ≈₹5.0L, power-plant engineer ≈₹8.0L)",
    fresherPercent: 52,
    seniorSalary: "₹20L – ₹45L (estimate; thin data)",
    seniorPercent: 78,
    verified: "estimate",
    verifiedNote:
      "NOT verified. No Payscale page exists for hydrogen or electrolyser engineers in India. Adjacent Payscale titles (2026): renewable-energy project engineer ≈₹5.0L, power-plant engineer ≈₹8.0L; Salary.com's energy-engineer median ≈₹14.0L; a small-sample site (6figr, 7 profiles) shows far higher hydrogen-skill averages — ignore it as a benchmark. Policy demand is real: the National Green Hydrogen Mission targets at least 5 million tonnes a year by 2030 (PIB/Cabinet). Which companies are actually hiring, and in what numbers, was not verified.",
    details: {
      dayToDay: ["Size electrolyser stacks and balance-of-plant", "Commission and test hydrogen plants", "Track safety, purity and efficiency"],
      growthPath: ["Project engineer", "Project manager", "Head of hydrogen business"],
      keySkills: ["Electrochemistry", "Renewable-energy systems", "Project management", "Safety standards"],
    },
  },
  {
    id: "analytical-water-chemist",
    title: "Analytical / Water-Quality Chemist",
    subtitle: "Tests water hardness, peroxide strength and purity — the same chemistry as the hard-water and H₂O₂ pages",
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
      dayToDay: ["Measure hardness by EDTA titration", "Check H₂O₂ concentration", "Calibrate instruments and write reports"],
      growthPath: ["Chemist", "Senior chemist / lab lead", "Quality manager"],
      keySkills: ["Titration", "Instrumental analysis", "Documentation (NABL / ISO 17025)", "Safety"],
    },
  },
  {
    id: "heavy-water-scientist",
    title: "Scientific Officer — Heavy Water & Atomic Energy",
    subtitle: "Public-sector science and engineering careers at the Heavy Water Board, BARC and NPCIL",
    employers: ["Heavy Water Board (DAE)", "BARC", "NPCIL", "DAE units"],
    qualifications: ["B.Tech / M.Sc / M.Tech", "GATE or BARC training-school exam", "Written test + interview"],
    fresherSalary: "Pay Level 10 — basic ≈ ₹56,100/month for Scientific Officer (C) (7th CPC; as quoted by job-alert sites)",
    fresherPercent: 62,
    seniorSalary: "Rises along the DAE scientific ladder (fixed scales)",
    seniorPercent: 80,
    verified: "public-scale",
    verifiedNote:
      "The Heavy Water Board lists plants at Manuguru (Telangana), Kota (Rajasthan), Vadodara (Gujarat), Tuticorin (Tamil Nadu) and Talcher (Odisha); Manuguru and Kota produce reactor-grade heavy water (AERB list). The ₹56,100 Level-10 figure comes from third-party job-alert sites describing a current Scientific Officer (C) advertisement — and that particular advertisement is for a medical-officer post — so read it as the Level-10 starting point, not as chemistry-specific. Eligibility, vacancies and dates change each cycle: always read the official notice at hwb.gov.in.",
    details: {
      dayToDay: ["Operate or improve heavy-water production processes", "Quality control of D₂O and process chemicals", "Safety and regulatory compliance"],
      growthPath: ["Scientific Officer", "Senior Scientific Officer", "Head of plant / division"],
      keySkills: ["Chemical engineering", "Isotope chemistry", "Radiation safety awareness", "Process control"],
    },
  },
  {
    id: "hydrogen-safety-engineer",
    title: "Process Safety & Hazard Engineer",
    subtitle: "Makes sure hydrogen is stored, moved and used without leaks, fires or explosions",
    employers: ["Fertiliser and refinery companies", "Engineering consultancies", "Industrial-gas companies", "Government safety regulators"],
    qualifications: ["B.Tech Chemical / Safety", "Diploma in Industrial Safety", "Hazard-analysis training"],
    fresherSalary: "₹3L – ₹6L (estimate)",
    fresherPercent: 38,
    seniorSalary: "₹12L – ₹30L (estimate)",
    seniorPercent: 66,
    verified: "estimate",
    verifiedNote:
      "NOT verified — no salary source was found for this role. Why the role exists is plain chemistry: hydrogen is flammable and, in air, burns over a very wide concentration range (about 4% to 75% by volume), which is why every plant needs leak detection and ventilation design.",
    details: {
      dayToDay: ["Run hazard studies (HAZOP, risk assessment)", "Design leak-detection and ventilation", "Investigate incidents and audit plants"],
      growthPath: ["Safety officer", "Safety manager", "Head of EHS"],
      keySkills: ["Hazard analysis", "Regulation and standards", "Fire and explosion science", "Communication"],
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
    title: "US — Chemical Engineering & Chemistry",
    entries: [
      {
        title: "Chemical Engineer",
        desc: "Designs processes and plants for chemicals, fuels, hydrogen, food, pharma and batteries.",
        badges: ["Bachelor's degree typical", "F-1 OPT / H-1B routes"],
        salary: "$125,040 median (BLS, May 2025)",
        inrTag: "≈ ₹1.06Cr (rough, rate-dependent)",
        verified: "search",
        verifiedNote:
          "BLS Occupational Outlook Handbook, via web-search summaries: chemical engineers median $125,040 (May 2025); the 25th–75th percentile range reported by secondary sites is about $97,820–$157,190. Confirm on bls.gov.",
      },
      {
        title: "Chemist",
        desc: "Analytical, process and research roles in industry, labs and government. A bachelor's degree is typical for entry; a PhD for research posts.",
        badges: ["Bachelor's degree typical", "F-1 OPT / H-1B routes"],
        salary: "$91,240 median (BLS, May 2025)",
        inrTag: "≈ ₹78L (rough, rate-dependent)",
        verified: "search",
        verifiedNote:
          "BLS Occupational Outlook Handbook, via web-search summaries: chemists median $91,240 (May 2025). The combined 'chemists and materials scientists' page shows $95,060, so the figures differ by page. Confirm on bls.gov.",
      },
    ],
  },
  {
    country: "Germany",
    flag: "🇩🇪",
    title: "Germany — Hydrogen Economy & Chemical Industry",
    entries: [
      {
        title: "Chemical / Process Engineer & Research Chemist",
        desc: "Germany has a large chemical industry and an active hydrogen strategy; a master's degree or PhD is common for research posts, and skilled-worker visas such as the EU Blue Card exist for qualified graduates.",
        badges: ["EU Blue Card (skilled workers)", "Master's / PhD common"],
        salary: "Not verified — check current Stepstone / Glassdoor / Payscale pages for the exact role",
        inrTag: "No figure given — convert euros at the live rate",
        verified: "estimate",
        verifiedNote:
          "NOT verified. A search for German hydrogen-engineer salaries returned nothing usable, so no figure is shown on purpose. For a related chemistry benchmark see the Germany entry on the Periodic Classification page (Payscale, analytical chemist ≈€50,000).",
      },
    ],
  },
];

// ----------------------------------------------------------------------------
// 5. INDUSTRIES
// ----------------------------------------------------------------------------
export const INDUSTRIES = [
  {
    id: "ammonia-fertilisers",
    title: "Ammonia & Fertilisers",
    desc: "The Haber process (N₂ + 3H₂ ⇌ 2NH₃) turns hydrogen into ammonia, the raw material for urea and other fertilisers. India consumes roughly 17–19 million tonnes of ammonia a year, and a large share of its hydrogen still comes from imported natural gas (S&P Global-linked reports). SECI issued a green-ammonia tender in June 2025 for 724,000 tonnes a year to 13 fertiliser plants, with 10-year supply agreements (SECI / PIB).",
    companies: ["IFFCO", "Chambal Fertilisers", "Coromandel", "SECI (tender agency)"],
  },
  {
    id: "green-hydrogen",
    title: "Green Hydrogen & Electrolysers",
    desc: "Splitting water with renewable electricity gives hydrogen with no carbon dioxide. The National Green Hydrogen Mission (initial outlay ₹19,744 crore) targets at least 5 million tonnes a year by 2030 with about 125 GW of associated renewable capacity (PIB / Cabinet). Which firms will build how much of this is still being decided.",
    companies: ["NTPC", "Indian Oil", "L&T", "Reliance", "Adani Group", "SECI"],
  },
  {
    id: "refining-petrochemicals",
    title: "Petroleum Refining & Petrochemicals",
    desc: "Refineries use hydrogen to remove sulphur from fuels and to upgrade heavy oil into petrol and diesel (hydrotreating and hydrocracking). Many plants make their own hydrogen by steam reforming — the same reaction in your lesson.",
    companies: ["Indian Oil", "BPCL", "HPCL", "Reliance"],
  },
  {
    id: "fuel-cells-mobility",
    title: "Fuel Cells & Clean Mobility",
    desc: "A fuel cell combines hydrogen and oxygen to make electricity and water. Buses, trucks and trains are the early targets because they carry heavy loads over long distances. Hydrogen fuel-cell vehicles are still at pilot and demonstration stage in India, so job numbers are small and growing.",
    companies: ["NTPC (pilot buses)", "Indian Oil (pilots)", "Automotive R&D teams", "Fuel-cell start-ups"],
  },
  {
    id: "space-rockets",
    title: "Space & Rocketry",
    desc: "Liquid hydrogen with liquid oxygen is a high-performance rocket propellant. ISRO's cryogenic upper-stage engines use this pairing, so propulsion engineers, cryogenics specialists and materials experts all work with hydrogen at about −253 °C.",
    companies: ["ISRO (cryogenic engines)", "Private launch start-ups", "Cryogenic-equipment makers"],
  },
  {
    id: "nuclear-heavy-water",
    title: "Nuclear Energy & Heavy Water",
    desc: "Heavy water (D₂O) slows neutrons in some reactor designs. The Heavy Water Board, part of the Department of Atomic Energy, runs plants at Manuguru, Kota, Vadodara, Tuticorin and Talcher (HWB / AERB). Recruitment is through public notices, often with GATE or written tests. (No sector-wide figures were searched.)",
    companies: ["Heavy Water Board", "BARC", "NPCIL", "DAE units"],
  },
  {
    id: "food-water-treatment",
    title: "Food Processing & Water Treatment",
    desc: "Hydrogenation of vegetable oils uses hydrogen and a nickel catalyst to make solid fats such as vanaspati. Water-treatment plants soften hard water and use hydrogen peroxide for disinfection and bleaching — the hard-water and H₂O₂ pages of this lesson in industrial form. (No sector figures were searched.)",
    companies: ["Edible-oil refiners", "Water-treatment companies", "Pulp, paper and textile companies"],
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
    why: "Every hydrogen reaction in this lesson — Zn + 2HCl, 2H₂ + O₂, N₂ + 3H₂ — is a mass and mole calculation in disguise. Plant engineers use exactly this to size reactors and predict yields.",
    topics: ["Balancing equations", "Mole-to-mass conversion", "Limiting reagent", "Percentage yield"],
    priority: "High",
    percent: 92,
  },
  {
    id: "safety-hazards",
    color: "#f87171",
    name: "Lab & Process Safety",
    why: "Hydrogen is flammable, burns over a wide range in air and leaks easily. Reading safety data sheets, understanding ignition sources and designing for ventilation is a baseline expectation in every hydrogen employer.",
    topics: ["SDS / hazard labels", "Ignition sources & ventilation", "Pressure and cryogenic hazards", "HAZOP basics"],
    priority: "High",
    percent: 90,
  },
  {
    id: "electrochemistry",
    color: "#a78bfa",
    name: "Electrochemistry",
    why: "Electrolysers and fuel cells are electrochemical cells. Understanding electrodes, electrolytes and cell reactions makes the whole green-hydrogen story readable.",
    topics: ["Electrolysis of water", "Oxidation and reduction", "Fuel-cell reactions", "Cell efficiency"],
    priority: "High",
    percent: 82,
  },
  {
    id: "lab-analysis",
    color: "#fbbf24",
    name: "Lab Technique & Water Analysis",
    why: "Measuring water hardness, peroxide strength and gas purity is routine work for analytical chemists. A school-level soap test and titration are the first step.",
    topics: ["Titration (e.g. EDTA hardness)", "Calibration and error", "Gas-purity checks", "Lab records"],
    priority: "Medium",
    percent: 72,
  },
  {
    id: "python-data",
    color: "#4ade80",
    name: "Python & Data Analysis",
    why: "Plotting trends, cleaning sensor data from plants and modelling electrolyser efficiency are now done in Python. A small project that plots the boiling points of group hydrides is a good beginner portfolio piece.",
    topics: ["Python + NumPy / pandas", "Plotting & visualisation", "Reading open datasets", "Version control (Git)"],
    priority: "Medium",
    percent: 66,
  },
];

export const FREE_RESOURCES = [
  {
    name: "NCERT Class 11 Chemistry — Hydrogen",
    provider: "NCERT (ncert.nic.in)",
    type: "Textbook",
    desc: "The standard reference chapter for hydrogen's position, isotopes, hydrides, water, heavy water and hydrogen peroxide. Free to read on the NCERT website. Check which chapters your State Board syllabus uses.",
  },
  {
    name: "National Green Hydrogen Mission",
    provider: "Ministry of New and Renewable Energy (mnre.gov.in) and PIB",
    type: "Government reference",
    desc: "Official documents on India's targets, incentives and projects — good for seeing where jobs may come from. Read the original PIB release rather than news summaries.",
  },
  {
    name: "Visual Elements — Hydrogen",
    provider: "Royal Society of Chemistry (rsc.org)",
    type: "Interactive reference",
    desc: "A free page on hydrogen's uses, discovery history and key data, linked to the rest of the periodic table.",
  },
  {
    name: "Chemistry and energy video courses",
    provider: "NPTEL / SWAYAM (IIT-led)",
    type: "Video course",
    desc: "IIT faculty courses on chemistry and energy systems. Search the current catalogue at nptel.ac.in — courses and run dates change, and certificate exams may carry a fee.",
  },
  {
    name: "Lab or research internships",
    provider: "Local testing labs, fertiliser or refinery plants, IISER/IIT summer programmes, CSIR labs",
    type: "Internship",
    desc: "Even a short stint at a testing lab, a fertiliser plant or a research group teaches more than any video. Many institutes run summer research programmes — look for application windows early in the calendar year.",
  },
];

// Entrance exams are the same as on the Periodic Classification page, so that
// list is reused instead of copied — one place to update when dates change.
export { EXAMS } from "./periodicCareerData";

// ============================================================================
// HONEST TALLY (research pass Dec 2026)
// ============================================================================
// "search": B.Sc Chemistry, B.Tech Chemical, B.Tech Metallurgy/Materials,
//   BS-MS/INSPIRE (all carried over), green-hydrogen PG step (policy facts),
//   international PG step, analytical/water chemist (fresher), 3 US/Germany
//   entries counted below.
// "public-scale": CSIR PhD fellowship, Heavy Water Board scientific officer.
// "estimate": Energy B.Tech, M.Sc and M.Tech PG steps, MBA/pivot step, process
//   engineer, green-hydrogen engineer, safety engineer, Germany entry.
//
// Biggest honest gaps: all hydrogen-specific India pay (no Payscale page),
// Germany pay, senior pay, and which companies are actually hiring for
// electrolyser projects.
