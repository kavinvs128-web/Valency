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
import "../styles/BeyondTheAlkali.css";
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
} from "../data/alkaliCareerData";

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
  return <span className="bal-badge">{children}</span>;
}

function SalaryBar({ pct }) {
  return (
    <div className="bal-salary-bar">
      <div className="bal-salary-fill" style={{ width: `${pct}%` }} />
    </div>
  );
}

function Expand({ open, children }) {
  if (!open) return null;
  return <div className="bal-expand">{children}</div>;
}

function DetailGrid({ items }) {
  const rows = items.filter(([, val]) => val);
  if (rows.length === 0) return null;
  return (
    <div className="bal-detail-grid">
      {rows.map(([label, val]) => (
        <div className="bal-detail-item" key={label}>
          <div className="bal-detail-label">{label}</div>
          <div className="bal-detail-val">{val}</div>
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
    <span className={`bal-verified bal-verified--${meta.cls}`}>
      <Icon size={13} /> {meta.label}
    </span>
  );
}

function VerifiedNote({ note }) {
  if (!note) return null;
  return (
    <div className="bal-verified-note">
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

export default function BeyondTheAlkali({ onBack, darkMode = true }) {
  const [activeTab, setActiveTab] = useState("ug");
  const [expandedId, setExpandedId] = useState(null);

  function toggle(id) {
    setExpandedId((prev) => (prev === id ? null : id));
  }

  return (
    <div className={darkMode ? "bal-root" : "bal-root light"}>
      {/* Topbar */}
      <div className="bal-topbar">
        <div className="bal-top-left">
          <div className="bal-logo-area">
            <img className="bal-logo-img" src={valencyLogo} alt="Valency" />
            <div className="bal-logo-sub">LEARN • BOND • MASTER</div>
          </div>
          <div className="bal-divider" />
          <div className="bal-page-title">
            <FlaskConical size={22} />
            <span>Class 11</span>
          </div>
        </div>
        <button className="bal-back-btn" onClick={onBack}>
          <ArrowLeft size={22} /> Back to Class 11
        </button>
      </div>

      {/* Hero */}
      <div className="bal-hero">
        <div className="bal-hero-chip">
          <FlaskConical size={20} /> CLASS 11 CHEMISTRY — ALKALI & ALKALINE EARTH METALS
        </div>
        <h1 className="bal-hero-title">
          Your Complete Career<br />
          <span>Roadmap After Class 12</span>
        </h1>
        <p className="bal-hero-sub">
          Every course, exam, job role, salary, and skill connected to the s-block metals — from salt
          pans and chlor-alkali plants to cement kilns, farms, hospital labs and sodium-ion batteries —
          with a transparent verification tag on every figure, so you know what's confirmed and
          what's still an estimate.
        </p>
        <div className="bal-hero-stats">
          <div className="bal-stat search"><div className="bal-stat-num">{tally.search}</div><div className="bal-stat-label">Web-verified figures</div></div>
          <div className="bal-stat scale"><div className="bal-stat-num">{tally["public-scale"]}</div><div className="bal-stat-label">Official pay scales</div></div>
          <div className="bal-stat estimate"><div className="bal-stat-num">{tally.estimate}</div><div className="bal-stat-label">Estimates — flagged</div></div>
          <div className="bal-stat"><div className="bal-stat-num">{INDUSTRIES.length}</div><div className="bal-stat-label">Core industries</div></div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bal-nav-tabs">
        {TABS.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              className={activeTab === t.id ? "bal-tab active" : "bal-tab"}
              onClick={() => { setActiveTab(t.id); setExpandedId(null); }}
            >
              <Icon size={20} className="bal-tab-icon" /> {t.label}
            </button>
          );
        })}
      </div>

      <div className="bal-section">
        {/* UG COURSES */}
        {activeTab === "ug" && (
          <>
            <div className="bal-sec-title">Undergraduate courses after Class 12</div>
            <div className="bal-sec-desc">These degree programs build directly on the s-block chemistry you just learned. Click any row to see details, required exams, and career outcomes.</div>
            <div className="bal-table-wrap">
              <div className="bal-table-header bal-col-4">
                <span>Course and college type</span><span>Entrance exam</span><span>Duration</span><span>Avg. starting salary</span>
              </div>
              {UG_COURSES.map((c) => (
                <div key={c.id}>
                  <div className="bal-table-row bal-col-4" onClick={() => toggle(c.id)}>
                    <div>
                      <div className="bal-row-main">{c.title} <ChevronDown size={20} className={expandedId === c.id ? "bal-arrow open" : "bal-arrow"} /></div>
                      <div className="bal-row-sub">{c.subtitle}</div>
                    </div>
                    <div>{c.entranceExams.map((e) => <Badge key={e}>{e}</Badge>)}</div>
                    <div><Badge>{c.duration}</Badge></div>
                    <div>
                      <div className="bal-salary-text">{c.salary}</div>
                      <SalaryBar pct={c.salaryPercent} />
                      <VerifiedBadge verified={c.verified} />
                    </div>
                  </div>
                  <Expand open={expandedId === c.id}>
                    <div><b className="bal-accent">Why this course?</b> {c.whyBlurb}</div>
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
            <div className="bal-sec-title">Postgraduate and research pathways</div>
            <div className="bal-sec-desc">After your undergraduate degree, these are the paths that take you deeper into metal chemistry, materials, biochemistry and mineral processing.</div>
            <div className="bal-path-wrap">
              {PG_STEPS.map((group, gi) => (
                <div className="bal-path-step" key={group.group}>
                  <div className="bal-path-line-col">
                    <div className="bal-path-circle">{group.group.charAt(0)}</div>
                    {gi < PG_STEPS.length - 1 && <div className="bal-path-connector" />}
                  </div>
                  <div className="bal-path-body">
                    <div className="bal-path-title">{group.group}</div>
                    <div className="bal-path-entries">
                      {group.steps.map((s, si) => {
                        const key = `${group.group}-${si}`;
                        return (
                          <div key={key}>
                            <div className="bal-path-entry" onClick={() => toggle(key)}>
                              <div className="bal-pe-left">
                                <div className="bal-pe-title">{s.title} <ChevronDown size={18} className={expandedId === key ? "bal-arrow open" : "bal-arrow"} /></div>
                                <div className="bal-pe-desc">{s.desc}</div>
                                {s.badges && <div className="bal-pe-badges">{s.badges.map((b) => <Badge key={b}>{b}</Badge>)}</div>}
                              </div>
                              <div className="bal-pe-right">
                                <div className="bal-pe-salary">{s.salary}</div>
                                <div className="bal-pe-tag">{s.tag}</div>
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
            <div className="bal-sec-title">Jobs in India — where s-block chemistry is used daily</div>
            <div className="bal-sec-desc">Real roles, real companies. Click any row for details.</div>
            <div className="bal-table-wrap">
              <div className="bal-table-header bal-col-5">
                <span>Role and sector</span><span>Key employers</span><span>Qualification</span><span>Fresher salary</span><span>Senior salary</span>
              </div>
              {JOBS_INDIA.map((j) => (
                <div key={j.id}>
                  <div className="bal-table-row bal-col-5" onClick={() => toggle(j.id)}>
                    <div>
                      <div className="bal-row-main">{j.title} <ChevronDown size={20} className={expandedId === j.id ? "bal-arrow open" : "bal-arrow"} /></div>
                      <div className="bal-row-sub">{j.subtitle}</div>
                    </div>
                    <div><div className="bal-row-sub">{j.employers.join(", ")}</div></div>
                    <div>{j.qualifications.map((q) => <Badge key={q}>{q}</Badge>)}</div>
                    <div><div className="bal-salary-text">{j.fresherSalary}</div><SalaryBar pct={j.fresherPercent} /></div>
                    <div><div className="bal-salary-text">{j.seniorSalary}</div><SalaryBar pct={j.seniorPercent} /></div>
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
            <div className="bal-sec-title">Global career destinations for chemistry, materials, lab and mineral roles</div>
            <div className="bal-sec-desc">Countries and employers hiring for chemistry and process skills. Salaries in local currency; INR equivalents are rough and rate-dependent. A missing figure means none could be verified.</div>
            <div className="bal-path-wrap">
              {JOBS_ABROAD.map((country, ci) => (
                <div className="bal-path-step" key={country.country}>
                  <div className="bal-path-line-col">
                    <div className="bal-path-circle">{country.flag}</div>
                    {ci < JOBS_ABROAD.length - 1 && <div className="bal-path-connector" />}
                  </div>
                  <div className="bal-path-body">
                    <div className="bal-path-title">{country.title}</div>
                    <div className="bal-path-entries">
                      {country.entries.map((e, ei) => {
                        const key = `${country.country}-${ei}`;
                        return (
                          <div key={key}>
                            <div className="bal-path-entry" onClick={() => toggle(key)}>
                              <div className="bal-pe-left">
                                <div className="bal-pe-title">{e.title} <ChevronDown size={18} className={expandedId === key ? "bal-arrow open" : "bal-arrow"} /></div>
                                <div className="bal-pe-desc">{e.desc}</div>
                                {e.badges && <div className="bal-pe-badges">{e.badges.map((b) => <Badge key={b}>{b}</Badge>)}</div>}
                              </div>
                              <div className="bal-pe-right">
                                <div className="bal-pe-salary">{e.salary}</div>
                                <div className="bal-pe-tag">{e.inrTag}</div>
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
            <div className="bal-sec-title">Where s-block metals are used in industry</div>
            <div className="bal-sec-desc">Each of these industries uses the sodium, potassium, magnesium or calcium chemistry from this lesson.</div>
            <div className="bal-ind-list">
              {INDUSTRIES.map((ind, i) => (
                <div className="bal-ind-row" key={ind.id}>
                  <div className="bal-ind-num">{i + 1}</div>
                  <div className="bal-ind-body">
                    <div className="bal-ind-title">{ind.title}</div>
                    <div className="bal-ind-desc">{ind.desc}</div>
                    <div className="bal-ind-tags">{ind.companies.map((c) => <Badge key={c}>{c}</Badge>)}</div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* SKILLS */}
        {activeTab === "skills" && (
          <>
            <div className="bal-why-banner">
              <div className="bal-why-icon">🎯</div>
              <div>
                <div className="bal-why-title">What employers actually want</div>
                <div className="bal-why-text">Technical knowledge alone is not enough. These are the skills that separate candidates who get hired from those who don't — build them alongside your degree.</div>
              </div>
            </div>
            <div className="bal-skill-grid">
              {SKILLS.map((s) => (
                <div className="bal-skill-card" key={s.id}>
                  <div className="bal-skill-top">
                    <div
                      className="bal-skill-icon"
                      style={{ background: `${s.color}22`, color: s.color, borderColor: `${s.color}55` }}
                    >
                      <Lightbulb size={24} />
                    </div>
                    <div><div className="bal-skill-name">{s.name}</div><div className="bal-skill-why">{s.why}</div></div>
                  </div>
                  <div className="bal-skill-topics">{s.topics.map((t) => <Badge key={t}>{t}</Badge>)}</div>
                  <div className="bal-prog-row">
                    <span className="bal-prog-label">Employer priority</span>
                    <div className="bal-prog-bar"><div className="bal-prog-fill" style={{ width: `${s.percent}%`, background: s.color }} /></div>
                    <span className="bal-prog-val">{s.priority}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="bal-free-box">
              <div className="bal-free-title">Free ways to build these skills right now</div>
              <div className="bal-ind-list">
                {FREE_RESOURCES.map((r, i) => (
                  <div className="bal-ind-row bal-ind-row--compact" key={r.name}>
                    <div className="bal-ind-num">{i + 1}</div>
                    <div className="bal-ind-body">
                      <div className="bal-ind-title">{r.name} <span className="bal-free-provider">— {r.provider}</span></div>
                      <div className="bal-ind-desc">{r.desc}</div>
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
            <div className="bal-sec-title">Key entrance exams — complete reference</div>
            <div className="bal-sec-desc">Every exam you need to know, when to write it, and exactly what it opens for you. The exam list is shared with the Periodic Classification page, so dates are checked in one place.</div>
            <div className="bal-exam-list">
              {EXAMS.map((ex) => (
                <div className="bal-exam-row" key={ex.badge}>
                  <div className="bal-exam-badge-box">
                    <span className="bal-exam-name-badge" style={{ background: `${ex.color}1f`, color: ex.color, borderColor: `${ex.color}55` }}>{ex.badge}</span>
                  </div>
                  <div className="bal-exam-body">
                    <div className="bal-exam-title">{ex.title}</div>
                    <div className="bal-exam-desc">{ex.desc}</div>
                    <div className="bal-exam-meta">{ex.meta.map((m) => <Badge key={m}>{m}</Badge>)}</div>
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
