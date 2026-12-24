import { useState, useEffect } from "react";
import { Seg } from "../organic/Primitives.jsx";
import { MolSvg } from "../organic/Mol.jsx";
import { ring } from "../organic/mols.js";
import { useOrg, shuffle } from "../organic/ctx.js";

/* ============ from Kekulé to the hybrid ============ */
const hexPts = (cx, cy, R) => Array.from({ length: 6 }, (_, k) => { const a = ((-90 + 60 * k) * Math.PI) / 180; return [cx + R * Math.cos(a), cy + R * Math.sin(a)]; });
const inset = (p, q, cx, cy, f = 0.78) => { const pm = [cx + (p[0] - cx) * f, cy + (p[1] - cy) * f], qm = [cx + (q[0] - cx) * f, cy + (q[1] - cy) * f]; return [pm, qm]; };

function Hexagon({ mode }) {
  const cx = 150, cy = 140, R = 88;
  const P = hexPts(cx, cy, R);
  const dbl = mode === "k1" ? [0, 2, 4] : mode === "k2" ? [1, 3, 5] : [];
  if (mode === "pi") {
    return (
      <svg className="hc-hex" viewBox="0 0 300 280" role="img" aria-label="side view of the pi cloud">
        <ellipse cx="150" cy="82" rx="112" ry="30" className="hc-cloud" /><ellipse cx="150" cy="198" rx="112" ry="30" className="hc-cloud" />
        <polygon points="46,140 90,168 210,168 254,140 210,112 90,112" className="hc-ringflat" />
        {[[70, 140], [110, 160], [190, 160], [230, 140], [190, 120], [110, 120]].map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r="9" className="hc-scarbon" />)}
        <text x="150" y="30" textAnchor="middle" className="hc-angle">π cloud above the ring</text>
        <text x="150" y="268" textAnchor="middle" className="hc-angle">π cloud below the ring</text>
      </svg>
    );
  }
  return (
    <svg className="hc-hex" viewBox="0 0 300 280" role="img" aria-label="benzene drawing">
      {P.map((p, i) => { const q = P[(i + 1) % 6]; return <line key={i} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} className="hc-hexbond" />; })}
      {dbl.map((i) => { const [a, b] = inset(P[i], P[(i + 1) % 6], cx, cy); return <line key={`d${i}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} className="hc-hexbond inner" />; })}
      {mode === "hybrid" && <circle cx={cx} cy={cy} r={R * 0.62} className="hc-hexcircle" />}
      {P.map((p, i) => <circle key={`c${i}`} cx={p[0]} cy={p[1]} r="5" className="hc-hexdot" />)}
    </svg>
  );
}

const MODES = {
  k1: { l: "Kekulé 1", note: "One way to draw alternating single and double bonds. If this were real, the three C=C bonds (134 pm) would be shorter than the three C–C bonds (154 pm)." },
  k2: { l: "Kekulé 2", note: "The other arrangement. Experiment shows only ONE form of 1,2-dichlorobenzene exists, so benzene does not flip between these." },
  hybrid: { l: "Hybrid", note: "The real benzene is a resonance hybrid of both drawings. Every C–C bond is identical, 139 pm long, between a single and a double bond." },
  pi: { l: "π cloud", note: "The six unhybridised p orbitals, one on each carbon, overlap sideways all round the ring. The six π electrons are delocalised in a doughnut above and below the plane." },
};
const LEN = [["C–C single", 154], ["Benzene (all six)", 139], ["C=C double", 134]];

export function KekuleLab() {
  const { award } = useOrg();
  const [mode, setMode] = useState("k1");
  const [anim, setAnim] = useState(false);
  const [seen, setSeen] = useState({ k1: true });
  useEffect(() => {
    if (!anim) return undefined;
    const id = setInterval(() => setMode((m) => (m === "k1" ? "k2" : "k1")), 800);
    return () => clearInterval(id);
  }, [anim]);
  const go = (v) => {
    setAnim(false); setMode(v);
    const s = { ...seen, [v]: true };
    setSeen(s);
    if (s.k1 && s.k2 && s.hybrid && s.pi) award("s8.kekule", 10);
  };
  const M = MODES[mode];
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Structure lab</span><h4>What does benzene really look like?</h4></div>
      <p className="og-lab-sub">Visit all four views to earn the XP. You can also let the two Kekulé drawings flicker.</p>
      <Seg value={mode} onChange={go} items={Object.entries(MODES).map(([v, x]) => ({ v, l: x.l }))} />
      <div className="hc-shape-grid">
        <Hexagon mode={mode} />
        <div className="hc-shape-info">
          <p>{M.note}</p>
          <div className="hc-lenbars">
            {LEN.map(([n, v]) => (
              <div key={n} className={mode === "hybrid" || mode === "pi" ? (n.startsWith("Benzene") ? "hit" : "") : (n.startsWith("Benzene") ? "" : "hit")}><span>{n}</span><i style={{ width: `${(v - 110) * 1.4}%` }} /><b>{v} pm</b></div>
            ))}
          </div>
          <button className="og-btn ghost small" onClick={() => { setAnim((a) => !a); if (!anim) setMode("k1"); }}>{anim ? "Stop the flicker" : "Flicker the two Kekulé forms"}</button>
        </div>
      </div>
    </div>
  );
}

/* ============ Hückel checker ============ */
const RINGS = [
  { id: "benzene", name: "Benzene", mol: ring(6, [], [2, 1, 2, 1, 2, 1]), planar: true, conj: true, pi: 6, arom: true, why: "Planar, cyclic, fully conjugated, with 6 π electrons = 4(1) + 2. Aromatic." },
  { id: "cyclohexane", name: "Cyclohexane", mol: ring(6), planar: false, conj: false, pi: 0, arom: false, why: "It has no π electrons and is not planar (it puckers into a chair). Not aromatic." },
  { id: "cyclohexene", name: "Cyclohexene", mol: ring(6, [], [2, 1, 1, 1, 1, 1]), planar: false, conj: false, pi: 2, arom: false, why: "Only one C=C and four sp³ carbons, so the ring is not fully conjugated. Not aromatic." },
  { id: "cbd", name: "Cyclobutadiene", mol: ring(4, [], [2, 1, 2, 1]), planar: true, conj: true, pi: 4, arom: false, why: "It is planar, cyclic and conjugated, but has 4 π electrons. 4 is 4n (n = 1), not 4n + 2, so it is anti-aromatic and very unstable." },
  { id: "cot", name: "Cyclooctatetraene", mol: ring(8, [], [2, 1, 2, 1, 2, 1, 2, 1]), planar: false, conj: true, pi: 8, arom: false, why: "8 π electrons is 4n again, and the ring twists into a tub shape so it is not planar. It behaves like an ordinary alkene." },
];
const mark = (v) => (v ? "✓" : "✗");

export function HuckelChecker() {
  const { award } = useOrg();
  const [order] = useState(() => shuffle(RINGS));
  const [i, setI] = useState(0);
  const [pick, setPick] = useState(null);
  const [score, setScore] = useState(0);
  const fin = i >= order.length;
  const r = order[i];
  const choose = (v) => {
    if (pick !== null) return;
    setPick(v);
    if (v === r.arom) { const s = score + 1; setScore(s); if (s >= 4) award("s8.huckel", 10); }
  };
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Hückel's rule</span><h4>Aromatic or not?</h4></div>
      <p className="og-lab-sub">A ring is aromatic when it is <b>planar, cyclic, fully conjugated</b> and has <b>(4n + 2) π electrons</b>: 2, 6, 10 and so on. Four right answers earn the XP. <b>Score: {score}</b></p>
      {fin ? (
        <div className="og-msg ok"><b>Done.</b> You got {score} of {order.length}.</div>
      ) : (
        <>
          <div className="hc-huckel">
            <div className="hc-hmol"><MolSvg mol={r.mol} maxW={200} /><b>{r.name}</b></div>
            <div>
              <div className="og-row">
                <button className={`hc-opt${pick !== null ? (r.arom ? " right" : pick === true ? " wrong" : " dim") : ""}`} onClick={() => choose(true)} disabled={pick !== null}>Aromatic</button>
                <button className={`hc-opt${pick !== null ? (!r.arom ? " right" : pick === false ? " wrong" : " dim") : ""}`} onClick={() => choose(false)} disabled={pick !== null}>Not aromatic</button>
              </div>
              {pick !== null && (
                <table className="og-table hc-criteria"><tbody>
                  <tr><td>Planar</td><td className={r.planar ? "ok" : "no"}>{mark(r.planar)}</td></tr>
                  <tr><td>Cyclic and fully conjugated</td><td className={r.conj ? "ok" : "no"}>{mark(r.conj)}</td></tr>
                  <tr><td>π electrons</td><td>{r.pi}</td></tr>
                  <tr><td>Is it 4n + 2 ?</td><td className={[2, 6, 10].includes(r.pi) ? "ok" : "no"}>{mark([2, 6, 10].includes(r.pi))}</td></tr>
                </tbody></table>
              )}
            </div>
          </div>
          {pick !== null && (
            <div className={`og-msg ${pick === r.arom ? "ok" : "no"}`}>
              <b>{pick === r.arom ? "Correct." : "Not quite."}</b> {r.why}
              <div style={{ marginTop: 10 }}><button className="og-btn small" onClick={() => { setI(i + 1); setPick(null); }}>{i + 1 >= order.length ? "Finish" : "Next ring"}</button></div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

/* ============ the extra stability of benzene ============ */
const HYD = [
  { k: 1, name: "Cyclohexene (1 C=C)", actual: 120 },
  { k: 2, name: "Cyclohexa-1,3-diene (2 C=C)", actual: 232 },
  { k: 3, name: "Benzene (3 C=C-like)", actual: 208 },
];

export function Stabilisation() {
  const { award } = useOrg();
  const [k, setK] = useState(1);
  const H = HYD[k - 1];
  const expected = 120 * k;
  const diff = expected - H.actual;
  const go = (v) => { setK(v); if (v === 3) award("s8.stab", 10); };
  const bar = (v, cls) => <div className={`hc-hbar ${cls}`} style={{ width: `${(v / 380) * 100}%` }}><b>{v} kJ/mol</b></div>;
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Evidence</span><h4>Heat released on hydrogenation</h4></div>
      <p className="og-lab-sub">Each isolated C=C releases about 120 kJ/mol when hydrogenated. Compare what you would <b>expect</b> with what is <b>measured</b>. Look at benzene to earn the XP.</p>
      <Seg value={k} onChange={(v) => go(+v)} items={HYD.map((h) => ({ v: h.k, l: h.name.split(" (")[0] }))} />
      <div className="hc-hrows">
        <div><small>Expected (120 × {k})</small>{bar(expected, "exp")}</div>
        <div><small>Measured for {H.name}</small>{bar(H.actual, "act")}</div>
      </div>
      <div className={`og-msg ${diff > 100 ? "ok" : "info"}`}>
        {diff > 100 ? <><b>Benzene releases {diff} kJ/mol less than expected.</b> It starts from a much lower, more stable energy: that difference is its extra stabilisation (resonance energy), about 150 kJ/mol. This is why benzene resists addition and prefers substitution.</> : diff > 0 ? <>Only {diff} kJ/mol less than expected: a small effect from the conjugated double bonds. Now look at benzene.</> : <>Matches the expectation: isolated double bonds each behave as an alkene should.</>}
      </div>
    </div>
  );
}
