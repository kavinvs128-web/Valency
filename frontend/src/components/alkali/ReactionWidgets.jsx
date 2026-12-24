import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { FLAMES, WATER_METALS, MINERALS } from "../../data/alkaliData.js";
import { Chips } from "../hydrogen/shared.jsx";

/* ---------- flame-test lab ---------- */

function Burner({ hex }) {
  return (
    <svg viewBox="0 0 240 300" className="al-burner" aria-hidden="true">
      <g className="al-flame" style={{ color: hex || "#3b82f6" }}>
        <path className="al-flame-outer" d="M120 30 C 160 90 180 130 168 165 C 160 192 140 200 120 200 C 100 200 80 192 72 165 C 60 130 80 90 120 30 Z" fill="currentColor" />
        <path className="al-flame-mid" d="M120 80 C 146 120 156 148 148 172 C 142 188 132 194 120 194 C 108 194 98 188 92 172 C 84 148 94 120 120 80 Z" fill="currentColor" />
        <path className="al-flame-core" d="M120 140 C 134 160 138 174 133 185 C 130 191 125 194 120 194 C 115 194 110 191 107 185 C 102 174 106 160 120 140 Z" fill="#e0f2fe" />
      </g>
      {hex && [0, 1, 2, 3, 4, 5].map((i) => (
        <circle key={`${hex}-${i}`} className="al-spark" cx={96 + i * 10} cy="120" r="3" fill={hex} style={{ animationDelay: `${i * 0.23}s` }} />
      ))}
      <rect x="102" y="200" width="36" height="60" fill="#94a3b8" />
      <rect x="96" y="214" width="48" height="10" rx="3" fill="#64748b" />
      <rect x="62" y="260" width="116" height="22" rx="8" fill="#475569" />
    </svg>
  );
}

export function FlameLab() {
  const [sym, setSym] = useState(null);
  const f = FLAMES.find((x) => x.sym === sym);
  return (
    <div className="pc-panel">
      <p className="pc-note" style={{ marginTop: 0 }}>Pick a metal salt to hold in the flame.</p>
      <div className="al-salts">
        {FLAMES.map((x) => (
          <button key={x.sym} className={`al-salt${sym === x.sym ? " on" : ""}`} style={{ "--c": x.hex }} onClick={() => setSym(x.sym)}>
            <b>{x.sym}</b><span>{x.name}</span>
          </button>
        ))}
      </div>
      <div className="hy-cols">
        <div className="al-flame-stage" style={{ "--c": f ? f.hex : "#3b82f6" }}><Burner hex={f?.hex} /></div>
        <div>
          {f ? (
            <div key={f.sym} className="al-pop">
              <div className="al-big" style={{ color: f.hex }}>{f.colour}</div>
              <p className="hy-pt">{f.name} (Group {f.g}){f.extra && <span className="hy-extra">extra</span>}</p>
            </div>
          ) : (
            <p className="hy-pt">The burner starts with its plain blue flame.</p>
          )}
          <p className="hy-pt">Why a colour? The flame pushes an electron to a higher energy level. When it falls back, it gives out light of one particular colour.</p>
        </div>
      </div>
    </div>
  );
}

export function FlameGame() {
  const order = [1, 0, 7, 2, 5, 4, 3, 6];
  const [round, setRound] = useState(0);
  const [pick, setPick] = useState(null);
  const [score, setScore] = useState(0);
  const finished = round >= order.length;
  const f = !finished ? FLAMES[order[round]] : null;
  const choose = (s) => {
    if (pick) return;
    setPick(s);
    if (s === f.sym) setScore((v) => v + 1);
  };
  return (
    <div className="pc-panel">
      {finished ? (
        <div className="pc-quiz-score">
          <div className="pc-big">{score}/{order.length}</div>
          <p style={{ margin: "10px 0 18px" }}>Flame detective report complete.</p>
          <button className="pc-btn" onClick={() => { setRound(0); setScore(0); setPick(null); }}><RotateCcw size={15} /> Play again</button>
        </div>
      ) : (
        <div className="hy-cols">
          <div className="al-flame-stage" style={{ "--c": f.hex }}><Burner hex={f.hex} /></div>
          <div>
            <p className="hy-pt"><b>Mystery sample {round + 1} of {order.length}.</b> Which metal is in the flame?</p>
            <div className="hy-type-grid">
              {FLAMES.map((x) => (
                <button key={x.sym} disabled={!!pick} className={`hy-type-btn${pick && x.sym === f.sym ? " ok" : pick === x.sym ? " bad" : ""}`} onClick={() => choose(x.sym)}>
                  {x.name}
                </button>
              ))}
            </div>
            {pick && (
              <div className="pc-row">
                <span className="hy-pt" style={{ margin: 0 }}>{f.name}: {f.colour.toLowerCase()}.</span>
                <button className="pc-btn" onClick={() => { setRound((r) => r + 1); setPick(null); }}>Next sample</button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- drop a metal into water ---------- */

export function WaterTank() {
  const [sym, setSym] = useState("Na");
  const [hot, setHot] = useState(false);
  const [drop, setDrop] = useState(0);
  const metal = WATER_METALS.find((m) => m.sym === sym);
  const data = hot && metal.hot ? metal.hot : metal;
  const v = drop ? data.vigour : 0;
  const choose = (s) => { setSym(s); setHot(false); setDrop(0); };
  return (
    <div className="pc-panel">
      {[1, 2].map((g) => (
        <div className="al-pick-row" key={g}>
          <span className="pc-ctl-label">Group {g}</span>
          {WATER_METALS.filter((m) => m.g === g).map((m) => (
            <button key={m.sym} className={`pc-chipbtn${sym === m.sym ? " active" : ""}`} onClick={() => choose(m.sym)}>{m.sym}</button>
          ))}
        </div>
      ))}
      <div className="pc-row">
        <button className="pc-btn" onClick={() => setDrop((d) => d + 1)}>Drop {sym} into water</button>
        {metal.hot && (
          <button className={`pc-chipbtn${hot ? " active" : ""}`} onClick={() => { setHot((h) => !h); setDrop(0); }}>🔥 Use steam</button>
        )}
      </div>
      <div className={`al-tank v${v}${hot && metal.hot ? " steam" : ""}`}>
        <div className="al-water" />
        {drop > 0 && (
          <div className="al-metal" key={`${sym}-${hot}-${drop}`}>
            <span>{sym}</span>
            {v > 0 && data.flame && <i className={`al-fire ${data.flame}`} />}
          </div>
        )}
        {Array.from({ length: v * 7 }, (_, i) => (
          <b key={`${sym}-${drop}-${i}`} className="al-bubble" style={{ left: `${8 + ((i * 37) % 84)}%`, animationDelay: `${(i % 9) * 0.17}s`, animationDuration: `${2 - v * 0.22}s` }} />
        ))}
      </div>
      <div className="al-vigour">
        <span>Vigour</span>
        {[1, 2, 3, 4, 5].map((n) => <i key={n} className={n <= v ? "on" : ""} />)}
      </div>
      {drop > 0 ? (
        <div key={`${sym}-${hot}`} className="al-pop">
          <div className="hy-eqline c">{data.eq}</div>
          <p className="hy-pt" style={{ marginTop: 8 }}>{data.see}</p>
        </div>
      ) : (
        <p className="hy-pt">Choose a metal and drop it in.</p>
      )}
    </div>
  );
}

/* ---------- minerals ---------- */

export function MineralExplorer() {
  const [metal, setMetal] = useState("Na");
  const list = MINERALS.filter((m) => m.metal === metal);
  return (
    <div className="pc-panel">
      <Chips items={[{ id: "Na", label: "Sodium" }, { id: "K", label: "Potassium" }, { id: "Mg", label: "Magnesium" }, { id: "Ca", label: "Calcium" }]} value={metal} onChange={setMetal} />
      <div className="al-mineral-grid">
        {list.map((m, i) => (
          <div className="al-mineral al-pop" key={m.name} style={{ animationDelay: `${i * 0.12}s` }}>
            <span className="al-mineral-ic">{m.ic}</span>
            <h4>{m.name}</h4>
            <div className="al-formula">{m.f}</div>
            <p>{m.d}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- electrolysis cells: molten NaCl and brine ---------- */

const CELLS = {
  downs: {
    label: "Molten NaCl → sodium metal",
    title: "Electrolysis of molten sodium chloride",
    eq: "2NaCl(l) → 2Na(l) + Cl₂(g)",
    cathode: "Na⁺ + e⁻ → Na (sodium metal)",
    anode: "2Cl⁻ → Cl₂ + 2e⁻ (chlorine gas)",
    note: "Sodium is too reactive to be freed by heating with carbon. Moisture must be kept out, or the sodium would react with it.",
  },
  brine: {
    label: "Brine → chlor-alkali",
    title: "Electrolysis of brine (salt water)",
    eq: "2NaCl + 2H₂O → 2NaOH + Cl₂↑ + H₂↑",
    cathode: "2H₂O + 2e⁻ → H₂ + 2OH⁻ (hydrogen gas)",
    anode: "2Cl⁻ → Cl₂ + 2e⁻ (chlorine gas)",
    note: "Na⁺ and OH⁻ stay in the liquid as sodium hydroxide. Three useful products come from salt water.",
  },
};

export function ElectrolysisCell() {
  const [mode, setMode] = useState("downs");
  const [on, setOn] = useState(false);
  const c = CELLS[mode];
  const brine = mode === "brine";
  return (
    <div className="pc-panel">
      <Chips items={Object.entries(CELLS).map(([id, v]) => ({ id, label: v.label }))} value={mode} onChange={(v) => { setMode(v); setOn(false); }} />
      <h4 className="al-cell-title">{c.title}</h4>
      <svg viewBox="0 0 560 300" className={`al-cell-svg${on ? " on" : ""}`} aria-label={c.title}>
        <path d="M80 80 V260 Q80 280 100 280 H460 Q480 280 480 260 V80" fill="none" stroke="#94a3b8" strokeWidth="4" />
        <rect x="83" y="110" width="394" height="167" rx="14" fill={brine ? "rgba(56,189,248,.22)" : "rgba(251,146,60,.25)"} />
        <rect x="140" y="50" width="22" height="200" rx="4" fill="#64748b" />
        <rect x="398" y="50" width="22" height="200" rx="4" fill="#475569" />
        <path className="al-wire" d="M151 50 V22 H409 V50" />
        <rect x="244" y="6" width="72" height="32" rx="7" fill="#1e293b" stroke="#facc15" strokeWidth="2" />
        <text x="280" y="28" textAnchor="middle" fill="#facc15" fontSize="17" fontWeight="800">{on ? "ON" : "OFF"}</text>
        <text x="151" y="272" textAnchor="middle" fill="#e2e8f0" fontSize="15" fontWeight="700">cathode (−)</text>
        <text x="409" y="272" textAnchor="middle" fill="#e2e8f0" fontSize="15" fontWeight="700">anode (+)</text>
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={`na${i}`} className="al-ion-left" style={{ animationDelay: `${i * 0.55}s` }}>
            <circle cx="300" cy={130 + i * 26} r="13" fill="#fbbf24" />
            <text x="300" y={135 + i * 26} textAnchor="middle" fontSize="12" fontWeight="900" fill="#0b1220">Na⁺</text>
          </g>
        ))}
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={`cl${i}`} className="al-ion-right" style={{ animationDelay: `${i * 0.55 + 0.25}s` }}>
            <circle cx="260" cy={143 + i * 26} r="13" fill="#4ade80" />
            <text x="260" y={148 + i * 26} textAnchor="middle" fontSize="12" fontWeight="900" fill="#0b1220">Cl⁻</text>
          </g>
        ))}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <circle key={`a${i}`} className="al-gas" cx={430 + (i % 3) * 8} cy="240" r="5" fill="#bef264" style={{ animationDelay: `${i * 0.35}s` }} />
        ))}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <circle key={`k${i}`} className={brine ? "al-gas" : "al-metal-drop"} cx={120 + (i % 3) * 8} cy={brine ? 240 : 200} r={brine ? 5 : 7} fill={brine ? "#e0f2fe" : "#cbd5e1"} style={{ animationDelay: `${i * 0.35}s` }} />
        ))}
        <text x="465" y="66" textAnchor="middle" fill="#a3e635" fontSize="17" fontWeight="800">Cl₂ ↑</text>
        <text x="100" y="66" textAnchor="middle" fill="#7dd3fc" fontSize="17" fontWeight="800">{brine ? "H₂ ↑" : "Na ↑"}</text>
      </svg>
      <div className="pc-row">
        <button className="pc-btn" onClick={() => setOn((v) => !v)}>{on ? "Switch off" : "Switch on the current"}</button>
      </div>
      {on && (
        <div className="al-pop">
          <p className="hy-pt"><b style={{ color: "var(--cy)" }}>Cathode:</b> {c.cathode}</p>
          <p className="hy-pt"><b style={{ color: "var(--gr)" }}>Anode:</b> {c.anode}</p>
          <div className="hy-eqline">{c.eq}</div>
        </div>
      )}
      <p className="pc-note">{c.note}</p>
    </div>
  );
}
