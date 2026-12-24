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
import "../styles/BeyondTheBonding.css";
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
} from "../data/bondingCareerData";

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
  return <span className="bcb-badge">{children}</span>;
}

function SalaryBar({ pct }) {
  return (
    <div className="bcb-salary-bar">
      <div className="bcb-salary-fill" style={{ width: `${pct}%` }} />
    </div>
  );
}

function Expand({ open, children }) {
  if (!open) return null;
  return <div className="bcb-expand">{children}</div>;
}

function DetailGrid({ items }) {
  const rows = items.filter(([, val]) => val);
  if (rows.length === 0) return null;
  return (
    <div className="bcb-detail-grid">
      {rows.map(([label, val]) => (
        <div className="bcb-detail-item" key={label}>
          <div className="bcb-detail-label">{label}</div>
          <div className="bcb-detail-val">{val}</div>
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
    <span className={`bcb-verified bcb-verified--${meta.cls}`}>
      <Icon size={13} /> {meta.label}
    </span>
  );
}

function VerifiedNote({ note }) {
  if (!note) return null;
  return (
    <div className="bcb-verified-note">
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

export default function BeyondTheBonding({ onBack, darkMode = true }) {
  const [activeTab, setActiveTab] = useState("ug");
  const [expandedId, setExpandedId] = useState(null);

  function toggle(id) {
    setExpandedId((prev) => (prev === id ? null : id));
  }

  return (
    <div className={darkMode ? "bcb-root" : "bcb-root light"}>
      {/* Topbar */}
      <div className="bcb-topbar">
        <div className="bcb-top-left">
          <div className="bcb-logo-area">
            <img className="bcb-logo-img" src={valencyLogo} alt="Valency" />
            <div className="bcb-logo-sub">LEARN • BOND • MASTER</div>
          </div>
          <div className="bcb-divider" />
          <div className="bcb-page-title">
            <FlaskConical size={22} />
            <span>Class 11</span>
          </div>
        </div>
        <button className="bcb-back-btn" onClick={onBack}>
          <ArrowLeft size={22} /> Back to Class 11
        </button>
      </div>

      {/* Hero */}
      <div className="bcb-hero">
        <div className="bcb-hero-chip">
          <FlaskConical size={20} /> CLASS 11 CHEMISTRY — CHEMICAL BONDING
        </div>
        <h1 className="bcb-hero-title">
          Your Complete Career<br />
          <span>Roadmap After Class 12</span>
        </h1>
        <p className="bcb-hero-sub">
          Every course, exam, job role, salary, and skill connected to chemical bonding — from chip plants,
          battery cells and new drugs to plastics, catalysts and the computer models that predict molecular
          shapes — with a transparent verification tag on every figure, so you know what's confirmed and
          what's still an estimate.
        </p>
        <div className="bcb-hero-stats">
          <div className="bcb-stat search"><div className="bcb-stat-num">{tally.search}</div><div className="bcb-stat-label">Web-verified figures</div></div>
          <div className="bcb-stat scale"><div className="bcb-stat-num">{tally["public-scale"]}</div><div className="bcb-stat-label">Official pay scales</div></div>
          <div className="bcb-stat estimate"><div className="bcb-stat-num">{tally.estimate}</div><div className="bcb-stat-label">Estimates — flagged</div></div>
          <div className="bcb-stat"><div className="bcb-stat-num">{INDUSTRIES.length}</div><div className="bcb-stat-label">Core industries</div></div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bcb-nav-tabs">
        {TABS.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              className={activeTab === t.id ? "bcb-tab active" : "bcb-tab"}
              onClick={() => { setActiveTab(t.id); setExpandedId(null); }}
            >
              <Icon size={20} className="bcb-tab-icon" /> {t.label}
            </button>
          );
        })}
      </div>

      <div className="bcb-section">
        {/* UG COURSES */}
        {activeTab === "ug" && (
          <>
            <div className="bcb-sec-title">Undergraduate courses after Class 12</div>
            <div className="bcb-sec-desc">These degree programs build directly on the bonding ideas you just learned. Click any row to see details, required exams, and career outcomes.</div>
            <div className="bcb-table-wrap">
              <div className="bcb-table-header bcb-col-4">
                <span>Course and college type</span><span>Entrance exam</span><span>Duration</span><span>Avg. starting salary</span>
              </div>
              {UG_COURSES.map((c) => (
                <div key={c.id}>
                  <div className="bcb-table-row bcb-col-4" onClick={() => toggle(c.id)}>
                    <div>
                      <div className="bcb-row-main">{c.title} <ChevronDown size={20} className={expandedId === c.id ? "bcb-arrow open" : "bcb-arrow"} /></div>
                      <div className="bcb-row-sub">{c.subtitle}</div>
                    </div>
                    <div>{c.entranceExams.map((e) => <Badge key={e}>{e}</Badge>)}</div>
                    <div><Badge>{c.duration}</Badge></div>
                    <div>
                      <div className="bcb-salary-text">{c.salary}</div>
                      <SalaryBar pct={c.salaryPercent} />
                      <VerifiedBadge verified={c.verified} />
                    </div>
                  </div>
                  <Expand open={expandedId === c.id}>
                    <div><b className="bcb-accent">Why this course?</b> {c.whyBlurb}</div>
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
            <div className="bcb-sec-title">Postgraduate and research pathways</div>
            <div className="bcb-sec-desc">After your undergraduate degree, these are the paths that take you deeper into quantum chemistry, spectroscopy, materials, catalysis and drug design.</div>
            <div className="bcb-path-wrap">
              {PG_STEPS.map((group, gi) => (
                <div className="bcb-path-step" key={group.group}>
                  <div className="bcb-path-line-col">
                    <div className="bcb-path-circle">{group.group.charAt(0)}</div>
                    {gi < PG_STEPS.length - 1 && <div className="bcb-path-connector" />}
                  </div>
                  <div className="bcb-path-body">
                    <div className="bcb-path-title">{group.group}</div>
                    <div className="bcb-path-entries">
                      {group.steps.map((s, si) => {
                        const key = `${group.group}-${si}`;
                        return (
                          <div key={key}>
                            <div className="bcb-path-entry" onClick={() => toggle(key)}>
                              <div className="bcb-pe-left">
                                <div className="bcb-pe-title">{s.title} <ChevronDown size={18} className={expandedId === key ? "bcb-arrow open" : "bcb-arrow"} /></div>
                                <div className="bcb-pe-desc">{s.desc}</div>
                                {s.badges && <div className="bcb-pe-badges">{s.badges.map((b) => <Badge key={b}>{b}</Badge>)}</div>}
                              </div>
                              <div className="bcb-pe-right">
                                <div className="bcb-pe-salary">{s.salary}</div>
                                <div className="bcb-pe-tag">{s.tag}</div>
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
            <div className="bcb-sec-title">Jobs in India — where bonding knowledge is used daily</div>
            <div className="bcb-sec-desc">Real roles, real companies. Click any row for details.</div>
            <div className="bcb-table-wrap">
              <div className="bcb-table-header bcb-col-5">
                <span>Role and sector</span><span>Key employers</span><span>Qualification</span><span>Fresher salary</span><span>Senior salary</span>
              </div>
              {JOBS_INDIA.map((j) => (
                <div key={j.id}>
                  <div className="bcb-table-row bcb-col-5" onClick={() => toggle(j.id)}>
                    <div>
                      <div className="bcb-row-main">{j.title} <ChevronDown size={20} className={expandedId === j.id ? "bcb-arrow open" : "bcb-arrow"} /></div>
                      <div className="bcb-row-sub">{j.subtitle}</div>
                    </div>
                    <div><div className="bcb-row-sub">{j.employers.join(", ")}</div></div>
                    <div>{j.qualifications.map((q) => <Badge key={q}>{q}</Badge>)}</div>
                    <div><div className="bcb-salary-text">{j.fresherSalary}</div><SalaryBar pct={j.fresherPercent} /></div>
                    <div><div className="bcb-salary-text">{j.seniorSalary}</div><SalaryBar pct={j.seniorPercent} /></div>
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
            <div className="bcb-sec-title">Global career destinations for chemistry, materials, pharma and process professionals</div>
            <div className="bcb-sec-desc">Countries and roles that use this knowledge. Salaries in local currency; INR equivalents are rough and rate-dependent. Only the US and Canada were researched in this pass.</div>
            <div className="bcb-path-wrap">
              {JOBS_ABROAD.map((country, ci) => (
                <div className="bcb-path-step" key={country.country}>
                  <div className="bcb-path-line-col">
                    <div className="bcb-path-circle">{country.flag}</div>
                    {ci < JOBS_ABROAD.length - 1 && <div className="bcb-path-connector" />}
                  </div>
                  <div className="bcb-path-body">
                    <div className="bcb-path-title">{country.title}</div>
                    <div className="bcb-path-entries">
                      {country.entries.map((e, ei) => {
                        const key = `${country.country}-${ei}`;
                        return (
                          <div key={key}>
                            <div className="bcb-path-entry" onClick={() => toggle(key)}>
                              <div className="bcb-pe-left">
                                <div className="bcb-pe-title">{e.title} <ChevronDown size={18} className={expandedId === key ? "bcb-arrow open" : "bcb-arrow"} /></div>
                                <div className="bcb-pe-desc">{e.desc}</div>
                                {e.badges && <div className="bcb-pe-badges">{e.badges.map((b) => <Badge key={b}>{b}</Badge>)}</div>}
                              </div>
                              <div className="bcb-pe-right">
                                <div className="bcb-pe-salary">{e.salary}</div>
                                <div className="bcb-pe-tag">{e.inrTag}</div>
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
            <div className="bcb-sec-title">Where chemical bonding is used in industry</div>
            <div className="bcb-sec-desc">Each of these industries works with ionic, covalent and metallic bonding, molecular shape, polarity and orbitals from this lesson.</div>
            <div className="bcb-ind-list">
              {INDUSTRIES.map((ind, i) => (
                <div className="bcb-ind-row" key={ind.id}>
                  <div className="bcb-ind-num">{i + 1}</div>
                  <div className="bcb-ind-body">
                    <div className="bcb-ind-title">{ind.title}</div>
                    <div className="bcb-ind-desc">{ind.desc}</div>
                    <div className="bcb-ind-tags">{ind.companies.map((c) => <Badge key={c}>{c}</Badge>)}</div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* SKILLS */}
        {activeTab === "skills" && (
          <>
            <div className="bcb-why-banner">
              <div className="bcb-why-icon">🎯</div>
              <div>
                <div className="bcb-why-title">What employers actually want</div>
                <div className="bcb-why-text">Technical knowledge alone is not enough. These are the skills that separate candidates who get hired from those who don't — build them alongside your degree.</div>
              </div>
            </div>
            <div className="bcb-skill-grid">
              {SKILLS.map((s) => (
                <div className="bcb-skill-card" key={s.id}>
                  <div className="bcb-skill-top">
                    <div
                      className="bcb-skill-icon"
                      style={{ background: `${s.color}22`, color: s.color, borderColor: `${s.color}55` }}
                    >
                      <Lightbulb size={24} />
                    </div>
                    <div><div className="bcb-skill-name">{s.name}</div><div className="bcb-skill-why">{s.why}</div></div>
                  </div>
                  <div className="bcb-skill-topics">{s.topics.map((t) => <Badge key={t}>{t}</Badge>)}</div>
                  <div className="bcb-prog-row">
                    <span className="bcb-prog-label">Employer priority</span>
                    <div className="bcb-prog-bar"><div className="bcb-prog-fill" style={{ width: `${s.percent}%`, background: s.color }} /></div>
                    <span className="bcb-prog-val">{s.priority}</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="bcb-free-box">
              <div className="bcb-free-title">Free ways to build these skills right now</div>
              <div className="bcb-ind-list">
                {FREE_RESOURCES.map((r, i) => (
                  <div className="bcb-ind-row bcb-ind-row--compact" key={r.name}>
                    <div className="bcb-ind-num">{i + 1}</div>
                    <div className="bcb-ind-body">
                      <div className="bcb-ind-title">{r.name} <span className="bcb-free-provider">— {r.provider}</span></div>
                      <div className="bcb-ind-desc">{r.desc}</div>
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
            <div className="bcb-sec-title">Key entrance exams — complete reference</div>
            <div className="bcb-sec-desc">Every exam you need to know, when to write it, and exactly what it opens for you. Entrance exams are shared with the Periodic Classification page, so dates are checked in one place; GPAT is added for this lesson.</div>
            <div className="bcb-exam-list">
              {EXAMS.map((ex) => (
                <div className="bcb-exam-row" key={ex.badge}>
                  <div className="bcb-exam-badge-box">
                    <span className="bcb-exam-name-badge" style={{ background: `${ex.color}1f`, color: ex.color, borderColor: `${ex.color}55` }}>{ex.badge}</span>
                  </div>
                  <div className="bcb-exam-body">
                    <div className="bcb-exam-title">{ex.title}</div>
                    <div className="bcb-exam-desc">{ex.desc}</div>
                    <div className="bcb-exam-meta">{ex.meta.map((m) => <Badge key={m}>{m}</Badge>)}</div>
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
