import { useState } from "react";
import { Seg } from "../organic/Primitives.jsx";
import { useOrg } from "../organic/ctx.js";

/* ============ twist test and cis-trans ============ */
function Grp({ x, y, t, tone }) {
  return <g><line x1={x < 270 ? 200 : 340} y1="130" x2={x} y2={y} className="hc-sbond" /><circle cx={x} cy={y} r={t === "H" ? 18 : 25} className={`hc-grp ${tone}`} /><text x={x} y={y + 6} textAnchor="middle" className="hc-stext">{t}</text></g>;
}

export function CisTrans() {
  const { award } = useOrg();
  const [mode, setMode] = useState("double");
  const [iso, setIso] = useState("cis");
  const [flip, setFlip] = useState(false);
  const [shake, setShake] = useState(0);
  const [tried, setTried] = useState({});
  const twist = () => {
    const t = { ...tried, [mode]: true };
    setTried(t);
    if (mode === "single") setFlip(!flip); else setShake(shake + 1);
    if (t.single && t.double) award("s5.twist", 10);
  };
  const upRight = iso === "cis" ? ["CH₃", "H"] : ["H", "CH₃"];
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Twist test</span><h4>Can the bond rotate?</h4></div>
      <p className="og-lab-sub">Try to twist the right-hand carbon in both a single and a double bond to earn the XP.</p>
      <Seg value={mode} onChange={(v) => { setMode(v); setFlip(false); }} items={[{ v: "single", l: "C–C single bond" }, { v: "double", l: "C=C double bond" }]} />
      <svg className="hc-twist" viewBox="0 0 540 260" role="img" aria-label="rotation about a bond">
        <g><Grp x={150} y={64} t="CH₃" tone="a" /><Grp x={150} y={196} t="H" tone="b" /></g>
        <g key={shake} className={mode === "double" && shake ? "hc-shake" : ""}>
          <g className="hc-flip" style={{ transform: mode === "single" && flip ? "scaleY(-1)" : "none", transformOrigin: "0px 130px" }}>
            <Grp x={390} y={64} t={mode === "single" ? "CH₃" : upRight[0]} tone={mode === "single" || upRight[0] === "CH₃" ? "a" : "b"} />
            <Grp x={390} y={196} t={mode === "single" ? "H" : upRight[1]} tone={mode === "single" || upRight[1] === "CH₃" ? "a" : "b"} />
          </g>
        </g>
        <line x1="212" y1={mode === "double" ? 124 : 130} x2="328" y2={mode === "double" ? 124 : 130} className="hc-sbond thick" />
        {mode === "double" && <line x1="212" y1="138" x2="328" y2="138" className="hc-sbond thick" />}
        <circle cx="200" cy="130" r="20" className="hc-scarbon" /><text x="200" y="137" textAnchor="middle" className="hc-stext">C</text>
        <circle cx="340" cy="130" r="20" className="hc-scarbon" /><text x="340" y="137" textAnchor="middle" className="hc-stext">C</text>
      </svg>
      <div className="og-row">
        <button className="og-btn small" onClick={twist}>🔄 Twist the right-hand carbon</button>
        {mode === "double" && <Seg small value={iso} onChange={setIso} items={[{ v: "cis", l: "cis-but-2-ene" }, { v: "trans", l: "trans-but-2-ene" }]} />}
      </div>
      {mode === "single"
        ? <div className="og-msg ok"><b>It rotates freely.</b> Twisting changes the shape but not the molecule, so single-bonded carbons give conformations, not isomers.</div>
        : <div className="og-msg no"><b>It is locked.</b> To rotate, the side-to-side overlap of the π bond would have to break, which costs a lot of energy. So the two arrangements are <b>different compounds</b>: {iso === "cis" ? "cis (the CH₃ groups on the same side), boiling point about 3.7 °C." : "trans (the CH₃ groups on opposite sides), boiling point about 0.9 °C."}</div>}
      <p className="hc-small">Geometrical isomerism needs <b>two different groups on each carbon</b> of the double bond. It is also called cis–trans or E/Z isomerism.</p>
    </div>
  );
}

/* ============ addition lab ============ */
const ALKENES = {
  ethene: { l: "Ethene", f: "CH₂=CH₂", prods: {
    h2: ["CH₃–CH₃", "ethane", "hydrogenation"], br2: ["BrCH₂–CH₂Br", "1,2-dibromoethane", "halogen addition"],
    hbr: ["CH₃–CH₂Br", "bromoethane", "hydrohalogenation"], h2o: ["CH₃–CH₂OH", "ethanol", "hydration"] } },
  propene: { l: "Propene", f: "CH₃–CH=CH₂", prods: {
    h2: ["CH₃–CH₂–CH₃", "propane", "hydrogenation"], br2: ["CH₃–CHBr–CH₂Br", "1,2-dibromopropane", "halogen addition"],
    hbr: ["CH₃–CHBr–CH₃", "2-bromopropane (major)", "hydrohalogenation, Markovnikov"], h2o: ["CH₃–CH(OH)–CH₃", "propan-2-ol (major)", "hydration, Markovnikov"] } },
};
const REAG = { h2: ["H₂ + Ni", "H₂, Ni catalyst"], br2: ["Br₂", "Br₂ (in CCl₄)"], hbr: ["HBr", "HBr"], h2o: ["H₂O / acid", "H₂O with an acid catalyst"] };

export function AdditionLab() {
  const { award } = useOrg();
  const [a, setA] = useState("ethene");
  const [r, setR] = useState("h2");
  const [seen, setSeen] = useState({ h2: true });
  const go = (v) => { setR(v); const s = { ...seen, [v]: true }; setSeen(s); if (s.h2 && s.br2 && s.hbr && s.h2o) award("s5.addition", 10); };
  const [pf, pn, kind] = ALKENES[a].prods[r];
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Addition lab</span><h4>What adds across the C=C?</h4></div>
      <p className="og-lab-sub">The π bond is weaker and more exposed than a σ bond, so alkenes react by <b>addition</b>. Try all four reagents to earn the XP.</p>
      <Seg value={a} onChange={setA} items={Object.entries(ALKENES).map(([v, x]) => ({ v, l: x.l }))} />
      <div className="hc-chips" style={{ marginTop: 12 }}>
        {Object.entries(REAG).map(([v, x]) => <button key={v} className={`og-tabchip${r === v ? " on" : ""}`} onClick={() => go(v)}>{x[0]}</button>)}
      </div>
      <div className="hc-reaction">{ALKENES[a].f} + {REAG[r][0].replace(" + Ni", "")} <i>{r === "h2" ? "Ni" : r === "h2o" ? "acid" : ""}</i> {pf}</div>
      <div className="hc-bpinfo"><span>Product: <b>{pn}</b></span><span>Type: <b>{kind}</b></span><span>Reagent: <b>{REAG[r][1]}</b></span></div>
      <p className="hc-small">One π bond is used up. Each carbon of the old double bond gains one new σ bond, and the molecule becomes saturated at that site.</p>
    </div>
  );
}

/* ============ test tubes ============ */
const TESTS = {
  br: { l: "Bromine solution", start: "#e8782a", end: "rgba(255,255,255,.08)", fresh: "orange-brown", done: "colourless" },
  mn: { l: "Cold dilute alkaline KMnO₄", start: "#9c3ad6", end: "rgba(255,255,255,.08)", fresh: "purple", done: "colourless (fades)" },
};
const SAMPLES = [
  { id: "hexane", l: "Hexane (an alkane)", pos: false, why: "Alkanes have no π bond to react with these reagents under these conditions, so the colour stays." },
  { id: "hexene", l: "Hex-1-ene (an alkene)", pos: true, why: "The C=C adds bromine, or is oxidised by permanganate, so the coloured reagent is used up and the colour disappears." },
  { id: "ethyne", l: "Ethyne (an alkyne)", pos: true, why: "The triple bond also adds bromine and is oxidised, so the colour fades." },
  { id: "benzene", l: "Benzene (an arene)", pos: false, why: "Benzene's delocalised ring resists addition and mild oxidation, so these tests stay negative. This is a clue to its special stability." },
];

export function TestTubes() {
  const { award } = useOrg();
  const [t, setT] = useState("br");
  const [s, setS] = useState("hexene");
  const [added, setAdded] = useState(false);
  const [log, setLog] = useState({});
  const sm = SAMPLES.find((x) => x.id === s);
  const T = TESTS[t];
  const run = () => {
    setAdded(true);
    const l = { ...log, [`${t}-${s}`]: true };
    setLog(l);
    if (Object.keys(l).length >= 6) award("s5.tubes", 10);
  };
  const reset = (fn) => { fn(); setAdded(false); };
  const faded = added && sm.pos;
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Test tubes</span><h4>Unsaturation tests</h4></div>
      <p className="og-lab-sub">Choose a test reagent and a sample, then add it. Run six different combinations to earn the XP. <b>Done: {Object.keys(log).length}</b></p>
      <Seg value={t} onChange={(v) => reset(() => setT(v))} items={Object.entries(TESTS).map(([v, x]) => ({ v, l: x.l }))} />
      <div className="hc-chips" style={{ marginTop: 12 }}>
        {SAMPLES.map((x) => <button key={x.id} className={`og-tabchip${s === x.id ? " on" : ""}`} onClick={() => reset(() => setS(x.id))}>{x.l}</button>)}
      </div>
      <div className="hc-tube-row">
        <div className="hc-tube"><div className="hc-liquid" style={{ background: faded ? T.end : T.start }} /></div>
        <div className="hc-tube-info">
          <p><b>{T.l}</b> starts <b>{T.fresh}</b>. Sample: <b>{sm.l}</b>.</p>
          <button className="og-btn small" disabled={added} onClick={run}>Add the sample</button>
          {added && <div className={`og-msg ${sm.pos ? "ok" : "info"}`}><b>{sm.pos ? `Colour fades: ${T.done}.` : "No change."}</b> {sm.why}</div>}
        </div>
      </div>
    </div>
  );
}

/* ============ ozonolysis ============ */
const OZ = [
  { id: "propene", name: "propene", l: "CH₃CH", r: "CH₂", p: ["ethanal (CH₃CHO)", "methanal (HCHO)"] },
  { id: "but2", name: "but-2-ene", l: "CH₃CH", r: "CHCH₃", p: ["ethanal (CH₃CHO)", "ethanal (CH₃CHO)"] },
  { id: "but1", name: "but-1-ene", l: "CH₃CH₂CH", r: "CH₂", p: ["propanal (CH₃CH₂CHO)", "methanal (HCHO)"] },
  { id: "iso", name: "2-methylpropene", l: "(CH₃)₂C", r: "CH₂", p: ["propanone (CH₃COCH₃)", "methanal (HCHO)"] },
  { id: "pent2", name: "pent-2-ene", l: "CH₃CH", r: "CHCH₂CH₃", p: ["ethanal (CH₃CHO)", "propanal (CH₃CH₂CHO)"] },
];

export function Ozonolysis() {
  const { award } = useOrg();
  const [id, setId] = useState("propene");
  const [cut, setCut] = useState(false);
  const [done, setDone] = useState({});
  const o = OZ.find((x) => x.id === id);
  const run = () => {
    setCut(true);
    const d = { ...done, [id]: true };
    setDone(d);
    if (Object.keys(d).length >= 3) award("s5.ozone", 10);
  };
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Ozonolysis</span><h4>Cut the double bond</h4></div>
      <p className="og-lab-sub">Ozone (O₃) followed by work-up cuts the C=C completely and puts an oxygen on each carbon, giving two carbonyl compounds. Cut three different alkenes to earn the XP.</p>
      <div className="hc-chips">{OZ.map((x) => <button key={x.id} className={`og-tabchip${id === x.id ? " on" : ""}`} onClick={() => { setId(x.id); setCut(false); }}>{x.name}</button>)}</div>
      <div className="hc-ozone">
        <span className="og-mono">{o.l}</span>
        <span className={`hc-dbl${cut ? " cut" : ""}`}>{cut ? "= O₃ =" : "="}</span>
        <span className="og-mono">{o.r}</span>
      </div>
      <div className="og-row"><button className="og-btn small" onClick={run} disabled={cut}>🧪 Add O₃, then work-up</button>{cut && <button className="og-btn ghost small" onClick={() => setCut(false)}>Undo</button>}</div>
      {cut && (
        <div className="hc-ozprod">
          {o.p.map((x, k) => <div key={k} className="og-card"><small>product {k + 1}</small><b>{x}</b></div>)}
        </div>
      )}
      <p className="hc-small">Each product keeps its half of the carbon chain, so identifying the two carbonyl compounds tells you <b>where the double bond was</b>. That is the main use of ozonolysis.</p>
    </div>
  );
}

/* ============ polymer builder ============ */
const MONO = {
  eth: { l: "Ethene", unit: "–CH₂–CH₂–", poly: "polyethene (polythene)", sub: null },
  prop: { l: "Propene", unit: "–CH₂–CH(CH₃)–", poly: "polypropene", sub: "CH₃" },
  vc: { l: "Chloroethene (vinyl chloride)", unit: "–CH₂–CHCl–", poly: "poly(vinyl chloride), PVC", sub: "Cl" },
};

export function PolymerBuilder() {
  const { award } = useOrg();
  const [m, setM] = useState("eth");
  const [k, setK] = useState(1);
  const [made, setMade] = useState({});
  const M = MONO[m];
  const add = () => {
    const nk = Math.min(k + 1, 8);
    setK(nk);
    if (nk >= 6) {
      const d = { ...made, [m]: true };
      setMade(d);
      if (d.eth && d.prop && d.vc) award("s5.poly", 10);
    }
  };
  const nC = k * 2;
  const pts = Array.from({ length: nC }, (_, i) => [40 + i * 44, i % 2 ? 90 : 120]);
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Polymer builder</span><h4>Join alkene monomers into a chain</h4></div>
      <p className="og-lab-sub">In polymerisation, many small monomers add to each other, using up the C=C each time. Build six units of each of the three polymers to earn the XP.</p>
      <Seg value={m} onChange={(v) => { setM(v); setK(1); }} items={Object.entries(MONO).map(([v, x]) => ({ v, l: x.l }))} />
      <svg className="hc-polymer" viewBox="0 0 400 200" role="img" aria-label="polymer chain">
        {pts.slice(1).map((p, i) => <line key={i} x1={pts[i][0]} y1={pts[i][1]} x2={p[0]} y2={p[1]} className="hc-sbond" />)}
        {pts.map((p, i) => (
          <g key={i}>
            <circle cx={p[0]} cy={p[1]} r="14" className={i < nC - 2 ? "hc-scarbon" : "hc-grp b"} /><text x={p[0]} y={p[1] + 5} textAnchor="middle" className="hc-ct small">C</text>
            {M.sub && i % 2 === 1 && <><line x1={p[0]} y1={p[1]} x2={p[0]} y2={p[1] - 32} className="hc-sbond" /><text x={p[0]} y={p[1] - 38} textAnchor="middle" className="hc-ct small">{M.sub}</text></>}
          </g>
        ))}
      </svg>
      <div className="hc-bpinfo"><span>Monomers joined: <b>{k}</b></span><span>Chain: <b className="og-mono">[{M.unit}]{k > 1 ? ` × ${k}` : ""}</b></span><span>Polymer: <b>{M.poly}</b></span></div>
      <div className="og-row" style={{ marginTop: 10 }}><button className="og-btn small" onClick={add} disabled={k >= 8}>➕ Add a monomer</button><button className="og-btn ghost small" onClick={() => setK(1)}>Restart</button></div>
      <p className="hc-small">In real polymers n is in the thousands: n CH₂=CH₂ → (–CH₂–CH₂–)ₙ. Polythene is used in bags and films, polypropene in ropes and containers, and PVC in pipes.</p>
    </div>
  );
}
