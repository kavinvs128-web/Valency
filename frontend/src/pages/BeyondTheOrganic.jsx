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
import "../styles/BeyondTheOrganic.css";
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
} from "../data/organicCareerData";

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
  return <span className="bco-badge">{children}</span>;
}

function SalaryBar({ pct }) {
  return (
    <div className="bco-salary-bar">
      <div className="bco-salary-fill" style={{ width: `${pct}%` }} />
    </div>
  );
}

function Expand({ open, children }) {
  if (!open) return null;
  return <div className="bco-expand">{children}</div>;
}

function DetailGrid({ items }) {
  const rows = items.filter(([, val]) => val);
  if (rows.length === 0) return null;
  return (
    <div className="bco-detail-grid">
      {rows.map(([label, val]) => (
        <div className="bco-detail-item" key={label}>
          <div className="bco-detail-label">{label}</div>
          <div className="bco-detail-val">{val}</div>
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
    <span className={`bco-verified bco-verified--${meta.cls}`}>
      <Icon size={13} /> {meta.label}
    </span>
  );
}

function VerifiedNote({ note }) {
  if (!note) return null;
  return (
    <div className="bco-verified-note">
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

export default function BeyondTheOrganic({ onBack, darkMode = true }) {
  const [activeTab, setActiveTab] = useState("ug");
  const [expandedId, setExpandedId] = useState(null);

  function toggle(id) {
    setExpandedId((prev) => (prev === id ? null : id));
  }

  return (
    <div className={darkMode ? "bco-root" : "bco-root light"}>
      {/* Topbar */}
      <div className="bco-topbar">
        <div className="bco-top-left">
          <div className="bco-logo-area">
            <img className="bco-logo-img" src={valencyLogo} alt="Valency" />
            <div className="bco-logo-sub">LEARN • BOND • MASTER</div>
          </div>
          <div className="bco-divider" />
          <div className="bco-page-title">
            <FlaskConical size={22} />
            <span>Class 11</span>
          </div>
        </div>
        <button className="bco-back-btn" onClick={onBack}>
          <ArrowLeft size={22} /> Back to Class 11
        </button>
      </div>

      {/* Hero */}
      <div className="bco-hero">
        <div className="bco-hero-chip">
          <FlaskConical size={20} /> CLASS 11 CHEMISTRY — FUNDAMENTALS OF ORGANIC CHEMISTRY
        </div>
        <h1 className="bco-hero-title">
          Your Complete Career<br />
          <span>Roadmap After Class 12</span>
        </h1>
        <p className="bco-hero-sub">
          Every course, exam, job role, salary, and skill connected to organic chemistry — from new medicines,
          crop-protection chemicals and dyes to flavours, forensic labs and plastics — with a transparent
          verification tag on every figure, so you know what's confirmed and what's still an estimate.
        </p>
        <div className="bco-hero-stats">
          <div className="bco-stat search"><div className="bco-stat-num">{tally.search}</div><div className="bco-stat-label">Web-verified figures</div></div>
          <div className="bco-stat scale"><div className="bco-stat-num">{tally["public-scale"]}</div><div className="bco-stat-label">Official pay scales</div></div>
          <div className="bco-stat estimate"><div className="bco-stat-num">{tally.estimate}</div><div className="bco-stat-label">Estimates — flagged</div></div>
          <div className="bco-stat"><div className="bco-stat-num">{INDUSTRIES.length}</div><div className="bco-stat-label">Core industries</div></div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bco-nav-tabs">
        {TABS.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              className={activeTab === t.id ? "bco-tab active" : "bco-tab"}
              onClick={() => { setActiveTab(t.id); setExpandedId(null); }}
            >
              <Icon size={20} className="bco-tab-icon" /> {t.label}
            </button>
          );
        })}
      </div>

      <div className="bco-section">
        {/* UG COURSES */}
        {activeTab === "ug" && (
          <>
            <div className="bco-sec-title">Undergraduate courses after Class 12</div>
            <div className="bco-sec-desc">These degree programs build directly on the organic chemistry you just learned. Click any row to see details, required exams, and career outcomes.</div>
            <div className="bco-table-wrap">
              <div className="bco-table-header bco-col-4">
                <span>Course and college type</span><span>Entrance exam</span><span>Duration</span><span>Avg. starting salary</span>
              </div>
              {UG_COURSES.map((c) => (
                <div key={c.id}>
                  <div className="bco-table-row bco-col-4" onClick={() => toggle(c.id)}>
                    <div>
                      <div className="bco-row-main">{c.title} <ChevronDown size={20} className={expandedId === c.id ? "bco-arrow open" : "bco-arrow"} /></div>
                      <div className="bco-row-sub">{c.subtitle}</div>
                    </div>
                    <div>{c.entranceExams.map((e) => <Badge key={e}>{e}</Badge>)}</div>
                    <div><Badge>{c.duration}</Badge></div>
                    <div>
                      <div className="bco-salary-text">{c.salary}</div>
                      <SalaryBar pct={c.salaryPercent} />
                      <VerifiedBadge verified={c.verified} />
                    </div>
                  </div>
                  <Expand open={expandedId === c.id}>
                    <div><b className="bco-accent">Why this course?</b> {c.whyBlurb}</div>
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
            <div className="bco-sec-title">Postgraduate and research pathways</div>
            <div className="bco-sec-desc">After your undergraduate degree, these are the paths that take you deeper into synthesis, medicinal chemistry, analysis and process work.</div>
            <div className="bco-path-wrap">
              {PG_STEPS.map((group, gi) => (
                <div className="bco-path-step" key={group.group}>
                  <div className="bco-path-line-col">
                    <div className="bco-path-circle">{group.group.charAt(0)}</div>
                    {gi < PG_STEPS.length - 1 && <div className="bco-path-connector" />}
                  </div>
                  <div className="bco-path-body">
                    <div className="bco-path-title">{group.group}</div>
                    <div className="bco-path-entries">
                      {group.steps.map((s, si) => {
                        const key = `${group.group}-${si}`;
                        return (
                          <div key={key}>
                            <div className="bco-path-entry" onClick={() => toggle(key)}>
                              <div className="bco-pe-left">
                                <div className="bco-pe-title">{s.title} <ChevronDown size={18} className={expandedId === key ? "bco-arrow open" : "bco-arrow"} /></div>
                                <div className="bco-pe-desc">{s.desc}</div>
                                {s.badges && <div className="bco-pe-badges">{s.badges.map((b) => <Badge key={b}>{b}</Badge>)}</div>}
                              </div>
                              <div className="bco-pe-right">
                                <div className="bco-pe-salary">{s.salary}</div>
                                <div className="bco-pe-tag">{s.tag}</div>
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
            <div className="bco-sec-title">Jobs in India — where organic chemistry is used daily</div>
            <div className="bco-sec-desc">Real roles, real companies. Click any row for details.</div>
            <div className="bco-table-wrap">
              <div className="bco-table-header bco-col-5">
                <span>Role and sector</span><span>Key employers</span><span>Qualification</span><span>Fresher salary</span><span>Senior salary</span>
              </div>
              {JOBS_INDIA.map((j) => (
                <div key={j.id}>
                  <div className="bco-table-row bco-col-5" onClick={() => toggle(j.id)}>
                    <div>
                      <div className="bco-row-main">{j.title} <ChevronDown size={20} className={expandedId === j.id ? "bco-arrow open" : "bco-arrow"} /></div>
                      <div className="bco-row-sub">{j.subtitle}</div>
                    </div>
                    <div><div className="bco-row-sub">{j.employers.join(", ")}</div></div>
                    <div>{j.qualifications.map((q) => <Badge key={q}>{q}</Badge>)}</div>
                    <div><div className="bco-salary-text">{j.fresherSalary}</div><SalaryBar pct={j.fresherPercent} /></div>
                    <div><div className="bco-salary-text">{j.seniorSalary}</div><SalaryBar pct={j.seniorPercent} /></div>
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
            <div className="bco-sec-title">Global career destinations for chemistry, pharma, food and forensic professionals</div>
            <div className="bco-sec-desc">Countries and roles that use this knowledge. Salaries in local currency; INR equivalents are rough and rate-dependent. Only the US and Canada were researched in this pass.</div>
            <div className="bco-path-wrap">
              {JOBS_ABROAD.map((country, ci) => (
                <div className="bco-path-step" key={country.country}>
                  <div className="bco-path-line-col">
                    <div className="bco-path-circle">{country.flag}</div>
                    {ci < JOBS_ABROAD.length - 1 && <div className="bco-path-connector" />}
                  </div>
                  <div className="bco-path-body">
                    <div className="bco-path-title">{country.title}</div>
                    <div className="bco-path-entries">
                      {country.entries.map((e, ei) => {
                        const key = `${country.country}-${ei}`;
                        return (
                          <div key={key}>
                            <div className="bco-path-entry" onClick={() => toggle(key)}>
                              <div className="bco-pe-left">
                                <div className="bco-pe-title">{e.title} <ChevronDown size={18} className={expandedId === key ? "bco-arrow open" : "bco-arrow"} /></div>
                                <div className="bco-pe-desc">{e.desc}</div>
                                {e.badges && <div className="bco-pe-badges">{e.badges.map((b) => <Badge key={b}>{b}</Badge>)}</div>}
                              </div>
                              <div className="bco-pe-right">
                                <div className="bco-pe-salary">{e.salary}</div>
                                <div className="bco-pe-tag">{e.inrTag}</div>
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
            <div className="bco-sec-title">Where organic chemistry is used in industry</div>
            <div className="bco-sec-desc">Each of these industries works with the functional groups, isomers, naming rules and purification methods from this lesson.</div>
            <div className="bco-ind-list">
              {INDUSTRIES.map((ind, i) => (
                <div className="bco-ind-row" key={ind.id}>
                  <div className="bco-ind-num">{i + 1}</div>
                  <div className="bco-ind-body">
                    <div className="bco-ind-title">{ind.title}</div>
                    <div className="bco-ind-desc">{ind.desc}</div>
                    <div className="bco-ind-tags">{ind.companies.map((c) => <Badge key={c}>{c}</Badge>)}</div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* SKILLS */}
        {activeTab === "skills" && (
          <>
            <div className="bco-why-banner">
              <div className="bco-why-icon">🎯</div>
              <div>
                <div className="bco-why-title">What employers actually want</div>
                <div className="bco-why-text">Technical knowledge alone is not enough. These are the skills that separate candidates who get hired from those who don't — build them alongside your degree.</div>
              </div>
            </div>
            <div className="bco-skill-grid">
              {SKILLS.map((s) => (
                <div className="bco-skill-card" key={s.id}>
                  <div className="bco-skill-top">
                    <div
                      className="bco-skill-icon"
                      style={{ background: `${s.color}22`, color: s.color, borderColor: `${s.color}55` }}
                    >
                      <Lightbulb size={24} />
                    </div>
                    <div><div className="bco-skill-name">{s.name}</div><div className="bco-skill-why">{s.why}</div></div>
                  </div>
                  <div className="bco-skill-topics">{s.topics.map((t) => <Badge key={t}>{t}</Badge>)}</div>
                  <div className="bco-prog-row">
                    <span className="bco-prog-label">Employer priority</span>
                    <div className="bco-prog-bar"><div className="bco-prog-fill" style={{ width: `${s.percent}%`, background: s.color }} /></div>
                    <span className="bco-prog-val">{s.priority}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="bco-free-box">
              <div className="bco-free-title">Free ways to build these skills right now</div>
              <div className="bco-ind-list">
                {FREE_RESOURCES.map((r, i) => (
                  <div className="bco-ind-row bco-ind-row--compact" key={r.name}>
                    <div className="bco-ind-num">{i + 1}</div>
                    <div className="bco-ind-body">
                      <div className="bco-ind-title">{r.name} <span className="bco-free-provider">— {r.provider}</span></div>
                      <div className="bco-ind-desc">{r.desc}</div>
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
            <div className="bco-sec-title">Key entrance exams — complete reference</div>
            <div className="bco-sec-desc">Every exam you need to know, when to write it, and exactly what it opens for you. Entrance exams are shared with the Periodic Classification page, so dates are checked in one place; GPAT and NIPER JEE are added for this lesson.</div>
            <div className="bco-exam-list">
              {EXAMS.map((ex) => (
                <div className="bco-exam-row" key={ex.badge}>
                  <div className="bco-exam-badge-box">
                    <span className="bco-exam-name-badge" style={{ background: `${ex.color}1f`, color: ex.color, borderColor: `${ex.color}55` }}>{ex.badge}</span>
                  </div>
                  <div className="bco-exam-body">
                    <div className="bco-exam-title">{ex.title}</div>
                    <div className="bco-exam-desc">{ex.desc}</div>
                    <div className="bco-exam-meta">{ex.meta.map((m) => <Badge key={m}>{m}</Badge>)}</div>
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
