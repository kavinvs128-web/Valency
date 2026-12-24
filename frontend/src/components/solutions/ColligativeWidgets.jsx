import { useState } from "react";
import { Slider, Readout } from "../gaseous/LawWidgets.jsx";
import { SOLVENTS, SOLUTES_COLL, I_CASES, iFactor, osmotic } from "./model.js";

const SUPS = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const sci = (x) => {
  if (!Number.isFinite(x)) return "—";
  if (x === 0) return "0";
  if (Math.abs(x) >= 100000 || Math.abs(x) < 0.001) {
    const [m, e] = x.toExponential(2).split("e");
    return `${m} × 10${[...String(Number(e))].map((c) => (c === "-" ? "⁻" : SUPS[c])).join("")}`;
  }
  return Number(x.toPrecision(3)).toString();
};
const minus = (x) => (x < 0 ? `−${Math.abs(x)}` : String(x));

/* A number line with the pure-solvent mark and the solution mark; labels sit on the outer sides so they never collide. */
function Scale({ low, high, pure, sol, unitLabel, tone }) {
  const pos = (v) => `${Math.max(0, Math.min(100, ((v - low) / (high - low)) * 100))}%`;
  const pureSide = sol >= pure ? "l" : "r";
  const solSide = sol >= pure ? "r" : "l";
  return (
    <div className="so-scale">
      <div className="so-scale-bar" />
      <span className={`so-scale-mark ${pureSide}`} style={{ left: pos(pure), "--c": "var(--tx)" }}><b>pure</b><i>{minus(Number(pure.toFixed(2)))} {unitLabel}</i></span>
      <span className={`so-scale-mark ${solSide}`} style={{ left: pos(sol), "--c": tone }}><b>solution</b><i>{minus(Number(sol.toFixed(2)))} {unitLabel}</i></span>
    </div>
  );
}

/* ---------- boiling-point elevation and freezing-point depression ---------- */

export function BoilFreezeLab() {
  const [vi, setVi] = useState(0);
  const [si, setSi] = useState(0);
  const [m, setM] = useState(0.5);
  const v = SOLVENTS[vi];
  const water = v.id === "water";
  const s = water ? SOLUTES_COLL[si] : SOLUTES_COLL[0];
  const eff = s.i * m;
  const dTb = v.kb * eff;
  const dTf = v.kf * eff;
  const preset = (vIdx, sIdx, mol) => { setVi(vIdx); setSi(sIdx); setM(mol); };
  return (
    <div className="pc-panel">
      <div className="pc-ctl-chips">
        {SOLVENTS.map((x, i) => <button key={x.id} className={`pc-chipbtn${vi === i ? " active" : ""}`} onClick={() => setVi(i)}>{x.name}</button>)}
      </div>
      <div className="pc-ctl-chips">
        {SOLUTES_COLL.map((x, i) => <button key={x.id} className={`pc-chipbtn${(water ? si : 0) === i ? " active" : ""}`} disabled={!water && i > 0} onClick={() => setSi(i)}>{x.name}</button>)}
      </div>
      <Slider label="Molality of the solute" value={m} min={0} max={3} step={0.05} unit="mol/kg" tone="#fb923c" onChange={(x) => setM(Math.round(x * 100) / 100)} />
      <p className="pc-note" style={{ marginTop: 0 }}>{s.name}: {s.note}. Particles per kg of solvent: <b>{sci(eff)} mol</b>{water ? "" : " (ionic solutes are only offered in water)"}.</p>
      <div className="pc-two">
        <div>
          <h3 style={{ marginTop: 0 }}>🔥 Boiling point</h3>
          <Scale low={v.tb - 1} high={v.tb + 14} pure={v.tb} sol={v.tb + dTb} unitLabel="°C" tone="#fb923c" />
          <div className="hy-eqline">ΔTb = Kb m = {v.kb} × {sci(eff)} = <b>{sci(dTb)} K</b></div>
        </div>
        <div>
          <h3 style={{ marginTop: 0 }}>🧊 Freezing point</h3>
          <Scale low={v.tf - 17} high={v.tf + 1} pure={v.tf} sol={v.tf - dTf} unitLabel="°C" tone="#22d3ee" />
          <div className="hy-eqline">ΔTf = Kf m = {v.kf} × {sci(eff)} = <b>{sci(dTf)} K</b></div>
        </div>
      </div>
      <Readout items={[["Boils at", `${(v.tb + dTb).toFixed(2)} °C`, "#fb923c"], ["Freezes at", `${(v.tf - dTf).toFixed(2)} °C`, "#22d3ee"], ["Kb", `${v.kb} K kg/mol`, "#fb923c"], ["Kf", `${v.kf} K kg/mol`, "#22d3ee"]]} />
      <h3>Try a real situation</h3>
      <div className="pc-ctl-chips">
        <button className="pc-chipbtn" onClick={() => preset(0, 1, 2)}>🧂 Salty ice (2 mol/kg NaCl)</button>
        <button className="pc-chipbtn" onClick={() => preset(0, 0, 5)}>🚗 Antifreeze (5 mol/kg, one particle each)</button>
        <button className="pc-chipbtn" onClick={() => preset(1, 0, 1)}>🧪 1 mol/kg in benzene</button>
      </div>
      <p className="pc-note">Only the <b>number of particles</b> matters, not their kind: this is what “colligative” means. Constants are standard textbook values; the formulas hold for dilute solutions. Real salt solutions deviate somewhat from full dissociation.</p>
    </div>
  );
}

/* ---------- osmosis and osmotic pressure ---------- */

export function OsmosisLab() {
  const [C, setC] = useState(0.1);
  const [T, setT] = useState(298);
  const [P, setP] = useState(0);
  const pi = osmotic(C, T);
  const net = pi - P;
  const eq = Math.abs(net) < 0.05 * Math.max(pi, 0.5);
  const dir = eq ? "none" : net > 0 ? "in" : "out";
  const arrows = dir === "none" ? 0 : Math.min(5, 1 + Math.round(Math.abs(net) / Math.max(pi, 1) * 3));
  const quick = (id) => setP(id === "osm" ? 0 : id === "stop" ? Math.round(pi * 10) / 10 : Math.round(pi * 1.8 * 10) / 10);
  return (
    <div className="pc-panel">
      <div className="pc-ctl-chips">
        <button className="pc-chipbtn" onClick={() => quick("osm")}>1 · Plain osmosis (no extra pressure)</button>
        <button className="pc-chipbtn" onClick={() => quick("stop")}>2 · Stop it (P = π)</button>
        <button className="pc-chipbtn" onClick={() => quick("rev")}>3 · Reverse it (P &gt; π)</button>
      </div>
      <div className="so-osmo" role="img" aria-label={dir === "in" ? "Water moves into the solution" : dir === "out" ? "Water is pushed out of the solution" : "No net movement of water"}>
        <div className="so-osmo-side water">
          <b>Pure water</b>
          {Array.from({ length: 14 }, (_, i) => <i key={i} className="so-dot w" style={{ left: `${8 + ((i * 37) % 80)}%`, top: `${20 + ((i * 53) % 65)}%` }} />)}
        </div>
        <div className="so-membrane">
          <span className="so-membrane-label">semipermeable membrane</span>
          <div className={`so-flow ${dir}`}>{Array.from({ length: arrows }, (_, i) => <em key={i} style={{ animationDelay: `${-i * 0.35}s` }}>{dir === "out" ? "◀" : "▶"}</em>)}</div>
        </div>
        <div className="so-osmo-side sol">
          <b>Solution</b>
          {Array.from({ length: 14 }, (_, i) => <i key={`w${i}`} className="so-dot w" style={{ left: `${8 + ((i * 41) % 70)}%`, top: `${20 + ((i * 47) % 65)}%` }} />)}
          {Array.from({ length: Math.max(1, Math.round(C * 40)) }, (_, i) => <i key={`s${i}`} className="so-dot s" style={{ left: `${10 + ((i * 29) % 70)}%`, top: `${22 + ((i * 59) % 62)}%` }} />)}
          <div className="so-press" style={{ transform: `translateY(${Math.min(P, 40) * 0.9}px)` }}><span>P = {P.toFixed(1)} atm</span></div>
        </div>
      </div>
      <Slider label="Solution concentration, C" value={C} min={0.01} max={0.5} step={0.01} unit="mol/L" tone="#fb923c" onChange={setC} />
      <Slider label="Temperature" value={T} min={273} max={323} step={5} unit="K" tone="#a78bfa" onChange={setT} />
      <Slider label="Pressure pushed on the solution" value={P} min={0} max={40} step={0.5} unit="atm" tone="#22d3ee" onChange={setP} />
      <Readout items={[["Osmotic pressure π = CRT", `${pi.toFixed(2)} atm`, "#fb923c"], ["Applied pressure P", `${P.toFixed(1)} atm`, "#22d3ee"], ["π − P", `${net.toFixed(2)} atm`.replace("-", "−"), "#facc15"]]} />
      <div className={`eq-status${eq ? " on" : ""}`}>
        {dir === "in" && "Osmosis: pure water flows through the membrane into the more concentrated solution."}
        {dir === "none" && "Balanced: P = π, so there is no net flow. π is the minimum pressure needed to stop osmosis."}
        {dir === "out" && "Reverse osmosis: P is greater than π, so water is forced out of the solution, leaving the solute behind."}
      </div>
      <ol className="gs-steps">
        <li><b>Formula:</b> π = CRT = (n ÷ V) R T</li>
        <li className="ans"><b>π</b> = {C} × 0.08206 × {T} = <b>{pi.toFixed(2)} atm</b></li>
      </ol>
    </div>
  );
}

/* ---------- a cell in different salt solutions ---------- */

export function CellLab() {
  const [c, setC] = useState(0.9);
  const iso = 0.9;
  const scale = c <= 0.05 ? 1.6 : Math.max(0.55, Math.min(1.6, (iso / c) ** 0.5));
  const burst = c < 0.3;
  const state = Math.abs(c - iso) < 0.08 ? "iso" : c < iso ? "hypo" : "hyper";
  const text = {
    iso: ["Isotonic", "Same concentration inside and out. Water moves both ways at equal rates, so the cell keeps its shape. A 0.9 % w/v NaCl solution (normal saline) matches blood.", "#4ade80"],
    hypo: [burst ? "Hypotonic: the cell bursts" : "Hypotonic", "The outside is more dilute than the cell contents, so water flows in and the cell swells.", "#22d3ee"],
    hyper: ["Hypertonic", "The outside is more concentrated, so water flows out and the cell shrinks.", "#fb923c"],
  }[state];
  return (
    <div className="pc-panel">
      <Slider label="NaCl outside the cell (w/v)" value={c} min={0} max={2.5} step={0.1} unit="%" tone="#22d3ee" onChange={(v) => setC(Math.round(v * 10) / 10)} />
      <div className="so-cell-stage">
        <div className={`so-cell${burst ? " burst" : ""}`} style={{ width: `${110 * scale}px`, height: `${110 * scale}px`, borderColor: text[2] }}>
          <span>{burst ? "💥" : state === "hyper" ? "😖" : state === "hypo" ? "😮" : "😊"}</span>
        </div>
        <div className="so-cell-arrows" style={{ color: text[2] }}>{state === "hypo" ? "water → in" : state === "hyper" ? "water → out" : "water ⇄ balanced"}</div>
      </div>
      <div className="eq-status on" style={{ borderColor: text[2] }}><b style={{ color: text[2] }}>{text[0]}.</b> {text[1]}</div>
      <p className="pc-note">A simple picture of the idea, not a measured curve. Osmotic pressure matters in every living cell, and it is why saline drips are made at 0.9 %.</p>
    </div>
  );
}

/* ---------- a reverse-osmosis plant ---------- */

const FEEDS = [
  { id: "brackish", name: "Brackish water", c: 0.05 },
  { id: "well", name: "Salty well water", c: 0.15 },
  { id: "sea", name: "Seawater", c: 0.55 },
];

export function RoPlant() {
  const [fi, setFi] = useState(2);
  const [P, setP] = useState(40);
  const feed = FEEDS[fi];
  const pi = osmotic(2 * feed.c, 298); // NaCl gives two particles per formula unit
  const flux = Math.max(0, (P - pi) * 1.5); // L per m² per hour, simple model
  const level = P <= pi ? "none" : P < pi * 1.2 ? "low" : "good";
  return (
    <div className="pc-panel">
      <div className="pc-ctl-chips">
        {FEEDS.map((f, i) => <button key={f.id} className={`pc-chipbtn${fi === i ? " active" : ""}`} onClick={() => setFi(i)}>{f.name}</button>)}
      </div>
      <Slider label="Pump pressure on the salty side" value={P} min={0} max={80} step={1} unit="atm" tone="#22d3ee" onChange={setP} />
      <div className="so-ro">
        <div className="so-ro-tank feed"><b>Salty feed</b><span>≈ {feed.c} M NaCl</span><em>π ≈ {pi.toFixed(1)} atm</em></div>
        <div className={`so-ro-mem ${level}`}><span>membrane</span><i>{level === "none" ? "✖" : "▶"}</i></div>
        <div className="so-ro-tank clean"><b>Fresh water</b><span>{flux.toFixed(1)} L / m² / h</span><div className="so-ro-drops">{Array.from({ length: Math.min(8, Math.round(flux / 6)) }, (_, i) => <i key={i} style={{ animationDelay: `${-i * 0.3}s` }} />)}</div></div>
      </div>
      <div className={`eq-status${level === "good" ? " on" : ""}`}>
        {level === "none" ? `P (${P} atm) is not above π (${pi.toFixed(1)} atm): the water cannot be pushed through. Raise the pressure.` : level === "low" ? "Just above π: a trickle of fresh water." : "Well above π: a good flow of fresh water leaves the salts behind."}
      </div>
      <p className="pc-note">Model: π = iCRT with i = 2 for NaCl at 298 K, and flow ∝ (P − π). Real plants raise the pressure a lot above π, and the brine gets saltier as water leaves, so π rises. Seawater's real osmotic pressure is roughly 25–30 atm.</p>
    </div>
  );
}

/* ---------- van't Hoff factor ---------- */

export function IFactorLab() {
  const [ci, setCi] = useState(0);
  const [alpha, setAlpha] = useState(1);
  const c = I_CASES[ci];
  const a = c.kind === "none" ? 0 : alpha;
  const i = iFactor(c, a);
  const units = 12;
  const parts = Math.round(units * i);
  const mObs = c.mm / i;
  const dTf = i * c.kf * 0.1;
  const note = c.kind === "dissociation"
    ? `Dissociation into ${c.n} particles: i = 1 + (n − 1)α = 1 + (${c.n} − 1) × ${a.toFixed(2)}`
    : c.kind === "association" ? `Association of ${c.n} molecules into one: i = 1 − α(1 − 1/n) = 1 − ${a.toFixed(2)} × (1 − 1/${c.n})` : "No association or dissociation: i ≈ 1";
  return (
    <div className="pc-panel">
      <div className="pc-ctl-chips">
        {I_CASES.map((x, k) => <button key={x.id} className={`pc-chipbtn${ci === k ? " active" : ""}`} onClick={() => setCi(k)}>{x.name}</button>)}
      </div>
      <Slider label={c.kind === "association" ? "Degree of association, α" : "Degree of dissociation, α"} value={a} min={0} max={1} step={0.05} unit="" tone="#a78bfa" onChange={(v) => setAlpha(Math.round(v * 100) / 100)} />
      <div className="so-ibox">
        <div><span>Dissolved</span><b>{units} formula units</b></div>
        <em>→</em>
        <div><span>Particles in solution</span><b>{parts}</b></div>
      </div>
      <div className="eq-molrow so-iparts" aria-hidden="true">
        {Array.from({ length: Math.min(parts, 60) }, (_, k) => <span key={k} className={`eq-cell ${c.kind === "association" ? "b" : k % 2 ? "b" : "a"}`} />)}
      </div>
      <Readout items={[["van't Hoff factor i", i.toFixed(2), "#a78bfa"], ["Observed molar mass", `${mObs.toFixed(1)} g/mol`, "#22d3ee"], ["Normal molar mass", `${c.mm} g/mol`, "#fb923c"], ["ΔTf of a 0.1 m solution", `${dTf.toFixed(3)} K`, "#facc15"]]} />
      <p className="pc-note"><b>{note} = {i.toFixed(2)}.</b> {i > 1.02 ? "More particles than expected, so a bigger colligative effect and a smaller observed molar mass." : i < 0.98 ? "Fewer particles than expected, so a smaller colligative effect and a larger observed molar mass." : "Normal behaviour: the observed and calculated effects agree."}</p>
      <div className="hy-eqline">i = observed ÷ calculated property = normal molar mass ÷ observed molar mass</div>
    </div>
  );
}
