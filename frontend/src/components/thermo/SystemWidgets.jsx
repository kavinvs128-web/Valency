import { useState } from "react";
import { RotateCcw } from "lucide-react";
import ParticleBox from "../gaseous/ParticleBox.jsx";
import { Slider, Readout } from "../gaseous/LawWidgets.jsx";
import { PREDICT, SORT_CLASSES, SYSTEM_TYPES, PROCESSES, L_ATM_TO_J } from "../../data/thermoData.js";

const fmt = (x, d = 2) => (Number.isFinite(x) ? x.toFixed(d).replace("-", "−") : "—");
const sgn = (x, d = 0) => `${x > 0 ? "+" : x < 0 ? "−" : ""}${Math.abs(x).toFixed(d)}`;

/* ---------- predict first ---------- */

export function PredictQ({ id, data = PREDICT }) {
  const p = data[id];
  const [pick, setPick] = useState(null);
  return (
    <div className="gs-predict">
      <div className="gs-predict-tag">🤔 PREDICT FIRST</div>
      <p>{p.q}</p>
      <div className="pc-ctl-chips">
        {p.options.map((o, i) => (
          <button key={o} className={`pc-chipbtn gs-opt${pick !== null && i === p.correct ? " right" : ""}${pick === i && i !== p.correct ? " wrong" : ""}`} disabled={pick !== null} onClick={() => setPick(i)}>{o}</button>
        ))}
      </div>
      {pick !== null && (
        <div className="gs-predict-fb al-pop">
          <b>{pick === p.correct ? "You called it!" : "Good try."}</b> {p.why}
        </div>
      )}
    </div>
  );
}

/* ---------- a quick sorting game ---------- */

export function SortGame({ items, kind, title, classes = SORT_CLASSES }) {
  const options = classes[kind];
  const [i, setI] = useState(0);
  const [pick, setPick] = useState(null);
  const [score, setScore] = useState(0);
  const done = i >= items.length;
  const item = items[i];
  const choose = (id) => {
    if (pick !== null) return;
    setPick(id);
    if (id === item.k) setScore((s) => s + 1);
  };
  const next = () => { setI((n) => n + 1); setPick(null); };
  const again = () => { setI(0); setPick(null); setScore(0); };
  return (
    <div className="pc-panel td-sort">
      <div className="gs-score"><span>🎮 {title}</span><span className="law">{done ? "Finished" : `${i + 1} of ${items.length}`}</span><span>✅ {score}</span></div>
      {!done ? (
        <>
          <div className="td-sort-card" key={i}>{item.t}</div>
          <div className="td-sort-opts">
            {options.map((o) => (
              <button
                key={o.id}
                className={`td-sort-btn${pick !== null && o.id === item.k ? " right" : ""}${pick === o.id && o.id !== item.k ? " wrong" : ""}`}
                style={{ "--c": o.tone }}
                disabled={pick !== null}
                onClick={() => choose(o.id)}
              >{o.label}</button>
            ))}
          </div>
          {pick !== null && (
            <div className="gs-predict-fb al-pop">
              <b>{pick === item.k ? "Correct!" : "Not quite."}</b> {item.why}
              <div style={{ marginTop: 12 }}><button className="pc-btn" onClick={next}>{i + 1 < items.length ? "Next" : "See my score"}</button></div>
            </div>
          )}
        </>
      ) : (
        <div className="td-sort-end al-pop">
          <div className="td-sort-score">{score} / {items.length}</div>
          <p>{score === items.length ? "Perfect round!" : score >= items.length * 0.6 ? "Good work — play once more for a perfect score." : "Read the reasons again and have another go."}</p>
          <button className="pc-btn ghost" onClick={again}><RotateCcw size={16} /> Play again</button>
        </div>
      )}
    </div>
  );
}

/* ---------- hero: a closed system you can heat and cool ---------- */

export function HeroSystem() {
  const [heat, setHeat] = useState(0);
  const T = 300 + heat * 6;
  const word = heat > 15 ? "Heat flows IN — the system's internal energy rises." : heat < -15 ? "Heat flows OUT — the system's internal energy falls." : "No net heat flow — nothing changes.";
  return (
    <div className="gs-hero-visual">
      <div className="td-boundary-wrap">
        <span className="td-tag td-tag--sys">SYSTEM</span>
        <span className="td-tag td-tag--sur">SURROUNDINGS</span>
        <ParticleBox temp={T} species={[{ n: 30, color: "#fb923c", r: 7 }, { n: 18, color: "#22d3ee", r: 6, M: 12 }]} label="Gas particles in a sealed container, heated or cooled" />
        <span className={`td-flow ${heat > 15 ? "in" : heat < -15 ? "out" : ""}`} aria-hidden="true">{heat > 15 ? "🔥 ➜" : heat < -15 ? "➜ ❄️" : ""}</span>
      </div>
      <Slider label="🔥 Heat in  /  ❄️ Heat out" value={heat} min={-40} max={60} step={5} unit="" tone="#fb923c" onChange={setHeat} />
      <div className="gs-hero-caption">{word}</div>
    </div>
  );
}

/* ---------- open, closed and isolated systems ---------- */

export function SystemTypes() {
  const [id, setId] = useState("open");
  const s = SYSTEM_TYPES.find((x) => x.id === id);
  return (
    <div className="pc-panel">
      <div className="pc-ctl-chips">
        {SYSTEM_TYPES.map((x) => <button key={x.id} className={`pc-chipbtn${id === x.id ? " active" : ""}`} onClick={() => setId(x.id)}>{x.label}</button>)}
      </div>
      <div className="gs-lab" style={{ marginTop: 20 }}>
        <div className="td-sys-stage" aria-hidden="true">
          <svg viewBox="0 0 360 260" className="td-sys-svg">
            <rect x="8" y="8" width="344" height="244" rx="20" className="td-sur-box" />
            <text x="24" y="32" className="td-sys-label">SURROUNDINGS</text>
            <rect x="90" y="70" width="180" height="130" rx="16" className="td-sys-box" style={{ stroke: s.c }} strokeDasharray={s.id === "isolated" ? "0" : "10 6"} strokeWidth={s.id === "isolated" ? 10 : 4} />
            <text x="180" y="108" textAnchor="middle" className="td-sys-label td-sys-name">SYSTEM</text>
            <text x="180" y="132" textAnchor="middle" className="td-sys-label">boundary</text>
            {[0, 1, 2, 3, 4].map((k) => (
              <circle key={`in${k}`} cx={120 + k * 30} cy={165 - (k % 2) * 16} r="7" fill={s.c} className="td-mol" style={{ animationDelay: `${k * -0.3}s` }} />
            ))}
            {s.matter && [0, 1, 2].map((k) => (
              <circle key={`m${k}`} cx={150 + k * 40} cy="78" r="6" fill={s.c} className="td-matter" style={{ animationDelay: `${k * 0.55}s` }} />
            ))}
            {s.energy && (
              <>
                <g className="td-energy">
                  <line x1="22" y1="150" x2="82" y2="150" className="td-energy-line" />
                  <polygon points="88,150 74,141 74,159" className="td-energy-head" />
                  <text x="22" y="140" className="td-sys-label">heat in</text>
                </g>
                <g className="td-energy" style={{ animationDelay: ".9s" }}>
                  <line x1="278" y1="180" x2="338" y2="180" className="td-energy-line" />
                  <polygon points="344,180 330,171 330,189" className="td-energy-head" />
                  <text x="282" y="204" className="td-sys-label">heat out</text>
                </g>
              </>
            )}
            {s.id === "isolated" && <text x="180" y="236" textAnchor="middle" className="td-sys-label">🔒 nothing crosses the wall</text>}
          </svg>
        </div>
        <div>
          <div className="td-cross-row">
            <div className={`td-cross${s.matter ? " yes" : ""}`}><span>Matter</span><b>{s.matter ? "✔ crosses" : "✘ stays in"}</b></div>
            <div className={`td-cross${s.energy ? " yes" : ""}`}><span>Energy</span><b>{s.energy ? "✔ crosses" : "✘ stays in"}</b></div>
          </div>
          <p className="hy-pt al-pop" key={id}><b>{s.label}.</b> Example: {s.eg}.</p>
        </div>
      </div>
    </div>
  );
}

/* ---------- split the sample: intensive and extensive ---------- */

export function PropertySplit() {
  const [part, setPart] = useState(100);
  const f = part / 100;
  const rows = [
    ["Temperature", "300 K", true],
    ["Pressure", "1 atm", true],
    ["Density", "1.00 g mL⁻¹", true],
    ["Mass", `${fmt(200 * f, 0)} g`, false],
    ["Volume", `${fmt(200 * f, 0)} mL`, false],
    ["Internal energy", `${fmt(f * 100, 0)} % of the original`, false],
  ];
  return (
    <div className="pc-panel">
      <div className="gs-lab">
        <div className="td-split-stage" aria-hidden="true">
          <div className="td-beaker"><span className="td-beaker-fill" style={{ height: `${f * 80}%` }} /></div>
          <b className="td-split-label">{part}% of the water kept</b>
        </div>
        <div>
          <Slider label="Keep this much of the sample" value={part} min={10} max={100} step={10} unit="%" tone="#fb923c" onChange={setPart} />
          <div className="td-prop-table">
            {rows.map(([k, v, intensive]) => (
              <div key={k} className={intensive ? "int" : "ext"}>
                <span>{k}</span><b>{v}</b><em>{intensive ? "🔒 unchanged — intensive" : "📉 changes — extensive"}</em>
              </div>
            ))}
          </div>
        </div>
      </div>
      <p className="pc-note">Pour away half the water: the temperature and density stay put, but the mass, volume and energy all halve. Properties that <b>depend on the amount</b> are extensive.</p>
    </div>
  );
}

/* ---------- the P–V diagram: work is an area ---------- */

const PV = { W: 420, H: 300, L: 54, B: 44, T: 14, R: 14 };
const px = (v, vMax) => PV.L + (v / vMax) * (PV.W - PV.L - PV.R);
const py = (p, pMax) => PV.H - PV.B - (p / pMax) * (PV.H - PV.B - PV.T);

function PVAxes({ vMax, pMax }) {
  return (
    <>
      {[0, 1, 2, 3, 4, 5].filter((p) => p <= pMax).map((p) => (
        <g key={`p${p}`}><line x1={PV.L} x2={PV.W - PV.R} y1={py(p, pMax)} y2={py(p, pMax)} className="gs-grid" /><text x={PV.L - 8} y={py(p, pMax) + 4} textAnchor="end">{p}</text></g>
      ))}
      {[0, 1, 2, 3, 4, 5].filter((v) => v <= vMax).map((v) => (
        <text key={`v${v}`} x={px(v, vMax)} y={PV.H - PV.B + 18} textAnchor="middle">{v}</text>
      ))}
      <path d={`M${PV.L},${PV.T}V${PV.H - PV.B}H${PV.W - PV.R}`} className="gs-axis" />
      <text x={(PV.W + PV.L) / 2} y={PV.H - 6} textAnchor="middle" className="gs-axis-name">Volume (L)</text>
      <text transform={`translate(14 ${(PV.H - PV.B) / 2}) rotate(-90)`} textAnchor="middle" className="gs-axis-name">Pressure (atm)</text>
    </>
  );
}

const STEP_CHOICES = [1, 2, 4, 8, 0]; // 0 = reversible (many tiny steps)

export function PVWorkLab() {
  const [steps, setSteps] = useState(1);
  const nRT = 4; // L atm, so 4 L atm = start at 1 L and 4 atm
  const V1 = 1, V2 = 4;
  const N = steps === 0 ? 240 : steps;
  const rects = [];
  let w = 0;
  for (let k = 1; k <= N; k++) {
    const va = V1 + ((V2 - V1) * (k - 1)) / N;
    const vb = V1 + ((V2 - V1) * k) / N;
    const pk = nRT / vb;
    rects.push({ va, vb, pk });
    w -= pk * (vb - va);
  }
  if (steps === 0) w = -nRT * Math.log(V2 / V1); // exact area under the curve
  const wJ = w * L_ATM_TO_J;
  const curvePts = Array.from({ length: 60 }, (_, i) => { const v = V1 + ((V2 - V1) * i) / 59; return `${i ? "L" : "M"}${px(v, 5).toFixed(1)},${py(nRT / v, 5).toFixed(1)}`; }).join("");
  return (
    <div className="pc-panel">
      <p className="pc-note" style={{ marginTop: 0 }}>1 mol of ideal gas expands at constant temperature from <b>1 L (4 atm)</b> to <b>4 L (1 atm)</b>. Choose how it gets there.</p>
      <div className="pc-ctl-chips">
        {STEP_CHOICES.map((n) => <button key={n} className={`pc-chipbtn${steps === n ? " active" : ""}`} onClick={() => setSteps(n)}>{n === 0 ? "Reversible (endless tiny steps)" : n === 1 ? "1 step (against 1 atm)" : `${n} steps`}</button>)}
      </div>
      <div className="gs-lab" style={{ marginTop: 18 }}>
        <svg viewBox={`0 0 ${PV.W} ${PV.H}`} className="gs-graph" role="img" aria-label="Pressure against volume with the work done shown as a shaded area">
          <PVAxes vMax={5} pMax={5} />
          {rects.map((r) => (
            <rect key={`${steps}-${r.va}`} x={px(r.va, 5)} y={py(r.pk, 5)} width={Math.max(px(r.vb, 5) - px(r.va, 5), 0.5)} height={py(0, 5) - py(r.pk, 5)} className="td-work-rect" />
          ))}
          <path d={curvePts} fill="none" stroke="#fb7185" strokeWidth="3" />
          <circle cx={px(V1, 5)} cy={py(4, 5)} r="6" className="gs-dot" />
          <circle cx={px(V2, 5)} cy={py(1, 5)} r="6" className="gs-dot" />
          <text x={px(V1, 5) + 10} y={py(4, 5) - 8} className="gs-axis-name">start</text>
          <text x={px(V2, 5) - 8} y={py(1, 5) - 12} textAnchor="end" className="gs-axis-name">end</text>
        </svg>
        <div>
          <Readout items={[["Work done by the gas", `${fmt(-w, 2)} L atm`, "#fb7185"], ["w (system)", `${sgn(wJ, 0)} J`, "#fb923c"], ["ΔU (ideal gas, same T)", "0 J", "#4ade80"], ["q = ΔU − w", `${sgn(-wJ, 0)} J`, "#a78bfa"]]} />
          <p className="pc-note">The <b>shaded area</b> under the pressure line is the work. Same start, same end, same ΔU — but a different w and q for every route. That is why <b>heat and work are path functions</b>.</p>
        </div>
      </div>
    </div>
  );
}

/* ---------- processes on a P–V diagram ---------- */

export function ProcessLab() {
  const [id, setId] = useState("isothermal");
  const [t, setT] = useState(0); // 0–100 along the path
  const proc = PROCESSES.find((p) => p.id === id);
  const pts = proc.pts;
  const idx = Math.round((t / 100) * (pts.length - 1));
  const [V, P] = pts[idx];
  const T = (300 * P * V) / 4;
  let w = 0;
  for (let k = 1; k <= idx; k++) w -= ((pts[k][1] + pts[k - 1][1]) / 2) * (pts[k][0] - pts[k - 1][0]);
  const dU = 1.5 * (P * V - 4);
  const q = dU - w;
  const j = (x) => (Math.abs(x * L_ATM_TO_J) < 0.5 ? "0" : sgn(x * L_ATM_TO_J, 0));
  const drawn = pts.slice(0, idx + 1).map(([v, p], i) => `${i ? "L" : "M"}${px(v, 5).toFixed(1)},${py(p, 5).toFixed(1)}`).join("");
  const full = pts.map(([v, p], i) => `${i ? "L" : "M"}${px(v, 5).toFixed(1)},${py(p, 5).toFixed(1)}`).join("");
  return (
    <div className="pc-panel">
      <div className="pc-ctl-chips">
        {PROCESSES.map((p) => <button key={p.id} className={`pc-chipbtn${id === p.id ? " active" : ""}`} onClick={() => { setId(p.id); setT(0); }}>{p.icon} {p.label}</button>)}
      </div>
      <div className="td-cond al-pop" key={id}><b>{proc.label}:</b> {proc.cond}</div>
      <div className="gs-lab">
        <div>
          <ParticleBox piston width={V / 4.6} temp={T} species={[{ n: 40, color: "#fb923c", r: 5 }]} label="Gas in a cylinder following the chosen process" />
          <Slider label="Move along the process" value={t} min={0} max={100} step={2} unit="%" tone="#fb923c" onChange={setT} />
        </div>
        <svg viewBox={`0 0 ${PV.W} ${PV.H}`} className="gs-graph" role="img" aria-label={`Pressure–volume diagram of an ${proc.label} process`}>
          <PVAxes vMax={5} pMax={5} />
          <path d={full} fill="none" stroke="#64748b" strokeWidth="3" strokeDasharray="5 6" />
          <path d={drawn} fill="none" stroke="#fb7185" strokeWidth="4" />
          <circle cx={px(pts[0][0], 5)} cy={py(pts[0][1], 5)} r="5" fill="#94a3b8" />
          <circle cx={px(V, 5)} cy={py(P, 5)} r="7" className="gs-dot" />
        </svg>
      </div>
      <Readout items={[["P", `${fmt(P)} atm`, "#fb7185"], ["V", `${fmt(V)} L`, "#22d3ee"], ["T", `${fmt(T, 0)} K`, "#fb923c"], ["w so far", `${j(w)} J`, "#a78bfa"], ["ΔU so far", `${j(dU)} J`, "#4ade80"], ["q so far", `${j(q)} J`, "#facc15"]]} />
      <p className="pc-note"><b>{proc.label}.</b> {proc.note} <span className="hy-extra">numbers: ideal monatomic gas</span></p>
    </div>
  );
}
