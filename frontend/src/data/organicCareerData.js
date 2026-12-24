// ============================================================================
// FUNDAMENTALS OF ORGANIC CHEMISTRY (Class 11, Unit 11) — CAREER PAGE DATA
// ============================================================================
// VERIFICATION KEY — every object below carries a `verified` field:
//   "search"       = taken from a web search in the 20 Dec 2026 research pass
//                    (or carried over from the earlier passes on the Periodic /
//                    Thermodynamics / Equilibrium / Solutions / Bonding pages,
//                    which say so). Names a source.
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
// HONEST GAPS: Payscale has no India page for "medicinal chemist"; the Payscale
// Research Chemist city pages are thin and some show a zero lower bound; the
// Formulation Scientist and Regulatory Executive figures come from AmbitionBox
// (self-reported), not Payscale; pharma PLI and API-scheme figures are outlays
// and announcements, NOT proof that plants are running; the 5 Dec 2025
// ₹60,000 crore API announcement was seen in one IBEF summary only; domestic
// pharma turnover differs between PIB (₹4.72 lakh crore) and IBEF (₹2.25 lakh
// crore) and is left out; agrochemical market size differs by source
// ($9–10.8 billion) and export figures differ by definition; NIPER JEE
// eligibility (whether GPAT is compulsory) was reported inconsistently, so the
// Exams tab sends students to the official notice; the US food-scientist figure
// is for May 2024 (no May 2025 figure was found); college lists and intake were
// not checked institute by institute; only the US and Canada were researched
// for jobs abroad.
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
    salary: "₹2.4L – ₹4L (fresher, direct job) — Payscale: Chemist avg ≈₹3.0L (2026); entry-level Chemist avg ≈₹2.4L",
    salaryPercent: 30,
    verified: "search",
    verifiedNote:
      "Payscale India (2026) Chemist avg base ≈₹3,01,336; the entry-level figure (≈₹2.39L, 10th–90th ₹1.27L–₹5.13L) is carried over from the Nov 2026 pass on the Periodic Classification page. Self-reported, so read it as a range, not a promise.",
    whyBlurb:
      "Organic chemistry is a full third of a chemistry degree: naming, functional groups, reaction mechanisms, isomerism and spectroscopy all grow out of this unit.",
    details: {
      topColleges: ["Miranda House (DU)", "St. Stephen's (DU)", "Presidency University Kolkata", "Loyola College Chennai", "Fergusson College Pune"],
      careerExits: ["Analytical / QC chemist", "Research assistant", "M.Sc Chemistry (IIT JAM / CUET-PG)", "Teaching (B.Ed / NET)"],
      keySubjects: ["Organic Chemistry", "Spectroscopy", "Physical Chemistry", "Inorganic Chemistry"],
      furtherStudy: ["M.Sc Chemistry (Organic)", "Integrated PhD", "CSIR-NET (JRF)"],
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
      "Carried over from the Oct 2026 research pass (Quantum page). DST pages and Indian scholarship portals consistently cite INSPIRE-SHE at ₹80,000/yr for natural/basic sciences, for the top 1% of Class 12 board scorers (and some alternate routes); the exact scheme rules change, so check the current DST notice.",
    whyBlurb:
      "The most research-heavy way to study this unit: advanced organic synthesis, reaction mechanisms and spectroscopy courses lead straight into research on new molecules and catalysts.",
    details: {
      topColleges: ["IISER Pune", "IISER Mohali", "IISER Kolkata", "NISER Bhubaneswar", "IISER Thiruvananthapuram"],
      careerExits: ["PhD in India or abroad", "Research scientist", "Drug-discovery and catalysis research", "Data science and tech roles"],
      keySubjects: ["Organic Synthesis", "Reaction Mechanisms", "Spectroscopy", "Chemical Biology"],
      furtherStudy: ["PhD (IISc, IISERs, abroad)", "CSIR-NET (JRF)", "Industry R&D"],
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
      "NOT independently searched. Routes differ by state and institute (some need Physics–Chemistry–Maths or Biology at Class 12), so read each college's current admission notice. Related pharma-role pay is on the Jobs — India tab.",
    whyBlurb:
      "A drug is an organic molecule. Medicinal chemistry, pharmaceutical analysis and drug synthesis in a pharmacy degree all use the functional groups, isomers and naming you just learned.",
    details: {
      topColleges: ["ICT Mumbai", "BITS Pilani", "Jamia Hamdard", "Manipal College of Pharmaceutical Sciences", "Check current intake at each institute"],
      careerExits: ["Quality control / quality assurance", "Formulation and production", "Regulatory affairs", "M.Pharm (GPAT / NIPER JEE) or MBA"],
      keySubjects: ["Medicinal Chemistry", "Pharmaceutical Organic Chemistry", "Pharmaceutical Analysis", "Pharmacology"],
      furtherStudy: ["M.Pharm (GPAT)", "NIPER M.S. (Pharm)", "Pharmacist licence (state pharmacy council)"],
    },
  },
  {
    id: "btech-chemical",
    title: "B.Tech Chemical Engineering / Chemical Technology",
    subtitle: "4 yrs · IITs, NITs, ICT Mumbai, Anna University colleges, BITS Pilani",
    entranceExams: ["JEE Main + Advanced", "State engineering CETs", "BITSAT"],
    duration: "4 years",
    salary: "₹3L – ₹6L (fresher base) — Payscale entry-level Chemical Engineer avg ≈₹4.4L (10th–90th ₹1.8L–₹10L)",
    salaryPercent: 48,
    verified: "search",
    verifiedNote:
      "Carried over from the Nov 2026 pass on the Periodic Classification page: Payscale India entry-level Chemical Engineer avg base ≈₹4,35,553. Campus placements at top IITs sit well above this survey figure — check each institute's placement report. Some institutes (for example ICT Mumbai) also run branch-specific tracks such as Pharmaceuticals, Dyes or Oils.",
    whyBlurb:
      "Plants make drug intermediates, polymers, dyes, fuels and agrochemicals. Engineers scale lab organic reactions to tonnes, choosing conditions, solvents and purification steps.",
    details: {
      topColleges: ["IIT Bombay", "IIT Madras", "ICT Mumbai", "NIT Trichy", "A.C. Tech, Anna University"],
      careerExits: ["Process engineer", "Pharma and specialty-chemical plants", "Petrochemicals and polymers", "M.Tech / MS / MBA"],
      keySubjects: ["Organic Chemistry", "Reaction Engineering", "Mass Transfer (distillation, extraction)", "Process Control"],
      furtherStudy: ["M.Tech (GATE)", "MS/PhD abroad", "MBA (CAT)", "PSU recruitment via GATE"],
    },
  },
  {
    id: "food-tech",
    title: "B.Sc / B.Tech Food Technology",
    subtitle: "3-4 yrs · Agricultural and technology universities, IIFPT Thanjavur, ICT Mumbai, private institutes",
    entranceExams: ["CUET-UG", "State CETs / JEE Main (B.Tech routes)", "University entrance tests"],
    duration: "3–4 years",
    salary: "₹2L – ₹4.5L (fresher) — Payscale Food Technologist avg ≈₹4.0L (2025; 10th–90th ₹1.9L–₹10L)",
    salaryPercent: 36,
    verified: "search",
    verifiedNote:
      "Payscale India (2025) Food Technologist avg base ≈₹3,96,033 (10th–90th ≈₹1.93L–₹10L); city averages range from ≈₹3.9L (Delhi, Mumbai) to ≈₹5.9L (Chennai). Careers360 gives a similar ≈4.3 LPA, while Paylab shows much lower monthly pay, so the sources disagree. Exact entrance routes differ by institute — check each notice.",
    whyBlurb:
      "Flavours, preservatives, sweeteners, colours and fats are organic compounds. Food technologists use functional-group chemistry to keep food safe, tasty and stable.",
    details: {
      topColleges: ["IIFPT Thanjavur", "ICT Mumbai", "Agricultural universities (state-wise)", "NIFTEM (check current intake)"],
      careerExits: ["Food quality and safety", "Product development", "Flavour and ingredient companies", "Food-regulation roles"],
      keySubjects: ["Food Chemistry", "Food Analysis", "Food Microbiology", "Food Processing"],
      furtherStudy: ["M.Sc / M.Tech Food Technology (GATE)", "MBA", "PhD"],
    },
  },
  {
    id: "forensic-science",
    title: "B.Sc Forensic Science (with Chemistry)",
    subtitle: "3 yrs · National Forensic Sciences University (Gujarat and campuses), Delhi and state universities, private institutes",
    entranceExams: ["CUET-UG", "NFSU entrance test (check current notice)", "University entrance tests"],
    duration: "3 years",
    salary: "₹3L – ₹5L (fresher) — Payscale entry-level Forensic Scientist avg ≈₹4.0L (2026)",
    salaryPercent: 36,
    verified: "search",
    verifiedNote:
      "Payscale India (2026) entry-level Forensic Scientist avg base ≈₹4,04,521; the all-levels average was ≈₹4,51,940 in 2025 (10th–90th ≈₹51k–₹20L, a very wide spread). Government forensic labs hire by their own recruitment notices and pay scales, which were not searched.",
    whyBlurb:
      "Forensic chemists identify drugs, poisons, explosives, fibres and inks. Chromatography, spectroscopy and functional-group tests from this unit are their everyday tools.",
    details: {
      topColleges: ["National Forensic Sciences University", "Delhi and state university departments", "Check current intake at each institute"],
      careerExits: ["Government forensic laboratories", "Toxicology and drug-testing labs", "Customs and narcotics labs", "M.Sc Forensic Science"],
      keySubjects: ["Forensic Chemistry", "Toxicology", "Instrumental Analysis", "Criminal Law basics"],
      furtherStudy: ["M.Sc Forensic Science", "PhD", "CSIR-NET"],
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
        title: "M.Sc Chemistry (Organic / Medicinal / Analytical specialisations)",
        desc: "Goes deep into reaction mechanisms, stereochemistry, retrosynthesis and spectroscopy (NMR, IR, mass).",
        badges: ["IIT JAM (Chemistry)", "CUET-PG"],
        salary: "Direct-job pay ≈ ₹3L – ₹7L (estimate)",
        tag: "Research-track",
        verified: "estimate",
        verifiedNote: "Salary NOT independently verified. Exam details are on the Exams tab.",
      },
      {
        title: "M.Pharm / M.S. (Pharm) in Medicinal Chemistry or Pharmaceutical Analysis (NIPER and others)",
        desc: "Designs, makes and tests new drug molecules, and builds the analytical methods that prove they are pure and safe.",
        badges: ["GPAT", "NIPER JEE"],
        salary: "₹3L – ₹8L (estimate)",
        tag: "Pharma-track",
        verified: "estimate",
        verifiedNote:
          "Salary NOT independently searched. NIPER JEE eligibility (including whether a GPAT score is compulsory for each programme) was reported inconsistently, so read the current official notification.",
      },
      {
        title: "M.Tech Chemical Engineering / Pharmaceutical Technology / Polymer Technology",
        desc: "Scales organic reactions from flask to plant: reactors, distillation, crystallisation and quality systems.",
        badges: ["GATE (Chemical Engineering)", "Institute entrance tests"],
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
        title: "PhD in Organic / Medicinal / Pharmaceutical Chemistry",
        desc: "4–6 years of original research: new reactions and catalysts, natural-product synthesis, drug-lead design or green-chemistry methods.",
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
        title: "MS / PhD Abroad (Organic Chemistry, Chemical Biology, Pharmaceutical Sciences or Chemical Engineering)",
        desc: "Research groups worldwide work on drug synthesis, catalysis, polymers and chemical biology.",
        badges: ["GRE (often optional)", "IELTS/TOEFL"],
        salary: "US median pay: chemist $91,240 · chemical engineer $125,040 (BLS, May 2025)",
        tag: "Global track",
        verified: "search",
        verifiedNote:
          "Via web-search summaries of the U.S. Bureau of Labor Statistics (the chemist figure was re-confirmed in the 20 Dec 2026 pass; the chemical-engineer figure is carried over from earlier pages). Confirm on bls.gov.",
      },
    ],
  },
  {
    group: "Certification / Non-traditional",
    steps: [
      {
        title: "Regulatory affairs, GMP / GLP and cheminformatics short courses",
        desc: "Short courses on drug-regulation documents, good manufacturing practice and chemical-data software. Useful for chemistry graduates moving into regulatory, quality or computational roles.",
        badges: ["Any chemistry / pharma degree", "Online and classroom options exist"],
        salary: "No single Indian pay figure — see the Regulatory Affairs row on the Jobs tab",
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
  {
    id: "organic-process-chemist",
    title: "Organic / Process Development Chemist (pharma and fine chemicals)",
    subtitle: "Designs and scales up the reactions that make drug intermediates and fine chemicals, improving yield and purity",
    employers: ["Pharma manufacturers", "Contract research and manufacturing firms", "Fine-chemical companies", "Agrochemical makers"],
    qualifications: ["M.Sc Organic / Medicinal Chemistry", "M.Pharm", "PhD for discovery and senior R&D roles"],
    fresherSalary: "≈ ₹4.5L average (Payscale Process Development Chemist, all levels; middle half ≈₹3.1L–₹5.1L)",
    fresherPercent: 44,
    seniorSalary: "₹12L – ₹30L (estimate)",
    seniorPercent: 70,
    verified: "search",
    verifiedNote:
      "Payscale India (2025) Process Development Chemist avg ≈₹4,50,000 (middle half ≈₹3.14L–₹5.14L); Payscale's Organic Chemist page (2026) shows avg ≈₹5,08,682 with a wide ≈₹1.9L–₹10L spread and jumbled percentile labels. Neither is split cleanly by experience, so read them as a rough guide to early pay. Senior range is an estimate.",
    details: {
      dayToDay: ["Plan and run multi-step syntheses", "Choose solvents, catalysts and temperatures", "Purify by crystallisation, distillation or chromatography", "Hand over methods to plant teams and keep GMP records"],
      growthPath: ["Chemist", "Senior scientist", "Head of process development"],
      keySkills: ["Functional-group reactions", "Reaction mechanisms", "Purification techniques", "Spectroscopy (NMR, IR, MS)"],
    },
  },
  {
    id: "medicinal-chemist",
    title: "Medicinal / Discovery Chemist",
    subtitle: "Designs and makes new drug-like molecules, then improves them by changing functional groups and shape",
    employers: ["Pharma and biotech R&D", "Contract research firms", "CSIR laboratories", "IITs and research institutes"],
    qualifications: ["M.Sc Organic / Medicinal Chemistry", "PhD for most discovery roles"],
    fresherSalary: "₹5L – ₹12L (estimate)",
    fresherPercent: 52,
    seniorSalary: "₹20L – ₹45L (estimate)",
    seniorPercent: 84,
    verified: "estimate",
    verifiedNote:
      "Payscale has no India page for 'medicinal chemist', so both ranges are estimates. The nearest Payscale benchmarks (Research Scientist ≈₹8.2L all levels, 2026; Organic Chemist ≈₹5.1L) are broad and not specific to drug discovery.",
    details: {
      dayToDay: ["Design target molecules", "Run multi-step syntheses", "Test how small changes affect activity", "Present results to biologists"],
      growthPath: ["Research associate", "Scientist", "Principal scientist / project lead"],
      keySkills: ["Organic synthesis", "Stereochemistry and isomerism", "Structure–activity thinking", "NMR and mass spectrometry"],
    },
  },
  {
    id: "qc-analytical-chemist",
    title: "Quality Control / Analytical Chemist (pharma and chemicals)",
    subtitle: "Tests raw materials and finished products by titration, chromatography and spectroscopy, and keeps the records auditors check",
    employers: ["Pharma and chemical companies", "Testing laboratories", "Food and cosmetic makers", "Instrument makers"],
    qualifications: ["B.Sc / M.Sc Chemistry", "B.Pharm", "Instrument-specific training (HPLC, GC)"],
    fresherSalary: "≈ ₹1.9L–₹2.3L entry/early-career QC Chemist (Payscale); ≈ ₹2.9L with GMP skills",
    fresherPercent: 28,
    seniorSalary: "≈ ₹4.9L experienced QC Chemist (Payscale); analytical chemist all-levels avg ≈₹3.9L",
    seniorPercent: 48,
    verified: "search",
    verifiedNote:
      "Payscale India QC Chemist: all-levels avg base ≈₹2,30,627 (2025); entry-level ≈₹1,87,352 and early-career ≈₹2,29,973 (2026); mid-career ≈₹4,06,339 (2026); experienced ≈₹4,94,348 (2025); GMP-skill page ≈₹2,85,946 (2026). The Analytical Chemist page averages ≈₹3,90,366 (2025). Self-reported base pay; bonuses come on top. Not split by pharma versus other employers.",
    details: {
      dayToDay: ["Run HPLC, GC, UV-Vis and titration samples", "Check purity against specifications", "Investigate out-of-spec results", "Keep calibration and batch records"],
      growthPath: ["Analyst", "Senior analyst", "QC / QA head"],
      keySkills: ["Chromatography and spectroscopy", "Method validation", "GMP and data integrity", "Attention to detail"],
    },
  },
  {
    id: "formulation-scientist",
    title: "Formulation / Product Development Scientist (pharma, cosmetics, food)",
    subtitle: "Turns an active molecule into a tablet, cream, syrup or food product that is stable, safe and pleasant to use",
    employers: ["Pharma manufacturers", "Cosmetic and personal-care firms", "Food and beverage companies", "Contract development firms"],
    qualifications: ["M.Pharm (Pharmaceutics)", "M.Sc Chemistry / Food Technology", "B.Pharm for junior roles"],
    fresherSalary: "≈ ₹2L starting (AmbitionBox); overall range ≈ ₹2L – ₹11.3L",
    fresherPercent: 34,
    seniorSalary: "Upper end of the reported range ≈ ₹11L; senior pay ₹15L – ₹30L (estimate)",
    seniorPercent: 66,
    verified: "search",
    verifiedNote:
      "AmbitionBox (self-reported, about 865 salaries) shows Formulation Scientist pay of ≈₹2.0L–₹11.3L a year, with an average starting figure near ₹2.0L. No Payscale page for this title was found. The senior range beyond the reported maximum is an estimate.",
    details: {
      dayToDay: ["Choose and test ingredients", "Check stability over time", "Scale a recipe from bench to batch", "Document trials for regulators"],
      growthPath: ["Executive", "Senior scientist", "Head of formulation / R&D"],
      keySkills: ["Functional groups and solubility", "Stability testing", "Analytical methods", "Regulatory documentation"],
    },
  },
  {
    id: "regulatory-affairs",
    title: "Regulatory Affairs Executive / Specialist (pharma)",
    subtitle: "Prepares and files the documents that show a drug or chemical is safe, pure and properly made, and keeps approvals current",
    employers: ["Pharma manufacturers", "Contract research firms", "Agrochemical and chemical companies", "Regulatory consultancies"],
    qualifications: ["B.Pharm / M.Pharm / M.Sc Chemistry", "Regulatory short course helpful"],
    fresherSalary: "≈ ₹2.1L – ₹7.1L (AmbitionBox, Executive Regulatory Affairs); Payscale Associate avg ≈₹4.0L",
    fresherPercent: 42,
    seniorSalary: "≈ ₹5.9L specialist · ≈ ₹13.8L manager (Payscale averages)",
    seniorPercent: 72,
    verified: "search",
    verifiedNote:
      "Payscale India: Regulatory Affairs Associate avg base ≈₹4,00,302 (2025, median ≈₹2.25L); Specialist ≈₹5,89,577 (2025); Manager ≈₹13,75,790 (2026). AmbitionBox 'Executive Regulatory Affairs' ≈₹2.1L–₹7.1L (≈2,600 salaries, all industries; one pharma listing ≈₹2.4L–₹7.2L). No Payscale page for the exact title 'Executive'.",
    details: {
      dayToDay: ["Compile product dossiers", "Answer questions from drug regulators", "Track rule changes", "Coordinate between labs, quality and legal teams"],
      growthPath: ["Executive", "Specialist", "Manager / head of regulatory"],
      keySkills: ["Reading scientific data", "Technical writing", "Knowledge of GMP and guidelines", "Attention to detail"],
    },
  },
  {
    id: "agro-specialty-chemist",
    title: "Agrochemical / Specialty-Chemical R&D Chemist",
    subtitle: "Develops and tests pesticides, dyes, flavours, fragrances and other fine chemicals, and the processes that make them",
    employers: ["Agrochemical makers", "Dye and pigment companies", "Flavour and fragrance houses", "Specialty-chemical manufacturers"],
    qualifications: ["M.Sc Organic Chemistry", "B.Tech Chemical / Chemical Technology", "PhD for senior R&D"],
    fresherSalary: "≈ ₹2.6L – ₹4.6L (Payscale Research Chemist, Mumbai/Chennai/Hyderabad city pages; thin data)",
    fresherPercent: 40,
    seniorSalary: "₹10L – ₹28L (estimate)",
    seniorPercent: 66,
    verified: "estimate",
    verifiedNote:
      "No India page for this exact role. Payscale Research Chemist city averages (2025–2026): Mumbai ≈₹2.6L, Chennai ≈₹2.9L, Kolkata ≈₹3.5L, Hyderabad ≈₹4.6L, Pune ≈₹6.5L; several pages show a zero lower bound, so the data is thin. Senior range is an estimate.",
    details: {
      dayToDay: ["Make and test new active compounds or colours", "Scale reactions and cut waste", "Run safety and stability tests", "Support plant start-ups"],
      growthPath: ["Research chemist", "Senior scientist", "R&D or plant head"],
      keySkills: ["Organic synthesis", "Process safety", "Analytical methods", "Green-chemistry thinking"],
    },
  },
  {
    id: "food-technologist",
    title: "Food Technologist / Flavour and Ingredient Scientist",
    subtitle: "Develops and checks food products, using the chemistry of fats, sugars, proteins, colours and preservatives",
    employers: ["Food and beverage companies", "Flavour and ingredient makers", "Testing laboratories", "Food-safety regulators"],
    qualifications: ["B.Sc / B.Tech Food Technology", "M.Sc Food Science / Chemistry"],
    fresherSalary: "≈ ₹3L (early-career Payscale, Chennai) – ₹4L (all-levels avg ≈₹3.96L)",
    fresherPercent: 38,
    seniorSalary: "≈ ₹5.1L mid-career avg (Payscale); senior ₹10L+ (estimate)",
    seniorPercent: 56,
    verified: "search",
    verifiedNote:
      "Payscale India (2025) Food Technologist avg base ≈₹3,96,033 (10th–90th ≈₹1.93L–₹10L); mid-career avg ≈₹5,12,043; city averages from ≈₹3.9L (Delhi, Mumbai) to ≈₹5.9L (Chennai). Careers360 shows ≈4.3 LPA; Paylab shows much lower monthly figures, so sources disagree. Senior range beyond the Payscale mid-career figure is an estimate.",
    details: {
      dayToDay: ["Develop and test recipes", "Run quality and shelf-life tests", "Check labels and additives against rules", "Solve plant and supply problems"],
      growthPath: ["Executive", "Senior technologist", "Head of product development / quality"],
      keySkills: ["Food chemistry", "Analytical testing", "Food-safety rules", "Sensory evaluation"],
    },
  },
  {
    id: "forensic-chemist",
    title: "Forensic Scientist / Toxicology Chemist",
    subtitle: "Identifies drugs, poisons, explosives and other chemical evidence using chromatography and spectroscopy",
    employers: ["State and central forensic science laboratories", "Customs and narcotics laboratories", "Private toxicology and testing labs", "Universities"],
    qualifications: ["B.Sc / M.Sc Forensic Science or Chemistry", "Recruitment tests set by each laboratory"],
    fresherSalary: "≈ ₹3L (early-career) – ₹4L (entry-level) average (Payscale)",
    fresherPercent: 36,
    seniorSalary: "≈ ₹6L mid-career average (Payscale)",
    seniorPercent: 52,
    verified: "search",
    verifiedNote:
      "Payscale India Forensic Scientist: all-levels avg base ≈₹4,51,940 (2025; 10th–90th ≈₹51k–₹20L, a very wide spread); early-career ≈₹3,00,000; mid-career ≈₹6,00,000; entry-level ≈₹4,04,521 (2026). Government posts follow their own published pay scales, which were not searched.",
    details: {
      dayToDay: ["Receive and log evidence", "Run GC-MS, HPLC and spectroscopic tests", "Write reports for courts", "Give expert evidence"],
      growthPath: ["Scientific assistant", "Scientific officer", "Senior scientific officer / director"],
      keySkills: ["Chromatography and spectroscopy", "Chain-of-custody discipline", "Report writing", "Calm under cross-examination"],
    },
  },
  {
    id: "csir-scientist",
    title: "Research Scientist in CSIR labs, IITs and IISERs (organic chemistry)",
    subtitle: "Does fundamental and applied research on new reactions, natural products, drug leads and catalysts",
    employers: ["CSIR laboratories", "IITs and IISERs", "IISc", "National research institutes"],
    qualifications: ["PhD in Chemistry or a related field", "CSIR-NET (JRF) / GATE route"],
    fresherSalary: "₹37,000/month (JRF) → ₹42,000/month (SRF) during PhD",
    fresherPercent: 40,
    seniorSalary: "Rises along fixed scientist grades or industry pay",
    seniorPercent: 78,
    verified: "public-scale",
    verifiedNote:
      "Carried over from the Periodic page: CSIR-HRDG circular, JRF ₹37,000/month rising to SRF ₹42,000/month. Pay after the PhD depends on the employer and was not searched.",
    details: {
      dayToDay: ["Design and run experiments", "Analyse spectra and data", "Publish papers and guide students"],
      growthPath: ["PhD scholar", "Postdoctoral fellow", "Scientist / professor"],
      keySkills: ["Reaction design", "Spectroscopy", "Research design", "Scientific writing"],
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
    title: "US — Chemicals, pharma, food and forensic science",
    entries: [
      {
        title: "Chemist",
        desc: "Analyses and develops chemicals, drugs and materials, from quality control to research.",
        badges: ["Bachelor's degree for entry, often more for research", "F-1 OPT / H-1B routes"],
        salary: "$91,240 median (BLS, May 2025)",
        inrTag: "≈ ₹78L (rough, rate-dependent)",
        verified: "search",
        verifiedNote:
          "BLS Occupational Outlook Handbook, via web-search summary (re-confirmed in the 20 Dec 2026 pass). The handbook's combined 'chemists and materials scientists' group shows a median of about $95,060 and growth of 7% for 2025–2035, which is a different grouping. Confirm on bls.gov.",
      },
      {
        title: "Agricultural and Food Scientist",
        desc: "Studies food and crop chemistry to improve safety, nutrition, flavour and shelf life.",
        badges: ["Bachelor's for entry, often master's or PhD", "F-1 OPT / H-1B routes"],
        salary: "$78,770 median (BLS, May 2024)",
        inrTag: "≈ ₹67L (rough, rate-dependent)",
        verified: "search",
        verifiedNote:
          "BLS Occupational Outlook Handbook, via web-search summary: median $78,770 for May 2024 (about 38,700 jobs; 6% growth projected 2024–2034). No May 2025 figure was found, so this is the latest seen, not the latest possible. Confirm on bls.gov.",
      },
      {
        title: "Forensic Science Technician",
        desc: "Collects and analyses physical evidence, including drugs and chemical traces, for investigations and courts.",
        badges: ["Bachelor's degree typical (associate's for some posts)", "Often citizenship / background-check rules"],
        salary: "$72,060 median (BLS, May 2025)",
        inrTag: "≈ ₹61L (rough, rate-dependent)",
        verified: "search",
        verifiedNote:
          "BLS Occupational Outlook Handbook, via web-search summary: median $72,060 for May 2025 (up from $67,440 in May 2024; about 20,100 jobs). Many posts have citizenship or security rules that foreign students may not meet — check the employer.",
      },
      {
        title: "Chemical Engineer",
        desc: "Designs plants for drugs, polymers, fuels and specialty chemicals, choosing conditions for safety and yield.",
        badges: ["Bachelor's degree typical", "F-1 OPT / H-1B routes"],
        salary: "$125,040 median (BLS, May 2025)",
        inrTag: "≈ ₹1.06Cr (rough, rate-dependent)",
        verified: "search",
        verifiedNote: "Carried over from the Thermodynamics, Equilibrium, Solutions and Bonding pages (BLS handbook via web-search summaries). Confirm on bls.gov.",
      },
    ],
  },
  {
    country: "Canada",
    flag: "🇨🇦",
    title: "Canada — Chemistry, forensic and process industries",
    entries: [
      {
        title: "Chemist",
        desc: "Works in laboratories for industry, government and universities, from analysis to product development.",
        badges: ["Degree in chemistry typical", "Work-permit / Express Entry routes"],
        salary: "C$38.46/hour national median (Job Bank)",
        inrTag: "Convert at the live CAD rate",
        verified: "search",
        verifiedNote:
          "Government of Canada Job Bank wage page for Chemists (national row, updated Nov 2025, via web-search summary; low C$24.00, high C$65.93). Provincial medians differ (for example Edmonton C$44.91, Winnipeg C$38.88). Visa and licensing rules were not researched — check official sites.",
      },
      {
        title: "Forensic Laboratory Technician",
        desc: "Prepares and analyses samples in forensic laboratories under chemists and scientists.",
        badges: ["College diploma or degree", "Work-permit / Express Entry routes"],
        salary: "C$29.80/hour national median (Job Bank)",
        inrTag: "Convert at the live CAD rate",
        verified: "search",
        verifiedNote:
          "Job Bank wage page for Forensic Laboratory Technician (chemical technologists group, national median C$29.80, range C$21.00–C$47.69), via web-search summary. No separate Job Bank wage series for forensic or pharmaceutical chemists was found. Many posts need security clearance.",
      },
      {
        title: "Chemical Engineer",
        desc: "Works in refining, chemicals, water and energy projects.",
        badges: ["Licensing: provincial engineering body", "Work-permit / Express Entry routes"],
        salary: "C$51.92/hour national median (Job Bank)",
        inrTag: "Convert at the live CAD rate",
        verified: "search",
        verifiedNote:
          "Carried over from the Equilibrium, Solutions and Bonding pages: Government of Canada Job Bank wage page for Chemical Engineers (low C$27.45, high C$76.92). Provincial medians are lower.",
      },
    ],
  },
];

// ----------------------------------------------------------------------------
// 5. INDUSTRIES
// ----------------------------------------------------------------------------
export const INDUSTRIES = [
  {
    id: "pharma",
    title: "Pharmaceuticals and Drug Discovery",
    desc: "Almost every drug is an organic molecule, and its activity depends on its functional groups, shape and stereochemistry. India's pharmaceutical exports reached about US$30.47 billion in FY25, up 9.4% (IBEF), with about 75% from formulations and biologicals. India has about 500 API (active pharmaceutical ingredient) makers, roughly 8% of the global API industry (PIB). A PLI scheme for 41 key starting materials and APIs has an outlay of ₹6,940 crore to 2029-30, and a separate pharma PLI has an outlay of about ₹15,000 crore (via IBEF summaries); IBEF also reports a ₹60,000 crore API push announced on 5 Dec 2025 (single source, so confirm). Outlays are not the same as plants running.",
    companies: ["Large pharma makers", "Bulk-drug (API) makers", "Contract research and manufacturing firms", "Drug-discovery start-ups"],
  },
  {
    id: "agrochemicals",
    title: "Agrochemicals and Crop Protection",
    desc: "Herbicides, insecticides and fungicides are designed organic molecules, tuned by changing functional groups. India exported about US$3.3 billion of agrochemicals in FY25, making it the third-largest exporter after China and the US (Agro-Chemicals Federation of India report, via IBEF and Business Standard). Estimates of the domestic market range from about US$9 billion to US$10.8 billion depending on the source, and forecasts cluster around 5–8% growth a year.",
    companies: ["Agrochemical makers", "Intermediate and technical-grade producers", "Formulation companies", "Contract research firms"],
  },
  {
    id: "specialty",
    title: "Specialty and Fine Chemicals, Dyes and Pigments",
    desc: "Dyes, pigments, additives, intermediates and performance chemicals are made by multi-step organic synthesis. IBEF classes the chemical sector into bulk chemicals, agrochemicals, specialty chemicals, polymers, petrochemicals and fertilisers. India's share of global chemicals consumption was about 3–3.5% in 2023 (NITI Aayog, July 2025), and the government's stated goal is a 5–6% share of the global chemical value chain by 2030. IBEF sector-size figures differ by series (about US$220 billion in one May 2025 infographic, US$278 billion for FY24 in another), so no single size is quoted here.",
    companies: ["Specialty-chemical makers", "Dye and pigment companies", "Fine-chemical and intermediate producers", "Chemical parks and clusters"],
  },
  {
    id: "polymers-petrochem",
    title: "Polymers, Plastics and Petrochemicals",
    desc: "Petroleum is a mixture of alkanes, alkenes and aromatics, and refineries and crackers turn it into the building blocks of plastics, fibres and solvents. Fractional distillation, which you met in the purification station, is the first step in a refinery. (No sector figures were searched.)",
    companies: ["Refiners", "Petrochemical makers", "Plastics and packaging makers", "Paint and coatings firms"],
  },
  {
    id: "food-flavour",
    title: "Food, Flavours, Fragrances and Cosmetics",
    desc: "Flavours and scents are often small organic molecules with esters, aldehydes and ketones, and food and cosmetic quality depends on fats, sugars, preservatives and colours. Companies test and develop these with chromatography and spectroscopy. (No sector figures were searched.)",
    companies: ["Food and beverage companies", "Flavour and fragrance houses", "Cosmetic and personal-care makers", "Testing laboratories"],
  },
  {
    id: "forensics-testing",
    title: "Forensics, Toxicology and Testing Laboratories",
    desc: "Crime laboratories, customs labs and food, drug and environmental testing labs identify unknown organic compounds using the same ideas as the Lassaigne's test, TLC and chromatography. (No sector figures were searched.)",
    companies: ["State and central forensic laboratories", "Customs and narcotics labs", "Private testing laboratories", "Instrument makers"],
  },
  {
    id: "green-chem",
    title: "Green Chemistry, Biofuels and Sustainable Materials",
    desc: "Chemists are redesigning reactions to use safer solvents, fewer steps and renewable feedstocks, and are making biofuels and biodegradable plastics from plant material. These careers use the same functional-group and isomer thinking, applied to waste reduction. (No sector figures were searched.)",
    companies: ["Biofuel and bio-based chemical firms", "Research institutes", "Specialty-chemical R&D teams", "Waste and water-treatment companies"],
  },
];

// ----------------------------------------------------------------------------
// 6. SKILLS EMPLOYERS WANT + FREE RESOURCES
// ----------------------------------------------------------------------------
export const SKILLS = [
  {
    id: "structure-naming",
    color: "#22d3ee",
    name: "Drawing, Naming and Reading Structures",
    why: "Every lab and plant speaks in structures. Reading a skeletal formula, giving the IUPAC name and spotting the functional groups is the first step in any organic task.",
    topics: ["IUPAC naming", "Skeletal formulas", "Functional groups", "Isomer spotting"],
    priority: "High",
    percent: 92,
  },
  {
    id: "mechanisms",
    color: "#a78bfa",
    name: "Reaction Thinking: Mechanisms and Synthesis Planning",
    why: "Chemists predict what a molecule will do by tracking electrons, which is how new drugs and materials are planned on paper first.",
    topics: ["Electron movement", "Reactive intermediates", "Retrosynthesis", "Selectivity"],
    priority: "High",
    percent: 86,
  },
  {
    id: "analysis",
    color: "#fb923c",
    name: "Spectroscopy and Chromatography",
    why: "NMR, IR, mass spectra, TLC, GC and HPLC are how labs prove what a compound is and how pure it is.",
    topics: ["IR and NMR basics", "Mass spectra", "TLC and Rf", "HPLC / GC"],
    priority: "High",
    percent: 84,
  },
  {
    id: "lab-technique",
    color: "#4ade80",
    name: "Safe Lab Technique and Purification",
    why: "Crystallisation, distillation, extraction and chromatography are daily jobs in synthesis and QC labs, and safe handling is non-negotiable.",
    topics: ["Crystallisation", "Distillation", "Extraction", "Lab safety and waste"],
    priority: "High",
    percent: 80,
  },
  {
    id: "chem-software",
    color: "#fbbf24",
    name: "Chemistry Software and Data Basics",
    why: "Drawing tools, free molecule databases and basic Python help chemists draw, search and analyse structures faster. This is the doorway to cheminformatics and computer-aided drug design.",
    topics: ["Structure drawing tools", "Chemical databases", "Python basics", "Plotting data"],
    priority: "Medium",
    percent: 70,
  },
  {
    id: "documentation",
    color: "#f87171",
    name: "Documentation, GMP and Scientific Writing",
    why: "Pharma, food and forensic labs run on records. Clear notebooks, reports and regulatory-style writing are skills employers check in interviews.",
    topics: ["Lab notebooks", "GMP and data integrity", "Short technical reports", "Reading papers"],
    priority: "Medium",
    percent: 68,
  },
];

export const FREE_RESOURCES = [
  {
    name: "Your Class 11 Chemistry textbook: the organic chemistry chapter",
    provider: "NCERT / State textbook corporation",
    type: "Textbook",
    desc: "Use it as the main reference for this unit. Practise naming and drawing every example, and work through the end-of-chapter questions twice.",
  },
  {
    name: "PubChem",
    provider: "U.S. National Library of Medicine (pubchem.ncbi.nlm.nih.gov)",
    type: "Database",
    desc: "Free. Search any compound by name or formula and see its structure, IUPAC name, formula and properties. Check your own answers from the naming machine against it.",
  },
  {
    name: "A free online molecule editor (for example MolView)",
    provider: "Open web tool (molview.org)",
    type: "Software",
    desc: "Free. Draw skeletal structures, convert them to names and 3D models, and compare isomers. Check the site for current features and terms.",
  },
  {
    name: "Organic chemistry and spectroscopy courses",
    provider: "NPTEL / SWAYAM (IIT-led)",
    type: "Video course",
    desc: "IIT faculty courses on organic chemistry and spectroscopy. Search the current catalogue at nptel.ac.in — run dates change, and certificate exams may carry a fee.",
  },
  {
    name: "IUPAC nomenclature recommendations",
    provider: "IUPAC (iupac.org)",
    type: "Reference",
    desc: "The official naming rules. Too detailed to read end to end, but use it to settle any naming argument. Check the site for the current edition.",
  },
  {
    name: "An isomer model-kit project",
    provider: "You",
    type: "Project",
    desc: "Use a school model kit or toothpicks and clay balls to build all isomers of C₄H₁₀ and C₅H₁₂, then a pair of mirror-image molecules. Photograph each, name it, and say which kind of isomerism it shows.",
  },
];

// ----------------------------------------------------------------------------
// 7. EXAMS — shared list (one place to update when dates change) plus
//    GPAT and NIPER JEE.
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
  {
    badge: "NIPER JEE",
    color: "#f97316",
    title: "NIPER Joint Entrance Examination",
    desc: "Entrance for M.S. (Pharm), M.Pharm, M.Tech (Pharm), MBA (Pharm) and PhD programmes at the National Institutes of Pharmaceutical Education and Research. Sources in the 20 Dec 2026 pass disagreed on whether a GPAT / GATE / NET score is compulsory for each programme and on exact dates, so read the official NIPER notification before applying.",
    meta: ["After B.Pharm / M.Sc", "National level", "Pharma postgraduate entry"],
  },
];
