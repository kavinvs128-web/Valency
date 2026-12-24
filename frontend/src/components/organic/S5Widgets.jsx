import { useState } from "react";
import { Seg } from "./Primitives.jsx";
import { useOrg, shuffle } from "./ctx.js";

const ELEMENTS = ["N", "S", "Cl", "Br", "I"];
const ELEMENT_NAMES = { N: "Nitrogen", S: "Sulphur", Cl: "Chlorine", Br: "Bromine", I: "Iodine" };

/* ============ sodium fusion translator ============ */
const FUSION = {
  N: { salt: "NaCN", extra: "sodium cyanide", test: "Prussian blue (FeSO₄, then acid and FeCl₃)" },
  S: { salt: "Na₂S", extra: "sodium sulphide", test: "violet (nitroprusside) or black PbS (lead acetate)" },
  Cl: { salt: "NaCl", extra: "sodium chloride", test: "white AgCl (HNO₃ then AgNO₃)" },
  Br: { salt: "NaBr", extra: "sodium bromide", test: "pale yellow AgBr" },
  I: { salt: "NaI", extra: "sodium iodide", test: "yellow AgI" },
};
export function FusionTranslator() {
  const { award } = useOrg();
  const [has, setHas] = useState({ N: true });
  const [fused, setFused] = useState(false);
  const on = ELEMENTS.filter((e) => has[e]);
  const toggle = (e) => { setHas({ ...has, [e]: !has[e] }); setFused(false); };
  const fuse = () => { setFused(true); award("s5.fusion", 8); };
  const both = has.N && has.S;
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Translator</span><h4>Sodium fusion: covalent in, ionic out</h4></div>
      <div className="og-banner">⚠ Safety: sodium fusion is a demonstration for a <b>trained teacher</b> only. Sodium reacts violently with water. Students do not do this step.</div>
      <p className="og-lab-sub">The elements in an organic compound are held by covalent bonds, which have no ions to test. Heating with sodium metal converts them to <b>ionic sodium salts</b> that dissolve in water. Choose which elements your compound contains.</p>
      <div className="og-chiprow">
        {ELEMENTS.map((e) => <button key={e} className={`og-tabchip${has[e] ? " on" : ""}`} onClick={() => toggle(e)}>{e}</button>)}
      </div>
      <div className="og-fusion">
        <div className="og-fusion-box">
          <div className="og-fusion-h">Organic compound</div>
          <div className="og-fusion-els"><span className="el-C">C</span><span className="el-H">H</span>{on.map((e) => <span key={e} className={`el-${e}`}>{e}</span>)}</div>
          <small>covalent bonds</small>
        </div>
        <div className="og-fusion-arrow">
          <span>+ Na, heat</span>
          <button className="og-btn small" onClick={fuse}>Fuse it</button>
        </div>
        <div className={`og-fusion-box${fused ? " on" : ""}`}>
          <div className="og-fusion-h">Lassaigne's extract</div>
          {fused ? (
            <ul className="og-fusion-list">
              {on.length === 0 && <li>No N, S or halogen: nothing to detect.</li>}
              {on.map((e) => <li key={e}><b className="og-mono">{FUSION[e].salt}</b> <span style={{ color: "var(--mut)" }}>{ELEMENT_NAMES[e]} detected by {FUSION[e].test}</span></li>)}
              {both && <li><b className="og-mono">NaSCN</b> <span style={{ color: "var(--mut)" }}>with both N and S, sodium thiocyanate forms: blood-red with FeCl₃</span></li>}
            </ul>
          ) : <small>press "Fuse it"</small>}
        </div>
      </div>
      {fused && <div className="og-msg info">Carbon and hydrogen are not tested here: they are detected by combustion (CO₂ turns lime water milky, H₂O turns anhydrous CuSO₄ blue).</div>}
    </div>
  );
}

/* ============ the test-tube bench ============ */
const SAMPLES = [
  { id: "A", name: "Urea", formula: "CH₄N₂O", els: ["N"] },
  { id: "B", name: "Ethanethiol", formula: "C₂H₅SH", els: ["S"] },
  { id: "C", name: "Chlorobenzene", formula: "C₆H₅Cl", els: ["Cl"] },
  { id: "D", name: "Bromoethane", formula: "C₂H₅Br", els: ["Br"] },
  { id: "E", name: "Iodoform", formula: "CHI₃", els: ["I"] },
  { id: "F", name: "Thiourea", formula: "CH₄N₂S", els: ["N", "S"] },
  { id: "G", name: "Glucose", formula: "C₆H₁₂O₆", els: [] },
  { id: "H", name: "4-Chloroaniline", formula: "C₆H₆ClN", els: ["N", "Cl"] },
];
const TESTS = [
  { id: "n", label: "Nitrogen test", how: "FeSO₄, NaOH, boil, cool, add FeCl₃ and HCl", run: (s) => (s.els.includes("N") && s.els.includes("S") ? { c: "#b3202f", t: "Blood red (the NaSCN colour)" } : s.els.includes("N") ? { c: "#1f4fbf", t: "Prussian blue colour" } : { c: "#d9d38a", t: "Pale yellow-green: no change" }) },
  { id: "s1", label: "Sulphur: nitroprusside", how: "Add sodium nitroprusside to the extract", run: (s) => (s.els.includes("S") ? { c: "#6a35c9", t: "Violet colour" } : { c: "#d9d38a", t: "No colour change" }) },
  { id: "s2", label: "Sulphur: lead acetate", how: "Acidify with acetic acid, add lead acetate", run: (s) => (s.els.includes("S") ? { c: "#16130f", t: "Black precipitate of PbS" } : { c: "#e8eef0", t: "No precipitate" }) },
  { id: "x", label: "Halogens: AgNO₃", how: "Boil with dilute HNO₃, cool, add AgNO₃", run: (s) => (s.els.includes("Cl") ? { c: "#f5f5f2", t: "White precipitate (AgCl)" } : s.els.includes("Br") ? { c: "#efe6a3", t: "Pale yellow precipitate (AgBr)" } : s.els.includes("I") ? { c: "#f0d41c", t: "Yellow precipitate (AgI)" } : { c: "#e8eef0", t: "Clear: no precipitate" }) },
];

function Tube({ color, label, active }) {
  return (
    <svg viewBox="0 0 60 120" className={`og-tube${active ? " act" : ""}`} aria-hidden="true">
      <path d="M12 6 H48 V92 A18 18 0 0 1 12 92 Z" className="glass" />
      <path d="M13 54 H47 V92 A17 17 0 0 1 13 92 Z" style={{ fill: color }} className="liquid" />
      <text x="30" y="112" textAnchor="middle" className="lbl">{label}</text>
    </svg>
  );
}

export function TestBench() {
  const { award } = useOrg();
  const [order] = useState(() => shuffle(SAMPLES));
  const [cur, setCur] = useState(0);
  const [results, setResults] = useState({});         // sampleId -> {testId: result}
  const [guess, setGuess] = useState({});             // sampleId -> chosen elements
  const [done, setDone] = useState({});               // sampleId -> true/false correct

  const s = order[cur];
  const mine = results[s.id] || {};
  const g = guess[s.id] || [];
  const finished = done[s.id] !== undefined;
  const run = (t) => setResults((r) => ({ ...r, [s.id]: { ...(r[s.id] || {}), [t.id]: t.run(s) } }));
  const tog = (e) => { if (finished) return; setGuess((gs) => { const cur = gs[s.id] || []; return { ...gs, [s.id]: cur.includes(e) ? cur.filter((x) => x !== e) : [...cur, e] }; }); };
  const submit = () => {
    const ok = g.length === s.els.length && s.els.every((e) => g.includes(e));
    const nd = { ...done, [s.id]: ok };
    setDone(nd);
    if (Object.values(nd).filter(Boolean).length >= 5) award("s5.bench", 15);
  };

  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Test bench</span><h4>Mystery samples: which elements are inside?</h4></div>
      <p className="og-lab-sub">Each sample has already been fused with sodium. Choose a sample, run the tests on its extract, then decide which elements it contains. Solve 5 samples to earn the XP. Nitrogen with sulphur gives a red colour, not blue.</p>
      <div className="og-rack">
        {order.map((x, i) => (
          <button key={x.id} className={`og-rack-slot${i === cur ? " on" : ""}${done[x.id] === true ? " ok" : done[x.id] === false ? " bad" : ""}`} onClick={() => setCur(i)}>
            <Tube color={done[x.id] !== undefined ? "var(--lime)" : "#9fb6a8"} label={x.id} active={i === cur} />
          </button>
        ))}
      </div>
      <div className="og-bench">
        <div className="og-bench-tests">
          <div className="og-ctl-l">Sample {s.id}: tests</div>
          {TESTS.map((t) => (
            <div key={t.id} className="og-testrow">
              <button className="og-btn ghost small" onClick={() => run(t)}>{t.label}</button>
              <div className="og-testres">
                {mine[t.id] ? <><span className="og-swatch" style={{ background: mine[t.id].c }} />{mine[t.id].t}</> : <span style={{ color: "var(--dim)" }}>{t.how}</span>}
              </div>
            </div>
          ))}
        </div>
        <div className="og-bench-answer">
          <div className="og-ctl-l">Your conclusion</div>
          <div className="og-chiprow">
            {ELEMENTS.map((e) => <button key={e} className={`og-tabchip${g.includes(e) ? " on" : ""}`} onClick={() => tog(e)}>{e}</button>)}
          </div>
          <p className="og-ctl-note" style={{ marginTop: 8 }}>Pick every element present (besides C and H). Pick none if the sample has no N, S or halogen.</p>
          {!finished ? <button className="og-btn" onClick={submit}>Submit conclusion</button> : (
            <div className={`og-msg ${done[s.id] ? "ok" : "no"}`}>
              {done[s.id] ? "Correct." : "Not quite."} Sample {s.id} is <b>{s.name}</b> ({s.formula}). Extra elements: <b>{s.els.length ? s.els.join(", ") : "none"}</b>.
            </div>
          )}
        </div>
      </div>
      <div className="og-ctl-note" style={{ marginTop: 8 }}>Solved: {Object.values(done).filter(Boolean).length} / {SAMPLES.length}</div>
    </div>
  );
}

/* ============ combustion train ============ */
const PRESETS = [
  { name: "Glucose", m: 0.30, co2: 0.44, h2o: 0.18, note: "C₆H₁₂O₆" },
  { name: "Ethanol", m: 0.46, co2: 0.88, h2o: 0.54, note: "C₂H₆O" },
  { name: "Benzene", m: 0.78, co2: 2.64, h2o: 0.54, note: "C₆H₆" },
];
export function CombustionTrain() {
  const { award } = useOrg();
  const [p, setP] = useState(0);
  const [m, setM] = useState(PRESETS[0].m);
  const [co2, setCo2] = useState(PRESETS[0].co2);
  const [h2o, setH2o] = useState(PRESETS[0].h2o);
  const [step, setStep] = useState(0);
  const pick = (i) => { setP(i); setM(PRESETS[i].m); setCo2(PRESETS[i].co2); setH2o(PRESETS[i].h2o); setStep(0); };
  const pc = ((12 / 44) * co2 / m) * 100;
  const ph = ((2 / 18) * h2o / m) * 100;
  const po = 100 - pc - ph;
  const bad = pc + ph > 100.5;
  const go = () => { const ns = Math.min(4, step + 1); setStep(ns); if (ns >= 4) award("s5.train", 10); };
  const num = (set) => (e) => { const v = parseFloat(e.target.value); if (!Number.isNaN(v)) set(Math.max(0.01, v)); setStep(0); };
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Estimation</span><h4>The combustion train: carbon and hydrogen</h4></div>
      <p className="og-lab-sub">A weighed sample is burned in oxygen with hot copper(II) oxide. All carbon becomes CO₂ and all hydrogen becomes H₂O. The water is absorbed first, then the CO₂, and each tube gains mass.</p>
      <Seg value={String(p)} onChange={(v) => pick(+v)} items={PRESETS.map((x, i) => ({ v: String(i), l: x.name }))} small />
      <div className="og-train-svg">
        <svg viewBox="0 0 640 150" role="img" aria-label="combustion apparatus">
          <rect x="10" y="50" width="130" height="50" rx="10" className={`ct-box${step >= 1 ? " lit" : ""}`} /><text x="75" y="80" textAnchor="middle" className="ct-t">sample + O₂</text>
          <rect x="170" y="42" width="170" height="66" rx="10" className={`ct-box fire${step >= 1 ? " lit" : ""}`} /><text x="255" y="80" textAnchor="middle" className="ct-t">furnace, CuO</text>
          <rect x="370" y="46" width="110" height="58" rx="10" className={`ct-box${step >= 2 ? " lit" : ""}`} /><text x="425" y="70" textAnchor="middle" className="ct-t">CaCl₂ tube</text><text x="425" y="90" textAnchor="middle" className="ct-s">{step >= 2 ? `+${h2o.toFixed(2)} g H₂O` : "absorbs H₂O"}</text>
          <rect x="500" y="46" width="130" height="58" rx="10" className={`ct-box${step >= 3 ? " lit" : ""}`} /><text x="565" y="70" textAnchor="middle" className="ct-t">KOH tube</text><text x="565" y="90" textAnchor="middle" className="ct-s">{step >= 3 ? `+${co2.toFixed(2)} g CO₂` : "absorbs CO₂"}</text>
          {[140, 340, 480].map((x) => <line key={x} x1={x} y1="75" x2={x + 30} y2="75" className="ct-pipe" />)}
        </svg>
      </div>
      <div className="og-row" style={{ marginBottom: 10 }}>
        <button className="og-btn" onClick={go} disabled={step >= 4}>{step === 0 ? "Burn the sample" : step === 1 ? "Weigh the water tube" : step === 2 ? "Weigh the CO₂ tube" : step === 3 ? "Calculate" : "Done"}</button>
        {step > 0 && <button className="og-btn ghost small" onClick={() => setStep(0)}>Reset</button>}
      </div>
      <div className="og-inputs">
        <label>Mass of sample (g)<input type="number" step="0.01" min="0.01" value={m} onChange={num(setM)} /></label>
        <label>Mass of CO₂ (g)<input type="number" step="0.01" min="0.01" value={co2} onChange={num(setCo2)} /></label>
        <label>Mass of H₂O (g)<input type="number" step="0.01" min="0.01" value={h2o} onChange={num(setH2o)} /></label>
      </div>
      {step >= 4 && (
        <div className="og-calc">
          <div><b>%C</b> = (12 / 44) × (mass of CO₂ / mass of sample) × 100 = (12/44) × ({co2.toFixed(2)}/{m.toFixed(2)}) × 100 = <b>{pc.toFixed(1)} %</b></div>
          <div><b>%H</b> = (2 / 18) × (mass of H₂O / mass of sample) × 100 = (2/18) × ({h2o.toFixed(2)}/{m.toFixed(2)}) × 100 = <b>{ph.toFixed(1)} %</b></div>
          <div><b>%O</b> by difference = 100 − {pc.toFixed(1)} − {ph.toFixed(1)} = <b>{po.toFixed(1)} %</b></div>
          {bad && <div className="og-msg no">C + H is more than 100 %, which is impossible. Check your masses.</div>}
          <div className="og-bars-h">
            <div style={{ width: `${Math.max(0, pc)}%`, background: "var(--lime)" }}>C {pc.toFixed(0)}%</div>
            <div style={{ width: `${Math.max(0, ph)}%`, background: "var(--sky)" }}>H</div>
            <div style={{ width: `${Math.max(0, po)}%`, background: "var(--coral)" }}>O</div>
          </div>
          <div className="og-ctl-note">Why 12/44? In CO₂, 12 g of every 44 g is carbon. Why 2/18? In H₂O, 2 g of every 18 g is hydrogen.</div>
        </div>
      )}
    </div>
  );
}

/* ============ step solver ============ */
const POOL = [
  { kind: "C", m: 0.30, x: 0.44, ans: 40.0 }, { kind: "C", m: 0.25, x: 0.55, ans: 60.0 }, { kind: "C", m: 0.20, x: 0.44, ans: 60.0 },
  { kind: "C", m: 0.50, x: 0.88, ans: 48.0 }, { kind: "C", m: 0.40, x: 0.66, ans: 45.0 }, { kind: "C", m: 0.60, x: 1.32, ans: 60.0 },
  { kind: "H", m: 0.50, x: 0.45, ans: 10.0 }, { kind: "H", m: 0.30, x: 0.27, ans: 10.0 }, { kind: "H", m: 0.40, x: 0.36, ans: 10.0 },
];
export function StepSolver() {
  const { award } = useOrg();
  const [q, setQ] = useState(() => shuffle(POOL)[0]);
  const [val, setVal] = useState("");
  const [res, setRes] = useState(null);
  const [score, setScore] = useState(0);
  const submit = () => {
    const v = parseFloat(val);
    if (Number.isNaN(v)) return;
    const ok = Math.abs(v - q.ans) <= 0.15;
    setRes(ok);
    if (ok) { const s = score + 1; setScore(s); if (s >= 3) award("s5.solver", 10); }
  };
  const next = () => { setQ(shuffle(POOL.filter((x) => x !== q))[0]); setVal(""); setRes(null); };
  const isC = q.kind === "C";
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Your turn</span><h4>Percentage solver</h4></div>
      <p className="og-lab-sub">Work it out on paper, type the answer to one decimal place, then check. Three correct answers win the XP. <b>Correct: {score}</b></p>
      <div className="og-q">{q.m.toFixed(2)} g of an organic compound gave {q.x.toFixed(2)} g of {isC ? "CO₂" : "H₂O"}. Find the percentage of {isC ? "carbon" : "hydrogen"}.</div>
      <div className="og-row">
        <input className="og-field" type="number" step="0.1" value={val} onChange={(e) => setVal(e.target.value)} placeholder="% value" disabled={res !== null} />
        <button className="og-btn" onClick={submit} disabled={res !== null || val === ""}>Check</button>
      </div>
      {res !== null && (
        <div className={`og-msg ${res ? "ok" : "no"}`}>
          {res ? "Correct!" : `Not quite. The answer is ${q.ans.toFixed(1)} %.`}
          <div className="og-ctl-note" style={{ marginTop: 6 }}>{isC ? `%C = (12/44) × (${q.x.toFixed(2)}/${q.m.toFixed(2)}) × 100 = ${q.ans.toFixed(1)} %` : `%H = (2/18) × (${q.x.toFixed(2)}/${q.m.toFixed(2)}) × 100 = ${q.ans.toFixed(1)} %`}</div>
          <div style={{ marginTop: 10 }}><button className="og-btn small" onClick={next}>Next problem</button></div>
        </div>
      )}
    </div>
  );
}

/* ============ method match ============ */
const METHODS = [
  { q: "Which method estimates carbon and hydrogen?", opts: ["Combustion (Liebig)", "Kjeldahl", "Carius", "Lassaigne"], correct: 0, why: "Burning the sample gives CO₂ (carbon) and H₂O (hydrogen), which are weighed." },
  { q: "Nitrogen is converted to N₂ gas, measured by volume. This is the", opts: ["Kjeldahl method", "Dumas method", "Carius method", "Sublimation"], correct: 1, why: "In the Dumas method, nitrogen is released as N₂ and its volume is measured." },
  { q: "Nitrogen is converted to ammonium sulphate, then to NH₃ and titrated. This is the", opts: ["Dumas method", "Carius method", "Kjeldahl method", "Combustion"], correct: 2, why: "Kjeldahl digests with H₂SO₄, then boils with alkali to release NH₃. It does not work for nitro or azo compounds." },
  { q: "Halogens or sulphur are converted to AgX or BaSO₄ in a sealed tube with fuming HNO₃. This is the", opts: ["Kjeldahl method", "Dumas method", "Combustion", "Carius method"], correct: 3, why: "The Carius method uses fuming HNO₃ in a sealed tube, then precipitates AgX or BaSO₄ and weighs it." },
  { q: "Which compound type cannot be analysed by the Kjeldahl method?", opts: ["Nitro compounds", "Amines", "Amides", "Proteins"], correct: 0, why: "Nitrogen in nitro and azo compounds is not fully converted to ammonium sulphate." },
];
export function MethodMatch() {
  const { award } = useOrg();
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const m = METHODS[i];
  const choose = (k) => {
    if (picked !== null) return;
    setPicked(k);
    if (k === m.correct) { const s = score + 1; setScore(s); if (s >= 4) award("s5.methods", 10); }
  };
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Match</span><h4>Which estimation method?</h4></div>
      <div className="og-q">{m.q}</div>
      <div className="og-opts">
        {m.opts.map((o, k) => <button key={o} disabled={picked !== null} className={`og-opt${picked !== null ? (k === m.correct ? " right" : k === picked ? " wrong" : " dim") : ""}`} onClick={() => choose(k)}>{o}</button>)}
      </div>
      {picked !== null && (
        <div className={`og-msg ${picked === m.correct ? "ok" : "no"}`}>
          {m.why}
          {i < METHODS.length - 1 ? <div style={{ marginTop: 10 }}><button className="og-btn small" onClick={() => { setI(i + 1); setPicked(null); }}>Next</button></div> : <div style={{ marginTop: 8 }}>Finished: {score} of {METHODS.length}. <button className="og-btn small" onClick={() => { setI(0); setPicked(null); setScore(0); }}>Replay</button></div>}
        </div>
      )}
    </div>
  );
}
