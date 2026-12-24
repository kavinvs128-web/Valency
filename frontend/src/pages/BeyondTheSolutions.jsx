import { useState } from "react";
import {
  ArrowLeft,
  GraduationCap,
  Award,
  Briefcase,
  Plane,
  Factory,
  Lightbulb,
  Pencil,
  ChevronDown,
  FlaskConical,
  CheckCircle2,
  Landmark,
  AlertTriangle,
} from "lucide-react";
import "../styles/BeyondTheSolutions.css";
import valencyLogo from "../assets/valency-logo.svg";
import {
  UG_COURSES,
  PG_STEPS,
  JOBS_INDIA,
  JOBS_ABROAD,
  INDUSTRIES,
  SKILLS,
  FREE_RESOURCES,
  EXAMS,
} from "../data/solutionsCareerData";

function countVerified() {
  const tally = { search: 0, "public-scale": 0, estimate: 0 };
  const add = (x) => { if (x && tally[x.verified] !== undefined) tally[x.verified] += 1; };
  UG_COURSES.forEach(add);
  PG_STEPS.forEach((g) => g.steps.forEach(add));
  JOBS_INDIA.forEach(add);
  JOBS_ABROAD.forEach((c) => c.entries.forEach(add));
  return tally;
}
const tally = countVerified();

/* ── Data ─────────────────────────────────────────────────────────────── */

const TABS = [
  { id: "ug", label: "UG Courses", icon: GraduationCap },
  { id: "pg", label: "PG / Research", icon: Award },
  { id: "jobsIndia", label: "Jobs — India", icon: Briefcase },
  { id: "jobsAbroad", label: "Jobs — Abroad", icon: Plane },
  { id: "industry", label: "Industries", icon: Factory },
  { id: "skills", label: "Skills", icon: Lightbulb },
  { id: "exams", label: "Exams", icon: Pencil },
];

const VERIFY_META = {
  search: { icon: CheckCircle2, label: "Verified (web)", cls: "search" },
  "public-scale": { icon: Landmark, label: "Official pay scale", cls: "scale" },
  estimate: { icon: AlertTriangle, label: "Estimate", cls: "estimate" },
};

/* ── Small reusable pieces ────────────────────────────────────────────── */

function Badge({ children }) {
  return <span className="bso-badge">{children}</span>;
}

function SalaryBar({ pct }) {
  return (
    <div className="bso-salary-bar">
      <div className="bso-salary-fill" style={{ width: `${pct}%` }} />
    </div>
  );
}

function Expand({ open, children }) {
  if (!open) return null;
  return <div className="bso-expand">{children}</div>;
}

function DetailGrid({ items }) {
  const rows = items.filter(([, val]) => val);
  if (rows.length === 0) return null;
  return (
    <div className="bso-detail-grid">
      {rows.map(([label, val]) => (
        <div className="bso-detail-item" key={label}>
          <div className="bso-detail-label">{label}</div>
          <div className="bso-detail-val">{val}</div>
        </div>
      ))}
    </div>
  );
}

function VerifiedBadge({ verified }) {
  const meta = VERIFY_META[verified];
  if (!meta) return null;
  const Icon = meta.icon;
  return (
    <span className={`bso-verified bso-verified--${meta.cls}`}>
      <Icon size={13} /> {meta.label}
    </span>
  );
}

function VerifiedNote({ note }) {
  if (!note) return null;
  return (
    <div className="bso-verified-note">
      <strong>Source note:</strong> {note}
    </div>
  );
}

function courseDetailItems(details) {
  return [
    ["Top colleges", details.topColleges?.join(", ")],
    ["Career exits", details.careerExits?.join(", ")],
    ["Key subjects", details.keySubjects?.join(", ")],
    ["Further study", details.furtherStudy?.join(", ")],
  ];
}

/* ── Main component ───────────────────────────────────────────────────── */

export default function BeyondTheSolutions({ onBack, darkMode = true }) {
  const [activeTab, setActiveTab] = useState("ug");
  const [expandedId, setExpandedId] = useState(null);

  function toggle(id) {
    setExpandedId((prev) => (prev === id ? null : id));
  }

  return (
    <div className={darkMode ? "bso-root" : "bso-root light"}>
      {/* Topbar */}
      <div className="bso-topbar">
        <div className="bso-top-left">
          <div className="bso-logo-area">
            <img className="bso-logo-img" src={valencyLogo} alt="Valency" />
            <div className="bso-logo-sub">LEARN • BOND • MASTER</div>
          </div>
          <div className="bso-divider" />
          <div className="bso-page-title">
            <FlaskConical size={22} />
            <span>Class 11</span>
          </div>
        </div>
        <button className="bso-back-btn" onClick={onBack}>
          <ArrowLeft size={22} /> Back to Class 11
        </button>
      </div>

      {/* Hero */}
      <div className="bso-hero">
        <div className="bso-hero-chip">
          <FlaskConical size={20} /> CLASS 11 CHEMISTRY — SOLUTIONS
        </div>
        <h1 className="bso-hero-title">
          Your Complete Career<br />
          <span>Roadmap After Class 12</span>
        </h1>
        <p className="bso-hero-sub">
          Every course, exam, job role, salary, and skill connected to solutions — from drinking-water and
          desalination plants, medicines and food processing to dialysis machines and a diver's air tank —
          with a transparent verification tag on every figure, so you know what's confirmed and what's
          still an estimate.
        </p>
        <div className="bso-hero-stats">
          <div className="bso-stat search"><div className="bso-stat-num">{tally.search}</div><div className="bso-stat-label">Web-verified figures</div></div>
          <div className="bso-stat scale"><div className="bso-stat-num">{tally["public-scale"]}</div><div className="bso-stat-label">Official pay scales</div></div>
          <div className="bso-stat estimate"><div className="bso-stat-num">{tally.estimate}</div><div className="bso-stat-label">Estimates — flagged</div></div>
          <div className="bso-stat"><div className="bso-stat-num">{INDUSTRIES.length}</div><div className="bso-stat-label">Core industries</div></div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bso-nav-tabs">
        {TABS.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              className={activeTab === t.id ? "bso-tab active" : "bso-tab"}
              onClick={() => { setActiveTab(t.id); setExpandedId(null); }}
            >
              <Icon size={20} className="bso-tab-icon" /> {t.label}
            </button>
          );
        })}
      </div>

      <div className="bso-section">
        {/* UG COURSES */}
        {activeTab === "ug" && (
          <>
            <div className="bso-sec-title">Undergraduate courses after Class 12</div>
            <div className="bso-sec-desc">These degree programs build directly on the solutions you just learned. Click any row to see details, required exams, and career outcomes.</div>
            <div className="bso-table-wrap">
              <div className="bso-table-header bso-col-4">
                <span>Course and college type</span><span>Entrance exam</span><span>Duration</span><span>Avg. starting salary</span>
              </div>
              {UG_COURSES.map((c) => (
                <div key={c.id}>
                  <div className="bso-table-row bso-col-4" onClick={() => toggle(c.id)}>
                    <div>
                      <div className="bso-row-main">{c.title} <ChevronDown size={20} className={expandedId === c.id ? "bso-arrow open" : "bso-arrow"} /></div>
                      <div className="bso-row-sub">{c.subtitle}</div>
                    </div>
                    <div>{c.entranceExams.map((e) => <Badge key={e}>{e}</Badge>)}</div>
                    <div><Badge>{c.duration}</Badge></div>
                    <div>
                      <div className="bso-salary-text">{c.salary}</div>
                      <SalaryBar pct={c.salaryPercent} />
                      <VerifiedBadge verified={c.verified} />
                    </div>
                  </div>
                  <Expand open={expandedId === c.id}>
                    <div><b className="bso-accent">Why this course?</b> {c.whyBlurb}</div>
                    <DetailGrid items={courseDetailItems(c.details)} />
                    <VerifiedNote note={c.verifiedNote} />
                  </Expand>
                </div>
              ))}
            </div>
          </>
        )}

        {/* PG / RESEARCH */}
        {activeTab === "pg" && (
          <>
            <div className="bso-sec-title">Postgraduate and research pathways</div>
            <div className="bso-sec-desc">After your undergraduate degree, these are the paths that take you deeper into separation processes, membranes, analytical chemistry, food and pharmaceutical science.</div>
            <div className="bso-path-wrap">
              {PG_STEPS.map((group, gi) => (
                <div className="bso-path-step" key={group.group}>
                  <div className="bso-path-line-col">
                    <div className="bso-path-circle">{group.group.charAt(0)}</div>
                    {gi < PG_STEPS.length - 1 && <div className="bso-path-connector" />}
                  </div>
                  <div className="bso-path-body">
                    <div className="bso-path-title">{group.group}</div>
                    <div className="bso-path-entries">
                      {group.steps.map((s, si) => {
                        const key = `${group.group}-${si}`;
                        return (
                          <div key={key}>
                            <div className="bso-path-entry" onClick={() => toggle(key)}>
                              <div className="bso-pe-left">
                                <div className="bso-pe-title">{s.title} <ChevronDown size={18} className={expandedId === key ? "bso-arrow open" : "bso-arrow"} /></div>
                                <div className="bso-pe-desc">{s.desc}</div>
                                {s.badges && <div className="bso-pe-badges">{s.badges.map((b) => <Badge key={b}>{b}</Badge>)}</div>}
                              </div>
                              <div className="bso-pe-right">
                                <div className="bso-pe-salary">{s.salary}</div>
                                <div className="bso-pe-tag">{s.tag}</div>
                                <VerifiedBadge verified={s.verified} />
                              </div>
                            </div>
                            <Expand open={expandedId === key}>
                              {s.details && <DetailGrid items={courseDetailItems(s.details)} />}
                              <VerifiedNote note={s.verifiedNote} />
                            </Expand>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* JOBS INDIA */}
        {activeTab === "jobsIndia" && (
          <>
            <div className="bso-sec-title">Jobs in India — where solution chemistry is used daily</div>
            <div className="bso-sec-desc">Real roles, real companies. Click any row for details.</div>
            <div className="bso-table-wrap">
              <div className="bso-table-header bso-col-5">
                <span>Role and sector</span><span>Key employers</span><span>Qualification</span><span>Fresher salary</span><span>Senior salary</span>
              </div>
              {JOBS_INDIA.map((j) => (
                <div key={j.id}>
                  <div className="bso-table-row bso-col-5" onClick={() => toggle(j.id)}>
                    <div>
                      <div className="bso-row-main">{j.title} <ChevronDown size={20} className={expandedId === j.id ? "bso-arrow open" : "bso-arrow"} /></div>
                      <div className="bso-row-sub">{j.subtitle}</div>
                    </div>
                    <div><div className="bso-row-sub">{j.employers.join(", ")}</div></div>
                    <div>{j.qualifications.map((q) => <Badge key={q}>{q}</Badge>)}</div>
                    <div><div className="bso-salary-text">{j.fresherSalary}</div><SalaryBar pct={j.fresherPercent} /></div>
                    <div><div className="bso-salary-text">{j.seniorSalary}</div><SalaryBar pct={j.seniorPercent} /></div>
                  </div>
                  <Expand open={expandedId === j.id}>
                    <VerifiedBadge verified={j.verified} />
                    <DetailGrid items={[
                      ["What you do daily", j.details.dayToDay?.join(" · ")],
                      ["Growth path", j.details.growthPath?.join(" · ")],
                      ["Key skills", j.details.keySkills?.join(", ")],
                    ]} />
                    <VerifiedNote note={j.verifiedNote} />
                  </Expand>
                </div>
              ))}
            </div>
          </>
        )}

        {/* JOBS ABROAD */}
        {activeTab === "jobsAbroad" && (
          <>
            <div className="bso-sec-title">Global career destinations for chemistry, food, pharma and water professionals</div>
            <div className="bso-sec-desc">Countries and roles that use this knowledge. Salaries in local currency; INR equivalents are rough and rate-dependent. Only the US and Canada were researched in this pass.</div>
            <div className="bso-path-wrap">
              {JOBS_ABROAD.map((country, ci) => (
                <div className="bso-path-step" key={country.country}>
                  <div className="bso-path-line-col">
                    <div className="bso-path-circle">{country.flag}</div>
                    {ci < JOBS_ABROAD.length - 1 && <div className="bso-path-connector" />}
                  </div>
                  <div className="bso-path-body">
                    <div className="bso-path-title">{country.title}</div>
                    <div className="bso-path-entries">
                      {country.entries.map((e, ei) => {
                        const key = `${country.country}-${ei}`;
                        return (
                          <div key={key}>
                            <div className="bso-path-entry" onClick={() => toggle(key)}>
                              <div className="bso-pe-left">
                                <div className="bso-pe-title">{e.title} <ChevronDown size={18} className={expandedId === key ? "bso-arrow open" : "bso-arrow"} /></div>
                                <div className="bso-pe-desc">{e.desc}</div>
                                {e.badges && <div className="bso-pe-badges">{e.badges.map((b) => <Badge key={b}>{b}</Badge>)}</div>}
                              </div>
                              <div className="bso-pe-right">
                                <div className="bso-pe-salary">{e.salary}</div>
                                <div className="bso-pe-tag">{e.inrTag}</div>
                                <VerifiedBadge verified={e.verified} />
                              </div>
                            </div>
                            <Expand open={expandedId === key}>
                              <VerifiedNote note={e.verifiedNote} />
                            </Expand>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* INDUSTRIES */}
        {activeTab === "industry" && (
          <>
            <div className="bso-sec-title">Where solutions are used in industry</div>
            <div className="bso-sec-desc">Each of these industries works with concentration, solubility, vapour pressure, colligative properties and osmosis from this lesson.</div>
            <div className="bso-ind-list">
              {INDUSTRIES.map((ind, i) => (
                <div className="bso-ind-row" key={ind.id}>
                  <div className="bso-ind-num">{i + 1}</div>
                  <div className="bso-ind-body">
                    <div className="bso-ind-title">{ind.title}</div>
                    <div className="bso-ind-desc">{ind.desc}</div>
                    <div className="bso-ind-tags">{ind.companies.map((c) => <Badge key={c}>{c}</Badge>)}</div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* SKILLS */}
        {activeTab === "skills" && (
          <>
            <div className="bso-why-banner">
              <div className="bso-why-icon">🎯</div>
              <div>
                <div className="bso-why-title">What employers actually want</div>
                <div className="bso-why-text">Technical knowledge alone is not enough. These are the skills that separate candidates who get hired from those who don't — build them alongside your degree.</div>
              </div>
            </div>
            <div className="bso-skill-grid">
              {SKILLS.map((s) => (
                <div className="bso-skill-card" key={s.id}>
                  <div className="bso-skill-top">
                    <div
                      className="bso-skill-icon"
                      style={{ background: `${s.color}22`, color: s.color, borderColor: `${s.color}55` }}
                    >
                      <Lightbulb size={24} />
                    </div>
                    <div><div className="bso-skill-name">{s.name}</div><div className="bso-skill-why">{s.why}</div></div>
                  </div>
                  <div className="bso-skill-topics">{s.topics.map((t) => <Badge key={t}>{t}</Badge>)}</div>
                  <div className="bso-prog-row">
                    <span className="bso-prog-label">Employer priority</span>
                    <div className="bso-prog-bar"><div className="bso-prog-fill" style={{ width: `${s.percent}%`, background: s.color }} /></div>
                    <span className="bso-prog-val">{s.priority}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="bso-free-box">
              <div className="bso-free-title">Free ways to build these skills right now</div>
              <div className="bso-ind-list">
                {FREE_RESOURCES.map((r, i) => (
                  <div className="bso-ind-row bso-ind-row--compact" key={r.name}>
                    <div className="bso-ind-num">{i + 1}</div>
                    <div className="bso-ind-body">
                      <div className="bso-ind-title">{r.name} <span className="bso-free-provider">— {r.provider}</span></div>
                      <div className="bso-ind-desc">{r.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* EXAMS */}
        {activeTab === "exams" && (
          <>
            <div className="bso-sec-title">Key entrance exams — complete reference</div>
            <div className="bso-sec-desc">Every exam you need to know, when to write it, and exactly what it opens for you. Entrance exams are shared with the Periodic Classification page, so dates are checked in one place; GPAT is added for this lesson.</div>
            <div className="bso-exam-list">
              {EXAMS.map((ex) => (
                <div className="bso-exam-row" key={ex.badge}>
                  <div className="bso-exam-badge-box">
                    <span className="bso-exam-name-badge" style={{ background: `${ex.color}1f`, color: ex.color, borderColor: `${ex.color}55` }}>{ex.badge}</span>
                  </div>
                  <div className="bso-exam-body">
                    <div className="bso-exam-title">{ex.title}</div>
                    <div className="bso-exam-desc">{ex.desc}</div>
                    <div className="bso-exam-meta">{ex.meta.map((m) => <Badge key={m}>{m}</Badge>)}</div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
