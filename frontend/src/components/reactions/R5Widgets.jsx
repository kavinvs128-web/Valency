import { useState } from "react";
import { Seg } from "../organic/Primitives.jsx";
import { useOrg, shuffle } from "../organic/ctx.js";

/* ============ inductive effect: a push or pull that fades ============ */
const GROUPS = [
  { id: "no2", l: "–NO₂", sign: -1, name: "nitro", note: "A very strong electron withdrawer: it shows −I." },
  { id: "cooh", l: "–COOH", sign: -1, name: "carboxyl", note: "Pulls electron density through the sigma bonds: −I." },
  { id: "cl", l: "–Cl", sign: -1, name: "chloro (a halogen)", note: "Halogens are electronegative, so they withdraw electrons: −I." },
  { id: "cn", l: "–CN", sign: -1, name: "cyano", note: "Pulls electrons strongly through the sigma bonds: −I." },
  { id: "ch3", l: "–CH₃", sign: 1, name: "methyl (an alkyl group)", note: "Alkyl groups release electrons towards the chain: +I." },
];
const STRENGTH = [1, 0.6, 0.36, 0.2];
const CX = [90, 210, 330, 450];

export function InductiveChain() {
  const { award } = useOrg();
  const [gid, setGid] = useState("no2");
  const [seen, setSeen] = useState({ no2: true });
  const g = GROUPS.find((x) => x.id === gid);
  const choose = (v) => {
    setGid(v);
    const s = { ...seen, [v]: true };
    setSeen(s);
    if (Object.keys(s).length >= 3) award("s5.inductive", 8);
  };
  const pull = g.sign < 0;
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Inductive effect</span><h4>A push or pull along the chain</h4></div>
      <p className="og-lab-sub">The group on the right pulls (or pushes) the sigma electrons of every bond in the chain. Notice how fast the effect <b>fades with distance</b>. Try three different groups.</p>
      <Seg small items={GROUPS.map((x) => ({ v: x.id, l: x.l }))} value={gid} onChange={choose} />
      <svg className="rx-svg" viewBox="0 0 640 230" role="img" aria-label="Inductive effect along a carbon chain">
        <defs>
          <marker id="rx5-ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="var(--amber)" /></marker>
        </defs>
        {CX.slice(0, 3).map((x, n) => <line key={n} x1={x} y1="130" x2={CX[n + 1]} y2="130" className="rx-chainbond" />)}
        <line x1="450" y1="130" x2="560" y2="130" className="rx-chainbond" />
        {/* arrows: bond 0 is the one next to the group */}
        {[0, 1, 2, 3].map((n) => {
          const right = n === 0 ? 560 : CX[4 - n];
          const left = n === 0 ? 450 : CX[3 - n];
          const a = pull ? [left + 14, right - 14] : [right - 14, left + 14];
          return <line key={n} x1={a[0]} y1="96" x2={a[1]} y2="96" className="rx-iarrow" style={{ opacity: STRENGTH[n], strokeWidth: 2 + STRENGTH[n] * 4 }} markerEnd="url(#rx5-ah)" />;
        })}
        {[0, 1, 2, 3].map((n) => (
          <g key={n}>
            <circle cx={CX[n]} cy="130" r="26" className="rx-chaincirc" />
            <text x={CX[n]} y="139" textAnchor="middle" className="rx-ct small">C{4 - n}</text>
            <text x={CX[n]} y="190" textAnchor="middle" className="rx-delta" style={{ opacity: STRENGTH[3 - n] * 0.9 + 0.1, fontSize: 18 + STRENGTH[3 - n] * 14 }}>{pull ? "δ+" : "δ−"}</text>
          </g>
        ))}
        <circle cx="590" cy="130" r="34" className="rx-zcirc" /><text x="590" y="139" textAnchor="middle" className="rx-ct small">{g.l}</text>
        <text x="320" y="52" textAnchor="middle" className="rx-svg-cap">{pull ? "electrons are pulled towards the group (−I)" : "electrons are pushed away from the group (+I)"}</text>
      </svg>
      <div className="rx-strengths">
        {[["C1", 0], ["C2", 1], ["C3", 2], ["C4", 3]].map(([c, n]) => <div key={c}><small>effect at {c}</small><div className="rx-meter"><i style={{ width: `${STRENGTH[n] * 100}%` }} /></div></div>)}
      </div>
      <div className="og-msg info"><b>{g.l} ({g.name}).</b> {g.note} The effect is <b>permanent</b> and passes only through <b>sigma bonds</b>.</div>
    </div>
  );
}

/* ============ push or pull: which effects does the group show? ============ */
const EFFECTS = [["-I", "−I"], ["+I", "+I"], ["-R", "−R"], ["+R", "+R"]];
const PP = [
  { g: "–NO₂", ok: [["-I", "-R"]], why: "Nitro withdraws through sigma bonds (−I) and, when conjugated, by resonance (−R). It is a double puller." },
  { g: "–CHO", ok: [["-I", "-R"]], why: "The carbonyl carbon is δ+, so it withdraws electrons through sigma bonds (−I) and by resonance when conjugated (−R)." },
  { g: "–COOH", ok: [["-I", "-R"]], why: "Like –CHO, it shows both −I and −R." },
  { g: "–Cl", ok: [["-I"]], why: "As taught in this lesson, halogens are −I groups: they withdraw electrons through the sigma bond." },
  { g: "–CH₃", ok: [["+I"]], why: "Alkyl groups release electron density through sigma bonds: +I. (They also take part in hyperconjugation.)" },
  { g: "–OH", ok: [["+R"], ["-I", "+R"]], why: "When conjugated, the lone pair on oxygen is donated by resonance (+R). Oxygen also pulls slightly through the sigma bond, but +R is the headline effect here." },
  { g: "–NH₂", ok: [["+R"], ["-I", "+R"]], why: "The lone pair on nitrogen is donated by resonance when conjugated: +R." },
];
const same = (a, b) => a.length === b.length && a.every((x) => b.includes(x));

export function PushPull() {
  const { award } = useOrg();
  const [order] = useState(() => shuffle(PP));
  const [i, setI] = useState(0);
  const [sel, setSel] = useState([]);
  const [res, setRes] = useState(null);
  const [score, setScore] = useState(0);
  const c = order[i % order.length];
  const toggle = (k) => { if (res) return; setSel(sel.includes(k) ? sel.filter((x) => x !== k) : [...sel, k]); };
  const check = () => {
    const ok = c.ok.some((s) => same(s, sel));
    setRes(ok ? "ok" : "no");
    if (ok) { const n = score + 1; setScore(n); if (n >= 5) award("s5.pushpull", 10); }
  };
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Pushers and pullers</span><h4>Which effects does this group show?</h4></div>
      <p className="og-lab-sub">Choose <b>all</b> the effects the group shows, then press Check. Five right answers earn the XP. <b>Score: {score}</b></p>
      <div className="rx-bigspecies og-mono">{c.g}</div>
      <div className="rx-pickrow four">
        {EFFECTS.map(([k, l]) => <button key={k} disabled={!!res} onClick={() => toggle(k)} className={`rx-pick plain${sel.includes(k) ? " chosen" : ""}${res && c.ok.some((s) => s.includes(k)) ? " right" : ""}`}><b>{l}</b></button>)}
      </div>
      {!res ? (
        <div style={{ marginTop: 14 }}><button className="og-btn small" disabled={sel.length === 0} onClick={check}>Check</button></div>
      ) : (
        <div className={`og-msg ${res}`}>
          <b>{res === "ok" ? "Correct." : "Not quite."}</b> {c.why}
          <div style={{ marginTop: 10 }}><button className="og-btn small" onClick={() => { setI(i + 1); setSel([]); setRes(null); }}>Next group</button></div>
        </div>
      )}
    </div>
  );
}

/* ============ electromeric effect: temporary, only while a reagent is near ============ */
const ELMS = {
  alkene: {
    label: "C=C with H⁺", a: "C", b: "C", reagent: "H⁺", rx: 470, ry: 74, attach: 1, kind: "+E",
    near: "The π pair shifts towards the carbon the reagent attaches to. This is the +E effect.",
  },
  carbonyl: {
    label: "C=O with CN⁻", a: "C", b: "O", reagent: "CN⁻", rx: 130, ry: 74, attach: 0, kind: "−E",
    near: "The reagent attaches to carbon, and the π pair shifts away from it onto oxygen. This is the −E effect.",
  },
};

export function ElectromericLab() {
  const { award } = useOrg();
  const [k, setK] = useState("alkene");
  const [on, setOn] = useState(false);
  const [did, setDid] = useState({});
  const e = ELMS[k];
  const toggle = () => {
    const n = !on;
    setOn(n);
    if (n) { const d = { ...did, [k]: true }; setDid(d); if (d.alkene && d.carbonyl) award("s5.electromeric", 10); }
  };
  // reagent comes close to the atom it attaches to
  const nearX = e.attach === 1 ? 446 : 154, nearY = 90;
  const tx = on ? nearX - e.rx : 0, ty = on ? nearY - e.ry : 0;
  const shift = on ? 96 : 0;
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Electromeric effect</span><h4>A shift that lasts only while the reagent is near</h4></div>
      <p className="og-lab-sub">A double bond has a σ bond and a π bond. When an attacking reagent comes close, the π pair moves completely to one atom. Take the reagent away and the pair goes straight back.</p>
      <Seg small items={Object.entries(ELMS).map(([v, o]) => ({ v, l: o.label }))} value={k} onChange={(v) => { setK(v); setOn(false); }} />
      <svg className="rx-svg" viewBox="0 0 600 260" role="img" aria-label="Electromeric effect">
        <line x1="210" y1="160" x2="390" y2="160" className="rx-chainbond" />
        <g className="rx-pi" style={{ transform: `translateX(${shift}px) scaleX(${on ? 0.55 : 1})` }}>
          <ellipse cx="300" cy="124" rx="84" ry="26" className="rx-picloud" />
        </g>
        <g className="rx-move" style={{ transform: `translateX(${shift}px)` }}><circle cx="291" cy="124" r="7" className="rx-eldot" /><circle cx="309" cy="124" r="7" className="rx-eldot" /></g>
        <circle cx="210" cy="160" r="30" className={e.a === "O" ? "rx-o" : "rx-c"} /><text x="210" y="171" textAnchor="middle" className="rx-ct">{e.a}</text>
        <circle cx="390" cy="160" r="30" className={e.b === "O" ? "rx-o" : "rx-c"} /><text x="390" y="171" textAnchor="middle" className="rx-ct">{e.b}</text>
        <g className="rx-move" style={{ transform: `translate(${tx}px, ${ty}px)` }}>
          <circle cx={e.rx} cy={e.ry} r="26" className="rx-hplus" /><text x={e.rx} y={e.ry + 7} textAnchor="middle" className="rx-ht">{e.reagent}</text>
        </g>
        <text x="300" y="236" textAnchor="middle" className="rx-svg-cap">{on ? `${e.kind} effect: π pair moved` : "no reagent: π pair shared equally"}</text>
      </svg>
      <div className="og-row">
        <button className="og-btn" onClick={toggle}>{on ? "Take the reagent away" : "Bring the reagent close"}</button>
        {on && <span className="og-chip amber">{e.kind} effect</span>}
      </div>
      <div className={`og-msg ${on ? "ok" : "info"}`}>{on ? e.near : "Only π electrons take part. This is a temporary effect: it exists only while the attacking reagent is present."}</div>
    </div>
  );
}

/* ============ resonance: the real molecule is a hybrid ============ */
const bond = (x1, y1, x2, y2, double, key, cls = "") => {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), nx = -dy / L * 6, ny = dx / L * 6;
  return (
    <g key={key} className={cls}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} className="rx-chainbond" />
      {double && <line x1={x1 + nx} y1={y1 + ny} x2={x2 + nx} y2={y2 + ny} className="rx-chainbond" />}
    </g>
  );
};

function AllylView({ v }) {
  const P = [[150, 190], [300, 110], [450, 190]];
  const dashed = v === "H";
  const d1 = v === "A", d2 = v === "B";
  return (
    <>
      {dashed ? (
        <>
          <line x1={P[0][0]} y1={P[0][1]} x2={P[1][0]} y2={P[1][1]} className="rx-chainbond dash" /><line x1={P[1][0]} y1={P[1][1]} x2={P[2][0]} y2={P[2][1]} className="rx-chainbond dash" />
        </>
      ) : (
        <>
          {bond(P[0][0], P[0][1], P[1][0], P[1][1], d1, "b1")}
          {bond(P[1][0], P[1][1], P[2][0], P[2][1], d2, "b2")}
        </>
      )}
      {["CH₂", "CH", "CH₂"].map((t, n) => <g key={n}><circle cx={P[n][0]} cy={P[n][1]} r="32" className="rx-chaincirc" /><text x={P[n][0]} y={P[n][1] + 7} textAnchor="middle" className="rx-ct small">{t}</text></g>)}
      {v === "A" && <text x="486" y="150" className="rx-chg big">+</text>}
      {v === "B" && <text x="92" y="150" className="rx-chg big">+</text>}
      {v === "H" && <><text x="486" y="150" className="rx-chg">½+</text><text x="76" y="150" className="rx-chg">½+</text></>}
    </>
  );
}

function BenzeneView({ v }) {
  const C = [300, 140], R = 88;
  const V = [0, 1, 2, 3, 4, 5].map((k) => { const a = (-90 + 60 * k) * Math.PI / 180; return [C[0] + R * Math.cos(a), C[1] + R * Math.sin(a)]; });
  return (
    <>
      {V.map((p, k) => {
        const q = V[(k + 1) % 6];
        const dbl = v === "A" ? k % 2 === 0 : v === "B" ? k % 2 === 1 : false;
        // the inner line of a double bond is nudged towards the centre
        const dx = q[0] - p[0], dy = q[1] - p[1];
        const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2;
        const inx = C[0] - mx, iny = C[1] - my, il = Math.hypot(inx, iny);
        const ox = (inx / il) * 11, oy = (iny / il) * 11, sh = 0.14;
        return (
          <g key={k}>
            <line x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} className="rx-chainbond" />
            {dbl && <line x1={p[0] + dx * sh + ox} y1={p[1] + dy * sh + oy} x2={q[0] - dx * sh + ox} y2={q[1] - dy * sh + oy} className="rx-chainbond" />}
          </g>
        );
      })}
      {v === "H" && <circle cx={C[0]} cy={C[1]} r="56" className="rx-benzring" />}
      {V.map((p, k) => <circle key={`v${k}`} cx={p[0]} cy={p[1]} r="7" className="rx-vertex" />)}
    </>
  );
}

export function ResonanceLab() {
  const { award } = useOrg();
  const [sys, setSys] = useState("allyl");
  const [v, setV] = useState("A");
  const [seen, setSeen] = useState({});
  const pick = (n) => {
    setV(n);
    const s = { ...seen, [`${sys}${n}`]: true };
    setSeen(s);
    if (s.allylA && s.allylB && s.allylH) award("s5.resonance", 8);
  };
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Resonance</span><h4>One molecule, drawn with two pictures</h4></div>
      <p className="og-lab-sub">Sometimes one Lewis structure cannot show the truth. We draw two (or more) <b>contributing structures</b>, and the real molecule is their <b>hybrid</b>. Look at A, then B, then the hybrid.</p>
      <Seg small items={[{ v: "allyl", l: "Allyl cation" }, { v: "benz", l: "Benzene" }]} value={sys} onChange={(x) => { setSys(x); setV("A"); }} />
      <Seg small items={[{ v: "A", l: "Structure A" }, { v: "B", l: "Structure B" }, { v: "H", l: "Real molecule (hybrid)" }]} value={v} onChange={pick} />
      <svg className="rx-svg" viewBox="0 0 600 270" role="img" aria-label="Resonance structures">
        {sys === "allyl" ? <AllylView v={v} /> : <BenzeneView v={v} />}
        <text x="300" y="256" textAnchor="middle" className="rx-svg-cap">{v === "H" ? "the electrons are delocalised: one hybrid, not two molecules" : `contributing structure ${v}: only a drawing`}</text>
      </svg>
      <div className={`og-msg ${v === "H" ? "ok" : "info"}`}>
        {v === "H"
          ? sys === "allyl" ? "Both C–C bonds are the same length, between single and double, and the positive charge is shared equally by the two end carbons. Delocalisation makes the ion more stable." : "All six C–C bonds are identical, and the six π electrons are spread over the whole ring (shown as the circle). This extra stability is why benzene resists addition reactions."
          : "Structures A and B differ only in where the double bond and charge are drawn. The molecule does not flip back and forth: both drawings are incomplete pictures of one hybrid."}
      </div>
      <p className="rx-small">Resonance arrow between contributing structures: ↔ (not the two-way arrow of an equilibrium).</p>
    </div>
  );
}

/* ============ hyperconjugation: C–H bonds that lend electrons ============ */
const HC = {
  et: { label: "Ethyl cation", f: "CH₃CH₂⁺", methyls: ["L"], hs: [[326, 112], [326, 188]], n: 3 },
  ip: { label: "Isopropyl cation", f: "(CH₃)₂CH⁺", methyls: ["L", "R"], hs: [[260, 78]], n: 6 },
  tb: { label: "tert-Butyl cation", f: "(CH₃)₃C⁺", methyls: ["L", "R", "U"], hs: [], n: 9 },
};
const POS = { L: [120, 150, [180, 135, 225]], R: [400, 150, [0, -45, 45]], U: [260, 44, [270, 225, 315]] };
const rad = (d) => (d * Math.PI) / 180;

export function HyperconjLab() {
  const { award } = useOrg();
  const [k, setK] = useState("et");
  const [on, setOn] = useState(false);
  const [seen, setSeen] = useState({});
  const d = HC[k];
  const toggle = () => {
    const n = !on;
    setOn(n);
    if (n) { const s = { ...seen, [k]: true }; setSeen(s); if (s.et && s.ip && s.tb) award("s5.hyper", 10); }
  };
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Hyperconjugation</span><h4>C–H bonds that share their electrons</h4></div>
      <p className="og-lab-sub">Each C–H bond on a carbon <b>next to</b> the positive carbon can share its σ electrons with the empty p orbital. Count the helpers, then switch hyperconjugation on for all three cations.</p>
      <Seg small items={Object.entries(HC).map(([v, o]) => ({ v, l: o.label }))} value={k} onChange={(v) => { setK(v); setOn(false); }} />
      <svg className="rx-svg" viewBox="0 0 520 300" role="img" aria-label="Hyperconjugation in a carbocation">
        <circle cx="260" cy="150" r={on ? 34 + d.n * 3.4 : 36} className={`rx-halo${on ? " on" : ""}`} />
        <circle cx="260" cy="150" r="34" className="rx-emptyp" />
        {d.methyls.map((m) => {
          const [x, y, angs] = POS[m];
          return (
            <g key={m}>
              <line x1="260" y1="150" x2={x} y2={y} className="rx-chainbond" />
              {angs.map((a, n) => {
                const hx = x + 48 * Math.cos(rad(a)), hy = y + 48 * Math.sin(rad(a));
                return <g key={n}><line x1={x} y1={y} x2={hx} y2={hy} className={`rx-chbond${on ? " glow" : ""}`} /><circle cx={hx} cy={hy} r="10" className="rx-h" /></g>;
              })}
              <circle cx={x} cy={y} r="22" className="rx-c" /><text x={x} y={y + 6} textAnchor="middle" className="rx-ct small">C</text>
            </g>
          );
        })}
        {d.hs.map(([x, y], n) => <g key={n}><line x1="260" y1="150" x2={x} y2={y} className="rx-chainbond" /><circle cx={x} cy={y} r="14" className="rx-h" /><text x={x} y={y + 5} textAnchor="middle" className="rx-ht small">H</text></g>)}
        <circle cx="260" cy="150" r="28" className="rx-c" /><text x="260" y="159" textAnchor="middle" className="rx-ct small">C⁺</text>
      </svg>
      <div className="rx-hc-count">
        <div><small>neighbouring C–H bonds</small><b>{d.n}</b></div>
        <div><small>cation</small><b className="og-mono">{d.f}</b></div>
        <div><small>charge spread</small><b>{on ? "wider" : "—"}</b></div>
      </div>
      <div className="og-row" style={{ marginTop: 14 }}><button className="og-btn" onClick={toggle}>{on ? "Switch off" : "Switch on hyperconjugation"}</button></div>
      <div className={`og-msg ${on ? "ok" : "info"}`}>{on ? `${d.n} C–H bonds are lending electron density to the empty p orbital. The more bonds that help, the more the positive charge is spread out, and the more stable the cation.` : "Only the C–H bonds on the carbons attached to C⁺ count. The bonds on C⁺ itself do not."}</div>
    </div>
  );
}

/* ============ which effect is it? ============ */
const EFF = [["ind", "Inductive"], ["elm", "Electromeric"], ["res", "Resonance"], ["hyp", "Hyperconjugation"]];
const MATCH = [
  { s: "A permanent shift of σ electrons along a carbon chain that fades with distance.", a: "ind" },
  { s: "A temporary, complete shift of a π pair that happens only while a reagent attacks.", a: "elm" },
  { s: "Electrons spread over adjacent atoms, so more than one Lewis structure can be drawn.", a: "res" },
  { s: "σ electrons of a C–H bond sharing with an adjacent empty p orbital.", a: "hyp" },
  { s: "A –NO₂ group pulling electrons through the sigma bonds of a chain.", a: "ind" },
  { s: "The reason the real structure of benzene is a hybrid.", a: "res" },
  { s: "It disappears the moment the attacking reagent is removed.", a: "elm" },
  { s: "Why a methyl group helps stabilise a nearby carbocation, using its C–H bonds.", a: "hyp" },
];

export function EffectMatch() {
  const { award } = useOrg();
  const [order] = useState(() => shuffle(MATCH));
  const [i, setI] = useState(0);
  const [pick, setPick] = useState(null);
  const [score, setScore] = useState(0);
  const c = order[i % order.length];
  const choose = (k) => {
    if (pick) return;
    setPick(k);
    if (k === c.a) { const s = score + 1; setScore(s); if (s >= 6) award("s5.match", 10); }
  };
  const nm = (k) => EFF.find((e) => e[0] === k)[1];
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Match</span><h4>Which of the four effects is it?</h4></div>
      <p className="og-lab-sub">Read the statement and name the effect. Six right answers earn the XP. <b>Score: {score}</b></p>
      <div className="og-case">🔎 {c.s}</div>
      <div className="rx-pickrow four">
        {EFF.map(([k, l]) => <button key={k} disabled={!!pick} onClick={() => choose(k)} className={`rx-pick plain${pick ? (k === c.a ? " right" : k === pick ? " wrong" : " dim") : ""}`}><b>{l}</b></button>)}
      </div>
      {pick && (
        <div className={`og-msg ${pick === c.a ? "ok" : "no"}`}>
          <b>{pick === c.a ? "Correct." : `Not quite. It is the ${nm(c.a).toLowerCase()} effect.`}</b>
          <div style={{ marginTop: 10 }}><button className="og-btn small" onClick={() => { setI(i + 1); setPick(null); }}>Next statement</button></div>
        </div>
      )}
    </div>
  );
}
