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
import "../styles/BeyondTheEquilibrium.css";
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
} from "../data/equilibriumCareerData";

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
  return <span className="beq-badge">{children}</span>;
}

function SalaryBar({ pct }) {
  return (
    <div className="beq-salary-bar">
      <div className="beq-salary-fill" style={{ width: `${pct}%` }} />
    </div>
  );
}

function Expand({ open, children }) {
  if (!open) return null;
  return <div className="beq-expand">{children}</div>;
}

function DetailGrid({ items }) {
  const rows = items.filter(([, val]) => val);
  if (rows.length === 0) return null;
  return (
    <div className="beq-detail-grid">
      {rows.map(([label, val]) => (
        <div className="beq-detail-item" key={label}>
          <div className="beq-detail-label">{label}</div>
          <div className="beq-detail-val">{val}</div>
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
    <span className={`beq-verified beq-verified--${meta.cls}`}>
      <Icon size={13} /> {meta.label}
    </span>
  );
}

function VerifiedNote({ note }) {
  if (!note) return null;
  return (
    <div className="beq-verified-note">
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

export default function BeyondTheEquilibrium({ onBack, darkMode = true }) {
  const [activeTab, setActiveTab] = useState("ug");
  const [expandedId, setExpandedId] = useState(null);

  function toggle(id) {
    setExpandedId((prev) => (prev === id ? null : id));
  }

  return (
    <div className={darkMode ? "beq-root" : "beq-root light"}>
      {/* Topbar */}
      <div className="beq-topbar">
        <div className="beq-top-left">
          <div className="beq-logo-area">
            <img className="beq-logo-img" src={valencyLogo} alt="Valency" />
            <div className="beq-logo-sub">LEARN • BOND • MASTER</div>
          </div>
          <div className="beq-divider" />
          <div className="beq-page-title">
            <FlaskConical size={22} />
            <span>Class 11</span>
          </div>
        </div>
        <button className="beq-back-btn" onClick={onBack}>
          <ArrowLeft size={22} /> Back to Class 11
        </button>
      </div>

      {/* Hero */}
      <div className="beq-hero">
        <div className="beq-hero-chip">
          <FlaskConical size={20} /> CLASS 11 CHEMISTRY — PHYSICAL AND CHEMICAL EQUILIBRIUM
        </div>
        <h1 className="beq-hero-title">
          Your Complete Career<br />
          <span>Roadmap After Class 12</span>
        </h1>
        <p className="beq-hero-sub">
          Every course, exam, job role, salary, and skill connected to equilibrium — from ammonia and
          fertiliser plants, medicines and water treatment to hydrogen fuel and the blood in your body —
          with a transparent verification tag on every figure, so you know what's confirmed and what's
          still an estimate.
        </p>
        <div className="beq-hero-stats">
          <div className="beq-stat search"><div className="beq-stat-num">{tally.search}</div><div className="beq-stat-label">Web-verified figures</div></div>
          <div className="beq-stat scale"><div className="beq-stat-num">{tally["public-scale"]}</div><div className="beq-stat-label">Official pay scales</div></div>
          <div className="beq-stat estimate"><div className="beq-stat-num">{tally.estimate}</div><div className="beq-stat-label">Estimates — flagged</div></div>
          <div className="beq-stat"><div className="beq-stat-num">{INDUSTRIES.length}</div><div className="beq-stat-label">Core industries</div></div>
        </div>
      </div>

      {/* Tabs */}
      <div className="beq-nav-tabs">
        {TABS.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              className={activeTab === t.id ? "beq-tab active" : "beq-tab"}
              onClick={() => { setActiveTab(t.id); setExpandedId(null); }}
            >
              <Icon size={20} className="beq-tab-icon" /> {t.label}
            </button>
          );
        })}
      </div>

      <div className="beq-section">
        {/* UG COURSES */}
        {activeTab === "ug" && (
          <>
            <div className="beq-sec-title">Undergraduate courses after Class 12</div>
            <div className="beq-sec-desc">These degree programs build directly on the equilibrium you just learned. Click any row to see details, required exams, and career outcomes.</div>
            <div className="beq-table-wrap">
              <div className="beq-table-header beq-col-4">
                <span>Course and college type</span><span>Entrance exam</span><span>Duration</span><span>Avg. starting salary</span>
              </div>
              {UG_COURSES.map((c) => (
                <div key={c.id}>
                  <div className="beq-table-row beq-col-4" onClick={() => toggle(c.id)}>
                    <div>
                      <div className="beq-row-main">{c.title} <ChevronDown size={20} className={expandedId === c.id ? "beq-arrow open" : "beq-arrow"} /></div>
                      <div className="beq-row-sub">{c.subtitle}</div>
                    </div>
                    <div>{c.entranceExams.map((e) => <Badge key={e}>{e}</Badge>)}</div>
                    <div><Badge>{c.duration}</Badge></div>
                    <div>
                      <div className="beq-salary-text">{c.salary}</div>
                      <SalaryBar pct={c.salaryPercent} />
                      <VerifiedBadge verified={c.verified} />
                    </div>
                  </div>
                  <Expand open={expandedId === c.id}>
                    <div><b className="beq-accent">Why this course?</b> {c.whyBlurb}</div>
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
            <div className="beq-sec-title">Postgraduate and research pathways</div>
            <div className="beq-sec-desc">After your undergraduate degree, these are the paths that take you deeper into reaction engineering, catalysis, analytical chemistry and pharmaceutical science.</div>
            <div className="beq-path-wrap">
              {PG_STEPS.map((group, gi) => (
                <div className="beq-path-step" key={group.group}>
                  <div className="beq-path-line-col">
                    <div className="beq-path-circle">{group.group.charAt(0)}</div>
                    {gi < PG_STEPS.length - 1 && <div className="beq-path-connector" />}
                  </div>
                  <div className="beq-path-body">
                    <div className="beq-path-title">{group.group}</div>
                    <div className="beq-path-entries">
                      {group.steps.map((s, si) => {
                        const key = `${group.group}-${si}`;
                        return (
                          <div key={key}>
                            <div className="beq-path-entry" onClick={() => toggle(key)}>
                              <div className="beq-pe-left">
                                <div className="beq-pe-title">{s.title} <ChevronDown size={18} className={expandedId === key ? "beq-arrow open" : "beq-arrow"} /></div>
                                <div className="beq-pe-desc">{s.desc}</div>
                                {s.badges && <div className="beq-pe-badges">{s.badges.map((b) => <Badge key={b}>{b}</Badge>)}</div>}
                              </div>
                              <div className="beq-pe-right">
                                <div className="beq-pe-salary">{s.salary}</div>
                                <div className="beq-pe-tag">{s.tag}</div>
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
            <div className="beq-sec-title">Jobs in India — where equilibrium is used daily</div>
            <div className="beq-sec-desc">Real roles, real companies. Click any row for details.</div>
            <div className="beq-table-wrap">
              <div className="beq-table-header beq-col-5">
                <span>Role and sector</span><span>Key employers</span><span>Qualification</span><span>Fresher salary</span><span>Senior salary</span>
              </div>
              {JOBS_INDIA.map((j) => (
                <div key={j.id}>
                  <div className="beq-table-row beq-col-5" onClick={() => toggle(j.id)}>
                    <div>
                      <div className="beq-row-main">{j.title} <ChevronDown size={20} className={expandedId === j.id ? "beq-arrow open" : "beq-arrow"} /></div>
                      <div className="beq-row-sub">{j.subtitle}</div>
                    </div>
                    <div><div className="beq-row-sub">{j.employers.join(", ")}</div></div>
                    <div>{j.qualifications.map((q) => <Badge key={q}>{q}</Badge>)}</div>
                    <div><div className="beq-salary-text">{j.fresherSalary}</div><SalaryBar pct={j.fresherPercent} /></div>
                    <div><div className="beq-salary-text">{j.seniorSalary}</div><SalaryBar pct={j.seniorPercent} /></div>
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
            <div className="beq-sec-title">Global career destinations for chemical, pharma and environmental professionals</div>
            <div className="beq-sec-desc">Countries and roles that use this knowledge. Salaries in local currency; INR equivalents are rough and rate-dependent. Only the US and Canada were researched in this pass.</div>
            <div className="beq-path-wrap">
              {JOBS_ABROAD.map((country, ci) => (
                <div className="beq-path-step" key={country.country}>
                  <div className="beq-path-line-col">
                    <div className="beq-path-circle">{country.flag}</div>
                    {ci < JOBS_ABROAD.length - 1 && <div className="beq-path-connector" />}
                  </div>
                  <div className="beq-path-body">
                    <div className="beq-path-title">{country.title}</div>
                    <div className="beq-path-entries">
                      {country.entries.map((e, ei) => {
                        const key = `${country.country}-${ei}`;
                        return (
                          <div key={key}>
                            <div className="beq-path-entry" onClick={() => toggle(key)}>
                              <div className="beq-pe-left">
                                <div className="beq-pe-title">{e.title} <ChevronDown size={18} className={expandedId === key ? "beq-arrow open" : "beq-arrow"} /></div>
                                <div className="beq-pe-desc">{e.desc}</div>
                                {e.badges && <div className="beq-pe-badges">{e.badges.map((b) => <Badge key={b}>{b}</Badge>)}</div>}
                              </div>
                              <div className="beq-pe-right">
                                <div className="beq-pe-salary">{e.salary}</div>
                                <div className="beq-pe-tag">{e.inrTag}</div>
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
            <div className="beq-sec-title">Where equilibrium is used in industry</div>
            <div className="beq-sec-desc">Each of these industries works with the reversible reactions, Kc, Q and Le Chatelier ideas from this lesson.</div>
            <div className="beq-ind-list">
              {INDUSTRIES.map((ind, i) => (
                <div className="beq-ind-row" key={ind.id}>
                  <div className="beq-ind-num">{i + 1}</div>
                  <div className="beq-ind-body">
                    <div className="beq-ind-title">{ind.title}</div>
                    <div className="beq-ind-desc">{ind.desc}</div>
                    <div className="beq-ind-tags">{ind.companies.map((c) => <Badge key={c}>{c}</Badge>)}</div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* SKILLS */}
        {activeTab === "skills" && (
          <>
            <div className="beq-why-banner">
              <div className="beq-why-icon">🎯</div>
              <div>
                <div className="beq-why-title">What employers actually want</div>
                <div className="beq-why-text">Technical knowledge alone is not enough. These are the skills that separate candidates who get hired from those who don't — build them alongside your degree.</div>
              </div>
            </div>
            <div className="beq-skill-grid">
              {SKILLS.map((s) => (
                <div className="beq-skill-card" key={s.id}>
                  <div className="beq-skill-top">
                    <div
                      className="beq-skill-icon"
                      style={{ background: `${s.color}22`, color: s.color, borderColor: `${s.color}55` }}
                    >
                      <Lightbulb size={24} />
                    </div>
                    <div><div className="beq-skill-name">{s.name}</div><div className="beq-skill-why">{s.why}</div></div>
                  </div>
                  <div className="beq-skill-topics">{s.topics.map((t) => <Badge key={t}>{t}</Badge>)}</div>
                  <div className="beq-prog-row">
                    <span className="beq-prog-label">Employer priority</span>
                    <div className="beq-prog-bar"><div className="beq-prog-fill" style={{ width: `${s.percent}%`, background: s.color }} /></div>
                    <span className="beq-prog-val">{s.priority}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="beq-free-box">
              <div className="beq-free-title">Free ways to build these skills right now</div>
              <div className="beq-ind-list">
                {FREE_RESOURCES.map((r, i) => (
                  <div className="beq-ind-row beq-ind-row--compact" key={r.name}>
                    <div className="beq-ind-num">{i + 1}</div>
                    <div className="beq-ind-body">
                      <div className="beq-ind-title">{r.name} <span className="beq-free-provider">— {r.provider}</span></div>
                      <div className="beq-ind-desc">{r.desc}</div>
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
            <div className="beq-sec-title">Key entrance exams — complete reference</div>
            <div className="beq-sec-desc">Every exam you need to know, when to write it, and exactly what it opens for you. Entrance exams are shared with the Periodic Classification page, so dates are checked in one place; GPAT is added for this lesson.</div>
            <div className="beq-exam-list">
              {EXAMS.map((ex) => (
                <div className="beq-exam-row" key={ex.badge}>
                  <div className="beq-exam-badge-box">
                    <span className="beq-exam-name-badge" style={{ background: `${ex.color}1f`, color: ex.color, borderColor: `${ex.color}55` }}>{ex.badge}</span>
                  </div>
                  <div className="beq-exam-body">
                    <div className="beq-exam-title">{ex.title}</div>
                    <div className="beq-exam-desc">{ex.desc}</div>
                    <div className="beq-exam-meta">{ex.meta.map((m) => <Badge key={m}>{m}</Badge>)}</div>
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
