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
import "../styles/BeyondTheGaseous.css";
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
} from "../data/gaseousCareerData";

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
  return <span className="bgs-badge">{children}</span>;
}

function SalaryBar({ pct }) {
  return (
    <div className="bgs-salary-bar">
      <div className="bgs-salary-fill" style={{ width: `${pct}%` }} />
    </div>
  );
}

function Expand({ open, children }) {
  if (!open) return null;
  return <div className="bgs-expand">{children}</div>;
}

function DetailGrid({ items }) {
  const rows = items.filter(([, val]) => val);
  if (rows.length === 0) return null;
  return (
    <div className="bgs-detail-grid">
      {rows.map(([label, val]) => (
        <div className="bgs-detail-item" key={label}>
          <div className="bgs-detail-label">{label}</div>
          <div className="bgs-detail-val">{val}</div>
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
    <span className={`bgs-verified bgs-verified--${meta.cls}`}>
      <Icon size={13} /> {meta.label}
    </span>
  );
}

function VerifiedNote({ note }) {
  if (!note) return null;
  return (
    <div className="bgs-verified-note">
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

export default function BeyondTheGaseous({ onBack, darkMode = true }) {
  const [activeTab, setActiveTab] = useState("ug");
  const [expandedId, setExpandedId] = useState(null);

  function toggle(id) {
    setExpandedId((prev) => (prev === id ? null : id));
  }

  return (
    <div className={darkMode ? "bgs-root" : "bgs-root light"}>
      {/* Topbar */}
      <div className="bgs-topbar">
        <div className="bgs-top-left">
          <div className="bgs-logo-area">
            <img className="bgs-logo-img" src={valencyLogo} alt="Valency" />
            <div className="bgs-logo-sub">LEARN • BOND • MASTER</div>
          </div>
          <div className="bgs-divider" />
          <div className="bgs-page-title">
            <FlaskConical size={22} />
            <span>Class 11</span>
          </div>
        </div>
        <button className="bgs-back-btn" onClick={onBack}>
          <ArrowLeft size={22} /> Back to Class 11
        </button>
      </div>

      {/* Hero */}
      <div className="bgs-hero">
        <div className="bgs-hero-chip">
          <FlaskConical size={20} /> CLASS 11 CHEMISTRY — GASEOUS STATE
        </div>
        <h1 className="bgs-hero-title">
          Your Complete Career<br />
          <span>Roadmap After Class 12</span>
        </h1>
        <p className="bgs-hero-sub">
          Every course, exam, job role, salary, and skill connected to gases — from oxygen plants,
          gas pipelines and cooling systems to weather forecasting, operating theatres and rocket
          engines — with a transparent verification tag on every figure, so you know what's
          confirmed and what's still an estimate.
        </p>
        <div className="bgs-hero-stats">
          <div className="bgs-stat search"><div className="bgs-stat-num">{tally.search}</div><div className="bgs-stat-label">Web-verified figures</div></div>
          <div className="bgs-stat scale"><div className="bgs-stat-num">{tally["public-scale"]}</div><div className="bgs-stat-label">Official pay scales</div></div>
          <div className="bgs-stat estimate"><div className="bgs-stat-num">{tally.estimate}</div><div className="bgs-stat-label">Estimates — flagged</div></div>
          <div className="bgs-stat"><div className="bgs-stat-num">{INDUSTRIES.length}</div><div className="bgs-stat-label">Core industries</div></div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bgs-nav-tabs">
        {TABS.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              className={activeTab === t.id ? "bgs-tab active" : "bgs-tab"}
              onClick={() => { setActiveTab(t.id); setExpandedId(null); }}
            >
              <Icon size={20} className="bgs-tab-icon" /> {t.label}
            </button>
          );
        })}
      </div>

      <div className="bgs-section">
        {/* UG COURSES */}
        {activeTab === "ug" && (
          <>
            <div className="bgs-sec-title">Undergraduate courses after Class 12</div>
            <div className="bgs-sec-desc">These degree programs build directly on the gas laws you just learned. Click any row to see details, required exams, and career outcomes.</div>
            <div className="bgs-table-wrap">
              <div className="bgs-table-header bgs-col-4">
                <span>Course and college type</span><span>Entrance exam</span><span>Duration</span><span>Avg. starting salary</span>
              </div>
              {UG_COURSES.map((c) => (
                <div key={c.id}>
                  <div className="bgs-table-row bgs-col-4" onClick={() => toggle(c.id)}>
                    <div>
                      <div className="bgs-row-main">{c.title} <ChevronDown size={20} className={expandedId === c.id ? "bgs-arrow open" : "bgs-arrow"} /></div>
                      <div className="bgs-row-sub">{c.subtitle}</div>
                    </div>
                    <div>{c.entranceExams.map((e) => <Badge key={e}>{e}</Badge>)}</div>
                    <div><Badge>{c.duration}</Badge></div>
                    <div>
                      <div className="bgs-salary-text">{c.salary}</div>
                      <SalaryBar pct={c.salaryPercent} />
                      <VerifiedBadge verified={c.verified} />
                    </div>
                  </div>
                  <Expand open={expandedId === c.id}>
                    <div><b className="bgs-accent">Why this course?</b> {c.whyBlurb}</div>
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
            <div className="bgs-sec-title">Postgraduate and research pathways</div>
            <div className="bgs-sec-desc">After your undergraduate degree, these are the paths that take you deeper into cryogenics, atmospheric science, physical chemistry and gas technology.</div>
            <div className="bgs-path-wrap">
              {PG_STEPS.map((group, gi) => (
                <div className="bgs-path-step" key={group.group}>
                  <div className="bgs-path-line-col">
                    <div className="bgs-path-circle">{group.group.charAt(0)}</div>
                    {gi < PG_STEPS.length - 1 && <div className="bgs-path-connector" />}
                  </div>
                  <div className="bgs-path-body">
                    <div className="bgs-path-title">{group.group}</div>
                    <div className="bgs-path-entries">
                      {group.steps.map((s, si) => {
                        const key = `${group.group}-${si}`;
                        return (
                          <div key={key}>
                            <div className="bgs-path-entry" onClick={() => toggle(key)}>
                              <div className="bgs-pe-left">
                                <div className="bgs-pe-title">{s.title} <ChevronDown size={18} className={expandedId === key ? "bgs-arrow open" : "bgs-arrow"} /></div>
                                <div className="bgs-pe-desc">{s.desc}</div>
                                {s.badges && <div className="bgs-pe-badges">{s.badges.map((b) => <Badge key={b}>{b}</Badge>)}</div>}
                              </div>
                              <div className="bgs-pe-right">
                                <div className="bgs-pe-salary">{s.salary}</div>
                                <div className="bgs-pe-tag">{s.tag}</div>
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
            <div className="bgs-sec-title">Jobs in India — where gas science is used daily</div>
            <div className="bgs-sec-desc">Real roles, real companies. Click any row for details.</div>
            <div className="bgs-table-wrap">
              <div className="bgs-table-header bgs-col-5">
                <span>Role and sector</span><span>Key employers</span><span>Qualification</span><span>Fresher salary</span><span>Senior salary</span>
              </div>
              {JOBS_INDIA.map((j) => (
                <div key={j.id}>
                  <div className="bgs-table-row bgs-col-5" onClick={() => toggle(j.id)}>
                    <div>
                      <div className="bgs-row-main">{j.title} <ChevronDown size={20} className={expandedId === j.id ? "bgs-arrow open" : "bgs-arrow"} /></div>
                      <div className="bgs-row-sub">{j.subtitle}</div>
                    </div>
                    <div><div className="bgs-row-sub">{j.employers.join(", ")}</div></div>
                    <div>{j.qualifications.map((q) => <Badge key={q}>{q}</Badge>)}</div>
                    <div><div className="bgs-salary-text">{j.fresherSalary}</div><SalaryBar pct={j.fresherPercent} /></div>
                    <div><div className="bgs-salary-text">{j.seniorSalary}</div><SalaryBar pct={j.seniorPercent} /></div>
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
            <div className="bgs-sec-title">Global career destinations for gas, engineering, weather and healthcare roles</div>
            <div className="bgs-sec-desc">Countries and roles that use this knowledge. Salaries in local currency; INR equivalents are rough and rate-dependent. A missing figure means none could be verified.</div>
            <div className="bgs-path-wrap">
              {JOBS_ABROAD.map((country, ci) => (
                <div className="bgs-path-step" key={country.country}>
                  <div className="bgs-path-line-col">
                    <div className="bgs-path-circle">{country.flag}</div>
                    {ci < JOBS_ABROAD.length - 1 && <div className="bgs-path-connector" />}
                  </div>
                  <div className="bgs-path-body">
                    <div className="bgs-path-title">{country.title}</div>
                    <div className="bgs-path-entries">
                      {country.entries.map((e, ei) => {
                        const key = `${country.country}-${ei}`;
                        return (
                          <div key={key}>
                            <div className="bgs-path-entry" onClick={() => toggle(key)}>
                              <div className="bgs-pe-left">
                                <div className="bgs-pe-title">{e.title} <ChevronDown size={18} className={expandedId === key ? "bgs-arrow open" : "bgs-arrow"} /></div>
                                <div className="bgs-pe-desc">{e.desc}</div>
                                {e.badges && <div className="bgs-pe-badges">{e.badges.map((b) => <Badge key={b}>{b}</Badge>)}</div>}
                              </div>
                              <div className="bgs-pe-right">
                                <div className="bgs-pe-salary">{e.salary}</div>
                                <div className="bgs-pe-tag">{e.inrTag}</div>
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
            <div className="bgs-sec-title">Where gases are used in industry</div>
            <div className="bgs-sec-desc">Each of these industries works with the pressure, volume and temperature ideas from this lesson.</div>
            <div className="bgs-ind-list">
              {INDUSTRIES.map((ind, i) => (
                <div className="bgs-ind-row" key={ind.id}>
                  <div className="bgs-ind-num">{i + 1}</div>
                  <div className="bgs-ind-body">
                    <div className="bgs-ind-title">{ind.title}</div>
                    <div className="bgs-ind-desc">{ind.desc}</div>
                    <div className="bgs-ind-tags">{ind.companies.map((c) => <Badge key={c}>{c}</Badge>)}</div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* SKILLS */}
        {activeTab === "skills" && (
          <>
            <div className="bgs-why-banner">
              <div className="bgs-why-icon">🎯</div>
              <div>
                <div className="bgs-why-title">What employers actually want</div>
                <div className="bgs-why-text">Technical knowledge alone is not enough. These are the skills that separate candidates who get hired from those who don't — build them alongside your degree.</div>
              </div>
            </div>
            <div className="bgs-skill-grid">
              {SKILLS.map((s) => (
                <div className="bgs-skill-card" key={s.id}>
                  <div className="bgs-skill-top">
                    <div
                      className="bgs-skill-icon"
                      style={{ background: `${s.color}22`, color: s.color, borderColor: `${s.color}55` }}
                    >
                      <Lightbulb size={24} />
                    </div>
                    <div><div className="bgs-skill-name">{s.name}</div><div className="bgs-skill-why">{s.why}</div></div>
                  </div>
                  <div className="bgs-skill-topics">{s.topics.map((t) => <Badge key={t}>{t}</Badge>)}</div>
                  <div className="bgs-prog-row">
                    <span className="bgs-prog-label">Employer priority</span>
                    <div className="bgs-prog-bar"><div className="bgs-prog-fill" style={{ width: `${s.percent}%`, background: s.color }} /></div>
                    <span className="bgs-prog-val">{s.priority}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="bgs-free-box">
              <div className="bgs-free-title">Free ways to build these skills right now</div>
              <div className="bgs-ind-list">
                {FREE_RESOURCES.map((r, i) => (
                  <div className="bgs-ind-row bgs-ind-row--compact" key={r.name}>
                    <div className="bgs-ind-num">{i + 1}</div>
                    <div className="bgs-ind-body">
                      <div className="bgs-ind-title">{r.name} <span className="bgs-free-provider">— {r.provider}</span></div>
                      <div className="bgs-ind-desc">{r.desc}</div>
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
            <div className="bgs-sec-title">Key entrance exams — complete reference</div>
            <div className="bgs-sec-desc">Every exam you need to know, when to write it, and exactly what it opens for you. The exam list is shared with the Periodic Classification page, so dates are checked in one place.</div>
            <div className="bgs-exam-list">
              {EXAMS.map((ex) => (
                <div className="bgs-exam-row" key={ex.badge}>
                  <div className="bgs-exam-badge-box">
                    <span className="bgs-exam-name-badge" style={{ background: `${ex.color}1f`, color: ex.color, borderColor: `${ex.color}55` }}>{ex.badge}</span>
                  </div>
                  <div className="bgs-exam-body">
                    <div className="bgs-exam-title">{ex.title}</div>
                    <div className="bgs-exam-desc">{ex.desc}</div>
                    <div className="bgs-exam-meta">{ex.meta.map((m) => <Badge key={m}>{m}</Badge>)}</div>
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
