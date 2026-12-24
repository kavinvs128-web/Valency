import { useState, useId } from "react";
import { Seg } from "../organic/Primitives.jsx";
import { useOrg } from "../organic/ctx.js";
import { Lab, Defs, Ball, Mol } from "./hxKit.jsx";
import { ringMol } from "./hxLogic.js";
import { StepBar } from "../hydrocarbons/hcKit.jsx";

/* ============ resonance in chlorobenzene ============ */
// ring carbons: 0 carries Cl, 1 and 5 are ortho, 3 is para
const FORMS = [
  { d: [0, 2, 4], cl: 1, neg: null, text: "A Kekulé form. Chlorine has a single bond to the ring and keeps three lone pairs." },
  { d: [1, 3, 5], cl: 1, neg: null, text: "The other Kekulé form, with the ring double bonds moved round." },
  { d: [2, 4], cl: 2, neg: 1, text: "A lone pair from Cl moves into the ring: C=Cl forms (Cl⁺) and a negative charge appears at an ortho carbon." },
  { d: [1, 4], cl: 2, neg: 3, text: "The negative charge has moved to the para carbon." },
  { d: [1, 3], cl: 2, neg: 5, text: "Now it sits on the other ortho carbon. The C–Cl bond is still partly double." },
];

export function ResonanceLab() {
  const { award } = useOrg();
  const id = useId().replace(/:/g, "");
  const [i, setI] = useState(0);
  const set = (k) => { setI(k); if (k === 4) award("s9.resonance", 15); };
  const f = FORMS[i];
  const cx = 280, cy = 185, R = 78;
  const pt = (k, r = R) => { const a = (-90 + 60 * k) * (Math.PI / 180); return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; };
  const clY = cy - R - 74;
  return (
    <Lab tag="Resonance" title="Where does chlorine's lone pair go?" sub="Step through all five structures to earn the XP.">
      <svg className="hx-wide tall" viewBox="0 0 560 300" role="img" aria-label={`chlorobenzene resonance structure ${i + 1}`}>
        <Defs id={id} />
        {[0, 1, 2, 3, 4, 5].map((k) => { const [x1, y1] = pt(k), [x2, y2] = pt(k + 1); return <line key={k} x1={x1} y1={y1} x2={x2} y2={y2} className="hx-bond" />; })}
        {f.d.map((k) => { const [x1, y1] = pt(k, R - 12), [x2, y2] = pt(k + 1, R - 12); return <line key={`d${i}-${k}`} x1={x1} y1={y1} x2={x2} y2={y2} className="hx-bond inner" />; })}
        {f.cl === 2 ? [-6, 6].map((o) => <line key={o} x1={cx + o} y1={cy - R} x2={cx + o} y2={clY} className="hx-bond inner" />) : <line x1={cx} y1={cy - R} x2={cx} y2={clY} className="hx-bond" />}
        {[0, 1, 2, 3, 4, 5].map((k) => { const [x, y] = pt(k); return <circle key={k} cx={x} cy={y} r="7" className="hx-cdot" />; })}
        <Ball id={id} x={cx} y={clY} e="Cl" r={24} />
        {f.cl === 2 && <text x={cx + 30} y={clY - 14} className="hx-delta plus">+</text>}
        {f.neg !== null && (() => { const [x, y] = pt(f.neg, R + 26); return <g key={`n${i}`} className="hx-pop"><circle cx={x} cy={y} r="15" className="hx-negring" /><text x={x} y={y + 7} textAnchor="middle" className="hx-delta minus">−</text></g>; })()}
      </svg>
      <div className="og-msg info"><b>Structure {i + 1}.</b> {f.text}</div>
      <StepBar i={i} n={5} set={set} />
      {i === 4 && <div className="og-msg ok"><b>The real molecule is a blend of all five.</b> So the C–Cl bond has partial double-bond character, and the ortho and para carbons are a little richer in electrons than the meta carbons.</div>}
    </Lab>
  );
}

/* ============ haloalkane against haloarene ============ */
const CMP = {
  alk: { l: "Chloroethane", carbon: "sp³", len: 177, bond: "a plain single bond", back: "The back of the carbon is open to a nucleophile.", react: 85 },
  are: { l: "Chlorobenzene", carbon: "sp²", len: 169, bond: "partly double (resonance)", back: "The ring is in the way and its electron cloud repels the nucleophile.", react: 8 },
};

export function CompareLab() {
  const { award } = useOrg();
  const [k, setK] = useState("alk");
  const c = CMP[k];
  const go = (v) => { setK(v); if (v === "are") award("s9.compare", 10); };
  return (
    <Lab tag="Side by side" title="Why is the ring so stubborn?" sub="Switch between the two molecules and compare.">
      <Seg value={k} onChange={go} items={[{ v: "alk", l: CMP.alk.l }, { v: "are", l: CMP.are.l }]} />
      <div className="hc-facts">
        <div><small>Carbon holding Cl</small><b>{c.carbon}</b></div>
        <div><small>C–Cl bond length</small><b>{c.len} pm</b></div>
        <div><small>Nature of the bond</small><b>{c.bond}</b></div>
        <div><small>Backside attack</small><b>{c.back}</b></div>
      </div>
      <div className="hx-meters one"><div><small>Ease of nucleophilic substitution (ordinary conditions)</small><i><u style={{ width: `${c.react}%` }} /></i><b>{k === "alk" ? "reacts readily" : "hardly reacts"}</b></div></div>
    </Lab>
  );
}

/* ============ where does the next group go ============ */
const EAS = {
  nit: { l: "Nitration", cond: "conc. HNO₃ + conc. H₂SO₄", g: "NO₂", o: "1-chloro-2-nitrobenzene", p: "1-chloro-4-nitrobenzene" },
  chl: { l: "Chlorination", cond: "Cl₂, FeCl₃", g: "Cl", o: "1,2-dichlorobenzene", p: "1,4-dichlorobenzene" },
};

export function DirectorGame() {
  const { award } = useOrg();
  const [k, setK] = useState("nit");
  const [pos, setPos] = useState(null);
  const [found, setFound] = useState([]);
  const E = EAS[k];
  const tap = (p) => {
    setPos(p);
    if (p === 3 || p === 5) return;
    const key = `${k}.${p === 4 ? "p" : "o"}`;
    const f = found.includes(key) ? found : [...found, key];
    setFound(f);
    if (f.some((x) => x.endsWith(".o")) && f.some((x) => x.endsWith(".p"))) award("s9.director", 15);
  };
  const good = pos === 2 || pos === 4 || pos === 6;
  return (
    <Lab tag="Aim" title="Where will the new group land?" sub="Choose a reaction, then tap a ring position. Find an ortho and a para product to earn the XP.">
      <Seg value={k} onChange={(v) => { setK(v); setPos(null); }} items={Object.entries(EAS).map(([v, o]) => ({ v, l: o.l }))} />
      <div className="hc-reaction">C₆H₅Cl <i>{E.cond}</i> ?</div>
      <div className="hx-stage"><div className="hx-pop" key={`${k}${pos}`}><Mol mol={ringMol(good ? { 1: "Cl", [pos]: E.g } : { 1: "Cl" })} label="chlorobenzene ring" /></div></div>
      <div className="og-row hx-posrow">
        <span>Attack position</span>
        {[2, 3, 4, 5, 6].map((p) => <button key={p} className={`hx-pos${pos === p ? " on" : ""}`} onClick={() => tap(p)}>{p}</button>)}
      </div>
      {pos !== null && (
        <div className={`og-msg ${good ? "ok" : "no"}`}>
          {good
            ? <><b>{pos === 4 ? E.p : E.o}</b> ({pos === 4 ? "para: the major product" : "ortho: the minor product"}). Chlorine directs here.</>
            : <><b>Meta position: hardly any product.</b> The extra electron density from chlorine's lone pair lands only on the ortho and para carbons.</>}
        </div>
      )}
      <p className="hc-small">Halogens are a special case: they <b>deactivate</b> the ring (they pull electrons through the σ bond) yet direct <b>ortho and para</b> (they give a lone pair by resonance).</p>
    </Lab>
  );
}
