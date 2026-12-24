import { useState, useId } from "react";
import { Seg } from "../organic/Primitives.jsx";
import { useOrg } from "../organic/ctx.js";
import { Lab, Defs, Ball } from "./hxKit.jsx";

/* ============ make it, keep it dry ============ */
export function FlaskLab() {
  const { award } = useOrg();
  const id = useId().replace(/:/g, "");
  const [stage, setStage] = useState(0);   // 0 halide in ether, 1 RMgBr, 2 destroyed
  return (
    <Lab tag="Flask" title="Make a Grignard reagent, then ruin it" sub="Add magnesium first. Then see what one drop of water does.">
      <div className="hc-reaction">
        {stage === 0 && <>CH₃Br + Mg <i>dry ether</i> ?</>}
        {stage === 1 && <>CH₃Br + Mg <i>dry ether</i> CH₃MgBr</>}
        {stage === 2 && <>CH₃MgBr + H₂O → CH₄ ↑ + Mg(OH)Br</>}
      </div>
      <svg className="hx-wide tall" viewBox="0 0 560 260" role="img" aria-label="Grignard preparation">
        <Defs id={id} />
        <path className="hx-flaskbody" d="M240 20 V90 L170 215 Q158 244 195 244 H365 Q402 244 390 215 L320 90 V20" />
        <path className="hx-flaskliq" d="M210 145 L174 216 Q168 238 196 238 H364 Q392 238 386 216 L350 145 Z" />
        {stage === 0 && (
          <g>
            <Ball id={id} x={245} y={200} e="C" t="CH₃" />
            <Ball id={id} x={300} y={200} e="Br" />
          </g>
        )}
        {stage === 1 && (
          <g className="hx-pop">
            <line x1="222" y1="196" x2="338" y2="196" className="hx-bond thick" />
            <Ball id={id} x={222} y={196} e="C" t="CH₃" />
            <Ball id={id} x={280} y={196} e="Mg" />
            <Ball id={id} x={338} y={196} e="Br" />
          </g>
        )}
        {stage === 2 && (
          <g>
            {[0, 1, 2, 3, 4].map((i) => <circle key={i} className="hc-bubble" cx={235 + i * 22} cy={190 - (i % 2) * 16} r="7" style={{ animationDelay: `${i * 0.35}s` }} />)}
            <text x="280" y="225" textAnchor="middle" className="hx-lbl">CH₄ gas escapes</text>
          </g>
        )}
        {stage === 2 && <path key="drop" className="hx-drop" d="M280 30 q14 22 0 30 q-14 -8 0 -30 z" />}
        <text textAnchor="middle" className="hx-lbl dim"><tspan x="465" y="44">{stage === 2 ? "water" : "moisture"}</tspan><tspan x="465" y="76">{stage === 2 ? "got in" : "kept out"}</tspan></text>
      </svg>
      <div className="og-row">
        <button className="og-btn small" disabled={stage !== 0} onClick={() => setStage(1)}>+ Magnesium</button>
        <button className="og-btn small" disabled={stage !== 1} onClick={() => { setStage(2); award("s8.flask", 10); }}>💧 One drop of water</button>
        <button className="og-btn ghost small" onClick={() => setStage(0)}>Reset</button>
      </div>
      <div className={`og-msg ${stage === 2 ? "no" : stage === 1 ? "ok" : "info"}`}>
        {stage === 0 && "Bromomethane is dissolved in absolutely dry ether."}
        {stage === 1 && <><b>Methylmagnesium bromide.</b> Magnesium has slipped between carbon and bromine. The carbon is now δ−, so it behaves as a nucleophile.</>}
        {stage === 2 && <><b>Destroyed.</b> The δ− carbon grabs a proton from water and becomes plain methane. This is why the apparatus and the ether must be completely dry.</>}
      </div>
    </Lab>
  );
}

/* ============ the product machine ============ */
const R = { me: "CH₃", et: "C₂H₅", ph: "C₆H₅" };
const PARTNER = {
  hcho: { l: "HCHO", kind: "primary alcohol", p: { me: ["CH₃CH₂OH", "ethanol"], et: ["C₂H₅CH₂OH", "propan-1-ol"], ph: ["C₆H₅CH₂OH", "phenylmethanol"] } },
  ald: { l: "CH₃CHO", kind: "secondary alcohol", p: { me: ["(CH₃)₂CHOH", "propan-2-ol"], et: ["C₂H₅CH(OH)CH₃", "butan-2-ol"], ph: ["C₆H₅CH(OH)CH₃", "1-phenylethanol"] } },
  ket: { l: "CH₃COCH₃", kind: "tertiary alcohol", p: { me: ["(CH₃)₃COH", "2-methylpropan-2-ol"], et: ["C₂H₅C(OH)(CH₃)₂", "2-methylbutan-2-ol"], ph: ["C₆H₅C(OH)(CH₃)₂", "2-phenylpropan-2-ol"] } },
  co2: { l: "CO₂", kind: "carboxylic acid", p: { me: ["CH₃COOH", "ethanoic acid"], et: ["C₂H₅COOH", "propanoic acid"], ph: ["C₆H₅COOH", "benzoic acid"] } },
  h2o: { l: "H₂O", kind: "hydrocarbon (reagent destroyed)", p: { me: ["CH₄", "methane"], et: ["C₂H₆", "ethane"], ph: ["C₆H₆", "benzene"] } },
};

export function GrignardMachine() {
  const { award } = useOrg();
  const [r, setR] = useState("me");
  const [c, setC] = useState("hcho");
  const [seen, setSeen] = useState({ hcho: true });
  const pick = (v) => { setC(v); const s = { ...seen, [v]: true }; setSeen(s); if (Object.keys(s).length === 5) award("s8.machine", 15); };
  const P = PARTNER[c];
  const [formula, name] = P.p[r];
  return (
    <Lab tag="Synthesis machine" title="One reagent, many products" sub="Choose the R group and a partner. Try all five partners to earn the XP.">
      <small className="hx-label">R group of R–MgBr</small>
      <Seg value={r} onChange={setR} items={Object.entries(R).map(([v, l]) => ({ v, l: `${l}MgBr` }))} />
      <small className="hx-label">Partner</small>
      <Seg value={c} onChange={pick} items={Object.entries(PARTNER).map(([v, o]) => ({ v, l: o.l }))} />
      <div className="hx-flow" key={r + c}>
        <div className="hx-node">{R[r]}MgBr<small>+ {P.l}</small></div>
        <div className="hx-arrow"><span>{c === "h2o" ? "at once" : "dry ether, then H₃O⁺"}</span></div>
        <div className="hx-node out">{formula}<small>{name}</small></div>
      </div>
      <div className={`og-msg ${c === "h2o" ? "no" : "ok"}`}>
        <b>{P.kind}.</b> {c === "hcho" && "Methanal adds one carbon and gives a primary alcohol."}
        {c === "ald" && "Any other aldehyde gives a secondary alcohol."}
        {c === "ket" && "A ketone gives a tertiary alcohol."}
        {c === "co2" && "Carbon dioxide adds a –COOH group: the chain grows by one carbon."}
        {c === "h2o" && "Water simply protonates the carbon."}
      </div>
    </Lab>
  );
}
