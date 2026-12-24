import { useState } from "react";
import { MolSvg } from "./Mol.jsx";
import { MOL, ring, zig, hybridOf, sigmaCount, hCount } from "./mols.js";
import { Seg } from "./Primitives.jsx";
import { useOrg } from "./ctx.js";

/* ============ Organic or not? ============ */
const ORG_ITEMS = [
  { f: "CH₄", n: "methane", org: true, why: "A carbon–hydrogen compound: the simplest organic molecule." },
  { f: "CO₂", n: "carbon dioxide", org: false, why: "A simple oxide of carbon. These are treated as inorganic." },
  { f: "C₂H₅OH", n: "ethanol", org: true, why: "Carbon chain with hydrogens and an –OH group: organic." },
  { f: "CaCO₃", n: "limestone", org: false, why: "A carbonate. Carbonates are treated as inorganic." },
  { f: "CO", n: "carbon monoxide", org: false, why: "Another simple oxide of carbon, so it is treated as inorganic." },
  { f: "CCl₄", n: "tetrachloromethane", org: true, why: "A carbon compound of the halo family: organic." },
  { f: "CaC₂", n: "calcium carbide", org: false, why: "A carbide. Carbides are treated as inorganic." },
  { f: "C₆H₁₂O₆", n: "glucose", org: true, why: "A carbon compound made by living things: organic." },
];
export function OrgOrNot() {
  const { award } = useOrg();
  const [ans, setAns] = useState({});
  const right = Object.entries(ans).filter(([k, v]) => ORG_ITEMS[k].org === v).length;
  const choose = (k, v) => {
    if (ans[k] !== undefined) return;
    const next = { ...ans, [k]: v };
    setAns(next);
    const r = Object.entries(next).filter(([i, val]) => ORG_ITEMS[i].org === val).length;
    if (Object.keys(next).length === ORG_ITEMS.length && r >= 6) award("s1.orgornot", 10);
  };
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Try it</span><h4>Organic or treated as inorganic?</h4></div>
      <p className="og-lab-sub">Tap a verdict for each compound. Every compound contains carbon, but not all count as organic.</p>
      <div className="og-gridauto" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))" }}>
        {ORG_ITEMS.map((it, k) => {
          const a = ans[k];
          const ok = a !== undefined && a === it.org;
          return (
            <div key={it.f} className={`og-ono${a === undefined ? "" : ok ? " ok" : " no"}`}>
              <div className="og-ono-f">{it.f}</div>
              <div className="og-ono-n">{it.n}</div>
              {a === undefined ? (
                <div className="og-row" style={{ gap: 8 }}>
                  <button className="og-btn small" onClick={() => choose(k, true)}>Organic</button>
                  <button className="og-btn small ghost" onClick={() => choose(k, false)}>Inorganic</button>
                </div>
              ) : <div className="og-ono-why"><b>{ok ? "✓ " : "✗ "}</b>{it.why}</div>}
            </div>
          );
        })}
      </div>
      <div className="og-msg info">Score: <b>{right}</b> of {Object.keys(ans).length} answered. {Object.keys(ans).length === ORG_ITEMS.length ? (right >= 6 ? "Well done!" : "Read the reasons above and try again later.") : ""}
        {Object.keys(ans).length > 0 && <> <button className="og-btn ghost small" onClick={() => setAns({})}>Reset</button></>}</div>
    </div>
  );
}

/* ============ Carbon's four hands ============ */
const NAMES = { 1: { n: "ethane", f: "C₂H₆", h: 6, sat: "saturated (only single bonds)", hy: "sp³", shape: "tetrahedral, 109.5°" },
  2: { n: "ethene", f: "C₂H₄", h: 4, sat: "unsaturated (a C=C double bond)", hy: "sp²", shape: "trigonal planar, 120°" },
  3: { n: "ethyne", f: "C₂H₂", h: 2, sat: "unsaturated (a C≡C triple bond)", hy: "sp", shape: "linear, 180°" } };
const SLOTS_L = { 1: [[-76, -62], [-96, 0], [-76, 62]], 2: [[-76, -62], [-76, 62]], 3: [[-96, 0]] };
export function HandsLab() {
  const { award } = useOrg();
  const [b, setB] = useState(1);
  const [filled, setFilled] = useState({});     // "L0" -> true
  const [doneB, setDoneB] = useState({});
  const slots = SLOTS_L[b];
  const total = slots.length * 2;
  const key = (side, i) => `${side}${i}`;
  const count = Object.keys(filled).filter((k) => filled[k]).length;
  const complete = count === total;

  const toggle = (k) => {
    const next = { ...filled, [k]: !filled[k] };
    setFilled(next);
    const c = Object.values(next).filter(Boolean).length;
    if (c === total) {
      const d = { ...doneB, [b]: true };
      setDoneB(d);
      if (d[1] && d[2] && d[3]) award("s1.hands", 10);
    }
  };
  const setBond = (v) => { setB(v); setFilled({}); };

  const L = { x: 230, y: 150 }, R = { x: 370, y: 150 };
  const info = NAMES[b];
  const lines = b === 1 ? [0] : b === 2 ? [-5, 5] : [-9, 0, 9];
  const usedFor = (side) => b + slots.filter((_, i) => filled[key(side, i)]).length;

  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Build it</span><h4>Carbon has four hands. Fill every one.</h4></div>
      <p className="og-lab-sub">Two carbons hold hands with each other. Choose how many hands they share, then tap the open hands to attach hydrogens.</p>
      <div className="og-row" style={{ marginBottom: 10 }}>
        <span style={{ color: "var(--mut)" }}>Hands shared between the carbons:</span>
        <Seg value={b} onChange={setBond} items={[{ v: 1, l: "1 (single)" }, { v: 2, l: "2 (double)" }, { v: 3, l: "3 (triple)" }]} />
      </div>
      <svg className="og-hands" viewBox="0 0 600 330" role="img" aria-label="Two carbon atoms with open hands">
        {lines.map((o) => <line key={o} x1={L.x + 26} y1={L.y + o} x2={R.x - 26} y2={R.y + o} className="og-hand-bond" />)}
        {["L", "R"].map((side) => {
          const c = side === "L" ? L : R;
          const sgn = side === "L" ? 1 : -1;
          return (
            <g key={side}>
              {slots.map(([dx, dy], i) => {
                const k = key(side, i);
                const x = c.x + dx * sgn, y = c.y + dy, on = !!filled[k];
                const ang = Math.atan2(y - c.y, x - c.x);
                return (
                  <g key={k} className="og-hand-slot" onClick={() => toggle(k)} role="button" aria-label="open hand">
                    <line x1={c.x + Math.cos(ang) * 26} y1={c.y + Math.sin(ang) * 26} x2={x - Math.cos(ang) * 20} y2={y - Math.sin(ang) * 20} className={on ? "og-hand-bond" : "og-hand-open"} />
                    <circle cx={x} cy={y} r="20" className={on ? "og-hand-h on" : "og-hand-h"} />
                    <text x={x} y={y + 6} textAnchor="middle" className="og-hand-t">{on ? "H" : "+"}</text>
                  </g>
                );
              })}
              <circle cx={c.x} cy={c.y} r="26" className="og-hand-c" />
              <text x={c.x} y={c.y + 8} textAnchor="middle" className="og-hand-ct">C</text>
              <g>{[0, 1, 2, 3].map((d) => <circle key={d} cx={c.x - 21 + d * 14} cy={c.y + 84} r="5" className={d < usedFor(side) ? "og-dot on" : "og-dot"} />)}</g>
              <text x={c.x} y={c.y + 114} textAnchor="middle" className="og-hand-cap">{usedFor(side)} of 4 hands used</text>
            </g>
          );
        })}
      </svg>
      <div className="og-readout">
        {complete ? (
          <>
            <b>All eight hands are full: {info.f}, {info.n}.</b> It is {info.sat}. Each carbon is <b>{info.hy}</b>, so the shape around it is {info.shape}.
          </>
        ) : (
          <>Open hands left: <b>{total - count}</b>. A carbon with an open hand is not stable: it must have exactly <b>four</b> bonds.</>
        )}
      </div>
      <div className="og-row" style={{ marginTop: 12 }}>
        {[1, 2, 3].map((v) => <span key={v} className={`og-chip ${doneB[v] ? "lime" : "teal"}`} style={{ opacity: doneB[v] ? 1 : 0.5 }}>{doneB[v] ? "✓ " : ""}{NAMES[v].n}</span>)}
        <span style={{ color: "var(--mut)", fontSize: 18 }}>Build all three to finish this lab.</span>
      </div>
    </div>
  );
}

/* ============ Catenation: how many skeletons? ============ */
const SKELETONS = [1, 1, 1, 2, 3, 5, 9, 18, 35, 75];
export function ChainGrowth() {
  const [n, setN] = useState(4);
  const max = Math.sqrt(75);
  const straight = zig(Array(Math.min(n, 8)).fill(null));
  const branched = n >= 4 ? zig(Array(Math.min(n - 1, 7)).fill(null), { br: { 1: [[null]] } }) : null;
  const rng = n >= 3 && n <= 8 ? ring(n) : null;
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Explore</span><h4>Catenation: add one carbon at a time</h4></div>
      <p className="og-lab-sub">Slide to change the number of carbon atoms. Watch how many different carbon skeletons are possible.</p>
      <div className="og-row">
        <b style={{ minWidth: 150 }}>{n} carbon{n > 1 ? "s" : ""}</b>
        <input className="og-range" type="range" min="1" max="10" value={n} onChange={(e) => setN(+e.target.value)} aria-label="number of carbons" />
      </div>
      <div className="og-grid3" style={{ margin: "16px 0" }}>
        <div className="og-mol-box"><div><MolSvg mol={straight} maxW={230} label="straight chain" /><div className="og-cap">straight chain{n > 8 ? " (first 8 shown)" : ""}</div></div></div>
        <div className="og-mol-box">{branched ? <div><MolSvg mol={branched} maxW={210} label="branched chain" /><div className="og-cap">branched chain</div></div> : <div className="og-cap">Branching starts at 4 carbons</div>}</div>
        <div className="og-mol-box">{rng ? <div><MolSvg mol={rng} maxW={150} label="ring" /><div className="og-cap">a ring of {n}</div></div> : <div className="og-cap">{n < 3 ? "A ring needs at least 3 carbons" : "Rings keep growing too"}</div>}</div>
      </div>
      <div className="og-bars">
        {SKELETONS.map((v, i) => (
          <div key={i} className={`og-barcol${i + 1 === n ? " cur" : ""}`}>
            <div className="og-barval">{v}</div>
            <div className="og-barfill" style={{ height: `${Math.max(6, (Math.sqrt(v) / max) * 120)}px` }} />
            <div className="og-barlab">C{i + 1}</div>
          </div>
        ))}
      </div>
      <div className="og-readout">
        <b>C<sub>{n}</sub>H<sub>{2 * n + 2}</sub></b> can be arranged as <b>{SKELETONS[n - 1]}</b> different {SKELETONS[n - 1] === 1 ? "skeleton" : "skeletons"} (alkane chains and branches only).
        {n === 10 ? " With 20 carbons the number passes 300,000." : " Rings and double bonds would add even more."}
      </div>
      <div className="og-compare">
        <div><span className="og-chip lime">Carbon</span> C–C bond energy ≈ <b>350 kJ/mol</b>: strong, so long chains survive.</div>
        <div><span className="og-chip coral">Silicon</span> Si–Si bond energy ≈ <b>225 kJ/mol</b>: weaker, so long silicon chains fall apart.</div>
      </div>
    </div>
  );
}

/* ============ Shape shifter ============ */
const SHAPES = {
  "sp³": { sig: 4, angle: "109.5°", shape: "Tetrahedral", ex: "CH₄ (methane)", bond: "single bonds only", cap: "Four σ bonds point to the corners of a tetrahedron." },
  "sp²": { sig: 3, angle: "120°", shape: "Trigonal planar", ex: "C₂H₄ (ethene)", bond: "one double bond (C=C)", cap: "Three σ bonds lie flat in one plane; the π bond sits above and below." },
  sp: { sig: 2, angle: "180°", shape: "Linear", ex: "C₂H₂ (ethyne)", bond: "one triple bond (C≡C)", cap: "Two σ bonds make a straight line; two π bonds wrap around it." },
};
export function ShapeShifter() {
  const [h, setH] = useState("sp³");
  const s = SHAPES[h];
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Explore</span><h4>Three shapes for carbon</h4></div>
      <p className="og-lab-sub">Count the σ (sigma) bonds around a carbon. That number tells you its hybridisation and its shape.</p>
      <Seg value={h} onChange={setH} items={["sp³", "sp²", "sp"]} />
      <div className="og-grid2" style={{ marginTop: 14, alignItems: "center" }}>
        <svg className="og-shape" viewBox="0 0 320 240" role="img" aria-label={`${s.shape} carbon`}>
          {h === "sp³" && (
            <g>
              <line x1="160" y1="120" x2="88" y2="62" className="sb" /><line x1="160" y1="120" x2="88" y2="178" className="sb" />
              <polygon points="160,120 246,150 246,176" className="wedge" />
              <line x1="160" y1="120" x2="246" y2="76" className="dash" />
              {[[70, 52], [70, 188], [262, 166], [262, 66]].map(([x, y]) => <g key={x + "" + y}><circle cx={x} cy={y} r="17" className="sh-h" /><text x={x} y={y + 6} textAnchor="middle" className="sh-t">H</text></g>)}
              <circle cx="160" cy="120" r="22" className="sh-c" /><text x="160" y="127" textAnchor="middle" className="sh-ct">C</text>
              <path d="M 124 96 A 44 44 0 0 0 124 144" className="sh-arc" /><text x="100" y="124" textAnchor="middle" className="sh-ang">109.5°</text>
            </g>
          )}
          {h === "sp²" && (
            <g>
              <line x1="160" y1="120" x2="160" y2="38" className="sb" /><line x1="160" y1="120" x2="90" y2="168" className="sb" /><line x1="160" y1="120" x2="230" y2="168" className="sb" />
              {[[160, 24], [74, 180], [246, 180]].map(([x, y]) => <g key={x + "" + y}><circle cx={x} cy={y} r="17" className="sh-h" /><text x={x} y={y + 6} textAnchor="middle" className="sh-t">H</text></g>)}
              <circle cx="160" cy="120" r="22" className="sh-c" /><text x="160" y="127" textAnchor="middle" className="sh-ct">C</text>
              <path d="M 160 160 A 40 40 0 0 0 128 150" className="sh-arc" /><text x="160" y="205" textAnchor="middle" className="sh-ang">120°</text>
            </g>
          )}
          {h === "sp" && (
            <g>
              <line x1="48" y1="120" x2="272" y2="120" className="sb" />
              {[[34, 120], [286, 120]].map(([x, y]) => <g key={x}><circle cx={x} cy={y} r="17" className="sh-h" /><text x={x} y={y + 6} textAnchor="middle" className="sh-t">H</text></g>)}
              <circle cx="160" cy="120" r="22" className="sh-c" /><text x="160" y="127" textAnchor="middle" className="sh-ct">C</text>
              <text x="160" y="172" textAnchor="middle" className="sh-ang">180°</text>
            </g>
          )}
        </svg>
        <div>
          <table className="og-table">
            <tbody>
              <tr><td>σ bonds around carbon</td><td><b>{s.sig}</b></td></tr>
              <tr><td>Hybridisation</td><td><b>{h}</b></td></tr>
              <tr><td>Shape</td><td><b>{s.shape}</b></td></tr>
              <tr><td>Bond angle</td><td><b>{s.angle}</b></td></tr>
              <tr><td>Found with</td><td>{s.bond}</td></tr>
              <tr><td>Example</td><td>{s.ex}</td></tr>
            </tbody>
          </table>
          <p style={{ marginTop: 12, color: "var(--mut)", fontSize: 20 }}>{s.cap}</p>
        </div>
      </div>
    </div>
  );
}

/* ============ Tap each carbon ============ */
const HYB_SET = [
  { id: "propene", label: "CH₃–CH=CH₂", mol: MOL.propene },
  { id: "propyne", label: "CH₃–C≡CH", mol: MOL.propyne },
  { id: "ethanal", label: "CH₃–CHO", mol: MOL.ethanal },
  { id: "nitrile", label: "CH₃–C≡N", mol: MOL.ethanenitrile },
  { id: "propanone", label: "CH₃–CO–CH₃", mol: MOL.propanone },
];
const CYCLE = [undefined, "sp³", "sp²", "sp"];
export function HybridTap() {
  const { award } = useOrg();
  const [k, setK] = useState(0);
  const [guess, setGuess] = useState({});
  const [checked, setChecked] = useState(false);
  const item = HYB_SET[k];
  const carbons = item.mol.atoms.map((a, i) => (a.el === "C" ? i : -1)).filter((i) => i >= 0);
  const allOk = checked && carbons.every((i) => guess[i] === hybridOf(item.mol, i));

  const tap = (i) => {
    if (checked) return;
    const cur = CYCLE.indexOf(guess[i]);
    setGuess({ ...guess, [i]: CYCLE[(cur + 1) % CYCLE.length] });
  };
  const marks = {};
  carbons.forEach((i) => {
    const g = guess[i];
    if (g) {
      const ok = checked ? g === hybridOf(item.mol, i) : null;
      marks[i] = { text: g, color: ok === null ? "var(--amber)" : ok ? "var(--lime)" : "var(--coral)" };
    }
  });
  const check = () => {
    setChecked(true);
    if (carbons.every((i) => guess[i] === hybridOf(item.mol, i))) award(`s1.hyb.${item.id}`, 4);
  };
  const go = (d) => { setK((k + d + HYB_SET.length) % HYB_SET.length); setGuess({}); setChecked(false); };
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Challenge</span><h4>Tap each carbon and name its hybridisation</h4></div>
      <p className="og-lab-sub">Tap a carbon to cycle sp³ → sp² → sp. Rule: count its σ bonds (every neighbour atom counts one, and so does every hydrogen).</p>
      <div className="og-row" style={{ justifyContent: "space-between" }}>
        <b className="og-mono" style={{ fontSize: 25 }}>{item.label}</b>
        <span style={{ color: "var(--mut)" }}>Molecule {k + 1} of {HYB_SET.length}</span>
      </div>
      <div className="og-mol-box" style={{ margin: "12px 0" }}>
        <MolSvg mol={item.mol} mode="carbons" marks={marks} onAtom={tap} maxW={380} label={item.label} />
      </div>
      {checked && (
        <div className={`og-msg ${allOk ? "ok" : "no"}`}>
          {allOk ? <b>All correct!</b> : <b>Look again:</b>}
          <ul style={{ margin: "8px 0 0", paddingLeft: 22 }}>
            {carbons.map((i, n) => (
              <li key={i}>Carbon {n + 1}: {sigmaCount(item.mol, i)} σ bonds ({item.mol.bonds.filter((b) => b.a === i || b.b === i).length} neighbours + {hCount(item.mol, i)} H) → <b>{hybridOf(item.mol, i)}</b></li>
            ))}
          </ul>
        </div>
      )}
      <div className="og-row" style={{ marginTop: 14 }}>
        <button className="og-btn" onClick={check} disabled={checked || !carbons.every((i) => guess[i])}>Check my answers</button>
        <button className="og-btn ghost" onClick={() => { setGuess({}); setChecked(false); }}>Clear</button>
        <button className="og-btn ghost" onClick={() => go(1)}>Next molecule →</button>
      </div>
    </div>
  );
}
