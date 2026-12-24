import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { Slider, Graph } from "./LawWidgets.jsx";
import { R_ATM, VDW, CO2_VP, vdwP, EXAMPLES, MATCH_PAIRS, selfChecks } from "../../data/gaseousData.js";

/* ---------- compressibility graph ---------- */

// Z against P for one mole, traced by walking the molar volume downwards.
function zCurve(T, a, b) {
  const pts = [[0, 1]];
  for (let i = 0; i <= 260; i++) {
    const V = 60 * Math.pow((b * 1.4) / 60, i / 260);
    const P = vdwP(V, T, a, b);
    if (P > 400) break;
    if (P > 0) pts.push([P, (P * V) / (R_ATM * T)]);
  }
  return pts;
}

export function ZGraph() {
  const [on, setOn] = useState(() => new Set(["H2", "N2", "CO2"]));
  const [T, setT] = useState(320);
  const toggle = (id) => setOn((s) => { const n = new Set(s); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  return (
    <div className="pc-panel">
      <div className="pc-ctl-chips">
        {VDW.map((g) => <button key={g.id} className={`pc-chipbtn${on.has(g.id) ? " active" : ""}`} onClick={() => toggle(g.id)} style={{ borderColor: g.c }}><i className="gs-swatch" style={{ background: g.c }} />{g.f}</button>)}
      </div>
      <Slider label="Temperature" value={T} min={320} max={600} step={20} unit="K" tone="#fb923c" onChange={setT} />
      <div className="gs-wide-graph">
        <Graph xMax={400} yMin={0.2} yMax={1.8} xTicks={4} yTicks={8} xLabel="Pressure (atm)" yLabel="Z = PV/nRT"
          curves={[{ pts: [[0, 1], [400, 1]], color: "#facc15", dash: "8 6" }, ...VDW.filter((g) => on.has(g.id)).map((g) => ({ pts: zCurve(T, g.a, g.b), color: g.c }))]} />
      </div>
      <div className="gs-zkey">
        <span><b style={{ color: "#facc15" }}>Z = 1</b> ideal gas</span>
        <span><b>Z &lt; 1</b> attractions win — easier to compress</span>
        <span><b>Z &gt; 1</b> molecular size wins — harder to compress</span>
      </div>
      <p className="pc-note">Curves are calculated from the van der Waals equation, which is itself a model; measured values differ somewhat. <span className="hy-extra">extra</span></p>
    </div>
  );
}

/* ---------- switch van der Waals corrections on and off ---------- */

export function VdwExplorer() {
  const [V, setV] = useState(0.5);
  const [useA, setUseA] = useState(true);
  const [useB, setUseB] = useState(true);
  const g = VDW[3]; // CO2
  const T = 320;
  const ideal = (R_ATM * T) / V;
  const real = vdwP(V, T, useA ? g.a : 0, useB ? g.b : 0);
  const top = Math.max(ideal, real);
  return (
    <div className="pc-panel">
      <p className="pc-note" style={{ marginTop: 0 }}>1 mol of CO₂ at 320 K. Switch each correction on and off and watch the pressure.</p>
      <div className="pc-ctl-chips">
        <button className={`pc-chipbtn${useA ? " active" : ""}`} onClick={() => setUseA((v) => !v)} aria-pressed={useA}>🧲 a — attractions {useA ? "ON" : "OFF"}</button>
        <button className={`pc-chipbtn${useB ? " active" : ""}`} onClick={() => setUseB((v) => !v)} aria-pressed={useB}>⚫ b — molecular volume {useB ? "ON" : "OFF"}</button>
      </div>
      <Slider label="Volume of the container" value={V} min={0.2} max={5} step={0.1} unit="L" onChange={setV} />
      {[["Ideal gas", ideal, "#facc15"], ["With corrections", real, "#4ade80"]].map(([k, v, c]) => (
        <div className="gs-hbar" key={k}>
          <span>{k}</span>
          <div><i style={{ width: `${(v / top) * 100}%`, background: c }} /></div>
          <b>{v.toFixed(1)} atm</b>
        </div>
      ))}
      <div className="hy-eqline">(P + an²/V²)(V − nb) = nRT</div>
      <p className="pc-note">Attractions pull molecules back from the wall and <b>lower</b> the pressure. Their own size leaves less free room and <b>raises</b> it. In a large volume both barely matter.</p>
    </div>
  );
}

/* ---------- liquefy carbon dioxide ---------- */

function satPressure(t) {
  if (t > 31.1) return null;
  for (let i = 1; i < CO2_VP.length; i++) {
    const [t0, p0] = CO2_VP[i - 1], [t1, p1] = CO2_VP[i];
    if (t <= t1) return p0 + ((p1 - p0) * (t - t0)) / (t1 - t0);
  }
  return 72.8;
}

// The temperature at or below which CO₂ is liquid at this pressure; null if the slider cannot get that cold.
function liquefyTemp(p) {
  if (p < CO2_VP[0][1]) return null;
  for (let i = 1; i < CO2_VP.length; i++) {
    const [t0, p0] = CO2_VP[i - 1], [t1, p1] = CO2_VP[i];
    if (p <= p1) return Math.floor(t0 + ((t1 - t0) * (p - p0)) / (p1 - p0));
  }
  return 31;
}

export function Liquefier() {
  const [t, setT] = useState(20);
  const [p, setP] = useState(20);
  const sat = satPressure(t);
  const liquid = sat !== null && p >= sat;
  const supercritical = sat === null && p > 72.8;
  const coolTo = liquefyTemp(p);
  return (
    <div className="pc-panel">
      <div className="gs-lab">
        <div className={`gs-liq${liquid ? " liquid" : ""}${supercritical ? " super" : ""}`} aria-hidden="true">
          <span className="gs-liq-fill" />
          {Array.from({ length: 26 }, (_, i) => <i key={i} style={{ left: `${(i * 37 + 8) % 88}%`, top: `${(i * 23 + 6) % (liquid ? 40 : 86)}%`, animationDelay: `${i * -0.17}s` }} />)}
          <b>{liquid ? "LIQUID" : supercritical ? "SUPERCRITICAL FLUID" : "GAS"}</b>
        </div>
        <div>
          <Slider label="Temperature" value={t} min={-50} max={60} step={1} unit="°C" tone="#fb923c" onChange={setT} />
          <Slider label="Pressure" value={p} min={1} max={100} step={1} unit="atm" tone="#a78bfa" onChange={setP} />
          <p className="hy-pt al-pop" key={`${liquid}${supercritical}${sat === null}`}>
            {sat === null
              ? supercritical ? "Above 31.1 °C and above 73 atm: a dense fluid that is neither an ordinary gas nor a liquid." : "Above the critical temperature of CO₂ (31.1 °C) no amount of pressure alone will make a liquid."
              : liquid ? `Liquid CO₂: the pressure is at least ${sat.toFixed(0)} atm at ${t} °C.` : `Still a gas. At ${t} °C you need about ${sat.toFixed(0)} atm. ${coolTo === null ? "At this pressure cooling to −50 °C is not enough, so compress it too." : `Or keep ${p} atm and cool it to ${coolTo} °C.`}`}
          </p>
          <p className="pc-note">Numbers are for carbon dioxide. <span className="hy-extra">extra</span></p>
        </div>
      </div>
    </div>
  );
}

/* ---------- worked examples, one step at a time ---------- */

export function SolvedExamples() {
  const [i, setI] = useState(0);
  const [shown, setShown] = useState(0);
  const ex = EXAMPLES[i];
  return (
    <div className="pc-panel">
      <div className="pc-ctl-chips">
        {EXAMPLES.map((e, k) => <button key={e.law} className={`pc-chipbtn${i === k ? " active" : ""}`} onClick={() => { setI(k); setShown(0); }}>{k + 1}. {e.law}</button>)}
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

/* ---------- endless numerical practice ---------- */

const rnd = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));

const MAKERS = [
  () => { const V1 = rnd(2, 9), P1 = rnd(1, 4), P2 = rnd(5, 8); return { law: "Boyle", q: `A gas occupies ${V1} L at ${P1} atm. What is its volume (in L) at ${P2} atm, at constant temperature?`, ans: (P1 * V1) / P2, unit: "L", hint: "P₁V₁ = P₂V₂" }; },
  () => { const V1 = rnd(1, 9) * 100, T1 = rnd(25, 35) * 10, T2 = rnd(40, 60) * 10; return { law: "Charles", q: `A gas has a volume of ${V1} mL at ${T1} K. What is its volume (in mL) at ${T2} K, at constant pressure?`, ans: (V1 * T2) / T1, unit: "mL", hint: "V₁/T₁ = V₂/T₂" }; },
  () => { const P1 = rnd(1, 5), t1 = 27, t2 = rnd(5, 20) * 10 + 27; return { law: "Pressure law", q: `A sealed cylinder is at ${P1} atm and ${t1} °C. What is the pressure (in atm) at ${t2} °C? Use K = °C + 273.`, ans: (P1 * (t2 + 273)) / 300, unit: "atm", hint: "Convert to kelvin, then P₁/T₁ = P₂/T₂" }; },
  () => { const n = rnd(1, 5), T = rnd(25, 40) * 10, P = rnd(1, 4); return { law: "Ideal gas", q: `Find the volume (in L) of ${n} mol of an ideal gas at ${T} K and ${P} atm. R = 0.0821.`, ans: (n * R_ATM * T) / P, unit: "L", hint: "V = nRT/P" }; },
  () => { const a = rnd(1, 4) / 10, b = rnd(3, 6) / 10, c = rnd(1, 3) / 10; return { law: "Dalton", q: `A mixture has gases at ${a} atm, ${b} atm and ${c} atm. What is the total pressure (in atm)?`, ans: a + b + c, unit: "atm", hint: "Add the partial pressures" }; },
  () => { const pairs = [[2, 32, "H₂", "O₂"], [4, 64, "He", "SO₂"], [16, 64, "CH₄", "SO₂"], [2, 18, "H₂", "water vapour"]]; const [m1, m2, f1, f2] = pairs[rnd(0, pairs.length - 1)]; return { law: "Graham", q: `How many times faster does ${f1} (M = ${m1}) effuse than ${f2} (M = ${m2})?`, ans: Math.sqrt(m2 / m1), unit: "times", hint: "r₁/r₂ = √(M₂/M₁)" }; },
];

const FIRST = { law: "Boyle", q: "A gas occupies 6 L at 2 atm. What is its volume (in L) at 3 atm, at constant temperature?", ans: 4, unit: "L", hint: "P₁V₁ = P₂V₂" };

export function NumericalArena() {
  const [prob, setProb] = useState(FIRST);
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [hint, setHint] = useState(false);
  const [stats, setStats] = useState({ right: 0, streak: 0 });

  const check = (e) => {
    e.preventDefault();
    if (result === "right" || text.trim() === "") return;
    const ok = Math.abs(Number(text) - prob.ans) <= Math.abs(prob.ans) * 0.02;
    setResult(ok ? "right" : "wrong");
    setStats((s) => (ok ? { right: s.right + 1, streak: s.streak + 1 } : { ...s, streak: 0 }));
  };
  const next = () => {
    setProb(MAKERS[rnd(0, MAKERS.length - 1)]());
    setText(""); setResult(null); setHint(false);
  };
  return (
    <div className="pc-panel gs-arena">
      <div className="gs-score"><span>✅ {stats.right} solved</span><span>🔥 {stats.streak} in a row</span><span className="law">{prob.law}</span></div>
      <div className="gs-question">{prob.q}</div>
      <form className="pc-row" onSubmit={check}>
        <input className={`hy-inp gs-inp${result === "right" ? " ok" : result === "wrong" ? " bad" : ""}`} inputMode="decimal" value={text} onChange={(e) => { setText(e.target.value); if (result === "wrong") setResult(null); }} aria-label="Your answer" />
        <span className="gs-unit">{prob.unit}</span>
        <button className="pc-btn" type="submit">Check</button>
        <button className="pc-btn ghost" type="button" onClick={() => setHint(true)}>💡 Hint</button>
        <button className="pc-btn ghost" type="button" onClick={next}>New problem</button>
      </form>
      {hint && <div className="hy-eqline al-pop">{prob.hint}</div>}
      {result === "right" && <p className="pc-note al-pop" style={{ color: "var(--gr)" }}>Correct! Take a new problem and keep the streak going.</p>}
      {result === "wrong" && <p className="pc-note al-pop" style={{ color: "var(--or)" }}>Not yet — check your units and try again (answers within 2% are accepted).</p>}
    </div>
  );
}

/* ---------- match law and formula ---------- */

const ORDER = [3, 5, 0, 4, 2, 1];

export function FormulaMatch() {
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
      <p className="pc-note" style={{ marginTop: 0 }}>Tap a law, then tap its formula. {done.size}/{MATCH_PAIRS.length} matched.</p>
      <div className="gs-match">
        <div>
          {MATCH_PAIRS.map(([law], i) => (
            <button key={law} className={`gs-match-btn${done.has(i) ? " done" : left === i ? " on" : ""}`} disabled={done.has(i)} onClick={() => { setLeft(i); setMiss(null); }}>{law}</button>
          ))}
        </div>
        <div>
          {ORDER.map((i) => (
            <button key={i} className={`gs-match-btn mono${done.has(i) ? " done" : miss === i ? " miss" : ""}`} disabled={done.has(i)} onClick={() => tapRight(i)}>{MATCH_PAIRS[i][1]}</button>
          ))}
        </div>
      </div>
      {done.size === MATCH_PAIRS.length && <p className="pc-note al-pop" style={{ color: "var(--gr)" }}>All six matched!</p>}
      <button className="pc-btn ghost" onClick={() => { setDone(new Set()); setLeft(null); setMiss(null); }}><RotateCcw size={16} /> Reset</button>
    </div>
  );
}

/* ---------- self-evaluation checklist ---------- */

export function SelfCheck() {
  const [ticked, setTicked] = useState(() => new Set());
  const flip = (i) => setTicked((s) => { const n = new Set(s); if (n.has(i)) n.delete(i); else n.add(i); return n; });
  const pct = Math.round((ticked.size / selfChecks.length) * 100);
  return (
    <div className="pc-panel">
      <div className="gs-hbar">
        <span>Ready</span>
        <div><i style={{ width: `${pct}%`, background: "#4ade80" }} /></div>
        <b>{pct}%</b>
      </div>
      {selfChecks.map((c, i) => (
        <label className={`gs-check${ticked.has(i) ? " on" : ""}`} key={c}>
          <input type="checkbox" checked={ticked.has(i)} onChange={() => flip(i)} /> {c}
        </label>
      ))}
      {pct === 100 && <p className="pc-note al-pop" style={{ color: "var(--gr)" }}>You are ready for the quiz!</p>}
    </div>
  );
}
