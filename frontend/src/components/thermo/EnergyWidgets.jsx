import { useState } from "react";
import { RotateCcw } from "lucide-react";
import ParticleBox from "../gaseous/ParticleBox.jsx";
import { Slider, Readout } from "../gaseous/LawWidgets.jsx";
import { ENTH_TYPES, HF_REACTIONS, R_SI } from "../../data/thermoData.js";

const fmt = (x, d = 1) => (Number.isFinite(x) ? x.toFixed(d).replace("-", "−") : "—");
const sgn = (x, d = 0) => `${x > 0 ? "+" : x < 0 ? "−" : ""}${Math.abs(x).toFixed(d)}`;
const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));

/* ---------- first law lab ---------- */

const FIRST_PRESETS = [
  { id: "ex1", label: "Worked example 1", q: 500, w: 200 },
  { id: "expand", label: "Gas absorbs heat and expands", q: 500, w: -200 },
  { id: "compress", label: "Gas squeezed, loses heat", q: -300, w: 100 },
  { id: "iso", label: "Isolated: q = 0, w = 0", q: 0, w: 0 },
  { id: "adi", label: "Adiabatic expansion (q = 0)", q: 0, w: -300 },
];

export function FirstLawLab() {
  const [q, setQ] = useState(500);
  const [w, setW] = useState(200);
  const dU = q + w;
  const U0 = 1000;
  const U = clamp(U0 + dU, 0, 2200);
  const T = clamp(300 + dU * 0.3, 100, 800);
  const verdict = dU > 0 ? "The energy stored in the system goes UP." : dU < 0 ? "The energy stored in the system goes DOWN." : "The internal energy is unchanged.";
  return (
    <div className="pc-panel">
      <div className="pc-ctl-chips">
        {FIRST_PRESETS.map((p) => <button key={p.id} className={`pc-chipbtn${q === p.q && w === p.w ? " active" : ""}`} onClick={() => { setQ(p.q); setW(p.w); }}>{p.label}</button>)}
      </div>
      <div className="gs-lab" style={{ marginTop: 18 }}>
        <div>
          <ParticleBox piston width={clamp(0.5 - w / 2400, 0.3, 0.7)} temp={T} species={[{ n: 36, color: "#fb923c", r: 5 }]} label="Gas whose energy changes with heat and work" />
          <div className="td-arrows">
            <span className={`td-arrow ${q > 0 ? "in" : q < 0 ? "out" : ""}`}>🔥 heat {q > 0 ? "flows in" : q < 0 ? "flows out" : "— none"}</span>
            <span className={`td-arrow ${w > 0 ? "in" : w < 0 ? "out" : ""}`}>⚙️ work {w > 0 ? "done ON the gas" : w < 0 ? "done BY the gas" : "— none"}</span>
          </div>
        </div>
        <div>
          <Slider label="Heat, q" value={q} min={-600} max={600} step={50} unit="J" tone="#fb7185" onChange={setQ} />
          <Slider label="Work, w" value={w} min={-600} max={600} step={50} unit="J" tone="#22d3ee" onChange={setW} />
          <div className="td-ubar" aria-hidden="true">
            <span style={{ width: `${(Math.min(U0, U) / 2200) * 100}%`, background: "#64748b" }} />
            <span style={{ width: `${(Math.abs(U - U0) / 2200) * 100}%`, background: dU >= 0 ? "#4ade80" : "#fb7185" }} />
          </div>
          <div className="td-ubar-cap">Internal energy of the system: start 1000 J → now {fmt(U0 + dU, 0)} J</div>
        </div>
      </div>
      <div className="hy-eqline">ΔU = q + w = ({sgn(q)}) + ({sgn(w)}) = <b>{sgn(dU)} J</b></div>
      <p className="pc-note">{verdict} q is + when heat is absorbed; w is + when work is done <b>on</b> the system.</p>
    </div>
  );
}

/* ---------- exothermic and endothermic energy profiles ---------- */

const PROFILES = {
  exo: { label: "🔥 Exothermic", eq: "CH₄(g) + 2O₂(g) → CO₂(g) + 2H₂O(l)", dH: -890, left: "Reactants", right: "Products", ex: "Combustion of methane" },
  endo: { label: "❄️ Endothermic", eq: "CaCO₃(s) → CaO(s) + CO₂(g)", dH: 178, left: "Reactant", right: "Products", ex: "Thermal decomposition of calcium carbonate" },
};

export function EnthalpyProfile() {
  const [kind, setKind] = useState("exo");
  const p = PROFILES[kind];
  const exo = kind === "exo";
  const yR = exo ? 70 : 180;
  const yP = exo ? 180 : 70;
  const therm = exo ? 78 : 22; // thermometer fill % of the surroundings
  return (
    <div className="pc-panel">
      <div className="pc-ctl-chips">
        {Object.entries(PROFILES).map(([k, v]) => <button key={k} className={`pc-chipbtn${kind === k ? " active" : ""}`} onClick={() => setKind(k)}>{v.label}</button>)}
      </div>
      <div className="gs-lab" style={{ marginTop: 18 }}>
        <svg viewBox="0 0 400 260" className="gs-graph" role="img" aria-label={`Enthalpy diagram of an ${exo ? "exothermic" : "endothermic"} reaction`}>
          <path d="M44,12 V232 H388" className="gs-axis" />
          <text transform="translate(16 126) rotate(-90)" textAnchor="middle" className="gs-axis-name">Enthalpy, H</text>
          <line x1="70" x2="170" y1={yR} y2={yR} stroke="#fb923c" strokeWidth="6" strokeLinecap="round" />
          <line x1="260" x2="360" y1={yP} y2={yP} stroke="#22d3ee" strokeWidth="6" strokeLinecap="round" />
          <line x1="170" x2="260" y1={yR} y2={yP} stroke="#64748b" strokeWidth="2" strokeDasharray="5 5" />
          <text x="120" y={yR + (exo ? -14 : 28)} textAnchor="middle" className="gs-axis-name">{p.left}</text>
          <text x="310" y={yP + (exo ? 28 : -14)} textAnchor="middle" className="gs-axis-name">{p.right}</text>
          <g className="td-dh-arrow" key={kind}>
            <line x1="215" x2="215" y1={yR + (exo ? 4 : -4)} y2={yP + (exo ? -8 : 8)} stroke="#facc15" strokeWidth="4" />
            <polygon points={exo ? "215,176 207,160 223,160" : "215,74 207,90 223,90"} fill="#facc15" />
            <text x="228" y="130" className="td-dh-text">ΔH {sgn(p.dH)} kJ</text>
          </g>
        </svg>
        <div>
          <div className="td-therm-row">
            <div className="td-therm" aria-hidden="true"><i style={{ height: `${therm}%`, background: exo ? "#fb7185" : "#38bdf8" }} /></div>
            <div>
              <div className="gs-big-tag" style={{ background: exo ? "rgba(251,113,133,.2)" : "rgba(56,189,248,.2)" }}>{exo ? "Heat is released" : "Heat is absorbed"}</div>
              <p className="hy-pt">The surroundings <b>{exo ? "get warmer" : "get cooler"}</b>. {exo ? "The system gives out heat, so ΔH is negative." : "The system takes in heat, so ΔH is positive."}</p>
            </div>
          </div>
          <div className="hy-eqline">{p.eq}</div>
          <p className="pc-note">{p.ex}: ΔH ≈ {sgn(p.dH)} kJ mol⁻¹ (typical value).</p>
        </div>
      </div>
    </div>
  );
}

/* ---------- ΔH = ΔU + Δn(g)RT ---------- */

export function DeltaHCalc() {
  const [dU, setDU] = useState(-100);
  const [dn, setDn] = useState(2);
  const [T, setT] = useState(300);
  const work = (dn * R_SI * T) / 1000;
  const dH = dU + work;
  const span = Math.max(Math.abs(dU), Math.abs(work), Math.abs(dH), 1);
  const bar = (v, c) => <i style={{ width: `${(Math.abs(v) / span) * 100}%`, background: c }} />;
  return (
    <div className="pc-panel">
      <div className="gs-lab">
        <div>
          <Slider label="Internal energy change, ΔU" value={dU} min={-300} max={300} step={10} unit="kJ mol⁻¹" tone="#fb7185" onChange={setDU} />
          <Slider label="Δn(g) = gas products − gas reactants" value={dn} min={-3} max={4} step={1} unit="mol" tone="#22d3ee" onChange={setDn} />
          <Slider label="Temperature" value={T} min={200} max={1000} step={50} unit="K" tone="#fb923c" onChange={setT} />
        </div>
        <div className="gs-answer-card">
          <div className="f">ΔH = ΔU + Δn(g)RT</div>
          <div className="v">{fmt(dH, 2)} <small>kJ mol⁻¹</small></div>
          <div className="r">R = 8.314 J mol⁻¹ K⁻¹</div>
        </div>
      </div>
      {[["ΔU", dU, "#fb7185"], ["Δn(g)RT", work, "#22d3ee"], ["ΔH", dH, "#4ade80"]].map(([k, v, c]) => (
        <div className="gs-hbar" key={k}><span>{k}</span><div>{bar(v, c)}</div><b>{sgn(v, 2)} kJ</b></div>
      ))}
      <p className="pc-note">{dn === 0 ? "No change in the number of gas moles, so ΔH = ΔU." : dn > 0 ? "More gas is made, so the system must push the surroundings back: ΔH is higher than ΔU." : "Gas is used up, so the surroundings do work on the system: ΔH is lower than ΔU."} (Use this for ideal gases.)</p>
      <button className="pc-btn ghost" onClick={() => { setDU(-100); setDn(2); setT(300); }}>Load worked example 5</button>
    </div>
  );
}

/* ---------- the thermochemical equation machine ---------- */

const coef = (c) => {
  const r = Math.round(c * 1000) / 1000;
  if (r === 1) return "";
  const fr = { 0.125: "⅛", 0.25: "¼", 0.375: "⅜", 0.5: "½", 0.625: "⅝", 0.75: "¾", 0.875: "⅞" };
  const whole = Math.floor(r);
  const rest = Math.round((r - whole) * 1000) / 1000;
  if (rest === 0) return String(whole);
  return `${whole ? whole : ""}${fr[rest] || rest}`;
};

export function EquationMachine() {
  const [f, setF] = useState(1);
  const [rev, setRev] = useState(false);
  const base = { dH: -285.8 };
  const left = [{ s: "H₂(g)", n: 1 }, { s: "O₂(g)", n: 0.5 }];
  const right = [{ s: "H₂O(l)", n: 1 }];
  const [L, R] = rev ? [right, left] : [left, right];
  const side = (arr) => arr.map((x, i) => <span key={x.s}>{i ? " + " : ""}<b>{coef(x.n * f)}</b>{x.s}</span>);
  const dH = (rev ? -1 : 1) * base.dH * f;
  return (
    <div className="pc-panel">
      <div className="td-eq-screen" key={`${rev}${f}`}>
        <div className="td-eq">{side(L)} <span className="td-eq-arrow">→</span> {side(R)}</div>
        <div className="td-eq-dh" style={{ color: dH < 0 ? "#fb7185" : "#22d3ee" }}>ΔH = {sgn(dH, 1)} kJ</div>
      </div>
      <div className="pc-row">
        <button className="pc-btn" onClick={() => setRev((r) => !r)}>⇄ Reverse it</button>
        <button className="pc-btn" disabled={f >= 8} onClick={() => setF((x) => x * 2)}>× 2</button>
        <button className="pc-btn" disabled={f <= 0.5} onClick={() => setF((x) => x / 2)}>÷ 2</button>
        <button className="pc-btn ghost" onClick={() => { setF(1); setRev(false); }}><RotateCcw size={16} /> Reset</button>
      </div>
      <p className="pc-note">Reversing the equation <b>flips the sign</b> of ΔH. Multiplying every coefficient by a factor multiplies ΔH by the <b>same factor</b>. Physical states must always be written. (ΔH of formation of liquid water ≈ −285.8 kJ mol⁻¹.)</p>
    </div>
  );
}

/* ---------- named enthalpy changes ---------- */

export function EnthalpyTypes() {
  const [id, setId] = useState("formation");
  const e = ENTH_TYPES.find((x) => x.id === id);
  return (
    <div className="pc-panel">
      <div className="pc-ctl-chips">
        {ENTH_TYPES.map((x) => <button key={x.id} className={`pc-chipbtn${id === x.id ? " active" : ""}`} onClick={() => setId(x.id)}>{x.label}</button>)}
      </div>
      <div className="td-ent al-pop" key={id}>
        <h4>Enthalpy of {e.label.toLowerCase()}</h4>
        <p>{e.def}</p>
        <div className="hy-eqline">{e.eq}</div>
        <div className="td-ent-val">{e.val}</div>
      </div>
      <p className="pc-note">Values are typical data-table numbers, shown for feel — your textbook may round them differently. <span className="hy-extra">extra</span></p>
    </div>
  );
}

/* ---------- reaction enthalpy from formation enthalpies ---------- */

export function HfCalc() {
  const [id, setId] = useState("ch4");
  const [shown, setShown] = useState(0);
  const r = HF_REACTIONS.find((x) => x.id === id);
  const sum = (arr) => arr.reduce((s, x) => s + x.nu * x.hf, 0);
  const sP = sum(r.products), sR = sum(r.reactants);
  const dH = sP - sR;
  const term = (x) => `${x.nu > 1 ? `${x.nu} × ` : ""}(${fmt(x.hf, 1)})`;
  const steps = [
    ["Products", `Σ ν ΔHf = ${r.products.map(term).join(" + ")} = ${fmt(sP, 1)} kJ`],
    ["Reactants", `Σ ν ΔHf = ${r.reactants.map(term).join(" + ")} = ${fmt(sR, 1)} kJ`],
    ["Subtract", `ΔH = ${fmt(sP, 1)} − (${fmt(sR, 1)})`],
    ["Answer", `ΔH = ${sgn(dH, 1)} kJ — ${dH < 0 ? "exothermic" : "endothermic"}`],
  ];
  return (
    <div className="pc-panel">
      <div className="pc-ctl-chips">
        {HF_REACTIONS.map((x) => <button key={x.id} className={`pc-chipbtn${id === x.id ? " active" : ""}`} onClick={() => { setId(x.id); setShown(0); }}>{x.label}</button>)}
      </div>
      <div className="hy-eqline">{r.eq}</div>
      <div className="td-hf-table">
        {[...r.reactants.map((x) => ({ ...x, side: "Reactant" })), ...r.products.map((x) => ({ ...x, side: "Product" }))].map((x) => (
          <div key={x.f + x.side}><span>{x.f}</span><em>{x.side}</em><b>ΔHf = {fmt(x.hf, 1)}</b></div>
        ))}
      </div>
      <ol className="gs-steps">
        {steps.slice(0, shown).map(([k, v], i) => <li key={k} style={{ "--i": 0 }} className={i === steps.length - 1 ? "ans" : ""}><b>{k}:</b> {v}</li>)}
      </ol>
      <div className="pc-row">
        {shown < steps.length
          ? <button className="pc-btn" onClick={() => setShown((s) => s + 1)}>{shown === 0 ? "Calculate step by step" : "Next step"}</button>
          : <button className="pc-btn ghost" onClick={() => setShown(0)}><RotateCcw size={16} /> Hide the working</button>}
      </div>
      <p className="pc-note">ΔH(reaction) = Σ[coefficient × ΔHf(products)] − Σ[coefficient × ΔHf(reactants)]. Elements in their most stable standard state (O₂, N₂, H₂) have ΔHf = 0. Data are in kJ mol⁻¹.</p>
      <Readout items={[["Σ products", `${fmt(sP, 1)} kJ`, "#22d3ee"], ["Σ reactants", `${fmt(sR, 1)} kJ`, "#fb923c"], ["ΔH", `${sgn(dH, 1)} kJ`, "#4ade80"]]} />
    </div>
  );
}
