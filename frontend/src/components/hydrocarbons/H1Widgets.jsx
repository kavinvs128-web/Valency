import { useState } from "react";
import { Seg } from "../organic/Primitives.jsx";
import { MolSvg } from "../organic/Mol.jsx";
import { graph, hybridOf } from "../organic/mols.js";
import { useOrg } from "../organic/ctx.js";
import { sb, rootOf } from "./hcLogic.js";

/* ============ formula factory ============ */
const FAM = {
  alkane: { l: "Alkane", f: "CₙH₂ₙ₊₂", h: (n) => 2 * n + 2, min: 1, miss: 0, suf: "ane", bond: "all C–C single bonds" },
  alkene: { l: "Alkene", f: "CₙH₂ₙ", h: (n) => 2 * n, min: 2, miss: 2, suf: "ene", bond: "one C=C double bond" },
  alkyne: { l: "Alkyne", f: "CₙH₂ₙ₋₂", h: (n) => 2 * n - 2, min: 2, miss: 4, suf: "yne", bond: "one C≡C triple bond" },
};
const nm = (fam, n) => {
  if (fam === "alkane") return rootOf(n) + "ane";
  return n === 2 ? rootOf(n) + FAM[fam].suf : `${rootOf(n)}-1-${FAM[fam].suf}`;
};

export function FormulaFactory() {
  const { award } = useOrg();
  const [fam, setFam] = useState("alkane");
  const [n, setN] = useState(3);
  const [seen, setSeen] = useState({});
  const F = FAM[fam];
  const nn = Math.max(n, F.min);
  const h = F.h(nn);
  const mark = (f) => {
    const s = { ...seen, [f]: true };
    setSeen(s);
    if (s.alkane && s.alkene && s.alkyne) award("s1.factory", 10);
  };
  const setFamily = (f) => { setFam(f); mark(f); };
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Formula factory</span><h4>Pick a family and a chain length</h4></div>
      <p className="og-lab-sub">Try all three families to earn the XP. Watch how many hydrogens each carbon chain can hold.</p>
      <Seg value={fam} onChange={setFamily} items={Object.entries(FAM).map(([v, x]) => ({ v, l: x.l }))} />
      <div className="og-ctl" style={{ marginTop: 14 }}>
        <label className="og-ctl-l">Carbon atoms (n): {nn}</label>
        <input type="range" className="og-range" min="1" max="10" value={nn} onChange={(e) => setN(+e.target.value)} />
        {n < F.min && <div className="og-ctl-note">An {F.l.toLowerCase()} needs at least {F.min} carbons, so the slider is held at {F.min}.</div>}
      </div>
      <div className="hc-factory">
        <div className="hc-fbig"><small>{F.f} with n = {nn}</small><b className="og-mono">C{sb(nn)}H{sb(h)}</b><em>{nm(fam, nn)}</em></div>
        <div className="hc-hrow" aria-label="hydrogen count">
          {Array.from({ length: 2 * nn + 2 }, (_, k) => <span key={k} className={`hc-hdot${k < h ? " on" : ""}`}>H</span>)}
        </div>
        <p className="hc-hnote">{F.l}s have {F.bond}. A saturated chain holds <b>2n + 2 = {2 * nn + 2}</b> hydrogens. This one holds <b>{h}</b>{F.miss ? <>, which is <b>{F.miss}</b> fewer: each π bond removes 2 H.</> : <>: the chain is full.</>}</p>
      </div>
    </div>
  );
}

/* ============ hybridisation and shape ============ */
const SHAPES = {
  sp3: { l: "sp³", ex: "Methane CH₄ · ethane", ang: "109.5°", s: 25, shape: "Tetrahedral", len: "C–C 154 pm", bonds: "4 σ bonds, no π", fam: "alkane carbons" },
  sp2: { l: "sp²", ex: "Ethene CH₂=CH₂ · benzene", ang: "120°", s: 33, shape: "Trigonal planar", len: "C=C 134 pm", bonds: "3 σ bonds + 1 π bond", fam: "alkene and benzene carbons" },
  sp: { l: "sp", ex: "Ethyne HC≡CH", ang: "180°", s: 50, shape: "Linear", len: "C≡C 120 pm", bonds: "2 σ bonds + 2 π bonds", fam: "alkyne carbons" },
};

function ShapeSvg({ k }) {
  const cx = 250, cy = 150;
  const bond = (x, y, key) => <line key={key} x1={cx} y1={cy} x2={x} y2={y} className="hc-sbond" />;
  const atom = (x, y, key) => <g key={key}><circle cx={x} cy={y} r="19" className="hc-satom" /><text x={x} y={y + 6} textAnchor="middle" className="hc-stext">H</text></g>;
  return (
    <svg className="hc-shape" viewBox="0 0 500 300" role="img" aria-label={`${SHAPES[k].shape} geometry`}>
      {k === "sp3" && (
        <>
          {bond(150, 70, 1)}{bond(150, 235, 2)}
          <polygon points={`${cx},${cy} 345,215 365,190`} className="hc-wedge" />
          <line x1={cx} y1={cy} x2="350" y2="85" className="hc-sbond dash" />
          {atom(135, 62, "a")}{atom(135, 243, "b")}{atom(372, 215, "c")}{atom(362, 76, "d")}
          <path d="M 210 118 A 70 70 0 0 0 210 182" className="hc-arc" /><text x="170" y="156" className="hc-angle">109.5°</text>
        </>
      )}
      {k === "sp2" && (
        <>
          <ellipse cx={cx} cy="82" rx="26" ry="50" className="hc-lobe" /><ellipse cx={cx} cy="218" rx="26" ry="50" className="hc-lobe" />
          {bond(120, 150, 1)}{bond(315, 75, 2)}{bond(315, 225, 3)}
          {atom(100, 150, "a")}{atom(335, 62, "b")}{atom(335, 238, "c")}
          <text x="250" y="40" textAnchor="middle" className="hc-angle">p orbital (for the π bond)</text>
          <path d="M 175 140 A 48 48 0 0 1 292 118" className="hc-arc" style={{ opacity: 0 }} />
          <text x="300" y="156" className="hc-angle">120°</text>
        </>
      )}
      {k === "sp" && (
        <>
          <ellipse cx={cx} cy="80" rx="24" ry="48" className="hc-lobe" /><ellipse cx={cx} cy="220" rx="24" ry="48" className="hc-lobe" />
          <circle cx={cx} cy={cy} r="38" className="hc-lobe2" />
          {bond(90, 150, 1)}{bond(410, 150, 2)}
          {atom(70, 150, "a")}{atom(430, 150, "b")}
          <text x="250" y="30" textAnchor="middle" className="hc-angle">two p orbitals → two π bonds</text>
          <text x="250" y="288" textAnchor="middle" className="hc-angle">180°</text>
        </>
      )}
      <circle cx={cx} cy={cy} r="24" className="hc-scarbon" /><text x={cx} y={cy + 8} textAnchor="middle" className="hc-stext big">C</text>
    </svg>
  );
}

export function HybridShapes() {
  const { award } = useOrg();
  const [k, setK] = useState("sp3");
  const [seen, setSeen] = useState({ sp3: true });
  const S = SHAPES[k];
  const go = (v) => {
    setK(v);
    const s = { ...seen, [v]: true };
    setSeen(s);
    if (s.sp3 && s.sp2 && s.sp) award("s1.shapes", 10);
  };
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Shape lab</span><h4>See each carbon geometry</h4></div>
      <p className="og-lab-sub">Visit all three shapes to earn the XP.</p>
      <Seg value={k} onChange={go} items={Object.entries(SHAPES).map(([v, x]) => ({ v, l: x.l }))} />
      <div className="hc-shape-grid">
        <ShapeSvg k={k} />
        <div className="hc-shape-info">
          <h3>{S.shape}</h3>
          <div className="hc-facts">
            <div><small>Bond angle</small><b>{S.ang}</b></div>
            <div><small>s-character</small><b>{S.s}%</b></div>
            <div><small>Bonds around C</small><b>{S.bonds}</b></div>
            <div><small>Typical bond</small><b>{S.len}</b></div>
          </div>
          <p className="hc-small">Found in {S.fam}. Example: {S.ex}.</p>
        </div>
      </div>
    </div>
  );
}

/* ============ hybrid hunter ============ */
const HUNT = graph([[0, 0], [0.866, 0.5], [1.732, 0], [2.598, -0.5], [3.464, -1]], [], [[0, 1, 1], [1, 2, 2], [2, 3, 1], [3, 4, 3]]);
HUNT.name = "pent-3-en-1-yne";
const TASKS = ["sp³", "sp²", "sp"];

export function HybridHunter() {
  const { award } = useOrg();
  const [t, setT] = useState(0);
  const [sel, setSel] = useState([]);
  const [msg, setMsg] = useState(null);
  const want = HUNT.atoms.map((_, i) => i).filter((i) => hybridOf(HUNT, i) === TASKS[t]);
  const toggle = (i) => { if (msg?.ok) return; setMsg(null); setSel((s) => (s.includes(i) ? s.filter((x) => x !== i) : [...s, i])); };
  const check = () => {
    const ok = sel.length === want.length && want.every((i) => sel.includes(i));
    if (ok) {
      setMsg({ ok: true, text: `Yes. ${TASKS[t] === "sp³" ? "The CH₃ carbon has four σ bonds." : TASKS[t] === "sp²" ? "Each carbon of the C=C has three σ bonds and one π bond." : "Each carbon of the C≡C has two σ bonds and two π bonds."}` });
      if (t === TASKS.length - 1) award("s1.hunter", 10);
    } else setMsg({ ok: false, text: `Not yet. Count σ bonds on each carbon: 4 means sp³, 3 means sp², 2 means sp. You picked ${sel.length}, the target has ${want.length}.` });
  };
  const next = () => { setT(t + 1); setSel([]); setMsg(null); };
  const done = t === TASKS.length - 1 && msg?.ok;
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Hunt</span><h4>Find the hybridisation</h4></div>
      <p className="og-lab-sub">Molecule: <b>{HUNT.name}</b>, CH₃–CH=CH–C≡CH. Tap every carbon that is <b>{TASKS[t]}</b>, then check. Round {t + 1} of {TASKS.length}.</p>
      <div className="hc-molbox"><MolSvg mol={HUNT} mode="carbons" selected={sel} onAtom={toggle} maxW={460} /></div>
      <div className="og-row" style={{ marginTop: 12 }}>
        {!msg?.ok && <button className="og-btn small" onClick={check} disabled={!sel.length}>Check</button>}
        {msg?.ok && !done && <button className="og-btn small" onClick={next}>Next hybridisation</button>}
        {sel.length > 0 && !msg?.ok && <button className="og-btn ghost small" onClick={() => setSel([])}>Clear</button>}
      </div>
      {msg && <div className={`og-msg ${msg.ok ? "ok" : "no"}`}>{msg.text}{done && " All three found."}</div>}
    </div>
  );
}
