// ============================================================================
// HALOALKANES AND HALOARENES (Class 11, Unit 14) — CAREER PAGE DATA
// ============================================================================
// This page leans on the careers that work with carbon–halogen chemistry: drug
// and agrochemical synthesis, fluorochemicals and refrigerants, PVC and other
// halogen polymers, refrigeration servicing, and environment and safety work.
// Entries identical to earlier career pages are IMPORTED from their data files
// so the verification notes stay in one place; only the text that links the
// entry to this chapter is rewritten.
//
// VERIFICATION KEY — every object below carries a `verified` field:
//   "search"       = taken from a web search in the 22 Dec 2026 research pass,
//                    or carried over from the earlier pages (which say so).
//   "public-scale" = a fixed, published government pay scale (CSIR circular),
//                    not a market estimate.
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
// HONEST GAPS (22 Dec 2026 pass): no pay data was found for fluorochemical or
// refrigerant R&D roles in India; ITI entry rules for the refrigeration trade
// were not confirmed; no final FY 2025-26 export total was found for
// agrochemicals; whether India's 100,000-technician cooling target was met was
// not found; PVC figures differ between sources; the 2026 ozone assessment was
// not checked, so ozone recovery dates are the 2022 projections; only the US
// and Canada were researched for jobs abroad.
// ============================================================================

import {
  UG_COURSES as ORG_UG,
  PG_STEPS as ORG_PG,
  JOBS_INDIA as ORG_JOBS,
  JOBS_ABROAD as ORG_ABROAD,
  EXAMS as ORG_EXAMS,
} from "./organicCareerData";
import {
  UG_COURSES as RXN_UG,
  JOBS_INDIA as RXN_JOBS,
} from "./reactionsCareerData";
import { UG_COURSES as SOL_UG } from "./solutionsCareerData";

const pick = (list, id, patch = {}) => ({ ...list.find((x) => x.id === id), ...patch });
const abroad = (list, ci, title, patch = {}) => ({
  ...list[ci].entries.find((e) => e.title === title),
  ...patch,
});
const step = (gi, si, patch = {}) => ({ ...ORG_PG[gi].steps[si], ...patch });

// ----------------------------------------------------------------------------
// 1. UNDERGRADUATE COURSES
// ----------------------------------------------------------------------------
export const UG_COURSES = [
  pick(ORG_UG, "bsc-chemistry", {
    whyBlurb:
      "Haloalkanes are the crossroads of organic chemistry: from one C–X bond you can make alcohols, ethers, nitriles, amines, alkenes and Grignard reagents. A chemistry degree builds directly on SN1, SN2 and elimination.",
  }),
  pick(ORG_UG, "bpharm", {
    whyBlurb:
      "Halogen atoms are common in medicines. A 2026 RSC Advances review cites estimates that about 15–20% of marketed small-molecule drugs contain fluorine, and chlorine-containing drugs are common too. Pharmacy students learn what such atoms do in a molecule.",
  }),
  pick(ORG_UG, "btech-chemical", {
    whyBlurb:
      "Chloromethanes, chloroethene for PVC, refrigerants and fluoropolymers are made in large plants. Chemical engineers design those reactors and separations, and handle toxic and corrosive materials safely.",
  }),
  pick(RXN_UG, "polymer-materials", {
    whyBlurb:
      "PVC is a polymer of chloroethene and PTFE (Teflon) is a polymer of tetrafluoroethene. The C–Cl and C–F bonds you studied decide how these materials behave with heat, chemicals and fire.",
  }),
  pick(SOL_UG, "btech-environmental", {
    whyBlurb:
      "Many halogen compounds, such as DDT and some chlorinated solvents, linger in soil and water, and CFCs damaged the ozone layer. Environmental engineers measure, treat and prevent this pollution.",
  }),
  {
    id: "iti-rac",
    title: "ITI — Refrigeration and Air Conditioning Technician",
    subtitle: "2 yrs · Industrial Training Institutes (a skills route you can start before a degree)",
    entranceExams: ["State ITI admission (check the current prospectus)"],
    duration: "2 years",
    salary: "≈ ₹2.75L average (Payscale 2026 HVAC Refrigeration Technician; middle half ≈ ₹1.97L–₹4.96L)",
    salaryPercent: 32,
    verified: "search",
    verifiedNote:
      "Two-year duration from DGT curriculum listings and pay from Payscale India, both via web-search summaries. The pay figure is for the job title, not for ITI leavers in particular. Entry qualification for this trade was NOT confirmed (many trades ask for a Class 10 pass with science and maths) — check dgt.gov.in or your state ITI prospectus.",
    whyBlurb:
      "Fridges and air conditioners run on refrigerants, several of which are haloalkanes. Technicians who can recover and handle them without leaks protect both the ozone layer and the climate.",
    details: {
      topColleges: ["Government and recognised private ITIs that offer the trade"],
      careerExits: ["AC and refrigeration servicing", "Cold-chain and supermarket plants", "Manufacturer service teams", "Own service business"],
      keySubjects: ["Refrigeration cycle", "Refrigerants and safe handling", "Electrical basics", "Brazing and leak testing"],
      furtherStudy: ["Apprenticeship", "Diploma in Mechanical Engineering (check lateral-entry rules)"],
    },
  },
  pick(ORG_UG, "bs-ms-iiser", {
    whyBlurb:
      "A research-first route into reaction mechanisms and catalysis, including new ways to make and break carbon–fluorine and carbon–chlorine bonds.",
  }),
];

// ----------------------------------------------------------------------------
// 2. PG / RESEARCH PATHWAY
// ----------------------------------------------------------------------------
export const PG_STEPS = [
  {
    group: "M.Sc / M.Tech / M.Pharm",
    steps: [
      step(0, 0, {
        desc: "Goes deep into substitution and elimination mechanisms, organometallic reagents, retrosynthesis and spectroscopy (NMR, IR, mass).",
      }),
      step(0, 1),
      {
        title: "M.Tech Chemical / Polymer / Environmental Engineering",
        desc: "Plant design for chlorine and fluorine chemistry, halogen-containing polymers, or treatment of polluted water and air.",
        badges: ["GATE", "Institute entrance tests"],
        salary: "₹6L – ₹12L (estimate)",
        tag: "Specialist-track",
        verified: "estimate",
        verifiedNote: "NOT independently searched. Programme names, accepted GATE papers and placements differ between institutes.",
      },
    ],
  },
  {
    group: "PhD",
    steps: [
      step(1, 0, {
        title: "PhD in Synthetic Organic, Medicinal, Fluorine or Environmental Chemistry",
        desc: "4–6 years of original research: new halogenation and cross-coupling reactions, drug synthesis, safer refrigerants or breaking down persistent pollutants.",
      }),
    ],
  },
  {
    group: "International",
    steps: [
      {
        title: "MS / PhD Abroad (Organic Chemistry, Chemical Engineering or Environmental Science)",
        desc: "Research groups work on synthesis, catalysis, fluorine chemistry, atmospheric chemistry and pollution clean-up.",
        badges: ["GRE (often optional)", "IELTS/TOEFL"],
        salary: "US median pay: chemist $91,240 · environmental scientist $82,220 (BLS, May 2025)",
        tag: "Global track",
        verified: "search",
        verifiedNote:
          "U.S. Bureau of Labor Statistics figures via web-search summaries (the chemist figure is carried over from the earlier pages; the environmental-scientist figure is from the 22 Dec 2026 pass). Confirm on bls.gov.",
      },
    ],
  },
  {
    group: "Certification / Non-traditional",
    steps: [
      {
        title: "Refrigerant-handling, chemical-safety and GMP short courses",
        desc: "Practical courses on recovering refrigerants, handling hazardous chemicals, and good manufacturing practice in pharma plants.",
        badges: ["ITI / diploma / science background", "Online and classroom options exist"],
        salary: "No single Indian pay figure — see the Jobs tab (estimate)",
        tag: "Skills track",
        verified: "estimate",
        verifiedNote:
          "NOT researched as a course. India's Cooling Action Plan set a goal of training and certifying servicing technicians, but providers and fees change, so check what is currently offered and recognised.",
      },
    ],
  },
];

// ----------------------------------------------------------------------------
// 3. JOBS — INDIA
// ----------------------------------------------------------------------------
export const JOBS_INDIA = [
  pick(ORG_JOBS, "organic-process-chemist", {
    subtitle: "Designs and scales up reactions, often through alkyl and aryl halide intermediates, to make drug ingredients and fine chemicals",
  }),
  pick(ORG_JOBS, "medicinal-chemist", {
    subtitle: "Designs new drug-like molecules and tests what happens when an atom such as fluorine or chlorine is added, moved or removed",
  }),
  pick(ORG_JOBS, "agro-specialty-chemist", {
    subtitle: "Develops crop-protection products, dyes and specialty chemicals, many of them built from halogen intermediates",
  }),
  {
    id: "fluorochemical-chemist",
    title: "Fluorochemicals and Refrigerants Chemist / Process Engineer",
    subtitle: "Makes and improves refrigerants, fluoropolymers and fluorine-containing intermediates, including lower-warming replacements",
    employers: ["Fluorochemical manufacturers", "Refrigerant and fluoropolymer plants", "Contract research firms", "Research institutes"],
    qualifications: ["M.Sc Chemistry", "B.Tech Chemical Engineering", "PhD for senior R&D"],
    fresherSalary: "₹3.5L – ₹7L (estimate)",
    fresherPercent: 44,
    seniorSalary: "₹15L – ₹35L (estimate)",
    seniorPercent: 74,
    verified: "estimate",
    verifiedNote:
      "No pay data was found for this role, so both ranges are placeholders. What was found is that India must phase out HCFCs and phase down HFCs under the Montreal Protocol, which changes which products plants make.",
    details: {
      dayToDay: ["Run halogen-exchange and related reactions", "Control corrosive and toxic gases", "Check product purity by gas chromatography", "Develop lower-warming alternatives"],
      growthPath: ["Chemist / engineer", "Senior scientist", "R&D or plant head"],
      keySkills: ["Halogen chemistry", "Process safety", "Analytical methods", "Environmental rules"],
    },
  },
  {
    id: "hvac-technician",
    title: "Refrigeration and Air-Conditioning (HVAC) Technician",
    subtitle: "Installs and services fridges, air conditioners and cold-storage plants, and recovers refrigerant instead of releasing it",
    employers: ["AC and appliance makers' service networks", "Facility-management firms", "Cold-chain and food companies", "Self-employment"],
    qualifications: ["ITI or diploma in refrigeration and air conditioning", "Refrigerant-handling training"],
    fresherSalary: "≈ ₹2.75L average (Payscale 2026, HVAC Refrigeration Technician, all levels)",
    fresherPercent: 32,
    seniorSalary: "≈ ₹4.75L average for Refrigeration Mechanic (Payscale; very wide spread)",
    seniorPercent: 48,
    verified: "search",
    verifiedNote:
      "Payscale India via web-search summary: HVAC Refrigeration Technician avg ≈₹2,75,000 (25th–75th ≈₹1.97L–₹4.96L). The Refrigeration Mechanic average (≈₹4.75L) is a different job title with a very wide range, used only as a rough guide to what experience can lead to.",
    details: {
      dayToDay: ["Find and repair leaks", "Recover and recharge refrigerant", "Check compressors and electrics", "Explain faults to customers"],
      growthPath: ["Technician", "Senior technician / supervisor", "Service manager or business owner"],
      keySkills: ["Refrigerant types", "Safe gas handling", "Electrical fault-finding", "Customer service"],
    },
  },
  pick(ORG_JOBS, "qc-analytical-chemist", {
    subtitle: "Checks drugs, solvents and chemicals for purity, including leftover halogenated solvents, using chromatography and spectroscopy",
  }),
  {
    id: "ehs-officer",
    title: "Environment, Health and Safety (EHS) Officer",
    subtitle: "Keeps workers and neighbours safe from toxic chemicals, and keeps a plant within pollution rules",
    employers: ["Chemical and pharma plants", "Manufacturing companies", "Consultancies", "Infrastructure projects"],
    qualifications: ["B.Sc / B.Tech (chemistry, chemical or environmental)", "Industrial-safety qualification (check state rules)"],
    fresherSalary: "≈ ₹3.0L early-career average (Payscale)",
    fresherPercent: 34,
    seniorSalary: "≈ ₹10.1L average for EHS Manager (Payscale, 2025)",
    seniorPercent: 66,
    verified: "search",
    verifiedNote:
      "Payscale India via web-search summary: EHS Officer avg base ≈₹3,44,119 (10th–90th ≈₹1.24L–₹6.30L); early-career ≈₹3,00,838; EHS Manager ≈₹10,13,043 (2025). Not specific to plants handling halogen chemicals.",
    details: {
      dayToDay: ["Inspect storage and ventilation", "Check exposure and emission records", "Train workers on hazards", "Investigate incidents"],
      growthPath: ["Officer", "Senior officer", "EHS manager"],
      keySkills: ["Toxicity and safety data sheets", "Pollution rules", "Risk assessment", "Clear communication"],
    },
  },
  pick(RXN_JOBS, "polymer-chemist", {
    subtitle: "Makes and tests PVC, fluoropolymers, coatings and adhesives, and studies how to recycle them safely",
  }),
  pick(ORG_JOBS, "csir-scientist", {
    title: "Research Scientist in CSIR labs, IITs and IISERs (synthesis, catalysis, environment)",
    subtitle: "Researches new reactions with organic halides, safer alternatives and ways to destroy persistent pollutants",
  }),
];

// ----------------------------------------------------------------------------
// 4. JOBS — ABROAD (grouped by country)
// ----------------------------------------------------------------------------
export const JOBS_ABROAD = [
  {
    country: "United States",
    flag: "🇺🇸",
    title: "US — Chemicals, refrigeration and environment",
    entries: [
      abroad(ORG_ABROAD, 0, "Chemist", {
        desc: "Analyses and develops chemicals, drugs and materials, from quality control to synthesis research.",
      }),
      abroad(ORG_ABROAD, 0, "Chemical Engineer"),
      {
        title: "Environmental Scientist / Specialist",
        desc: "Studies pollution in air, water and soil and advises on cleaning it up and preventing it.",
        badges: ["Bachelor's degree typical", "F-1 OPT / H-1B routes"],
        salary: "$82,220 median (BLS, May 2025)",
        inrTag: "≈ ₹70L (rough, rate-dependent)",
        verified: "search",
        verifiedNote:
          "BLS Occupational Outlook Handbook via web-search summary: median $82,220 for May 2025; about 93,400 jobs, 6% growth projected for 2025–2035. Confirm on bls.gov.",
      },
      {
        title: "HVAC and Refrigeration Mechanic",
        desc: "Installs and repairs heating, cooling and refrigeration systems.",
        badges: ["Postsecondary certificate typical", "Refrigerant-handling certification needed (EPA Section 608)"],
        salary: "$61,010 median (BLS, May 2025)",
        inrTag: "≈ ₹52L (rough, rate-dependent)",
        verified: "search",
        verifiedNote:
          "BLS Occupational Outlook Handbook via web-search summary: median $61,010 for May 2025; about 440,900 jobs and 11% growth projected for 2025–2035. The EPA Section 608 requirement is general knowledge, not searched. US work-visa routes for trades are limited and were not researched.",
      },
    ],
  },
  {
    country: "Canada",
    flag: "🇨🇦",
    title: "Canada — Chemistry, process industries and refrigeration",
    entries: [
      abroad(ORG_ABROAD, 1, "Chemist"),
      abroad(ORG_ABROAD, 1, "Chemical Engineer"),
      {
        title: "Heating, Refrigeration and Air Conditioning Mechanic",
        desc: "Installs and services refrigeration and air-conditioning equipment in homes, shops and industry.",
        badges: ["Trade certification (rules vary by province)", "Work-permit / Express Entry routes"],
        salary: "C$37.50/hour national median (Job Bank)",
        inrTag: "Convert at the live CAD rate",
        verified: "search",
        verifiedNote:
          "Government of Canada Job Bank wage page (NOC 72402), updated 19 Nov 2025, via web-search summary; Alberta median C$40.00, Ontario C$37.00. Trade-certification and visa rules were not researched.",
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
    title: "Pharmaceuticals and Drug Intermediates",
    desc: "Alkyl and aryl halides are everyday building blocks in drug synthesis, and many finished medicines keep a fluorine or chlorine atom. Government (PIB) material puts India's pharmaceutical exports at US$30.5 billion in FY 2024-25.",
    companies: ["Drug-ingredient makers", "Formulation companies", "Contract research and manufacturing firms", "Testing laboratories"],
  },
  {
    id: "agrochem",
    title: "Agrochemicals and Crop Protection",
    desc: "Many insecticides, herbicides and fungicides contain halogen atoms. An ACFI–Deloitte report puts India's core agrochemical exports at US$3.3 billion in FY 2024-25, third-largest in the world. DDT is the classic warning: useful against mosquitoes, but it persists in the food chain.",
    companies: ["Crop-protection companies", "Intermediate producers", "Field-trial and residue labs"],
  },
  {
    id: "fluorochemicals",
    title: "Refrigerants and Fluorochemicals",
    desc: "The Montreal Protocol is removing ozone-depleting refrigerants: India aims to finish phasing out HCFCs by 2030. HFCs spare the ozone layer but warm the climate, so under the Kigali Amendment India freezes their use in 2028 and then cuts it in steps, by 85% by 2047. New, safer products are needed.",
    companies: ["Refrigerant makers", "Fluoropolymer producers", "Appliance manufacturers", "Research institutes"],
  },
  {
    id: "pvc",
    title: "PVC and Halogen-containing Polymers",
    desc: "PVC pipes, cables and fittings start from chloroethene. A Business Standard editorial (August 2026) puts India's PVC use at about 4.7 million tonnes a year against about 1.7 million tonnes made at home; other sources give slightly different figures.",
    companies: ["PVC resin makers", "Pipe and cable producers", "Compounders", "Recycling companies"],
  },
  {
    id: "cooling",
    title: "Cooling, Cold Chain and Servicing",
    desc: "Food, vaccines and buildings all need cooling. The India Cooling Action Plan (2019) set a target of training and certifying 100,000 servicing technicians by 2022-23; no confirmation that it was met was found.",
    companies: ["AC and refrigerator brands", "Cold-storage operators", "Facility-management firms", "Skill-training providers"],
  },
  {
    id: "environment",
    title: "Environment, Testing and Safety",
    desc: "Laboratories and regulators track persistent halogen compounds in water, soil and food. The ozone story shows that action works: the 2022 WMO–UNEP assessment expects a return to 1980 ozone levels by about 2040 for most of the world, 2045 over the Arctic and 2066 over the Antarctic if current policies continue.",
    companies: ["Pollution-control boards", "Environmental testing labs", "Consultancies", "Research institutes"],
  },
];

// ----------------------------------------------------------------------------
// 6. SKILLS EMPLOYERS WANT + FREE RESOURCES
// ----------------------------------------------------------------------------
export const SKILLS = [
  {
    id: "mechanisms",
    color: "#a78bfa",
    name: "Predicting Substitution and Elimination",
    why: "Whether a halide undergoes SN1, SN2 or elimination decides which product you get. Synthesis chemists make this call every day.",
    topics: ["SN1 and SN2", "Elimination", "Leaving groups", "Solvent and temperature"],
    priority: "High",
    percent: 86,
  },
  {
    id: "naming-structures",
    color: "#e879f9",
    name: "Naming and Reading Halogen Compounds",
    why: "Labels, safety data sheets and patents use IUPAC names, trade names and refrigerant numbers. You need to read all three.",
    topics: ["IUPAC names", "Isomers", "Primary / secondary / tertiary", "Refrigerant numbers (R-32, R-134a)"],
    priority: "High",
    percent: 78,
  },
  {
    id: "dry-technique",
    color: "#22d3ee",
    name: "Dry, Careful Lab Technique",
    why: "Grignard reagents are destroyed by water. Working with dry glassware and solvents shows you can be trusted with sensitive reactions.",
    topics: ["Anhydrous conditions", "Inert atmosphere", "Reflux and distillation", "Purification"],
    priority: "Medium",
    percent: 70,
  },
  {
    id: "safety",
    color: "#f87171",
    name: "Toxic and Volatile Chemical Safety",
    why: "Many halogen compounds are volatile, harmful to breathe or persistent. Chloroform can form poisonous phosgene in air and light, which is why it is stored in dark bottles.",
    topics: ["Fume cupboards", "Safety data sheets", "Waste disposal", "Gas-leak response"],
    priority: "High",
    percent: 92,
  },
  {
    id: "analysis",
    color: "#4ade80",
    name: "Chromatography and Spectroscopy",
    why: "Gas chromatography and mass spectrometry find tiny amounts of halogen compounds in products, water and food.",
    topics: ["GC and GC-MS", "HPLC", "NMR basics", "Calibration and records"],
    priority: "High",
    percent: 76,
  },
  {
    id: "environment-rules",
    color: "#fbbf24",
    name: "Environmental Rules and Responsibility",
    why: "Refrigerants, solvents and pesticides are regulated. People who know why, and keep good records, are valuable to every plant.",
    topics: ["Montreal Protocol", "Kigali Amendment", "Persistent pollutants", "Green chemistry"],
    priority: "Medium",
    percent: 64,
  },
];

export const FREE_RESOURCES = [
  {
    name: "Your Class 11 Chemistry textbook: the haloalkanes and haloarenes chapter",
    provider: "NCERT / State textbook corporation",
    type: "Textbook",
    desc: "Your main reference. Draw each preparation and reaction from memory, then check it.",
  },
  {
    name: "Organic chemistry courses",
    provider: "NPTEL / SWAYAM (IIT-led)",
    type: "Video course",
    desc: "Search the current catalogue at nptel.ac.in for reaction mechanisms and organometallic chemistry. Run dates change, and certificate exams may carry a fee.",
  },
  {
    name: "Ozone Secretariat",
    provider: "UN Environment Programme (ozone.unep.org)",
    type: "Reference",
    desc: "The treaty, its amendments and the science behind the ozone layer, from the body that runs the Montreal Protocol.",
  },
  {
    name: "PubChem",
    provider: "U.S. National Library of Medicine (pubchem.ncbi.nlm.nih.gov)",
    type: "Database",
    desc: "Free. Look up any organic halide to see its structure, properties and hazard information.",
  },
  {
    name: "A free online molecule editor (for example MolView)",
    provider: "Open web tool (molview.org)",
    type: "Software",
    desc: "Free. Build a chiral molecule such as 2-bromobutane in 3D and compare it with its mirror image. Check the site for current features and terms.",
  },
  {
    name: "Find the refrigerant",
    provider: "You",
    type: "Project",
    desc: "Read the rating label on a fridge and an air conditioner to find the refrigerant (for example R-600a, R-32 or R-410A). Look up each formula: is it a haloalkane? Only read labels: never open the appliance.",
  },
];

// ----------------------------------------------------------------------------
// 7. EXAMS — the shared organic-chemistry list, including the pharmacy tests.
// ----------------------------------------------------------------------------
export const EXAMS = ORG_EXAMS;
