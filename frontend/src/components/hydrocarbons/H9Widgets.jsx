import { useState } from "react";
import { Seg } from "../organic/Primitives.jsx";
import { MolSvg } from "../organic/Mol.jsx";
import { ring, elOf } from "../organic/mols.js";
import { BL } from "../organic/chem.js";
import { useOrg } from "../organic/ctx.js";
import { StepBar } from "./hcKit.jsx";

const hexPts = (cx, cy, R, start = -90) => Array.from({ length: 6 }, (_, k) => { const a = ((start + 60 * k) * Math.PI) / 180; return [cx + R * Math.cos(a), cy + R * Math.sin(a)]; });

/* ============ the nitration mechanism, step by step ============ */
const FRAMES = [
  { t: "1. Make the electrophile", d: "Concentrated sulphuric acid protonates nitric acid, which then loses water to give the nitronium ion NO₂⁺, a strong electrophile.", eq: "HNO₃ + H₂SO₄ → NO₂⁺ + HSO₄⁻ + H₂O" },
  { t: "2. The π cloud attacks", d: "The electron-rich ring donates two of its π electrons to NO₂⁺. A new C–N bond starts to form.", eq: "C₆H₆ + NO₂⁺ → arenium ion" },
  { t: "3. The arenium ion", d: "One carbon is now sp³ and carries both H and NO₂. The ring has lost its aromatic stability for a moment: the four remaining π electrons are spread over five carbons, and the ring is positive.", eq: "[C₆H₆NO₂]⁺ (a high-energy intermediate)" },
  { t: "4. Lose H⁺, regain the ring", d: "A base (HSO₄⁻) removes the H⁺ from the sp³ carbon. The electrons return to the ring, restoring aromaticity. Net result: H replaced by NO₂, which is substitution.", eq: "C₆H₅NO₂ + H₂SO₄  (nitrobenzene)" },
];

export function SubstitutionStepper() {
  const { award } = useOrg();
  const [f, setF] = useState(0);
  const go = (k) => { setF(k); if (k === 3) award("s9.stepper", 10); };
  const cx = 200, cy = 150, R = 74;
  const P = hexPts(cx, cy, R);
  const att = P[1];                                    // carbon that gets attacked (upper right)
  const ar = R * 0.6, rad = (d) => (d * Math.PI) / 180;
  const arc = `M ${cx + ar * Math.cos(rad(15))} ${cy + ar * Math.sin(rad(15))} A ${ar} ${ar} 0 1 1 ${cx + ar * Math.cos(rad(285))} ${cy + ar * Math.sin(rad(285))}`;
  const e = f === 1 ? [att[0] + 120, att[1] - 52] : f >= 2 ? [att[0] + 62, att[1] - 40] : [att[0] + 150, att[1] - 70];
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Mechanism</span><h4>Nitration of benzene in four steps</h4></div>
      <p className="og-lab-sub">Step through to the end to earn the XP. Notice that the ring is only <b>briefly</b> interrupted.</p>
      <svg className="hc-mech" viewBox="0 0 560 300" role="img" aria-label="nitration mechanism">
        <defs><marker id="hc-ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="12" markerHeight="12" markerUnits="userSpaceOnUse" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="var(--amber)" /></marker></defs>
        {f === 0 ? (
          <g>
            <text x="280" y="110" textAnchor="middle" className="hc-bigtext">HNO₃ + H₂SO₄</text>
            <text x="280" y="150" textAnchor="middle" className="hc-bigtext">↓</text>
            <text x="280" y="196" textAnchor="middle" className="hc-bigtext e">NO₂⁺ <tspan className="hc-axlab">the electrophile</tspan></text>
          </g>
        ) : (
          <g transform="translate(60,0)">
            {P.map((p, i) => { const q = P[(i + 1) % 6]; return <line key={i} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} className="hc-hexbond" />; })}
            {f === 1 && <circle cx={cx} cy={cy} r={R * 0.6} className="hc-hexcircle" />}
            {f === 2 && <path d={arc} className="hc-hexcircle open" />}
            {f === 2 && <text x={cx} y={cy + 8} textAnchor="middle" className="hc-plus">+</text>}
            {f === 3 && <circle cx={cx} cy={cy} r={R * 0.6} className="hc-hexcircle" />}
            {f >= 2 && <>
              {f === 2 && <line x1={att[0]} y1={att[1]} x2={att[0]} y2={att[1] - 38} className="hc-hexbond" />}<text x={att[0]} y={att[1] - 44} textAnchor="middle" className="hc-bigtext s">{f === 2 ? "H" : ""}</text>
              <line x1={att[0]} y1={att[1]} x2={att[0] + 48} y2={att[1] - 24} className="hc-hexbond" /><text x={att[0] + 68} y={att[1] - 18} textAnchor="middle" className="hc-bigtext s e">NO₂</text>
            </>}
            {f === 1 && <><text x={e[0] + 22} y={e[1] + 8} textAnchor="middle" className="hc-bigtext s e">NO₂⁺</text><path d={`M ${cx + 14} ${cy - 28} C ${cx + 30} ${cy - 110}, ${e[0] - 30} ${e[1] - 30}, ${e[0] - 10} ${e[1] + 2}`} className="hc-curve2" markerEnd="url(#hc-ar)" /></>}
            {f === 3 && <><text x={att[0] - 6} y={att[1] - 50} textAnchor="middle" className="hc-bigtext s">H⁺</text><path d={`M ${att[0] + 4} ${att[1] - 54} C ${att[0] + 60} ${att[1] - 90}, ${att[0] + 110} ${att[1] - 30}, ${att[0] + 150} ${att[1] - 10}`} className="hc-curve2" markerEnd="url(#hc-ar)" /><text x={att[0] + 154} y={att[1] - 4} className="hc-bigtext s">HSO₄⁻</text></>}
          </g>
        )}
      </svg>
      <div className="hc-mech-box"><b>{FRAMES[f].t}</b><p>{FRAMES[f].d}</p><div className="hc-reaction" style={{ fontSize: 22, margin: 0 }}>{FRAMES[f].eq}</div></div>
      <StepBar i={f} n={4} set={go} labels={FRAMES.map((x) => x.t)} />
    </div>
  );
}

/* ============ five substitution reactions ============ */
const RXN = {
  nitration: { l: "Nitration", reag: "conc. HNO₃ + conc. H₂SO₄", el: "NO₂⁺ (nitronium ion)", prod: "nitrobenzene", sub: "NO2", eq: "C₆H₆ + HNO₃ → C₆H₅NO₂ + H₂O" },
  sulph: { l: "Sulphonation", reag: "fuming H₂SO₄ (SO₃)", el: "SO₃, a neutral electrophile", prod: "benzenesulphonic acid", sub: "SO3H", eq: "C₆H₆ + SO₃ → C₆H₅SO₃H" },
  halo: { l: "Halogenation", reag: "Cl₂ + FeCl₃ (catalyst)", el: "Cl⁺ (from polarised Cl–Cl···FeCl₃)", prod: "chlorobenzene", sub: "Cl", eq: "C₆H₆ + Cl₂ → C₆H₅Cl + HCl" },
  alk: { l: "Friedel–Crafts alkylation", reag: "CH₃Cl + AlCl₃", el: "CH₃⁺ (methyl cation character)", prod: "toluene (methylbenzene)", sub: "CH3", eq: "C₆H₆ + CH₃Cl → C₆H₅CH₃ + HCl" },
  acyl: { l: "Friedel–Crafts acylation", reag: "CH₃COCl + AlCl₃", el: "CH₃CO⁺ (acylium ion)", prod: "acetophenone (phenylethanone)", sub: "COCH3", eq: "C₆H₆ + CH₃COCl → C₆H₅COCH₃ + HCl" },
};

function subMol(label) {
  const r = ring(6, [], [2, 1, 2, 1, 2, 1]);
  const a0 = r.atoms[0];
  const atoms = [...r.atoms, { x: a0.x, y: a0.y - BL, label, el: elOf(label) }];
  const bonds = [...r.bonds, { a: 0, b: 6, order: 1 }];
  return { atoms, bonds };
}

export function ReactionWheel() {
  const { award } = useOrg();
  const [k, setK] = useState("nitration");
  const [seen, setSeen] = useState({ nitration: true });
  const go = (v) => { setK(v); const s = { ...seen, [v]: true }; setSeen(s); if (Object.keys(s).length >= 5) award("s9.wheel", 10); };
  const R = RXN[k];
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Reaction wheel</span><h4>Five electrophilic substitutions</h4></div>
      <p className="og-lab-sub">All five follow the same mechanism: an electrophile is made, the ring attacks it, and H⁺ leaves. Only the reagent changes. Visit all five to earn the XP.</p>
      <Seg value={k} onChange={go} items={Object.entries(RXN).map(([v, x]) => ({ v, l: x.l }))} />
      <div className="hc-wheel">
        <div className="hc-wcard"><small>Reagents</small><b>{R.reag}</b></div>
        <div className="hc-wcard"><small>Electrophile</small><b>{R.el}</b></div>
        <div className="hc-wcard prod"><MolSvg mol={subMol(R.sub)} maxW={170} /><small>Product</small><b>{R.prod}</b></div>
      </div>
      <div className="hc-reaction">{R.eq}</div>
    </div>
  );
}

/* ============ directing effects ============ */
const SUBS = [
  { id: "OH", l: "–OH", cls: "op-act", name: "phenol", why: "The oxygen lone pair is donated into the ring by resonance (+R), which enriches the ortho and para carbons." },
  { id: "NH2", l: "–NH₂", cls: "op-act", name: "aniline", why: "The nitrogen lone pair is donated into the ring by resonance (+R), enriching ortho and para." },
  { id: "OCH3", l: "–OCH₃", cls: "op-act", name: "methoxybenzene", why: "Like –OH, the oxygen lone pair is donated by resonance (+R) to the ortho and para positions." },
  { id: "CH3", l: "–CH₃", cls: "op-act", name: "toluene", why: "An alkyl group pushes electrons into the ring (+I and hyperconjugation), mostly towards ortho and para." },
  { id: "Cl", l: "–Cl", cls: "op-deact", name: "chlorobenzene", why: "Halogens pull electrons through the σ bond (−I), so the ring is less reactive overall. But a lone pair can donate by resonance (+R) to ortho and para, so attack still goes there." },
  { id: "Br", l: "–Br", cls: "op-deact", name: "bromobenzene", why: "Same as chlorine: −I deactivates the ring, while +R from a lone pair keeps the directing effect ortho/para." },
  { id: "NO2", l: "–NO₂", cls: "meta", name: "nitrobenzene", why: "A strongly electron-withdrawing group (−I, −R). It makes ortho and para the most electron-poor, so the electrophile attacks the meta position." },
  { id: "COOH", l: "–COOH", cls: "meta", name: "benzoic acid", why: "Electron-withdrawing (−I, −R): the ring is deactivated, with ortho and para hit hardest, leaving meta as the best site." },
  { id: "CHO", l: "–CHO", cls: "meta", name: "benzaldehyde", why: "The C=O pulls π electrons out of the ring by resonance, so substitution goes meta." },
  { id: "COCH3", l: "–COCH₃", cls: "meta", name: "acetophenone", why: "A carbonyl group withdraws electrons: deactivating and meta directing." },
  { id: "CN", l: "–CN", cls: "meta", name: "benzonitrile", why: "The cyano group is strongly electron-withdrawing: deactivating and meta directing." },
];
const CLS = {
  "op-act": { t: "Ortho / para directing", e: "Activating (ring more reactive than benzene)", cols: ["rich", "poor0", "rich"] },
  "op-deact": { t: "Ortho / para directing", e: "Deactivating (ring less reactive than benzene)", cols: ["mid", "poor0", "mid"] },
  meta: { t: "Meta directing", e: "Deactivating (ring less reactive than benzene)", cols: ["poor", "best", "poor"] },
};
const POSLAB = ["ortho", "meta", "para"];

export function DirectorLab() {
  const { award } = useOrg();
  const [id, setId] = useState("CH3");
  const [seen, setSeen] = useState({});
  const S = SUBS.find((x) => x.id === id);
  const C = CLS[S.cls];
  const go = (v) => { setId(v); const c = SUBS.find((x) => x.id === v).cls; const s = { ...seen, [c]: true }; setSeen(s); if (s["op-act"] && s["op-deact"] && s.meta) award("s9.director", 10); };
  const P = hexPts(120, 125, 62);
  const colour = (k) => ({ rich: "var(--teal)", mid: "var(--amber)", poor: "var(--coral)", best: "var(--sky)", poor0: "var(--sky)" }[k]);
  // vertex 0 holds the substituent; 1,5 ortho; 2,4 meta; 3 para
  const role = [null, 0, 1, 2, 1, 0];
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Directing effects</span><h4>Where does the next group go?</h4></div>
      <p className="og-lab-sub">Choose a group already on the ring. See which positions an incoming electrophile prefers. Pick one from each class (activating o/p, halogen o/p, and meta) to earn the XP.</p>
      <div className="hc-chips">{SUBS.map((x) => <button key={x.id} className={`og-tabchip${id === x.id ? " on" : ""}`} onClick={() => go(x.id)}>{x.l}</button>)}</div>
      <div className="hc-shape-grid">
        <svg className="hc-dir" viewBox="0 0 240 250" role="img" aria-label="substituted benzene ring with reactivity colours">
          {P.map((p, i) => { const q = P[(i + 1) % 6]; return <line key={i} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} className="hc-hexbond" />; })}
          <circle cx="120" cy="125" r="38" className="hc-hexcircle" />
          <line x1={P[0][0]} y1={P[0][1]} x2={P[0][0]} y2={P[0][1] - 26} className="hc-hexbond" />
          <text x={P[0][0]} y={P[0][1] - 32} textAnchor="middle" className="hc-bigtext s">{S.l}</text>
          {P.map((p, i) => role[i] === null ? null : (
            <g key={i}><circle cx={p[0] + (p[0] - 120) * 0.38} cy={p[1] + (p[1] - 125) * 0.38} r="15" fill={colour(C.cols[role[i]])} opacity={C.cols[role[i]] === "poor0" ? 0.3 : 0.88} /><text x={p[0] + (p[0] - 120) * 0.38} y={p[1] + (p[1] - 125) * 0.38 + 5} textAnchor="middle" className="hc-dirt">{POSLAB[role[i]][0]}</text></g>
          ))}
        </svg>
        <div className="hc-shape-info">
          <h3>{S.l} on benzene ({S.name})</h3>
          <div className="hc-facts">
            <div><small>Directs to</small><b>{C.t}</b></div>
            <div><small>Effect on rate</small><b>{C.e}</b></div>
          </div>
          <p className="hc-small">{S.why}</p>
          <p className="hc-small"><b>o</b> = ortho (2 positions) · <b>m</b> = meta (2 positions) · <b>p</b> = para (1 position). {S.cls === "meta" ? "The bright blue meta positions are the least electron-poor, so they win." : "The strongly coloured o and p positions are the most attractive to the electrophile."}</p>
        </div>
      </div>
      <div className="hc-dirrule"><b>Remember:</b> electron-donating groups (–OH, –NH₂, –OR, alkyl) are o/p directors. Electron-withdrawing groups (–NO₂, –COOH, –CHO, –COR, –CN) are meta directors. Halogens are the exception: deactivating but o/p directing.</div>
    </div>
  );
}
