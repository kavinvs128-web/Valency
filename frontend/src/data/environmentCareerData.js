// ============================================================================
// ENVIRONMENTAL CHEMISTRY (Class 11, Unit 15) — CAREER PAGE DATA
// ============================================================================
// This page covers the careers that protect air, water and soil: environmental
// engineering and science, pollution control, water testing and treatment,
// waste and recycling, safety, consulting and sustainability reporting.
// Entries identical to earlier career pages are IMPORTED from their data files
// so the verification notes stay in one place; only the text that links the
// entry to this chapter is rewritten.
//
// VERIFICATION KEY — every object below carries a `verified` field:
//   "search"       = taken from a web search in the 22 Dec 2026 research pass,
//                    or carried over from the earlier pages (which say so).
//   "public-scale" = a fixed, published government pay scale, not a market
//                    estimate.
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
// HONEST GAPS (22 Dec 2026 pass): no India pay figure was found for B.Sc
// Environmental Science graduates as such, nor for recycling-specific fresher
// roles; NABET coordinator eligibility and auditor certification criteria were
// not read; the latest national sewage inventory found is from 2021; the Indian
// Forest Service subject list was not confirmed; CUET-PG 2027 details were not
// yet published; only the US and Canada were researched for jobs abroad.
// ============================================================================

import {
  UG_COURSES as ORG_UG,
  PG_STEPS as ORG_PG,
  JOBS_INDIA as ORG_JOBS,
  JOBS_ABROAD as ORG_ABROAD,
} from "./organicCareerData";
import {
  UG_COURSES as EQ_UG,
  JOBS_INDIA as EQ_JOBS,
} from "./equilibriumCareerData";
import { JOBS_INDIA as SOL_JOBS } from "./solutionsCareerData";
import { JOBS_INDIA as ALK_JOBS } from "./alkaliCareerData";
import {
  JOBS_INDIA as HAL_JOBS,
  JOBS_ABROAD as HAL_ABROAD,
} from "./haloalkanesCareerData";
import { EXAMS as SHARED_EXAMS } from "./periodicCareerData";

const pick = (list, id, patch = {}) => ({ ...list.find((x) => x.id === id), ...patch });
const abroad = (list, ci, title, patch = {}) => ({
  ...list[ci].entries.find((e) => e.title === title),
  ...patch,
});
const step = (gi, si, patch = {}) => ({ ...ORG_PG[gi].steps[si], ...patch });
// Keeps the sourced college list and replaces the chapter-specific details.
const withDetails = (id, whyBlurb, details) => {
  const course = pick(ORG_UG, id, { whyBlurb });
  return { ...course, details: { ...course.details, ...details } };
};
const exam = (badge, patch = {}) => ({ ...SHARED_EXAMS.find((x) => x.badge === badge), ...patch });

// ----------------------------------------------------------------------------
// 1. UNDERGRADUATE COURSES
// ----------------------------------------------------------------------------
export const UG_COURSES = [
  {
    id: "bsc-envsci",
    title: "B.Sc Environmental Science",
    subtitle: "3 yrs (4 with Honours) · Central, state and private universities",
    entranceExams: ["CUET-UG", "University entrance tests"],
    duration: "3 – 4 years",
    salary: "≈ ₹1.2L – ₹4L first-year range (job-title data, not degree data)",
    salaryPercent: 26,
    verified: "search",
    verifiedNote:
      "Web-search summaries: Payscale entry-level Environmental Scientist average ≈₹4.0L but median only ≈₹1.2L; AmbitionBox fresher range ₹2L–₹4L from very few salaries. No figure was found for B.Sc graduates as such, and many continue to M.Sc.",
    whyBlurb:
      "This chapter is the heart of the course: smog, acid rain, the ozone layer, water quality, soil and waste, studied with field work and lab tests.",
    details: {
      topColleges: ["Check which central and state universities near you offer it, and their CUET subject rules"],
      careerExits: ["Environmental testing labs", "Consultancies and NGOs", "Pollution-control work", "M.Sc / M.Tech"],
      keySubjects: ["Environmental Chemistry", "Ecology", "Pollution and Control", "Field sampling and statistics"],
      furtherStudy: ["M.Sc Environmental Science", "M.Tech (GATE ES)", "MS/PhD abroad"],
    },
  },
  pick(EQ_UG, "btech-environmental", {
    whyBlurb:
      "Electrostatic precipitators, scrubbers, sewage-treatment stages and sanitary landfills are all designed by environmental engineers. This course turns the chapter into working equipment.",
  }),
  {
    id: "btech-civil-env",
    title: "B.Tech / B.E Civil Engineering (environmental electives)",
    subtitle: "4 yrs · Offered very widely; water supply and sewage are a core part",
    entranceExams: ["JEE Main", "State engineering CETs"],
    duration: "4 years",
    salary: "₹3L – ₹5L (fresher, estimate)",
    salaryPercent: 36,
    verified: "estimate",
    verifiedNote:
      "NOT searched in this pass. Pay varies widely by college, employer and city.",
    whyBlurb:
      "Civil engineers build water-supply lines, sewage-treatment plants and drainage. It is a much more widely offered branch that can lead into environmental work.",
    details: {
      topColleges: ["IITs, NITs, state engineering colleges and private universities"],
      careerExits: ["Water and sewage projects", "Municipal engineering", "Infrastructure firms", "M.Tech Environmental Engineering"],
      keySubjects: ["Environmental Engineering", "Hydraulics", "Water Supply", "Solid-Waste Management"],
      furtherStudy: ["M.Tech (GATE)", "Engineering-services exams", "MS abroad"],
    },
  },
  withDetails(
    "bsc-chemistry",
    "Measuring a pollutant at parts-per-million level is analytical chemistry. Water labs, pollution boards and industry all hire chemists.",
    {
      careerExits: ["Water and environmental testing labs", "Quality control", "M.Sc Chemistry / Environmental Science", "Teaching (B.Ed / NET)"],
      keySubjects: ["Analytical Chemistry", "Physical Chemistry", "Inorganic Chemistry", "Organic Chemistry"],
      furtherStudy: ["M.Sc Analytical or Environmental Chemistry", "Integrated PhD", "CSIR-NET (JRF)"],
    },
  ),
  withDetails(
    "btech-chemical",
    "Green chemistry means designing processes that make less waste and fewer hazardous substances. Chemical engineers are the people who redesign the plant.",
    {
      careerExits: ["Process engineer", "Effluent treatment and pollution control", "Recycling and clean-energy plants", "M.Tech / MS / MBA"],
      keySubjects: ["Reaction Engineering", "Mass Transfer", "Process Control", "Environmental Engineering electives"],
    },
  ),
  withDetails(
    "bs-ms-iiser",
    "A research-first route into atmospheric chemistry, climate science, catalysis and cleaner materials.",
    {
      careerExits: ["PhD in India or abroad", "Climate and atmospheric research", "Green-chemistry and materials research", "Data science and tech roles"],
      keySubjects: ["Physical Chemistry", "Atmospheric and Earth Science", "Catalysis", "Data Analysis"],
    },
  ),
];

// ----------------------------------------------------------------------------
// 2. PG / RESEARCH PATHWAY
// ----------------------------------------------------------------------------
export const PG_STEPS = [
  {
    group: "M.Sc / M.Tech",
    steps: [
      {
        title: "M.Sc Environmental Science / Environmental Chemistry",
        desc: "Pollution chemistry, analytical methods, ecology, climate and environmental law, usually with a field or lab project.",
        badges: ["CUET-PG (SCQP11)", "University entrance tests"],
        salary: "₹3L – ₹7L (estimate)",
        tag: "Science track",
        verified: "estimate",
        verifiedNote:
          "Pay is an estimate. The CUET-PG Environmental Science code (SCQP11) is from web-search summaries of the 2026 cycle; the 2027 bulletin was not yet published.",
      },
      {
        title: "M.Tech Environmental Engineering",
        desc: "Design of water, sewage, air-pollution and solid-waste treatment systems.",
        badges: ["GATE (ES)", "Institute entrance tests"],
        salary: "₹6L – ₹12L (estimate)",
        tag: "Design track",
        verified: "estimate",
        verifiedNote:
          "Pay NOT searched. Which GATE papers each institute accepts differs, so read the admission brochure.",
      },
      step(0, 0, {
        title: "M.Sc Chemistry (Analytical / Environmental specialisations)",
        desc: "Instrumental analysis, reaction kinetics and the chemistry behind smog, ozone loss and water treatment.",
      }),
    ],
  },
  {
    group: "PhD",
    steps: [
      step(1, 0, {
        title: "PhD in Environmental Science, Environmental Engineering or Chemistry",
        desc: "4–6 years of original research: cleaner processes, pollutant removal, atmospheric and climate chemistry or water treatment.",
      }),
    ],
  },
  {
    group: "International",
    steps: [
      {
        title: "MS / PhD Abroad (Environmental Engineering or Environmental Science)",
        desc: "Research groups work on air quality, water reuse, waste recycling, carbon capture and climate science.",
        badges: ["GRE (often optional)", "IELTS/TOEFL"],
        salary: "US median pay: environmental engineer $107,110 · environmental scientist $82,220 (BLS, May 2025)",
        tag: "Global track",
        verified: "search",
        verifiedNote:
          "U.S. Bureau of Labor Statistics figures via web-search summaries. They are medians for everyone in the job, not starting pay for new graduates. Confirm on bls.gov.",
      },
    ],
  },
  {
    group: "Certification / Non-traditional",
    steps: [
      {
        title: "Certified / Registered Environment Auditor",
        desc: "The Environment Audit Rules, 2025 created a system of certified auditors who check whether projects follow environmental rules.",
        badges: ["After a degree and experience", "Certification by the designated agency"],
        salary: "No pay figure found (new field)",
        tag: "New route",
        verified: "search",
        verifiedNote:
          "Rules notified by the environment ministry on 29 August 2025 (web-search summary); the designated agency sets the eligibility criteria, which were NOT read. See npcindia.gov.in/eada.",
      },
      {
        title: "Industrial safety and environmental-management short courses",
        desc: "Practical courses on workplace safety, hazardous waste and environmental management systems.",
        badges: ["Diploma or degree background", "Online and classroom options exist"],
        salary: "No single Indian pay figure — see the Jobs tab (estimate)",
        tag: "Skills track",
        verified: "estimate",
        verifiedNote:
          "NOT researched. Check that a course is recognised for the job you want before paying for it; some states require a specific safety qualification.",
      },
    ],
  },
];

// ----------------------------------------------------------------------------
// 3. JOBS — INDIA
// ----------------------------------------------------------------------------
export const JOBS_INDIA = [
  pick(EQ_JOBS, "environmental-engineer", {
    subtitle: "Designs and runs water, sewage, air-pollution and waste treatment systems",
    details: {
      dayToDay: ["Design treatment steps", "Check pH, BOD and emissions", "Visit sites and fix faults", "Prepare compliance reports"],
      growthPath: ["Graduate engineer", "Project engineer", "Plant or consultancy head"],
      keySkills: ["Water and air chemistry", "Process design", "Instruments", "Environmental regulations"],
    },
  }),
  {
    id: "pcb-scientist",
    title: "Scientist in a Pollution Control Board (CPCB / State PCB)",
    subtitle: "Monitors air and water, inspects industries and helps enforce pollution rules",
    employers: ["Central Pollution Control Board", "State Pollution Control Boards", "Pollution Control Committees"],
    qualifications: ["M.Sc Chemistry / Environmental Science", "or B.E / B.Tech in a relevant branch"],
    fresherSalary: "₹56,100/month basic + allowances (Level 10)",
    fresherPercent: 56,
    seniorSalary: "Up to ₹1,77,500 basic in Level 10",
    seniorPercent: 82,
    verified: "public-scale",
    verifiedNote:
      "7th Pay Commission Level 10 (₹56,100–₹1,77,500) as listed in a CPCB recruitment notice, via web-search summary. Contract posts are paid differently, State Board scales differ, and eligibility changes between notices — read the current one at cpcb.nic.in.",
    details: {
      dayToDay: ["Collect and analyse samples", "Run air-quality monitoring", "Inspect industries", "Write reports for action"],
      growthPath: ["Scientist B", "Scientist C / D", "Senior scientist or director"],
      keySkills: ["Analytical chemistry", "Environmental law", "Sampling methods", "Clear report writing"],
    },
  },
  {
    id: "env-consultant",
    title: "Environmental Consultant (impact assessment and compliance)",
    subtitle: "Studies how a new project may affect air, water, soil and people, and advises how to reduce the harm",
    employers: ["Environmental consultancies", "NABET-accredited EIA organisations", "Infrastructure and mining companies"],
    qualifications: ["M.Sc Environmental Science", "B.Tech Environmental / Civil / Chemical"],
    fresherSalary: "≈ ₹3.3L average entry-level (Payscale 2026)",
    fresherPercent: 34,
    seniorSalary: "≈ ₹10.2L average experienced (Payscale 2026)",
    seniorPercent: 62,
    verified: "search",
    verifiedNote:
      "Payscale India via web-search summary: all levels ≈₹4.14L, entry ≈₹3.32L, mid-career ≈₹6.64L, experienced ≈₹10.2L. Self-reported data with wide spreads. NABET coordinator eligibility rules were not read.",
    details: {
      dayToDay: ["Field surveys and sampling", "Draft environmental impact reports", "Check permits and rules", "Meet clients and local communities"],
      growthPath: ["Associate", "Consultant / functional-area expert", "EIA coordinator or partner"],
      keySkills: ["Environmental rules", "Report writing", "GIS basics", "Communication"],
    },
  },
  {
    id: "env-scientist",
    title: "Environmental Scientist (air, water and climate monitoring)",
    subtitle: "Measures pollutants and greenhouse gases, studies trends and suggests solutions",
    employers: ["Research institutes", "Testing laboratories", "Consultancies", "Non-profit research groups"],
    qualifications: ["M.Sc Environmental Science / Chemistry / Atmospheric Science", "PhD for research roles"],
    fresherSalary: "≈ ₹4.0L average entry-level (Payscale; median much lower)",
    fresherPercent: 36,
    seniorSalary: "≈ ₹7.9L average across all levels (Payscale 2026)",
    seniorPercent: 56,
    verified: "search",
    verifiedNote:
      "Payscale India via web-search summary: entry-level average ≈₹4.0L with a median of only ≈₹1.2L, so a few high earners pull it up; all-level average ≈₹7.9L. The second figure is NOT a senior-only figure.",
    details: {
      dayToDay: ["Run monitoring instruments", "Analyse data", "Model how pollutants spread", "Publish findings"],
      growthPath: ["Research associate", "Scientist", "Principal scientist"],
      keySkills: ["Data analysis", "Atmospheric or water chemistry", "Instrument calibration", "Scientific writing"],
    },
  },
  pick(ALK_JOBS, "analytical-water-chemist", {
    subtitle: "Tests water, soil and air samples for hardness, metals, BOD, COD and other pollutants",
    details: {
      dayToDay: ["Run DO, BOD and COD tests", "Measure metals and ions", "Calibrate instruments and write reports"],
      growthPath: ["Chemist", "Senior chemist / lab lead", "Quality manager"],
      keySkills: ["Titration", "Spectrophotometry", "Documentation (NABL / ISO 17025)", "Safety"],
    },
  }),
  pick(SOL_JOBS, "water-technician", {
    title: "Water and Sewage Treatment Plant Operator / Technician",
    subtitle: "Runs the daily operation of treatment plants, takes samples and adjusts dosing and aeration",
  }),
  {
    id: "waste-manager",
    title: "Waste Management and Recycling Manager (including EPR)",
    subtitle: "Plans collection, segregation and recycling, and tracks producers' recycling duties (Extended Producer Responsibility)",
    employers: ["Waste-management companies", "Recyclers of plastic, e-waste and batteries", "Manufacturers' compliance teams", "Municipal projects"],
    qualifications: ["B.Sc / B.Tech (environmental, chemical or related)", "Management training helps"],
    fresherSalary: "₹3L – ₹5L (estimate)",
    fresherPercent: 34,
    seniorSalary: "≈ ₹5.5L – ₹26.7L for managers (AmbitionBox, waste-management firms)",
    seniorPercent: 64,
    verified: "estimate",
    verifiedNote:
      "No fresher figure was found. The manager range is AmbitionBox's self-reported data for a waste-management 'Manager' (web-search summary), which covers many kinds of manager.",
    details: {
      dayToDay: ["Organise source segregation", "Track waste from collection to disposal", "File recycling returns", "Audit vendors"],
      growthPath: ["Executive", "Manager", "Head of sustainability or operations"],
      keySkills: ["Waste rules", "Logistics", "Material recovery", "Working with people"],
    },
  },
  pick(HAL_JOBS, "ehs-officer", {
    verifiedNote:
      "Payscale India via web-search summary: EHS Officer avg base ≈₹3,44,119 (10th–90th ≈₹1.24L–₹6.30L); early-career ≈₹3,00,838; EHS Manager ≈₹10,13,043 (2025).",
  }),
  {
    id: "sustainability-analyst",
    title: "Sustainability / ESG Analyst",
    subtitle: "Measures a company's energy, water, waste and emissions and prepares its sustainability report",
    employers: ["Large listed companies", "Consulting and audit firms", "Banks and investors"],
    qualifications: ["Degree in science, engineering or commerce", "Sustainability-reporting training"],
    fresherSalary: "≈ ₹5.7L average (Payscale 2026, wide spread)",
    fresherPercent: 46,
    seniorSalary: "₹12L – ₹25L (estimate)",
    seniorPercent: 70,
    verified: "search",
    verifiedNote:
      "Payscale India via web-search summary: Sustainability Analyst average ≈₹5.7L, 10th–90th ≈₹2.8L–₹20L. Not a fresher-only figure. The senior range is an estimate.",
    details: {
      dayToDay: ["Collect data from plants", "Calculate emissions", "Prepare disclosures", "Suggest reduction targets"],
      growthPath: ["Analyst", "Senior consultant / manager", "Head of ESG"],
      keySkills: ["Spreadsheets and data", "Reporting frameworks", "Climate basics", "Clear writing"],
    },
  },
  pick(ORG_JOBS, "csir-scientist", {
    title: "Research Scientist in CSIR-NEERI, other CSIR labs, IITs and IISERs",
    subtitle: "Researches water and air clean-up, waste treatment, cleaner processes and climate chemistry",
  }),
];

// ----------------------------------------------------------------------------
// 4. JOBS — ABROAD (grouped by country)
// ----------------------------------------------------------------------------
export const JOBS_ABROAD = [
  {
    country: "United States",
    flag: "🇺🇸",
    title: "US — Environment and safety",
    entries: [
      {
        title: "Environmental Engineer",
        desc: "Designs ways to control pollution, supply clean water and manage waste.",
        badges: ["Bachelor's degree typical", "F-1 OPT / H-1B routes"],
        salary: "$107,110 median (BLS, May 2025)",
        inrTag: "≈ ₹91L (rough, rate-dependent)",
        verified: "search",
        verifiedNote:
          "BLS Occupational Outlook Handbook via web-search summary: median $107,110 for May 2025; about 39,100 jobs and 6% growth projected for 2025–35. Confirm on bls.gov.",
      },
      abroad(HAL_ABROAD, 0, "Environmental Scientist / Specialist"),
      {
        title: "Occupational Health and Safety Specialist",
        desc: "Inspects workplaces and protects workers from chemical, air and noise hazards.",
        badges: ["Bachelor's degree typical"],
        salary: "$90,150 median (BLS, May 2025)",
        inrTag: "≈ ₹77L (rough, rate-dependent)",
        verified: "search",
        verifiedNote:
          "BLS via web-search summary: specialist median $90,150 for May 2025; 19% growth projected for 2025–35 for specialists and technicians together. Confirm on bls.gov.",
      },
      {
        title: "Environmental Engineering Technician",
        desc: "Helps engineers test, sample and operate pollution-control equipment.",
        badges: ["Associate degree typical"],
        salary: "$59,920 median (BLS, May 2025)",
        inrTag: "≈ ₹51L (rough, rate-dependent)",
        verified: "search",
        verifiedNote:
          "BLS via web-search summary: median $59,920 for May 2025, 3% growth projected for 2025–35. US work-visa options for technician roles are limited and were not researched.",
      },
    ],
  },
  {
    country: "Canada",
    flag: "🇨🇦",
    title: "Canada — Engineering and chemistry",
    entries: [
      {
        title: "Civil / Environmental Engineer",
        desc: "Canada's Job Bank groups environmental engineers with civil engineers (NOC 21300): water, wastewater and waste projects.",
        badges: ["Provincial engineering licence", "Work-permit / Express Entry routes"],
        salary: "C$48.56/hour national median (Job Bank, civil engineers)",
        inrTag: "Convert at the live CAD rate",
        verified: "search",
        verifiedNote:
          "Government of Canada Job Bank wage page for civil engineers, updated 19 Nov 2025, via web-search summary. It covers all civil engineers, not only environmental ones. Licensing and visa rules were not researched.",
      },
      abroad(ORG_ABROAD, 1, "Chemist"),
    ],
  },
];

// ----------------------------------------------------------------------------
// 5. INDUSTRIES
// ----------------------------------------------------------------------------
export const INDUSTRIES = [
  {
    id: "water",
    title: "Water and Sewage Treatment",
    desc: "India's towns and cities produce far more sewage than can be treated. The Central Pollution Control Board's 2021 inventory put urban sewage at about 72,368 million litres a day against treatment capacity of 31,841 (about 44%). That gap means more plants to design, build and run.",
    companies: ["Water and sewage boards", "Treatment-plant builders and operators", "Membrane and pump makers", "Testing laboratories"],
  },
  {
    id: "air",
    title: "Air-Quality Monitoring and Control",
    desc: "Under the National Clean Air Programme, the environment ministry reports that 108 cities had lower PM10 in 2025-26 than in 2017-18, 26 of them by more than 40%. An independent analysis (CREA) found that most monitored cities were still above the national standard, so the work is far from finished.",
    companies: ["Pollution-control boards", "Monitoring-equipment firms", "Industrial pollution-control suppliers", "Research institutes"],
  },
  {
    id: "waste",
    title: "Solid Waste, E-waste and Recycling",
    desc: "The Solid Waste Management Rules, 2026 (in force from 1 April 2026) require four-way sorting at source: wet, dry, sanitary and special-care waste. Ministry figures put e-waste at about 14.15 lakh tonnes in 2025-26, of which about 9.79 lakh tonnes was recycled.",
    companies: ["Waste-management firms", "Plastic, e-waste and battery recyclers", "Compost and biogas plants", "Municipal bodies"],
  },
  {
    id: "climate",
    title: "Renewable Energy and Climate Action",
    desc: "India crossed 300 GW of non-fossil power capacity on 31 July 2026, more than 54% of its installed capacity, and is working towards 500 GW by 2030. Cleaner power is the main way to cut the greenhouse gases you studied.",
    companies: ["Solar and wind developers", "Battery and green-hydrogen firms", "Energy-efficiency consultancies", "Research institutes"],
  },
  {
    id: "compliance",
    title: "Environmental Testing, Audit and Consulting",
    desc: "Projects and factories must measure what they release and show that they follow the rules. The Environment Audit Rules, 2025 added certified and registered environment auditors to this system.",
    companies: ["Accredited testing labs", "Environmental consultancies", "Audit firms", "Safety-service providers"],
  },
  {
    id: "esg",
    title: "Sustainability and ESG Reporting",
    desc: "Large companies must report on energy, water, waste and emissions. Under SEBI's schedule, checking of the core sustainability indicators (BRSR Core) reaches the top 1,000 listed companies in 2026-27.",
    companies: ["Listed companies", "Consulting and assurance firms", "Banks and investment funds"],
  },
];

// ----------------------------------------------------------------------------
// 6. SKILLS EMPLOYERS WANT + FREE RESOURCES
// ----------------------------------------------------------------------------
export const SKILLS = [
  {
    id: "sampling",
    color: "#4ade80",
    name: "Sampling and Testing Water, Air and Soil",
    why: "A result is only as good as the sample. DO, BOD, COD, pH, turbidity and particulate measurements are daily work in this field.",
    topics: ["Sample collection", "DO, BOD, COD", "Air sampling for PM", "Calibration"],
    priority: "High",
    percent: 88,
  },
  {
    id: "instruments",
    color: "#22d3ee",
    name: "Analytical Instruments",
    why: "Pesticides and toxic metals are found at very low levels. Labs rely on instruments and on people who can trust and question their readings.",
    topics: ["Spectrophotometry", "AAS / ICP", "GC-MS", "Quality records"],
    priority: "High",
    percent: 80,
  },
  {
    id: "rules",
    color: "#fbbf24",
    name: "Environmental Rules and Standards",
    why: "Air, water and waste are regulated. Knowing what the limit is, and why, turns a measurement into a decision.",
    topics: ["Emission and effluent standards", "Waste rules", "Impact assessment", "Montreal Protocol"],
    priority: "High",
    percent: 76,
  },
  {
    id: "data",
    color: "#a78bfa",
    name: "Data, Maps and Models",
    why: "Monitoring produces long series of numbers from many places. Spreadsheets, simple coding and maps reveal where and when pollution happens.",
    topics: ["Spreadsheets", "Basic statistics", "Python", "GIS"],
    priority: "Medium",
    percent: 68,
  },
  {
    id: "communication",
    color: "#f472b6",
    name: "Reporting and Talking to People",
    why: "Findings must be understood by managers, officials and local residents, or nothing changes.",
    topics: ["Clear reports", "Presentations", "Local language", "Honest reporting of limits"],
    priority: "Medium",
    percent: 70,
  },
  {
    id: "safety",
    color: "#f87171",
    name: "Chemical and Field Safety",
    why: "Sewage, waste sites and industrial samples carry germs and toxic substances. Safe habits protect you and your team.",
    topics: ["Protective equipment", "Safety data sheets", "Hazardous waste", "Gases in closed spaces"],
    priority: "High",
    percent: 90,
  },
];

export const FREE_RESOURCES = [
  {
    name: "Your Class 11 Chemistry textbook: the environmental chemistry chapter",
    provider: "NCERT / State textbook corporation",
    type: "Textbook",
    desc: "Your main reference. Redraw the smog, ozone-cycle and sewage-treatment flow charts from memory.",
  },
  {
    name: "Environmental science and engineering courses",
    provider: "NPTEL / SWAYAM (IIT-led)",
    type: "Video course",
    desc: "Search the current catalogue at nptel.ac.in. Run dates change, and certificate exams may carry a fee.",
  },
  {
    name: "Air Quality Index data",
    provider: "Central Pollution Control Board (cpcb.nic.in)",
    type: "Data",
    desc: "Look up the air quality of your nearest monitored city for a week and note which pollutant is highest.",
  },
  {
    name: "UN Environment Programme",
    provider: "unep.org",
    type: "Reference",
    desc: "Readable reports on climate, ozone, plastics and pollution from around the world.",
  },
  {
    name: "Ozone Secretariat",
    provider: "UN Environment Programme (ozone.unep.org)",
    type: "Reference",
    desc: "The Montreal Protocol, its amendments and the science behind the ozone layer.",
  },
  {
    name: "One-day waste audit",
    provider: "You",
    type: "Project",
    desc: "List what your home or school throws away in a day, sort it into wet, dry, sanitary and special-care waste, and suggest one change. Do not handle sharp, soiled or chemical waste.",
  },
];

// ----------------------------------------------------------------------------
// 7. EXAMS — shared entries with environment-specific wording, plus three more.
// ----------------------------------------------------------------------------
export const EXAMS = [
  exam("JEE", {
    desc: "Gateway to IITs/NITs for engineering branches including Civil, Chemical and (where offered) Environmental Engineering. Pattern as reported in the Sep 2026 research pass: 2 sessions a year (January and April). The 2027 cycle was not re-searched — read the NTA / JoSAA notices.",
  }),
  exam("CUET", {
    desc: "Common entrance for central and many other universities, including B.Sc Environmental Science and B.Sc Chemistry. As reported in the Sep 2026 pass it changed for 2026 (computer-based only, up to 5 subjects). Check each university's subject rules.",
  }),
  exam("IAT"),
  exam("NEST"),
  exam("JAM"),
  {
    badge: "CUET-PG",
    color: "#f472b6",
    title: "CUET-PG (Environmental Science, SCQP11)",
    desc: "Entry to M.Sc Environmental Science at participating universities. The 2027 bulletin was not yet published at the time of research; it is expected from NTA around the turn of the year. Check the NTA site.",
    meta: ["Post-UG", "National level", "M.Sc entry"],
  },
  exam("GATE", {
    title: "GATE (Environmental Science and Engineering ES / Chemistry CY)",
    desc: "For M.Tech admission with stipend, and used by some public bodies for recruitment. GATE 2027 is organised by IIT Madras and held on weekends in February 2027; paper-wise dates were not consistent across sources. Confirm on gate2027.iitm.ac.in.",
  }),
  exam("NET"),
  {
    badge: "IFoS",
    color: "#22c55e",
    title: "UPSC Indian Forest Service Examination",
    desc: "Recruits officers who manage forests and wildlife. It needs a bachelor's degree with listed subjects and has an age limit (reported as 21–32 years, with relaxations). The subject list was not confirmed — read the current UPSC notification on upsc.gov.in.",
    meta: ["Post-UG", "National level", "Government service"],
  },
  {
    badge: "PCB",
    color: "#f97316",
    title: "Pollution Control Board recruitment (CPCB / State PCBs)",
    desc: "Boards recruit scientists, engineers and assistants through their own notifications and tests. Posts, qualifications and dates differ every time, so follow cpcb.nic.in and your State Board's site.",
    meta: ["Post-UG / Post-PG", "Central and state", "Government jobs"],
  },
];
