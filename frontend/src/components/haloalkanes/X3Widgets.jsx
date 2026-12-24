import { useState, useId } from "react";
import { Seg } from "../organic/Primitives.jsx";
import { useOrg } from "../organic/ctx.js";
import { Lab, Defs, Ball } from "./hxKit.jsx";
import { HAL } from "./hxLogic.js";

/* ============ the C–X bond ============ */
export function BondLab() {
  const { award } = useOrg();
  const id = useId().replace(/:/g, "");
  const [x, setX] = useState("Cl");
  const [seen, setSeen] = useState({ Cl: true });
  const h = HAL[x];
  const go = (v) => { setX(v); const s = { ...seen, [v]: true }; setSeen(s); if (Object.keys(s).length === 4) award("s3.bond", 10); };
  const xx = 130 + h.len * 1.5;
  const size = { F: 30, Cl: 40, Br: 45, I: 52 }[x];
  const pull = Math.min(1, (h.en - 2.55) / 1.43);
  return (
    <Lab tag="Bond lab" title="Stretch the C–X bond" sub="Choose each halogen and watch the length, strength and pull change. View all four.">
      <Seg value={x} onChange={go} items={Object.keys(HAL).map((k) => ({ v: k, l: `C–${k}` }))} />
      <svg className="hx-wide" viewBox="0 0 560 200" role="img" aria-label={`carbon to ${h.name} bond`}>
        <Defs id={id} />
        <ellipse className="hx-cloud" cx={130 + (xx - 130) * (0.5 + pull * 0.3)} cy="92" rx={(xx - 130) / 2.2} ry="36" />
        <line x1="130" y1="92" x2={xx} y2="92" className="hx-bond thick anim" />
        <Ball id={id} x={130} y={92} e="C" r={36} />
        <Ball id={id} x={xx} y={92} e={x} r={size} />
        <text x="130" y="36" textAnchor="middle" className="hx-delta plus">δ+</text>
        <text x={xx} y="28" textAnchor="middle" className="hx-delta minus">δ−</text>
        <path d={`M130 162 H${xx} M130 154 v16 M${xx} 154 v16`} className="hx-measure" />
        <text x={(130 + xx) / 2} y="192" textAnchor="middle" className="hx-lbl">{h.len} pm</text>
      </svg>
      <div className="hx-meters">
        <div><small>Bond length</small><i><u style={{ width: `${(h.len / 214) * 100}%` }} /></i><b>{h.len} pm</b></div>
        <div><small>Bond enthalpy</small><i><u style={{ width: `${(h.bond / 452) * 100}%` }} className="amber" /></i><b>{h.bond} kJ/mol</b></div>
        <div><small>Electronegativity of X</small><i><u style={{ width: `${(h.en / 3.98) * 100}%` }} className="sky" /></i><b>{h.en}</b></div>
        <div><small>Dipole of CH₃{x}</small><i><u style={{ width: `${(+h.dip / 1.86) * 100}%` }} className="coral" /></i><b>{h.dip} D</b></div>
      </div>
      <p className="hc-small">Typical textbook values for CH₃X. Notice the surprise: CH₃Cl has a slightly larger dipole moment than CH₃F, because dipole moment depends on charge <b>and</b> distance.</p>
    </Lab>
  );
}

/* ============ the leaving group race ============ */
const RUNNERS = [["I", "1.1s", "weakest C–X bond, leaves most easily"], ["Br", "1.7s", "good leaving group"], ["Cl", "2.6s", "fair leaving group"], ["F", "6s", "strong C–F bond, hardly leaves"]];

export function LeavingRace() {
  const { award } = useOrg();
  const [run, setRun] = useState(0);
  const start = () => { setRun((r) => r + 1); award("s3.race", 10); };
  return (
    <Lab tag="Race" title="Which halide ion leaves fastest?" sub="Press start. The speeds show the order only, not measured rates.">
      <div className="hx-race" key={run}>
        {RUNNERS.map(([x, t, why]) => (
          <div className="hx-lane" key={x}>
            <div className="hx-track"><span className={`hx-runner ${x}${run ? " go" : ""}`} style={{ animationDuration: t }}>{x}⁻</span></div>
            <small>{why}</small>
          </div>
        ))}
      </div>
      <button className="og-btn small" onClick={start}>{run ? "Run again" : "Start the race"}</button>
      {run > 0 && <div className="og-msg ok"><b>Leaving-group ability: I⁻ &gt; Br⁻ &gt; Cl⁻ ≫ F⁻.</b> The weaker the C–X bond, the easier the halide ion leaves.</div>}
    </Lab>
  );
}

/* ============ boiling points ============ */
const SETS = {
  hal: { l: "Change the halogen", rows: [["CH₃F", -78], ["CH₃Cl", -24], ["CH₃Br", 4], ["CH₃I", 42]], note: "Heavier halogen means a bigger, more polarisable molecule: stronger attractions and a higher boiling point." },
  chain: { l: "Make the chain longer", rows: [["CH₃Br", 4], ["C₂H₅Br", 38], ["C₃H₇Br", 71], ["C₄H₉Br", 102]], note: "Longer chain means more surface contact between molecules: higher boiling point." },
  branch: { l: "Branch the chain", rows: [["1-bromobutane", 102], ["2-bromobutane", 91], ["2-bromo-2-methylpropane", 73]], note: "Same formula, C₄H₉Br. More branching makes a rounder molecule with less contact: lower boiling point." },
};

export function BoilingLab() {
  const { award } = useOrg();
  const [k, setK] = useState("hal");
  const [seen, setSeen] = useState({ hal: true });
  const go = (v) => { setK(v); const s = { ...seen, [v]: true }; setSeen(s); if (Object.keys(s).length === 3) award("s3.bp", 10); };
  const S = SETS[k];
  return (
    <Lab tag="Thermometer" title="What changes the boiling point?" sub="Compare three experiments. View all of them to earn the XP.">
      <Seg value={k} onChange={go} items={Object.entries(SETS).map(([v, s]) => ({ v, l: s.l }))} />
      <div className="hx-thermo" key={k}>
        {S.rows.map(([f, t]) => (
          <div key={f} className="hx-th">
            <b>{t} °C</b>
            <div className="hx-tube"><i style={{ height: `${((t + 90) / 200) * 100}%` }} /></div>
            <span>{f}</span>
          </div>
        ))}
      </div>
      <p className="hc-small">{S.note} Values are approximate.</p>
    </Lab>
  );
}

/* ============ float or sink ============ */
const LIQ = {
  hex: { l: "Hexane", d: 0.66 }, dcm: { l: "CH₂Cl₂", d: 1.33 }, br: { l: "Bromoethane", d: 1.46 }, clf: { l: "CHCl₃", d: 1.48 }, ctc: { l: "CCl₄", d: 1.59 },
};

export function LayerLab() {
  const { award } = useOrg();
  const [k, setK] = useState(null);
  const [seen, setSeen] = useState({});
  const go = (v) => { setK(v); const s = { ...seen, [v]: true }; setSeen(s); if (s.hex && Object.keys(s).length >= 3) award("s3.layer", 10); };
  const q = k ? LIQ[k] : null;
  const sinks = q && q.d > 1;
  return (
    <Lab tag="Test tube" title="Float or sink in water?" sub="Add a liquid to water. These barely mix with it, so they form a separate layer. Try hexane and two others.">
      <Seg value={k} onChange={go} items={Object.entries(LIQ).map(([v, o]) => ({ v, l: o.l }))} />
      <div className="hx-layer-wrap">
        <div className="hx-glass">
          {!q && <div className="hx-liq water" style={{ bottom: 0, height: "55%" }}>water</div>}
          {q && (
            <>
              <div className="hx-liq water" key={`w${k}`} style={{ bottom: sinks ? "30%" : 0, height: "45%" }}>water</div>
              <div className="hx-liq org" key={`o${k}`} style={{ bottom: sinks ? 0 : "45%", height: "30%" }}>{q.l}</div>
            </>
          )}
        </div>
        <div>
          {q ? (
            <div className="og-msg ok"><b>{q.l} {sinks ? "sinks" : "floats"}.</b> Its density is about {q.d} g/mL and water is 1.00 g/mL.</div>
          ) : (
            <div className="og-msg info">Choose a liquid to pour in.</div>
          )}
          <p className="hc-small">Diagrams only: several of these liquids are toxic and must not be handled in an ordinary classroom.</p>
        </div>
      </div>
    </Lab>
  );
}
