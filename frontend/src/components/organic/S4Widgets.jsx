import { useState } from "react";
import { MolSvg } from "./Mol.jsx";
import { ISOMER_SETS, SET_FORMULAS, RELATION, PAIRS } from "./mols.js";
import { Seg } from "./Primitives.jsx";
import { useOrg, shuffle } from "./ctx.js";

/* ============ isomer factory ============ */
function FactoryBoard({ set }) {
  const { award } = useOrg();
  const [cards] = useState(() => shuffle(set.cands));
  const [seen, setSeen] = useState({});            // card id -> "new" | "dup" | "wrong"
  const [found, setFound] = useState({});          // compound key -> card id
  const [msg, setMsg] = useState(null);

  const tap = (c) => {
    if (seen[c.id]) return;
    if (!set.targetKeys.includes(c.key)) {
      setSeen({ ...seen, [c.id]: "wrong" });
      setMsg({ tone: "no", text: `Formula check: this drawing is ${SET_FORMULAS[c.key]}, not ${set.formula}. Count the carbons and hydrogens.` });
      return;
    }
    if (found[c.key]) {
      setSeen({ ...seen, [c.id]: "dup" });
      setMsg({ tone: "info", text: `This is the same compound as ${set.names[c.key]} that you already have. It is only drawn bent or turned. Rotating or bending a drawing never makes a new isomer.` });
      return;
    }
    const nf = { ...found, [c.key]: c.id };
    setFound(nf);
    setSeen({ ...seen, [c.id]: "new" });
    const keys = Object.keys(nf);
    const rel = keys.length > 1 ? keys.slice(0, -1).map((k) => RELATION[[k, c.key].sort().join("|")]).find(Boolean) : null;
    setMsg({ tone: "ok", text: `New isomer: ${set.names[c.key]}.${rel ? ` Compared with the earlier one they are ${rel}.` : ""}` });
    if (keys.length === set.targetKeys.length) award(`s4.fac.${set.id}`, 6);
  };

  const left = set.targetKeys.length - Object.keys(found).length;
  return (
    <>
      <div className="og-factory-goal">
        <b>Goal:</b> find all {set.targetKeys.length} different compounds with the formula <b className="og-mono">{set.formula}</b>.
        <span className="og-factory-count">{Object.keys(found).length} / {set.targetKeys.length}</span>
      </div>
      <div className="og-factory">
        {cards.map((c) => (
          <button key={c.id} className={`og-fcard ${seen[c.id] || ""}`} onClick={() => tap(c)} aria-label="candidate molecule drawing">
            <MolSvg mol={c} mode="carbons" pad={22} maxW={150} flat />
            {seen[c.id] === "new" && <span className="tag ok">{set.names[c.key]}</span>}
            {seen[c.id] === "dup" && <span className="tag">same as {set.names[c.key]}</span>}
            {seen[c.id] === "wrong" && <span className="tag bad">{SET_FORMULAS[c.key]}</span>}
          </button>
        ))}
      </div>
      {msg && <div className={`og-msg ${msg.tone}`}>{msg.text}</div>}
      {left === 0 && <div className="og-msg ok"><b>Factory complete.</b> These are all the isomers of {set.formula}: {set.targetKeys.map((k) => set.names[k]).join(", ")}.</div>}
    </>
  );
}

export function IsomerFactory() {
  const [id, setId] = useState(ISOMER_SETS[0].id);
  const set = ISOMER_SETS.find((s) => s.id === id);
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Factory</span><h4>The isomer factory</h4></div>
      <p className="og-lab-sub">Drawings roll in on the conveyor belt. Tap each one that is a <b>new</b> compound with the target formula. Beware: some drawings are the same molecule bent or turned, and some have the wrong formula.</p>
      <Seg value={id} onChange={setId} items={ISOMER_SETS.map((s) => ({ v: s.id, l: s.formula }))} small />
      <FactoryBoard key={id} set={set} />
    </div>
  );
}

/* ============ twin spotter ============ */
const TYPES = [
  { v: "chain", l: "Chain" }, { v: "position", l: "Position" }, { v: "functional", l: "Functional" },
  { v: "metamerism", l: "Metamerism" }, { v: "tautomerism", l: "Tautomerism" }, { v: "none", l: "Not isomers" },
];
export function TwinSpotter() {
  const { award } = useOrg();
  const [order] = useState(() => shuffle(PAIRS.map((_, i) => i)));
  const [k, setK] = useState(0);
  const [picked, setPicked] = useState(null);
  const [hint, setHint] = useState(false);
  const [score, setScore] = useState(0);
  const p = PAIRS[order[k % order.length]];
  const choose = (v) => {
    if (picked) return;
    setPicked(v);
    if (v === p.type) {
      const s = score + 1;
      setScore(s);
      if (s >= 6) award("s4.twins", 12);
    }
  };
  const next = () => { setK(k + 1); setPicked(null); setHint(false); };
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Twin spotter</span><h4>How are these two related?</h4></div>
      <p className="og-lab-sub">Look at the pair and choose the best description. Get 6 right to win. <b>Score: {score}</b></p>
      <div className="og-twins">
        <figure><MolSvg mol={p.a.mol} mode="carbons" maxW={230} label={p.a.name} /><figcaption>{p.a.name}</figcaption></figure>
        <span className="og-twin-vs">vs</span>
        <figure><MolSvg mol={p.b.mol} mode="carbons" maxW={230} label={p.b.name} /><figcaption>{p.b.name}</figcaption></figure>
      </div>
      <div className="og-row" style={{ justifyContent: "center", margin: "12px 0" }}>
        {TYPES.map((t) => (
          <button key={t.v} className={`og-tabchip${picked ? (t.v === p.type ? " on" : t.v === picked ? " bad" : "") : ""}`} onClick={() => choose(t.v)} disabled={!!picked}>{t.l}</button>
        ))}
      </div>
      {!picked && !hint && <div style={{ textAlign: "center" }}><button className="og-btn ghost small" onClick={() => setHint(true)}>Hint: count the atoms</button></div>}
      {hint && !picked && <div className="og-msg info">Molecular formulas: <b>{p.f}</b>. If the formulas differ they are not isomers at all.</div>}
      {picked && (
        <div className={`og-msg ${picked === p.type ? "ok" : "no"}`}>
          <b>{picked === p.type ? "Correct." : "Not quite."}</b> {p.why} <span style={{ color: "var(--mut)" }}>({p.f})</span>
          <div style={{ marginTop: 10 }}><button className="og-btn small" onClick={next}>Next pair</button></div>
        </div>
      )}
    </div>
  );
}

/* ============ the door lock: why C=C is locked ============ */
function DoorFigure({ locked, angle, left, right, flip }) {
  // left carbon at (110,100), right carbon at (230,100). The right-hand groups sit up and down.
  const rad = (angle * Math.PI) / 180;
  const offUp = locked ? -68 : -Math.cos(rad) * 68;
  const ends = flip ? [right[1], right[0]] : right;
  const lineY = (off) => 100 + off * 0.9;
  return (
    <svg className="og-door" viewBox="0 0 340 200" role="img" aria-label="a bond with groups at each end">
      <line x1="110" y1="100" x2="230" y2="100" className="og-door-bond" />
      {locked && <line x1="110" y1="108" x2="230" y2="108" className="og-door-bond" />}
      <circle cx="110" cy="100" r="15" className="og-door-c" /><text x="110" y="106" textAnchor="middle" className="og-door-ct">C</text>
      <circle cx="230" cy="100" r="15" className="og-door-c" /><text x="230" y="106" textAnchor="middle" className="og-door-ct">C</text>
      <line x1="110" y1="100" x2="70" y2="40" className="og-door-sb" /><circle cx="64" cy="32" r="16" className="og-door-g a" /><text x="64" y="38" textAnchor="middle" className="og-door-gt">{left[0]}</text>
      <line x1="110" y1="100" x2="70" y2="160" className="og-door-sb" /><circle cx="64" cy="168" r="16" className="og-door-g b" /><text x="64" y="174" textAnchor="middle" className="og-door-gt">{left[1]}</text>
      <line x1="230" y1="100" x2="270" y2={lineY(offUp)} className="og-door-sb" />
      <circle cx="276" cy={100 + offUp} r="16" className="og-door-g c" /><text x="276" y={106 + offUp} textAnchor="middle" className="og-door-gt">{ends[0]}</text>
      <line x1="230" y1="100" x2="270" y2={lineY(-offUp)} className="og-door-sb" />
      <circle cx="276" cy={100 - offUp} r="16" className="og-door-g d" /><text x="276" y={106 - offUp} textAnchor="middle" className="og-door-gt">{ends[1]}</text>
    </svg>
  );
}

const ELIG = [
  { name: "but-2-ene", L: ["H", "CH₃"], R: ["H", "CH₃"] },
  { name: "but-1-ene", L: ["H", "H"], R: ["H", "C₂H₅"] },
  { name: "1,2-dichloroethene", L: ["H", "Cl"], R: ["H", "Cl"] },
  { name: "propene", L: ["H", "H"], R: ["H", "CH₃"] },
  { name: "2-methylpropene", L: ["CH₃", "CH₃"], R: ["H", "H"] },
  { name: "1,1-dichloroethene", L: ["Cl", "Cl"], R: ["H", "H"] },
];

export function DoorLock() {
  const { award } = useOrg();
  const [bond, setBond] = useState("single");
  const [angle, setAngle] = useState(0);
  const [flip, setFlip] = useState(false);
  const [tried, setTried] = useState({});
  const [ans, setAns] = useState({});

  const single = bond === "single";
  const tryDouble = () => setTried((t) => ({ ...t, locked: true }));
  const onAngle = (e) => { setAngle(+e.target.value); setTried((t) => ({ ...t, spun: true })); };

  const answer = (i, yes) => {
    const e = ELIG[i];
    const can = e.L[0] !== e.L[1] && e.R[0] !== e.R[1];
    const next = { ...ans, [i]: { yes, ok: yes === can } };
    setAns(next);
    const good = Object.values(next).filter((x) => x.ok).length;
    if (good >= 6) award("s4.door", 12);
  };

  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Cis–trans</span><h4>The door lock: single bonds spin, double bonds do not</h4></div>
      <p className="og-lab-sub">Geometrical (cis–trans) isomers exist only when rotation is <b>locked</b>. Try to turn each bond.</p>
      <Seg value={bond} onChange={(v) => { setBond(v); setAngle(0); }} items={[{ v: "single", l: "C–C single bond" }, { v: "double", l: "C=C double bond" }]} />
      <div className="og-grid2" style={{ alignItems: "center", marginTop: 12 }}>
        <div className="og-mol-box" style={{ minHeight: 220 }}>
          <DoorFigure locked={!single} angle={angle} left={["H", "CH₃"]} right={["H", "CH₃"]} flip={flip && !single} />
        </div>
        <div>
          {single ? (
            <>
              <label className="og-ctl-l" htmlFor="og-spin">Twist the right-hand carbon: {angle}°</label>
              <input id="og-spin" type="range" min="0" max="360" step="10" value={angle} onChange={onAngle} className="og-range" />
              <div className="og-msg ok" style={{ marginTop: 10 }}>The groups swing around freely, so "same side" and "opposite side" keep changing into each other at room temperature. One molecule, no isomers.</div>
            </>
          ) : (
            <>
              <button className="og-btn ghost" onClick={tryDouble}>Try to twist it 🔒</button>
              {tried.locked && <div className="og-msg no" style={{ marginTop: 10 }}>Locked! Twisting would break the π bond, which needs a lot of energy. The groups stay where they are.</div>}
              <div style={{ marginTop: 12 }}>
                <button className="og-btn small" onClick={() => setFlip(!flip)}>{flip ? "Showing: opposite sides" : "Showing: same side"} · swap</button>
              </div>
              <div className="og-msg info" style={{ marginTop: 10 }}>Same-side arrangement: <b>cis</b>. Opposite sides: <b>trans</b>. They are two different compounds, with different boiling points and melting points.</div>
            </>
          )}
        </div>
      </div>

      <h4 style={{ margin: "26px 0 6px" }}>Can this molecule show cis–trans isomerism?</h4>
      <p className="og-lab-sub">Rule: <b>each carbon of the C=C must carry two different groups.</b></p>
      <div className="og-elig">
        {ELIG.map((e, i) => {
          const a = ans[i];
          const can = e.L[0] !== e.L[1] && e.R[0] !== e.R[1];
          return (
            <div key={e.name} className={`og-elig-row${a ? (a.ok ? " ok" : " bad") : ""}`}>
              <div><b>{e.name}</b><div className="og-ctl-note">left carbon: {e.L.join(", ")} · right carbon: {e.R.join(", ")}</div></div>
              <div className="og-row">
                <button className="og-btn ghost small" disabled={!!a} onClick={() => answer(i, true)}>Yes</button>
                <button className="og-btn ghost small" disabled={!!a} onClick={() => answer(i, false)}>No</button>
              </div>
              {a && <div className="og-elig-why">{can ? "Yes: both carbons carry two different groups." : `No: ${e.L[0] === e.L[1] ? "the left" : "the right"} carbon carries two identical groups.`}</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ============ chirality ============ */
function Tetra({ g, mirror }) {
  const X = (x) => (mirror ? 300 - x : x);
  // centre (150,110). a: up (plane), b: left (plane), c: right wedge, d: back dash
  const pts = { a: [150, 28], b: [62, 150], c: [236, 150], d: [150, 190] };
  return (
    <svg className="og-tetra" viewBox="0 0 300 220" role="img" aria-label={mirror ? "mirror image" : "molecule"}>
      <line x1={X(150)} y1={110} x2={X(pts.a[0])} y2={pts.a[1] + 14} className="tb" />
      <line x1={X(150)} y1={110} x2={X(pts.b[0] + 14)} y2={pts.b[1] - 10} className="tb" />
      <polygon points={`${X(150)},110 ${X(pts.c[0] - 10)},${pts.c[1] - 20} ${X(pts.c[0] - 10)},${pts.c[1] - 4}`} className="tw" />
      <line x1={X(150)} y1={110} x2={X(pts.d[0])} y2={pts.d[1] - 16} className="td" />
      <circle cx={150} cy={110} r="15" className="og-door-c" /><text x={150} y={116} textAnchor="middle" className="og-door-ct">C</text>
      {["a", "b", "c", "d"].map((k, i) => (
        <g key={k}><circle cx={X(pts[k][0])} cy={pts[k][1]} r="19" className={`og-door-g ${k}`} /><text x={X(pts[k][0])} y={pts[k][1] + 6} textAnchor="middle" className="og-door-gt">{g[i]}</text></g>
      ))}
    </svg>
  );
}

const CHIRAL = [
  { name: "Lactic acid, CH₃CH(OH)COOH", g: ["H", "OH", "CH₃", "COOH"] },
  { name: "Ethanol, the CH₂ carbon", g: ["H", "H", "CH₃", "OH"] },
  { name: "CHFClBr", g: ["H", "F", "Cl", "Br"] },
  { name: "Dichloromethane, CH₂Cl₂", g: ["H", "H", "Cl", "Cl"] },
  { name: "Butan-2-ol, carbon 2", g: ["H", "OH", "CH₃", "C₂H₅"] },
  { name: "Propan-2-ol, carbon 2", g: ["H", "OH", "CH₃", "CH₃"] },
];
const allDifferent = (g) => new Set(g).size === 4;

export function ChiralFinder() {
  const { award } = useOrg();
  const [k, setK] = useState(0);
  const [ans, setAns] = useState({});
  const m = CHIRAL[k];
  const a = ans[k];
  const answer = (yes) => {
    if (a) return;
    const ok = yes === allDifferent(m.g);
    const next = { ...ans, [k]: { ok } };
    setAns(next);
    if (Object.values(next).filter((x) => x.ok).length >= 5) award("s4.chiral", 12);
  };
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Handedness</span><h4>Chiral or not?</h4></div>
      <p className="og-lab-sub">A carbon bonded to <b>four different groups</b> is a <b>chiral centre</b>. Its molecule and its mirror image cannot be placed on top of each other, like left and right hands.</p>
      <div className="og-chiprow">
        {CHIRAL.map((c, i) => <button key={c.name} className={`og-tabchip${i === k ? " on" : ""}${ans[i] ? (ans[i].ok ? " done" : " bad") : ""}`} onClick={() => setK(i)}>{i + 1}</button>)}
      </div>
      <div className="og-grid2" style={{ alignItems: "center", marginTop: 12 }}>
        <div className="og-mol-box" style={{ minHeight: 220 }}><Tetra g={m.g} /></div>
        <div>
          <div className="og-q">{m.name}</div>
          <p style={{ color: "var(--mut)" }}>Are the four groups on the central carbon all different?</p>
          <div className="og-row"><button className="og-btn" disabled={!!a} onClick={() => answer(true)}>Yes, chiral</button><button className="og-btn ghost" disabled={!!a} onClick={() => answer(false)}>No, not chiral</button></div>
          {a && <div className={`og-msg ${a.ok ? "ok" : "no"}`}>{a.ok ? "Correct. " : "Not quite. "}Groups: <b>{m.g.join(", ")}</b>. {allDifferent(m.g) ? "All four are different, so it is a chiral centre." : "Two groups are the same, so it is not chiral."}</div>}
        </div>
      </div>
    </div>
  );
}

export function Enantiomers() {
  const { award } = useOrg();
  const [mix, setMix] = useState(100);                 // % of the (+) form
  const needle = (((mix - 50) / 50) * 60 * Math.PI) / 180;   // illustrative dial angle
  const [touched, setTouched] = useState(false);
  const g = ["H", "OH", "CH₃", "COOH"];
  const onMix = (e) => {
    const v = +e.target.value;
    setMix(v);
    if (v === 50 && !touched) { setTouched(true); award("s4.racemic", 8); }
  };
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Mirror twins</span><h4>Enantiomers and the racemic mixture</h4></div>
      <p className="og-lab-sub">Lactic acid has one chiral carbon, so it exists as two mirror-image forms called <b>enantiomers</b>. They differ in one property: they turn plane-polarised light in <b>opposite directions</b>.</p>
      <div className="og-mirror">
        <div className="og-mol-box"><Tetra g={g} /><small>(+) form</small></div>
        <div className="og-mirror-line"><span>mirror</span></div>
        <div className="og-mol-box"><Tetra g={g} mirror /><small>(−) form</small></div>
      </div>
      <div className="og-msg info">Turn one around however you like: if H and OH line up, then COOH and CH₃ swap places. They can never be superimposed.</div>
      <h4 style={{ margin: "22px 0 6px" }}>Mix the two forms</h4>
      <label className="og-ctl-l" htmlFor="og-mix">{mix}% (+) and {100 - mix}% (−)</label>
      <input id="og-mix" type="range" min="0" max="100" step="5" value={mix} onChange={onMix} className="og-range" />
      <div className="og-dial">
        <svg viewBox="0 0 220 120" aria-label="optical rotation dial">
          <path d="M 20 100 A 90 90 0 0 1 200 100" className="og-dial-arc" />
          <line x1="110" y1="100" x2={110 + 78 * Math.sin(needle)} y2={100 - 78 * Math.cos(needle)} className="og-dial-needle" />
          <circle cx="110" cy="100" r="6" className="og-dial-hub" />
          <text x="20" y="116" className="og-dial-t">−</text><text x="107" y="18" className="og-dial-t">0</text><text x="198" y="116" className="og-dial-t">+</text>
        </svg>
        <div className="og-dial-note">{mix === 50 ? "Needle at zero: a 50:50 mixture is a racemic mixture and is optically inactive." : mix === 100 ? "Only (+): rotates the light one way." : mix === 0 ? "Only (−): rotates the light the opposite way." : "The two rotations partly cancel."}</div>
      </div>
      <p style={{ color: "var(--mut)", fontSize: 18 }}>The dial is illustrative. Real rotation depends on the compound, concentration and tube length.</p>
    </div>
  );
}
