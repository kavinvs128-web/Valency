import { useState } from "react";
import { Seg } from "../organic/Primitives.jsx";
import { useOrg } from "../organic/ctx.js";
import { sb, rootOf } from "./hcLogic.js";

/* ============ boiling points of the straight-chain alkanes ============ */
const BP = [-162, -89, -42, -0.5, 36, 69, 98, 126, 151, 174];
const alk = (n) => rootOf(n) + "ane";
const NAMES10 = ["methane", "ethane", "propane", "butane", "pentane", "hexane", "heptane", "octane", "nonane", "decane"];

export function BoilingPoints() {
  const { award } = useOrg();
  const [n, setN] = useState(1);
  const [seen, setSeen] = useState({});
  const pick = (k) => {
    setN(k);
    const s = { ...seen, [k]: true };
    setSeen(s);
    if (s[1] && s[4] && s[5] && s[10]) award("s3.bp", 10);
  };
  const bp = BP[n - 1];
  const gas = bp < 25;
  const top = 190, bot = 170, H = 250;
  const y = (v) => ((top - v) / (top + bot)) * H + 10;
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Boiling points</span><h4>Longer chains boil higher</h4></div>
      <p className="og-lab-sub">Tap bars for methane, butane, pentane and decane to earn the XP. The dashed line is room temperature (25 °C): a bar that ends above it is a liquid at room temperature.</p>
      <svg className="hc-bpchart" viewBox="0 0 640 290" role="img" aria-label="boiling points of C1 to C10 alkanes">
        <line x1="20" x2="620" y1={y(0)} y2={y(0)} className="hc-axis" />
        <line x1="20" x2="620" y1={y(25)} y2={y(25)} className="hc-room" /><text x="618" y={y(25) - 6} className="hc-axlab" textAnchor="end">25 °C</text>
        {BP.map((v, i) => {
          const x = 36 + i * 60;
          const y0 = y(0), y1 = y(v);
          return (
            <g key={i} className={`hc-bpbarg${n === i + 1 ? " cur" : ""}`} onClick={() => pick(i + 1)}>
              <rect x={x} y={Math.min(y0, y1)} width="42" height={Math.abs(y1 - y0)} rx="6" />
              <text x={x + 21} y="282" textAnchor="middle" className="hc-axlab">C{sb(i + 1)}</text>
            </g>
          );
        })}
      </svg>
      <div className="hc-bpinfo">
        <b>{NAMES10[n - 1]}</b> <span className="og-mono">C{sb(n)}H{sb(2 * n + 2)}</span>
        <span>boils at <b>{bp} °C</b></span>
        <span className={`og-chip ${gas ? "sky" : "amber"}`}>{gas ? "gas at room temperature" : "liquid at room temperature"}</span>
      </div>
      <p className="hc-small">Alkanes are non-polar, so only weak London (dispersion) forces hold the molecules together. A longer chain has a bigger electron cloud and more surface contact, so the forces add up and more heat is needed to separate the molecules. Solid alkanes (paraffin wax) appear for much longer chains.</p>
    </div>
  );
}

/* ============ ethane rotor ============ */
const energy = (t) => 6 * (1 + Math.cos((3 * t * Math.PI) / 180));   // kJ/mol, 0 deg = eclipsed (12), 60 deg = staggered (0)
const polar = (cx, cy, r, deg) => [cx + r * Math.cos((deg * Math.PI) / 180), cy - r * Math.sin((deg * Math.PI) / 180)];

export function EthaneRotor() {
  const { award } = useOrg();
  const [t, setT] = useState(20);
  const [seen, setSeen] = useState({});
  const cx = 150, cy = 150;
  const near = (v, goals) => goals.some((g) => Math.abs(((v - g + 540) % 360) - 180) < 4);
  const stag = near(t, [60, 180, 300]);
  const ecl = near(t, [0, 120, 240, 360]);
  const move = (v) => {
    setT(v);
    const s = { ...seen };
    if (near(v, [60, 180, 300])) s.st = true;
    if (near(v, [0, 120, 240, 360])) s.ec = true;
    setSeen(s);
    if (s.st && s.ec) award("s3.rotor", 10);
  };
  const front = [90, 210, 330].map((a) => a + t);
  const back = [90, 210, 330];
  const curve = Array.from({ length: 73 }, (_, k) => `${k ? "L" : "M"} ${20 + k * 3.6} ${100 - energy(k * 5) * 6.2}`).join(" ");
  const E = energy(t);
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Conformations</span><h4>Rotate the C–C bond in ethane</h4></div>
      <p className="og-lab-sub">Looking straight down the C–C bond (a Newman projection), the front carbon's three hydrogens are drawn from the centre; the back carbon's from the circle. Rotate the front carbon. Find the staggered and the eclipsed shapes to earn the XP.</p>
      <div className="hc-newman-grid">
        <svg className="hc-newman" viewBox="0 0 300 300" role="img" aria-label="Newman projection of ethane">
          {back.map((a) => { const [x1, y1] = polar(cx, cy, 54, a), [x2, y2] = polar(cx, cy, 104, a), [hx, hy] = polar(cx, cy, 120, a); return <g key={a}><line x1={x1} y1={y1} x2={x2} y2={y2} className="hc-nbond back" /><circle cx={hx} cy={hy} r="13" className="hc-nh back" /><text x={hx} y={hy + 5} textAnchor="middle" className="hc-nht">H</text></g>; })}
          <circle cx={cx} cy={cy} r="54" className="hc-ncircle" />
          {front.map((a) => { const [x2, y2] = polar(cx, cy, 98, a), [hx, hy] = polar(cx, cy, 114, a); return <g key={a}><line x1={cx} y1={cy} x2={x2} y2={y2} className="hc-nbond" /><circle cx={hx} cy={hy} r="13" className="hc-nh" /><text x={hx} y={hy + 5} textAnchor="middle" className="hc-nht">H</text></g>; })}
        </svg>
        <div>
          <svg className="hc-ecurve" viewBox="0 0 300 120" role="img" aria-label="torsional energy against angle">
            <line x1="20" y1="100" x2="280" y2="100" className="hc-axis" />
            <path d={curve} className="hc-curve" />
            <circle cx={20 + (t / 5) * 3.6} cy={100 - E * 6.2} r="7" className="hc-marker" />
            <text x="22" y="116" className="hc-axlab">0°</text><text x="278" y="116" textAnchor="end" className="hc-axlab">360°</text>
            <text x="26" y="20" className="hc-axlab">energy</text>
          </svg>
          <div className="hc-bpinfo"><span>Angle <b>{t}°</b></span><span>Torsional energy <b>{E.toFixed(1)} kJ/mol</b></span></div>
          <div className={`og-msg ${stag ? "ok" : ecl ? "no" : "info"}`} style={{ marginTop: 8 }}>
            {stag ? <><b>Staggered.</b> Each front H sits between two back H atoms. The C–H bonds are as far apart as possible, so torsional strain is lowest: the most stable form.</> : ecl ? <><b>Eclipsed.</b> Front H atoms sit right behind the back ones. The bond pairs repel, so torsional strain is highest: about 12 kJ/mol above the staggered form.</> : <>Between the two extremes. The molecule is not stuck: it passes through such shapes constantly.</>}
          </div>
        </div>
      </div>
      <input className="og-range" type="range" min="0" max="360" step="5" value={t} onChange={(e) => move(+e.target.value)} style={{ maxWidth: "100%", marginTop: 12 }} aria-label="rotation angle" />
      <div className="og-row" style={{ marginTop: 8 }}>
        <button className="og-btn ghost small" onClick={() => move(60)}>Snap to staggered</button>
        <button className="og-btn ghost small" onClick={() => move(0)}>Snap to eclipsed</button>
      </div>
    </div>
  );
}

/* ============ preparation lab ============ */
const RS = { 1: "CH₃", 2: "C₂H₅", 3: "C₃H₇" };
const ALKENE = { 2: "C₂H₄", 3: "C₃H₆", 4: "C₄H₈" };
const alkF = (m) => `C${sb(m)}H${sb(2 * m + 2)}`;
const METHODS = {
  hydro: { l: "Hydrogenation", cond: "Ni or Pt", note: "The alkene keeps its carbon chain; H₂ adds across the double bond.", from: "an alkene" },
  wurtz: { l: "Wurtz reaction", cond: "Na, dry ether", note: "Two alkyl halides join: the chain length doubles. Using two different halides gives a mixture.", from: "an alkyl halide" },
  decarb: { l: "Decarboxylation", cond: "NaOH + CaO, heat", note: "The sodium salt of an acid loses one carbon as sodium carbonate: the chain gets one carbon shorter.", from: "a sodium carboxylate" },
  reduce: { l: "Reduction of alkyl halide", cond: "2[H] (a reducing agent)", note: "X is replaced by H, so the chain length is unchanged.", from: "an alkyl halide" },
};

export function PrepLab() {
  const { award } = useOrg();
  const [m, setM] = useState("hydro");
  const [k, setK] = useState(2);
  const [seen, setSeen] = useState({ hydro: true });
  const go = (v) => { setM(v); const s = { ...seen, [v]: true }; setSeen(s); if (s.hydro && s.wurtz && s.decarb && s.reduce) award("s3.prep", 10); };
  const M = METHODS[m];
  const kk = m === "hydro" ? Math.max(k, 2) : k;
  let eq, prod, carbons;
  if (m === "hydro") { prod = kk; eq = <>{ALKENE[kk]} + H₂ <i>{M.cond}</i> {alkF(kk)}</>; carbons = `${kk} → ${prod}`; }
  else if (m === "wurtz") { prod = 2 * kk; eq = <>2 {RS[kk]}Br + 2 Na <i>{M.cond}</i> {alkF(prod)} + 2 NaBr</>; carbons = `${kk} → ${prod}`; }
  else if (m === "decarb") { prod = kk; eq = <>{RS[kk]}COONa + NaOH <i>{M.cond}</i> {alkF(prod)} + Na₂CO₃</>; carbons = `${kk + 1} → ${prod}`; }
  else { prod = kk; eq = <>{RS[kk]}Cl + 2[H] <i>{M.cond}</i> {alkF(prod)} + HCl</>; carbons = `${kk} → ${prod}`; }
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Prep lab</span><h4>Four ways to make an alkane</h4></div>
      <p className="og-lab-sub">Try all four methods to earn the XP. Watch what happens to the number of carbons.</p>
      <Seg value={m} onChange={go} items={Object.entries(METHODS).map(([v, x]) => ({ v, l: x.l }))} />
      <div className="og-ctl" style={{ marginTop: 14 }}>
        <label className="og-ctl-l">{m === "hydro" ? "Starting alkene" : `Alkyl group R in the ${M.from}`}</label>
        <div className="hc-chips">
          {(m === "hydro" ? [2, 3, 4] : [1, 2, 3]).map((x) => (
            <button key={x} className={`og-tabchip${kk === x ? " on" : ""}`} onClick={() => setK(x)}>{m === "hydro" ? ALKENE[x] : RS[x]}</button>
          ))}
        </div>
      </div>
      <div className="hc-reaction">{eq}</div>
      <div className="hc-bpinfo"><span>Product: <b>{alk(prod)}</b></span><span>Carbon count: <b>{carbons}</b></span><span>Conditions: <b>{M.cond}</b></span></div>
      <p className="hc-small">{M.note}</p>
    </div>
  );
}

/* ============ combustion balancer ============ */
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const tally = (n, co) => ({
  left: { C: co[0] * n, H: co[0] * (2 * n + 2), O: co[1] * 2 },
  right: { C: co[2], H: co[3] * 2, O: co[2] * 2 + co[3] },
});
const balanced = (n, co) => { const { left, right } = tally(n, co); return left.C === right.C && left.H === right.H && left.O === right.O; };

function Balancer({ n }) {
  const { award } = useOrg();
  const [co, setCo] = useState([1, 1, 1, 1]);   // alkane, O2, CO2, H2O
  const set = (i, d) => {
    const x = [...co];
    x[i] = Math.max(1, Math.min(40, x[i] + d));
    setCo(x);
    if (n >= 3 && balanced(n, x)) award("s3.balance", 10);
  };
  const { left, right } = tally(n, co);
  const ok = balanced(n, co);
  const labels = [`C${sb(n)}H${sb(2 * n + 2)}`, "O₂", "CO₂", "H₂O"];
  const lowest = ok && co.reduce((g, v) => gcd(g, v), 0) === 1;
  return (
    <>
      <div className="hc-balance">
        {co.map((c, i) => (
          <span key={i} className="hc-coef">
            {i === 2 && <em>→</em>}{i === 1 || i === 3 ? <em>+</em> : null}
            <span className="hc-coefbox"><button aria-label="less" onClick={() => set(i, -1)}>−</button><b>{c}</b><button aria-label="more" onClick={() => set(i, 1)}>+</button></span>
            <span className="og-mono hc-sp">{labels[i]}</span>
          </span>
        ))}
      </div>
      <table className="og-table hc-tally"><tbody>
        <tr><td></td><td><b>C</b></td><td><b>H</b></td><td><b>O</b></td></tr>
        <tr><td>Left</td><td>{left.C}</td><td>{left.H}</td><td>{left.O}</td></tr>
        <tr><td>Right</td><td className={left.C === right.C ? "ok" : "no"}>{right.C}</td><td className={left.H === right.H ? "ok" : "no"}>{right.H}</td><td className={left.O === right.O ? "ok" : "no"}>{right.O}</td></tr>
      </tbody></table>
      <div className={`og-msg ${ok ? "ok" : "info"}`}>{ok ? <><b>Balanced.</b> {lowest ? "These are the lowest whole numbers." : "It balances, but you can divide to reach the lowest whole numbers."} Complete combustion needs excess oxygen and releases heat.</> : "Count the atoms on each side. Balance C first, then H, and leave O for last."}</div>
    </>
  );
}

export function CombustionBalancer() {
  const [n, setN] = useState(2);
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Balancer</span><h4>Balance the combustion of an alkane</h4></div>
      <p className="og-lab-sub">Alkanes burn in excess oxygen to give carbon dioxide and water. Balance an alkane with three or more carbons to earn the XP.</p>
      <Seg value={n} onChange={(v) => setN(+v)} items={[1, 2, 3, 4, 5].map((k) => ({ v: k, l: NAMES10[k - 1] }))} />
      <Balancer key={n} n={n} />
    </div>
  );
}
