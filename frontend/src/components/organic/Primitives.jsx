import { useState, useCallback } from "react";
import { useOrg } from "./ctx.js";
import LessonPlayer from "../LessonPlayer";

// ---------- the guide character: a carbon atom with four little hands ----------
export function Carbo({ mood = "happy", size = 64 }) {
  const mouth = mood === "think" ? "M 24 41 Q 32 38 40 41" : mood === "wow" ? "M 27 39 Q 32 47 37 39 Z" : "M 23 38 Q 32 48 41 38";
  return (
    <svg className="og-carbo" width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <g stroke="var(--lime)" strokeWidth="4" strokeLinecap="round">
        <line x1="32" y1="8" x2="32" y2="2" /><line x1="32" y1="56" x2="32" y2="62" />
        <line x1="8" y1="32" x2="2" y2="32" /><line x1="56" y1="32" x2="62" y2="32" />
      </g>
      <circle cx="32" cy="32" r="24" fill="var(--lime)" />
      <circle cx="24" cy="27" r="3.4" fill="#0c1311" /><circle cx="40" cy="27" r="3.4" fill="#0c1311" />
      <circle cx="25" cy="26" r="1.1" fill="#fff" /><circle cx="41" cy="26" r="1.1" fill="#fff" />
      <path d={mouth} fill={mood === "wow" ? "#0c1311" : "none"} stroke="#0c1311" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

export function Tip({ children, mood }) {
  return (
    <div className="og-tip">
      <Carbo mood={mood} size={58} />
      <div className="og-tip-bubble">{children}</div>
    </div>
  );
}

export function Callout({ tone = "lime", title, children }) {
  return (
    <div className={`og-callout ${tone}`}>
      {title && <div className="og-callout-title">{title}</div>}
      <div>{children}</div>
    </div>
  );
}

// ---------- segmented buttons ----------
export function Seg({ items, value, onChange, small }) {
  return (
    <div className={`og-seg${small ? " small" : ""}`} role="tablist">
      {items.map((it) => {
        const v = typeof it === "string" ? it : it.v;
        const l = typeof it === "string" ? it : it.l;
        return <button key={v} role="tab" aria-selected={value === v} className={value === v ? "on" : ""} onClick={() => onChange(v)}>{l}</button>;
      })}
    </div>
  );
}

// ---------- tap to flip ----------
export function FlipCard({ front, back, tone = "lime" }) {
  const [f, setF] = useState(false);
  return (
    <button className={`og-flip ${tone}${f ? " flipped" : ""}`} onClick={() => setF((v) => !v)} aria-pressed={f}>
      <span className="og-flip-in">
        <span className="og-flip-face front">{front}</span>
        <span className="og-flip-face back">{back}</span>
      </span>
    </button>
  );
}

// ---------- reveal a hidden answer ----------
export function Reveal({ label = "Show the answer", children }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="og-reveal">
      <button className="og-btn ghost small" onClick={() => setOpen((v) => !v)}>{open ? "Hide" : label}</button>
      {open && <div className="og-reveal-body">{children}</div>}
    </div>
  );
}

// ---------- a video that shows a friendly placeholder until the file exists ----------
export function OrgVideo({ title, desc, file }) {
  const [missing, setMissing] = useState(false);
  const ref = useCallback((el) => { if (el && el.error) setMissing(true); }, []);
  return (
    <div className="og-video">
      <div className="og-video-tag">🎬 WATCH</div>
      <h3>{title}</h3>
      <p>{desc}</p>
      {missing ? (
        <div className="og-video-missing"><span className="big">🎬</span><b>Video coming soon</b><span>public/Videos/{file}</span></div>
      ) : (
        <LessonPlayer file={file} title={title} className="og-video-el" videoRef={ref} onError={() => setMissing(true)} />
      )}
    </div>
  );
}

// ---------- a picture that stays invisible until the file exists ----------
export function OrgFigure({ file, alt, caption, dir = "organic" }) {
  const [ok, setOk] = useState(true);
  const ref = useCallback((el) => { if (el && el.complete && el.naturalWidth === 0) setOk(false); }, []);
  if (!ok) return null;
  return (
    <figure className="og-figure">
      <img ref={ref} src={`/images/${dir}/${file}`} alt={alt} loading="lazy" onError={() => setOk(false)} />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

// ---------- the 3-question level check that ends every station ----------
export function CheckQuiz({ questions, stationId, onDone }) {
  const { award } = useOrg();
  const [i, setI] = useState(0);
  const [sel, setSel] = useState(null);
  const [score, setScore] = useState(0);
  const [fin, setFin] = useState(false);
  const q = questions[i];

  const choose = (k) => {
    if (sel !== null) return;
    setSel(k);
    if (k === q.correct) { setScore((s) => s + 1); award(`${stationId}.chk${i}`, 10); }
  };
  const next = () => {
    if (i + 1 >= questions.length) { setFin(true); onDone(score); return; }
    setI(i + 1); setSel(null);
  };
  const again = () => { setI(0); setSel(null); setScore(0); setFin(false); };

  if (fin) {
    const stars = score === questions.length ? 3 : score >= questions.length - 1 ? 2 : score >= 1 ? 1 : 0;
    return (
      <div className="og-check-done">
        <div className="og-stars big">{[1, 2, 3].map((s) => <span key={s} className={s <= stars ? "on" : ""}>★</span>)}</div>
        <h3>{stars === 3 ? "Perfect round!" : stars === 2 ? "Nearly perfect!" : stars === 1 ? "Good start" : "Let's try again"}</h3>
        <p>You answered {score} of {questions.length} correctly.</p>
        <Tip mood={stars === 3 ? "wow" : "happy"}>{stars === 3 ? "Badge earned. That is how it is done." : "Go back to the labs and play a little longer, then come back for the third star."}</Tip>
        <button className="og-btn ghost" onClick={again}>Try the check again</button>
      </div>
    );
  }
  return (
    <div className="og-check">
      <div className="og-check-count">Question {i + 1} of {questions.length}</div>
      <h3 className="og-check-q">{q.q}</h3>
      <div className="og-opts">
        {q.options.map((o, k) => (
          <button key={o} className={`og-opt${sel !== null ? (k === q.correct ? " right" : k === sel ? " wrong" : " dim") : ""}`} onClick={() => choose(k)}>
            <span className="og-opt-key">{"ABCD"[k]}</span>{o}
          </button>
        ))}
      </div>
      {sel !== null && (
        <div className={`og-feedback ${sel === q.correct ? "ok" : "no"}`}>
          <b>{sel === q.correct ? "Yes! " : "Not quite. "}</b>{q.explain}
          <div><button className="og-btn" onClick={next}>{i + 1 >= questions.length ? "See my stars" : "Next question"}</button></div>
        </div>
      )}
    </div>
  );
}

export const Stars = ({ n = 0 }) => (
  <span className="og-stars">{[1, 2, 3].map((s) => <span key={s} className={s <= n ? "on" : ""}>★</span>)}</span>
);

// a small coloured chip with a label
export const Chip = ({ tone = "lime", children }) => <span className={`og-chip ${tone}`}>{children}</span>;
