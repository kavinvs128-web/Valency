import { useState, useMemo } from "react";
import { RotateCcw, ArrowRight } from "lucide-react";
import { REACTIONS, SPECIES, HYDRIDES, HYDRIDE_TYPES } from "../../data/hydrogenData.js";
import { Chips, SafetyNote } from "./shared.jsx";

/* ---------- 5a. zinc + dilute HCl ---------- */

const BUBBLES = [
  { x: 150, d: 0, du: 2.1 }, { x: 165, d: .4, du: 2.4 }, { x: 180, d: .9, du: 1.9 }, { x: 195, d: .2, du: 2.3 },
  { x: 210, d: 1.1, du: 2.0 }, { x: 158, d: 1.4, du: 2.5 }, { x: 188, d: 1.7, du: 2.2 }, { x: 203, d: .7, du: 2.6 },
];

export function ZincLab() {
  const [on, setOn] = useState(false);
  return (
    <div className="pc-panel">
      <div className="hy-cols">
        <svg viewBox="0 0 360 310" className={`hy-lab-svg${on ? " hy-lab-on" : ""}`} aria-hidden="true">
          {/* collecting tube */}
          <rect x="150" y="14" width="60" height="100" rx="8" fill="rgba(148,163,184,.08)" stroke="#94a3b8" strokeWidth="3" />
          <rect x="153" y={on ? 17 : 111} width="54" height={on ? 94 : 0} fill="rgba(125,211,252,.4)" className="hy-gas-fill" />
          <text x="180" y="66" textAnchor="middle" fontSize="20" fontWeight="800" fill="#e0f2fe" opacity={on ? 1 : 0} style={{ transition: "opacity 1s" }}>H₂</text>
          {/* beaker */}
          <path d="M 120 130 L 120 270 Q 120 284 134 284 L 226 284 Q 240 284 240 270 L 240 130" fill="none" stroke="#94a3b8" strokeWidth="4" />
          <rect x="123" y="190" width="114" height="92" rx="0" fill={on ? "rgba(125,211,252,.28)" : "rgba(125,211,252,.18)"} style={{ transition: "fill .6s" }} />
          {/* zinc */}
          <rect x="146" y="258" width="26" height="22" rx="4" fill="#94a3b8" />
          <rect x="178" y="262" width="22" height="18" rx="4" fill="#cbd5e1" />
          <rect x="206" y="256" width="24" height="24" rx="4" fill="#94a3b8" />
          <text x="159" y="274" textAnchor="middle" fontSize="12" fontWeight="800" fill="#0f172a">Zn</text>
          {BUBBLES.map((b, i) => (
            <circle key={i} className="hy-bub" cx={b.x} cy="250" r={5 + (i % 3)} style={{ "--del": `${b.d}s`, "--dur": `${b.du}s`, "--rise": "-140px" }} />
          ))}
          <text x="180" y="304" textAnchor="middle" fontSize="15" fill="#94a3b8">{on ? "dilute HCl + zinc" : "zinc granules"}</text>
        </svg>
        <div>
          <p className="hy-pt">Zinc is more reactive than hydrogen, so it pushes hydrogen out of dilute acid.</p>
          <div className="pc-eq"><b>Zn</b> + 2HCl → ZnCl₂ + <b>H₂</b>↑</div>
          <div className="pc-row">
            <button className="pc-btn" onClick={() => setOn((v) => !v)}>{on ? <><RotateCcw size={16} /> Reset</> : "Add dilute HCl"}</button>
          </div>
          {on && <p className="hy-pt" style={{ animation: "pcFade .4s ease" }}>Bubbles of hydrogen rise and collect — the zinc slowly dissolves as zinc chloride forms.</p>}
        </div>
      </div>
      <SafetyNote>Hydrogen is flammable and can form explosive mixtures with air. Never prepare or ignite hydrogen at home — only in a school laboratory under teacher supervision.</SafetyNote>
    </div>
  );
}

/* ---------- 5b. industrial routes ---------- */

const ROUTES = [
  { id: "lab", label: "Laboratory" },
  { id: "reform", label: "Steam reforming" },
  { id: "elec", label: "Electrolysis" },
];

function Electrolysis() {
  const [run, setRun] = useState(0);
  return (
    <div>
      <div className="pc-eq"><b>2H₂O</b> → <b>2H₂</b> + <b>O₂</b></div>
      <div className="hy-tube-row" key={run}>
        <div><div className="hy-tube h">{run > 0 && <i />}</div><div className="hy-tube-lbl" style={{ color: "var(--cy)" }}>H₂ (cathode)</div></div>
        <div><div className="hy-tube o">{run > 0 && <i />}</div><div className="hy-tube-lbl" style={{ color: "var(--rd)" }}>O₂ (anode)</div></div>
      </div>
      <div className="pc-row" style={{ justifyContent: "center" }}>
        <button className="pc-btn" onClick={() => setRun((r) => r + 1)}>{run ? <><RotateCcw size={16} /> Run again</> : "Switch on the current"}</button>
      </div>
      <p className="pc-note" style={{ textAlign: "center" }}>Twice as much hydrogen as oxygen — volume ratio <b>H₂ : O₂ = 2 : 1</b>.</p>
      <div className="pc-callout purple" style={{ marginTop: 10 }}>
        <div className="pc-callout-label">Green hydrogen</div>
        <p>When the electricity for electrolysis comes from renewable sources, the hydrogen is called green hydrogen.</p>
      </div>
    </div>
  );
}

function Reforming() {
  const [s, setS] = useState(0);
  const steps = [
    { t: "Steam reforming", eq: "CH₄ + H₂O → CO + 3H₂", d: "Natural gas (methane) reacts with steam at high temperature over a catalyst." },
    { t: "Water–gas shift", eq: "CO + H₂O → CO₂ + H₂", d: "The carbon monoxide reacts with more steam to give extra hydrogen and carbon dioxide." },
  ];
  return (
    <div>
      <div className="hy-steps">
        {steps.map((x, i) => (
          <button key={x.t} className={`hy-step${s === i ? " on" : ""}`} onClick={() => setS(i)}>
            <span className="n">Step {i + 1}</span><b>{x.t}</b>
          </button>
        ))}
      </div>
      <div className="pc-loc-detail" key={s}>
        <div className="pc-eq" style={{ marginBottom: 10 }}><b>{steps[s].eq}</b></div>
        {steps[s].d}
      </div>
      <div className="pc-chain" style={{ margin: "14px 0 0" }}>
        {["CH₄ + steam", "CO + H₂", "CO₂ + H₂", "Pure H₂"].map((c, i, a) => (
          <span key={c} style={{ display: "contents" }}>
            <span className="pc-chain-node" style={{ "--i": i, fontSize: 17 }}>{c}</span>
            {i < a.length - 1 && <span className="pc-chain-arrow">→</span>}
          </span>
        ))}
      </div>
    </div>
  );
}

export function ProductionRoutes() {
  const [r, setR] = useState("elec");
  return (
    <div className="pc-panel">
      <div className="pc-ctl-row">
        <span className="pc-ctl-label">Method</span>
        <Chips items={ROUTES} value={r} onChange={setR} tone="o" />
      </div>
      {r === "lab" && (
        <div>
          <p className="hy-pt">In the school lab, hydrogen is made by reacting an active metal with a dilute acid (see the experiment above).</p>
          <div className="pc-eq"><b>Zn</b> + 2HCl → ZnCl₂ + <b>H₂</b>↑</div>
        </div>
      )}
      {r === "reform" && <Reforming />}
      {r === "elec" && <Electrolysis />}
    </div>
  );
}

/* ---------- 6. balance the equation ---------- */

function sideCount(list, coefs, offset) {
  const out = {};
  list.forEach((k, i) => {
    const c = coefs[offset + i];
    Object.entries(SPECIES[k].atoms).forEach(([el, n]) => { out[el] = (out[el] || 0) + n * c; });
  });
  return out;
}

export function ReactionBalancer() {
  const [rid, setRid] = useState("comb");
  const [coefs, setCoefs] = useState(() => Object.fromEntries(REACTIONS.map((r) => [r.id, r.left.concat(r.right).map(() => 1)])));
  const r = REACTIONS.find((x) => x.id === rid);
  const cs = coefs[rid];
  const nLeft = r.left.length;
  const left = useMemo(() => sideCount(r.left, cs, 0), [r, cs]);
  const right = useMemo(() => sideCount(r.right, cs, nLeft), [r, cs, nLeft]);
  const els = Array.from(new Set([...Object.keys(left), ...Object.keys(right)]));
  const balanced = els.every((e) => left[e] === right[e]);
  const bump = (i, d) => setCoefs((s) => ({ ...s, [rid]: s[rid].map((v, j) => (j === i ? Math.min(6, Math.max(1, v + d)) : v)) }));
  const reset = () => setCoefs((s) => ({ ...s, [rid]: s[rid].map(() => 1) }));

  const Species = ({ k, i }) => (
    <div className="hy-sp">
      <span className="hy-coef">
        <button onClick={() => bump(i, -1)} disabled={cs[i] <= 1} aria-label="decrease">−</button>
        <span key={cs[i]} className="pc-pop">{cs[i]}</span>
        <button onClick={() => bump(i, 1)} disabled={cs[i] >= 6} aria-label="increase">+</button>
      </span>
      <span className="lbl">{SPECIES[k].label}</span>
    </div>
  );

  return (
    <div className="pc-panel">
      <div className="pc-ctl-row">
        <span className="pc-ctl-label">Reaction</span>
        <Chips items={REACTIONS.map((x) => ({ id: x.id, label: `${x.icon} ${x.name}` }))} value={rid} onChange={setRid} tone="o" />
      </div>
      <p className="hy-pt">{r.meaning}</p>
      <div className="hy-eqrow">
        {r.left.map((k, i) => (
          <span key={k} style={{ display: "contents" }}>
            {i > 0 && <span className="hy-plus">+</span>}
            <Species k={k} i={i} />
          </span>
        ))}
        <span className="hy-arrow">{r.arrow}</span>
        {r.right.map((k, i) => (
          <span key={k} style={{ display: "contents" }}>
            {i > 0 && <span className="hy-plus">+</span>}
            <Species k={k} i={nLeft + i} />
          </span>
        ))}
      </div>
      <div className="hy-atoms">
        {els.map((e) => (
          <span key={e} className={`hy-atom-chip ${left[e] === right[e] ? "ok" : "bad"}`}>{e}: {left[e] || 0} {left[e] === right[e] ? "=" : "≠"} {right[e] || 0}</span>
        ))}
        <button className="pc-show-ans" onClick={reset}>reset</button>
      </div>
      {balanced ? (
        <div className="hy-balanced">
          {r.id === "comb" ? <span className="hy-flame">🔥</span> : <span>✅</span>}
          Balanced! Same number of every atom on both sides.
        </div>
      ) : (
        <p className="pc-note">Use + and − so every element has the same count on the left and the right.</p>
      )}
      <SafetyNote>Hydrogen burns explosively with air. These reactions are for study — do not try them at home.</SafetyNote>
    </div>
  );
}

/* ---------- 7. fuel cell ---------- */

export function FuelCell() {
  const [on, setOn] = useState(true);
  return (
    <div className="pc-panel">
      <svg viewBox="0 0 560 270" className="hy-fc-svg" aria-hidden="true">
        {/* cell body */}
        <rect x="120" y="110" width="320" height="130" rx="10" fill="rgba(148,163,184,.08)" stroke="#94a3b8" strokeWidth="3" />
        <rect x="120" y="110" width="40" height="130" fill="rgba(251,146,60,.35)" stroke="#fb923c" strokeWidth="2" />
        <rect x="400" y="110" width="40" height="130" fill="rgba(34,211,238,.35)" stroke="#22d3ee" strokeWidth="2" />
        <rect x="160" y="110" width="240" height="130" fill="rgba(167,139,250,.14)" />
        <text x="280" y="180" textAnchor="middle" fontSize="16" fill="#c4b5fd">electrolyte</text>
        <text x="140" y="262" textAnchor="middle" fontSize="14" fill="#fb923c">anode (−)</text>
        <text x="420" y="262" textAnchor="middle" fontSize="14" fill="#22d3ee">cathode (+)</text>
        {/* gases */}
        <text x="140" y="84" textAnchor="middle" fontSize="22" fontWeight="800" fill="#7dd3fc">H₂ in</text>
        <path d="M 140 94 L 140 108" stroke="#7dd3fc" strokeWidth="4" />
        <text x="420" y="84" textAnchor="middle" fontSize="22" fontWeight="800" fill="#f87171">O₂ in</text>
        <path d="M 420 94 L 420 108" stroke="#f87171" strokeWidth="4" />
        <text x="280" y="228" textAnchor="middle" fontSize="15" fill="#86efac" opacity={on ? 1 : .25}>water (H₂O) formed</text>
        {/* external circuit */}
        <path className={`hy-wire${on ? " on" : ""}`} d="M 140 110 L 140 40 L 235 40" />
        <path className={`hy-wire${on ? " on" : ""}`} d="M 325 40 L 420 40 L 420 110" />
        <circle cx="280" cy="40" r="26" className={`hy-bulb${on ? " on" : ""}`} />
        <path d="M 270 52 L 270 40 L 280 32 L 290 40 L 290 52" fill="none" stroke={on ? "#92400e" : "#64748b"} strokeWidth="2" />
        <text x="280" y="12" textAnchor="middle" fontSize="14" fill="#94a3b8">{on ? "e⁻ flow → electricity" : "no load connected"}</text>
        {/* ions */}
        {on && [0, 1, 2].map((i) => (
          <circle key={i} cy={150 + i * 28} r="6" fill="#facc15">
            <animate attributeName="cx" values="175;385" dur="3s" begin={`${i * 0.9}s`} repeatCount="indefinite" />
          </circle>
        ))}
      </svg>
      <div className="pc-eq" style={{ marginTop: 10 }}><b>2H₂ + O₂ → 2H₂O</b> + electrical energy</div>
      <div className="pc-row">
        <button className="pc-btn" onClick={() => setOn((v) => !v)}>{on ? "Disconnect the bulb" : "Connect the bulb"}</button>
      </div>
      <p className="pc-note">Hydrogen is not burned in a flame here — its chemical energy is converted straight into electricity. The main product at the point of use is water.</p>
    </div>
  );
}

/* ---------- 8. hydride sorter ---------- */

export function HydrideSorter() {
  const [i, setI] = useState(0);
  const [pick, setPick] = useState(null);
  const [score, setScore] = useState(0);
  const done = i >= HYDRIDES.length;
  const h = HYDRIDES[i];
  const answered = pick !== null;
  const choose = (t) => {
    if (answered) return;
    setPick(t);
    if (t === h.type) setScore((s) => s + 1);
  };
  const next = () => { setI((x) => x + 1); setPick(null); };
  const restart = () => { setI(0); setPick(null); setScore(0); };
  if (done) {
    return (
      <div className="pc-panel" style={{ textAlign: "center" }}>
        <div className="pc-big" style={{ fontSize: 54, fontWeight: 900, fontFamily: "'JetBrains Mono', monospace", color: "var(--gr)" }}>{score}/{HYDRIDES.length}</div>
        <p style={{ margin: "8px auto 16px" }}>{score === HYDRIDES.length ? "Perfect sorting!" : "Good try — read the reasons and play again."}</p>
        <button className="pc-btn" onClick={restart}><RotateCcw size={16} /> Play again</button>
      </div>
    );
  }
  return (
    <div className="pc-panel">
      <div className="pc-note" style={{ marginTop: 0 }}>Compound {i + 1} of {HYDRIDES.length} · score {score}</div>
      <div className="hy-card-big" key={h.f}>
        <div className="f">{h.f}</div>
        <div className="n">{h.name}</div>
      </div>
      <div className="hy-type-grid">
        {HYDRIDE_TYPES.map((t, k) => (
          <button key={t} disabled={answered} onClick={() => choose(k)}
            className={`hy-type-btn${answered && k === h.type ? " ok" : answered && k === pick ? " bad" : ""}`}>{t}</button>
        ))}
      </div>
      {answered && (
        <div className="pc-loc-detail" style={{ marginTop: 16 }}>
          <b>{pick === h.type ? "Correct." : `Not quite — it is ${HYDRIDE_TYPES[h.type].toLowerCase()}.`}</b> {h.why}
          <div style={{ marginTop: 12 }}>
            <button className="pc-btn" onClick={next}>{i + 1 >= HYDRIDES.length ? "See score" : "Next"} <ArrowRight size={16} /></button>
          </div>
        </div>
      )}
    </div>
  );
}
