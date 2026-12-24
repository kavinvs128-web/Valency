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
import "../styles/BeyondTheReactions.css";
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
} from "../data/reactionsCareerData";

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
  return <span className="bcr-badge">{children}</span>;
}

function SalaryBar({ pct }) {
  return (
    <div className="bcr-salary-bar">
      <div className="bcr-salary-fill" style={{ width: `${pct}%` }} />
    </div>
  );
}

function Expand({ open, children }) {
  if (!open) return null;
  return <div className="bcr-expand">{children}</div>;
}

function DetailGrid({ items }) {
  const rows = items.filter(([, val]) => val);
  if (rows.length === 0) return null;
  return (
    <div className="bcr-detail-grid">
      {rows.map(([label, val]) => (
        <div className="bcr-detail-item" key={label}>
          <div className="bcr-detail-label">{label}</div>
          <div className="bcr-detail-val">{val}</div>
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
    <span className={`bcr-verified bcr-verified--${meta.cls}`}>
      <Icon size={13} /> {meta.label}
    </span>
  );
}

function VerifiedNote({ note }) {
  if (!note) return null;
  return (
    <div className="bcr-verified-note">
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

export default function BeyondTheReactions({ onBack, darkMode = true }) {
  const [activeTab, setActiveTab] = useState("ug");
  const [expandedId, setExpandedId] = useState(null);

  function toggle(id) {
    setExpandedId((prev) => (prev === id ? null : id));
  }

  return (
    <div className={darkMode ? "bcr-root" : "bcr-root light"}>
      {/* Topbar */}
      <div className="bcr-topbar">
        <div className="bcr-top-left">
          <div className="bcr-logo-area">
            <img className="bcr-logo-img" src={valencyLogo} alt="Valency" />
            <div className="bcr-logo-sub">LEARN • BOND • MASTER</div>
          </div>
          <div className="bcr-divider" />
          <div className="bcr-page-title">
            <FlaskConical size={22} />
            <span>Class 11</span>
          </div>
        </div>
        <button className="bcr-back-btn" onClick={onBack}>
          <ArrowLeft size={22} /> Back to Class 11
        </button>
      </div>

      {/* Hero */}
      <div className="bcr-hero">
        <div className="bcr-hero-chip">
          <FlaskConical size={20} /> CLASS 11 CHEMISTRY — BASIC CONCEPTS OF ORGANIC REACTIONS
        </div>
        <h1 className="bcr-hero-title">
          Your Complete Career<br />
          <span>Roadmap After Class 12</span>
        </h1>
        <p className="bcr-hero-sub">
          Every course, exam, job role, salary, and skill connected to organic reactions — from drug synthesis,
          catalysts and green chemistry to polymers, batteries and computer-aided molecule design — with a
          transparent verification tag on every figure, so you know what's confirmed and what's still an estimate.
        </p>
        <div className="bcr-hero-stats">
          <div className="bcr-stat search"><div className="bcr-stat-num">{tally.search}</div><div className="bcr-stat-label">Web-verified figures</div></div>
          <div className="bcr-stat scale"><div className="bcr-stat-num">{tally["public-scale"]}</div><div className="bcr-stat-label">Official pay scales</div></div>
          <div className="bcr-stat estimate"><div className="bcr-stat-num">{tally.estimate}</div><div className="bcr-stat-label">Estimates — flagged</div></div>
          <div className="bcr-stat"><div className="bcr-stat-num">{INDUSTRIES.length}</div><div className="bcr-stat-label">Core industries</div></div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bcr-nav-tabs">
        {TABS.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              className={activeTab === t.id ? "bcr-tab active" : "bcr-tab"}
              onClick={() => { setActiveTab(t.id); setExpandedId(null); }}
            >
              <Icon size={20} className="bcr-tab-icon" /> {t.label}
            </button>
          );
        })}
      </div>

      <div className="bcr-section">
        {/* UG COURSES */}
        {activeTab === "ug" && (
          <>
            <div className="bcr-sec-title">Undergraduate courses after Class 12</div>
            <div className="bcr-sec-desc">These degree programs build directly on the reaction mechanisms you just learned. Click any row to see details, required exams, and career outcomes.</div>
            <div className="bcr-table-wrap">
              <div className="bcr-table-header bcr-col-4">
                <span>Course and college type</span><span>Entrance exam</span><span>Duration</span><span>Avg. starting salary</span>
              </div>
              {UG_COURSES.map((c) => (
                <div key={c.id}>
                  <div className="bcr-table-row bcr-col-4" onClick={() => toggle(c.id)}>
                    <div>
                      <div className="bcr-row-main">{c.title} <ChevronDown size={20} className={expandedId === c.id ? "bcr-arrow open" : "bcr-arrow"} /></div>
                      <div className="bcr-row-sub">{c.subtitle}</div>
                    </div>
                    <div>{c.entranceExams.map((e) => <Badge key={e}>{e}</Badge>)}</div>
                    <div><Badge>{c.duration}</Badge></div>
                    <div>
                      <div className="bcr-salary-text">{c.salary}</div>
                      <SalaryBar pct={c.salaryPercent} />
                      <VerifiedBadge verified={c.verified} />
                    </div>
                  </div>
                  <Expand open={expandedId === c.id}>
                    <div><b className="bcr-accent">Why this course?</b> {c.whyBlurb}</div>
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
            <div className="bcr-sec-title">Postgraduate and research pathways</div>
            <div className="bcr-sec-desc">After your undergraduate degree, these are the paths that take you deeper into mechanisms, synthesis, catalysis, polymers and process work.</div>
            <div className="bcr-path-wrap">
              {PG_STEPS.map((group, gi) => (
                <div className="bcr-path-step" key={group.group}>
                  <div className="bcr-path-line-col">
                    <div className="bcr-path-circle">{group.group.charAt(0)}</div>
                    {gi < PG_STEPS.length - 1 && <div className="bcr-path-connector" />}
                  </div>
                  <div className="bcr-path-body">
                    <div className="bcr-path-title">{group.group}</div>
                    <div className="bcr-path-entries">
                      {group.steps.map((s, si) => {
                        const key = `${group.group}-${si}`;
                        return (
                          <div key={key}>
                            <div className="bcr-path-entry" onClick={() => toggle(key)}>
                              <div className="bcr-pe-left">
                                <div className="bcr-pe-title">{s.title} <ChevronDown size={18} className={expandedId === key ? "bcr-arrow open" : "bcr-arrow"} /></div>
                                <div className="bcr-pe-desc">{s.desc}</div>
                                {s.badges && <div className="bcr-pe-badges">{s.badges.map((b) => <Badge key={b}>{b}</Badge>)}</div>}
                              </div>
                              <div className="bcr-pe-right">
                                <div className="bcr-pe-salary">{s.salary}</div>
                                <div className="bcr-pe-tag">{s.tag}</div>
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
            <div className="bcr-sec-title">Jobs in India — where reaction chemistry is used daily</div>
            <div className="bcr-sec-desc">Real roles, real companies. Click any row for details.</div>
            <div className="bcr-table-wrap">
              <div className="bcr-table-header bcr-col-5">
                <span>Role and sector</span><span>Key employers</span><span>Qualification</span><span>Fresher salary</span><span>Senior salary</span>
              </div>
              {JOBS_INDIA.map((j) => (
                <div key={j.id}>
                  <div className="bcr-table-row bcr-col-5" onClick={() => toggle(j.id)}>
                    <div>
                      <div className="bcr-row-main">{j.title} <ChevronDown size={20} className={expandedId === j.id ? "bcr-arrow open" : "bcr-arrow"} /></div>
                      <div className="bcr-row-sub">{j.subtitle}</div>
                    </div>
                    <div><div className="bcr-row-sub">{j.employers.join(", ")}</div></div>
                    <div>{j.qualifications.map((q) => <Badge key={q}>{q}</Badge>)}</div>
                    <div><div className="bcr-salary-text">{j.fresherSalary}</div><SalaryBar pct={j.fresherPercent} /></div>
                    <div><div className="bcr-salary-text">{j.seniorSalary}</div><SalaryBar pct={j.seniorPercent} /></div>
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
            <div className="bcr-sec-title">Global career destinations for chemistry, pharma, materials and process professionals</div>
            <div className="bcr-sec-desc">Countries and roles that use this knowledge. Salaries in local currency; INR equivalents are rough and rate-dependent. Only the US and Canada were researched in this pass.</div>
            <div className="bcr-path-wrap">
              {JOBS_ABROAD.map((country, ci) => (
                <div className="bcr-path-step" key={country.country}>
                  <div className="bcr-path-line-col">
                    <div className="bcr-path-circle">{country.flag}</div>
                    {ci < JOBS_ABROAD.length - 1 && <div className="bcr-path-connector" />}
                  </div>
                  <div className="bcr-path-body">
                    <div className="bcr-path-title">{country.title}</div>
                    <div className="bcr-path-entries">
                      {country.entries.map((e, ei) => {
                        const key = `${country.country}-${ei}`;
                        return (
                          <div key={key}>
                            <div className="bcr-path-entry" onClick={() => toggle(key)}>
                              <div className="bcr-pe-left">
                                <div className="bcr-pe-title">{e.title} <ChevronDown size={18} className={expandedId === key ? "bcr-arrow open" : "bcr-arrow"} /></div>
                                <div className="bcr-pe-desc">{e.desc}</div>
                                {e.badges && <div className="bcr-pe-badges">{e.badges.map((b) => <Badge key={b}>{b}</Badge>)}</div>}
                              </div>
                              <div className="bcr-pe-right">
                                <div className="bcr-pe-salary">{e.salary}</div>
                                <div className="bcr-pe-tag">{e.inrTag}</div>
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
            <div className="bcr-sec-title">Where organic reactions are used in industry</div>
            <div className="bcr-sec-desc">Each of these industries depends on the reaction types, mechanisms and electron effects from this lesson.</div>
            <div className="bcr-ind-list">
              {INDUSTRIES.map((ind, i) => (
                <div className="bcr-ind-row" key={ind.id}>
                  <div className="bcr-ind-num">{i + 1}</div>
                  <div className="bcr-ind-body">
                    <div className="bcr-ind-title">{ind.title}</div>
                    <div className="bcr-ind-desc">{ind.desc}</div>
                    <div className="bcr-ind-tags">{ind.companies.map((c) => <Badge key={c}>{c}</Badge>)}</div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* SKILLS */}
        {activeTab === "skills" && (
          <>
            <div className="bcr-why-banner">
              <div className="bcr-why-icon">🎯</div>
              <div>
                <div className="bcr-why-title">What employers actually want</div>
                <div className="bcr-why-text">Technical knowledge alone is not enough. These are the skills that separate candidates who get hired from those who don't — build them alongside your degree.</div>
              </div>
            </div>
            <div className="bcr-skill-grid">
              {SKILLS.map((s) => (
                <div className="bcr-skill-card" key={s.id}>
                  <div className="bcr-skill-top">
                    <div
                      className="bcr-skill-icon"
                      style={{ background: `${s.color}22`, color: s.color, borderColor: `${s.color}55` }}
                    >
                      <Lightbulb size={24} />
                    </div>
                    <div><div className="bcr-skill-name">{s.name}</div><div className="bcr-skill-why">{s.why}</div></div>
                  </div>
                  <div className="bcr-skill-topics">{s.topics.map((t) => <Badge key={t}>{t}</Badge>)}</div>
                  <div className="bcr-prog-row">
                    <span className="bcr-prog-label">Employer priority</span>
                    <div className="bcr-prog-bar"><div className="bcr-prog-fill" style={{ width: `${s.percent}%`, background: s.color }} /></div>
                    <span className="bcr-prog-val">{s.priority}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="bcr-free-box">
              <div className="bcr-free-title">Free ways to build these skills right now</div>
              <div className="bcr-ind-list">
                {FREE_RESOURCES.map((r, i) => (
                  <div className="bcr-ind-row bcr-ind-row--compact" key={r.name}>
                    <div className="bcr-ind-num">{i + 1}</div>
                    <div className="bcr-ind-body">
                      <div className="bcr-ind-title">{r.name} <span className="bcr-free-provider">— {r.provider}</span></div>
                      <div className="bcr-ind-desc">{r.desc}</div>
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
            <div className="bcr-sec-title">Key entrance exams — complete reference</div>
            <div className="bcr-sec-desc">Every exam you need to know, when to write it, and exactly what it opens for you. Entrance exams are shared with the Fundamentals of Organic Chemistry page, so dates are checked in one place.</div>
            <div className="bcr-exam-list">
              {EXAMS.map((ex) => (
                <div className="bcr-exam-row" key={ex.badge}>
                  <div className="bcr-exam-badge-box">
                    <span className="bcr-exam-name-badge" style={{ background: `${ex.color}1f`, color: ex.color, borderColor: `${ex.color}55` }}>{ex.badge}</span>
                  </div>
                  <div className="bcr-exam-body">
                    <div className="bcr-exam-title">{ex.title}</div>
                    <div className="bcr-exam-desc">{ex.desc}</div>
                    <div className="bcr-exam-meta">{ex.meta.map((m) => <Badge key={m}>{m}</Badge>)}</div>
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
