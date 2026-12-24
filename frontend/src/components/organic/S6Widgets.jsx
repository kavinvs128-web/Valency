import { useState } from "react";
import { Seg } from "./Primitives.jsx";
import { useOrg, shuffle } from "./ctx.js";

/* ============ mix doctor: scenario to method ============ */
const METHODS = [
  { id: "cryst", l: "Crystallisation", why: "A solid that dissolves more in hot solvent than in cold: it crystallises on cooling and the impurities stay dissolved." },
  { id: "sub", l: "Sublimation", why: "Only one solid turns straight to vapour on heating and then back to solid on a cold surface." },
  { id: "simple", l: "Simple distillation", why: "A volatile liquid mixed with a non-volatile solid, or liquids whose boiling points differ by a lot." },
  { id: "frac", l: "Fractional distillation", why: "Liquids with close boiling points: the fractionating column repeats evaporation and condensation." },
  { id: "steam", l: "Steam distillation", why: "A liquid that does not mix with water and is steam-volatile: it distils at below 100 °C with the steam." },
  { id: "vac", l: "Reduced-pressure distillation", why: "A liquid that decomposes before its normal boiling point: lower the pressure to lower the boiling point." },
  { id: "ext", l: "Differential extraction", why: "A compound is more soluble in an organic solvent than in water: shake with the solvent in a separating funnel." },
  { id: "chrom", l: "Chromatography", why: "A small amount of a complex mixture, especially coloured or similar compounds, separated by how strongly each is held." },
];
const CASES = [
  { s: "Benzoic acid is contaminated with a little salt. Benzoic acid is much more soluble in hot water than in cold.", a: "cryst" },
  { s: "A mixture of naphthalene and common salt. Naphthalene changes directly to vapour on heating.", a: "sub" },
  { s: "A solution of sugar in water, and you want the water back.", a: "simple" },
  { s: "A mixture of two liquids with boiling points 78 °C and 82 °C.", a: "frac" },
  { s: "Aniline, which is insoluble in water, is mixed with non-volatile tarry impurities.", a: "steam" },
  { s: "Glycerol, which decomposes if heated to its normal boiling point of 290 °C.", a: "vac" },
  { s: "An organic compound dissolved in water that is far more soluble in ether.", a: "ext" },
  { s: "Separating the different coloured pigments in a leaf extract.", a: "chrom" },
  { s: "A mixture of acetone (56 °C) and water (100 °C) from a lab spill.", a: "simple" },
];

export function MixDoctor() {
  const { award } = useOrg();
  const [order] = useState(() => shuffle(CASES));
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const c = order[i % order.length];
  const choose = (id) => {
    if (picked) return;
    setPicked(id);
    if (id === c.a) { const s = score + 1; setScore(s); if (s >= 6) award("s6.mix", 12); }
  };
  const right = METHODS.find((m) => m.id === c.a);
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Clinic</span><h4>Mix doctor: prescribe the method</h4></div>
      <p className="og-lab-sub">Read the patient's mixture and choose the best purification method. Six right answers earn the XP. <b>Cured: {score}</b></p>
      <div className="og-case">🧪 {c.s}</div>
      <div className="og-chiprow" style={{ marginTop: 12 }}>
        {METHODS.map((m) => <button key={m.id} disabled={!!picked} className={`og-tabchip${picked ? (m.id === c.a ? " on" : m.id === picked ? " bad" : "") : ""}`} onClick={() => choose(m.id)}>{m.l}</button>)}
      </div>
      {picked && (
        <div className={`og-msg ${picked === c.a ? "ok" : "no"}`}>
          <b>{picked === c.a ? "Correct." : `Not quite. The best method is ${right.l}.`}</b> {right.why}
          <div style={{ marginTop: 10 }}><button className="og-btn small" onClick={() => { setI(i + 1); setPicked(null); }}>Next patient</button></div>
        </div>
      )}
    </div>
  );
}

/* ============ pressure and boiling point ============ */
const DH_R = 8633, T0 = 563;       // glycerol model: 290 °C at 760 mmHg
const bpAt = (P) => 1 / (1 / T0 - (Math.log(P / 760) / DH_R)) - 273;
export function PressureBoil() {
  const { award } = useOrg();
  const [P, setP] = useState(760);
  const [used, setUsed] = useState(false);
  const bp = bpAt(P);
  const onP = (e) => { const v = +e.target.value; setP(v); if (v <= 30 && !used) { setUsed(true); award("s6.pressure", 8); } };
  const h = Math.max(4, Math.min(100, (bp / 300) * 100));
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Model</span><h4>Lower the pressure, lower the boiling point</h4></div>
      <p className="og-lab-sub">A liquid boils when its vapour pressure equals the pressure above it. Pump the pressure down and the liquid boils at a lower temperature, which protects compounds that break down when hot. The example is glycerol (normal boiling point about 290 °C).</p>
      <div className="og-pb">
        <div className="og-thermo"><div className="og-thermo-fill" style={{ height: `${h}%` }} /><span>{bp.toFixed(0)} °C</span></div>
        <div style={{ flex: 1, minWidth: 220 }}>
          <label className="og-ctl-l" htmlFor="og-pr">Pressure: {P} mmHg {P === 760 ? "(normal atmosphere)" : ""}</label>
          <input id="og-pr" className="og-range" type="range" min="10" max="760" step="10" value={P} onChange={onP} style={{ maxWidth: "100%" }} />
          <div className="og-msg info">At {P} mmHg, glycerol boils at about <b>{bp.toFixed(0)} °C</b>. {P <= 30 ? "That is far below the temperature where it decomposes: this is why reduced-pressure distillation works." : P === 760 ? "At normal pressure it would be near its decomposition temperature." : "Keep lowering the pressure."}</div>
        </div>
      </div>
      <p style={{ color: "var(--mut)", fontSize: 18 }}>Illustrative model fitted to glycerol: about 290 °C at 760 mmHg and 182 °C at 20 mmHg.</p>
    </div>
  );
}

/* ============ TLC / Rf simulator ============ */
// illustrative Rf values: more polar solvent pushes everything higher; polar compounds move less
const COMPOUNDS = [
  { name: "Compound A (non-polar)", color: "var(--sky)", rf: { low: 0.55, mid: 0.80, high: 0.92 } },
  { name: "Compound B (medium)", color: "var(--amber)", rf: { low: 0.22, mid: 0.50, high: 0.72 } },
  { name: "Compound C (polar)", color: "var(--coral)", rf: { low: 0.05, mid: 0.20, high: 0.45 } },
];
const SOLVENTS = [{ v: "low", l: "Low polarity (hexane)" }, { v: "mid", l: "Medium (hexane + ethyl acetate)" }, { v: "high", l: "High (ethyl acetate + ethanol)" }];
const PLATE = 240; // px from baseline to the top of the plate

export function RfRace() {
  const { award } = useOrg();
  const [solvent, setSolvent] = useState("mid");
  const [run, setRun] = useState(false);
  const [measured, setMeasured] = useState({});
  const [ans, setAns] = useState("");
  const [res, setRes] = useState(null);
  const front = 8.0;                    // cm, solvent front distance
  const target = COMPOUNDS[1];
  const dist = (c) => +(c.rf[solvent] * front).toFixed(1);
  const rfTrue = +(dist(target) / front).toFixed(2);

  const go = () => { setRun(true); setMeasured({}); setRes(null); setAns(""); };
  const check = () => {
    const v = parseFloat(ans);
    if (Number.isNaN(v)) return;
    const ok = Math.abs(v - rfTrue) <= 0.02;
    setRes(ok);
    if (ok) award("s6.rf", 10);
  };
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">TLC</span><h4>Rf race: how far does each spot travel?</h4></div>
      <p className="og-lab-sub">A spot of mixture sits on a silica plate. The solvent climbs and carries the compounds upward at different speeds. <b>Rf = distance travelled by the spot ÷ distance travelled by the solvent front.</b></p>
      <Seg value={solvent} onChange={(v) => { setSolvent(v); setRun(false); setMeasured({}); setRes(null); }} items={SOLVENTS} small />
      <div className="og-tlc-wrap">
        <div className="og-tlc">
          <div className="og-tlc-plate" style={{ height: PLATE + 40 }}>
            <div className="og-tlc-front" style={{ bottom: 20 + (run ? PLATE : 0) }}><span>solvent front</span></div>
            <div className="og-tlc-base"><span>baseline</span></div>
            {COMPOUNDS.map((c, i) => (
              <button key={c.name} className="og-spot" style={{ left: 40 + i * 70, bottom: 20 + (run ? c.rf[solvent] * PLATE : 0), background: c.color }} onClick={() => run && setMeasured((m) => ({ ...m, [i]: true }))} aria-label={c.name} />
            ))}
          </div>
          <div className="og-tlc-solvent">solvent pool</div>
        </div>
        <div className="og-tlc-side">
          {!run ? <button className="og-btn" onClick={go}>Run the plate</button> : <button className="og-btn ghost small" onClick={go}>Run again</button>}
          {run && (
            <>
              <p style={{ marginTop: 12 }}>The solvent front moved <b>{front.toFixed(1)} cm</b>. Tap a spot to measure its distance.</p>
              <table className="og-table"><tbody>
                {COMPOUNDS.map((c, i) => (
                  <tr key={c.name}><td><span className="og-dot-s" style={{ background: c.color }} /> {c.name}</td><td>{measured[i] ? <b className="og-mono">{dist(c).toFixed(1)} cm → Rf {(dist(c) / front).toFixed(2)}</b> : <span style={{ color: "var(--dim)" }}>tap spot</span>}</td></tr>
                ))}
              </tbody></table>
              <div className="og-q" style={{ fontSize: 21, marginTop: 10 }}>Compute the Rf of Compound B (to 2 decimals)</div>
              <div className="og-row">
                <input className="og-field" type="number" step="0.01" value={ans} onChange={(e) => setAns(e.target.value)} placeholder="Rf" disabled={res === true} />
                <button className="og-btn small" onClick={check} disabled={ans === "" || res === true}>Check</button>
              </div>
              {res !== null && <div className={`og-msg ${res ? "ok" : "no"}`}>{res ? `Correct: ${dist(target).toFixed(1)} ÷ ${front.toFixed(1)} = ${rfTrue.toFixed(2)}.` : `Not yet. Rf = ${dist(target).toFixed(1)} ÷ ${front.toFixed(1)}. Remember: the spot distance goes on top.`}</div>}
            </>
          )}
        </div>
      </div>
      <p style={{ color: "var(--mut)", fontSize: 18 }}>Rf is always between 0 and 1. The values here are illustrative: a more polar solvent carries every compound further, and polar compounds stick to the silica more strongly, so they move less.</p>
    </div>
  );
}
