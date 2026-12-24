import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { Slider, Readout, Graph, Sci } from "../gaseous/LawWidgets.jsx";
import { equilibrate, haberKc, haberQ, haberYield, haberReached, no2Mixture, vantHoff, spread, HABER_START } from "./model.js";

const fmt = (x, d = 2) => (Number.isFinite(x) ? x.toFixed(d).replace("-", "−") : "—");
const SPECIES = [["n2", "N₂", "#38bdf8"], ["h2", "H₂", "#a78bfa"], ["nh3", "NH₃", "#4ade80"]];

/* ---------- Le Chatelier lab: the Haber vessel ---------- */

const ACTIONS = [
  { id: "addN2", label: "+ N₂", apply: (s) => ({ ...s, n2: s.n2 + 1 }) },
  { id: "addH2", label: "+ H₂", apply: (s) => ({ ...s, h2: s.h2 + 1 }) },
  { id: "addNH3", label: "+ NH₃", apply: (s) => ({ ...s, nh3: s.nh3 + 1 }) },
  { id: "remNH3", label: "− NH₃", apply: (s) => ({ ...s, nh3: s.nh3 * 0.4 }) },
  { id: "compress", label: "🗜️ Halve volume", apply: (s) => ({ ...s, V: s.V / 2 }), when: (s) => s.V > 0.3 },
  { id: "expand", label: "↔️ Double volume", apply: (s) => ({ ...s, V: s.V * 2 }), when: (s) => s.V < 3 },
  { id: "heat", label: "🔥 Heat +50 K", apply: (s) => ({ ...s, T: s.T + 50 }), when: (s) => s.T < 850 },
  { id: "cool", label: "❄️ Cool −50 K", apply: (s) => ({ ...s, T: s.T - 50 }), when: (s) => s.T > 600 },
  { id: "cat", label: "⚡ Add catalyst", apply: (s) => s },
  { id: "inertV", label: "He (fixed volume)", apply: (s) => ({ ...s, inert: s.inert + 1 }) },
  { id: "inertP", label: "He (fixed pressure)", constantP: true, apply: (s) => {
    const n = s.n2 + s.h2 + s.nh3 + s.inert;
    return { ...s, inert: s.inert + 1.5, V: s.V * ((n + 1.5) / n) };
  } },
];

const WHY = {
  addN2: "A reactant was added, so the reaction uses some of it up.",
  addH2: "A reactant was added, so the reaction uses some of it up.",
  addNH3: "Product was added, so some NH₃ breaks back down.",
  remNH3: "Product was removed, so more is made to replace it.",
  compress: "Higher pressure favours the side with fewer gas moles: 2 (NH₃) rather than 4.",
  expand: "Lower pressure favours the side with more gas moles: 4 rather than 2.",
  heat: "The forward reaction is exothermic, so heating favours the reverse. K itself falls.",
  cool: "Cooling favours the exothermic forward reaction. K itself rises.",
  cat: "Both rates rise equally. Nothing moves.",
  inertV: "Total pressure rises but the partial pressures of N₂, H₂ and NH₃ do not. No shift.",
  inertP: "The piston moves out, spreading the reacting gases — like lowering the pressure.",
};

export function LeChatelierLab() {
  const [state, setState] = useState(HABER_START);
  const [picked, setPicked] = useState(null); // disturbance waiting for a prediction
  const [run, setRun] = useState(null); // { before, hit, after, id, guess }
  const [score, setScore] = useState({ right: 0, tried: 0 });
  const [t, setT] = useState(1); // 0 → 1 while the graph draws
  const timer = useRef(null);
  useEffect(() => () => clearInterval(timer.current), []);

  const predict = (guess) => {
    const act = ACTIONS.find((a) => a.id === picked);
    const hit = act.apply(state);
    const after = equilibrate(hit, act.constantP);
    const dir = Math.abs(after.xi || 0) < 1e-4 ? "none" : after.xi > 0 ? "right" : "left";
    setRun({ before: state, hit, after, id: act.id, guess, dir });
    setScore((s) => ({ right: s.right + (guess === dir ? 1 : 0), tried: s.tried + 1 }));
    setState(after);
    setPicked(null);
    clearInterval(timer.current);
    setT(0);
    timer.current = setInterval(() => setT((v) => {
      if (v >= 1) { clearInterval(timer.current); return 1; }
      return Math.min(1, v + 0.04);
    }), 60);
  };

  const reset = () => { clearInterval(timer.current); setState(HABER_START); setPicked(null); setRun(null); setScore({ right: 0, tried: 0 }); setT(1); };

  // concentration–time picture: flat, sudden jump, then relaxation
  const curves = SPECIES.map(([key, , color]) => {
    if (!run) return { color, pts: [[0, state[key] / state.V], [10, state[key] / state.V]] };
    const c0 = run.before[key] / run.before.V;
    const c1 = run.hit[key] / run.hit.V;
    const c2 = run.after[key] / run.after.V;
    const speed = run.id === "cat" ? 2.4 : 0.8;
    const pts = [[0, c0], [2.99, c0], [3, c1]];
    for (let i = 1; i <= 40; i++) {
      const x = 3 + (7 * i) / 40;
      if ((x - 3) / 7 > t) break;
      pts.push([x, c2 + (c1 - c2) * Math.exp(-speed * (x - 3))]);
    }
    return { color, pts };
  });
  const top = Math.ceil(Math.max(1, ...curves.flatMap((c) => c.pts.map((p) => p[1]))) * 1.15);
  const Q = run ? haberQ(run.hit) : haberQ(state);
  const K = haberKc(state.T);
  const shown = run && t >= 0.35;

  return (
    <div className="pc-panel eq-lech">
      <div className="hy-eqline">N₂(g) + 3H₂(g) ⇌ 2NH₃(g) + heat</div>
      <div className="gs-score"><span>🎯 {score.right} / {score.tried} predicted</span><span className="law">V = {fmt(state.V)} L · T = {state.T} K</span></div>
      <div className="eq-vat" style={{ width: `${Math.min(100, 28 + state.V * 30)}%`, "--heat": (state.T - 550) / 350 }}>
        {SPECIES.map(([key, label, color]) => Array.from({ length: Math.round(state[key] * 8) }, (_, i) => (
          <span key={label + i} className="eq-mol" style={{ "--c": color, left: `${3 + spread(i, 61, label.charCodeAt(0) + key.length) * 92}%`, top: `${6 + spread(i, 37, label.charCodeAt(0) * 3 + key.length) * 84}%`, animationDelay: `${-(i % 8) / 5}s` }} />
        )))}
        {Array.from({ length: Math.round(state.inert * 8) }, (_, i) => <span key={`he${i}`} className="eq-mol he" style={{ left: `${3 + spread(i, 43, 17) * 92}%`, top: `${6 + spread(i, 71, 29) * 84}%` }} />)}
      </div>
      <div className="eq-legend">
        {SPECIES.map(([key, label, color]) => <span key={key}><i style={{ background: color }} />{label} {fmt(state[key] / state.V)} M</span>)}
        {state.inert > 0 && <span><i style={{ background: "#94a3b8" }} />He (inert)</span>}
      </div>

      <p className="pc-note"><b>Step 1.</b> Disturb the equilibrium:</p>
      <div className="pc-ctl-chips">
        {ACTIONS.map((a) => <button key={a.id} className={`pc-chipbtn${picked === a.id ? " active" : ""}`} disabled={a.when && !a.when(state)} onClick={() => setPicked(a.id)}>{a.label}</button>)}
        <button className="pc-chipbtn" onClick={reset}><RotateCcw size={15} /> Reset</button>
      </div>
      {picked && (
        <div className="gs-predict al-pop">
          <div className="gs-predict-tag">🤔 STEP 2 — PREDICT</div>
          <p>Which way will the equilibrium shift?</p>
          <div className="pc-ctl-chips">
            <button className="pc-chipbtn gs-opt" onClick={() => predict("left")}>← Left (more N₂, H₂)</button>
            <button className="pc-chipbtn gs-opt" onClick={() => predict("none")}>No shift</button>
            <button className="pc-chipbtn gs-opt" onClick={() => predict("right")}>Right → (more NH₃)</button>
          </div>
        </div>
      )}

      <Graph label="Concentrations before and after the disturbance" xMax={10} yMax={top} xTicks={5} xLabel="time (disturbance at 3)" yLabel="concentration (M)" curves={curves} />
      {shown && (
        <div className="gs-predict-fb al-pop">
          <b>{run.guess === run.dir ? "You called it! " : "Good try. "}</b>
          {run.dir === "none" ? "No shift." : `The equilibrium shifts ${run.dir}.`} {WHY[run.id]}
          <div className="hy-eqline">
            Just after the change: Q = {fmt(Q, 3)} and K = {fmt(K, 3)} → {Math.abs(Q - K) < K * 0.001 ? "Q = K" : Q < K ? "Q < K, forward" : "Q > K, reverse"}
          </div>
        </div>
      )}
      <p className="pc-note">Model values: Kc = 0.5 at 700 K, ΔH = −92.2 kJ mol⁻¹. Notice that only heating and cooling change K.</p>
    </div>
  );
}

/* ---------- the brown gas syringe ---------- */

export function NO2Syringe() {
  const [V, setV] = useState(0.5);
  const [temp, setTemp] = useState(25);
  const [flash, setFlash] = useState(null); // [NO₂] just after a squeeze, before the shift
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);

  const UNITS = 0.02;
  const mix = no2Mixture(UNITS, V, temp + 273);
  const shown = flash ?? mix.no2;
  const change = (nextV) => {
    if (nextV === V) return;
    clearTimeout(timer.current);
    setFlash((mix.no2 * V) / nextV);
    setV(nextV);
    timer.current = setTimeout(() => setFlash(null), 1400);
  };
  const alpha = Math.min(0.95, shown * 22);
  return (
    <div className="pc-panel">
      <div className="hy-eqline">2NO₂(g) <span style={{ color: "#b45309" }}>brown</span> ⇌ N₂O₄(g) colourless + heat</div>
      <div className="eq-syringe-row">
        <div className="eq-syringe" style={{ width: `${V * 100}%` }}>
          <div className="eq-gas" style={{ background: `rgba(161, 72, 8, ${alpha})` }} />
          <div className="eq-plunger" />
        </div>
      </div>
      <div className="pc-ctl-chips">
        {[[1, "Pull out (1.0 L)"], [0.5, "Middle (0.5 L)"], [0.25, "Squeeze (0.25 L)"]].map(([v, label]) => <button key={v} className={`pc-chipbtn${V === v ? " active" : ""}`} onClick={() => change(v)}>{label}</button>)}
      </div>
      <Slider label="🌡️ Water bath around the syringe" value={temp} min={0} max={100} step={5} unit="°C" tone="#fb923c" onChange={(t) => { setFlash(null); setTemp(t); }} />
      <Readout items={[["[NO₂] (brown)", `${(shown * 1000).toFixed(1)} mM`, "#d97706"], ["[N₂O₄]", flash === null ? `${(mix.n2o4 * 1000).toFixed(1)} mM` : "shifting…", "#94a3b8"], ["Kc", mix.K >= 10 ? mix.K.toFixed(0) : mix.K.toFixed(2), "#4ade80"]]} />
      <div className={`eq-status${flash === null ? " on" : ""}`}>{flash === null ? "Settled at equilibrium" : "Just squeezed or pulled… watch the colour change back a little"}</div>
      <p className="pc-note">Ice bath: pale, because the exothermic side (N₂O₄) is favoured. Hot water: dark brown, because NO₂ is favoured. (ΔH ≈ −57 kJ mol⁻¹, extra.)</p>
    </div>
  );
}

/* ---------- catalyst: same place, sooner ---------- */

export function CatalystLab() {
  const [boost, setBoost] = useState(4);
  const eq = 60;
  const curve = (k) => Array.from({ length: 81 }, (_, i) => [i / 4, eq * (1 - Math.exp(-k * (i / 4)))]);
  const t95 = (k) => -Math.log(0.05) / k;
  return (
    <div className="pc-panel">
      <Graph label="Yield against time with and without a catalyst" xMax={20} yMax={100} xLabel="time (minutes)" yLabel="yield of product (%)"
        curves={[{ pts: curve(0.2), color: "#fb923c" }, { pts: curve(0.2 * boost), color: "#4ade80" }, { pts: [[0, eq], [20, eq]], color: "#94a3b8", dash: "6 6" }]} />
      <div className="eq-legend"><span><i style={{ background: "#fb923c" }} />no catalyst</span><span><i style={{ background: "#4ade80" }} />with catalyst</span><span><i style={{ background: "#94a3b8" }} />equilibrium yield</span></div>
      <Slider label="How good is the catalyst?" value={boost} min={1} max={12} unit="× faster" tone="#4ade80" onChange={setBoost} />
      <Readout items={[["95 % there without", `${t95(0.2).toFixed(1)} min`, "#fb923c"], ["95 % there with", `${t95(0.2 * boost).toFixed(1)} min`, "#4ade80"], ["Final yield", "60 % both", "#94a3b8"]]} />
    </div>
  );
}

/* ---------- run an ammonia plant ---------- */

export function HaberPlant() {
  const [T, setT] = useState(600);
  const [P, setP] = useState(100);
  const [cat, setCat] = useState(false);
  const [best, setBest] = useState(0);
  const yEq = haberYield(T, P) * 100;
  const reached = haberReached(T, cat);
  const out = yEq * reached;
  const change = (nT, nP, nCat) => {
    setT(nT); setP(nP); setCat(nCat);
    if (nP <= 250) setBest((b) => Math.max(b, haberYield(nT, nP) * 100 * haberReached(nT, nCat)));
  };
  const temps = Array.from({ length: 41 }, (_, i) => 550 + i * 10);
  return (
    <div className="pc-panel">
      <p className="pc-note" style={{ marginTop: 0 }}>🏭 <b>Mission:</b> you manage an ammonia plant. Get the most NH₃ out of each pass — keeping the pressure at 250 atm or below (stronger steel costs a fortune).</p>
      <Slider label="Reactor temperature" value={T} min={550} max={950} step={10} unit="K" tone="#fb923c" onChange={(v) => change(v, P, cat)} />
      <Slider label="Pressure" value={P} min={20} max={400} step={10} unit="atm" tone="#22d3ee" onChange={(v) => change(T, v, cat)} />
      <div className="pc-ctl-chips">
        <button className={`pc-chipbtn${cat ? " active" : ""}`} onClick={() => change(T, P, !cat)}>⚙️ Iron catalyst {cat ? "loaded" : "not loaded"}</button>
      </div>
      <div className="gs-hbar"><span>Best possible</span><div><i style={{ width: `${yEq}%`, background: "#38bdf8" }} /></div><b>{yEq.toFixed(0)}%</b></div>
      <div className="gs-hbar"><span>Speed reached</span><div><i style={{ width: `${reached * 100}%`, background: "#fb923c" }} /></div><b>{(reached * 100).toFixed(0)}%</b></div>
      <div className="gs-hbar"><span>You get</span><div><i style={{ width: `${out}%`, background: "#4ade80" }} /></div><b>{out.toFixed(1)}%</b></div>
      {P > 250 && <p className="pc-note al-pop" style={{ color: "var(--or)" }}>⚠️ Over the pressure limit — this run does not count.</p>}
      <div className={`eq-status${best >= 20 ? " on" : ""}`}>{best >= 20 ? `🏆 Excellent plant! Best so far: ${best.toFixed(1)} %` : `Best within the limit so far: ${best.toFixed(1)} % — can you reach 20 %?`}</div>
      <Graph label="Equilibrium yield and actual output against temperature" xMin={550} xMax={950} yMax={100} xTicks={4} xLabel="temperature (K)" yLabel="NH₃ (%)"
        curves={[{ pts: temps.map((t) => [t, haberYield(t, P) * 100]), color: "#38bdf8" }, { pts: temps.map((t) => [t, haberYield(t, P) * 100 * haberReached(t, cat)]), color: "#4ade80" }]} dot={[T, out]} />
      <div className="eq-legend"><span><i style={{ background: "#38bdf8" }} />equilibrium yield</span><span><i style={{ background: "#4ade80" }} />what you actually get</span></div>
      <p className="pc-note">Cold gives a high yield but crawls; hot is fast but the yield collapses. That is why industry picks a <b>compromise temperature</b>. Speeds are model values.</p>
    </div>
  );
}

/* ---------- Van't Hoff ---------- */

export function VantHoffLab() {
  const [dH, setDH] = useState(-60);
  const [T2, setT2] = useState(400);
  const T1 = 298;
  const K1 = 1;
  const K2 = vantHoff(K1, T1, T2, dH * 1000);
  const line = [250, 700].map((T) => [1000 / T, Math.log(vantHoff(K1, T1, T, dH * 1000))]);
  const pts = Array.from({ length: 41 }, (_, i) => {
    const x = line[1][0] + ((line[0][0] - line[1][0]) * i) / 40;
    return [x, Math.log(vantHoff(K1, T1, 1000 / x, dH * 1000))];
  });
  const span = Math.max(5, Math.ceil(Math.max(...pts.map((p) => Math.abs(p[1]))) / 5) * 5);
  return (
    <div className="pc-panel">
      <div className="pc-ctl-chips">
        <button className={`pc-chipbtn${dH < 0 ? " active" : ""}`} onClick={() => setDH(-60)}>🔥 Exothermic</button>
        <button className={`pc-chipbtn${dH > 0 ? " active" : ""}`} onClick={() => setDH(60)}>❄️ Endothermic</button>
      </div>
      <Slider label="ΔH°" value={dH} min={-120} max={120} step={10} unit="kJ/mol" tone="#a78bfa" onChange={setDH} />
      <Slider label="New temperature T₂" value={T2} min={250} max={700} step={10} unit="K" tone="#fb923c" onChange={setT2} />
      <ol className="gs-steps">
        <li><b>Start:</b> K₁ = 1.00 at T₁ = 298 K</li>
        <li><b>Formula:</b> ln(K₂/K₁) = (ΔH°/R)(1/T₁ − 1/T₂)</li>
        <li><b>Value:</b> ln K₂ = {fmt(Math.log(K2), 2)}</li>
        <li className="ans"><b>K₂:</b> {K2 >= 1000 || K2 < 0.01 ? <Sci value={K2} digits={2} /> : K2.toFixed(2)} — {Math.abs(K2 - 1) < 0.005 ? "no change" : K2 > 1 ? "K went up" : "K went down"}</li>
      </ol>
      <Graph label="ln K against 1000 over T" xMin={1.4} xMax={4} yMin={-span} yMax={span} xTicks={4} xLabel="1000 / T (K⁻¹) — hotter is to the left" yLabel="ln K"
        curves={[{ pts, color: dH < 0 ? "#fb7185" : "#22d3ee" }]} dot={[1000 / T2, Math.log(K2)]} />
      <p className="pc-note">The graph is a straight line with slope −ΔH°/R. It slopes <b>up</b> to the right for an exothermic reaction and <b>down</b> for an endothermic one.</p>
    </div>
  );
}
