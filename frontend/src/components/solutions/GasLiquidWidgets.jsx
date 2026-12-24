import { useState } from "react";
import { Slider, Readout, Graph } from "../gaseous/LawWidgets.jsx";
import {
  SOLUBILITY, solubilityAt, GASES, khAt, P_WATER_25, NONVOLATILES, M_WATER, BENZENE, TOLUENE, PA0, PB0, totalPressure, spread,
} from "./model.js";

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

/* ---------- unsaturated, saturated, supersaturated ---------- */

export function SolubilityLab() {
  const [id, setId] = useState("kno3");
  const sub = SOLUBILITY[id];
  const [T, setT] = useState(sub.preset.T);
  const [added, setAdded] = useState(sub.preset.amount);
  const [careful, setCareful] = useState(false);
  const isGas = id === "co2";
  const tMax = sub.T[sub.T.length - 1];
  const step = id === "co2" ? 0.01 : id === "nacl" ? 0.5 : 1;
  const sat = solubilityAt(sub, T);
  const ratio = added / sat;
  const state = ratio < 0.98 ? "un" : ratio <= 1.02 ? "sat" : careful ? "super" : "excess";
  const dissolved = Math.min(added, sat);
  const excess = Math.max(0, added - sat);
  const rnd = (v) => Math.round(v * 1000) / 1000;

  const choose = (k) => { setId(k); setT(SOLUBILITY[k].preset.T); setAdded(SOLUBILITY[k].preset.amount); setCareful(false); };
  const cool = () => { setT(sub.preset.T); setAdded(sub.preset.amount); setCareful(true); };
  const curve = Array.from({ length: tMax / 5 + 1 }, (_, i) => [i * 5, solubilityAt(sub, i * 5)]);
  const dots = Math.round((dissolved / sub.yMax) * 40);

  const status = {
    un: ["Unsaturated", "It holds less than the limit, so it could still dissolve more.", "#4ade80"],
    sat: ["Saturated", "It holds the maximum amount at this temperature.", "#facc15"],
    super: ["Supersaturated", `It holds MORE than the limit. This is unstable: a seed ${isGas ? "or a shake makes the extra gas escape" : "crystal makes the extra solid crystallise"} at once.`, "#fb7185"],
    excess: ["Saturated with extra", `The limit is reached, so the extra ${rnd(excess)} g stays ${isGas ? "out as gas" : "undissolved at the bottom"}.`, "#facc15"],
  }[state];

  return (
    <div className="pc-panel">
      <div className="pc-ctl-chips">
        {Object.entries(SOLUBILITY).map(([k, s]) => <button key={k} className={`pc-chipbtn${id === k ? " active" : ""}`} onClick={() => choose(k)}>{s.name}</button>)}
      </div>
      <div className="so-solub">
        <div className="so-jar" role="img" aria-label={`${rnd(dissolved)} grams dissolved, ${state === "super" ? "supersaturated" : state === "un" ? "unsaturated" : "saturated"}`}>
          <div className="so-jar-liquid">
            {Array.from({ length: dots }, (_, i) => <i key={i} className="so-dot s" style={{ left: `${6 + spread(i, 13, 5) * 86}%`, top: `${6 + spread(i, 29, 9) * 84}%` }} />)}
          </div>
          {excess > 0 && state === "excess" && !isGas && <div className="so-pile" style={{ height: `${Math.min(34, 6 + (excess / sub.yMax) * 120)}%` }} />}
          {state === "super" && <span className="so-jar-warn">⚠️</span>}
        </div>
        <Graph label={`Solubility of ${sub.name} against temperature`} xMax={tMax} yMax={sub.yMax} xLabel="temperature (°C)" yLabel={sub.unit} curves={[{ pts: curve, color: sub.color }]} dot={[T, Math.min(added, sub.yMax)]} />
      </div>
      <Slider label="Temperature" value={T} min={0} max={tMax} step={5} unit="°C" tone="#fb923c" onChange={setT} />
      <Slider label={isGas ? "Gas dissolved" : "Solute added"} value={rnd(added)} min={0} max={sub.yMax} step={step} unit="g / 100 g water" tone={sub.color} onChange={(v) => setAdded(v)} />
      <Readout items={[["Limit at this temperature", `${sci(sat)} g`, sub.color], ["Dissolved", `${sci(dissolved)} g`, "#22d3ee"], [isGas ? "Escaped" : "Extra solid", `${sci(excess)} g`, "#fb923c"]]} />
      <div className="eq-status on" style={{ borderColor: status[2] }}><b style={{ color: status[2] }}>{status[0]}.</b> {status[1]}</div>
      <div className="pc-row">
        <button className="pc-btn" onClick={cool}>🧊 Start a hot solution, then cool it carefully</button>
        {state === "super" && <button className="pc-btn" onClick={() => setCareful(false)}>{isGas ? "🥤 Shake / open it" : "💎 Drop in a seed crystal"}</button>}
      </div>
      <p className="pc-note">{isGas ? "Gas solubility falls as the temperature rises: a warm soft drink goes flat faster. " : id === "kno3" ? "A steep curve: cooling a hot solution drops lots of crystals. " : "A nearly flat curve: cooling barely changes how much salt dissolves. "}Values are rounded typical textbook figures.</p>
    </div>
  );
}

/* ---------- Henry's law ---------- */

export function HenryLab() {
  const [gi, setGi] = useState(2);
  const [p, setP] = useState(2);
  const [T, setT] = useState(298);
  const g = GASES[gi];
  const kh = khAt(g.kh, T);
  const x = p / kh;
  const xRef = 10 / khAt(g.kh, 278);
  const dissolved = Math.max(x > 0 ? 1 : 0, Math.round((x / xRef) * 34));
  const gasDots = Math.round(4 + p * 3);
  const gasH = 62 - p * 4;
  const yMax = Math.ceil(((10 / kh) * 1e5) / 10) * 10 || 10;
  return (
    <div className="pc-panel">
      <div className="pc-ctl-chips">
        {GASES.map((s, i) => <button key={s.id} className={`pc-chipbtn${gi === i ? " active" : ""}`} onClick={() => setGi(i)}>{s.f}</button>)}
      </div>
      <div className="so-solub">
        <div className="so-chamber" role="img" aria-label={`Gas at ${p} atmospheres above water, with ${dissolved} dissolved particles`}>
          <div className="so-piston" style={{ top: `${100 - 38 - gasH}%` }}><span>{p} atm</span></div>
          <div className="so-gas" style={{ top: `${100 - 38 - gasH}%`, height: `${gasH}%` }}>
            {Array.from({ length: gasDots }, (_, i) => <i key={i} className="so-dot g" style={{ background: g.color, left: `${5 + spread(i, 11, 2) * 88}%`, top: `${5 + spread(i, 23, 6) * 85}%` }} />)}
          </div>
          <div className="so-gasliquid">
            {Array.from({ length: dissolved }, (_, i) => <i key={i} className="so-dot g" style={{ background: g.color, left: `${5 + spread(i, 31, 4) * 88}%`, top: `${8 + spread(i, 17, 8) * 80}%` }} />)}
          </div>
        </div>
        <Graph label={`Mole fraction of dissolved ${g.f} against its pressure`} xMax={10} yMax={yMax} xLabel="pressure p (atm)" yLabel="x (× 10⁻⁵)" curves={[{ pts: [[0, 0], [10, (10 / kh) * 1e5]], color: g.color }]} dot={[p, x * 1e5]} />
      </div>
      <Slider label={`Pressure of ${g.f} above the water`} value={p} min={0.5} max={10} step={0.5} unit="atm" tone={g.color} onChange={setP} />
      <Slider label="Temperature" value={T} min={278} max={318} step={5} unit="K" tone="#fb923c" onChange={setT} />
      <Readout items={[[`KH of ${g.f}`, `${sci(kh)} atm`, "#fb923c"], ["Mole fraction x", sci(x), g.color], ["Dissolved in 1 L water", `${sci(x * 55.5 * 1000)} mmol`, "#22d3ee"]]} />
      <ol className="gs-steps">
        <li><b>Henry's law:</b> p = KH x, so x = p ÷ KH</li>
        <li className="ans"><b>x</b> = {p} ÷ {sci(kh)} = <b>{sci(x)}</b></li>
      </ol>
      <p className="pc-note">Double the pressure and x doubles (straight line through the origin). Warm it up and KH grows, so less gas dissolves. KH values are typical figures at 298 K; the temperature trend is a simple model. Dots are only a picture, not to scale.</p>
    </div>
  );
}

/* ---------- a diver ---------- */

export function DiverLab() {
  const [depth, setDepth] = useState(30);
  const [asc, setAsc] = useState(null);
  const P = 1 + depth / 10;
  const out = (1 - 1 / P) * 100;
  const n = Math.round(P * 5);
  return (
    <div className="pc-panel">
      <Slider label="Depth" value={depth} min={0} max={60} step={5} unit="m" tone="#22d3ee" onChange={(v) => { setDepth(v); setAsc(null); }} />
      <Readout items={[["Total pressure", `${P.toFixed(1)} atm`, "#22d3ee"], ["N₂ pressure (78 % of air)", `${(0.78 * P).toFixed(2)} atm`, "#a78bfa"], ["Dissolved N₂ vs the surface", `× ${P.toFixed(1)}`, "#fb923c"]]} />
      <div className="so-vein" aria-label="Blood vessel">
        <span className="so-vein-tag">Blood</span>
        {Array.from({ length: asc === "fast" ? Math.max(1, Math.round(out / 8)) : n }, (_, i) => (
          <i key={i} className={asc === "fast" ? "so-bubble" : "so-dot g"} style={{ background: asc === "fast" ? undefined : "#a78bfa", left: `${6 + spread(i, 19, 3) * 86}%`, top: `${14 + spread(i, 7, 9) * 66}%` }} />
        ))}
      </div>
      <div className="pc-ctl-chips">
        <button className={`pc-chipbtn${asc === "slow" ? " active" : ""}`} onClick={() => setAsc("slow")}>⬆️ Rise slowly</button>
        <button className={`pc-chipbtn${asc === "fast" ? " active" : ""}`} onClick={() => setAsc("fast")}>⚡ Shoot to the surface</button>
        <button className="pc-chipbtn" onClick={() => setAsc(null)}>↩ Back down</button>
      </div>
      {asc === "slow" && <div className="gs-predict-fb al-pop"><b>Safe.</b> The pressure falls gradually, so the extra nitrogen leaves through the lungs bit by bit, with no bubbles.</div>}
      {asc === "fast" && (
        <div className="gs-predict-fb al-pop" style={{ borderColor: "#fb7185" }}>
          <b>Dangerous.</b> At the surface the blood can hold only 1/{P.toFixed(1)} of the nitrogen it held at depth, so about {out.toFixed(0)} % of it comes out of solution as bubbles in the blood: decompression sickness, the bends. By Henry's law, less pressure means less dissolved gas.
        </div>
      )}
      <p className="pc-note">Assumes the diver stayed long enough for the blood to become saturated, and about 10 m of water adds 1 atm.</p>
    </div>
  );
}

/* ---------- Raoult: a non-volatile solute at the surface ---------- */

export function RaoultSurface() {
  const [si, setSi] = useState(0);
  const [g, setG] = useState(30);
  const s = NONVOLATILES[si];
  const n = g / s.mm;
  const nw = 100 / M_WATER;
  const xB = n / (n + nw);
  const p = P_WATER_25 * (1 - xB);
  const solCells = Math.round(xB * 24);
  const vapour = Math.round(12 * (1 - xB));
  return (
    <div className="pc-panel">
      <p className="pc-note" style={{ marginTop: 0 }}>Water at 25 °C has a vapour pressure of {P_WATER_25} mm Hg. Dissolve some non-volatile solute in <b>100 g</b> of water.</p>
      <div className="pc-ctl-chips">
        {NONVOLATILES.map((v, i) => <button key={v.id} className={`pc-chipbtn${si === i ? " active" : ""}`} onClick={() => setSi(i)}>{v.name} ({v.mm} g/mol)</button>)}
      </div>
      <Slider label={`Mass of ${s.name}`} value={g} min={0} max={100} step={5} unit="g" tone="#fb923c" onChange={setG} />
      <div className="so-vapour" aria-hidden="true">
        {Array.from({ length: vapour }, (_, i) => <i key={i} className="so-vap" style={{ left: `${4 + (i / 12) * 90}%`, animationDelay: `${-(i % 5) * 0.4}s` }} />)}
      </div>
      <div className="so-surface" aria-label={`${solCells} of 24 surface particles are solute`}>
        {Array.from({ length: 24 }, (_, i) => <span key={i} className={`eq-cell ${(i * 7) % 24 < solCells ? "a" : "b"}`} />)}
      </div>
      <p className="pc-note" style={{ marginTop: 6 }}><span style={{ color: "#22d3ee" }}>●</span> water &nbsp; <span style={{ color: "#fb923c" }}>●</span> solute: solute particles take up room at the surface, so fewer water molecules escape.</p>
      <Readout items={[["Moles of solute", sci(n), "#fb923c"], ["Mole fraction xB", sci(xB), "#fb923c"], ["Vapour pressure p", `${p.toFixed(2)} mm Hg`, "#22d3ee"], ["Lowering p° − p", `${(P_WATER_25 - p).toFixed(2)} mm Hg`, "#facc15"]]} />
      <ol className="gs-steps">
        <li><b>Raoult:</b> pA = xA pA° with xA = 1 − xB = {sci(1 - xB)}</li>
        <li className="ans"><b>Relative lowering</b> = (p° − p) ÷ p° = xB = <b>{sci(xB)}</b></li>
      </ol>
      <p className="pc-note">Same mass, different effect: small molecules such as urea make many more moles per gram, so they lower the vapour pressure the most.</p>
    </div>
  );
}

/* ---------- Raoult: two volatile liquids ---------- */

export function MixLab() {
  const [xT, setXT] = useState(0.5);
  const xB = 1 - xT;
  const pB = xB * BENZENE;
  const pT = xT * TOLUENE;
  const P = pB + pT;
  const pts = (f) => Array.from({ length: 21 }, (_, i) => [i / 20, f(i / 20)]);
  return (
    <div className="pc-panel">
      <p className="pc-note" style={{ marginTop: 0 }}>Benzene (p° ≈ {BENZENE} mm Hg) and toluene (p° ≈ {TOLUENE} mm Hg) at 25 °C. Each obeys Raoult's law, so the total is just the two partial pressures added.</p>
      <div className="hy-eqline">P = pA + pB = xA pA° + xB pB°</div>
      <Graph label="Partial and total vapour pressure against mole fraction of toluene" xMax={1} yMax={100} xLabel="mole fraction of toluene" yLabel="pressure (mm Hg)" curves={[
        { pts: pts((x) => (1 - x) * BENZENE), color: "#fb923c", dash: "6 4" },
        { pts: pts((x) => x * TOLUENE), color: "#a78bfa", dash: "6 4" },
        { pts: pts((x) => (1 - x) * BENZENE + x * TOLUENE), color: "#22d3ee" },
      ]} dot={[xT, P]} />
      <p className="pc-note"><span style={{ color: "#fb923c" }}>– –</span> benzene &nbsp; <span style={{ color: "#a78bfa" }}>– –</span> toluene &nbsp; <span style={{ color: "#22d3ee" }}>──</span> total. All three are straight lines: the mark of an ideal solution.</p>
      <Slider label="Mole fraction of toluene" value={Math.round(xT * 100) / 100} min={0} max={1} step={0.05} unit="" tone="#a78bfa" onChange={setXT} />
      <Readout items={[["p(benzene)", `${pB.toFixed(1)} mm Hg`, "#fb923c"], ["p(toluene)", `${pT.toFixed(1)} mm Hg`, "#a78bfa"], ["Total P", `${P.toFixed(1)} mm Hg`, "#22d3ee"], ["Benzene in the vapour (extra)", `${P > 0 ? ((pB / P) * 100).toFixed(0) : "—"} %`, "#facc15"]]} />
      <p className="pc-note">The vapour is richer in the more volatile liquid, benzene. This is why distillation can separate them (extra).</p>
    </div>
  );
}

/* ---------- ideal, positive and negative deviation ---------- */

const DEV = [
  { id: "ideal", name: "Ideal", s: 0, ab: "A–B attractions are about the same as A–A and B–B.", dH: "ΔHmix = 0", dV: "ΔVmix = 0", feel: "stays the same temperature", tone: "#facc15" },
  { id: "pos", name: "Positive deviation", s: 45, ab: "A–B attractions are weaker than A–A and B–B, so molecules escape more easily.", dH: "ΔHmix > 0 (endothermic)", dV: "ΔVmix > 0 (slight expansion)", feel: "gets cooler 🧊", tone: "#fb923c" },
  { id: "neg", name: "Negative deviation", s: -35, ab: "A–B attractions are stronger than A–A and B–B, so molecules hold on harder.", dH: "ΔHmix < 0 (exothermic)", dV: "ΔVmix < 0 (slight shrinkage)", feel: "gets warmer 🔥", tone: "#22d3ee" },
];

export function DeviationLab() {
  const [ci, setCi] = useState(0);
  const [xB, setXB] = useState(0.4);
  const d = DEV[ci];
  const P = totalPressure(xB, d.s);
  const ideal = totalPressure(xB, 0);
  const samples = Array.from({ length: 101 }, (_, i) => [i / 100, totalPressure(i / 100, d.s)]);
  let azeo = null;
  if (d.s > 0) azeo = samples.reduce((best, pt) => (pt[1] > best[1] ? pt : best));
  if (d.s < 0) azeo = samples.reduce((best, pt) => (pt[1] < best[1] ? pt : best));
  const marks = azeo && azeo[0] > 0.02 && azeo[0] < 0.98 ? [{ x: azeo[0], y: azeo[1], text: "azeotrope", color: d.tone }] : [];
  const rel = P > ideal + 0.5 ? "higher than" : P < ideal - 0.5 ? "lower than" : "equal to";
  return (
    <div className="pc-panel">
      <div className="pc-ctl-chips">
        {DEV.map((v, i) => <button key={v.id} className={`pc-chipbtn${ci === i ? " active" : ""}`} onClick={() => setCi(i)}>{v.name}</button>)}
      </div>
      <Graph label={`Vapour pressure against composition, ${d.name}`} xMax={1} yMax={140} xLabel="mole fraction of B" yLabel="total pressure (mm Hg)" marks={marks} curves={[
        { pts: samples.map(([x]) => [x, totalPressure(x, 0)]), color: "#facc15", dash: "6 4" },
        { pts: samples, color: d.tone },
      ]} dot={[xB, P]} />
      <p className="pc-note"><span style={{ color: "#facc15" }}>– –</span> Raoult's law (ideal) &nbsp; <span style={{ color: d.tone }}>──</span> this solution. Illustrative curves for liquids with p° = {PA0} and {PB0} mm Hg.</p>
      <Slider label="Mole fraction of B" value={Math.round(xB * 100) / 100} min={0} max={1} step={0.05} unit="" tone={d.tone} onChange={setXB} />
      <Readout items={[["Raoult's law predicts", `${ideal.toFixed(1)} mm Hg`, "#facc15"], ["Actual pressure", `${P.toFixed(1)} mm Hg`, d.tone]]} />
      <div className="pc-callout al-pop" key={d.id}>
        <div className="pc-callout-label">{d.name}</div>
        <p style={{ fontSize: 22 }}>{d.ab} The vapour pressure is <b>{rel}</b> Raoult's law. {d.dH}; {d.dV}. On mixing, the liquid {d.feel}.</p>
        {marks.length > 0 && <p style={{ fontSize: 20, marginTop: 6 }}>The curve has a maximum or minimum, so this mixture forms an <b>azeotrope</b>: it boils at constant composition and cannot be separated further by simple distillation.</p>}
      </div>
    </div>
  );
}
