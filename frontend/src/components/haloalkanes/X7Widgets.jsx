import { useState } from "react";
import { Seg } from "../organic/Primitives.jsx";
import { useOrg } from "../organic/ctx.js";
import { Mol, Lab } from "./hxKit.jsx";
import { chainMol } from "./hxLogic.js";

/* ============ the product decider ============ */
const RX = {
  me: { l: "CH₃Br", mol: chainMol(1, { 0: ["Br"] }) },
  p: { l: "CH₃CH₂Br", mol: chainMol(2, { 1: ["Br"] }) },
  s: { l: "(CH₃)₂CHBr", mol: chainMol(3, { 1: ["Br"] }) },
  t: { l: "(CH₃)₃CBr", mol: chainMol(3, { 1: ["Br", "CH₃"] }) },
};
const RG = { aq: "Aqueous KOH", alc: "Alcoholic KOH, heat", cn: "KCN", w: "Water" };
// [main organic product, pathway, explanation]
const OUT = {
  me: {
    aq: ["CH₃OH  methanol", "SN2", "A methyl carbon is wide open to backside attack."],
    alc: ["No alkene possible", "substitution only", "An alkene needs a second (β) carbon to give up a hydrogen. Methyl has none."],
    cn: ["CH₃CN  ethanenitrile", "SN2", "CN⁻ is a strong nucleophile. The chain grows by one carbon."],
    w: ["CH₃OH  methanol (very slow)", "SN2", "Water is a weak nucleophile and CH₃⁺ is too unstable for SN1."],
  },
  p: {
    aq: ["CH₃CH₂OH  ethanol", "SN2", "Primary carbon plus a strong nucleophile in water."],
    alc: ["CH₂=CH₂  ethene", "elimination", "Alcoholic KOH and heat make hydroxide act as a base: it pulls off a β-hydrogen."],
    cn: ["CH₃CH₂CN  propanenitrile", "SN2", "A primary halide gives clean substitution."],
    w: ["CH₃CH₂OH  ethanol (very slow)", "SN2", "A weak nucleophile and an unstable primary carbocation."],
  },
  s: {
    aq: ["(CH₃)₂CHOH  propan-2-ol", "SN2 / SN1 mixture", "A secondary halide sits in the middle: both routes can operate, with some alkene too."],
    alc: ["CH₃CH=CH₂  propene", "elimination", "Base and heat favour removing HBr."],
    cn: ["(CH₃)₂CHCN  2-methylpropanenitrile", "mainly SN2", "A good nucleophile that is a weak base still substitutes."],
    w: ["(CH₃)₂CHOH  propan-2-ol (slow)", "mostly SN1", "A polar protic solvent helps the ionisation."],
  },
  t: {
    aq: ["(CH₃)₃COH  2-methylpropan-2-ol", "SN1", "A stable tertiary carbocation forms first."],
    alc: ["(CH₃)₂C=CH₂  2-methylpropene", "elimination", "Base and heat: HBr is removed."],
    cn: ["(CH₃)₂C=CH₂  mainly the alkene", "elimination", "Backside attack is blocked, so CN⁻ takes a β-hydrogen instead."],
    w: ["(CH₃)₃COH  2-methylpropan-2-ol", "SN1", "Tertiary halide in a polar protic solvent: the classic SN1 case."],
  },
};

export function Decider() {
  const { award } = useOrg();
  const [s, setS] = useState("p");
  const [r, setR] = useState("aq");
  const [seen, setSeen] = useState({ "p.aq": true });
  const note = (a, b) => { const x = { ...seen, [`${a}.${b}`]: true }; setSeen(x); if (Object.keys(x).length >= 6) award("s7.decider", 15); };
  const [prod, path, why] = OUT[s][r];
  return (
    <Lab tag="Product decider" title="Choose the halide, then the conditions" sub="Explore six different combinations to earn the XP.">
      <small className="hx-label">1. Substrate</small>
      <Seg value={s} onChange={(v) => { setS(v); note(v, r); }} items={Object.entries(RX).map(([v, o]) => ({ v, l: o.l }))} />
      <small className="hx-label">2. Reagent and conditions</small>
      <Seg value={r} onChange={(v) => { setR(v); note(s, v); }} items={Object.entries(RG).map(([v, l]) => ({ v, l }))} />
      <div className="hx-decide">
        <div className="hx-pop" key={s}><Mol mol={RX[s].mol} maxW={260} label={RX[s].l} /></div>
        <div className="hx-arrow"><span>{RG[r]}</span></div>
        <div className="hx-result" key={s + r}>
          <small>Main product</small>
          <b>{prod}</b>
          <em className={path === "elimination" ? "elim" : ""}>{path}</em>
        </div>
      </div>
      <div className="og-msg ok">{why}</div>
      <p className="hc-small">These are the textbook trends. Real reactions usually give a mixture of substitution and elimination products.</p>
    </Lab>
  );
}

/* ============ Saytzeff ============ */
export function SaytzeffLab() {
  const { award } = useOrg();
  const [pick, setPick] = useState(null);
  const [seen, setSeen] = useState({});
  const go = (v) => { setPick(v); const s = { ...seen, [v]: true }; setSeen(s); if (s.c1 && s.c3) award("s7.saytzeff", 10); };
  const mol = pick === null ? chainMol(4, { 1: ["Br"] }) : pick === "c1" ? chainMol(4, {}, [2, 1, 1]) : chainMol(4, {}, [1, 2, 1]);
  return (
    <Lab tag="Which hydrogen?" title="2-bromobutane loses HBr" sub="Br leaves from carbon 2. A hydrogen leaves from carbon 1 or carbon 3. Try both.">
      <div className="hx-stage"><div className="hx-pop" key={String(pick)}><Mol mol={mol} maxW={460} label="2-bromobutane elimination" /></div></div>
      <Seg value={pick} onChange={go} items={[{ v: "c1", l: "Take H from C1" }, { v: "c3", l: "Take H from C3" }]} />
      {pick && (
        <div className="hx-meters one">
          <div><small>{pick === "c1" ? "but-1-ene (minor, about 20%)" : "but-2-ene (major, about 80%)"}</small><i><u style={{ width: pick === "c1" ? "20%" : "80%" }} /></i><b>{pick === "c1" ? "1 alkyl group on C=C" : "2 alkyl groups on C=C"}</b></div>
        </div>
      )}
      {seen.c1 && seen.c3 && <div className="og-msg ok"><b>Saytzeff (Zaitsev) rule:</b> the more substituted alkene is usually the major product, because it is more stable.</div>}
    </Lab>
  );
}

/* ============ Wurtz ============ */
const AK = { 1: "CH₃Br", 2: "C₂H₅Br", 3: "C₃H₇Br" };
const ALKANE = { 2: "ethane", 3: "propane", 4: "butane", 5: "pentane", 6: "hexane" };

export function WurtzLab() {
  const { award } = useOrg();
  const [a, setA] = useState(1);
  const [b, setB] = useState(1);
  const [seen, setSeen] = useState({ "1.1": true });
  const note = (x, y) => { const s = { ...seen, [`${x}.${y}`]: true }; setSeen(s); if (Object.keys(s).some((k) => k[0] !== k[2]) && Object.keys(s).length >= 3) award("s7.wurtz", 10); };
  const mixed = a !== b;
  const products = mixed ? [...new Set([a + a, a + b, b + b])].sort((x, y) => x - y) : [a + a];
  return (
    <Lab tag="Coupler" title="Wurtz: join two alkyl groups" sub="Two halides and sodium in dry ether. Try three pairs, including an unlike pair.">
      <small className="hx-label">First halide</small>
      <Seg value={a} onChange={(v) => { setA(+v); note(+v, b); }} items={[1, 2, 3].map((k) => ({ v: k, l: AK[k] }))} />
      <small className="hx-label">Second halide</small>
      <Seg value={b} onChange={(v) => { setB(+v); note(a, +v); }} items={[1, 2, 3].map((k) => ({ v: k, l: AK[k] }))} />
      <div className="hc-reaction">{mixed ? `${AK[a]} + ${AK[b]}` : `2 ${AK[a]}`} + 2 Na <i>dry ether</i> products + 2 NaBr</div>
      <div className="hx-prods" key={`${a}${b}`}>
        {products.map((n) => <div key={n} className="hx-pop"><Mol mol={chainMol(n)} maxW={240} label={ALKANE[n]} /><b>{ALKANE[n]}</b></div>)}
      </div>
      <div className={`og-msg ${mixed ? "no" : "ok"}`}>
        {mixed ? <><b>A mixture of {products.length} alkanes.</b> They are hard to separate, so Wurtz is a poor way to make an unsymmetrical alkane.</> : <><b>One clean product: {ALKANE[a + a]}.</b> Wurtz works best for symmetrical alkanes with an even number of carbons.</>}
      </div>
    </Lab>
  );
}
