import { useState, useCallback } from "react";
import { RotateCcw } from "lucide-react";
import ParticleBox from "./ParticleBox.jsx";
import { R_ATM, STATES, PREDICT } from "../../data/gaseousData.js";

const fmt = (x, d = 2) => (Number.isFinite(x) ? x.toFixed(d) : "—");

export function Slider({ label, value, min, max, step = 1, onChange, unit, tone = "#22d3ee" }) {
  return (
    <label className="gs-slider" style={{ "--c": tone }}>
      <span className="gs-slider-top"><span>{label}</span><b>{value} {unit}</b></span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </label>
  );
}

export function Readout({ items }) {
  return (
    <div className="gs-readout">
      {items.map(([k, v, c]) => (
        <div key={k} style={{ "--c": c }}><span>{k}</span><b>{v}</b></div>
      ))}
    </div>
  );
}

/* A small line graph. curves: [{ pts: [[x, y]], color, dash }], dot: [x, y] */
export function Graph({ xMax, yMax, xMin = 0, yMin = 0, xLabel, yLabel, curves, dot, xTicks = 5, yTicks = 4, marks = [], label }) {
  const W = 420, H = 290, L = 56, B = 44, T = 14, Rm = 14;
  const X = (x) => L + ((x - xMin) / (xMax - xMin)) * (W - L - Rm);
  const Y = (y) => H - B - ((y - yMin) / (yMax - yMin)) * (H - B - T);
  const path = (pts) => pts.map(([x, y], i) => `${i ? "L" : "M"}${X(x).toFixed(1)},${Y(y).toFixed(1)}`).join("");
  const nice = (v) => (Math.abs(v) >= 100 || Number.isInteger(v) ? Math.round(v) : Number(v.toPrecision(2)));
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="gs-graph" role="img" aria-label={label || `${yLabel} plotted against ${xLabel}`}>
      {Array.from({ length: yTicks + 1 }, (_, i) => yMin + ((yMax - yMin) * i) / yTicks).map((v) => (
        <g key={`y${v}`}><line x1={L} x2={W - Rm} y1={Y(v)} y2={Y(v)} className="gs-grid" /><text x={L - 8} y={Y(v) + 4} textAnchor="end">{nice(v)}</text></g>
      ))}
      {Array.from({ length: xTicks + 1 }, (_, i) => xMin + ((xMax - xMin) * i) / xTicks).map((v) => (
        <text key={`x${v}`} x={X(v)} y={H - B + 18} textAnchor="middle">{nice(v)}</text>
      ))}
      <path d={`M${L},${T}V${H - B}H${W - Rm}`} className="gs-axis" />
      {marks.map((m) => (
        <g key={m.text}>
          <line x1={X(m.x)} x2={X(m.x)} y1={Y(yMin)} y2={Y(m.y)} stroke={m.color} strokeDasharray="4 4" />
          <text x={X(m.x)} y={Y(m.y) - 5} textAnchor={X(m.x) > W - 70 ? "end" : "middle"} style={{ fill: m.color }}>{m.text}</text>
        </g>
      ))}
      {curves.map((c, i) => (
        <path key={i} d={path(c.pts.filter(([x, y]) => x >= xMin && x <= xMax && y >= yMin && y <= yMax))} fill="none" stroke={c.color} strokeWidth="3" strokeDasharray={c.dash} />
      ))}
      {dot && <circle cx={X(dot[0])} cy={Y(dot[1])} r="7" className="gs-dot" />}
      <text x={(W + L) / 2} y={H - 6} textAnchor="middle" className="gs-axis-name">{xLabel}</text>
      <text transform={`translate(14 ${(H - B) / 2}) rotate(-90)`} textAnchor="middle" className="gs-axis-name">{yLabel}</text>
    </svg>
  );
}

/* Ask the student to guess before touching the simulation. */
export function Predict({ id }) {
  const p = PREDICT[id];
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
          <b>{pick === p.correct ? "You called it!" : "Good try."}</b> {p.why} Now test it below.
        </div>
      )}
    </div>
  );
}

/* ---------- hero chamber ---------- */

export function HeroChamber() {
  const [temp, setTemp] = useState(300);
  return (
    <div className="gs-hero-visual">
      <ParticleBox temp={temp} species={[{ n: 26, color: "#22d3ee", r: 7 }, { n: 16, color: "#fb923c", r: 8, M: 32 }, { n: 10, color: "#a78bfa", r: 5, M: 6 }]} />
      <Slider label="🌡️ Heat me up" value={temp} min={80} max={900} step={10} unit="K" tone="#fb923c" onChange={setTemp} />
      <div className="gs-hero-caption">{temp < 200 ? "Cold: the particles crawl." : temp < 500 ? "Warm: busy, random motion." : "Hot: faster particles, harder hits."}</div>
    </div>
  );
}

/* ---------- solid / liquid / gas ---------- */

export function StatesCompare() {
  const [id, setId] = useState("gas");
  const s = STATES.find((x) => x.id === id);
  return (
    <div className="pc-panel">
      <div className="pc-ctl-chips">
        {STATES.map((x) => <button key={x.id} className={`pc-chipbtn${id === x.id ? " active" : ""}`} onClick={() => setId(x.id)}>{x.label}</button>)}
      </div>
      <div className="hy-cols" style={{ marginTop: 20 }}>
        <div className={`gs-state gs-state--${id}`} aria-hidden="true">
          {Array.from({ length: 24 }, (_, i) => {
            const col = i % 6, row = Math.floor(i / 6);
            const pos = id === "solid" ? { left: `${20 + col * 10}%`, top: `${48 + row * 12}%` }
              : id === "liquid" ? { left: `${4 + col * 16 + ((i * 7) % 6)}%`, top: `${52 + row * 11 + ((i * 5) % 5)}%` }
              : { left: `${(i * 37 + 5) % 92}%`, top: `${(i * 53 + 7) % 90}%` };
            return <i key={i} style={{ ...pos, animationDelay: `${(i % 7) * -0.4}s` }} />;
          })}
        </div>
        <div className="al-pop" key={id}>
          <div className="gs-big-tag">{s.shape}</div>
          <div className="gs-big-tag alt">{s.volume}</div>
          <p className="hy-pt">{s.note}</p>
        </div>
      </div>
    </div>
  );
}

/* ---------- unit converter ---------- */

const UNITS = {
  temperature: { "°C": [(v) => v + 273.15, (k) => k - 273.15], K: [(v) => v, (k) => k] },
  pressure: { atm: [(v) => v * 101325, (p) => p / 101325], Pa: [(v) => v, (p) => p], kPa: [(v) => v * 1000, (p) => p / 1000], bar: [(v) => v * 100000, (p) => p / 100000], mmHg: [(v) => (v * 101325) / 760, (p) => (p * 760) / 101325] },
  volume: { L: [(v) => v / 1000, (m) => m * 1000], mL: [(v) => v / 1e6, (m) => m * 1e6], "m³": [(v) => v, (m) => m] },
};
const START = { temperature: ["°C", "27"], pressure: ["atm", "1"], volume: ["L", "1"] };

// Very large or small numbers as powers of ten: 1000 -> 1 × 10³
export function Sci({ value, digits = 3 }) {
  const [mantissa, power] = value.toExponential(digits).split("e");
  return <span style={{ whiteSpace: "nowrap" }}>{Number(mantissa)} × 10<sup>{String(Number(power)).replace("-", "−")}</sup></span>;
}

export function UnitConverter() {
  const [kind, setKind] = useState("temperature");
  const [from, setFrom] = useState("°C");
  const [text, setText] = useState("27");
  const num = text.trim() === "" ? NaN : Number(text);
  const base = Number.isFinite(num) ? UNITS[kind][from][0](num) : NaN;
  const show = (x) => (!Number.isFinite(x) ? "—" : Math.abs(x) >= 1000 || (Math.abs(x) < 0.01 && x !== 0) ? <Sci value={x} /> : String(Number(x.toFixed(3))));
  const choose = (k) => { setKind(k); setFrom(START[k][0]); setText(START[k][1]); };
  return (
    <div className="pc-panel">
      <div className="pc-ctl-chips">
        {Object.keys(UNITS).map((k) => <button key={k} className={`pc-chipbtn${kind === k ? " active" : ""}`} onClick={() => choose(k)} style={{ textTransform: "capitalize" }}>{k}</button>)}
      </div>
      <div className="pc-row" style={{ marginTop: 18 }}>
        <input className="hy-inp gs-inp" inputMode="decimal" value={text} onChange={(e) => setText(e.target.value)} aria-label="Value to convert" />
        <select className="hy-sel" value={from} onChange={(e) => setFrom(e.target.value)} aria-label="Unit">
          {Object.keys(UNITS[kind]).map((u) => <option key={u}>{u}</option>)}
        </select>
      </div>
      <Readout items={Object.keys(UNITS[kind]).filter((u) => u !== from).map((u) => [u, show(UNITS[kind][u][1](base)), "#22d3ee"])} />
      {kind === "temperature" && Number.isFinite(base) && base < 0 && <p className="pc-note" style={{ color: "var(--or)" }}>Nothing can be colder than 0 K (−273.15 °C).</p>}
    </div>
  );
}

/* ---------- Boyle ---------- */

export function BoyleLab() {
  const [V, setV] = useState(4);
  const [hits, setHits] = useState(0);
  const onHits = useCallback((h) => setHits(h), []);
  const k = 4; // L·atm: 1 atm at 4 L
  const P = k / V;
  const curve = Array.from({ length: 70 }, (_, i) => 1 + (i * 7) / 69).map((v) => [v, k / v]);
  return (
    <div className="pc-panel">
      <div className="gs-lab">
        <div>
          <ParticleBox piston width={V / 9} onHits={onHits} species={[{ n: 60, color: "#fb7185", r: 5 }]} label="Gas in a cylinder with a movable piston" />
          <Slider label="Push the piston (volume)" value={V} min={1} max={8} step={0.5} unit="L" onChange={setV} />
        </div>
        <Graph xMin={0} xMax={8} yMax={4} xTicks={4} xLabel="Volume (L)" yLabel="Pressure (atm)" curves={[{ pts: curve, color: "#fb7185" }]} dot={[V, P]} />
      </div>
      <Readout items={[["Pressure", `${fmt(P)} atm`, "#fb7185"], ["Volume", `${fmt(V, 1)} L`, "#22d3ee"], ["P × V", `${fmt(P * V, 1)} L atm`, "#4ade80"], ["Hits on the piston each second", hits, "#a78bfa"]]} />
      <p className="pc-note">Squeeze the gas: the piston is hit more often, the pressure rises, but <b>P × V stays the same</b>.</p>
    </div>
  );
}

/* ---------- Charles ---------- */

export function CharlesLab() {
  const [T, setT] = useState(300);
  const V = (3 * T) / 300;
  return (
    <div className="pc-panel">
      <div className="gs-lab">
        <div className="gs-balloon-stage">
          <svg viewBox="0 0 300 300" role="img" aria-label="A balloon that grows as it is heated">
            <g transform={`translate(150 135) scale(${0.32 + 0.68 * Math.cbrt(V / 6)})`}>
              <ellipse cx="0" cy="0" rx="112" ry="126" fill={T < 250 ? "#60a5fa" : T < 420 ? "#fb7185" : "#fb923c"} className="gs-balloon" />
              <ellipse cx="-42" cy="-48" rx="22" ry="34" fill="#fff" opacity=".35" />
              <path d="M-12,124 L0,142 L12,124 Z" fill="#e11d48" />
              <path d="M0,142 q14,20 -4,40" fill="none" stroke="#94a3b8" strokeWidth="3" />
            </g>
            <text x="150" y="290" textAnchor="middle" className="gs-svg-text">{T < 250 ? "❄️ cooling" : T > 420 ? "🔥 heating" : "room"}</text>
          </svg>
          <Slider label="Temperature" value={T} min={100} max={600} step={10} unit="K" tone="#fb923c" onChange={setT} />
        </div>
        <Graph xMax={600} yMax={6} xTicks={6} yTicks={6} xLabel="Temperature (K)" yLabel="Volume (L)" curves={[{ pts: [[100, 1], [600, 6]], color: "#22d3ee" }, { pts: [[0, 0], [100, 1]], color: "#22d3ee", dash: "6 6" }]} dot={[T, V]} />
      </div>
      <Readout items={[["Temperature", `${T} K = ${T - 273} °C`, "#fb923c"], ["Volume", `${fmt(V, 1)} L`, "#22d3ee"], ["V / T", `${fmt(V / T, 3)} L/K`, "#4ade80"]]} />
      <p className="pc-note">The dashed line runs back to <b>zero volume at 0 K (−273.15 °C)</b> — this is how absolute zero was predicted. Real gases turn liquid long before that. <span className="hy-extra">extra</span></p>
    </div>
  );
}

/* ---------- pressure law ---------- */

export function PressureLab() {
  const [T, setT] = useState(300);
  const P = T / 300;
  const angle = -120 + (P / 2.2) * 240;
  return (
    <div className="pc-panel">
      <div className="gs-lab">
        <div>
          <div className={`gs-sealed${T > 450 ? " danger" : ""}`}>
            <ParticleBox temp={T} species={[{ n: 30, color: T > 450 ? "#fb923c" : "#a78bfa" }]} label="Gas in a sealed rigid container" />
          </div>
          <Slider label="Temperature" value={T} min={150} max={600} step={10} unit="K" tone="#fb923c" onChange={setT} />
        </div>
        <div className="gs-gauge">
          <svg viewBox="0 0 220 190" role="img" aria-label={`Pressure gauge reading ${fmt(P)} atm`}>
            <circle cx="110" cy="105" r="80" className="gs-gauge-face" />
            {[0, 0.5, 1, 1.5, 2].map((v) => {
              const a = ((-120 + (v / 2.2) * 240 - 90) * Math.PI) / 180;
              return <text key={v} x={110 + 58 * Math.cos(a)} y={105 + 58 * Math.sin(a) + 5} textAnchor="middle" className="gs-svg-text">{v}</text>;
            })}
            <g style={{ transform: `rotate(${angle}deg)`, transformOrigin: "110px 105px", transition: "transform .4s" }}>
              <line x1="110" y1="105" x2="110" y2="52" stroke="#fb7185" strokeWidth="5" strokeLinecap="round" />
            </g>
            <circle cx="110" cy="105" r="8" fill="#fb7185" />
            <text x="110" y="148" textAnchor="middle" className="gs-svg-text">atm</text>
          </svg>
          <Graph xMax={600} yMax={2} xTicks={3} xLabel="Temperature (K)" yLabel="Pressure (atm)" curves={[{ pts: [[150, 0.5], [600, 2]], color: "#a78bfa" }]} dot={[T, P]} />
        </div>
      </div>
      <Readout items={[["Temperature", `${T} K`, "#fb923c"], ["Pressure", `${fmt(P)} atm`, "#a78bfa"], ["P / T", `${fmt((P / T) * 1000, 2)} × 10⁻³ atm/K`, "#4ade80"]]} />
      {T > 450 && <p className="pc-note al-pop" style={{ color: "var(--or)" }}>⚠️ A real cylinder has a limit. Too much heat can burst it.</p>}
    </div>
  );
}

/* ---------- Avogadro ---------- */

export function AvogadroLab() {
  const [n, setN] = useState(1);
  const V = (n * R_ATM * 300) / 1;
  return (
    <div className="pc-panel">
      <div className="gs-lab">
        <ParticleBox piston width={n / 3.4} species={[{ n: Math.round(n * 18), color: "#4ade80" }]} label="Gas in a cylinder with a freely moving piston" />
        <div>
          <Slider label="Add gas (moles)" value={n} min={0.5} max={3} step={0.5} unit="mol" tone="#4ade80" onChange={setN} />
          <Readout items={[["Moles", `${n} mol`, "#4ade80"], ["Volume at 300 K, 1 atm", `${fmt(V, 1)} L`, "#22d3ee"], ["V / n", `${fmt(V / n, 2)} L/mol`, "#a78bfa"]]} />
          <p className="pc-note">The piston moves freely, so pressure and temperature stay the same. More moles, more volume.</p>
        </div>
      </div>
    </div>
  );
}

/* ---------- combined gas law solver ---------- */

export function CombinedSolver() {
  const [v, setV] = useState({ P1: "1", V1: "2", t1: "27", P2: "2", t2: "127" });
  const [run, setRun] = useState(false);
  const set = (k) => (e) => { setRun(false); setV((s) => ({ ...s, [k]: e.target.value })); };
  const n = Object.fromEntries(Object.entries(v).map(([k, x]) => [k, x.trim() === "" ? NaN : Number(x)]));
  const T1 = n.t1 + 273.15, T2 = n.t2 + 273.15;
  const valid = [n.P1, n.V1, n.P2, T1, T2].every((x) => Number.isFinite(x) && x > 0);
  const V2 = (n.P1 * n.V1 * T2) / (T1 * n.P2);
  const field = (k, label) => (
    <label className="gs-field"><span>{label}</span><input className="hy-inp gs-inp" inputMode="decimal" value={v[k]} onChange={set(k)} /></label>
  );
  return (
    <div className="pc-panel">
      <div className="gs-fields">
        {field("P1", "P₁ (atm)")}{field("V1", "V₁ (L)")}{field("t1", "t₁ (°C)")}{field("P2", "P₂ (atm)")}{field("t2", "t₂ (°C)")}
      </div>
      <button className="pc-btn" onClick={() => setRun(true)}>Solve for V₂</button>
      {run && !valid && <p className="pc-note" style={{ color: "var(--or)" }}>Enter positive pressures and volume, and temperatures above −273.15 °C.</p>}
      {run && valid && (
        <ol className="gs-steps">
          <li style={{ "--i": 0 }}><b>Kelvin first:</b> T₁ = {fmt(T1)} K, T₂ = {fmt(T2)} K</li>
          <li style={{ "--i": 1 }}><b>Formula:</b> P₁V₁/T₁ = P₂V₂/T₂</li>
          <li style={{ "--i": 2 }}><b>Rearrange:</b> V₂ = P₁V₁T₂ / (T₁P₂) = ({n.P1} × {n.V1} × {fmt(T2)}) / ({fmt(T1)} × {n.P2})</li>
          <li style={{ "--i": 3 }} className="ans"><b>Answer:</b> V₂ = {fmt(V2)} L</li>
        </ol>
      )}
    </div>
  );
}

/* ---------- PV = nRT ---------- */

const UNKNOWN = [
  { id: "P", label: "Pressure", unit: "atm" },
  { id: "V", label: "Volume", unit: "L" },
  { id: "n", label: "Moles", unit: "mol" },
  { id: "T", label: "Temperature", unit: "K" },
];
const RANGE = { P: [0.5, 10, 0.5], V: [1, 60, 1], n: [0.5, 5, 0.5], T: [100, 800, 10] };

export function IdealGasCalc() {
  const [want, setWant] = useState("V");
  const [s, setS] = useState({ P: 1, V: 24, n: 1, T: 300 });
  const result = want === "P" ? (s.n * R_ATM * s.T) / s.V
    : want === "V" ? (s.n * R_ATM * s.T) / s.P
    : want === "n" ? (s.P * s.V) / (R_ATM * s.T)
    : (s.P * s.V) / (s.n * R_ATM);
  const formula = { P: "P = nRT / V", V: "V = nRT / P", n: "n = PV / RT", T: "T = PV / nR" }[want];
  const u = UNKNOWN.find((x) => x.id === want);
  return (
    <div className="pc-panel">
      <div className="pc-ctl-row">
        <span className="pc-ctl-label">Find</span>
        <div className="pc-ctl-chips">
          {UNKNOWN.map((x) => <button key={x.id} className={`pc-chipbtn${want === x.id ? " active" : ""}`} onClick={() => setWant(x.id)}>{x.label}</button>)}
        </div>
      </div>
      <div className="gs-lab">
        <div>
          {UNKNOWN.filter((x) => x.id !== want).map((x) => (
            <Slider key={x.id} label={x.label} value={s[x.id]} min={RANGE[x.id][0]} max={RANGE[x.id][1]} step={RANGE[x.id][2]} unit={x.unit} onChange={(val) => setS((o) => ({ ...o, [x.id]: val }))} />
          ))}
        </div>
        <div className="gs-answer-card">
          <div className="f">{formula}</div>
          <div className="v">{fmt(result, want === "T" ? 0 : 2)} <small>{u.unit}</small></div>
          <div className="r">R = 0.0821 L atm mol⁻¹ K⁻¹</div>
        </div>
      </div>
    </div>
  );
}

/* ---------- which R? ---------- */

const R_CASES = [
  { q: "P in Pa, V in m³ (energy in joules)", a: 0 },
  { q: "P in atm, V in litres", a: 1 },
  { q: "P in bar, V in litres", a: 2 },
];
const R_VALUES = ["8.314 J mol⁻¹ K⁻¹", "0.0821 L atm mol⁻¹ K⁻¹", "0.08314 L bar mol⁻¹ K⁻¹"];

export function PickR() {
  const [pick, setPick] = useState({});
  const done = R_CASES.every((c, i) => pick[i] === c.a);
  return (
    <div className="pc-panel">
      {R_CASES.map((c, i) => (
        <div className="pc-ctl-row" key={c.q}>
          <span className="gs-rq">{c.q}</span>
          <select className={`hy-sel${pick[i] === undefined ? "" : pick[i] === c.a ? " ok" : " bad"}`} value={pick[i] ?? ""} onChange={(e) => setPick((p) => ({ ...p, [i]: e.target.value === "" ? undefined : Number(e.target.value) }))} aria-label={c.q}>
            <option value="">Which R?</option>
            {R_VALUES.map((r, j) => <option key={r} value={j}>{r}</option>)}
          </select>
        </div>
      ))}
      <div className="pc-row">
        {done && <span style={{ color: "var(--gr)", fontWeight: 700 }}>All matched. Units first, then R.</span>}
        <button className="pc-btn ghost" onClick={() => setPick({})}><RotateCcw size={16} /> Reset</button>
      </div>
    </div>
  );
}

/* ---------- molar volume and density ---------- */

export function DensityCards() {
  const [M, setM] = useState(28);
  const d = (1 * M) / (R_ATM * 273.15);
  return (
    <div className="pc-panel">
      <div className="gs-lab">
        <div className="gs-cube-stage" aria-hidden="true">
          <div className="gs-cube"><span>22.4 L</span><small>1 mole of any ideal gas</small><small>273.15 K · 1 atm</small></div>
        </div>
        <div>
          <div className="pc-ctl-chips">
            {[["H₂", 2], ["He", 4], ["N₂", 28], ["O₂", 32], ["CO₂", 44]].map(([f, m]) => (
              <button key={f} className={`pc-chipbtn${M === m ? " active" : ""}`} onClick={() => setM(m)}>{f}</button>
            ))}
          </div>
          <Readout items={[["Molar mass", `${M} g/mol`, "#a78bfa"], ["Mass in the box", `${M} g`, "#4ade80"], ["Density d = PM/RT", `${fmt(d)} g/L`, "#fb923c"]]} />
          <p className="pc-note">Same volume, same number of molecules — only the mass changes. Air is about 1.29 g/L, so gases lighter than that rise. <span className="hy-extra">extra</span></p>
        </div>
      </div>
    </div>
  );
}
