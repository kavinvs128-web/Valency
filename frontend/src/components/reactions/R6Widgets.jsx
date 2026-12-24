import { useState } from "react";
import { Seg } from "../organic/Primitives.jsx";
import { MolSvg } from "../organic/Mol.jsx";
import { MOL } from "../organic/mols.js";
import { useOrg, shuffle } from "../organic/ctx.js";

/* ============ pattern player: how the pieces move ============ */
const swap = (p) => ({ ...p, tokens: Object.fromEntries(Object.entries(p.tokens).map(([k, t]) => [k, { ...t, b: t.a, a: t.b }])), bonds: { b: p.bonds.a, a: p.bonds.b } });
const ADD = {
  l: "Addition", rule: "A + B joins across a double bond: C=C + X–Y → X–C–C–Y",
  say: "Two molecules become one. The π bond of C=C is used up and each carbon picks up a new partner.",
  real: "CH₂=CH₂ + Br₂ → BrCH₂–CH₂Br",
  tokens: {
    C1: { t: "C", c: "teal", b: [210, 130], a: [210, 130] }, C2: { t: "C", c: "teal", b: [330, 130], a: [330, 130] },
    X: { t: "X", c: "amber", b: [210, 230], a: [210, 40] }, Y: { t: "Y", c: "coral", b: [330, 230], a: [330, 40] },
  },
  bonds: { b: [["C1", "C2", 2], ["X", "Y", 1]], a: [["C1", "C2", 1], ["C1", "X", 1], ["C2", "Y", 1]] },
};
const PATTERNS = {
  sub: {
    l: "Substitution", rule: "A–B + C → A–C + B",
    say: "One atom or group is swapped for another. The number of pieces stays the same.",
    real: "CH₄ + Cl₂ —UV→ CH₃Cl + HCl",
    tokens: {
      A: { t: "A", c: "teal", b: [130, 130], a: [130, 130] }, B: { t: "B", c: "coral", b: [250, 130], a: [440, 130] }, C: { t: "C", c: "amber", b: [440, 130], a: [250, 130] },
    },
    bonds: { b: [["A", "B", 1]], a: [["A", "C", 1]] },
  },
  add: ADD,
  elim: { ...swap(ADD), l: "Elimination", rule: "X–C–C–Y → C=C + X–Y", say: "Two groups leave from neighbouring carbons and a double bond forms between them. It is addition run backwards.", real: "CH₃CH₂OH —conc. H₂SO₄, heat→ CH₂=CH₂ + H₂O" },
  rearr: {
    l: "Rearrangement", rule: "G moves from one carbon to its neighbour",
    say: "Nothing leaves and nothing arrives. A group migrates inside the molecule, so the connectivity changes.",
    real: "CH₃CH₂CH₂⁺ → CH₃CH⁺CH₃  (a hydride shift)",
    tokens: {
      C1: { t: "C", c: "teal", b: [130, 150], a: [130, 150] }, C2: { t: "C", c: "teal", b: [250, 150], a: [250, 150] }, C3: { t: "C", c: "teal", b: [370, 150], a: [370, 150] },
      G: { t: "G", c: "amber", b: [130, 60], a: [250, 60] },
    },
    bonds: { b: [["C1", "C2", 1], ["C2", "C3", 1], ["G", "C1", 1]], a: [["C1", "C2", 1], ["C2", "C3", 1], ["G", "C2", 1]] },
  },
};

function Bond({ p, q, order }) {
  const dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy) || 1, nx = (-dy / L) * 5, ny = (dx / L) * 5;
  return order === 2 ? (
    <>
      <line x1={p[0] + nx} y1={p[1] + ny} x2={q[0] + nx} y2={q[1] + ny} className="rx-chainbond" />
      <line x1={p[0] - nx} y1={p[1] - ny} x2={q[0] - nx} y2={q[1] - ny} className="rx-chainbond" />
    </>
  ) : <line x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} className="rx-chainbond" />;
}

export function PatternPlayer() {
  const { award } = useOrg();
  const [k, setK] = useState("sub");
  const [after, setAfter] = useState(false);
  const [seen, setSeen] = useState({});
  const pat = PATTERNS[k];
  const st = after ? "a" : "b";
  const play = () => {
    const n = !after;
    setAfter(n);
    if (n) { const s = { ...seen, [k]: true }; setSeen(s); if (Object.keys(s).length >= 4) award("s6.pattern", 10); }
  };
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Pattern player</span><h4>See how the pieces move</h4></div>
      <p className="og-lab-sub">Each reaction type moves the pieces in its own pattern. Choose a type and press Play. Play all four to unlock the XP.</p>
      <Seg small items={Object.entries(PATTERNS).map(([v, o]) => ({ v, l: o.l }))} value={k} onChange={(v) => { setK(v); setAfter(false); }} />
      <div className="rx-reactline og-mono">{pat.rule}</div>
      <svg className="rx-svg" viewBox="0 0 560 270" role="img" aria-label={`${pat.l} pattern`}>
        {["b", "a"].map((s) => (
          <g key={s} className="rx-fade" style={{ opacity: st === s ? 1 : 0 }}>
            {pat.bonds[s].map(([p, q, o], n) => <Bond key={n} p={pat.tokens[p][s]} q={pat.tokens[q][s]} order={o} />)}
          </g>
        ))}
        {Object.entries(pat.tokens).map(([id, t]) => {
          const [x, y] = t[st];
          return (
            <g key={id} className="rx-move" style={{ transform: `translate(${x}px, ${y}px)` }}>
              <circle r="27" className={`rx-tok ${t.c}`} /><text y="8" textAnchor="middle" className="rx-ct">{t.t}</text>
            </g>
          );
        })}
      </svg>
      <div className="og-row"><button className="og-btn" onClick={play}>{after ? "Rewind" : "Play"}</button></div>
      <div className="og-msg info"><b>{pat.l}.</b> {pat.say}<div className="rx-real">Real example: <span className="og-mono">{pat.real}</span></div></div>
    </div>
  );
}

/* ============ reaction court ============ */
const TYPES = ["Substitution", "Addition", "Elimination", "Rearrangement", "Oxidation", "Reduction"];
const COURT = [
  { eq: "CH₄ + Cl₂ —UV light→ CH₃Cl + HCl", ok: ["Substitution"], why: "A hydrogen is replaced by chlorine: substitution (free-radical chlorination)." },
  { eq: "CH₂=CH₂ + Br₂ → BrCH₂–CH₂Br", ok: ["Addition"], why: "Bromine adds across the C=C double bond, which becomes a single bond: addition." },
  { eq: "CH₃CH₂OH —conc. H₂SO₄, heat→ CH₂=CH₂ + H₂O", ok: ["Elimination"], why: "Water is removed from neighbouring carbons and a double bond forms: elimination (dehydration)." },
  { eq: "CH₃CH₂Br + OH⁻ → CH₃CH₂OH + Br⁻", ok: ["Substitution"], why: "OH replaces Br: substitution. (Practice problem 2 from the lesson.)" },
  { eq: "CH₃CH₂OH —[O]→ CH₃CHO", ok: ["Oxidation"], why: "The carbon gains a C=O bond and loses a C–H bond: oxidation." },
  { eq: "CH₃CHO —[O]→ CH₃COOH", ok: ["Oxidation"], why: "One more C–O bond appears and the last C–H on that carbon goes: oxidation." },
  { eq: "CH₂=CH₂ + H₂ —Ni→ CH₃–CH₃", ok: ["Addition", "Reduction"], why: "Both labels are right. Hydrogen adds across C=C (addition), and the carbons gain C–H bonds (reduction)." },
  { eq: "CH₃CH₂CH₂⁺ → CH₃CH⁺CH₃", ok: ["Rearrangement"], why: "A hydride moves to the neighbouring carbon: rearrangement to a more stable carbocation." },
  { eq: "CH₃COOH → CH₃CH₂OH  (reduction)", ok: ["Reduction"], why: "A carboxylic acid is reduced to a primary alcohol: fewer C–O bonds, more C–H bonds." },
];

export function ReactionCourt() {
  const { award } = useOrg();
  const [order] = useState(() => shuffle(COURT));
  const [i, setI] = useState(0);
  const [pick, setPick] = useState(null);
  const [score, setScore] = useState(0);
  const c = order[i % order.length];
  const choose = (t) => {
    if (pick) return;
    setPick(t);
    if (c.ok.includes(t)) { const s = score + 1; setScore(s); if (s >= 7) award("s6.court", 12); }
  };
  const right = pick && c.ok.includes(pick);
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Reaction court</span><h4>Name the type</h4></div>
      <p className="og-lab-sub">Ask yourself what changed. Seven right answers earn the XP. <b>Score: {score}</b></p>
      <div className="rx-eqcard og-mono">{c.eq}</div>
      <div className="og-chiprow" style={{ marginTop: 14 }}>
        {TYPES.map((t) => <button key={t} disabled={!!pick} className={`og-tabchip${pick ? (c.ok.includes(t) ? " on" : t === pick ? " bad" : "") : ""}`} onClick={() => choose(t)}>{t}</button>)}
      </div>
      {pick && (
        <div className={`og-msg ${right ? "ok" : "no"}`}>
          <b>{right ? "Correct." : `Not quite. The answer is ${c.ok.join(" (or ")}${c.ok.length > 1 ? ")" : ""}.`}</b> {c.why}
          <div style={{ marginTop: 10 }}><button className="og-btn small" onClick={() => { setI(i + 1); setPick(null); }}>Next case</button></div>
        </div>
      )}
    </div>
  );
}

/* ============ the oxidation ladder ============ */
const RUNGS = [
  { mol: MOL.ethanol, name: "Ethanol", f: "CH₃CH₂OH", tag: "alcohol", co: 1, ch: 2 },
  { mol: MOL.ethanal, name: "Ethanal", f: "CH₃CHO", tag: "aldehyde", co: 2, ch: 1 },
  { mol: MOL.ethanoicAcid, name: "Ethanoic acid", f: "CH₃COOH", tag: "carboxylic acid", co: 3, ch: 0 },
];

export function OxRedLadder() {
  const { award } = useOrg();
  const [lv, setLv] = useState(0);
  const [back, setBack] = useState(false);
  const r = RUNGS[lv];
  const up = () => setLv((v) => Math.min(2, v + 1));
  const down = () => { setLv((v) => Math.max(0, v - 1)); setBack(true); if (lv === 2) award("s6.ladder", 8); };
  const peak = lv === 2;
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Ladder</span><h4>Climb up by oxidation, down by reduction</h4></div>
      <p className="og-lab-sub">Count the bonds on the highlighted carbon. <b>Oxidation</b> adds C–O bonds or removes C–H bonds. <b>Reduction</b> does the opposite. Climb to the top, then come back down for the XP.</p>
      <div className="rx-oxrow">
        <div className="rx-oxmol"><MolSvg mol={r.mol} mode="carbons" hl={[1]} hlColor="var(--amber)" maxW={300} pad={34} /><b>{r.name}</b><small className="og-mono">{r.f} · {r.tag}</small></div>
        <div className="rx-oxcounts">
          <div><small>C–O bonds on this carbon</small><div className="rx-pips">{[1, 2, 3].map((n) => <i key={n} className={n <= r.co ? "on co" : ""} />)}<b>{r.co}</b></div></div>
          <div><small>C–H bonds on this carbon</small><div className="rx-pips">{[1, 2].map((n) => <i key={n} className={n <= r.ch ? "on ch" : ""} />)}<b>{r.ch}</b></div></div>
        </div>
      </div>
      <div className="og-row" style={{ marginTop: 16 }}>
        <button className="og-btn" disabled={lv === 2} onClick={up}>Oxidise [O] ↑</button>
        <button className="og-btn ghost" disabled={lv === 0} onClick={down}>Reduce [H] ↓</button>
      </div>
      <div className={`og-msg ${peak ? "ok" : "info"}`}>
        {lv === 0 && "Primary alcohol: one C–O bond and two C–H bonds on this carbon. Oxidise it."}
        {lv === 1 && "Aldehyde: the carbon gained a second C–O bond (C=O) and lost a C–H bond. That is oxidation. Another [O] will add a third."}
        {lv === 2 && `Carboxylic acid: three C–O bonds and no C–H on this carbon. It cannot be oxidised any further here. Now press Reduce.${back ? " Reduction takes you back down." : ""}`}
      </div>
      <p className="rx-small">In practice a strong reducing agent takes the acid all the way down to the alcohol in one step. The ladder shows it rung by rung only to count bonds.</p>
    </div>
  );
}

/* ============ carbocation rearrangement: a hydride shift ============ */
const SHIFTS = {
  a: { l: "Primary → secondary", before: ["CH₃", "CH₂", "CH₂⁺"], after: ["CH₃", "CH⁺", "CH₃"], from: 1, to: 2, eq: "CH₃CH₂CH₂⁺ → CH₃CH⁺CH₃" },
  b: { l: "Primary → tertiary", before: ["(CH₃)₂", "CH", "CH₂⁺"], after: ["(CH₃)₂", "C⁺", "CH₃"], from: 1, to: 3, eq: "(CH₃)₂CHCH₂⁺ → (CH₃)₃C⁺" },
};
const XS = [110, 280, 450];

export function HydrideShift() {
  const { award } = useOrg();
  const [k, setK] = useState("a");
  const [done, setDone] = useState(false);
  const [seen, setSeen] = useState({});
  const s = SHIFTS[k];
  const labels = done ? s.after : s.before;
  const go = () => {
    const n = !done;
    setDone(n);
    if (n) { const x = { ...seen, [k]: true }; setSeen(x); if (x.a && x.b) award("s6.shift", 10); }
  };
  const level = done ? s.to : 1;
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Rearrangement</span><h4>A carbocation moves to get more stable</h4></div>
      <p className="og-lab-sub">A hydrogen, with its bonding pair, can slide from a neighbouring carbon onto the positive carbon. The charge moves to where it is better supported. Try both examples.</p>
      <Seg small items={Object.entries(SHIFTS).map(([v, o]) => ({ v, l: o.l }))} value={k} onChange={(v) => { setK(v); setDone(false); }} />
      <svg className="rx-svg" viewBox="0 0 560 230" role="img" aria-label="Hydride shift">
        <defs><marker id="rx6-ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="var(--amber)" /></marker></defs>
        <line x1={XS[0]} y1="150" x2={XS[1]} y2="150" className="rx-chainbond" /><line x1={XS[1]} y1="150" x2={XS[2]} y2="150" className="rx-chainbond" />
        {XS.map((x, n) => (
          <g key={n}>
            <rect x={x - 64} y="118" width="128" height="64" rx="16" className={`rx-node${labels[n].includes("⁺") ? " plus" : ""}`} />
            <text x={x} y="159" textAnchor="middle" className="rx-ct small">{labels[n]}</text>
          </g>
        ))}
        <path d="M280 108 C 320 30, 410 30, 450 108" className="rx-curve" markerEnd="url(#rx6-ah)" style={{ opacity: done ? 0 : 1 }} />
        <g className="rx-move" style={{ transform: `translate(${done ? 170 : 0}px, 0px)` }}>
          <circle cx="280" cy="60" r="19" className="rx-h" /><text x="280" y="67" textAnchor="middle" className="rx-ht small">H</text>
        </g>
        <text x="280" y="214" textAnchor="middle" className="rx-svg-cap">{done ? `H⁻ has moved: the charge is now on a ${k === "a" ? "secondary" : "tertiary"} carbon` : "the H and its bonding pair will slide across (1,2-hydride shift)"}</text>
      </svg>
      <div className="rx-stabbar">
        <span>primary</span><span>secondary</span><span>tertiary</span>
        <i className="rx-stabfill" style={{ width: `${(level / 3) * 100}%` }} />
      </div>
      <div className="og-row" style={{ marginTop: 14 }}>
        <button className="og-btn" onClick={go}>{done ? "Undo the shift" : "Shift the hydride"}</button>
        <span className="og-mono rx-small" style={{ margin: 0 }}>{s.eq}</span>
      </div>
      <div className={`og-msg ${done ? "ok" : "info"}`}>{done ? "More alkyl groups now sit next to the positive carbon, so there is more +I and more hyperconjugation. The cation is more stable, and the shape of the carbon skeleton has changed: this is a rearrangement." : "The cation starts on a primary carbon, which is the least stable position."}</div>
    </div>
  );
}
