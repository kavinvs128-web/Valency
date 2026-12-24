import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { PH_ITEMS } from "../../data/environmentData.js";

/* ---------- acid rain: slide the pH and watch a statue ---------- */

export function AcidRainLab({ onDone }) {
  const [ph, setPh] = useState(5.6);
  const [years, setYears] = useState(20);
  // Teaching model: damage grows as rain gets more acidic than normal rain, and with time.
  const damage = Math.min(1, Math.max(0, (5.6 - ph) / 2.6) * (years / 100) * 1.4);
  const near = PH_ITEMS.reduce((a, b) => (Math.abs(b.ph - ph) < Math.abs(a.ph - ph) ? b : a));
  const check = (p, y) => { if (p <= 4 && y >= 80) onDone?.(); };
  return (
    <div className="pc-panel">
      <p className="pc-note" style={{ marginTop: 0 }}>Make the rain acidic and let 80 years pass. What happens to the marble statue?</p>
      <div className="ev-cols">
        <svg viewBox="0 0 300 300" className="ev-svg" role="img" aria-label={`Marble statue, damage ${Math.round(damage * 100)} percent`}>
          <rect width="300" height="300" fill={ph < 5 ? "#94a3b8" : "#bae6fd"} style={{ transition: "fill .5s" }} />
          <rect x="70" y="250" width="160" height="34" fill="#78716c" />
          <g fill="#f5f5f4" stroke="#a8a29e" strokeWidth="3">
            <circle cx="150" cy="86" r={34 - damage * 9} />
            <path d={`M${104 + damage * 18} 250q0-118 46-126q46 8 ${46 - damage * 18} 126z`} />
          </g>
          <g fill="#475569">
            <circle cx={140} cy={82} r={4 * (1 - damage * 0.7)} /><circle cx={162} cy={82} r={4 * (1 - damage * 0.7)} />
          </g>
          {damage > 0.15 && <path d="M150 140l-10 26 14 20-12 30" fill="none" stroke="#57534e" strokeWidth={damage * 5} />}
          {damage > 0.45 && <path d="M168 66l-6 22 10 16M122 200l18 14-4 24" fill="none" stroke="#57534e" strokeWidth={damage * 4} />}
          {Array.from({ length: 16 }, (_, k) => (
            <line key={k} x1={18 + (k * 71) % 270} y1="0" x2={14 + (k * 71) % 270} y2="14" stroke={ph < 5 ? "#a3e635" : "#3b82f6"}
              strokeWidth="3" className="ev-drop" style={{ animationDelay: `${(k % 8) * 0.17}s` }} />
          ))}
        </svg>
        <div>
          <label className="ev-slider-row">
            <span>Rain pH</span>
            <input type="range" min="3" max="7" step="0.1" value={ph} onChange={(e) => { const v = Number(e.target.value); setPh(v); check(v, years); }} />
            <b>{ph.toFixed(1)}</b>
          </label>
          <label className="ev-slider-row">
            <span>Years</span>
            <input type="range" min="0" max="100" value={years} onChange={(e) => { const v = Number(e.target.value); setYears(v); check(ph, v); }} />
            <b>{years}</b>
          </label>
          <div className={`ev-readout${damage > 0.45 ? " bad" : damage > 0.1 ? " mid" : " ok"}`}>
            {damage > 0.45 ? "Badly eaten away" : damage > 0.1 ? "Surface is wearing" : "Little damage"}
          </div>
          <p className="ev-dim">Closest everyday comparison: {near.n} (pH about {near.ph}). Marble is calcium carbonate, which acids dissolve:</p>
          <p className="ev-eq">CaCO₃ + H₂SO₄ → CaSO₄ + H₂O + CO₂</p>
        </div>
      </div>
      <div className="ev-phbar">
        {PH_ITEMS.map((p) => (
          <span key={p.n} style={{ left: `${((p.ph - 2) / 9) * 100}%` }} title={`${p.n}: pH ${p.ph}`} />
        ))}
        <i style={{ left: `${((ph - 2) / 9) * 100}%` }} />
      </div>
      <div className="ev-phlegend">
        {PH_ITEMS.map((p) => <span key={p.n}>{p.n} · {p.ph}</span>)}
      </div>
    </div>
  );
}

/* ---------- greenhouse simulator ---------- */

export function GreenhouseSim({ onDone }) {
  const [gas, setGas] = useState(30);
  const trapped = Math.round(2 + (gas / 100) * 6); // of 10 infrared rays
  const temp = gas === 0 ? "Frozen world" : gas < 45 ? "Comfortably warm" : gas < 75 ? "Warming" : "Overheating";
  const fill = 30 + gas * 0.9;
  return (
    <div className="pc-panel">
      <p className="pc-note" style={{ marginTop: 0 }}>Slide the amount of greenhouse gas and count the infrared rays that come back down.</p>
      <div className="ev-cols">
        <svg viewBox="0 0 340 280" className="ev-svg" role="img" aria-label={`${trapped} of 10 infrared rays trapped. ${temp}`}>
          <rect width="340" height="280" fill="#0b1530" />
          <rect y="70" width="340" height="56" fill="#38bdf8" opacity={0.12 + gas / 190} />
          {Array.from({ length: Math.round(gas / 5) }, (_, k) => (
            <circle key={k} cx={12 + (k * 53) % 316} cy={80 + (k * 29) % 38} r="5" fill="#e2e8f0" opacity=".85" />
          ))}
          <circle cx="44" cy="34" r="22" fill="#fde047" />
          <path d="M70 46L150 232" stroke="#fde047" strokeWidth="4" className="ev-ray" />
          <text x="96" y="62" fill="#fde047" fontSize="13">sunlight in</text>
          {Array.from({ length: 10 }, (_, k) => {
            const x = 130 + k * 20;
            const back = k < trapped;
            return (
              <path key={k} className="ev-ray" fill="none" strokeWidth="3" stroke={back ? "#f87171" : "#fdba74"}
                d={back ? `M${x} 236L${x + 4} 104L${x + 12} 232` : `M${x} 236L${x + 8} 6`} />
            );
          })}
          <rect y="236" width="340" height="44" fill={gas < 1 ? "#e2e8f0" : gas < 75 ? "#22c55e" : "#ca8a04"} />
          <rect x="14" y="140" width="16" height="92" rx="8" fill="#e2e8f0" />
          <rect x="18" y={228 - fill * 0.9} width="8" height={fill * 0.9} rx="4" fill="#ef4444" style={{ transition: "all .5s" }} />
        </svg>
        <div>
          <label className="ev-slider-row">
            <span>Greenhouse gas</span>
            <input type="range" min="0" max="100" value={gas} onChange={(e) => { const v = Number(e.target.value); setGas(v); if (v >= 80) onDone?.(); }} />
            <b>{gas}</b>
          </label>
          <div className={`ev-readout${gas >= 75 ? " bad" : gas >= 45 ? " mid" : " ok"}`}>{temp} · {trapped}/10 rays sent back</div>
          <p className="ev-dim">Without any greenhouse effect Earth would be far too cold. The problem is the extra gas added by human activity. This is a picture model, not a climate forecast.</p>
        </div>
      </div>
    </div>
  );
}

/* ---------- ozone: run the chlorine cycle ---------- */

const CYCLE = [
  { btn: "Shine UV on CF₂Cl₂", eq: "CF₂Cl₂ → CF₂Cl• + Cl•", say: "UV light snaps a C–Cl bond. A chlorine radical is free." },
  { btn: "Let Cl• hit an ozone molecule", eq: "Cl• + O₃ → ClO• + O₂", say: "One ozone molecule is gone. ClO• is left." },
  { btn: "Let ClO• meet an oxygen atom", eq: "ClO• + O → Cl• + O₂", say: "Cl• is back again, ready for the next ozone molecule!" },
];

export function OzoneGame({ onDone }) {
  const [step, setStep] = useState(0); // 0: need UV, 1: Cl• free, 2: ClO• present
  const [gone, setGone] = useState(0);
  const act = () => {
    if (step === 1) {
      setGone((g) => g + 1);
      setStep(2);
      if (gone + 1 >= 5) onDone?.();
    } else {
      setStep(1);
    }
  };
  const info = step === 0 ? CYCLE[0] : CYCLE[step];
  const prev = step === 0 ? null : step === 2 ? CYCLE[1] : gone === 0 ? CYCLE[0] : CYCLE[2];
  const molecules = 12;
  return (
    <div className="pc-panel">
      <p className="pc-note" style={{ marginTop: 0 }}>Start the chain with one CFC molecule. How many ozone molecules can that single chlorine destroy?</p>
      <div className="ev-ozone" aria-label={`${molecules - Math.min(gone, molecules)} ozone molecules left`}>
        {Array.from({ length: molecules }, (_, k) => (
          <span key={k} className={`ev-o3${k < gone ? " gone" : ""}`}>{k < gone ? "O₂" : "O₃"}</span>
        ))}
      </div>
      <div className="ev-radical-row">
        <span className={`ev-radical ${step === 2 ? "clo" : step === 1 ? "cl" : "cfc"}`} key={`${step}-${gone}`}>
          {step === 0 ? "CF₂Cl₂" : step === 1 ? "Cl•" : "ClO•"}
        </span>
        <span className="ev-count">Ozone destroyed: <b>{gone}</b></span>
      </div>
      <div className="pc-row">
        <button className="pc-btn" onClick={act} disabled={gone >= molecules && step === 1}>{info.btn}</button>
        <button className="pc-btn ghost" onClick={() => { setStep(0); setGone(0); }}><RotateCcw size={16} /> Reset</button>
      </div>
      {prev && (
        <div className="ev-info" key={`${step}-${gone}`} style={{ borderColor: "var(--pu)" }}>
          <p className="ev-eq">{prev.eq}</p>
          <p>{prev.say}</p>
        </div>
      )}
      {gone >= 5 && <p className="ev-good">✓ One radical, many ozone molecules: the chlorine is a catalyst. In the real stratosphere it repeats a great many times before it is removed.</p>}
    </div>
  );
}
