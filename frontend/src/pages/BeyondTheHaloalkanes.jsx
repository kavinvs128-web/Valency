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
import "../styles/BeyondTheHaloalkanes.css";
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
} from "../data/haloalkanesCareerData";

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
  return <span className="bha-badge">{children}</span>;
}

function SalaryBar({ pct }) {
  return (
    <div className="bha-salary-bar">
      <div className="bha-salary-fill" style={{ width: `${pct}%` }} />
    </div>
  );
}

function Expand({ open, children }) {
  if (!open) return null;
  return <div className="bha-expand">{children}</div>;
}

function DetailGrid({ items }) {
  const rows = items.filter(([, val]) => val);
  if (rows.length === 0) return null;
  return (
    <div className="bha-detail-grid">
      {rows.map(([label, val]) => (
        <div className="bha-detail-item" key={label}>
          <div className="bha-detail-label">{label}</div>
          <div className="bha-detail-val">{val}</div>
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
    <span className={`bha-verified bha-verified--${meta.cls}`}>
      <Icon size={13} /> {meta.label}
    </span>
  );
}

function VerifiedNote({ note }) {
  if (!note) return null;
  return (
    <div className="bha-verified-note">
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

export default function BeyondTheHaloalkanes({ onBack, darkMode = true }) {
  const [activeTab, setActiveTab] = useState("ug");
  const [expandedId, setExpandedId] = useState(null);

  function toggle(id) {
    setExpandedId((prev) => (prev === id ? null : id));
  }

  return (
    <div className={darkMode ? "bha-root" : "bha-root light"}>
      {/* Topbar */}
      <div className="bha-topbar">
        <div className="bha-top-left">
          <div className="bha-logo-area">
            <img className="bha-logo-img" src={valencyLogo} alt="Valency" />
            <div className="bha-logo-sub">LEARN • BOND • MASTER</div>
          </div>
          <div className="bha-divider" />
          <div className="bha-page-title">
            <FlaskConical size={22} />
            <span>Class 11</span>
          </div>
        </div>
        <button className="bha-back-btn" onClick={onBack}>
          <ArrowLeft size={22} /> Back to Class 11
        </button>
      </div>

      {/* Hero */}
      <div className="bha-hero">
        <div className="bha-hero-chip">
          <FlaskConical size={20} /> CLASS 11 CHEMISTRY — HALOALKANES AND HALOARENES
        </div>
        <h1 className="bha-hero-title">
          Your Complete Career<br />
          <span>Roadmap After Class 12</span>
        </h1>
        <p className="bha-hero-sub">
          Every course, exam, job role, salary, and skill connected to organic halogen compounds — from medicines
          and crop protection to refrigerants, PVC, cooling and environmental protection — with a
          transparent verification tag on every figure, so you know what's confirmed and what's still an estimate.
        </p>
        <div className="bha-hero-stats">
          <div className="bha-stat search"><div className="bha-stat-num">{tally.search}</div><div className="bha-stat-label">Web-verified figures</div></div>
          <div className="bha-stat scale"><div className="bha-stat-num">{tally["public-scale"]}</div><div className="bha-stat-label">Official pay scales</div></div>
          <div className="bha-stat estimate"><div className="bha-stat-num">{tally.estimate}</div><div className="bha-stat-label">Estimates — flagged</div></div>
          <div className="bha-stat"><div className="bha-stat-num">{INDUSTRIES.length}</div><div className="bha-stat-label">Core industries</div></div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bha-nav-tabs">
        {TABS.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              className={activeTab === t.id ? "bha-tab active" : "bha-tab"}
              onClick={() => { setActiveTab(t.id); setExpandedId(null); }}
            >
              <Icon size={20} className="bha-tab-icon" /> {t.label}
            </button>
          );
        })}
      </div>

      <div className="bha-section">
        {/* UG COURSES */}
        {activeTab === "ug" && (
          <>
            <div className="bha-sec-title">Undergraduate courses after Class 12</div>
            <div className="bha-sec-desc">These programs build directly on the haloalkanes and haloarenes you just learned. Click any row to see details, required exams, and career outcomes.</div>
            <div className="bha-table-wrap">
              <div className="bha-table-header bha-col-4">
                <span>Course and college type</span><span>Entrance exam</span><span>Duration</span><span>Avg. starting salary</span>
              </div>
              {UG_COURSES.map((c) => (
                <div key={c.id}>
                  <div className="bha-table-row bha-col-4" onClick={() => toggle(c.id)}>
                    <div>
                      <div className="bha-row-main">{c.title} <ChevronDown size={20} className={expandedId === c.id ? "bha-arrow open" : "bha-arrow"} /></div>
                      <div className="bha-row-sub">{c.subtitle}</div>
                    </div>
                    <div>{c.entranceExams.map((e) => <Badge key={e}>{e}</Badge>)}</div>
                    <div><Badge>{c.duration}</Badge></div>
                    <div>
                      <div className="bha-salary-text">{c.salary}</div>
                      <SalaryBar pct={c.salaryPercent} />
                      <VerifiedBadge verified={c.verified} />
                    </div>
                  </div>
                  <Expand open={expandedId === c.id}>
                    <div><b className="bha-accent">Why this course?</b> {c.whyBlurb}</div>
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
            <div className="bha-sec-title">Postgraduate and research pathways</div>
            <div className="bha-sec-desc">After your undergraduate degree, these are the paths that take you deeper into synthesis, drug chemistry, plant design and environmental science.</div>
            <div className="bha-path-wrap">
              {PG_STEPS.map((group, gi) => (
                <div className="bha-path-step" key={group.group}>
                  <div className="bha-path-line-col">
                    <div className="bha-path-circle">{group.group.charAt(0)}</div>
                    {gi < PG_STEPS.length - 1 && <div className="bha-path-connector" />}
                  </div>
                  <div className="bha-path-body">
                    <div className="bha-path-title">{group.group}</div>
                    <div className="bha-path-entries">
                      {group.steps.map((s, si) => {
                        const key = `${group.group}-${si}`;
                        return (
                          <div key={key}>
                            <div className="bha-path-entry" onClick={() => toggle(key)}>
                              <div className="bha-pe-left">
                                <div className="bha-pe-title">{s.title} <ChevronDown size={18} className={expandedId === key ? "bha-arrow open" : "bha-arrow"} /></div>
                                <div className="bha-pe-desc">{s.desc}</div>
                                {s.badges && <div className="bha-pe-badges">{s.badges.map((b) => <Badge key={b}>{b}</Badge>)}</div>}
                              </div>
                              <div className="bha-pe-right">
                                <div className="bha-pe-salary">{s.salary}</div>
                                <div className="bha-pe-tag">{s.tag}</div>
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
            <div className="bha-sec-title">Jobs in India — where halogen chemistry is used daily</div>
            <div className="bha-sec-desc">Typical roles and employers. Click any row for details.</div>
            <div className="bha-table-wrap">
              <div className="bha-table-header bha-col-5">
                <span>Role and sector</span><span>Key employers</span><span>Qualification</span><span>Fresher salary</span><span>Senior salary</span>
              </div>
              {JOBS_INDIA.map((j) => (
                <div key={j.id}>
                  <div className="bha-table-row bha-col-5" onClick={() => toggle(j.id)}>
                    <div>
                      <div className="bha-row-main">{j.title} <ChevronDown size={20} className={expandedId === j.id ? "bha-arrow open" : "bha-arrow"} /></div>
                      <div className="bha-row-sub">{j.subtitle}</div>
                    </div>
                    <div><div className="bha-row-sub">{j.employers.join(", ")}</div></div>
                    <div>{j.qualifications.map((q) => <Badge key={q}>{q}</Badge>)}</div>
                    <div><div className="bha-salary-text">{j.fresherSalary}</div><SalaryBar pct={j.fresherPercent} /></div>
                    <div><div className="bha-salary-text">{j.seniorSalary}</div><SalaryBar pct={j.seniorPercent} /></div>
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
            <div className="bha-sec-title">Global career destinations for petroleum, chemical and materials professionals</div>
            <div className="bha-sec-desc">Countries and roles that use this knowledge. Salaries in local currency; INR equivalents are rough and rate-dependent. Only the US and Canada were researched in this pass.</div>
            <div className="bha-path-wrap">
              {JOBS_ABROAD.map((country, ci) => (
                <div className="bha-path-step" key={country.country}>
                  <div className="bha-path-line-col">
                    <div className="bha-path-circle">{country.flag}</div>
                    {ci < JOBS_ABROAD.length - 1 && <div className="bha-path-connector" />}
                  </div>
                  <div className="bha-path-body">
                    <div className="bha-path-title">{country.title}</div>
                    <div className="bha-path-entries">
                      {country.entries.map((e, ei) => {
                        const key = `${country.country}-${ei}`;
                        return (
                          <div key={key}>
                            <div className="bha-path-entry" onClick={() => toggle(key)}>
                              <div className="bha-pe-left">
                                <div className="bha-pe-title">{e.title} <ChevronDown size={18} className={expandedId === key ? "bha-arrow open" : "bha-arrow"} /></div>
                                <div className="bha-pe-desc">{e.desc}</div>
                                {e.badges && <div className="bha-pe-badges">{e.badges.map((b) => <Badge key={b}>{b}</Badge>)}</div>}
                              </div>
                              <div className="bha-pe-right">
                                <div className="bha-pe-salary">{e.salary}</div>
                                <div className="bha-pe-tag">{e.inrTag}</div>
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
            <div className="bha-sec-title">Where halogen compounds are used in industry</div>
            <div className="bha-sec-desc">Each of these industries makes, uses or cleans up organic halogen compounds.</div>
            <div className="bha-ind-list">
              {INDUSTRIES.map((ind, i) => (
                <div className="bha-ind-row" key={ind.id}>
                  <div className="bha-ind-num">{i + 1}</div>
                  <div className="bha-ind-body">
                    <div className="bha-ind-title">{ind.title}</div>
                    <div className="bha-ind-desc">{ind.desc}</div>
                    <div className="bha-ind-tags">{ind.companies.map((c) => <Badge key={c}>{c}</Badge>)}</div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* SKILLS */}
        {activeTab === "skills" && (
          <>
            <div className="bha-why-banner">
              <div className="bha-why-icon">🎯</div>
              <div>
                <div className="bha-why-title">What employers actually want</div>
                <div className="bha-why-text">Technical knowledge alone is not enough. These are the skills that separate candidates who get hired from those who don't — build them alongside your degree.</div>
              </div>
            </div>
            <div className="bha-skill-grid">
              {SKILLS.map((s) => (
                <div className="bha-skill-card" key={s.id}>
                  <div className="bha-skill-top">
                    <div
                      className="bha-skill-icon"
                      style={{ background: `${s.color}22`, color: s.color, borderColor: `${s.color}55` }}
                    >
                      <Lightbulb size={24} />
                    </div>
                    <div><div className="bha-skill-name">{s.name}</div><div className="bha-skill-why">{s.why}</div></div>
                  </div>
                  <div className="bha-skill-topics">{s.topics.map((t) => <Badge key={t}>{t}</Badge>)}</div>
                  <div className="bha-prog-row">
                    <span className="bha-prog-label">Employer priority</span>
                    <div className="bha-prog-bar"><div className="bha-prog-fill" style={{ width: `${s.percent}%`, background: s.color }} /></div>
                    <span className="bha-prog-val">{s.priority}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="bha-free-box">
              <div className="bha-free-title">Free ways to build these skills right now</div>
              <div className="bha-ind-list">
                {FREE_RESOURCES.map((r, i) => (
                  <div className="bha-ind-row bha-ind-row--compact" key={r.name}>
                    <div className="bha-ind-num">{i + 1}</div>
                    <div className="bha-ind-body">
                      <div className="bha-ind-title">{r.name} <span className="bha-free-provider">— {r.provider}</span></div>
                      <div className="bha-ind-desc">{r.desc}</div>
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
            <div className="bha-sec-title">Key entrance exams — complete reference</div>
            <div className="bha-sec-desc">Every exam you need to know, when to write it, and exactly what it opens for you. Most entrance exams are shared with the Fundamentals of Organic Chemistry page, so dates are checked in one place.</div>
            <div className="bha-exam-list">
              {EXAMS.map((ex) => (
                <div className="bha-exam-row" key={ex.badge}>
                  <div className="bha-exam-badge-box">
                    <span className="bha-exam-name-badge" style={{ background: `${ex.color}1f`, color: ex.color, borderColor: `${ex.color}55` }}>{ex.badge}</span>
                  </div>
                  <div className="bha-exam-body">
                    <div className="bha-exam-title">{ex.title}</div>
                    <div className="bha-exam-desc">{ex.desc}</div>
                    <div className="bha-exam-meta">{ex.meta.map((m) => <Badge key={m}>{m}</Badge>)}</div>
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
