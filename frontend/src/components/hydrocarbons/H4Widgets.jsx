import { useState } from "react";
import { Seg } from "../organic/Primitives.jsx";
import { useOrg } from "../organic/ctx.js";
import { sb, rootOf } from "./hcLogic.js";

/* ============ the chain reactor ============ */
const START = { cl2: 10, ch4: 10, rad: 0, prod: 0, hcl: 0, cycles: 0, flashes: 0, log: [] };

export function ChainReactor() {
  const { award } = useOrg();
  const [s, setS] = useState(START);
  const push = (next, line) => {
    const st = { ...next, log: [line, ...s.log].slice(0, 5) };
    setS(st);
    if (st.cycles >= 5 && st.flashes === 1) award("s4.reactor", 15);
  };
  const flash = () => push({ ...s, cl2: s.cl2 - 1, rad: s.rad + 2, flashes: s.flashes + 1 }, "Initiation: UV splits Cl₂ → 2 Cl•  (two radicals appear)");
  const propagate = () => push({ ...s, ch4: s.ch4 - 1, cl2: s.cl2 - 1, prod: s.prod + 1, hcl: s.hcl + 1, cycles: s.cycles + 1 }, "Propagation: Cl• + CH₄ → HCl + •CH₃, then •CH₃ + Cl₂ → CH₃Cl + Cl•  (a radical is back)");
  const term = () => push({ ...s, rad: s.rad - 2, cl2: s.cl2 + 1 }, "Termination: Cl• + Cl• → Cl₂  (two radicals disappear)");
  const canFlash = s.cl2 >= 1, canProp = s.rad >= 1 && s.ch4 >= 1 && s.cl2 >= 1, canTerm = s.rad >= 2;
  const stuck = s.rad === 0 && s.flashes > 0;
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Chain reactor</span><h4>Run the chlorination of methane</h4></div>
      <p className="og-lab-sub">Flash UV <b>once</b>, then propagate five times. Notice that the number of radicals never changes while the chain runs.</p>
      <div className="hc-reactor">
        <div className="hc-stock"><small>CH₄</small><b>{s.ch4}</b></div>
        <div className="hc-stock"><small>Cl₂</small><b>{s.cl2}</b></div>
        <div className={`hc-stock rad${s.rad ? " on" : ""}`}><small>radicals</small><b>{s.rad}</b><span>{"•".repeat(Math.min(s.rad, 12))}</span></div>
        <div className="hc-stock out"><small>CH₃Cl made</small><b>{s.prod}</b></div>
        <div className="hc-stock out"><small>HCl made</small><b>{s.hcl}</b></div>
      </div>
      <div className="og-row">
        <button className="og-btn small" disabled={!canFlash} onClick={flash}>💡 Flash UV (initiation)</button>
        <button className="og-btn small" disabled={!canProp} onClick={propagate}>🔁 Propagate</button>
        <button className="og-btn ghost small" disabled={!canTerm} onClick={term}>💥 Terminate</button>
        <button className="og-btn ghost small" onClick={() => setS(START)}>Reset</button>
      </div>
      <ul className="hc-log">{s.log.length === 0 ? <li>Start with a UV flash. Without radicals the chain cannot begin.</li> : s.log.map((l, k) => <li key={k} className={k === 0 ? "new" : ""}>{l}</li>)}</ul>
      {stuck && <div className="og-msg no"><b>The chain has stopped.</b> No radicals are left, so nothing can propagate. A new UV flash restarts it.</div>}
      {s.cycles >= 5 && <div className="og-msg ok"><b>One initiation, {s.cycles} propagation cycles.</b> Each cycle makes CH₃Cl and HCl and regenerates a Cl• to carry on: that is why it is called a chain reaction.</div>}
    </div>
  );
}

/* ============ how much chlorine ============ */
const MIX = {
  ex4: { l: "Methane in excess", note: "Most Cl• meets a CH₄ molecule, so the first product dominates.", v: [82, 13, 4, 1] },
  eq: { l: "About 1 : 1", note: "Some CH₃Cl meets Cl• before CH₄ does, so a mixture forms.", v: [45, 30, 17, 8] },
  exCl: { l: "Chlorine in excess", note: "Plenty of Cl₂ keeps substituting, so the more chlorinated products pile up.", v: [8, 17, 30, 45] },
};
const PRODS = [["CH₃Cl", "chloromethane"], ["CH₂Cl₂", "dichloromethane"], ["CHCl₃", "trichloromethane"], ["CCl₄", "tetrachloromethane"]];

export function PolyChlor() {
  const { award } = useOrg();
  const [k, setK] = useState("ex4");
  const [seen, setSeen] = useState({ ex4: true });
  const go = (v) => { setK(v); const s = { ...seen, [v]: true }; setSeen(s); if (s.ex4 && s.eq && s.exCl) award("s4.mix", 10); };
  const M = MIX[k];
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Product mixture</span><h4>Why stop at one chlorine?</h4></div>
      <p className="og-lab-sub">Each C–H bond can be replaced in turn: CH₄ → CH₃Cl → CH₂Cl₂ → CHCl₃ → CCl₄. Try all three mixtures to earn the XP. The bars show the typical trend, not exact yields.</p>
      <Seg value={k} onChange={go} items={Object.entries(MIX).map(([v, x]) => ({ v, l: x.l }))} />
      <div className="hc-mixbars">
        {PRODS.map(([f, n], i) => (
          <div className="hc-mixrow" key={f}>
            <span className="og-mono">{f}</span><div className="hc-mixbar"><div style={{ width: `${M.v[i]}%` }} /></div><small>{n}</small>
          </div>
        ))}
      </div>
      <p className="hc-small">{M.note}</p>
    </div>
  );
}

/* ============ the cracker ============ */
const BIG = [8, 10, 12];
export function Cracker() {
  const { award } = useOrg();
  const [n, setN] = useState(10);
  const [m, setM] = useState(5);
  const [done, setDone] = useState([]);
  const mm = Math.min(m, n - 2);
  const k = n - mm;
  const key = `${n}-${mm}`;
  const crack = () => {
    const d = done.includes(key) ? done : [...done, key];
    setDone(d);
    if (d.length >= 3) award("s4.crack", 10);
  };
  const alkane = rootOf(mm) + "ane";
  const alkene = k === 2 ? "ethene" : `${rootOf(k)}-1-ene`;
  const ok = done.includes(key);
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Cracker</span><h4>Break a big alkane into useful pieces</h4></div>
      <p className="og-lab-sub">Cracking uses heat, often with a catalyst, to split large hydrocarbons into smaller alkanes and alkenes. Crack three different ways to earn the XP.</p>
      <Seg value={n} onChange={(v) => setN(+v)} items={BIG.map((b) => ({ v: b, l: `${rootOf(b)}ane C${sb(b)}H${sb(2 * b + 2)}` }))} />
      <div className="og-ctl" style={{ marginTop: 12 }}>
        <label className="og-ctl-l">Where to cut: alkane keeps {mm} carbons, alkene gets {k}</label>
        <input type="range" className="og-range" min="1" max={n - 2} value={mm} onChange={(e) => { setM(+e.target.value); }} />
      </div>
      <svg className="hc-crack" viewBox="0 0 720 120" role="img" aria-label="a carbon chain split in two">
        {Array.from({ length: n }, (_, i) => {
          const left = i < mm;
          const x = 30 + i * (660 / (n - 1)) + (ok ? (left ? -16 : 16) : 0);
          return <g key={i} className="hc-cr-atom"><circle cx={x} cy="60" r="17" className={left ? "hc-cr-a" : "hc-cr-b"} /><text x={x} y="66" textAnchor="middle" className="hc-ct">C</text></g>;
        })}
        {!ok && <text x={30 + (mm - 0.5) * (660 / (n - 1))} y="26" textAnchor="middle" className="hc-scissor">✂</text>}
      </svg>
      <div className="hc-reaction">{`C${sb(n)}H${sb(2 * n + 2)}`} <i>heat, catalyst</i> {`C${sb(mm)}H${sb(2 * mm + 2)}`} + {`C${sb(k)}H${sb(2 * k)}`}</div>
      <div className="hc-bpinfo"><span>Alkane: <b>{alkane}</b></span><span>Alkene: <b>{alkene}</b></span><span>Atoms: C {mm} + {k} = {n} ✓ · H {2 * mm + 2} + {2 * k} = {2 * n + 2} ✓</span></div>
      <div className="og-row" style={{ marginTop: 10 }}><button className="og-btn small" onClick={crack}>🔥 Crack it</button><span className="hc-small" style={{ margin: 0 }}>Cuts tried: {done.length}</span></div>
      <p className="hc-small">Refineries crack heavy, less useful oil fractions to get petrol-range alkanes and alkenes, the raw material for plastics.</p>
    </div>
  );
}
