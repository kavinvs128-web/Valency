import { useState } from "react";
import { RotateCcw, Zap, ChevronRight } from "lucide-react";
import { RECIPES, METHOD_STEPS, METHOD_SAMPLES, fractionRows, empiricalPresets, MISTAKE_CASES } from "../../data/formulaData.js";

const COLORS = { C: "#94a3b8", H: "#e2e8f0", O: "#f87171" };

/* ---------- hero: one glucose made of six CH2O units ---------- */

export function FormulaHero() {
  return (
    <svg viewBox="0 0 400 400" role="img" aria-label="Glucose is six CH2O units">
      <circle cx="200" cy="200" r="140" className="bc-ring" />
      <g className="bc-spin">
        {Array.from({ length: 6 }, (_, i) => {
          const a = (i * Math.PI) / 3;
          const x = 200 + Math.cos(a) * 140;
          const y = 200 + Math.sin(a) * 140;
          return (
            <g key={i} className="bc-unit" style={{ "--bx": `${Math.cos(a) * 16}px`, "--by": `${Math.sin(a) * 16}px`, "--i": i }}>
              <circle cx={x} cy={y} r="38" fill="var(--card)" stroke="var(--cy)" strokeWidth="3" />
              <g className="bc-unspin" style={{ transformOrigin: `${x}px ${y}px` }}>
                <text x={x} y={y + 7} textAnchor="middle" className="bc-svg-note" fill="var(--tx)">CH₂O</text>
              </g>
            </g>
          );
        })}
      </g>
      <text x="200" y="196" textAnchor="middle" className="bc-svg-big" style={{ fill: "var(--or)" }}>C₆H₁₂O₆</text>
      <text x="200" y="232" textAnchor="middle" className="bc-svg-note" fill="var(--mut)">= 6 × CH₂O</text>
    </svg>
  );
}

/* ---------- group a molecule into identical units ---------- */

export function RecipeSimplifier({ onDone }) {
  const [id, setId] = useState("glu");
  const [grouped, setGrouped] = useState(false);
  const [seen, setSeen] = useState([]);
  const r = RECIPES.find((x) => x.id === id);

  const run = () => {
    if (grouped) { setGrouped(false); return; }
    setGrouped(true);
    if (!seen.includes(id)) {
      const all = [...seen, id];
      setSeen(all);
      if (all.length === RECIPES.length) onDone?.();
    }
  };

  return (
    <div className="pc-panel bc-center">
      <div className="pc-ctl-chips bc-mid">
        {RECIPES.map((x) => (
          <button key={x.id} className={`pc-chipbtn${id === x.id ? " active" : ""}`} onClick={() => { setId(x.id); setGrouped(false); }}>
            {x.name}{seen.includes(x.id) ? " ✓" : ""}
          </button>
        ))}
      </div>
      <p className="bc-eq big">{r.f}</p>
      <div className={`bc-groups${grouped ? " on" : ""}`} key={id}>
        {Array.from({ length: r.n }, (_, g) => (
          <div className="bc-group" style={{ "--i": g }} key={g}>
            {r.unit.flatMap(([el, count]) => Array.from({ length: count }, (__, k) => (
              <span key={`${el}${k}`} className="bc-bead" style={{ "--c": COLORS[el] }}>{el}</span>
            )))}
          </div>
        ))}
      </div>
      <button className="pc-btn" onClick={run}>
        {grouped ? <><RotateCcw size={18} /> Mix again</> : <><Zap size={18} /> Group into identical units</>}
      </button>
      {grouped && (
        <p className="bc-see">{r.n} unit{r.n > 1 ? "s" : ""} of {r.uf}. Empirical formula = <b>{r.uf}</b>, and n = {r.n}.</p>
      )}
      <p className="bc-dim">Try all five: {seen.length}/{RECIPES.length}</p>
    </div>
  );
}

/* ---------- the golden method, one step at a time ---------- */

export function GoldenLab({ onDone }) {
  const [id, setId] = useState("a");
  const [step, setStep] = useState(1);
  const s = METHOD_SAMPLES.find((x) => x.id === id);
  const biggest = Math.max(...s.rows.map((r) => Number(r.moles)));

  const next = () => {
    setStep(step + 1);
    if (step + 1 === METHOD_STEPS.length) onDone?.();
  };
  const pick = (v) => { setId(v); setStep(1); };
  const show = (from) => (step >= from ? "bc-cell on" : "bc-cell");

  return (
    <div className="pc-panel">
      <div className="pc-ctl-chips">
        {METHOD_SAMPLES.map((x) => (
          <button key={x.id} className={`pc-chipbtn${id === x.id ? " active" : ""}`} onClick={() => pick(x.id)}>{x.label}</button>
        ))}
      </div>
      <div className="bc-dots">
        {METHOD_STEPS.map((t, i) => <span key={t} className={i < step ? "on" : ""}>{i + 1}</span>)}
      </div>
      <p className="bc-q" key={step}>Step {step}: {METHOD_STEPS[step - 1]}</p>
      <div className="pc-table-wrap">
        <table className="pc-table bc-method">
          <thead>
            <tr><th>Element</th><th>%</th><th>Mass (g)</th><th>Atomic mass</th><th>Moles</th><th>÷ {s.smallest}</th><th>Ratio</th></tr>
          </thead>
          <tbody>
            {s.rows.map((r) => (
              <tr key={r.el}>
                <td className="hl">{r.el}</td>
                <td>{r.pct}</td>
                <td><span className={show(2)}>{r.pct}</span></td>
                <td><span className={show(3)}>{r.atomic}</span></td>
                <td>
                  <span className={show(3)}>{r.moles}</span>
                  <span className="bc-bar"><i style={{ width: step >= 3 ? `${(Number(r.moles) / biggest) * 100}%` : 0 }} /></span>
                </td>
                <td><span className={show(4)}>{(Number(r.moles) / Number(s.smallest)).toFixed(2)}</span></td>
                <td className="hl2"><span className={show(5)}>{r.ratio}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {step === METHOD_STEPS.length && <p className="bc-formula-out">Empirical formula = {s.formula}</p>}
      <div className="bc-row">
        {step < METHOD_STEPS.length
          ? <button className="pc-btn" onClick={next}>Next step <ChevronRight size={18} /></button>
          : <button className="pc-btn ghost" onClick={() => setStep(1)}><RotateCcw size={16} /> Start again</button>}
      </div>
    </div>
  );
}

/* ---------- clear the fraction ---------- */

export function FractionLab({ onDone }) {
  const [id, setId] = useState("f1");
  const [mult, setMult] = useState(1);
  const [solved, setSolved] = useState([]);
  const row = fractionRows.find((r) => r.id === id);
  const right = mult === row.multiplyBy;

  const choose = (m) => {
    setMult(m);
    if (m === row.multiplyBy && !solved.includes(id)) {
      const all = [...solved, id];
      setSolved(all);
      if (all.length === fractionRows.length) onDone?.();
    }
  };

  return (
    <div className="pc-panel bc-center">
      <div className="pc-ctl-chips bc-mid">
        {fractionRows.map((r) => (
          <button key={r.id} className={`pc-chipbtn${id === r.id ? " active" : ""}`} onClick={() => { setId(r.id); setMult(1); }}>
            {r.decimal}{solved.includes(r.id) ? " ✓" : ""}
          </button>
        ))}
      </div>
      <p className="bc-q">Ratio {row.example}. What should you multiply by?</p>
      <div className="bc-mid bc-row">
        {[2, 3, 4, 5].map((m) => (
          <button key={m} className={`bc-choice small${mult === m ? (right ? " ok" : " bad") : ""}`} onClick={() => choose(m)}>× {m}</button>
        ))}
      </div>
      <div className="bc-fracs">
        {row.ratio.map((v, i) => {
          const out = v * mult;
          const whole = Math.abs(out - Math.round(out)) < 0.04;
          return (
            <div key={i} className={`bc-frac${mult > 1 ? (whole ? " ok" : " bad") : ""}`}>
              <b key={mult}>{whole ? Math.round(out) : Number(out.toFixed(2))}</b>
              <small>{v} × {mult}</small>
            </div>
          );
        })}
      </div>
      {right && <p className="bc-good">✓ {row.example} × {row.multiplyBy} = {row.whole}</p>}
      {mult > 1 && !right && <p className="bc-warn">That does not give the smallest whole numbers. Try another.</p>}
      <p className="bc-dim">Solved {solved.length}/{fractionRows.length}</p>
    </div>
  );
}

/* ---------- molecular formula builder ---------- */

export function MoleculeBuilder({ onDone }) {
  const [id, setId] = useState("ch2o");
  const [n, setN] = useState(1);
  const [hit, setHit] = useState(false);
  const p = empiricalPresets.find((x) => x.id === id);

  const check = (pid, times) => { if (pid === "ch2o" && times === 6) { setHit(true); onDone?.(); } };

  return (
    <div className="pc-panel">
      <div className="pc-ctl-chips">
        {empiricalPresets.map((x) => (
          <button key={x.id} className={`pc-chipbtn${id === x.id ? " active" : ""}`} onClick={() => { setId(x.id); check(x.id, n); }}>
            {x.label} · mass {x.mass}
          </button>
        ))}
      </div>
      <div className="bc-slider">
        <span>Molecular mass</span>
        <input
          type="range" min={p.mass} max={p.mass * 8} step={p.mass} value={p.mass * n}
          onChange={(e) => { const v = Number(e.target.value) / p.mass; setN(v); check(id, v); }}
        />
        <b>{p.mass * n}</b>
      </div>
      <div className="bc-blocks">
        {Array.from({ length: n }, (_, i) => <span key={`${id}-${i}`} className="bc-block">{p.label}</span>)}
      </div>
      <div className="pc-stat-grid">
        <div className="pc-stat o"><div className="k">n (multiplier)</div><div className="v">{n}</div><div className="s">n = {p.mass * n} ÷ {p.mass}</div></div>
        <div className="pc-stat c">
          <div className="k">Molecular formula</div>
          <div className="v">{p.atoms.map(([el, c]) => <span key={el}>{el}{c * n > 1 && <sub>{c * n}</sub>}</span>)}</div>
          <div className="s">({p.label}) × {n}</div>
        </div>
      </div>
      <p className={hit ? "bc-good" : "bc-q"}>{hit ? "✓ You built glucose, C₆H₁₂O₆." : "Challenge: build glucose (molecular mass 180) from its empirical formula."}</p>
    </div>
  );
}

/* ---------- find the wrong line ---------- */

export function MistakeHunt({ onDone }) {
  const [n, setN] = useState(0);
  const [pick, setPick] = useState(null);
  const c = MISTAKE_CASES[n];
  const found = pick === c.bad;

  const tap = (i) => {
    if (found) return;
    setPick(i);
    if (i === c.bad && n === MISTAKE_CASES.length - 1) onDone?.();
  };
  const next = () => { setN((n + 1) % MISTAKE_CASES.length); setPick(null); };

  return (
    <div className="pc-panel">
      <p className="bc-dim">Solution {n + 1} of {MISTAKE_CASES.length} — tap the line that is wrong.</p>
      <p className="bc-q">{c.q}</p>
      <div className="bc-stack">
        {c.lines.map((l, i) => (
          <button key={l} className={`bc-choice left${pick === i ? (found ? " ok" : " bad") : ""}`} onClick={() => tap(i)}>{l}</button>
        ))}
      </div>
      {pick !== null && !found && <p className="bc-warn">That line is all right, or only follows from the real mistake. Look earlier.</p>}
      {found && (
        <>
          <p className="bc-good">✓ Found it. {c.fix}</p>
          <button className="pc-btn" onClick={next}>{n === MISTAKE_CASES.length - 1 ? "Start over" : "Next solution"}</button>
        </>
      )}
    </div>
  );
}
