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
import "../styles/BeyondTheHydrocarbons.css";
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
} from "../data/hydrocarbonsCareerData";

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
  return <span className="bch-badge">{children}</span>;
}

function SalaryBar({ pct }) {
  return (
    <div className="bch-salary-bar">
      <div className="bch-salary-fill" style={{ width: `${pct}%` }} />
    </div>
  );
}

function Expand({ open, children }) {
  if (!open) return null;
  return <div className="bch-expand">{children}</div>;
}

function DetailGrid({ items }) {
  const rows = items.filter(([, val]) => val);
  if (rows.length === 0) return null;
  return (
    <div className="bch-detail-grid">
      {rows.map(([label, val]) => (
        <div className="bch-detail-item" key={label}>
          <div className="bch-detail-label">{label}</div>
          <div className="bch-detail-val">{val}</div>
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
    <span className={`bch-verified bch-verified--${meta.cls}`}>
      <Icon size={13} /> {meta.label}
    </span>
  );
}

function VerifiedNote({ note }) {
  if (!note) return null;
  return (
    <div className="bch-verified-note">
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

export default function BeyondTheHydrocarbons({ onBack, darkMode = true }) {
  const [activeTab, setActiveTab] = useState("ug");
  const [expandedId, setExpandedId] = useState(null);

  function toggle(id) {
    setExpandedId((prev) => (prev === id ? null : id));
  }

  return (
    <div className={darkMode ? "bch-root" : "bch-root light"}>
      {/* Topbar */}
      <div className="bch-topbar">
        <div className="bch-top-left">
          <div className="bch-logo-area">
            <img className="bch-logo-img" src={valencyLogo} alt="Valency" />
            <div className="bch-logo-sub">LEARN • BOND • MASTER</div>
          </div>
          <div className="bch-divider" />
          <div className="bch-page-title">
            <FlaskConical size={22} />
            <span>Class 11</span>
          </div>
        </div>
        <button className="bch-back-btn" onClick={onBack}>
          <ArrowLeft size={22} /> Back to Class 11
        </button>
      </div>

      {/* Hero */}
      <div className="bch-hero">
        <div className="bch-hero-chip">
          <FlaskConical size={20} /> CLASS 11 CHEMISTRY — HYDROCARBONS
        </div>
        <h1 className="bch-hero-title">
          Your Complete Career<br />
          <span>Roadmap After Class 12</span>
        </h1>
        <p className="bch-hero-sub">
          Every course, exam, job role, salary, and skill connected to hydrocarbons — from oil refining and
          petroleum engineering to petrochemicals, plastics, biofuels and cleaner energy — with a
          transparent verification tag on every figure, so you know what's confirmed and what's still an estimate.
        </p>
        <div className="bch-hero-stats">
          <div className="bch-stat search"><div className="bch-stat-num">{tally.search}</div><div className="bch-stat-label">Web-verified figures</div></div>
          <div className="bch-stat scale"><div className="bch-stat-num">{tally["public-scale"]}</div><div className="bch-stat-label">Official pay scales</div></div>
          <div className="bch-stat estimate"><div className="bch-stat-num">{tally.estimate}</div><div className="bch-stat-label">Estimates — flagged</div></div>
          <div className="bch-stat"><div className="bch-stat-num">{INDUSTRIES.length}</div><div className="bch-stat-label">Core industries</div></div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bch-nav-tabs">
        {TABS.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              className={activeTab === t.id ? "bch-tab active" : "bch-tab"}
              onClick={() => { setActiveTab(t.id); setExpandedId(null); }}
            >
              <Icon size={20} className="bch-tab-icon" /> {t.label}
            </button>
          );
        })}
      </div>

      <div className="bch-section">
        {/* UG COURSES */}
        {activeTab === "ug" && (
          <>
            <div className="bch-sec-title">Undergraduate courses after Class 12</div>
            <div className="bch-sec-desc">These programs build directly on the hydrocarbons you just learned. Click any row to see details, required exams, and career outcomes.</div>
            <div className="bch-table-wrap">
              <div className="bch-table-header bch-col-4">
                <span>Course and college type</span><span>Entrance exam</span><span>Duration</span><span>Avg. starting salary</span>
              </div>
              {UG_COURSES.map((c) => (
                <div key={c.id}>
                  <div className="bch-table-row bch-col-4" onClick={() => toggle(c.id)}>
                    <div>
                      <div className="bch-row-main">{c.title} <ChevronDown size={20} className={expandedId === c.id ? "bch-arrow open" : "bch-arrow"} /></div>
                      <div className="bch-row-sub">{c.subtitle}</div>
                    </div>
                    <div>{c.entranceExams.map((e) => <Badge key={e}>{e}</Badge>)}</div>
                    <div><Badge>{c.duration}</Badge></div>
                    <div>
                      <div className="bch-salary-text">{c.salary}</div>
                      <SalaryBar pct={c.salaryPercent} />
                      <VerifiedBadge verified={c.verified} />
                    </div>
                  </div>
                  <Expand open={expandedId === c.id}>
                    <div><b className="bch-accent">Why this course?</b> {c.whyBlurb}</div>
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
            <div className="bch-sec-title">Postgraduate and research pathways</div>
            <div className="bch-sec-desc">After your undergraduate degree, these are the paths that take you deeper into refining, catalysis, polymers, fuels and process work.</div>
            <div className="bch-path-wrap">
              {PG_STEPS.map((group, gi) => (
                <div className="bch-path-step" key={group.group}>
                  <div className="bch-path-line-col">
                    <div className="bch-path-circle">{group.group.charAt(0)}</div>
                    {gi < PG_STEPS.length - 1 && <div className="bch-path-connector" />}
                  </div>
                  <div className="bch-path-body">
                    <div className="bch-path-title">{group.group}</div>
                    <div className="bch-path-entries">
                      {group.steps.map((s, si) => {
                        const key = `${group.group}-${si}`;
                        return (
                          <div key={key}>
                            <div className="bch-path-entry" onClick={() => toggle(key)}>
                              <div className="bch-pe-left">
                                <div className="bch-pe-title">{s.title} <ChevronDown size={18} className={expandedId === key ? "bch-arrow open" : "bch-arrow"} /></div>
                                <div className="bch-pe-desc">{s.desc}</div>
                                {s.badges && <div className="bch-pe-badges">{s.badges.map((b) => <Badge key={b}>{b}</Badge>)}</div>}
                              </div>
                              <div className="bch-pe-right">
                                <div className="bch-pe-salary">{s.salary}</div>
                                <div className="bch-pe-tag">{s.tag}</div>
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
            <div className="bch-sec-title">Jobs in India — where hydrocarbon chemistry is used daily</div>
            <div className="bch-sec-desc">Typical roles and employers. Click any row for details.</div>
            <div className="bch-table-wrap">
              <div className="bch-table-header bch-col-5">
                <span>Role and sector</span><span>Key employers</span><span>Qualification</span><span>Fresher salary</span><span>Senior salary</span>
              </div>
              {JOBS_INDIA.map((j) => (
                <div key={j.id}>
                  <div className="bch-table-row bch-col-5" onClick={() => toggle(j.id)}>
                    <div>
                      <div className="bch-row-main">{j.title} <ChevronDown size={20} className={expandedId === j.id ? "bch-arrow open" : "bch-arrow"} /></div>
                      <div className="bch-row-sub">{j.subtitle}</div>
                    </div>
                    <div><div className="bch-row-sub">{j.employers.join(", ")}</div></div>
                    <div>{j.qualifications.map((q) => <Badge key={q}>{q}</Badge>)}</div>
                    <div><div className="bch-salary-text">{j.fresherSalary}</div><SalaryBar pct={j.fresherPercent} /></div>
                    <div><div className="bch-salary-text">{j.seniorSalary}</div><SalaryBar pct={j.seniorPercent} /></div>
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
            <div className="bch-sec-title">Global career destinations for petroleum, chemical and materials professionals</div>
            <div className="bch-sec-desc">Countries and roles that use this knowledge. Salaries in local currency; INR equivalents are rough and rate-dependent. Only the US and Canada were researched in this pass.</div>
            <div className="bch-path-wrap">
              {JOBS_ABROAD.map((country, ci) => (
                <div className="bch-path-step" key={country.country}>
                  <div className="bch-path-line-col">
                    <div className="bch-path-circle">{country.flag}</div>
                    {ci < JOBS_ABROAD.length - 1 && <div className="bch-path-connector" />}
                  </div>
                  <div className="bch-path-body">
                    <div className="bch-path-title">{country.title}</div>
                    <div className="bch-path-entries">
                      {country.entries.map((e, ei) => {
                        const key = `${country.country}-${ei}`;
                        return (
                          <div key={key}>
                            <div className="bch-path-entry" onClick={() => toggle(key)}>
                              <div className="bch-pe-left">
                                <div className="bch-pe-title">{e.title} <ChevronDown size={18} className={expandedId === key ? "bch-arrow open" : "bch-arrow"} /></div>
                                <div className="bch-pe-desc">{e.desc}</div>
                                {e.badges && <div className="bch-pe-badges">{e.badges.map((b) => <Badge key={b}>{b}</Badge>)}</div>}
                              </div>
                              <div className="bch-pe-right">
                                <div className="bch-pe-salary">{e.salary}</div>
                                <div className="bch-pe-tag">{e.inrTag}</div>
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
            <div className="bch-sec-title">Where hydrocarbons are used in industry</div>
            <div className="bch-sec-desc">Each of these industries starts from alkanes, alkenes, alkynes or aromatics.</div>
            <div className="bch-ind-list">
              {INDUSTRIES.map((ind, i) => (
                <div className="bch-ind-row" key={ind.id}>
                  <div className="bch-ind-num">{i + 1}</div>
                  <div className="bch-ind-body">
                    <div className="bch-ind-title">{ind.title}</div>
                    <div className="bch-ind-desc">{ind.desc}</div>
                    <div className="bch-ind-tags">{ind.companies.map((c) => <Badge key={c}>{c}</Badge>)}</div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* SKILLS */}
        {activeTab === "skills" && (
          <>
            <div className="bch-why-banner">
              <div className="bch-why-icon">🎯</div>
              <div>
                <div className="bch-why-title">What employers actually want</div>
                <div className="bch-why-text">Technical knowledge alone is not enough. These are the skills that separate candidates who get hired from those who don't — build them alongside your degree.</div>
              </div>
            </div>
            <div className="bch-skill-grid">
              {SKILLS.map((s) => (
                <div className="bch-skill-card" key={s.id}>
                  <div className="bch-skill-top">
                    <div
                      className="bch-skill-icon"
                      style={{ background: `${s.color}22`, color: s.color, borderColor: `${s.color}55` }}
                    >
                      <Lightbulb size={24} />
                    </div>
                    <div><div className="bch-skill-name">{s.name}</div><div className="bch-skill-why">{s.why}</div></div>
                  </div>
                  <div className="bch-skill-topics">{s.topics.map((t) => <Badge key={t}>{t}</Badge>)}</div>
                  <div className="bch-prog-row">
                    <span className="bch-prog-label">Employer priority</span>
                    <div className="bch-prog-bar"><div className="bch-prog-fill" style={{ width: `${s.percent}%`, background: s.color }} /></div>
                    <span className="bch-prog-val">{s.priority}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="bch-free-box">
              <div className="bch-free-title">Free ways to build these skills right now</div>
              <div className="bch-ind-list">
                {FREE_RESOURCES.map((r, i) => (
                  <div className="bch-ind-row bch-ind-row--compact" key={r.name}>
                    <div className="bch-ind-num">{i + 1}</div>
                    <div className="bch-ind-body">
                      <div className="bch-ind-title">{r.name} <span className="bch-free-provider">— {r.provider}</span></div>
                      <div className="bch-ind-desc">{r.desc}</div>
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
            <div className="bch-sec-title">Key entrance exams — complete reference</div>
            <div className="bch-sec-desc">Every exam you need to know, when to write it, and exactly what it opens for you. Most entrance exams are shared with the Fundamentals of Organic Chemistry page, so dates are checked in one place.</div>
            <div className="bch-exam-list">
              {EXAMS.map((ex) => (
                <div className="bch-exam-row" key={ex.badge}>
                  <div className="bch-exam-badge-box">
                    <span className="bch-exam-name-badge" style={{ background: `${ex.color}1f`, color: ex.color, borderColor: `${ex.color}55` }}>{ex.badge}</span>
                  </div>
                  <div className="bch-exam-body">
                    <div className="bch-exam-title">{ex.title}</div>
                    <div className="bch-exam-desc">{ex.desc}</div>
                    <div className="bch-exam-meta">{ex.meta.map((m) => <Badge key={m}>{m}</Badge>)}</div>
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
