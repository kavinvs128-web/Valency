import { useState } from "react";
import { useOrg, shuffle } from "../organic/ctx.js";

/* ============ the two arrow styles, drawn small ============ */
export function ArrowIcon({ kind = "full", size = 96 }) {
  const id = `rx-ah-${kind}`;
  return (
    <svg className="rx-arrowicon" width={size} height={Math.round(size * 0.6)} viewBox="0 0 90 54" aria-hidden="true">
      <defs>
        <marker id={id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          {kind === "full" ? <path d="M0 0 L10 5 L0 10 z" fill="currentColor" /> : <path d="M0 0 L10 5" stroke="currentColor" strokeWidth="2.2" fill="none" />}
        </marker>
      </defs>
      <path d="M14 46 Q45 -8 78 42" fill="none" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" markerEnd={`url(#${id})`} />
    </svg>
  );
}

/* ============ cast the reaction: substrate, reagent, product ============ */
const CASES = [
  {
    cond: "", parts: [
      { t: "CH₃CH₂Br", role: "substrate", why: "the organic molecule that is attacked and changed" },
      { t: "OH⁻", role: "reagent", why: "the partner that comes in and causes the change" },
      { t: "CH₃CH₂OH", role: "product", why: "a new organic compound that was made" },
      { t: "Br⁻", role: "product", why: "also made: it leaves with the electron pair" },
    ], left: [0, 1], right: [2, 3],
  },
  {
    cond: "", parts: [
      { t: "CH₂=CH₂", role: "substrate", why: "the organic molecule with the reactive double bond" },
      { t: "Br₂", role: "reagent", why: "the bromine that adds on" },
      { t: "BrCH₂–CH₂Br", role: "product", why: "the only product: bromine has added across C=C" },
    ], left: [0, 1], right: [2],
  },
  {
    cond: "UV light", parts: [
      { t: "CH₄", role: "substrate", why: "the organic molecule that is changed" },
      { t: "Cl₂", role: "reagent", why: "the chlorine that attacks it (under UV light)" },
      { t: "CH₃Cl", role: "product", why: "the organic product: one H replaced by Cl" },
      { t: "HCl", role: "product", why: "the second product" },
    ], left: [0, 1], right: [2, 3],
  },
  {
    cond: "Ni", parts: [
      { t: "CH₂=CH₂", role: "substrate", why: "the unsaturated organic molecule" },
      { t: "H₂", role: "reagent", why: "the hydrogen that is added" },
      { t: "CH₃–CH₃", role: "product", why: "ethane: the double bond has become a single bond" },
    ], left: [0, 1], right: [2],
  },
];
const STAGES = [
  { role: "substrate", ask: "Tap the SUBSTRATE", hint: "It is the organic molecule that gets changed." },
  { role: "reagent", ask: "Now tap the REAGENT", hint: "It is the partner that makes the change happen." },
  { role: "product", ask: "Finally tap a PRODUCT", hint: "It is something on the right-hand side of the arrow." },
];

export function RoleCaster() {
  const { award } = useOrg();
  const [k, setK] = useState(0);
  const [stage, setStage] = useState(0);
  const [done, setDone] = useState({});       // part index -> true once identified
  const [msg, setMsg] = useState(null);
  const c = CASES[k];
  const finished = stage >= STAGES.length;

  const tap = (i) => {
    if (finished) return;
    const p = c.parts[i];
    const st = STAGES[stage];
    if (p.role === st.role) {
      setDone({ ...done, [i]: true });
      setMsg({ ok: true, text: `Yes. ${p.t} is the ${p.role}: ${p.why}.` });
      if (stage + 1 >= STAGES.length) award(`s1.cast${k}`, 5);
      setStage(stage + 1);
    } else {
      setMsg({ ok: false, text: `Not that one. ${p.t} is ${p.role === "product" ? "a product" : `the ${p.role}`}. ${st.hint}` });
    }
  };
  const next = () => { setK((k + 1) % CASES.length); setStage(0); setDone({}); setMsg(null); };

  const chip = (i) => {
    const p = c.parts[i];
    return <button key={i} className={`rx-spec${done[i] ? ` got ${p.role}` : ""}`} onClick={() => tap(i)}>{p.t}{done[i] && <small>{p.role}</small>}</button>;
  };
  const row = (idxs) => idxs.flatMap((i, n) => (n ? [<span key={`p${i}`} className="rx-plus">+</span>, chip(i)] : [chip(i)]));

  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Casting call</span><h4>Who plays which part?</h4></div>
      <p className="og-lab-sub">Every equation has a cast. Tap each role in order. Reaction {k + 1} of {CASES.length}.</p>
      <div className="rx-equation">
        {row(c.left)}
        <span className="rx-arrow"><i>{c.cond}</i>→</span>
        {row(c.right)}
      </div>
      <div className="og-case">🎬 {finished ? "All three roles found." : `${STAGES[stage].ask}`}</div>
      {msg && <div className={`og-msg ${msg.ok ? "ok" : "no"}`}>{msg.text}</div>}
      {finished && <div style={{ marginTop: 14 }}><button className="og-btn small" onClick={next}>{k + 1 < CASES.length ? "Next reaction" : "Play again"}</button></div>}
    </div>
  );
}

/* ============ mechanism movie: chlorination of methane ============ */
const MOVIE = [
  { eq: "CH₄  +  Cl₂", note: "Start: methane and chlorine in the dark. Nothing happens. Now we switch on UV light.", born: [], used: [], prod: [] },
  { eq: "Cl–Cl  —UV→  Cl•  +  Cl•", note: "Step 1. UV light breaks the Cl–Cl bond evenly (homolysis). Two chlorine radicals are born. They are intermediates.", born: ["Cl•"], used: [], prod: [] },
  { eq: "Cl•  +  CH₄  →  HCl  +  CH₃•", note: "Step 2. A chlorine radical takes an H from methane. The Cl• is used up, a new intermediate CH₃• is born, and the first product HCl appears.", born: ["CH₃•"], used: ["Cl•"], prod: ["HCl"] },
  { eq: "CH₃•  +  Cl₂  →  CH₃Cl  +  Cl•", note: "Step 3. The methyl radical grabs a Cl from Cl₂. The product CH₃Cl is made, and a Cl• is born again, ready for step 2.", born: ["Cl•"], used: ["CH₃•"], prod: ["CH₃Cl"] },
  { eq: "CH₄  +  Cl₂  —UV→  CH₃Cl  +  HCl", note: "Overall. Add the steps: the radicals cancel out. Intermediates live for a moment and never appear in the final equation. This is free-radical substitution.", born: [], used: [], prod: [] },
];

export function MechanismMovie() {
  const { award } = useOrg();
  const [i, setI] = useState(0);
  // intermediates alive after step i = born minus used, counted
  const alive = {};
  const products = [];
  MOVIE.slice(0, i + 1).forEach((s, n) => {
    if (n === MOVIE.length - 1) return;
    s.used.forEach((u) => { alive[u] = (alive[u] || 0) - 1; });
    s.born.forEach((b) => { alive[b] = (alive[b] || 0) + 1; });
    s.prod.forEach((p) => products.push(p));
  });
  const last = i === MOVIE.length - 1;
  const step = MOVIE[i];
  const go = (n) => { setI(n); if (n === MOVIE.length - 1) award("s1.movie", 8); };
  const aliveList = Object.entries(alive).filter(([, c]) => c > 0);
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Mechanism movie</span><h4>Methane meets chlorine</h4></div>
      <p className="og-lab-sub">A mechanism is a film of the reaction, one frame at a time. Step through it and watch the intermediates appear and disappear.</p>
      <div className="rx-frame">
        <div className="rx-frame-eq og-mono">{step.eq}</div>
        <p className="rx-frame-note">{step.note}</p>
      </div>
      <div className="rx-tracks">
        <div className="rx-track">
          <span className="rx-track-h">Intermediates alive now</span>
          <div className="rx-track-body">
            {last || aliveList.length === 0 ? <em>none</em> : aliveList.map(([n, c]) => <span key={n} className="rx-glow">{n}{c > 1 ? ` ×${c}` : ""}</span>)}
          </div>
        </div>
        <div className="rx-track">
          <span className="rx-track-h">Products so far</span>
          <div className="rx-track-body">{products.length === 0 ? <em>none yet</em> : products.map((p, n) => <span key={n} className="rx-prod">{p}</span>)}</div>
        </div>
      </div>
      <div className="og-row" style={{ marginTop: 18 }}>
        <button className="og-btn ghost small" disabled={i === 0} onClick={() => go(i - 1)}>Back a frame</button>
        <button className="og-btn small" disabled={last} onClick={() => go(i + 1)}>{i === 0 ? "Switch on the UV light" : "Next frame"}</button>
        <span className="rx-frame-count">Frame {i + 1} of {MOVIE.length}</span>
      </div>
    </div>
  );
}

/* ============ which arrow? ============ */
const ARROW_CASES = [
  { s: "A pair of electrons moves onto the bromine atom.", a: "full" },
  { s: "Each chlorine atom takes one of the two bonding electrons.", a: "half" },
  { s: "A lone pair on oxygen swings round to form a new bond.", a: "full" },
  { s: "A single unpaired electron moves to pair up with another electron.", a: "half" },
  { s: "The bonding pair leaves with the bromide ion.", a: "full" },
  { s: "One electron from each side of the broken bond is shown moving.", a: "half" },
];

export function ArrowReader() {
  const { award } = useOrg();
  const [order] = useState(() => shuffle(ARROW_CASES));
  const [i, setI] = useState(0);
  const [pick, setPick] = useState(null);
  const [score, setScore] = useState(0);
  const c = order[i % order.length];
  const choose = (k) => {
    if (pick) return;
    setPick(k);
    if (k === c.a) { const s = score + 1; setScore(s); if (s >= 5) award("s1.arrows", 8); }
  };
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Arrow school</span><h4>Full head or fish-hook?</h4></div>
      <p className="og-lab-sub">A <b>full-headed</b> curved arrow moves an electron <b>pair</b>. A <b>fish-hook</b> (half-headed) arrow moves a <b>single</b> electron. Five right answers earn the XP. <b>Score: {score}</b></p>
      <div className="og-case">⚡ {c.s}</div>
      <div className="rx-pickrow">
        {[{ k: "full", l: "Full-headed arrow", sub: "an electron pair" }, { k: "half", l: "Fish-hook arrow", sub: "one electron" }].map((o) => (
          <button key={o.k} disabled={!!pick} onClick={() => choose(o.k)} className={`rx-pick${pick ? (o.k === c.a ? " right" : o.k === pick ? " wrong" : " dim") : ""}`}>
            <ArrowIcon kind={o.k} /><b>{o.l}</b><small>{o.sub}</small>
          </button>
        ))}
      </div>
      {pick && (
        <div className={`og-msg ${pick === c.a ? "ok" : "no"}`}>
          <b>{pick === c.a ? "Correct." : "Not quite."}</b> {c.a === "full" ? "Two electrons move together, so draw a full-headed arrow." : "Only one electron moves, so draw a fish-hook arrow."}
          <div style={{ marginTop: 10 }}><button className="og-btn small" onClick={() => { setI(i + 1); setPick(null); }}>Next</button></div>
        </div>
      )}
    </div>
  );
}
