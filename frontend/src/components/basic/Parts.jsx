import { ArrowRight } from "lucide-react";
import { SectionHead } from "../hydrogen/shared.jsx";

export function Section({ id, num, tag, title, children }) {
  return (
    <section className="pc-section pc-reveal" id={id}>
      <SectionHead num={num} tag={tag} title={title} />
      {children}
    </section>
  );
}

export function Hero({ id, unit, title, sub, chips, visual }) {
  return (
    <header className="pc-hero" id={id}>
      <div className="pc-hero-inner">
        <div className="pc-hero-text">
          <div className="pc-hero-eyebrow">Class 11 Chemistry <span className="pc-crumb">›</span> Unit {unit}</div>
          <h1 className="pc-hero-title">{title}</h1>
          <p className="pc-hero-sub">{sub}</p>
          <div className="pc-chip-row">{chips}</div>
        </div>
        <div className="bc-hero-visual">{visual}</div>
      </div>
    </header>
  );
}

export function Objectives({ items }) {
  return (
    <div className="pc-obj-grid">
      {items.map((o, i) => (
        <div className="pc-obj" key={o}><span className="pc-obj-num">{String(i + 1).padStart(2, "0")}</span><p>{o}</p></div>
      ))}
    </div>
  );
}

export function Activity({ n, title, done, children }) {
  return (
    <div className={`bc-activity${done ? " done" : ""}`}>
      <div className="bc-activity-head">
        <span className="bc-activity-tag">Activity {n}</span>
        <h3>{title}</h3>
        {done && <span className="bc-done">✓ Mission complete</span>}
      </div>
      {children}
    </div>
  );
}

export function Worked({ q, steps, answer }) {
  return (
    <div className="bc-worked">
      <div className="bc-wq">{q}</div>
      {steps.map((s, i) => <div className="bc-wstep" style={{ "--i": i }} key={s}>{s}</div>)}
      <div className="bc-wans" style={{ "--i": steps.length }}>{answer}</div>
    </div>
  );
}

export function Beyond({ onViewBeyond, topic }) {
  if (!onViewBeyond) return null;
  return (
    <div className="hy-beyond-card">
      <div className="hy-beyond-icon">🧭</div>
      <div className="hy-beyond-body">
        <h3>Beyond the Bond</h3>
        <p>See the full roadmap after Class 12 — courses, entrance exams, jobs in India and abroad, industries and skills linked to {topic}. Every figure carries a verification tag.</p>
        <button className="pc-btn" onClick={onViewBeyond}>Explore careers <ArrowRight size={18} /></button>
      </div>
    </div>
  );
}
