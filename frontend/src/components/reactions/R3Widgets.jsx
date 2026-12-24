import { useState } from "react";
import { Seg } from "../organic/Primitives.jsx";
import { useOrg, shuffle } from "../organic/ctx.js";

/* ============ meet the three intermediates (a carbon with three bonds) ============ */
const KINDS = {
  rad: {
    name: "Free radical", f: "CH₃•", badge: "•", tone: "var(--amber)", electrons: 7, charge: "neutral", shape: "nearly flat",
    story: "One lonely electron sits in the p orbital. The carbon is neutral but unhappy: it wants a partner electron.",
    behaves: "Radical reactions", how: "CH₃–Cl  —UV light→  CH₃•  +  Cl•",
  },
  cat: {
    name: "Carbocation", f: "CH₃⁺", badge: "+", tone: "var(--coral)", electrons: 6, charge: "positive", shape: "flat (trigonal planar)",
    story: "The p orbital is completely empty. Carbon has only six electrons around it, so it is electron-deficient and hungry for a pair.",
    behaves: "Electron-pair acceptor", how: "CH₃–Br  →  CH₃⁺  +  Br⁻   (Br keeps the pair)",
  },
  an: {
    name: "Carbanion", f: "CH₃⁻", badge: "−", tone: "var(--sky)", electrons: 8, charge: "negative", shape: "pyramidal",
    story: "Carbon holds a lone pair as well as three bonds. It has eight electrons and an extra pair to give away.",
    behaves: "Electron-pair donor / base", how: "CH₃–Li  →  CH₃⁻  +  Li⁺   (carbon keeps the pair)",
  },
};

export function IntermediateBuilder() {
  const { award } = useOrg();
  const [k, setK] = useState("rad");
  const [seen, setSeen] = useState({ rad: true });
  const d = KINDS[k];
  const pick = (v) => {
    setK(v);
    const s = { ...seen, [v]: true };
    setSeen(s);
    if (s.rad && s.cat && s.an) award("s3.meet", 8);
  };
  const flat = k !== "an";
  const hy = flat ? 188 : 214;
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Meet them</span><h4>One carbon, three personalities</h4></div>
      <p className="og-lab-sub">Each of these has carbon joined to three hydrogens. Only the last electron or two are different. Look at all three.</p>
      <Seg items={[{ v: "rad", l: "Free radical" }, { v: "cat", l: "Carbocation" }, { v: "an", l: "Carbanion" }]} value={k} onChange={pick} />
      <div className="rx-inter" style={{ "--c": d.tone }}>
        <svg className="rx-svg" viewBox="0 0 520 300" role="img" aria-label={`${d.name}: ${d.f}`} key={k}>
          {/* p orbital lobes */}
          {flat ? (
            <g className={`rx-lobes${k === "cat" ? " empty" : ""}`}>
              <ellipse cx="260" cy="98" rx="26" ry="44" /><ellipse cx="260" cy="242" rx="26" ry="44" />
              {k === "rad" && <circle cx="260" cy="96" r="8" className="rx-dot" />}
            </g>
          ) : (
            <g className="rx-lobes">
              <ellipse cx="260" cy="92" rx="26" ry="46" />
              <circle cx="250" cy="92" r="8" className="rx-dot" /><circle cx="272" cy="92" r="8" className="rx-dot" />
            </g>
          )}
          {/* bonds and hydrogens */}
          <g className="rx-hbonds">
            <line x1="260" y1="170" x2="146" y2={hy} /><line x1="260" y1="170" x2="374" y2={hy} /><line x1="260" y1="170" x2="318" y2={flat ? 142 : 238} className="far" />
          </g>
          <circle cx="146" cy={hy} r="20" className="rx-h" /><text x="146" y={hy + 7} textAnchor="middle" className="rx-ht">H</text>
          <circle cx="374" cy={hy} r="20" className="rx-h" /><text x="374" y={hy + 7} textAnchor="middle" className="rx-ht">H</text>
          <circle cx="318" cy={flat ? 142 : 238} r="16" className="rx-h far" /><text x="318" y={(flat ? 142 : 238) + 6} textAnchor="middle" className="rx-ht far">H</text>
          <circle cx="260" cy="170" r="32" className="rx-c" /><text x="260" y="181" textAnchor="middle" className="rx-ct">C</text>
          <g className="rx-badge"><circle cx="440" cy="64" r="30" /><text x="440" y="76" textAnchor="middle">{d.badge}</text></g>
          <text x="260" y="292" textAnchor="middle" className="rx-svg-cap">{k === "cat" ? "empty p orbital (dashed)" : k === "rad" ? "one electron in the p orbital" : "a lone pair in an orbital on top"}</text>
        </svg>
        <div className="rx-inter-info">
          <h3>{d.name} <span className="og-mono">{d.f}</span></h3>
          <p>{d.story}</p>
          <div className="rx-facts">
            <div><small>Electrons around C</small><b>{d.electrons}</b></div>
            <div><small>Charge</small><b>{d.charge}</b></div>
            <div><small>Shape</small><b>{d.shape}</b></div>
            <div><small>Behaves as</small><b>{d.behaves}</b></div>
          </div>
          <div className="rx-how"><small>How it forms</small><span className="og-mono">{d.how}</span></div>
        </div>
      </div>
    </div>
  );
}

/* ============ the stability ladder ============ */
const SP = [
  { id: "m", f: "CH₃", name: "methyl", alkyl: 0, ah: 0 },
  { id: "p", f: "CH₃CH₂", name: "primary (1°)", alkyl: 1, ah: 3 },
  { id: "s", f: "(CH₃)₂CH", name: "secondary (2°)", alkyl: 2, ah: 6 },
  { id: "t", f: "(CH₃)₃C", name: "tertiary (3°)", alkyl: 3, ah: 9 },
];
const SUFFIX = { cat: "⁺", rad: "•", an: "⁻" };
const ORDER = { cat: ["m", "p", "s", "t"], rad: ["m", "p", "s", "t"], an: ["t", "s", "p", "m"] };
const WHY = {
  cat: "Alkyl groups push electrons towards the positive carbon (+I effect) and their C–H bonds share electrons with the empty p orbital (hyperconjugation). More alkyl groups means more help, so the positive charge is better spread out.",
  rad: "The same two helpers apply: alkyl groups release electrons and C–H bonds hyperconjugate, so the more alkyl groups, the more stable the radical.",
  an: "The reverse! A carbanion already has too many electrons, and alkyl groups push even more towards it. That makes the negative carbon more crowded with charge, so more alkyl groups means LESS stable.",
};

function LadderRound({ type }) {
  const { award } = useOrg();
  const [pool] = useState(() => shuffle(SP));
  const [placed, setPlaced] = useState([]);
  const [msg, setMsg] = useState(null);
  const order = ORDER[type];
  const sp = (id) => SP.find((s) => s.id === id);
  const finished = placed.length === order.length;
  const tap = (id) => {
    if (placed.includes(id) || finished) return;
    const want = order[placed.length];
    if (id === want) {
      const n = [...placed, id];
      setPlaced(n);
      setMsg(null);
      if (n.length === order.length) award(`s3.ladder.${type}`, 8);
    } else {
      setMsg(`Not yet. ${sp(id).f}${SUFFIX[type]} is not the ${placed.length === 0 ? "least stable" : "next one up"}. Look at how many alkyl groups are attached.`);
    }
  };
  return (
    <>
      <p className="rx-ladder-ask">Tap them in order, from the <b>least stable</b> to the <b>most stable</b>.</p>
      <div className="rx-ladder-pool">
        {pool.map((s) => (
          <button key={s.id} className={`rx-sp${placed.includes(s.id) ? " used" : ""}`} onClick={() => tap(s.id)}><b className="og-mono">{s.f}{SUFFIX[type]}</b><small>{s.name}</small></button>
        ))}
      </div>
      <div className="rx-ladder">
        {order.map((id, n) => {
          const filled = placed.length > n;
          const s = sp(id);
          return (
            <div key={n} className={`rx-rung${filled ? " on" : ""}`} style={{ "--h": `${30 + n * 23}%` }}>
              <div className="rx-rung-bar">{filled && <><b className="og-mono">{s.f}{SUFFIX[type]}</b><small>{s.alkyl} alkyl · {s.ah} α C–H</small></>}</div>
              <span className="rx-rung-n">{n === 0 ? "least stable" : n === order.length - 1 ? "most stable" : ""}</span>
            </div>
          );
        })}
      </div>
      {msg && <div className="og-msg no">{msg}</div>}
      {finished && <div className="og-msg ok"><b>Ladder complete.</b> {WHY[type]}</div>}
    </>
  );
}

export function StabilityLadder() {
  const [type, setType] = useState("cat");
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Challenge</span><h4>Climb the stability ladder</h4></div>
      <p className="og-lab-sub">Choose a type of intermediate. Then build its ladder. Watch what happens when you switch to carbanions.</p>
      <Seg items={[{ v: "cat", l: "Carbocations" }, { v: "rad", l: "Free radicals" }, { v: "an", l: "Carbanions" }]} value={type} onChange={setType} />
      <LadderRound key={type} type={type} />
    </div>
  );
}

/* ============ sort the species ============ */
const SPECIES = [
  { f: "Cl•", a: "rad", why: "A dot means an unpaired electron: a free radical." },
  { f: "CH₃⁺", a: "cat", why: "Carbon with a positive charge: a carbocation." },
  { f: "CH₃•", a: "rad", why: "Neutral carbon with one unpaired electron: a methyl free radical." },
  { f: "(CH₃)₃C⁺", a: "cat", why: "Positive carbon with three alkyl groups: a tertiary carbocation." },
  { f: "CH₃⁻", a: "an", why: "Negative carbon with a lone pair: a carbanion." },
  { f: "(CH₃)₂CH•", a: "rad", why: "Secondary alkyl radical: an unpaired electron on carbon." },
  { f: "CH₂=CH–CH₂⁺", a: "cat", why: "The allyl cation. Resonance spreads the positive charge, so it is extra stable." },
  { f: "CH₃CH₂⁻", a: "an", why: "Negative carbon: an ethyl carbanion." },
  { f: "C₆H₅–CH₂⁺", a: "cat", why: "The benzyl cation, stabilised by resonance with the ring." },
  { f: "Br•", a: "rad", why: "A bromine atom with an unpaired electron: a free radical." },
];

export function SpeciesSort() {
  const { award } = useOrg();
  const [order] = useState(() => shuffle(SPECIES));
  const [i, setI] = useState(0);
  const [pick, setPick] = useState(null);
  const [score, setScore] = useState(0);
  const c = order[i % order.length];
  const choose = (k) => {
    if (pick) return;
    setPick(k);
    if (k === c.a) { const s = score + 1; setScore(s); if (s >= 7) award("s3.sort", 10); }
  };
  const names = { rad: "Free radical", cat: "Carbocation", an: "Carbanion" };
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Sorting</span><h4>Radical, cation or anion?</h4></div>
      <p className="og-lab-sub">Look at the charge or the dot and file each species. Seven right answers earn the XP. <b>Score: {score}</b></p>
      <div className="rx-bigspecies og-mono">{c.f}</div>
      <div className="rx-pickrow three">
        {Object.keys(names).map((k) => (
          <button key={k} disabled={!!pick} onClick={() => choose(k)} className={`rx-pick plain${pick ? (k === c.a ? " right" : k === pick ? " wrong" : " dim") : ""}`}><b>{names[k]}</b></button>
        ))}
      </div>
      {pick && (
        <div className={`og-msg ${pick === c.a ? "ok" : "no"}`}>
          <b>{pick === c.a ? "Correct." : `Not quite: it is a ${names[c.a].toLowerCase()}.`}</b> {c.why}
          <div style={{ marginTop: 10 }}><button className="og-btn small" onClick={() => { setI(i + 1); setPick(null); }}>Next species</button></div>
        </div>
      )}
    </div>
  );
}
