import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { EXAMPLES, MATCH_PAIRS, selfChecks, R_SI, L_ATM_TO_J } from "../../data/thermoData.js";

/* ---------- worked examples, one step at a time ---------- */

export function SolvedExamples({ examples = EXAMPLES }) {
  const [i, setI] = useState(0);
  const [shown, setShown] = useState(0);
  const ex = examples[i];
  return (
    <div className="pc-panel">
      <div className="pc-ctl-chips">
        {examples.map((e, k) => <button key={e.law} className={`pc-chipbtn${i === k ? " active" : ""}`} onClick={() => { setI(k); setShown(0); }}>{k + 1}. {e.law}</button>)}
      </div>
      <div className="gs-question">{ex.q}</div>
      <ol className="gs-steps">
        {ex.steps.slice(0, shown).map(([k, v]) => <li key={k} className={k === "Answer" ? "ans" : ""}><b>{k}:</b> {v}</li>)}
      </ol>
      <div className="pc-row">
        {shown < ex.steps.length
          ? <button className="pc-btn" onClick={() => setShown((s) => s + 1)}>{shown === 0 ? "I've tried — show step 1" : "Next step"}</button>
          : <button className="pc-btn ghost" onClick={() => setShown(0)}><RotateCcw size={16} /> Hide the solution</button>}
      </div>
    </div>
  );
}

/* ---------- numerical practice, one set of questions at a time ---------- */

const SET_SIZE = 10;

const rnd = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
const r2 = (x) => Math.round(x * 100) / 100;

const MAKERS = [
  () => { const q = rnd(2, 9) * 100, w = rnd(1, 5) * 100, sign = Math.random() < 0.5 ? 1 : -1; return { law: "First law", q: `A system absorbs ${q} J of heat and ${sign > 0 ? `${w} J of work is done ON it` : `it does ${w} J of work on the surroundings`}. Find ΔU (in J, with sign).`, ans: q + sign * w, unit: "J", hint: "ΔU = q + w. Work done by the system is negative." }; },
  () => { const P = rnd(1, 3), dV = rnd(1, 5); return { law: "PV work", q: `A gas expands by ${dV} L against a constant external pressure of ${P} atm. Find w in joules (1 L atm = 101.325 J). Give the sign.`, ans: r2(-P * dV * L_ATM_TO_J), unit: "J", hint: "w = −P(ext) × ΔV, then × 101.325." }; },
  () => { const m = rnd(5, 20) * 10, dT = rnd(5, 25); return { law: "Heat", q: `How much heat (in J) is needed to warm ${m} g of water by ${dT} K? c = 4.18 J g⁻¹ K⁻¹.`, ans: r2(m * 4.18 * dT), unit: "J", hint: "q = m c ΔT" }; },
  () => { const dH = rnd(2, 8) * 10, dS = rnd(5, 20) * 10, T = rnd(25, 40) * 10; return { law: "Gibbs energy", q: `ΔH = ${dH} kJ mol⁻¹, ΔS = ${dS} J mol⁻¹ K⁻¹, T = ${T} K. Find ΔG in kJ mol⁻¹ (with sign).`, ans: r2(dH - (T * dS) / 1000), unit: "kJ/mol", hint: "ΔG = ΔH − TΔS. Convert ΔS to kJ first." }; },
  () => { const dU = -rnd(5, 20) * 10, dn = rnd(1, 3); return { law: "ΔH and ΔU", q: `ΔU = ${String(dU).replace("-", "−")} kJ mol⁻¹, Δn(g) = ${dn} and T = 300 K. Find ΔH in kJ mol⁻¹ (R = 8.314 J mol⁻¹ K⁻¹).`, ans: r2(dU + (dn * R_SI * 300) / 1000), unit: "kJ/mol", hint: "ΔH = ΔU + Δn(g)RT, with RT in kJ." }; },
  () => { const q = rnd(2, 8) * 5, T = rnd(25, 40) * 10; return { law: "Entropy", q: `A system reversibly absorbs ${q} kJ of heat at ${T} K. Find ΔS in J mol⁻¹ K⁻¹.`, ans: r2((q * 1000) / T), unit: "J/(mol K)", hint: "ΔS = q(rev)/T. Convert kJ to J." }; },
  () => { const cp = rnd(208, 371) / 10; return { law: "Cp − Cv", q: `For an ideal gas C_p = ${cp} J mol⁻¹ K⁻¹. Find C_v in J mol⁻¹ K⁻¹ (R = 8.314).`, ans: r2(cp - R_SI), unit: "J/(mol K)", hint: "C_p − C_v = R" }; },
];

const FIRST = { law: "First law", q: "A system absorbs 400 J of heat and does 150 J of work on the surroundings. Find ΔU (in J, with sign).", ans: 250, unit: "J", hint: "ΔU = q + w. Work done by the system is negative." };

// Uses every kind of problem once before repeating any.
function makeSet(makers, first) {
  const set = first ? [first] : [];
  while (set.length < SET_SIZE) {
    const round = makers.map((make) => ({ order: Math.random(), p: make() })).sort((a, b) => a.order - b.order).map((x) => x.p);
    // The opening question already covered its own topic, so that topic goes last in the first round.
    if (first && set.length === 1) round.sort((a, b) => (a.law === first.law) - (b.law === first.law));
    set.push(...round);
  }
  return set.slice(0, SET_SIZE);
}

export function NumericalArena({ makers = MAKERS, first = FIRST }) {
  const [questions, setQuestions] = useState(() => makeSet(makers, first));
  const [index, setIndex] = useState(0);
  const [marks, setMarks] = useState([]); // marks[i] is true once question i is solved
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [hint, setHint] = useState(false);
  const [streak, setStreak] = useState(0);

  const prob = questions[index];
  const solved = marks.filter(Boolean).length;
  const done = index === SET_SIZE;
  const clear = () => { setText(""); setResult(null); setHint(false); };

  const check = (e) => {
    e.preventDefault();
    if (result === "right" || text.trim() === "") return;
    const val = Number(text.replace("−", "-"));
    const ok = Number.isFinite(val) && Math.abs(val - prob.ans) <= Math.max(Math.abs(prob.ans) * 0.02, prob.tol ?? 0.05);
    setResult(ok ? "right" : "wrong");
    setStreak((s) => (ok ? s + 1 : 0));
    if (ok) setMarks((m) => { const n = [...m]; n[index] = true; return n; });
  };
  const next = () => {
    if (result !== "right") setStreak(0);
    setIndex((i) => i + 1);
    clear();
  };
  const restart = () => {
    setQuestions(makeSet(makers));
    setIndex(0); setMarks([]); setStreak(0);
    clear();
  };

  const bar = (
    <div className="gs-dots" aria-hidden="true">
      {questions.map((_, i) => <span key={i} className={marks[i] ? "done" : i < index ? "missed" : i === index ? "now" : ""} />)}
    </div>
  );

  if (done) {
    return (
      <div className="pc-panel gs-arena">
        <div className="gs-score"><span>🏁 Set complete</span></div>
        {bar}
        <div className="gs-question">You solved {solved} of {SET_SIZE} questions.</div>
        <p className="pc-note">{solved === SET_SIZE ? "Full marks. Brilliant!" : "Start a new set, with new numbers, and try to beat your score."}</p>
        <button className="pc-btn" type="button" onClick={restart}><RotateCcw size={16} /> Start a new set</button>
      </div>
    );
  }

  return (
    <div className="pc-panel gs-arena">
      <div className="gs-score"><span>📝 Question {index + 1} of {SET_SIZE}</span><span>✅ {solved} solved</span><span>🔥 {streak} in a row</span><span className="law">{prob.law}</span></div>
      {bar}
      <div className="gs-question">{prob.q}</div>
      <form className="pc-row" onSubmit={check}>
        <input className={`hy-inp gs-inp${result === "right" ? " ok" : result === "wrong" ? " bad" : ""}`} inputMode="decimal" value={text} onChange={(e) => { setText(e.target.value); if (result === "wrong") setResult(null); }} aria-label="Your answer" />
        <span className="gs-unit">{prob.unit}</span>
        <button className="pc-btn" type="submit">Check</button>
        <button className="pc-btn ghost" type="button" onClick={() => setHint(true)}>💡 Hint</button>
        <button className="pc-btn ghost" type="button" onClick={next}>{index === SET_SIZE - 1 ? "See my score" : result === "right" ? "Next question" : "Skip question"}</button>
      </form>
      {hint && <div className="hy-eqline al-pop">{prob.hint}</div>}
      {result === "right" && <p className="pc-note al-pop" style={{ color: "var(--gr)" }}>Correct! {index === SET_SIZE - 1 ? "That was the last question." : "Go to the next question and keep the streak going."}</p>}
      {result === "wrong" && <p className="pc-note al-pop" style={{ color: "var(--or)" }}>Not yet — check the sign and the units (answers within 2% are accepted).</p>}
    </div>
  );
}

/* ---------- match quantity and formula ---------- */

const ORDER = [3, 6, 0, 5, 2, 7, 1, 4];

export function FormulaMatch({ pairs = MATCH_PAIRS }) {
  const [left, setLeft] = useState(null);
  const [done, setDone] = useState(() => new Set());
  const [miss, setMiss] = useState(null);
  const tapRight = (i) => {
    if (left === null || done.has(i)) return;
    if (left === i) { setDone((s) => new Set(s).add(i)); setLeft(null); setMiss(null); }
    else setMiss(i);
  };
  return (
    <div className="pc-panel">
      <p className="pc-note" style={{ marginTop: 0 }}>Tap a quantity, then tap its formula. {done.size}/{pairs.length} matched.</p>
      <div className="gs-match">
        <div>
          {pairs.map(([law], i) => (
            <button key={law} className={`gs-match-btn${done.has(i) ? " done" : left === i ? " on" : ""}`} disabled={done.has(i)} onClick={() => { setLeft(i); setMiss(null); }}>{law}</button>
          ))}
        </div>
        <div>
          {ORDER.map((i) => (
            <button key={i} className={`gs-match-btn mono${done.has(i) ? " done" : miss === i ? " miss" : ""}`} disabled={done.has(i)} onClick={() => tapRight(i)}>{pairs[i][1]}</button>
          ))}
        </div>
      </div>
      {done.size === pairs.length && <p className="pc-note al-pop" style={{ color: "var(--gr)" }}>All eight matched!</p>}
      <button className="pc-btn ghost" onClick={() => { setDone(new Set()); setLeft(null); setMiss(null); }}><RotateCcw size={16} /> Reset</button>
    </div>
  );
}

/* ---------- self-evaluation checklist ---------- */

export function SelfCheck({ items = selfChecks }) {
  const [ticked, setTicked] = useState(() => new Set());
  const flip = (i) => setTicked((s) => { const n = new Set(s); if (n.has(i)) n.delete(i); else n.add(i); return n; });
  const pct = Math.round((ticked.size / items.length) * 100);
  return (
    <div className="pc-panel">
      <div className="gs-hbar">
        <span>Ready</span>
        <div><i style={{ width: `${pct}%`, background: "#4ade80" }} /></div>
        <b>{pct}%</b>
      </div>
      {items.map((c, i) => (
        <label className={`gs-check${ticked.has(i) ? " on" : ""}`} key={c}>
          <input type="checkbox" checked={ticked.has(i)} onChange={() => flip(i)} /> {c}
        </label>
      ))}
      {pct === 100 && <p className="pc-note al-pop" style={{ color: "var(--gr)" }}>You are ready for the quiz!</p>}
    </div>
  );
}
