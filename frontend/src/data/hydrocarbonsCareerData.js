// ============================================================================
// HYDROCARBONS (Class 11, Unit 13) — CAREER PAGE DATA
// ============================================================================
// This page leans on the hydrocarbon careers: oil refining, petrochemicals,
// petroleum engineering, polymers, fuels and biofuels. Entries identical to
// earlier career pages are IMPORTED from organicCareerData.js and
// reactionsCareerData.js so their verification notes stay in one place; only
// the 'why this matters' blurb is rewritten for hydrocarbons.
//
// VERIFICATION KEY — every object below carries a `verified` field:
//   "search"       = taken from a web search in the 22 Dec 2026 research pass,
//                    or carried over from the earlier pages (which say so).
//   "public-scale" = a fixed, published government or public-sector pay scale
//                    (IOCL notice, CSIR circular), not a market estimate.
//   "estimate"     = NOT independently verified. General knowledge or weak
//                    secondary sources. Treat as a placeholder and re-check
//                    before presenting to students as fact.
// All Indian figures are annual CTC / base pay in INR unless marked otherwise.
// "%" fields are 0–100 values for the progress-bar UI — a rough relative
// indicator, NOT an official statistic. USD/CAD→INR conversions are rough.
//
// Search tools returned summaries, not the pages themselves, so every "search"
// note says or implies "confirm on the source". The one exception is the IOCL
// GATE-2024 advertisement, whose text was read directly.
//
// HONEST GAPS (22 Dec 2026 pass): the IOCL notice read was the GATE-2024 one
// (dated 11 June 2024), and no later notice was checked; Payscale's Indian
// petroleum-engineer figure is an all-experience average, not a fresher one;
// no India pay data was searched for biofuel, hydrogen or process-safety roles;
// chemical-sector size figures come from reports with different scopes and are
// not added together; CIPET B.Tech rules differ by centre; only the US and
// Canada were researched for jobs abroad.
// ============================================================================

import {
  UG_COURSES as ORG_UG,
  JOBS_INDIA as ORG_JOBS,
  JOBS_ABROAD as ORG_ABROAD,
  EXAMS as ORG_EXAMS,
} from "./organicCareerData";
import {
  JOBS_INDIA as RXN_JOBS,
  JOBS_ABROAD as RXN_ABROAD,
} from "./reactionsCareerData";

const pick = (list, id, patch = {}) => ({ ...list.find((x) => x.id === id), ...patch });
const abroad = (list, ci, title) => list[ci].entries.find((e) => e.title === title);

// ----------------------------------------------------------------------------
// 1. UNDERGRADUATE COURSES
// ----------------------------------------------------------------------------
export const UG_COURSES = [
  pick(ORG_UG, "btech-chemical", {
    whyBlurb:
      "Refineries and petrochemical plants are chemical engineering at its largest: distilling crude oil, cracking long alkanes and turning alkenes and aromatics into polymers and fine chemicals. In IOCL's GATE-2024 notice, Chemical Engineering (including petrochemicals, polymer and plastics) was an eligible discipline.",
  }),
  {
    id: "petroleum-engg",
    title: "B.Tech Petroleum Engineering / Petrochemical Engineering",
    subtitle: "4 yrs · IIT (ISM) Dhanbad, RGIPT, UPES and a small number of other institutes",
    entranceExams: ["JEE Main + Advanced (IIT ISM; RGIPT per its brochure)", "UPESEAT / JEE (UPES)"],
    duration: "4 years",
    salary: "≈ ₹8.1L average for petroleum engineers (all experience levels, Payscale 2026) — not a fresher figure",
    salaryPercent: 52,
    verified: "search",
    verifiedNote:
      "Payscale India 2026 via web-search summary: average base ≈₹8.09L, 10th–90th percentile ≈₹1.21L–₹50L (very wide). Admission routes came from aggregator sites, and the official 2026–27 brochures and dates were not confirmed. Important: IOCL's GATE-2024 notice EXCLUDED Petroleum Engineering from its Chemical Engineering discipline, so check which employers accept your branch.",
    whyBlurb:
      "Petroleum is a mixture of hydrocarbons. This course covers finding it, drilling for it and producing it; petrochemical programmes cover what happens next, when it is cracked and converted.",
    details: {
      topColleges: ["IIT (ISM) Dhanbad", "RGIPT, Jais", "UPES, Dehradun"],
      careerExits: ["Upstream oil and gas", "Drilling and production", "Refining and petrochemicals (branch-dependent)", "M.Tech / MS"],
      keySubjects: ["Hydrocarbon chemistry", "Reservoir and production engineering", "Thermodynamics", "Fluid mechanics"],
      furtherStudy: ["M.Tech (GATE)", "MS abroad", "MBA (energy)"],
    },
  },
  {
    id: "cipet-plastics",
    title: "Diploma / B.Tech in Plastics Technology (CIPET)",
    subtitle: "Central Institute of Petrochemicals Engineering and Technology centres across India",
    entranceExams: ["CIPET JEE (diplomas)", "Centre / affiliating-university routes (B.Tech)"],
    duration: "3–4 years",
    salary: "≈ ₹2L – ₹4L (fresher, estimate)",
    salaryPercent: 32,
    verified: "estimate",
    verifiedNote:
      "Pay NOT searched for this course. Search results (aggregator sites) said diploma entry is by the computer-based CIPET JEE and B.Tech rules vary by centre (for example some use a state entrance test). Check cipet.gov.in for the current notification.",
    whyBlurb:
      "Alkene monomers become polythene, polypropene and PVC. Plastics technologists design, process and test these materials and work on recycling them.",
    details: {
      topColleges: ["CIPET centres (check the one you want)"],
      careerExits: ["Plastics processing", "Mould design", "Quality testing", "Recycling firms", "Further study"],
      keySubjects: ["Polymer chemistry", "Plastics processing", "Mould technology", "Materials testing"],
      furtherStudy: ["Post-diploma courses", "B.Tech lateral entry", "M.Tech Polymer / Plastics"],
    },
  },
  pick(ORG_UG, "bsc-chemistry", {
    whyBlurb:
      "Hydrocarbons are where organic chemistry starts. A chemistry degree goes on to naming, isomerism, mechanisms and aromatic substitution, then to analysis and research.",
  }),
  pick(ORG_UG, "bs-ms-iiser", {
    whyBlurb:
      "A research-first route into catalysis and physical organic chemistry: how to break a C–H bond selectively is still an active research question.",
  }),
];

// ----------------------------------------------------------------------------
// 2. PG / RESEARCH PATHWAY
// ----------------------------------------------------------------------------
export const PG_STEPS = [
  {
    group: "M.Sc / M.Tech",
    steps: [
      {
        title: "M.Sc Chemistry (Organic / Industrial / Physical)",
        desc: "Mechanisms, catalysis, spectroscopy and industrial chemistry, including the chemistry of fuels and petrochemicals.",
        badges: ["IIT JAM (Chemistry)", "CUET-PG"],
        salary: "Direct-job pay ≈ ₹3L – ₹7L (estimate)",
        tag: "Chemistry-track",
        verified: "estimate",
        verifiedNote: "Salary NOT independently verified. Exam details are on the Exams tab.",
      },
      {
        title: "M.Tech Chemical / Petroleum Refining / Petrochemical Engineering",
        desc: "Reactor design, catalytic cracking and reforming, separation processes and plant safety.",
        badges: ["GATE (CH or PE paper)", "Institute entrance tests"],
        salary: "₹6L – ₹14L (estimate)",
        tag: "Refinery-track",
        verified: "estimate",
        verifiedNote: "NOT independently searched. Programme names, accepted GATE papers and placements differ between institutes.",
      },
      {
        title: "M.Tech / M.Sc Polymer Science and Technology",
        desc: "How alkenes and other monomers become plastics, rubbers and fibres, and how to control their properties.",
        badges: ["GATE / institute tests"],
        salary: "₹4L – ₹9L (estimate)",
        tag: "Materials-track",
        verified: "estimate",
        verifiedNote: "NOT independently searched.",
      },
    ],
  },
  {
    group: "PhD",
    steps: [
      {
        title: "PhD in Catalysis, Organic Chemistry, Fuels or Chemical Engineering",
        desc: "4–6 years designing catalysts, studying C–H activation, cleaner fuels or new polymers.",
        badges: ["CSIR-NET (JRF)", "GATE", "Institute entrance tests"],
        salary: "₹37,000/month fellowship → ₹42,000/month as SRF",
        tag: "Deep research",
        verified: "public-scale",
        verifiedNote:
          "CSIR-HRDG circular (carried over from the earlier career pages): JRF ₹37,000/month rising to SRF ₹42,000/month plus annual contingency and HRA.",
      },
    ],
  },
  {
    group: "International",
    steps: [
      {
        title: "MS / PhD Abroad (Petroleum, Chemical Engineering, Catalysis or Polymer Science)",
        desc: "Research groups work on refining, carbon capture, catalysis, polymers and recycling.",
        badges: ["GRE (often optional)", "IELTS/TOEFL"],
        salary: "US median pay: petroleum engineer $144,910 (BLS, May 2025)",
        tag: "Global track",
        verified: "search",
        verifiedNote:
          "U.S. Bureau of Labor Statistics Occupational Outlook Handbook via web-search summary: median $144,910 for May 2025. The handbook projects only 2% employment growth for 2025–2035, slower than average. Confirm on bls.gov.",
      },
    ],
  },
  {
    group: "Certification / Non-traditional",
    steps: [
      {
        title: "Process-safety, fire-safety and analytical-instrument short courses",
        desc: "Flammable gases and liquids need trained people. Short courses cover hazard study, permits to work and instruments such as gas chromatography.",
        badges: ["Any chemistry / engineering background", "Online and classroom options exist"],
        salary: "No single Indian pay figure — see the Jobs tab (estimate)",
        tag: "Skills track",
        verified: "estimate",
        verifiedNote:
          "NOT researched as a course. Providers and fees change, so check the current catalogue of a recognised provider before choosing.",
      },
    ],
  },
];

// ----------------------------------------------------------------------------
// 3. JOBS — INDIA
// ----------------------------------------------------------------------------
export const JOBS_INDIA = [
  {
    id: "psu-refinery-officer",
    title: "Engineer / Officer at a public-sector oil company (for example IndianOil)",
    subtitle: "Runs and improves refinery, pipeline and petrochemical units. Entry is through GATE, then group discussion and interview",
    employers: ["Indian Oil (IOCL)", "Other public-sector oil and gas companies (check each notice)"],
    qualifications: ["B.E / B.Tech in an eligible discipline", "Qualified GATE in that paper"],
    fresherSalary: "Starting basic ₹50,000/month + DA and allowances (IOCL scale ₹50,000–₹1,60,000)",
    fresherPercent: 68,
    seniorSalary: "Higher grades and scales with promotion (estimate)",
    seniorPercent: 82,
    verified: "public-scale",
    verifiedNote:
      "Read directly from IOCL's advertisement for recruitment through GATE-2024 (DP/5/5/Open, 11 June 2024): basic ₹50,000 in the ₹50,000–1,60,000 scale plus allowances, with a three-year service bond (₹3 lakh; ₹50,000 for reserved categories). Chemical Engineering (CH) included petrochemicals, polymer and plastics and EXCLUDED petroleum engineering. Terms change each year — read the current notice.",
    details: {
      dayToDay: ["Keep distillation, cracking and reforming units running", "Watch temperatures, pressures and product quality", "Plan shutdowns and maintenance", "Follow strict safety rules"],
      growthPath: ["Engineer / Officer", "Unit manager", "Plant or refinery leadership"],
      keySkills: ["Hydrocarbon reactions", "Process control", "Safety", "Teamwork in shifts"],
    },
  },
  {
    id: "petroleum-engineer",
    title: "Petroleum / Reservoir / Drilling Engineer",
    subtitle: "Finds and produces crude oil and natural gas, on land and offshore",
    employers: ["Exploration and production companies", "Oilfield service firms", "Consultancies"],
    qualifications: ["B.Tech Petroleum Engineering", "Some roles accept other engineering branches"],
    fresherSalary: "≈ ₹8.1L average across all experience (Payscale 2026); fresher pay is usually lower",
    fresherPercent: 52,
    seniorSalary: "₹20L – ₹50L (estimate)",
    seniorPercent: 82,
    verified: "search",
    verifiedNote:
      "Payscale India 2026 via web-search summary: average base ≈₹8.09L, 10th–90th ≈₹1.21L–₹50L; Salary.com (April 2025) median ≈₹8.01L. These are all-experience figures. The senior range is an estimate. Jobs rise and fall with oil prices.",
    details: {
      dayToDay: ["Plan wells and production", "Study rock and fluid data", "Work shifts at field or offshore sites", "Manage safety and costs"],
      growthPath: ["Field engineer", "Senior engineer", "Asset or operations manager"],
      keySkills: ["Hydrocarbon properties", "Thermodynamics", "Data analysis", "Field safety"],
    },
  },
  {
    id: "process-engineer",
    title: "Chemical / Process Engineer (petrochemicals and specialty chemicals)",
    subtitle: "Turns alkenes and aromatics into polymers, solvents and intermediates, improving yield, energy use and safety",
    employers: ["Petrochemical makers", "Specialty-chemical plants", "Engineering and design consultancies"],
    qualifications: ["B.Tech Chemical Engineering", "M.Tech for design and R&D"],
    fresherSalary: "≈ ₹3L (Payscale entry-level Chemical Process Engineer base)",
    fresherPercent: 40,
    seniorSalary: "≈ ₹11.5L average for Senior Process Engineer (Payscale; wide spread)",
    seniorPercent: 62,
    verified: "search",
    verifiedNote:
      "Payscale India via web-search summary: entry-level Chemical Process Engineer base ≈₹3.03L; Senior Process Engineer average ≈₹11.48L. These are general figures, not refinery-specific. Indeed (7 July 2026) gives ≈₹6.49L for process engineers overall, from only 47 salaries.",
    details: {
      dayToDay: ["Balance mass and energy across a unit", "Troubleshoot off-spec product", "Cut fuel use and waste", "Write safe operating procedures"],
      growthPath: ["Process engineer", "Senior process engineer", "Technical manager"],
      keySkills: ["Addition and substitution reactions", "Cracking and polymerisation", "Spreadsheets and process software", "Hazard study"],
    },
  },
  pick(RXN_JOBS, "polymer-chemist", {
    subtitle: "Joins alkene monomers into polythene, polypropene, PVC and speciality polymers, then tests how the material behaves",
  }),
  pick(ORG_JOBS, "qc-analytical-chemist", {
    title: "Quality Control / Analytical Chemist (fuels, petrochemicals and chemicals)",
    subtitle: "Tests petrol, diesel, gases and chemical products with chromatography and spectroscopy, and keeps the records auditors check",
  }),
  {
    id: "biofuel-hydrogen",
    title: "Biofuel / Hydrogen / Clean-Fuel Chemist or Engineer",
    subtitle: "Works on ethanol blending, biodiesel, biogas, hydrogen and cleaner ways to use hydrocarbons",
    employers: ["Ethanol and biofuel producers", "Energy companies' clean-fuel teams", "CSIR and research institutes", "Start-ups"],
    qualifications: ["M.Sc Chemistry", "B.Tech Chemical / Biotechnology / Energy"],
    fresherSalary: "₹3.5L – ₹7L (estimate)",
    fresherPercent: 42,
    seniorSalary: "₹14L – ₹30L (estimate)",
    seniorPercent: 68,
    verified: "estimate",
    verifiedNote:
      "Pay NOT searched. The field is growing (India reached 20% ethanol blending in 2025 and targets 5 million tonnes a year of green hydrogen by 2030), but that does not tell you salaries. Both ranges are placeholders.",
    details: {
      dayToDay: ["Test fuel blends", "Improve fermentation or catalytic steps", "Measure emissions and efficiency", "Scale up from lab to pilot plant"],
      growthPath: ["Research associate", "Scientist / engineer", "Project lead"],
      keySkills: ["Combustion chemistry", "Catalysis", "Analytical methods", "Safety with flammable gases"],
    },
  },
  pick(ORG_JOBS, "csir-scientist", {
    title: "Research Scientist in CSIR labs, IITs and IISERs (catalysis and fuels)",
    subtitle: "Researches catalysts, cleaner fuels and new ways to convert hydrocarbons into useful chemicals",
  }),
];

// ----------------------------------------------------------------------------
// 4. JOBS — ABROAD (grouped by country)
// ----------------------------------------------------------------------------
export const JOBS_ABROAD = [
  {
    country: "United States",
    flag: "🇺🇸",
    title: "US — Oil and gas, petrochemicals and materials",
    entries: [
      {
        title: "Petroleum Engineer",
        desc: "Designs ways to bring oil and gas out of the ground efficiently and safely.",
        badges: ["Bachelor's degree typical", "F-1 OPT / H-1B routes"],
        salary: "$144,910 median (BLS, May 2025)",
        inrTag: "≈ ₹1.2Cr (rough, rate-dependent)",
        verified: "search",
        verifiedNote:
          "BLS Occupational Outlook Handbook, via web-search summary: median $144,910 for May 2025; oil and gas extraction $180,080. Employment growth projected at only 2% for 2025–2035, slower than average. Confirm on bls.gov.",
      },
      abroad(ORG_ABROAD, 0, "Chemical Engineer"),
      abroad(ORG_ABROAD, 0, "Chemist"),
      abroad(RXN_ABROAD, 0, "Materials Scientist"),
    ],
  },
  {
    country: "Canada",
    flag: "🇨🇦",
    title: "Canada — Oil, gas and process industries",
    entries: [
      {
        title: "Petroleum Engineer",
        desc: "Plans and manages oil and gas production, much of it in Alberta.",
        badges: ["Licensing: provincial engineering body", "Work-permit / Express Entry routes"],
        salary: "C$64.90/hour national median (Job Bank)",
        inrTag: "Convert at the live CAD rate",
        verified: "search",
        verifiedNote:
          "Government of Canada Job Bank wage page (NOC 21332), updated 19 Nov 2025, via web-search summary: low C$46.25, median C$64.90, high C$96.15; Alberta median C$66.35. Visa and licensing rules were not researched.",
      },
      abroad(ORG_ABROAD, 1, "Chemical Engineer"),
      abroad(ORG_ABROAD, 1, "Chemist"),
    ],
  },
];

// ----------------------------------------------------------------------------
// 5. INDUSTRIES
// ----------------------------------------------------------------------------
export const INDUSTRIES = [
  {
    id: "refining",
    title: "Oil Refining and Fuels",
    desc: "Crude oil is mostly hydrocarbons. Refineries separate it by boiling point, then crack long alkanes and reshape molecules into LPG, petrol, diesel and jet fuel. PPAC data, via a search summary, show 23 refineries with 267.1 million tonnes a year of capacity on 1 April 2026; a government projection puts it at about 309.5 million tonnes by 2030.",
    companies: ["Public-sector refiners", "Private refiners", "Pipeline and marketing companies", "Engineering contractors"],
  },
  {
    id: "petrochem",
    title: "Petrochemicals",
    desc: "Ethene, propene, butadiene, benzene, toluene and xylene are the building blocks of plastics, fibres, rubbers and solvents. The Petroleum Minister has projected India's petrochemical capacity rising from about 29.6 to 46 million tonnes by 2030 (as reported by S&P Global, October 2024; seen via a search summary). NITI Aayog (July 2025) puts the wider chemicals sector at about US$220 billion in 2023, growing to US$400–450 billion by 2030; that covers all chemicals, not only petrochemicals.",
    companies: ["Cracker and aromatics plants", "Polymer makers", "Solvent and intermediate producers", "Chemical clusters"],
  },
  {
    id: "polymers",
    title: "Polymers, Plastics and Rubber",
    desc: "Addition polymerisation of alkenes gives polythene, polypropene, PVC and polystyrene. The other side of the job is now just as important: recycling, biodegradable materials and reducing plastic waste. (No sector figures were searched.)",
    companies: ["Plastics processors", "Packaging firms", "Tyre and rubber makers", "Recycling companies"],
  },
  {
    id: "biofuels",
    title: "Ethanol Blending and Biofuels",
    desc: "India reached its target of 20% ethanol in petrol in 2025, about five years early. Making, testing and blending bio-based fuels needs chemists and engineers who understand combustion and fuel properties.",
    companies: ["Sugar and grain ethanol producers", "Oil marketing companies", "Biogas firms", "Test laboratories"],
  },
  {
    id: "hydrogen",
    title: "Hydrogen and Cleaner Energy",
    desc: "Hydrogen is not a hydrocarbon, but it is central to refining and hydrogenation, the addition reaction you met with alkenes. The National Green Hydrogen Mission aims for 5 million tonnes a year of green hydrogen by 2030.",
    companies: ["Energy companies", "Electrolyser and equipment makers", "Research institutes", "Start-ups"],
  },
  {
    id: "aromatics-fine",
    title: "Dyes, Drugs and Fine Chemicals from Aromatics",
    desc: "Electrophilic substitution (nitration, sulphonation, halogenation and Friedel–Crafts) turns benzene and toluene into intermediates for dyes, medicines, detergents and more. Benzene is toxic, so plants handle it in closed systems with strict monitoring. (No sector figures were searched.)",
    companies: ["Dye and pigment makers", "Drug-intermediate producers", "Detergent-chemical makers", "Specialty-chemical firms"],
  },
];

// ----------------------------------------------------------------------------
// 6. SKILLS EMPLOYERS WANT + FREE RESOURCES
// ----------------------------------------------------------------------------
export const SKILLS = [
  {
    id: "naming-structures",
    color: "#f472b6",
    name: "Naming and Drawing Hydrocarbons",
    why: "Every datasheet, patent and plant drawing uses structures and IUPAC names. Read them fluently and you can talk to any chemist or engineer.",
    topics: ["IUPAC names", "Isomers", "Skeletal structures", "Homologous series"],
    priority: "High",
    percent: 86,
  },
  {
    id: "reaction-prediction",
    color: "#a78bfa",
    name: "Predicting Reactions and Products",
    why: "Knowing whether a compound substitutes, adds, cracks or polymerises, and where a new group goes, is the daily thinking of process and research chemists.",
    topics: ["Radical substitution", "Electrophilic addition", "Markovnikov's rule", "Aromatic substitution"],
    priority: "High",
    percent: 84,
  },
  {
    id: "process-safety",
    color: "#f87171",
    name: "Flammables and Process Safety",
    why: "Hydrocarbons burn, gases can explode and benzene causes cancer. Safety habits matter more than anything else in refineries and labs.",
    topics: ["Flammability and ignition", "Ventilation", "Toxic and carcinogenic chemicals", "Emergency response"],
    priority: "High",
    percent: 92,
  },
  {
    id: "stoichiometry",
    color: "#22d3ee",
    name: "Combustion, Stoichiometry and Energy",
    why: "Balancing combustion and tracking heat and mass is the base of fuel testing and plant design.",
    topics: ["Balancing equations", "Mole calculations", "Heat of combustion", "Mass balance"],
    priority: "High",
    percent: 80,
  },
  {
    id: "analysis",
    color: "#4ade80",
    name: "Instrumental Analysis",
    why: "Gas chromatography and spectroscopy show what is really in a fuel or product. Analysts who can run and interpret them are useful everywhere.",
    topics: ["Gas chromatography", "IR spectroscopy", "Sampling", "Calibration and records"],
    priority: "Medium",
    percent: 70,
  },
  {
    id: "data-software",
    color: "#fbbf24",
    name: "Data and Software Basics",
    why: "Plants and labs generate a lot of data. Spreadsheets, plotting and basic Python help you spot problems early.",
    topics: ["Spreadsheets", "Plotting", "Python basics", "Structure drawing tools"],
    priority: "Medium",
    percent: 66,
  },
];

export const FREE_RESOURCES = [
  {
    name: "Your Class 11 Chemistry textbook: the hydrocarbons chapter",
    provider: "NCERT / State textbook corporation",
    type: "Textbook",
    desc: "Your main reference. Write out each preparation and reaction from memory, then check it.",
  },
  {
    name: "Organic and chemical-engineering courses",
    provider: "NPTEL / SWAYAM (IIT-led)",
    type: "Video course",
    desc: "Search the current catalogue at nptel.ac.in for organic chemistry, petroleum refining and polymer courses. Run dates change, and certificate exams may carry a fee.",
  },
  {
    name: "Petroleum Planning & Analysis Cell (PPAC)",
    provider: "Ministry of Petroleum and Natural Gas (ppac.gov.in)",
    type: "Data",
    desc: "Official Indian oil and gas data: refining capacity, production and consumption. Good for projects and for checking claims you read elsewhere.",
  },
  {
    name: "PubChem",
    provider: "U.S. National Library of Medicine (pubchem.ncbi.nlm.nih.gov)",
    type: "Database",
    desc: "Free. Look up any hydrocarbon by name or formula and see its structure, properties and safety information.",
  },
  {
    name: "A free online molecule editor (for example MolView)",
    provider: "Open web tool (molview.org)",
    type: "Software",
    desc: "Free. Draw isomers of pentane or hexane and view them in 3D. Check the site for current features and terms.",
  },
  {
    name: "Hydrocarbons around you",
    provider: "You",
    type: "Project",
    desc: "List ten everyday items (LPG, candle wax, polythene bag, petrol pump label and so on). For each, note the hydrocarbon family and one reaction used to make or use it. Only read labels: do not open or heat anything.",
  },
];

// ----------------------------------------------------------------------------
// 7. EXAMS — the shared list without the pharmacy-only tests, plus CIPET JEE.
// ----------------------------------------------------------------------------
export const EXAMS = [
  ...ORG_EXAMS.filter((x) => !["GPAT", "NIPER JEE"].includes(x.badge)),
  {
    badge: "CIPET JEE",
    color: "#f472b6",
    title: "CIPET Joint Entrance Examination",
    desc: "Computer-based entrance for CIPET diploma courses in plastics technology and plastics mould technology. B.Tech admission rules differ by centre. The 2027 dates were not searched — check cipet.gov.in.",
    meta: ["After Class 10 / 12 (course-dependent)", "National level", "Plastics and petrochemicals"],
  },
];
