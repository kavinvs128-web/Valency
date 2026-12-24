import { useState, useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, RotateCcw, CheckCircle, XCircle, ChevronRight } from "lucide-react";
import { midQuizData, fullQuizData, tfItems, flashcards, ISOTOPES } from "../../data/hydrogenData.js";

/* ---------- mini quiz ---------- */

export function MiniQuiz({ data = midQuizData }) {
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const finished = currentQ >= data.length;
  const item = !finished ? data[currentQ] : null;

  const handleSelect = (i) => {
    if (answered) return;
    setSelected(i);
    setAnswered(true);
    if (i === item.correct) setScore((s) => s + 1);
  };
  const handleNext = () => { setCurrentQ((q) => q + 1); setSelected(null); setAnswered(false); };
  const handleRetry = () => { setCurrentQ(0); setScore(0); setSelected(null); setAnswered(false); };

  return (
    <div className="pc-quiz-box">
      <div className="pc-quiz-progress">
        {data.map((_, i) => (
          <div key={i} className={`pc-qdot${i < currentQ ? " done" : i === currentQ ? " current" : ""}`} />
        ))}
      </div>
      {!finished ? (
        <div>
          <div className="pc-quiz-q">Q{currentQ + 1}. {item.q}</div>
          <div className="pc-quiz-options">
            {item.options.map((opt, i) => {
              let cls = "pc-quiz-opt";
              if (answered && i === item.correct) cls += " correct";
              else if (answered && i === selected) cls += " wrong";
              return <button key={i} className={cls} disabled={answered} onClick={() => handleSelect(i)}>{opt}</button>;
            })}
          </div>
          {answered && <div className="pc-quiz-feedback">{item.explain}</div>}
          {answered && (
            <button className="pc-quiz-next" onClick={handleNext}>
              Next <ChevronRight size={14} style={{ verticalAlign: "-2px" }} />
            </button>
          )}
        </div>
      ) : (
        <div className="pc-quiz-score">
          <div className="pc-big">{score}/{data.length}</div>
          <p style={{ margin: "10px 0 18px" }}>Nice work. Review any you missed above, or retry the deck.</p>
          <button className="pc-btn" onClick={handleRetry}><RotateCcw size={15} /> Retry quiz</button>
        </div>
      )}
    </div>
  );
}

/* ---------- true / false ---------- */

export function TrueFalse({ items = tfItems }) {
  const [ans, setAns] = useState({});
  const answered = Object.keys(ans).length;
  const score = items.filter((t, i) => ans[i] === t.a).length;
  return (
    <>
      <div className="pc-tf">
        {items.map((t, i) => {
          const a = ans[i];
          const has = a !== undefined;
          return (
            <div key={t.q} className={`pc-tf-item${has ? (a === t.a ? " right" : " wrong") : ""}`}>
              <div className="pc-tf-q"><b style={{ color: "var(--pu)", fontFamily: "'JetBrains Mono', monospace" }}>{i + 1}.</b> {t.q}</div>
              <div className="pc-tf-btns">
                {[true, false].map((v) => (
                  <button key={String(v)} className={`pc-chipbtn${has && a === v ? " active" : ""}`} disabled={has} onClick={() => setAns((s) => ({ ...s, [i]: v }))}>
                    {v ? "True" : "False"}
                  </button>
                ))}
              </div>
              {has && (
                <div className="pc-tf-fb">
                  <b className={a === t.a ? "r" : "w"}>{a === t.a ? "Correct." : `Not quite — it is ${t.a ? "True" : "False"}.`}</b> {t.why}
                </div>
              )}
            </div>
          );
        })}
      </div>
      {answered === items.length && (
        <p className="pc-note" style={{ fontSize: 20 }}>
          Score: <b style={{ color: "var(--gr)" }}>{score}/{items.length}</b>{" "}
          <button className="pc-show-ans" onClick={() => setAns({})}>reset</button>
        </p>
      )}
    </>
  );
}

/* ---------- flashcards ---------- */

export function Flashcards({ cards = flashcards }) {
  const [i, setI] = useState(0);
  const [flip, setFlip] = useState(false);
  const go = (d) => { setFlip(false); setI((x) => (x + d + cards.length) % cards.length); };
  const [q, a] = cards[i];
  return (
    <div className="pc-flash-wrap">
      <div className={`pc-flash${flip ? " flip" : ""}`} onClick={() => setFlip((f) => !f)} role="button" tabIndex={0}
        onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setFlip((f) => !f); } }}>
        <div className="pc-flash-in" style={{ minHeight: 240 }}>
          <div className="pc-flash-face"><div className="k">Question · click to flip</div><div className="t">{q}</div></div>
          <div className="pc-flash-face back"><div className="k">Answer</div><div className="t">{a}</div></div>
        </div>
      </div>
      <div className="pc-flash-bar">
        <button className="pc-btn ghost" onClick={() => go(-1)}><ArrowLeft size={16} /> Prev</button>
        <button className="pc-btn" onClick={() => go(1)}>Next <ArrowRight size={16} /></button>
        <span className="cnt">{i + 1} / {cards.length}</span>
      </div>
    </div>
  );
}

/* ---------- student activity: isotope table + label the diagram ---------- */

export function IsotopeActivity() {
  const [vals, setVals] = useState({});
  const [checked, setChecked] = useState(false);
  const set = (k, v) => { setChecked(false); setVals((s) => ({ ...s, [k]: v })); };
  const ok = (name, field) => String(vals[`${name}-${field}`] ?? "").trim() === String(ISOTOPES.find((i) => i.name === name)[field === "n" ? "n" : "mass"]);
  const allRight = ISOTOPES.every((i) => ok(i.name, "n") && ok(i.name, "m"));
  return (
    <div className="pc-panel">
      <p className="pc-note" style={{ marginTop: 0 }}>Every hydrogen atom has <b>1 proton</b>. Fill in the neutrons and the mass number for each isotope.</p>
      <div className="pc-table-wrap">
        <table className="hy-act-table">
          <thead><tr><th>Isotope</th><th>Protons</th><th>Neutrons</th><th>Mass number</th></tr></thead>
          <tbody>
            {ISOTOPES.map((iso) => (
              <tr key={iso.name}>
                <td><b>{iso.name}</b></td>
                <td className="pc-mono">1</td>
                {[["n", "n"], ["m", "m"]].map(([f]) => (
                  <td key={f}>
                    <input
                      className={`hy-inp${checked ? (ok(iso.name, f) ? " ok" : " bad") : ""}`}
                      inputMode="numeric" maxLength={1}
                      value={vals[`${iso.name}-${f}`] ?? ""}
                      onChange={(e) => set(`${iso.name}-${f}`, e.target.value.replace(/\D/g, ""))}
                      aria-label={`${iso.name} ${f === "n" ? "neutrons" : "mass number"}`}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="pc-row">
        <button className="pc-btn" onClick={() => setChecked(true)}>Check my answers</button>
        <button className="pc-btn ghost" onClick={() => { setVals({}); setChecked(false); }}><RotateCcw size={16} /> Clear</button>
        {checked && (allRight
          ? <span style={{ color: "var(--gr)", fontWeight: 700 }}>All correct! Neutrons = mass number − 1.</span>
          : <span style={{ color: "var(--or)" }}>Hint: neutrons = mass number − protons. Protium has none.</span>)}
      </div>
    </div>
  );
}

const LABELS = [
  { k: "A", opts: ["Oxygen atom (δ−)", "Hydrogen atom (δ+)", "Hydrogen bond"], right: 0 },
  { k: "B", opts: ["Oxygen atom (δ−)", "Hydrogen atom (δ+)", "Hydrogen bond"], right: 1 },
  { k: "C", opts: ["Oxygen atom (δ−)", "Hydrogen atom (δ+)", "Hydrogen bond"], right: 2 },
];

export function LabelWater() {
  const [pick, setPick] = useState({});
  const [checked, setChecked] = useState(false);
  const right = LABELS.every((l) => pick[l.k] === l.right);
  return (
    <div className="pc-panel">
      <div className="hy-cols">
        <svg viewBox="0 0 330 230" className="hy-water-svg" aria-hidden="true">
          <line x1="90" y1="70" x2="52" y2="112" stroke="#cbd5e1" strokeWidth="5" />
          <line x1="90" y1="70" x2="136" y2="106" stroke="#cbd5e1" strokeWidth="5" />
          <circle cx="90" cy="70" r="24" fill="#ef4444" />
          <circle cx="52" cy="112" r="14" fill="#7dd3fc" /><circle cx="136" cy="106" r="14" fill="#7dd3fc" />
          <line x1="236" y1="150" x2="282" y2="112" stroke="#cbd5e1" strokeWidth="5" />
          <line x1="236" y1="150" x2="282" y2="192" stroke="#cbd5e1" strokeWidth="5" />
          <circle cx="236" cy="150" r="24" fill="#ef4444" />
          <circle cx="282" cy="112" r="14" fill="#7dd3fc" /><circle cx="282" cy="192" r="14" fill="#7dd3fc" />
          <line x1="136" y1="106" x2="214" y2="144" className="hy-hb" strokeWidth="3" />
          {[["A", 90, 70], ["B", 52, 112], ["C", 176, 112]].map(([k, x, y]) => (
            <g key={k}><circle cx={x} cy={y - (k === "C" ? 14 : 0)} r="11" fill="#facc15" /><text x={x} y={y + 4 - (k === "C" ? 14 : 0)} textAnchor="middle" fontSize="14" fontWeight="800" fill="#1c1917">{k}</text></g>
          ))}
        </svg>
        <div>
          {LABELS.map((l) => (
            <div className="pc-ctl-row" key={l.k}>
              <span className="pc-ctl-label" style={{ minWidth: 40 }}>{l.k}</span>
              <select className={`hy-sel${checked ? (pick[l.k] === l.right ? " ok" : " bad") : ""}`} value={pick[l.k] ?? ""}
                onChange={(e) => { setChecked(false); setPick((s) => ({ ...s, [l.k]: e.target.value === "" ? undefined : Number(e.target.value) })); }}>
                <option value="">Choose…</option>
                {l.opts.map((o, i) => <option key={o} value={i}>{o}</option>)}
              </select>
            </div>
          ))}
          <div className="pc-row">
            <button className="pc-btn" onClick={() => setChecked(true)}>Check labels</button>
            {checked && (right ? <span style={{ color: "var(--gr)", fontWeight: 700 }}>Well done — two water molecules joined by a hydrogen bond.</span> : <span style={{ color: "var(--or)" }}>Not quite. The dashed line is the bond between molecules.</span>)}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- the full-page quiz ---------- */

export function QuizPage({
  onBack,
  darkMode = true,
  questions = fullQuizData,
  title = "Hydrogen",
  icon = "🧪",
  rootClass = "hy-root",
  minutes = 6,
  passMsg = "You passed the Hydrogen quiz — isotopes, hydrides, water and hydrogen bonding are in good shape.",
  failMsg = "Not quite — revisit the isotopes, the types of water hardness and hydrogen bonding, then try again.",
}) {
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [userAnswers, setUserAnswers] = useState([]);
  const [done, setDone] = useState(false);
  const [timeLeft, setTimeLeft] = useState(minutes * 60);
  const doneRef = useRef(false);

  useEffect(() => { doneRef.current = done; }, [done]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (doneRef.current) { clearInterval(interval); return; }
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setTimeout(() => setDone(true), 0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const item = !done ? questions[currentQ] : null;
  const labels = ["A", "B", "C", "D"];
  const pct = Math.round((score / questions.length) * 100);
  const passed = pct >= 60;
  const mins = String(Math.floor(timeLeft / 60)).padStart(2, "0");
  const secs = String(timeLeft % 60).padStart(2, "0");

  const handleSelect = (i) => {
    if (answered) return;
    setSelected(i);
    setAnswered(true);
    if (i === item.correct) setScore((s) => s + 1);
    setUserAnswers((prev) => [...prev, { chosen: i, correct: i === item.correct }]);
  };
  const handleNext = () => {
    if (currentQ + 1 >= questions.length) { setDone(true); return; }
    setCurrentQ((q) => q + 1); setSelected(null); setAnswered(false);
  };
  const handleRetry = () => {
    setCurrentQ(0); setSelected(null); setAnswered(false);
    setScore(0); setUserAnswers([]); setDone(false); setTimeLeft(minutes * 60);
  };

  return (
    <div className={darkMode ? `pc-root ${rootClass}` : `pc-root ${rootClass} light`}>
      <div className="pc-topbar">
        <div className="pc-top-left">
          <button className="pc-back-btn" onClick={onBack}><ArrowLeft size={16} /> Back to lesson</button>
        </div>
        <div className="pc-page-pill"><span>{icon}</span><span>{title} — Quiz</span></div>
        {!done && <div className="pc-timer">⏱ {mins}:{secs}</div>}
      </div>
      <div className="pc-progress-rail">
        <div className="pc-progress-fill" style={{ width: done ? "100%" : `${(currentQ / questions.length) * 100}%` }} />
      </div>
      <div className="pc-qp-wrap">
        {!done ? (
          <div className="pc-qp-card">
            <div className="pc-qp-meta">
              <span className="pc-qp-counter">Question {currentQ + 1} of {questions.length}</span>
              <span className="pc-qp-chapter">{item.chapter}</span>
            </div>
            <div className="pc-qp-dots">
              {questions.map((_, i) => (
                <div key={i} className={`pc-qp-dot${i < currentQ ? " done" : i === currentQ ? " current" : ""}`} />
              ))}
            </div>
            <div className="pc-qp-question">{item.q}</div>
            <div className="pc-qp-options">
              {item.options.map((opt, i) => {
                let cls = "pc-qp-opt";
                if (answered && i === item.correct) cls += " correct";
                else if (answered && i === selected) cls += " wrong";
                return (
                  <button key={i} className={cls} disabled={answered} onClick={() => handleSelect(i)}>
                    <span className="pc-qp-opt-label">{labels[i]}</span>
                    <span className="pc-qp-opt-text">{opt}</span>
                    {answered && i === item.correct && <CheckCircle size={18} className="pc-qp-icon correct" />}
                    {answered && i === selected && i !== item.correct && <XCircle size={18} className="pc-qp-icon wrong" />}
                  </button>
                );
              })}
            </div>
            {answered && (
              <div className={`pc-qp-feedback ${selected === item.correct ? "correct" : "wrong"}`}>
                <strong>{selected === item.correct ? "Correct!" : "Not quite."}</strong> {item.explain}
              </div>
            )}
            {answered && (
              <div className="pc-qp-next-row">
                <button className="pc-qp-next-btn" onClick={handleNext}>
                  {currentQ + 1 >= questions.length ? "See results" : "Next question"} <ArrowRight size={16} />
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="pc-qp-card">
            <div className="pc-qp-result-top">
              <div className={`pc-qp-trophy ${passed ? "pass" : "fail"}`}>{passed ? "🏆" : "📚"}</div>
              <div>
                <div className="pc-qp-pct">{pct}%</div>
                <div className="pc-qp-sub">{score} out of {questions.length} correct</div>
              </div>
            </div>
            <hr className="pc-qp-divider" />
            <p className="pc-qp-msg">
              {passed ? passMsg : failMsg}
            </p>
            <div className="pc-qp-breakdown">
              {questions.map((q, i) => (
                <div key={i} className="pc-qp-breakdown-row">
                  {userAnswers[i]?.correct
                    ? <CheckCircle size={18} className="pc-qp-icon correct" />
                    : <XCircle size={18} className="pc-qp-icon wrong" />}
                  <span>Q{i + 1}: {q.chapter}</span>
                </div>
              ))}
            </div>
            <div className="pc-qp-actions">
              <button className="pc-qp-next-btn" onClick={handleRetry}><RotateCcw size={16} /> Retry quiz</button>
              <button className="pc-back-btn" onClick={onBack}><ArrowLeft size={16} /> Back to lesson</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
