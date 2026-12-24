import { useState } from "react";
import { Seg } from "../organic/Primitives.jsx";
import { MolSvg } from "../organic/Mol.jsx";
import { MOL, zig } from "../organic/mols.js";
import { useOrg, shuffle } from "../organic/ctx.js";

/* ============ electrophile or nucleophile? ============ */
const ITEMS = [
  { f: "H⁺", a: "E", why: "It has an empty orbital and no electrons at all. It will happily accept a pair." },
  { f: "OH⁻", a: "N", why: "Negative, with lone pairs to give away." },
  { f: "NO₂⁺", a: "E", why: "A positive ion short of electrons: it accepts a pair." },
  { f: "CN⁻", a: "N", why: "A negative ion with a lone pair on carbon and on nitrogen." },
  { f: "BF₃", a: "E", why: "Boron has only six electrons, so it accepts a pair. A neutral molecule can be an electrophile too." },
  { f: "NH₃", a: "N", why: "Neutral, but nitrogen has a lone pair to donate. A nucleophile does not have to be charged." },
  { f: "AlCl₃", a: "E", why: "Aluminium is electron-deficient: a neutral Lewis acid and an electrophile." },
  { f: "Cl⁻", a: "N", why: "A negative ion with four lone pairs." },
  { f: "H₂O", a: "N", why: "Neutral, but oxygen carries two lone pairs: a nucleophile." },
  { f: "C=O carbon", a: "E", why: "The carbon of a carbonyl group is partly positive (δ+) because oxygen pulls the electrons: it attracts nucleophiles, so it acts as an electrophile." },
  { f: "CH₃O⁻ (RO⁻)", a: "N", why: "An alkoxide ion: negative, with lone pairs on oxygen." },
];

export function ENSorter() {
  const { award } = useOrg();
  const [order] = useState(() => shuffle(ITEMS));
  const [i, setI] = useState(0);
  const [pick, setPick] = useState(null);
  const [score, setScore] = useState(0);
  const c = order[i % order.length];
  const choose = (k) => {
    if (pick) return;
    setPick(k);
    if (k === c.a) { const s = score + 1; setScore(s); if (s >= 8) award("s4.sort", 10); }
  };
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Sorting</span><h4>Electron giver or electron taker?</h4></div>
      <p className="og-lab-sub">Decide whether each species <b>accepts</b> an electron pair (electrophile) or <b>donates</b> one (nucleophile). Eight right answers earn the XP. <b>Score: {score}</b></p>
      <div className="rx-bigspecies og-mono">{c.f}</div>
      <div className="rx-pickrow">
        {[{ k: "E", l: "Electrophile", sub: "accepts a pair" }, { k: "N", l: "Nucleophile", sub: "donates a pair" }].map((o) => (
          <button key={o.k} disabled={!!pick} onClick={() => choose(o.k)} className={`rx-pick plain${pick ? (o.k === c.a ? " right" : o.k === pick ? " wrong" : " dim") : ""}`}>
            <b>{o.l}</b><small>{o.sub}</small>
          </button>
        ))}
      </div>
      {pick && (
        <div className={`og-msg ${pick === c.a ? "ok" : "no"}`}>
          <b>{pick === c.a ? "Correct." : `Not quite: it is ${c.a === "E" ? "an electrophile" : "a nucleophile"}.`}</b> {c.why}
          <div style={{ marginTop: 10 }}><button className="og-btn small" onClick={() => { setI(i + 1); setPick(null); }}>Next species</button></div>
        </div>
      )}
    </div>
  );
}

/* ============ follow the curved arrows ============ */
function AmmoniaFrame({ f }) {
  const hx = f === 2 ? -150 : 0, hy = f === 2 ? 8 : 0;
  return (
    <>
      <defs>
        <marker id="rx4-full" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="var(--amber)" /></marker>
      </defs>
      <g className="rx-bonds4">
        <line x1="170" y1="170" x2="106" y2="228" /><line x1="170" y1="170" x2="234" y2="228" /><line x1="170" y1="170" x2="170" y2="252" />
        <line x1="170" y1="170" x2="262" y2="118" className="rx-newbond" style={{ opacity: f === 2 ? 1 : 0 }} />
      </g>
      {[[106, 228], [234, 228], [170, 252]].map(([x, y], n) => <g key={n}><circle cx={x} cy={y} r="19" className="rx-h" /><text x={x} y={y + 7} textAnchor="middle" className="rx-ht">H</text></g>)}
      <circle cx="170" cy="170" r="30" className="rx-n" /><text x="170" y="182" textAnchor="middle" className="rx-ct">N</text>
      <g className="rx-lp" style={{ opacity: f === 2 ? 0 : 1 }}><circle cx="161" cy="124" r="7" /><circle cx="179" cy="124" r="7" /></g>
      <g className="rx-move" style={{ transform: `translate(${hx}px, ${hy}px)` }}>
        <circle cx="412" cy="110" r="22" className="rx-hplus" /><text x="412" y="118" textAnchor="middle" className="rx-ht">H⁺</text>
      </g>
      {f === 1 && <path d="M170 116 C 220 30, 330 30, 392 98" className="rx-curve" markerEnd="url(#rx4-full)" />}
      {f === 2 && <text x="420" y="250" textAnchor="middle" className="rx-svg-cap">[NH₄]⁺ : ammonium ion</text>}
    </>
  );
}

function HydroxideFrame({ f }) {
  const ox = f === 2 ? 92 : 0, bx = f === 2 ? 56 : 0;
  return (
    <>
      <defs>
        <marker id="rx4b-full" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="var(--amber)" /></marker>
      </defs>
      <g className="rx-bonds4">
        <line x1="290" y1="150" x2="290" y2="86" /><line x1="290" y1="150" x2="244" y2="212" /><line x1="290" y1="150" x2="336" y2="212" />
        <line x1="320" y1="150" x2="424" y2="150" style={{ opacity: f === 2 ? 0 : 1 }} className="rx-oldbond" />
        <line x1="182" y1="150" x2="260" y2="150" className="rx-newbond" style={{ opacity: f === 2 ? 1 : 0 }} />
      </g>
      {[[290, 76], [236, 224], [344, 224]].map(([x, y], n) => <g key={n}><circle cx={x} cy={y} r="17" className="rx-h" /><text x={x} y={y + 6} textAnchor="middle" className="rx-ht">H</text></g>)}
      <circle cx="290" cy="150" r="30" className="rx-c" /><text x="290" y="162" textAnchor="middle" className="rx-ct">C</text>
      {f === 0 && <text x="326" y="122" className="rx-delta">δ+</text>}
      {f === 0 && <text x="458" y="112" className="rx-delta">δ−</text>}
      <g className="rx-move" style={{ transform: `translateX(${ox}px)` }}>
        <circle cx="90" cy="150" r="27" className="rx-o" /><text x="90" y="161" textAnchor="middle" className="rx-ct">O</text>
        <line x1="76" y1="172" x2="54" y2="204" className="rx-hline" /><circle cx="48" cy="212" r="14" className="rx-h" /><text x="48" y="218" textAnchor="middle" className="rx-ht small">H</text>
        <g className="rx-lp"><circle cx="128" cy="143" r="6.5" /><circle cx="128" cy="159" r="6.5" /></g>
        {f < 2 && <text x="52" y="118" className="rx-chg">−</text>}
      </g>
      <g className="rx-move" style={{ transform: `translateX(${bx}px)` }}>
        <circle cx="452" cy="150" r="30" className="rx-br" /><text x="452" y="161" textAnchor="middle" className="rx-ct">Br</text>
        {f === 2 && <text x="486" y="118" className="rx-chg">−</text>}
      </g>
      {f === 1 && <path d="M130 138 C 170 70, 230 74, 258 124" className="rx-curve" markerEnd="url(#rx4b-full)" />}
      {f === 1 && <path d="M372 140 C 396 96, 428 96, 442 118" className="rx-curve" markerEnd="url(#rx4b-full)" />}
      {f === 2 && <text x="300" y="276" textAnchor="middle" className="rx-svg-cap">CH₃–OH + Br⁻</text>}
    </>
  );
}

const ARROW_RX = {
  nh3: {
    label: "NH₃ + H⁺", title: "NH₃ + H⁺ → NH₄⁺",
    frames: [
      "NH₃ has a lone pair on nitrogen. H⁺ has an empty orbital. Who donates, and who accepts?",
      "The full-headed arrow starts at the lone pair and points to H⁺. The pair moves, and one electron pair is enough for a new bond.",
      "A new N–H bond is made from the nitrogen's own pair. NH₃ donated the pair, so it is the nucleophile. H⁺ accepted it, so it is the electrophile.",
    ],
    Frame: AmmoniaFrame,
  },
  oh: {
    label: "OH⁻ + CH₃Br", title: "OH⁻ + CH₃Br → CH₃OH + Br⁻",
    frames: [
      "The C–Br bond is polar: bromine pulls the electrons, so carbon is δ+ and bromine is δ−. OH⁻ is electron-rich.",
      "Two full-headed arrows. First, a lone pair on OH⁻ moves to carbon to make a new bond. Second, the C–Br bonding pair moves onto bromine, which leaves.",
      "OH⁻ donated a pair (nucleophile). The carbon of CH₃Br accepted it (electrophile). Bromine left as Br⁻. This is a substitution reaction.",
    ],
    Frame: HydroxideFrame,
  },
};

export function ArrowSteps() {
  const { award } = useOrg();
  const [which, setWhich] = useState("nh3");
  const [f, setF] = useState(0);
  const [seen, setSeen] = useState({});
  const r = ARROW_RX[which];
  const Frame = r.Frame;
  const go = (n) => {
    setF(n);
    if (n === 2) {
      const s = { ...seen, [which]: true };
      setSeen(s);
      if (s.nh3 && s.oh) award("s4.arrows", 10);
    }
  };
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Mechanism</span><h4>Follow the curved arrows</h4></div>
      <p className="og-lab-sub">Step through each reaction. The arrow always starts where the electrons <b>are</b> and ends where they <b>go</b>. Finish both reactions for the XP.</p>
      <Seg small items={Object.entries(ARROW_RX).map(([v, o]) => ({ v, l: o.label }))} value={which} onChange={(v) => { setWhich(v); setF(0); }} />
      <div className="rx-reactline og-mono">{r.title}</div>
      <svg className="rx-svg" viewBox="0 0 560 290" role="img" aria-label={r.title}>
        <Frame f={f} />
      </svg>
      <div className="og-msg info">{r.frames[f]}</div>
      <div className="og-row" style={{ marginTop: 16 }}>
        <button className="og-btn ghost small" disabled={f === 0} onClick={() => go(f - 1)}>Back</button>
        <button className="og-btn small" disabled={f === 2} onClick={() => go(f + 1)}>{f === 0 ? "Draw the arrows" : "Complete the reaction"}</button>
        <span className="rx-frame-count">Step {f + 1} of 3</span>
      </div>
    </div>
  );
}

/* ============ where will the nucleophile attack? ============ */
const pickable = (m) => ({ ...m, atoms: m.atoms.map((a) => ({ ...a, pick: true })) });
const SITES = [
  { mol: pickable({ name: "bromomethane", ...zig([null, "Br"]) }), nu: 0, el: 1, why: "Bromine pulls electrons from carbon, leaving carbon δ+. The nucleophile is attracted to that electron-poor carbon." },
  { mol: pickable(MOL.ethanal), nu: 1, el: 2, why: "Oxygen is more electronegative than carbon, so the carbonyl carbon is δ+. This carbon is the classic electrophilic centre." },
  { mol: pickable(MOL.methanol), nu: 0, el: 1, why: "Oxygen pulls electrons away from the carbon it is bonded to, so that carbon is δ+." },
  { mol: pickable(MOL.propanone), nu: 1, el: 3, why: "The carbonyl carbon is attached to an oxygen that pulls the electrons strongly, so it is δ+." },
];

export function AttackSite() {
  const { award } = useOrg();
  const [i, setI] = useState(0);
  const [hit, setHit] = useState(null);
  const [score, setScore] = useState(0);
  const s = SITES[i % SITES.length];
  const tap = (idx) => {
    if (hit !== null) return;
    setHit(idx);
    if (idx === s.nu) { const n = score + 1; setScore(n); if (n >= 3) award("s4.site", 8); }
  };
  const marks = hit === null ? {} : { [s.nu]: { text: "δ+", color: "var(--coral)" }, [s.el]: { text: "δ−", color: "var(--sky)" } };
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Target practice</span><h4>Where will the nucleophile attack?</h4></div>
      <p className="og-lab-sub">A nucleophile is electron-rich, so it is drawn to an <b>electron-poor (δ+)</b> atom. Tap the atom it will attack. Three right answers earn the XP. <b>Score: {score}</b></p>
      <div className="rx-moldock"><MolSvg mol={s.mol} mode="carbons" marks={marks} onAtom={tap} maxW={360} pad={34} /></div>
      {hit !== null && (
        <div className={`og-msg ${hit === s.nu ? "ok" : "no"}`}>
          <b>{hit === s.nu ? "Bullseye." : "Not that atom."}</b> {s.why}
          <div style={{ marginTop: 10 }}><button className="og-btn small" onClick={() => { setI(i + 1); setHit(null); }}>Next molecule</button></div>
        </div>
      )}
    </div>
  );
}
