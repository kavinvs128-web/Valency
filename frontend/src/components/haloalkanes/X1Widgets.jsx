import { useState } from "react";
import { Seg } from "../organic/Primitives.jsx";
import { useOrg } from "../organic/ctx.js";
import { Mol, Lab } from "./hxKit.jsx";
import { HAL, chainMol, ringMol, classOf } from "./hxLogic.js";

/* ============ replace one H with a halogen ============ */
const PARENTS = {
  methane: { l: "Methane", before: chainMol(1), after: (x) => chainMol(1, { 0: [x] }), name: (p) => `${p}methane`, kind: "Haloalkane (R–X)", why: "The halogen sits on an sp³ carbon." },
  ethane: { l: "Ethane", before: chainMol(2), after: (x) => chainMol(2, { 1: [x] }), name: (p) => `${p}ethane`, kind: "Haloalkane (R–X)", why: "The halogen sits on an sp³ carbon." },
  ethene: { l: "Ethene", before: chainMol(2, {}, [2]), after: (x) => chainMol(2, { 1: [x] }, [2]), name: (p) => `${p}ethene`, kind: "Vinylic halide", why: "The halogen sits directly on a double-bond (sp²) carbon." },
  benzene: { l: "Benzene", before: ringMol(), after: (x) => ringMol({ 1: x }), name: (p) => `${p}benzene`, kind: "Haloarene (Ar–X)", why: "The halogen sits directly on the aromatic ring." },
};

export function SwapLab() {
  const { award } = useOrg();
  const [p, setP] = useState("methane");
  const [x, setX] = useState(null);
  const [tried, setTried] = useState({});
  const P = PARENTS[p];
  const put = (h) => {
    setX(h);
    const t = { ...tried, [p]: true };
    setTried(t);
    if (Object.keys(t).length >= 3) award("s1.swap", 10);
  };
  return (
    <Lab tag="Swap lab" title="Replace a hydrogen with a halogen" sub="Choose a hydrocarbon, then drop in a halogen. Try three different hydrocarbons to earn the XP.">
      <Seg value={p} onChange={(v) => { setP(v); setX(null); }} items={Object.entries(PARENTS).map(([v, o]) => ({ v, l: o.l }))} />
      <div className="hx-stage">
        <div className="hx-pop" key={`${p}${x}`}><Mol mol={x ? P.after(x) : P.before} label={x ? P.name(HAL[x].prefix) : P.l} /></div>
      </div>
      <div className="og-row hx-halrow">
        {Object.entries(HAL).map(([k, v]) => (
          <button key={k} className={`hx-halbtn ${k}${x === k ? " on" : ""}`} onClick={() => put(k)}><b>{k}</b><small>{v.name}</small></button>
        ))}
      </div>
      {x ? (
        <div className="og-msg ok"><b>{P.name(HAL[x].prefix)}</b>: {P.kind}. {P.why}</div>
      ) : (
        <div className="og-msg info">Pick a halogen to swap with one hydrogen.</div>
      )}
    </Lab>
  );
}

/* ============ primary, secondary, tertiary ============ */
const DEG = [
  { v: "m", l: "CH₃Br", name: "bromomethane", n: 1, pos: 1, me: [], mol: chainMol(1, { 0: ["Br"] }), c: 0 },
  { v: "p", l: "CH₃CH₂Br", name: "bromoethane", n: 2, pos: 2, me: [], mol: chainMol(2, { 1: ["Br"] }), c: 1 },
  { v: "s", l: "(CH₃)₂CHBr", name: "2-bromopropane", n: 3, pos: 2, me: [], mol: chainMol(3, { 1: ["Br"] }), c: 1 },
  { v: "t", l: "(CH₃)₃CBr", name: "2-bromo-2-methylpropane", n: 3, pos: 2, me: [2], mol: chainMol(3, { 1: ["Br", "CH₃"] }), c: 1 },
];
const NEAR = { m: 0, p: 1, s: 2, t: 3 };

export function DegreeLab() {
  const { award } = useOrg();
  const [k, setK] = useState("p");
  const [seen, setSeen] = useState({ p: true });
  const d = DEG.find((x) => x.v === k);
  const go = (v) => { setK(v); const s = { ...seen, [v]: true }; setSeen(s); if (Object.keys(s).length === 4) award("s1.degree", 10); };
  return (
    <Lab tag="Counter" title="Count the carbon neighbours" sub="The glowing carbon holds the bromine. Count the other carbons joined to it. View all four to earn the XP.">
      <Seg value={k} onChange={go} items={DEG.map((x) => ({ v: x.v, l: x.l }))} />
      <div className="hx-stage"><div className="hx-pop" key={k}><Mol mol={d.mol} glow={[d.c]} label={d.name} /></div></div>
      <div className="hx-count">
        {[0, 1, 2].map((i) => <span key={i} className={i < NEAR[k] ? "on" : ""}>C</span>)}
        <b>{NEAR[k]} carbon neighbour{NEAR[k] === 1 ? "" : "s"}</b>
      </div>
      <div className="og-msg ok"><b>{d.name}</b> is a <b>{classOf(d.n, d.pos, d.me)}</b> halide.{k === "m" && " A methyl halide has no other carbon, so it is usually listed on its own."}</div>
    </Lab>
  );
}

/* ============ geminal or vicinal ============ */
export function DihalideLab() {
  const { award } = useOrg();
  const [b, setB] = useState(1);
  const [seen, setSeen] = useState({ 1: true });
  const go = (v) => { setB(v); const s = { ...seen, [v]: true }; setSeen(s); if (Object.keys(s).length === 3) award("s1.gemvic", 10); };
  const subs = b === 1 ? { 0: ["Cl", "Cl"] } : b === 2 ? { 0: ["Cl"], 1: ["Cl"] } : { 0: ["Cl"], 2: ["Cl"] };
  const info = b === 1
    ? ["1,1-dichloropropane", "Geminal (gem): both chlorine atoms on the same carbon."]
    : b === 2
      ? ["1,2-dichloropropane", "Vicinal (vic): the chlorine atoms are on neighbouring carbons."]
      : ["1,3-dichloropropane", "Neither gem nor vic: the chlorine atoms are two carbons apart."];
  return (
    <Lab tag="Move it" title="Where is the second chlorine?" sub="One chlorine stays on carbon 1. Move the other one and watch the label change. Try all three.">
      <Seg value={b} onChange={(v) => go(+v)} items={[{ v: 1, l: "On carbon 1" }, { v: 2, l: "On carbon 2" }, { v: 3, l: "On carbon 3" }]} />
      <div className="hx-stage"><div className="hx-pop" key={b}><Mol mol={chainMol(3, subs)} maxW={420} label={info[0]} /></div></div>
      <div className="og-msg ok"><b>{info[0]}</b>. {info[1]}</div>
    </Lab>
  );
}
