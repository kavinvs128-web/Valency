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
import "../styles/BeyondTheThermo.css";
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
} from "../data/thermoCareerData";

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
  return <span className="bth-badge">{children}</span>;
}

function SalaryBar({ pct }) {
  return (
    <div className="bth-salary-bar">
      <div className="bth-salary-fill" style={{ width: `${pct}%` }} />
    </div>
  );
}

function Expand({ open, children }) {
  if (!open) return null;
  return <div className="bth-expand">{children}</div>;
}

function DetailGrid({ items }) {
  const rows = items.filter(([, val]) => val);
  if (rows.length === 0) return null;
  return (
    <div className="bth-detail-grid">
      {rows.map(([label, val]) => (
        <div className="bth-detail-item" key={label}>
          <div className="bth-detail-label">{label}</div>
          <div className="bth-detail-val">{val}</div>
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
    <span className={`bth-verified bth-verified--${meta.cls}`}>
      <Icon size={13} /> {meta.label}
    </span>
  );
}

function VerifiedNote({ note }) {
  if (!note) return null;
  return (
    <div className="bth-verified-note">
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

export default function BeyondTheThermo({ onBack, darkMode = true }) {
  const [activeTab, setActiveTab] = useState("ug");
  const [expandedId, setExpandedId] = useState(null);

  function toggle(id) {
    setExpandedId((prev) => (prev === id ? null : id));
  }

  return (
    <div className={darkMode ? "bth-root" : "bth-root light"}>
      {/* Topbar */}
      <div className="bth-topbar">
        <div className="bth-top-left">
          <div className="bth-logo-area">
            <img className="bth-logo-img" src={valencyLogo} alt="Valency" />
            <div className="bth-logo-sub">LEARN • BOND • MASTER</div>
          </div>
          <div className="bth-divider" />
          <div className="bth-page-title">
            <FlaskConical size={22} />
            <span>Class 11</span>
          </div>
        </div>
        <button className="bth-back-btn" onClick={onBack}>
          <ArrowLeft size={22} /> Back to Class 11
        </button>
      </div>

      {/* Hero */}
      <div className="bth-hero">
        <div className="bth-hero-chip">
          <FlaskConical size={20} /> CLASS 11 CHEMISTRY — THERMODYNAMICS
        </div>
        <h1 className="bth-hero-title">
          Your Complete Career<br />
          <span>Roadmap After Class 12</span>
        </h1>
        <p className="bth-hero-sub">
          Every course, exam, job role, salary, and skill connected to heat and energy — from power
          plants, refineries and steel furnaces to air conditioners, food processing, batteries and
          rocket engines — with a transparent verification tag on every figure, so you know what's
          confirmed and what's still an estimate.
        </p>
        <div className="bth-hero-stats">
          <div className="bth-stat search"><div className="bth-stat-num">{tally.search}</div><div className="bth-stat-label">Web-verified figures</div></div>
          <div className="bth-stat scale"><div className="bth-stat-num">{tally["public-scale"]}</div><div className="bth-stat-label">Official pay scales</div></div>
          <div className="bth-stat estimate"><div className="bth-stat-num">{tally.estimate}</div><div className="bth-stat-label">Estimates — flagged</div></div>
          <div className="bth-stat"><div className="bth-stat-num">{INDUSTRIES.length}</div><div className="bth-stat-label">Core industries</div></div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bth-nav-tabs">
        {TABS.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              className={activeTab === t.id ? "bth-tab active" : "bth-tab"}
              onClick={() => { setActiveTab(t.id); setExpandedId(null); }}
            >
              <Icon size={20} className="bth-tab-icon" /> {t.label}
            </button>
          );
        })}
      </div>

      <div className="bth-section">
        {/* UG COURSES */}
        {activeTab === "ug" && (
          <>
            <div className="bth-sec-title">Undergraduate courses after Class 12</div>
            <div className="bth-sec-desc">These degree programs build directly on the thermodynamics you just learned. Click any row to see details, required exams, and career outcomes.</div>
            <div className="bth-table-wrap">
              <div className="bth-table-header bth-col-4">
                <span>Course and college type</span><span>Entrance exam</span><span>Duration</span><span>Avg. starting salary</span>
              </div>
              {UG_COURSES.map((c) => (
                <div key={c.id}>
                  <div className="bth-table-row bth-col-4" onClick={() => toggle(c.id)}>
                    <div>
                      <div className="bth-row-main">{c.title} <ChevronDown size={20} className={expandedId === c.id ? "bth-arrow open" : "bth-arrow"} /></div>
                      <div className="bth-row-sub">{c.subtitle}</div>
                    </div>
                    <div>{c.entranceExams.map((e) => <Badge key={e}>{e}</Badge>)}</div>
                    <div><Badge>{c.duration}</Badge></div>
                    <div>
                      <div className="bth-salary-text">{c.salary}</div>
                      <SalaryBar pct={c.salaryPercent} />
                      <VerifiedBadge verified={c.verified} />
                    </div>
                  </div>
                  <Expand open={expandedId === c.id}>
                    <div><b className="bth-accent">Why this course?</b> {c.whyBlurb}</div>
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
            <div className="bth-sec-title">Postgraduate and research pathways</div>
            <div className="bth-sec-desc">After your undergraduate degree, these are the paths that take you deeper into thermal engineering, energy science and physical chemistry.</div>
            <div className="bth-path-wrap">
              {PG_STEPS.map((group, gi) => (
                <div className="bth-path-step" key={group.group}>
                  <div className="bth-path-line-col">
                    <div className="bth-path-circle">{group.group.charAt(0)}</div>
                    {gi < PG_STEPS.length - 1 && <div className="bth-path-connector" />}
                  </div>
                  <div className="bth-path-body">
                    <div className="bth-path-title">{group.group}</div>
                    <div className="bth-path-entries">
                      {group.steps.map((s, si) => {
                        const key = `${group.group}-${si}`;
                        return (
                          <div key={key}>
                            <div className="bth-path-entry" onClick={() => toggle(key)}>
                              <div className="bth-pe-left">
                                <div className="bth-pe-title">{s.title} <ChevronDown size={18} className={expandedId === key ? "bth-arrow open" : "bth-arrow"} /></div>
                                <div className="bth-pe-desc">{s.desc}</div>
                                {s.badges && <div className="bth-pe-badges">{s.badges.map((b) => <Badge key={b}>{b}</Badge>)}</div>}
                              </div>
                              <div className="bth-pe-right">
                                <div className="bth-pe-salary">{s.salary}</div>
                                <div className="bth-pe-tag">{s.tag}</div>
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
            <div className="bth-sec-title">Jobs in India — where thermodynamics is used daily</div>
            <div className="bth-sec-desc">Real roles, real companies. Click any row for details.</div>
            <div className="bth-table-wrap">
              <div className="bth-table-header bth-col-5">
                <span>Role and sector</span><span>Key employers</span><span>Qualification</span><span>Fresher salary</span><span>Senior salary</span>
              </div>
              {JOBS_INDIA.map((j) => (
                <div key={j.id}>
                  <div className="bth-table-row bth-col-5" onClick={() => toggle(j.id)}>
                    <div>
                      <div className="bth-row-main">{j.title} <ChevronDown size={20} className={expandedId === j.id ? "bth-arrow open" : "bth-arrow"} /></div>
                      <div className="bth-row-sub">{j.subtitle}</div>
                    </div>
                    <div><div className="bth-row-sub">{j.employers.join(", ")}</div></div>
                    <div>{j.qualifications.map((q) => <Badge key={q}>{q}</Badge>)}</div>
                    <div><div className="bth-salary-text">{j.fresherSalary}</div><SalaryBar pct={j.fresherPercent} /></div>
                    <div><div className="bth-salary-text">{j.seniorSalary}</div><SalaryBar pct={j.seniorPercent} /></div>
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
            <div className="bth-sec-title">Global career destinations for energy, process and materials engineers</div>
            <div className="bth-sec-desc">Countries and roles that use this knowledge. Salaries in local currency; INR equivalents are rough and rate-dependent. A missing figure means none could be verified.</div>
            <div className="bth-path-wrap">
              {JOBS_ABROAD.map((country, ci) => (
                <div className="bth-path-step" key={country.country}>
                  <div className="bth-path-line-col">
                    <div className="bth-path-circle">{country.flag}</div>
                    {ci < JOBS_ABROAD.length - 1 && <div className="bth-path-connector" />}
                  </div>
                  <div className="bth-path-body">
                    <div className="bth-path-title">{country.title}</div>
                    <div className="bth-path-entries">
                      {country.entries.map((e, ei) => {
                        const key = `${country.country}-${ei}`;
                        return (
                          <div key={key}>
                            <div className="bth-path-entry" onClick={() => toggle(key)}>
                              <div className="bth-pe-left">
                                <div className="bth-pe-title">{e.title} <ChevronDown size={18} className={expandedId === key ? "bth-arrow open" : "bth-arrow"} /></div>
                                <div className="bth-pe-desc">{e.desc}</div>
                                {e.badges && <div className="bth-pe-badges">{e.badges.map((b) => <Badge key={b}>{b}</Badge>)}</div>}
                              </div>
                              <div className="bth-pe-right">
                                <div className="bth-pe-salary">{e.salary}</div>
                                <div className="bth-pe-tag">{e.inrTag}</div>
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
            <div className="bth-sec-title">Where thermodynamics is used in industry</div>
            <div className="bth-sec-desc">Each of these industries works with the heat, work, enthalpy and free-energy ideas from this lesson.</div>
            <div className="bth-ind-list">
              {INDUSTRIES.map((ind, i) => (
                <div className="bth-ind-row" key={ind.id}>
                  <div className="bth-ind-num">{i + 1}</div>
                  <div className="bth-ind-body">
                    <div className="bth-ind-title">{ind.title}</div>
                    <div className="bth-ind-desc">{ind.desc}</div>
                    <div className="bth-ind-tags">{ind.companies.map((c) => <Badge key={c}>{c}</Badge>)}</div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* SKILLS */}
        {activeTab === "skills" && (
          <>
            <div className="bth-why-banner">
              <div className="bth-why-icon">🎯</div>
              <div>
                <div className="bth-why-title">What employers actually want</div>
                <div className="bth-why-text">Technical knowledge alone is not enough. These are the skills that separate candidates who get hired from those who don't — build them alongside your degree.</div>
              </div>
            </div>
            <div className="bth-skill-grid">
              {SKILLS.map((s) => (
                <div className="bth-skill-card" key={s.id}>
                  <div className="bth-skill-top">
                    <div
                      className="bth-skill-icon"
                      style={{ background: `${s.color}22`, color: s.color, borderColor: `${s.color}55` }}
                    >
                      <Lightbulb size={24} />
                    </div>
                    <div><div className="bth-skill-name">{s.name}</div><div className="bth-skill-why">{s.why}</div></div>
                  </div>
                  <div className="bth-skill-topics">{s.topics.map((t) => <Badge key={t}>{t}</Badge>)}</div>
                  <div className="bth-prog-row">
                    <span className="bth-prog-label">Employer priority</span>
                    <div className="bth-prog-bar"><div className="bth-prog-fill" style={{ width: `${s.percent}%`, background: s.color }} /></div>
                    <span className="bth-prog-val">{s.priority}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="bth-free-box">
              <div className="bth-free-title">Free ways to build these skills right now</div>
              <div className="bth-ind-list">
                {FREE_RESOURCES.map((r, i) => (
                  <div className="bth-ind-row bth-ind-row--compact" key={r.name}>
                    <div className="bth-ind-num">{i + 1}</div>
                    <div className="bth-ind-body">
                      <div className="bth-ind-title">{r.name} <span className="bth-free-provider">— {r.provider}</span></div>
                      <div className="bth-ind-desc">{r.desc}</div>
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
            <div className="bth-sec-title">Key entrance exams — complete reference</div>
            <div className="bth-sec-desc">Every exam you need to know, when to write it, and exactly what it opens for you. Entrance exams are shared with the Periodic Classification page, so dates are checked in one place; the BEE certification is added for this lesson.</div>
            <div className="bth-exam-list">
              {EXAMS.map((ex) => (
                <div className="bth-exam-row" key={ex.badge}>
                  <div className="bth-exam-badge-box">
                    <span className="bth-exam-name-badge" style={{ background: `${ex.color}1f`, color: ex.color, borderColor: `${ex.color}55` }}>{ex.badge}</span>
                  </div>
                  <div className="bth-exam-body">
                    <div className="bth-exam-title">{ex.title}</div>
                    <div className="bth-exam-desc">{ex.desc}</div>
                    <div className="bth-exam-meta">{ex.meta.map((m) => <Badge key={m}>{m}</Badge>)}</div>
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
