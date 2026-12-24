import { useState, useId } from "react";
import { Seg } from "../organic/Primitives.jsx";
import { useOrg } from "../organic/ctx.js";
import { Lab, Defs, Ball } from "./hxKit.jsx";

/* ============ from alcohols ============ */
const ALC = {
  hcl: { l: "HCl (ZnCl₂)", eq: "C₂H₅OH + HCl → C₂H₅Cl + H₂O", by: [["H₂O", "liquid"]], clean: 1, note: "Water stays mixed in the flask, so the product has to be separated. ZnCl₂ helps primary and secondary alcohols react." },
  pcl3: { l: "PCl₃", eq: "3 C₂H₅OH + PCl₃ → 3 C₂H₅Cl + H₃PO₃", by: [["H₃PO₃", "liquid"]], clean: 2, note: "Phosphorous acid is left behind and must be removed." },
  socl2: { l: "SOCl₂", eq: "C₂H₅OH + SOCl₂ → C₂H₅Cl + SO₂ ↑ + HCl ↑", by: [["SO₂", "gas"], ["HCl", "gas"]], clean: 3, note: "Both by-products are gases and simply bubble away, leaving an almost pure chloroalkane. That is why thionyl chloride is often preferred." },
};

export function ReagentBench() {
  const { award } = useOrg();
  const [k, setK] = useState("hcl");
  const [seen, setSeen] = useState({ hcl: true });
  const go = (v) => { setK(v); const s = { ...seen, [v]: true }; setSeen(s); if (Object.keys(s).length === 3) award("s4.bench", 10); };
  const R = ALC[k];
  const gas = R.by.some((b) => b[1] === "gas");
  return (
    <Lab tag="Reagent bench" title="Turn ethanol into chloroethane" sub="Three reagents do the same job. Watch what is left in the flask. Try all three.">
      <Seg value={k} onChange={go} items={Object.entries(ALC).map(([v, o]) => ({ v, l: o.l }))} />
      <div className="hc-reaction">{R.eq}</div>
      <div className="hx-flask-wrap">
        <svg className="hx-flaskart" viewBox="0 0 220 240" role="img" aria-label="reaction flask">
          <path className="hx-flaskbody" d="M85 20 V90 L35 195 Q25 222 55 222 H165 Q195 222 185 195 L135 90 V20" />
          <path className="hx-flaskliq" d="M62 140 L40 196 Q34 216 58 216 H162 Q186 216 180 196 L158 140 Z" />
          {gas && [0, 1, 2, 3, 4, 5].map((i) => <circle key={i} className="hc-bubble" cx={75 + i * 14} cy={180 - (i % 3) * 14} r={5 + (i % 2) * 2} style={{ animationDelay: `${i * 0.3}s` }} />)}
          <text x="110" y="196" textAnchor="middle" className="hx-lbl">C₂H₅Cl</text>
          {!gas && <text x="110" y="170" textAnchor="middle" className="hx-lbl dim">+ {R.by[0][0]}</text>}
          {gas && <text className="hx-lbl amber"><tspan x="146" y="32">SO₂ ↑</tspan><tspan x="146" y="56">HCl ↑</tspan></text>}
        </svg>
        <div>
          <div className="hx-clean"><small>How easy to get a pure product?</small><span>{[1, 2, 3].map((s) => <i key={s} className={s <= R.clean ? "on" : ""}>★</i>)}</span></div>
          <p>{R.note}</p>
        </div>
      </div>
    </Lab>
  );
}

/* ============ from alkanes and alkenes ============ */
const ADD = {
  sub: { l: "CH₄ + Cl₂ (UV)", start: "CH₄", with: "Cl₂, UV light", out: "CH₃Cl + HCl", type: "Free-radical substitution", note: "A mixture can form: CH₃Cl, CH₂Cl₂, CHCl₃ and CCl₄, as more hydrogens are replaced." },
  hbr: { l: "Ethene + HBr", start: "CH₂=CH₂", with: "HBr", out: "CH₃CH₂Br", type: "Electrophilic addition", note: "The double bond opens and takes H on one carbon and Br on the other. Only one product here, because ethene is symmetrical." },
  br2: { l: "Ethene + Br₂", start: "CH₂=CH₂", with: "Br₂", out: "BrCH₂CH₂Br", type: "Addition, giving a vicinal dihalide", note: "The orange-brown colour of bromine disappears: a standard test for a double bond." },
};

export function HydrocarbonRoute() {
  const { award } = useOrg();
  const [k, setK] = useState("sub");
  const [seen, setSeen] = useState({ sub: true });
  const go = (v) => { setK(v); const s = { ...seen, [v]: true }; setSeen(s); if (Object.keys(s).length === 3) award("s4.route", 10); };
  const R = ADD[k];
  return (
    <Lab tag="Routes" title="Start from a hydrocarbon" sub="Choose a route and follow the arrow.">
      <Seg value={k} onChange={go} items={Object.entries(ADD).map(([v, o]) => ({ v, l: o.l }))} />
      <div className="hx-flow" key={k}>
        <div className="hx-node">{R.start}</div>
        <div className="hx-arrow"><span>{R.with}</span></div>
        <div className="hx-node out">{R.out}</div>
      </div>
      <div className="og-msg ok"><b>{R.type}.</b> {R.note}</div>
    </Lab>
  );
}

/* ============ halogen exchange ============ */
export function ExchangeLab() {
  const { award } = useOrg();
  const id = useId().replace(/:/g, "");
  const [mode, setMode] = useState("fin");
  const [done, setDone] = useState(false);
  const [got, setGot] = useState({});
  const fin = mode === "fin";
  const run = () => {
    setDone(true);
    const g = { ...got, [mode]: true };
    setGot(g);
    if (g.fin && g.swa) award("s4.exchange", 10);
  };
  return (
    <Lab tag="Swap partners" title="Exchange one halogen for another" sub="Run both named reactions to earn the XP.">
      <Seg value={mode} onChange={(v) => { setMode(v); setDone(false); }} items={[{ v: "fin", l: "Finkelstein" }, { v: "swa", l: "Swarts" }]} />
      <div className="hc-reaction">{fin ? <>R–Cl + NaI <i>acetone</i> R–I + NaCl ↓</> : <>R–Cl + AgF <i>heat</i> R–F + AgCl ↓</>}</div>
      <svg className="hx-wide" viewBox="0 0 560 200" role="img" aria-label="halogen exchange">
        <Defs id={id} />
        <path className="hx-flaskbody" d="M200 15 V145 Q200 190 280 190 Q360 190 360 145 V15" />
        <path className="hx-flaskliq" d="M204 60 V145 Q204 186 280 186 Q356 186 356 145 V60 Z" />
        <text x="80" y="92" textAnchor="middle" className="hx-lbl">R–</text>
        <Ball id={id} x={done ? 120 : 120} y={86} e={done ? (fin ? "I" : "F") : "Cl"} className="hx-move" />
        {done ? (
          <g className="hx-settle">
            {[0, 1, 2, 3, 4, 5, 6].map((i) => <circle key={i} cx={235 + i * 15} cy={172 + (i % 2) * 7} r="7" className="hx-ppt" style={{ animationDelay: `${i * 0.12}s` }} />)}
            <text x="280" y="150" textAnchor="middle" className="hx-lbl">{fin ? "NaCl" : "AgCl"}</text>
          </g>
        ) : (
          <>
            <Ball id={id} x={255} y={110} e={fin ? "Na" : "Ag"} />
            <Ball id={id} x={305} y={110} e={fin ? "I" : "F"} />
          </>
        )}
        <text textAnchor="middle" className="hx-lbl dim"><tspan x="460" y="92">{fin ? "solvent:" : "metal"}</tspan><tspan x="460" y="122">{fin ? "acetone" : "fluoride"}</tspan></text>
      </svg>
      <button className="og-btn small" onClick={() => (done ? setDone(false) : run())}>{done ? "Reset" : "Mix them"}</button>
      {done && (
        <div className="og-msg ok">
          {fin
            ? <><b>Finkelstein gives an alkyl iodide.</b> NaCl is not soluble in acetone, so it drops out as a solid and pulls the reaction forward.</>
            : <><b>Swarts gives an alkyl fluoride.</b> A metal fluoride such as AgF, Hg₂F₂, CoF₂ or SbF₃ supplies the fluorine.</>}
        </div>
      )}
    </Lab>
  );
}
