import { useState } from "react";
import { Seg } from "../organic/Primitives.jsx";
import { useOrg } from "../organic/ctx.js";

const ALK = {
  propene: { l: "Propene", left: ["CH₃–CH", 1], right: ["CH₂", 2],
    m: { f: "CH₃–CHX–CH₃", n: "2-bromopropane", good: 2, bad: 1 }, p: { f: "CH₃–CH₂–CH₂X", n: "1-bromopropane", good: 2, bad: 1 } },
  but1: { l: "But-1-ene", left: ["CH₃CH₂–CH", 1], right: ["CH₂", 2],
    m: { f: "CH₃CH₂–CHX–CH₃", n: "2-bromobutane", good: 2, bad: 1 }, p: { f: "CH₃CH₂CH₂–CH₂X", n: "1-bromobutane", good: 2, bad: 1 } },
  iso: { l: "2-Methylpropene", left: ["(CH₃)₂C", 0], right: ["CH₂", 2],
    m: { f: "(CH₃)₃C–X", n: "2-bromo-2-methylpropane", good: 3, bad: 1 }, p: { f: "(CH₃)₂CH–CH₂X", n: "1-bromo-2-methylpropane", good: 3, bad: 1 } },
  but2: { l: "But-2-ene", left: ["CH₃–CH", 1], right: ["CH–CH₃", 1], sym: true,
    m: { f: "CH₃CH₂–CHX–CH₃", n: "2-bromobutane", good: 2, bad: 2 }, p: { f: "CH₃CH₂–CHX–CH₃", n: "2-bromobutane", good: 2, bad: 2 } },
};
const HAL = { HBr: ["Br", "bromo"], HCl: ["Cl", "chloro"], HI: ["I", "iodo"] };
const KIND = ["", "primary", "secondary", "tertiary"];
const swapHal = (s, x) => s.replace(/Br/g, HAL[x][0]).replace(/bromo/g, HAL[x][1]).replace(/X/g, HAL[x][0]);

export function MarkovExplorer() {
  const { award } = useOrg();
  const [a, setA] = useState("propene");
  const [h, setH] = useState("HBr");
  const [perox, setPerox] = useState(false);
  const [seen, setSeen] = useState({ normal: true });
  const A = ALK[a];
  const flip = perox && h === "HBr" && !A.sym;
  const path = flip ? A.p : A.m;
  const visit = (key) => {
    const s = { ...seen, [key]: true };
    setSeen(s);
    if (s.normal && s.perox) award("s6.explorer", 10);
  };
  const togglePerox = () => { const v = !perox; setPerox(v); if (h === "HBr" && !A.sym) visit(v ? "perox" : "normal"); };
  const pickAlkene = (v) => { setA(v); if (!perox && !ALK[v].sym) visit("normal"); else if (perox && h === "HBr" && !ALK[v].sym) visit("perox"); };
  const pickHal = (v) => { setH(v); };
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Rule explorer</span><h4>Where do H and Br end up?</h4></div>
      <p className="og-lab-sub">Add an unsymmetrical reagent to an alkene. Try it <b>with and without peroxide</b> (using HBr and an unsymmetrical alkene) to earn the XP.</p>
      <Seg value={a} onChange={pickAlkene} items={Object.entries(ALK).map(([v, x]) => ({ v, l: x.l }))} />
      <div className="og-row" style={{ marginTop: 12 }}>
        <Seg small value={h} onChange={pickHal} items={Object.keys(HAL)} />
        <button className={`hc-toggle${perox ? " on" : ""}`} onClick={togglePerox} aria-pressed={perox}>🧪 Organic peroxide {perox ? "added" : "absent"}</button>
      </div>

      <div className="hc-markov">
        <div className="hc-mk-alk">
          <span className="og-mono">{A.left[0]}</span><span className="hc-dbl">=</span><span className="og-mono">{A.right[0]}</span>
          <div className="hc-mk-h"><span>{A.left[1]} H</span><span /><span>{A.right[1]} H</span></div>
          <small>{A.sym ? "Both carbons carry one H: the alkene is symmetrical, so there is no choice." : <>H goes to the carbon that <b>already has more H</b> (Markovnikov)</>}</small>
        </div>
        <div className="hc-mk-arrow">+ {h}{perox ? " (peroxide)" : ""}<br />→</div>
        <div className="hc-mk-prod">
          <small>major product</small>
          <b className="og-mono">{swapHal(path.f, h)}</b>
          <span>{swapHal(path.n, h)}</span>
          <em className={flip ? "anti" : ""}>{A.sym ? "same product either way" : flip ? "anti-Markovnikov (radical pathway)" : "Markovnikov (ionic pathway)"}</em>
        </div>
      </div>

      {perox && h !== "HBr" && <div className="og-msg no"><b>No peroxide effect here.</b> The anti-Markovnikov, radical pathway works reliably only with HBr. With {h} the normal ionic addition (Markovnikov product) is what you get.</div>}

      <div className="hc-why">
        <h4>{flip ? "Why? The radical path (HBr + peroxide)" : "Why? The ionic path"}</h4>
        {flip ? (
          <ol>
            <li>The peroxide breaks to radicals, which turn HBr into a <b>Br•</b> radical.</li>
            <li>Br• adds to the <b>end carbon with more H</b>, which leaves the unpaired electron on the <b>more substituted carbon</b>: a {KIND[A.p.good]} radical (stabler than a {KIND[A.p.bad]} one).</li>
            <li>That radical takes H from another HBr, giving the product and a new Br•. So Br ends up on the end carbon.</li>
          </ol>
        ) : (
          <ol>
            <li>The π electrons take H⁺ from {h}. H⁺ adds to the carbon <b>with more H</b>.</li>
            <li>That leaves the positive charge on the other carbon: a <b>{KIND[A.m.good]}</b> carbocation{A.sym ? "" : `, more stable than the ${KIND[A.m.bad]} alternative`}.</li>
            <li>{HAL[h][0]}⁻ attacks the carbocation, so {HAL[h][0]} ends up on the <b>more substituted carbon</b>.</li>
          </ol>
        )}
        <div className="hc-stab">
          {[1, 2, 3].map((k) => (
            <div key={k} className={`hc-stabbar${k === path.good ? " win" : ""}`}><div style={{ height: 18 + k * 26 }} /><small>{KIND[k]}</small></div>
          ))}
          <p>Stability of {flip ? "radicals" : "carbocations"}: tertiary &gt; secondary &gt; primary. The reaction follows the stabler intermediate.</p>
        </div>
      </div>
    </div>
  );
}
