import { useState } from "react";
import { Seg } from "../organic/Primitives.jsx";
import { useOrg, shuffle } from "../organic/ctx.js";

/* ============ the bond breaker ============ */
const BONDS = [
  { id: "cl", a: "Cl", b: "Cl", enA: 3.0, enB: 3.0, tip: "Same atom on both sides, so the pair is shared perfectly evenly. UV light supplies the energy." },
  { id: "br", a: "CH₃", b: "Br", enA: 2.5, enB: 2.8, tip: "Br is more electronegative than carbon, so the bond is polar and the pair is pulled towards Br." },
  { id: "hcl", a: "H", b: "Cl", enA: 2.1, enB: 3.0, tip: "A very polar bond. In water it breaks so that Cl takes the pair." },
];
const AX = 200, BX = 400, CY = 120;

export function BondBreaker() {
  const { award } = useOrg();
  const [bid, setBid] = useState("cl");
  const [mode, setMode] = useState("homo");        // homo | hetero
  const [side, setSide] = useState("B");           // which atom takes the pair in heterolysis
  const [broken, setBroken] = useState(false);
  const [did, setDid] = useState({});
  const bond = BONDS.find((b) => b.id === bid);

  const reset = (fn) => { fn(); setBroken(false); };
  const doBreak = () => {
    const next = !broken;
    setBroken(next);
    if (next) {
      const d = { ...did, [mode]: true };
      setDid(d);
      if (d.homo && d.hetero) award("s2.break", 10);
    }
  };

  const toA = mode === "hetero" && side === "A";
  const toB = mode === "hetero" && side === "B";
  const moveA = broken ? -80 : 0, moveB = broken ? 80 : 0;
  // the two bonding electrons: e1 sits left of centre, e2 right of centre
  const e1 = { x: 292, y: CY }, e2 = { x: 308, y: CY };
  let t1 = { x: 0, y: 0 }, t2 = { x: 0, y: 0 };
  if (broken) {
    if (mode === "homo") { t1 = { x: (AX - 80 + 62) - e1.x, y: 0 }; t2 = { x: (BX + 80 - 62) - e2.x, y: 0 }; }
    else if (toA) { t1 = { x: (AX - 80 + 62) - e1.x, y: -9 }; t2 = { x: (AX - 80 + 62) - e2.x, y: 9 }; }
    else { t1 = { x: (BX + 80 - 62) - e1.x, y: -9 }; t2 = { x: (BX + 80 - 62) - e2.x, y: 9 }; }
  }
  const charge = (atom) => {
    if (!broken) return "";
    if (mode === "homo") return "•";
    return (atom === "A") === toA ? "−" : "+";
  };
  const likely = mode === "homo"
    ? bond.enA === bond.enB
    : (toA ? bond.enA >= bond.enB : bond.enB >= bond.enA);
  const likelyText = mode === "homo"
    ? (bond.enA === bond.enB ? "Likely: identical atoms, even sharing." : "Possible with heat or UV light, but this polar bond usually prefers heterolysis in a polar solvent.")
    : bond.enA === bond.enB ? "Unlikely: both atoms are identical, so neither should win the pair." : likely ? "Likely: the pair goes to the more electronegative atom." : "Unlikely: the pair would go to the LESS electronegative atom.";
  const prodA = mode === "homo" ? `${bond.a}•` : toA ? `${bond.a}⁻` : `${bond.a}⁺`;
  const prodB = mode === "homo" ? `${bond.b}•` : toB ? `${bond.b}⁻` : `${bond.b}⁺`;

  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Bond breaker</span><h4>Split a covalent bond two ways</h4></div>
      <p className="og-lab-sub">Choose a bond and a way to break it, then press the button. Watch where the two bonding electrons go.</p>
      <div className="rx-controls">
        <Seg small items={BONDS.map((b) => ({ v: b.id, l: `${b.a}–${b.b}` }))} value={bid} onChange={(v) => reset(() => setBid(v))} />
        <Seg small items={[{ v: "homo", l: "Homolytic" }, { v: "hetero", l: "Heterolytic" }]} value={mode} onChange={(v) => reset(() => setMode(v))} />
        {mode === "hetero" && <Seg small items={[{ v: "A", l: `Pair → ${bond.a}` }, { v: "B", l: `Pair → ${bond.b}` }]} value={side} onChange={(v) => reset(() => setSide(v))} />}
      </div>

      <svg className="rx-svg" viewBox="0 0 600 240" role="img" aria-label="A covalent bond breaking">
        <defs>
          <marker id="rxb-full" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="var(--amber)" /></marker>
          <marker id="rxb-half" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5" stroke="var(--amber)" strokeWidth="2.4" fill="none" /></marker>
        </defs>
        <line x1={AX + 46} y1={CY} x2={BX - 46} y2={CY} className="rx-bondline" style={{ opacity: broken ? 0 : 1 }} />
        <g className="rx-atom" style={{ transform: `translateX(${moveA}px)` }}>
          <circle cx={AX} cy={CY} r="48" className="rx-atom-a" /><text x={AX} y={CY + 11} textAnchor="middle" className="rx-atom-t">{bond.a}</text>
        </g>
        <g className="rx-atom" style={{ transform: `translateX(${moveB}px)` }}>
          <circle cx={BX} cy={CY} r="48" className="rx-atom-b" /><text x={BX} y={CY + 11} textAnchor="middle" className="rx-atom-t">{bond.b}</text>
        </g>
        <text x={AX - 80 + 36} y={CY - 62} className="rx-charge" style={{ opacity: broken ? 1 : 0 }}>{charge("A")}</text>
        <text x={BX + 80 - 36} y={CY - 62} className="rx-charge" style={{ opacity: broken ? 1 : 0 }}>{charge("B")}</text>
        <g className="rx-e" style={{ transform: `translate(${t1.x}px, ${t1.y}px)` }}><circle cx={e1.x} cy={e1.y} r="7" /></g>
        <g className="rx-e" style={{ transform: `translate(${t2.x}px, ${t2.y}px)` }}><circle cx={e2.x} cy={e2.y} r="7" /></g>
        {!broken && mode === "homo" && (
          <g className="rx-arrows">
            <path d="M292 108 C 282 66, 258 66, 252 98" markerEnd="url(#rxb-half)" />
            <path d="M308 108 C 318 66, 342 66, 348 98" markerEnd="url(#rxb-half)" />
          </g>
        )}
        {!broken && mode === "hetero" && (
          <g className="rx-arrows">
            {toB ? <path d="M300 106 C 318 44, 372 50, 352 92" markerEnd="url(#rxb-full)" /> : <path d="M300 106 C 282 44, 228 50, 248 92" markerEnd="url(#rxb-full)" />}
          </g>
        )}
        <text x="300" y="214" textAnchor="middle" className="rx-svg-cap">{broken ? `${prodA}  +  ${prodB}` : mode === "homo" ? "two fish-hook arrows: one electron each way" : "one full-headed arrow: the whole pair moves"}</text>
      </svg>

      <div className="og-row" style={{ marginTop: 6 }}>
        <button className="og-btn" onClick={doBreak}>{broken ? "Re-form the bond" : "Break the bond"}</button>
        {broken && <span className="og-chip lime">{mode === "homo" ? "two free radicals" : "a cation and an anion"}</span>}
      </div>
      <div className={`og-msg ${broken ? (likely ? "ok" : "no") : "info"}`}>
        {broken ? <><b>{likelyText}</b> </> : null}{bond.tip}
      </div>
      <p className="rx-small">Electronegativity: {bond.a === "CH₃" ? "C 2.5" : `${bond.a} ${bond.enA}`}, {bond.b} {bond.enB}. Try both kinds of cleavage to unlock the XP.</p>
    </div>
  );
}

/* ============ which way will it break? ============ */
const CASES = [
  { s: "Cl₂ is exposed to ultraviolet light.", a: "homo", why: "A non-polar bond plus UV energy: each atom keeps one electron, so Cl• radicals form." },
  { s: "CH₃–Br is dissolved in a polar solvent that can stabilise ions.", a: "hetero", why: "A polar bond in an ion-stabilising medium breaks unevenly. Br takes the pair and CH₃⁺ + Br⁻ form." },
  { s: "The products of a bond fission are two species, each with an unpaired electron.", a: "homo", why: "Unpaired electrons mean free radicals, and radicals come from homolysis." },
  { s: "HCl dissolves in water and gives H⁺ and Cl⁻.", a: "hetero", why: "Cl takes both bonding electrons, giving a cation and an anion." },
  { s: "A mechanism shows fish-hook arrows.", a: "homo", why: "Fish-hook arrows move one electron at a time: that is homolysis." },
  { s: "A mechanism shows one full-headed curved arrow from the bond to an atom.", a: "hetero", why: "A full-headed arrow moves an electron pair onto one atom: that is heterolysis." },
  { s: "A peroxide initiator is heated and breaks its weak O–O bond.", a: "homo", why: "Heat or an initiator splitting a weak bond evenly gives radicals." },
  { s: "The bond is strongly polar and a nucleophile is nearby.", a: "hetero", why: "Polar bonds break unevenly: one atom leaves with the electron pair." },
];

export function CleaveClassifier() {
  const { award } = useOrg();
  const [order] = useState(() => shuffle(CASES));
  const [i, setI] = useState(0);
  const [pick, setPick] = useState(null);
  const [score, setScore] = useState(0);
  const c = order[i % order.length];
  const choose = (k) => {
    if (pick) return;
    setPick(k);
    if (k === c.a) { const s = score + 1; setScore(s); if (s >= 6) award("s2.classify", 10); }
  };
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Clues</span><h4>Which way will it break?</h4></div>
      <p className="og-lab-sub">Read the clue and decide: <b>homolytic</b> or <b>heterolytic</b>? Six right answers earn the XP. <b>Score: {score}</b></p>
      <div className="og-case">🔎 {c.s}</div>
      <div className="rx-pickrow">
        {[{ k: "homo", l: "Homolytic", sub: "radicals" }, { k: "hetero", l: "Heterolytic", sub: "ions" }].map((o) => (
          <button key={o.k} disabled={!!pick} onClick={() => choose(o.k)} className={`rx-pick plain${pick ? (o.k === c.a ? " right" : o.k === pick ? " wrong" : " dim") : ""}`}>
            <b>{o.l}</b><small>{o.sub}</small>
          </button>
        ))}
      </div>
      {pick && (
        <div className={`og-msg ${pick === c.a ? "ok" : "no"}`}>
          <b>{pick === c.a ? "Correct." : "Not quite."}</b> {c.why}
          <div style={{ marginTop: 10 }}><button className="og-btn small" onClick={() => { setI(i + 1); setPick(null); }}>Next clue</button></div>
        </div>
      )}
    </div>
  );
}
