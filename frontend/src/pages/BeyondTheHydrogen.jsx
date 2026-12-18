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
import "../styles/BeyondTheHydrogen.css";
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
} from "../data/hydrogenCareerData";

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
  return <span className="bhy-badge">{children}</span>;
}

function SalaryBar({ pct }) {
  return (
    <div className="bhy-salary-bar">
      <div className="bhy-salary-fill" style={{ width: `${pct}%` }} />
    </div>
  );
}

function Expand({ open, children }) {
  if (!open) return null;
  return <div className="bhy-expand">{children}</div>;
}

function DetailGrid({ items }) {
  const rows = items.filter(([, val]) => val);
  if (rows.length === 0) return null;
  return (
    <div className="bhy-detail-grid">
      {rows.map(([label, val]) => (
        <div className="bhy-detail-item" key={label}>
          <div className="bhy-detail-label">{label}</div>
          <div className="bhy-detail-val">{val}</div>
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
    <span className={`bhy-verified bhy-verified--${meta.cls}`}>
      <Icon size={13} /> {meta.label}
    </span>
  );
}

function VerifiedNote({ note }) {
  if (!note) return null;
  return (
    <div className="bhy-verified-note">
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

export default function BeyondTheHydrogen({ onBack, darkMode = true }) {
  const [activeTab, setActiveTab] = useState("ug");
  const [expandedId, setExpandedId] = useState(null);

  function toggle(id) {
    setExpandedId((prev) => (prev === id ? null : id));
  }

  return (
    <div className={darkMode ? "bhy-root" : "bhy-root light"}>
      {/* Topbar */}
      <div className="bhy-topbar">
        <div className="bhy-top-left">
          <div className="bhy-logo-area">
            <img className="bhy-logo-img" src={valencyLogo} alt="Valency" />
            <div className="bhy-logo-sub">LEARN • BOND • MASTER</div>
          </div>
          <div className="bhy-divider" />
          <div className="bhy-page-title">
            <FlaskConical size={22} />
            <span>Class 11</span>
          </div>
        </div>
        <button className="bhy-back-btn" onClick={onBack}>
          <ArrowLeft size={22} /> Back to Class 11
        </button>
      </div>

      {/* Hero */}
      <div className="bhy-hero">
        <div className="bhy-hero-chip">
          <FlaskConical size={20} /> CLASS 11 CHEMISTRY — HYDROGEN
        </div>
        <h1 className="bhy-hero-title">
          Your Complete Career<br />
          <span>Roadmap After Class 12</span>
        </h1>
        <p className="bhy-hero-sub">
          Every course, exam, job role, salary, and skill connected to hydrogen — from fertiliser
          plants and refineries to green-hydrogen projects, rocket engines and heavy-water plants —
          with a transparent verification tag on every figure, so you know what's confirmed and
          what's still an estimate.
        </p>
        <div className="bhy-hero-stats">
          <div className="bhy-stat search"><div className="bhy-stat-num">{tally.search}</div><div className="bhy-stat-label">Web-verified figures</div></div>
          <div className="bhy-stat scale"><div className="bhy-stat-num">{tally["public-scale"]}</div><div className="bhy-stat-label">Official pay scales</div></div>
          <div className="bhy-stat estimate"><div className="bhy-stat-num">{tally.estimate}</div><div className="bhy-stat-label">Estimates — flagged</div></div>
          <div className="bhy-stat"><div className="bhy-stat-num">{INDUSTRIES.length}</div><div className="bhy-stat-label">Core industries</div></div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bhy-nav-tabs">
        {TABS.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              className={activeTab === t.id ? "bhy-tab active" : "bhy-tab"}
              onClick={() => { setActiveTab(t.id); setExpandedId(null); }}
            >
              <Icon size={20} className="bhy-tab-icon" /> {t.label}
            </button>
          );
        })}
      </div>

      <div className="bhy-section">
        {/* UG COURSES */}
        {activeTab === "ug" && (
          <>
            <div className="bhy-sec-title">Undergraduate courses after Class 12</div>
            <div className="bhy-sec-desc">These degree programs build directly on the hydrogen chemistry you just learned. Click any row to see details, required exams, and career outcomes.</div>
            <div className="bhy-table-wrap">
              <div className="bhy-table-header bhy-col-4">
                <span>Course and college type</span><span>Entrance exam</span><span>Duration</span><span>Avg. starting salary</span>
              </div>
              {UG_COURSES.map((c) => (
                <div key={c.id}>
                  <div className="bhy-table-row bhy-col-4" onClick={() => toggle(c.id)}>
                    <div>
                      <div className="bhy-row-main">{c.title} <ChevronDown size={20} className={expandedId === c.id ? "bhy-arrow open" : "bhy-arrow"} /></div>
                      <div className="bhy-row-sub">{c.subtitle}</div>
                    </div>
                    <div>{c.entranceExams.map((e) => <Badge key={e}>{e}</Badge>)}</div>
                    <div><Badge>{c.duration}</Badge></div>
                    <div>
                      <div className="bhy-salary-text">{c.salary}</div>
                      <SalaryBar pct={c.salaryPercent} />
                      <VerifiedBadge verified={c.verified} />
                    </div>
                  </div>
                  <Expand open={expandedId === c.id}>
                    <div><b className="bhy-accent">Why this course?</b> {c.whyBlurb}</div>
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
            <div className="bhy-sec-title">Postgraduate and research pathways</div>
            <div className="bhy-sec-desc">After your undergraduate degree, these are the paths that take you deeper into hydrogen production, storage, fuel cells and catalysis.</div>
            <div className="bhy-path-wrap">
              {PG_STEPS.map((group, gi) => (
                <div className="bhy-path-step" key={group.group}>
                  <div className="bhy-path-line-col">
                    <div className="bhy-path-circle">{group.group.charAt(0)}</div>
                    {gi < PG_STEPS.length - 1 && <div className="bhy-path-connector" />}
                  </div>
                  <div className="bhy-path-body">
                    <div className="bhy-path-title">{group.group}</div>
                    <div className="bhy-path-entries">
                      {group.steps.map((s, si) => {
                        const key = `${group.group}-${si}`;
                        return (
                          <div key={key}>
                            <div className="bhy-path-entry" onClick={() => toggle(key)}>
                              <div className="bhy-pe-left">
                                <div className="bhy-pe-title">{s.title} <ChevronDown size={18} className={expandedId === key ? "bhy-arrow open" : "bhy-arrow"} /></div>
                                <div className="bhy-pe-desc">{s.desc}</div>
                                {s.badges && <div className="bhy-pe-badges">{s.badges.map((b) => <Badge key={b}>{b}</Badge>)}</div>}
                              </div>
                              <div className="bhy-pe-right">
                                <div className="bhy-pe-salary">{s.salary}</div>
                                <div className="bhy-pe-tag">{s.tag}</div>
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
            <div className="bhy-sec-title">Jobs in India — where hydrogen chemistry is used daily</div>
            <div className="bhy-sec-desc">Real roles, real companies. Click any row for details.</div>
            <div className="bhy-table-wrap">
              <div className="bhy-table-header bhy-col-5">
                <span>Role and sector</span><span>Key employers</span><span>Qualification</span><span>Fresher salary</span><span>Senior salary</span>
              </div>
              {JOBS_INDIA.map((j) => (
                <div key={j.id}>
                  <div className="bhy-table-row bhy-col-5" onClick={() => toggle(j.id)}>
                    <div>
                      <div className="bhy-row-main">{j.title} <ChevronDown size={20} className={expandedId === j.id ? "bhy-arrow open" : "bhy-arrow"} /></div>
                      <div className="bhy-row-sub">{j.subtitle}</div>
                    </div>
                    <div><div className="bhy-row-sub">{j.employers.join(", ")}</div></div>
                    <div>{j.qualifications.map((q) => <Badge key={q}>{q}</Badge>)}</div>
                    <div><div className="bhy-salary-text">{j.fresherSalary}</div><SalaryBar pct={j.fresherPercent} /></div>
                    <div><div className="bhy-salary-text">{j.seniorSalary}</div><SalaryBar pct={j.seniorPercent} /></div>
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
            <div className="bhy-sec-title">Global career destinations for chemistry, energy and chemical-engineering roles</div>
            <div className="bhy-sec-desc">Countries and employers hiring for chemistry and process skills. Salaries in local currency; INR equivalents are rough and rate-dependent. A missing figure means none could be verified.</div>
            <div className="bhy-path-wrap">
              {JOBS_ABROAD.map((country, ci) => (
                <div className="bhy-path-step" key={country.country}>
                  <div className="bhy-path-line-col">
                    <div className="bhy-path-circle">{country.flag}</div>
                    {ci < JOBS_ABROAD.length - 1 && <div className="bhy-path-connector" />}
                  </div>
                  <div className="bhy-path-body">
                    <div className="bhy-path-title">{country.title}</div>
                    <div className="bhy-path-entries">
                      {country.entries.map((e, ei) => {
                        const key = `${country.country}-${ei}`;
                        return (
                          <div key={key}>
                            <div className="bhy-path-entry" onClick={() => toggle(key)}>
                              <div className="bhy-pe-left">
                                <div className="bhy-pe-title">{e.title} <ChevronDown size={18} className={expandedId === key ? "bhy-arrow open" : "bhy-arrow"} /></div>
                                <div className="bhy-pe-desc">{e.desc}</div>
                                {e.badges && <div className="bhy-pe-badges">{e.badges.map((b) => <Badge key={b}>{b}</Badge>)}</div>}
                              </div>
                              <div className="bhy-pe-right">
                                <div className="bhy-pe-salary">{e.salary}</div>
                                <div className="bhy-pe-tag">{e.inrTag}</div>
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
            <div className="bhy-sec-title">Where hydrogen is used in industry</div>
            <div className="bhy-sec-desc">Each of these industries uses the hydrogen reactions, hydrides, water chemistry or isotopes from this lesson.</div>
            <div className="bhy-ind-list">
              {INDUSTRIES.map((ind, i) => (
                <div className="bhy-ind-row" key={ind.id}>
                  <div className="bhy-ind-num">{i + 1}</div>
                  <div className="bhy-ind-body">
                    <div className="bhy-ind-title">{ind.title}</div>
                    <div className="bhy-ind-desc">{ind.desc}</div>
                    <div className="bhy-ind-tags">{ind.companies.map((c) => <Badge key={c}>{c}</Badge>)}</div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* SKILLS */}
        {activeTab === "skills" && (
          <>
            <div className="bhy-why-banner">
              <div className="bhy-why-icon">🎯</div>
              <div>
                <div className="bhy-why-title">What employers actually want</div>
                <div className="bhy-why-text">Technical knowledge alone is not enough. These are the skills that separate candidates who get hired from those who don't — build them alongside your degree.</div>
              </div>
            </div>
            <div className="bhy-skill-grid">
              {SKILLS.map((s) => (
                <div className="bhy-skill-card" key={s.id}>
                  <div className="bhy-skill-top">
                    <div
                      className="bhy-skill-icon"
                      style={{ background: `${s.color}22`, color: s.color, borderColor: `${s.color}55` }}
                    >
                      <Lightbulb size={24} />
                    </div>
                    <div><div className="bhy-skill-name">{s.name}</div><div className="bhy-skill-why">{s.why}</div></div>
                  </div>
                  <div className="bhy-skill-topics">{s.topics.map((t) => <Badge key={t}>{t}</Badge>)}</div>
                  <div className="bhy-prog-row">
                    <span className="bhy-prog-label">Employer priority</span>
                    <div className="bhy-prog-bar"><div className="bhy-prog-fill" style={{ width: `${s.percent}%`, background: s.color }} /></div>
                    <span className="bhy-prog-val">{s.priority}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="bhy-free-box">
              <div className="bhy-free-title">Free ways to build these skills right now</div>
              <div className="bhy-ind-list">
                {FREE_RESOURCES.map((r, i) => (
                  <div className="bhy-ind-row bhy-ind-row--compact" key={r.name}>
                    <div className="bhy-ind-num">{i + 1}</div>
                    <div className="bhy-ind-body">
                      <div className="bhy-ind-title">{r.name} <span className="bhy-free-provider">— {r.provider}</span></div>
                      <div className="bhy-ind-desc">{r.desc}</div>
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
            <div className="bhy-sec-title">Key entrance exams — complete reference</div>
            <div className="bhy-sec-desc">Every exam you need to know, when to write it, and exactly what it opens for you. The exam list is shared with the Periodic Classification page, so dates are checked in one place.</div>
            <div className="bhy-exam-list">
              {EXAMS.map((ex) => (
                <div className="bhy-exam-row" key={ex.badge}>
                  <div className="bhy-exam-badge-box">
                    <span className="bhy-exam-name-badge" style={{ background: `${ex.color}1f`, color: ex.color, borderColor: `${ex.color}55` }}>{ex.badge}</span>
                  </div>
                  <div className="bhy-exam-body">
                    <div className="bhy-exam-title">{ex.title}</div>
                    <div className="bhy-exam-desc">{ex.desc}</div>
                    <div className="bhy-exam-meta">{ex.meta.map((m) => <Badge key={m}>{m}</Badge>)}</div>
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
