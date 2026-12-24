import { useState } from "react";
import { useOrg } from "../organic/ctx.js";

/* ============ the functional-group map ============ */
const NODES = {
  alkane: { l: "Alkane", e: "CH₃–CH₃", x: 90, y: 330 },
  halo: { l: "Haloalkane", e: "CH₃CH₂Br", x: 90, y: 150 },
  alkene: { l: "Alkene", e: "CH₂=CH₂", x: 290, y: 330 },
  alcohol: { l: "Alcohol", e: "CH₃CH₂OH", x: 290, y: 150 },
  ald: { l: "Aldehyde", e: "CH₃CHO", x: 500, y: 150 },
  acid: { l: "Carboxylic acid", e: "CH₃COOH", x: 700, y: 150 },
  ket: { l: "Ketone", e: "CH₃COCH₃", x: 500, y: 330 },
};
const EDGES = [
  { a: "alkene", b: "alcohol", t: "Addition of water", how: "H₂O with an acid catalyst", bend: -26 },
  { a: "alcohol", b: "alkene", t: "Dehydration", how: "conc. H₂SO₄, heat", bend: -26 },
  { a: "alcohol", b: "ald", t: "Oxidation of a primary alcohol", how: "[O]", bend: 0 },
  { a: "ald", b: "acid", t: "Oxidation", how: "[O]", bend: 0 },
  { a: "alcohol", b: "ket", t: "Oxidation of a secondary alcohol", how: "[O]", bend: 0 },
  { a: "acid", b: "alcohol", t: "Reduction", how: "a strong reducing agent, e.g. LiAlH₄", bend: 120 },
  { a: "halo", b: "alcohol", t: "Hydrolysis with aqueous OH⁻", how: "aqueous OH⁻", bend: 0 },
  { a: "alkene", b: "alkane", t: "Addition of hydrogen", how: "H₂ with a Ni catalyst", bend: 0 },
  { a: "alkane", b: "halo", t: "Substitution by a halogen", how: "Cl₂ with UV light", bend: 0 },
  { a: "alkene", b: "halo", t: "Addition of a hydrogen halide", how: "HBr", bend: 40 },
];
const key = (e) => `${e.a}>${e.b}`;

function route(from, to) {
  if (from === to) return [];
  const prev = { [from]: null };
  const q = [from];
  while (q.length) {
    const n = q.shift();
    for (const e of EDGES.filter((x) => x.a === n)) {
      if (e.b in prev) continue;
      prev[e.b] = e;
      if (e.b === to) {
        const out = [];
        let cur = to;
        while (prev[cur]) { out.unshift(prev[cur]); cur = prev[cur].a; }
        return out;
      }
      q.push(e.b);
    }
  }
  return null;
}

function edgePath(e) {
  const A = NODES[e.a], B = NODES[e.b];
  const dx = B.x - A.x, dy = B.y - A.y, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
  const r = 60;
  const x1 = A.x + ux * r, y1 = A.y + uy * r * 0.62, x2 = B.x - ux * r, y2 = B.y - uy * r * 0.62;
  const mx = (x1 + x2) / 2 - uy * e.bend, my = (y1 + y2) / 2 + ux * e.bend;
  return `M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`;
}

function MapSvg({ path = [], start, goal, onNode, current }) {
  const hot = new Set(path.map(key));
  const nodesHot = new Set(path.flatMap((e) => [e.a, e.b]));
  return (
    <svg className="rx-svg rx-map" viewBox="0 0 790 400" role="img" aria-label="Functional group map">
      <defs>
        <marker id="rx7-ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="var(--mut)" /></marker>
        <marker id="rx7-hot" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="var(--amber)" /></marker>
      </defs>
      {EDGES.map((e) => <path key={key(e)} d={edgePath(e)} className={`rx-edge${hot.has(key(e)) ? " hot" : ""}`} markerEnd={`url(#${hot.has(key(e)) ? "rx7-hot" : "rx7-ah"})`} />)}
      {Object.entries(NODES).map(([id, n]) => {
        const cls = `rx-mnode${id === start ? " start" : ""}${id === goal ? " goal" : ""}${nodesHot.has(id) ? " hot" : ""}${id === current ? " cur" : ""}`;
        return (
          <g key={id} className={cls} onClick={onNode ? () => onNode(id) : undefined} style={{ cursor: onNode ? "pointer" : "default" }}>
            <rect x={n.x - 82} y={n.y - 38} width="164" height="76" rx="18" />
            <text x={n.x} y={n.y - 6} textAnchor="middle" className="rx-mn-l">{n.l}</text>
            <text x={n.x} y={n.y + 20} textAnchor="middle" className="rx-mn-e">{n.e}</text>
          </g>
        );
      })}
    </svg>
  );
}

export function RoutePlanner() {
  const { award } = useOrg();
  const [start, setStart] = useState("alkene");
  const [goal, setGoal] = useState("acid");
  const [used, setUsed] = useState({});
  const path = route(start, goal);
  const note = (s, g) => {
    const key2 = `${s}-${g}`;
    const u = { ...used, [key2]: true };
    setUsed(u);
    if (Object.keys(u).length >= 4) award("s7.planner", 10);
  };
  const setS = (v) => { setStart(v); note(v, goal); };
  const setG = (v) => { setGoal(v); note(start, v); };
  const click = (id) => { if (id === start) return; setG(id); };
  const ids = Object.keys(NODES);
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Map</span><h4>Plan a route between functional groups</h4></div>
      <p className="og-lab-sub">Each arrow is a reaction from this lesson. Choose where you <b>start</b> and where you want to <b>end</b>, and the map finds a route. Try four different pairs to earn the XP.</p>
      <div className="rx-planner">
        <div><small>Start with</small><div className="og-chiprow">{ids.map((id) => <button key={id} className={`og-tabchip${start === id ? " on" : ""}`} onClick={() => setS(id)}>{NODES[id].l}</button>)}</div></div>
        <div><small>Make</small><div className="og-chiprow">{ids.map((id) => <button key={id} className={`og-tabchip${goal === id ? " on" : ""}`} onClick={() => setG(id)}>{NODES[id].l}</button>)}</div></div>
      </div>
      <MapSvg path={path || []} start={start} goal={goal} onNode={click} />
      {start === goal ? (
        <div className="og-msg info">Start and goal are the same group. Choose a different goal.</div>
      ) : path ? (
        <div className="og-msg ok">
          <b>{path.length === 1 ? "One step:" : `${path.length} steps:`}</b>
          <ol className="rx-route">
            {path.map((e, n) => <li key={n}><b>{NODES[e.a].l} → {NODES[e.b].l}</b><span>{e.t}: <i>{e.how}</i></span></li>)}
          </ol>
        </div>
      ) : (
        <div className="og-msg no"><b>No route on this map.</b> {NODES[start].l} has no reactions leading to {NODES[goal].l} in this lesson. In real synthesis there are more reactions, but these are the broad examples to know.</div>
      )}
    </div>
  );
}

/* ============ route puzzle: you choose every move ============ */
const PUZZLES = [
  { from: "alkene", to: "acid", best: 3, text: "Turn ethene into ethanoic acid." },
  { from: "halo", to: "alkene", best: 2, text: "Turn bromoethane into ethene." },
  { from: "alkane", to: "alcohol", best: 2, text: "Turn ethane into ethanol." },
  { from: "acid", to: "ald", best: 2, text: "Turn ethanoic acid into ethanal (it must pass through another group first)." },
  { from: "alkene", to: "ket", best: 2, text: "Turn an alkene into a ketone." },
];

export function RoutePuzzle() {
  const { award } = useOrg();
  const [n, setN] = useState(0);
  const [cur, setCur] = useState(PUZZLES[0].from);
  const [steps, setSteps] = useState([]);
  const [solved, setSolved] = useState({});
  const pz = PUZZLES[n % PUZZLES.length];
  const reached = cur === pz.to;
  const options = EDGES.filter((e) => e.a === cur);
  const move = (e) => {
    if (reached) return;
    setSteps([...steps, e]);
    setCur(e.b);
    if (e.b === pz.to) {
      const s = { ...solved, [n % PUZZLES.length]: true };
      setSolved(s);
      if (Object.keys(s).length >= 3) award("s7.puzzle", 12);
    }
  };
  const load = (k) => { const p = PUZZLES[k % PUZZLES.length]; setN(k); setCur(p.from); setSteps([]); };
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Puzzle</span><h4>You are the chemist: choose each move</h4></div>
      <p className="og-lab-sub">Challenge {(n % PUZZLES.length) + 1} of {PUZZLES.length}. <b>{pz.text}</b> At every step, pick the reaction to run. Solve three challenges for the XP.</p>
      <MapSvg path={steps} start={pz.from} goal={pz.to} current={cur} />
      {!reached ? (
        <>
          <p className="rx-ladder-ask">You are at <b>{NODES[cur].l}</b> ({NODES[cur].e}). Which reaction will you run?</p>
          {options.length === 0 ? (
            <div className="og-msg no">Dead end: no reaction on this map starts from {NODES[cur].l}. <button className="og-btn small" onClick={() => load(n)}>Start again</button></div>
          ) : (
            <div className="rx-moves">
              {options.map((e) => <button key={key(e)} className="rx-move-btn" onClick={() => move(e)}><b>{e.t}</b><small>{e.how} → {NODES[e.b].l}</small></button>)}
            </div>
          )}
          {steps.length > 0 && <div style={{ marginTop: 10 }}><button className="og-btn ghost small" onClick={() => load(n)}>Start again</button></div>}
        </>
      ) : (
        <div className="og-msg ok">
          <b>Goal reached in {steps.length} step{steps.length > 1 ? "s" : ""}.</b> {steps.length === pz.best ? "That is the shortest route." : `The shortest route takes ${pz.best} steps.`}
          <ol className="rx-route">{steps.map((e, i) => <li key={i}><b>{NODES[e.a].l} → {NODES[e.b].l}</b><span>{e.t}: <i>{e.how}</i></span></li>)}</ol>
          <button className="og-btn small" onClick={() => load(n + 1)}>Next challenge</button>
        </div>
      )}
    </div>
  );
}

/* ============ self-evaluation checklist ============ */
const CHECKS = [
  "I can explain reaction mechanisms and curved arrows.",
  "I can distinguish homolytic and heterolytic cleavage.",
  "I can identify radicals, carbocations and carbanions.",
  "I can identify electrophiles and nucleophiles.",
  "I can explain the four electron displacement effects.",
  "I can classify common organic reactions.",
  "I can give examples of functional group interconversion.",
];

export function SelfCheck() {
  const { award } = useOrg();
  const [on, setOn] = useState({});
  const n = Object.values(on).filter(Boolean).length;
  const toggle = (i) => {
    const s = { ...on, [i]: !on[i] };
    setOn(s);
    if (Object.values(s).filter(Boolean).length === CHECKS.length) award("s7.self", 10);
  };
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Self-evaluation</span><h4>Be honest: tick only what you could explain to a friend</h4></div>
      <ul className="og-checklist">
        {CHECKS.map((c, i) => (
          <li key={c}><button className={`rx-tick${on[i] ? " on" : ""}`} onClick={() => toggle(i)} aria-pressed={!!on[i]}><span>{on[i] ? "✓" : ""}</span>{c}</button></li>
        ))}
      </ul>
      <div className="og-bar" style={{ marginTop: 16 }}><div style={{ width: `${(n / CHECKS.length) * 100}%` }} /></div>
      <p className="rx-small" style={{ marginTop: 8 }}>{n} of {CHECKS.length} ticked. {n === CHECKS.length ? "You are ready for the Boss Quiz." : "Any box you cannot tick tells you which station to replay."}</p>
    </div>
  );
}
