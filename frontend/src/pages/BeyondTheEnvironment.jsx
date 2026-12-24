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
import "../styles/BeyondTheEnvironment.css";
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
} from "../data/environmentCareerData";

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
  return <span className="bev-badge">{children}</span>;
}

function SalaryBar({ pct }) {
  return (
    <div className="bev-salary-bar">
      <div className="bev-salary-fill" style={{ width: `${pct}%` }} />
    </div>
  );
}

function Expand({ open, children }) {
  if (!open) return null;
  return <div className="bev-expand">{children}</div>;
}

function DetailGrid({ items }) {
  const rows = items.filter(([, val]) => val);
  if (rows.length === 0) return null;
  return (
    <div className="bev-detail-grid">
      {rows.map(([label, val]) => (
        <div className="bev-detail-item" key={label}>
          <div className="bev-detail-label">{label}</div>
          <div className="bev-detail-val">{val}</div>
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
    <span className={`bev-verified bev-verified--${meta.cls}`}>
      <Icon size={13} /> {meta.label}
    </span>
  );
}

function VerifiedNote({ note }) {
  if (!note) return null;
  return (
    <div className="bev-verified-note">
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

export default function BeyondTheEnvironment({ onBack, darkMode = true }) {
  const [activeTab, setActiveTab] = useState("ug");
  const [expandedId, setExpandedId] = useState(null);

  function toggle(id) {
    setExpandedId((prev) => (prev === id ? null : id));
  }

  return (
    <div className={darkMode ? "bev-root" : "bev-root light"}>
      {/* Topbar */}
      <div className="bev-topbar">
        <div className="bev-top-left">
          <div className="bev-logo-area">
            <img className="bev-logo-img" src={valencyLogo} alt="Valency" />
            <div className="bev-logo-sub">LEARN • BOND • MASTER</div>
          </div>
          <div className="bev-divider" />
          <div className="bev-page-title">
            <FlaskConical size={22} />
            <span>Class 11</span>
          </div>
        </div>
        <button className="bev-back-btn" onClick={onBack}>
          <ArrowLeft size={22} /> Back to Class 11
        </button>
      </div>

      {/* Hero */}
      <div className="bev-hero">
        <div className="bev-hero-chip">
          <FlaskConical size={20} /> CLASS 11 CHEMISTRY — ENVIRONMENTAL CHEMISTRY
        </div>
        <h1 className="bev-hero-title">
          Your Complete Career<br />
          <span>Roadmap After Class 12</span>
        </h1>
        <p className="bev-hero-sub">
          Every course, exam, job role, salary, and skill connected to protecting air, water and soil — from
          pollution control and water treatment to recycling, safety and sustainability — with a
          transparent verification tag on every figure, so you know what's confirmed and what's still an estimate.
        </p>
        <div className="bev-hero-stats">
          <div className="bev-stat search"><div className="bev-stat-num">{tally.search}</div><div className="bev-stat-label">Web-verified figures</div></div>
          <div className="bev-stat scale"><div className="bev-stat-num">{tally["public-scale"]}</div><div className="bev-stat-label">Official pay scales</div></div>
          <div className="bev-stat estimate"><div className="bev-stat-num">{tally.estimate}</div><div className="bev-stat-label">Estimates — flagged</div></div>
          <div className="bev-stat"><div className="bev-stat-num">{INDUSTRIES.length}</div><div className="bev-stat-label">Core industries</div></div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bev-nav-tabs">
        {TABS.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              className={activeTab === t.id ? "bev-tab active" : "bev-tab"}
              onClick={() => { setActiveTab(t.id); setExpandedId(null); }}
            >
              <Icon size={20} className="bev-tab-icon" /> {t.label}
            </button>
          );
        })}
      </div>

      <div className="bev-section">
        {/* UG COURSES */}
        {activeTab === "ug" && (
          <>
            <div className="bev-sec-title">Undergraduate courses after Class 12</div>
            <div className="bev-sec-desc">These programs build directly on the environmental chemistry you just learned. Click any row to see details, required exams, and career outcomes.</div>
            <div className="bev-table-wrap">
              <div className="bev-table-header bev-col-4">
                <span>Course and college type</span><span>Entrance exam</span><span>Duration</span><span>Avg. starting salary</span>
              </div>
              {UG_COURSES.map((c) => (
                <div key={c.id}>
                  <div className="bev-table-row bev-col-4" onClick={() => toggle(c.id)}>
                    <div>
                      <div className="bev-row-main">{c.title} <ChevronDown size={20} className={expandedId === c.id ? "bev-arrow open" : "bev-arrow"} /></div>
                      <div className="bev-row-sub">{c.subtitle}</div>
                    </div>
                    <div>{c.entranceExams.map((e) => <Badge key={e}>{e}</Badge>)}</div>
                    <div><Badge>{c.duration}</Badge></div>
                    <div>
                      <div className="bev-salary-text">{c.salary}</div>
                      <SalaryBar pct={c.salaryPercent} />
                      <VerifiedBadge verified={c.verified} />
                    </div>
                  </div>
                  <Expand open={expandedId === c.id}>
                    <div><b className="bev-accent">Why this course?</b> {c.whyBlurb}</div>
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
            <div className="bev-sec-title">Postgraduate and research pathways</div>
            <div className="bev-sec-desc">After your undergraduate degree, these are the paths that take you deeper into pollution science, treatment design, atmospheric chemistry and auditing.</div>
            <div className="bev-path-wrap">
              {PG_STEPS.map((group, gi) => (
                <div className="bev-path-step" key={group.group}>
                  <div className="bev-path-line-col">
                    <div className="bev-path-circle">{group.group.charAt(0)}</div>
                    {gi < PG_STEPS.length - 1 && <div className="bev-path-connector" />}
                  </div>
                  <div className="bev-path-body">
                    <div className="bev-path-title">{group.group}</div>
                    <div className="bev-path-entries">
                      {group.steps.map((s, si) => {
                        const key = `${group.group}-${si}`;
                        return (
                          <div key={key}>
                            <div className="bev-path-entry" onClick={() => toggle(key)}>
                              <div className="bev-pe-left">
                                <div className="bev-pe-title">{s.title} <ChevronDown size={18} className={expandedId === key ? "bev-arrow open" : "bev-arrow"} /></div>
                                <div className="bev-pe-desc">{s.desc}</div>
                                {s.badges && <div className="bev-pe-badges">{s.badges.map((b) => <Badge key={b}>{b}</Badge>)}</div>}
                              </div>
                              <div className="bev-pe-right">
                                <div className="bev-pe-salary">{s.salary}</div>
                                <div className="bev-pe-tag">{s.tag}</div>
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
            <div className="bev-sec-title">Jobs in India — protecting air, water and soil</div>
            <div className="bev-sec-desc">Typical roles and employers. Click any row for details.</div>
            <div className="bev-table-wrap">
              <div className="bev-table-header bev-col-5">
                <span>Role and sector</span><span>Key employers</span><span>Qualification</span><span>Fresher salary</span><span>Senior salary</span>
              </div>
              {JOBS_INDIA.map((j) => (
                <div key={j.id}>
                  <div className="bev-table-row bev-col-5" onClick={() => toggle(j.id)}>
                    <div>
                      <div className="bev-row-main">{j.title} <ChevronDown size={20} className={expandedId === j.id ? "bev-arrow open" : "bev-arrow"} /></div>
                      <div className="bev-row-sub">{j.subtitle}</div>
                    </div>
                    <div><div className="bev-row-sub">{j.employers.join(", ")}</div></div>
                    <div>{j.qualifications.map((q) => <Badge key={q}>{q}</Badge>)}</div>
                    <div><div className="bev-salary-text">{j.fresherSalary}</div><SalaryBar pct={j.fresherPercent} /></div>
                    <div><div className="bev-salary-text">{j.seniorSalary}</div><SalaryBar pct={j.seniorPercent} /></div>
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
            <div className="bev-sec-title">Global career destinations for environment and safety professionals</div>
            <div className="bev-sec-desc">Countries and roles that use this knowledge. Salaries in local currency; INR equivalents are rough and rate-dependent. Only the US and Canada were researched in this pass.</div>
            <div className="bev-path-wrap">
              {JOBS_ABROAD.map((country, ci) => (
                <div className="bev-path-step" key={country.country}>
                  <div className="bev-path-line-col">
                    <div className="bev-path-circle">{country.flag}</div>
                    {ci < JOBS_ABROAD.length - 1 && <div className="bev-path-connector" />}
                  </div>
                  <div className="bev-path-body">
                    <div className="bev-path-title">{country.title}</div>
                    <div className="bev-path-entries">
                      {country.entries.map((e, ei) => {
                        const key = `${country.country}-${ei}`;
                        return (
                          <div key={key}>
                            <div className="bev-path-entry" onClick={() => toggle(key)}>
                              <div className="bev-pe-left">
                                <div className="bev-pe-title">{e.title} <ChevronDown size={18} className={expandedId === key ? "bev-arrow open" : "bev-arrow"} /></div>
                                <div className="bev-pe-desc">{e.desc}</div>
                                {e.badges && <div className="bev-pe-badges">{e.badges.map((b) => <Badge key={b}>{b}</Badge>)}</div>}
                              </div>
                              <div className="bev-pe-right">
                                <div className="bev-pe-salary">{e.salary}</div>
                                <div className="bev-pe-tag">{e.inrTag}</div>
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
            <div className="bev-sec-title">Where environmental chemistry is needed</div>
            <div className="bev-sec-desc">Each of these sectors measures, prevents or cleans up pollution. Figures are from the 22 Dec 2026 research pass.</div>
            <div className="bev-ind-list">
              {INDUSTRIES.map((ind, i) => (
                <div className="bev-ind-row" key={ind.id}>
                  <div className="bev-ind-num">{i + 1}</div>
                  <div className="bev-ind-body">
                    <div className="bev-ind-title">{ind.title}</div>
                    <div className="bev-ind-desc">{ind.desc}</div>
                    <div className="bev-ind-tags">{ind.companies.map((c) => <Badge key={c}>{c}</Badge>)}</div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* SKILLS */}
        {activeTab === "skills" && (
          <>
            <div className="bev-why-banner">
              <div className="bev-why-icon">🎯</div>
              <div>
                <div className="bev-why-title">What employers actually want</div>
                <div className="bev-why-text">Technical knowledge alone is not enough. These are the skills that separate candidates who get hired from those who don't — build them alongside your degree.</div>
              </div>
            </div>
            <div className="bev-skill-grid">
              {SKILLS.map((s) => (
                <div className="bev-skill-card" key={s.id}>
                  <div className="bev-skill-top">
                    <div
                      className="bev-skill-icon"
                      style={{ background: `${s.color}22`, color: s.color, borderColor: `${s.color}55` }}
                    >
                      <Lightbulb size={24} />
                    </div>
                    <div><div className="bev-skill-name">{s.name}</div><div className="bev-skill-why">{s.why}</div></div>
                  </div>
                  <div className="bev-skill-topics">{s.topics.map((t) => <Badge key={t}>{t}</Badge>)}</div>
                  <div className="bev-prog-row">
                    <span className="bev-prog-label">Employer priority</span>
                    <div className="bev-prog-bar"><div className="bev-prog-fill" style={{ width: `${s.percent}%`, background: s.color }} /></div>
                    <span className="bev-prog-val">{s.priority}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="bev-free-box">
              <div className="bev-free-title">Free ways to build these skills right now</div>
              <div className="bev-ind-list">
                {FREE_RESOURCES.map((r, i) => (
                  <div className="bev-ind-row bev-ind-row--compact" key={r.name}>
                    <div className="bev-ind-num">{i + 1}</div>
                    <div className="bev-ind-body">
                      <div className="bev-ind-title">{r.name} <span className="bev-free-provider">— {r.provider}</span></div>
                      <div className="bev-ind-desc">{r.desc}</div>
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
            <div className="bev-sec-title">Key entrance exams — complete reference</div>
            <div className="bev-sec-desc">Every exam you need to know, when to write it, and exactly what it opens for you. Most entrance exams are shared with earlier career pages; dates change, so confirm them on the official sites.</div>
            <div className="bev-exam-list">
              {EXAMS.map((ex) => (
                <div className="bev-exam-row" key={ex.badge}>
                  <div className="bev-exam-badge-box">
                    <span className="bev-exam-name-badge" style={{ background: `${ex.color}1f`, color: ex.color, borderColor: `${ex.color}55` }}>{ex.badge}</span>
                  </div>
                  <div className="bev-exam-body">
                    <div className="bev-exam-title">{ex.title}</div>
                    <div className="bev-exam-desc">{ex.desc}</div>
                    <div className="bev-exam-meta">{ex.meta.map((m) => <Badge key={m}>{m}</Badge>)}</div>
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
