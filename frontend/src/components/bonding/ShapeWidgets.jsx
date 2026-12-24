import { useState } from "react";
import { Slider, Readout } from "../gaseous/LawWidgets.jsx";
import { Chips } from "../hydrogen/shared.jsx";
import { SHAPES, DOMAIN_NAMES, SHAPE_QS, SIGPI, HYBRIDS } from "../../data/bondingData.js";
import { domainLayout, project, OVERLAPS, orbitalLobes, overlapFraction } from "./model.js";

/* ---------- a rotatable 3D electron-domain picture ---------- */

export function ShapeView({ bp, lp, rot, hideLp = false, outer = "X", centre = "A" }) {
  const S = 84;
  const cx = 150, cy = 124;
  const layout = domainLayout(bp, lp).map((d) => ({ ...d, p: project(d.v, rot) }));
  const items = [...layout.map((d) => ({ ...d, z: d.p.z })), { centre: true, z: 0 }].sort((a, b) => a.z - b.z);
  return (
    <svg viewBox="30 24 240 200" className="cb-shape-svg" role="img" aria-label={`${bp} bond pairs and ${lp} lone pairs around a central atom, rotated ${rot} degrees`}>
      {items.map((d, k) => {
        if (d.centre) {
          return (
            <g key={k}>
              <circle cx={cx} cy={cy} r="17" className="cb-atom hl" />
              <text x={cx} y={cy + 5} textAnchor="middle" className="cb-sym">{centre}</text>
            </g>
          );
        }
        const x = cx + d.p.x * S, y = cy + d.p.y * S;
        if (d.lone) {
          if (hideLp) return null;
          const lx = cx + d.p.x * S * 0.7, ly = cy + d.p.y * S * 0.7;
          return (
            <g key={k} opacity={0.5 + d.z * 0.2}>
              <ellipse cx={lx} cy={ly} rx="21" ry="25" className="cb-lobe" />
              <circle cx={lx - 4} cy={ly} r="2.8" className="cb-lobe-dot" />
              <circle cx={lx + 4} cy={ly} r="2.8" className="cb-lobe-dot" />
            </g>
          );
        }
        const r = 12 + d.z * 2.4;
        return (
          <g key={k}>
            <line x1={cx} y1={cy} x2={x} y2={y} className="cb-bond" strokeWidth={3 + d.z * 0.8} />
            <circle cx={x} cy={y} r={r} className="cb-atom out" />
            <text x={x} y={y + 4} textAnchor="middle" className="cb-sym small">{outer}</text>
          </g>
        );
      })}
    </svg>
  );
}

/* ---------- VSEPR explorer ---------- */

export function VseprLab() {
  const [id, setId] = useState("CH4");
  const [rot, setRot] = useState(30);
  const m = SHAPES.find((x) => x.id === id);
  const n = m.bp + m.lp;
  const base = SHAPES.filter((x) => !x.note).map((x) => ({ id: x.id, label: x.f }));
  const extra = SHAPES.filter((x) => x.note).map((x) => ({ id: x.id, label: x.f }));
  return (
    <div className="pc-panel">
      <div className="cb-chip-label">From your notes</div>
      <Chips items={base} value={id} onChange={setId} />
      <div className="cb-chip-label">Extra</div>
      <Chips items={extra} value={id} onChange={setId} tone="o" />
      <ShapeView bp={m.bp} lp={m.lp} rot={rot} />
      <Slider label="Rotate it" value={rot} min={0} max={360} step={5} unit="°" tone="#a78bfa" onChange={setRot} />
      <Readout items={[["Bond pairs", String(m.bp), "#22d3ee"], ["Lone pairs", String(m.lp), "#fb923c"], ["Electron domains", String(n), "#facc15"], ["Domain geometry", DOMAIN_NAMES[n], "#4ade80"]]} />
      <div className="cb-shape-name al-pop" key={id}>
        <b>{m.f}: {m.shape}</b><span>Bond angle {m.angle} · hybridisation {m.hyb}</span>
      </div>
      {m.lp > 0
        ? <div className="pc-callout"><p>The <b>{n}</b> electron pairs point to the corners of a {DOMAIN_NAMES[n].toLowerCase()} arrangement, but only the <b>atoms</b> are named in the molecular shape. Lone pairs (the orange lobes) take more room than bond pairs, so the bond angles close up: LP–LP &gt; LP–BP &gt; BP–BP.</p></div>
        : <div className="pc-callout"><p>No lone pairs, so the molecular shape and the electron-domain geometry are the same: {DOMAIN_NAMES[n].toLowerCase()}.</p></div>}
      {id === "PCl5" && <div className="pc-callout purple"><p>In a trigonal bipyramid there are two kinds of position: <b>axial</b> (90° to three neighbours) and <b>equatorial</b> (120°). Lone pairs go in the equatorial positions, where they have fewer 90° repulsions (see SF₄, ClF₃ and XeF₂ above).</p></div>}
    </div>
  );
}

/* ---------- name the shape ---------- */

export function ShapeGame() {
  const [i, setI] = useState(0);
  const [pick, setPick] = useState(null);
  const [score, setScore] = useState(0);
  const done = i >= SHAPE_QS.length;
  const q = SHAPE_QS[i];
  const choose = (o) => { if (pick !== null) return; setPick(o); if (o === q.ans) setScore((s) => s + 1); };
  return (
    <div className="pc-panel td-sort">
      <div className="gs-score"><span>🎮 Name the shape</span><span className="law">{done ? "Finished" : `${i + 1} of ${SHAPE_QS.length}`}</span><span>✅ {score}</span></div>
      {!done ? (
        <>
          <div className="td-sort-card" key={i}>{q.f}<small className="cb-q-sub">{q.bp} bond pairs · {q.lp} lone pair{q.lp === 1 ? "" : "s"}</small></div>
          <div className="td-sort-opts">
            {q.opts.map((o) => (
              <button key={o} className={`td-sort-btn${pick !== null && o === q.ans ? " right" : ""}${pick === o && o !== q.ans ? " wrong" : ""}`} style={{ "--c": "#22d3ee" }} disabled={pick !== null} onClick={() => choose(o)}>{o}</button>
            ))}
          </div>
          {pick !== null && (
            <div className="gs-predict-fb al-pop">
              <b>{pick === q.ans ? "Correct!" : "Not quite."}</b> {q.why}
              <div style={{ marginTop: 12 }}><button className="pc-btn" onClick={() => { setI((n) => n + 1); setPick(null); }}>{i + 1 < SHAPE_QS.length ? "Next" : "See my score"}</button></div>
            </div>
          )}
        </>
      ) : (
        <div className="td-sort-end al-pop">
          <div className="td-sort-score">{score} / {SHAPE_QS.length}</div>
          <p>{score >= 7 ? "Excellent: you count the domains first." : "Count the electron domains first, then ask how many are lone pairs."}</p>
          <button className="pc-btn" onClick={() => { setI(0); setPick(null); setScore(0); }}>Play again</button>
        </div>
      )}
    </div>
  );
}

/* ---------- orbital overlap ---------- */

export function OverlapLab() {
  const [id, setId] = useState("ss");
  const [d, setD] = useState(120);
  const def = OVERLAPS.find((o) => o.id === id);
  const A = orbitalLobes(def.a, -d / 2);
  const B = orbitalLobes(def.b, d / 2);
  const pct = Math.round(overlapFraction(def, d) * 100);
  const status = d < def.dOpt * 0.45 ? "Too close: the two nuclei repel each other." : pct < 4 ? "No real overlap: no bond." : pct < 25 ? "Weak overlap: a weak bond." : pct < 45 ? "Good overlap: a stable bond." : "Very large overlap: strong, but the nuclei are getting close.";
  const col = (sign) => (sign > 0 ? "#22d3ee" : "#fb923c");
  return (
    <div className="pc-panel">
      <Chips items={OVERLAPS.map((o) => ({ id: o.id, label: o.label }))} value={id} onChange={(v) => { setId(v); setD(130); }} />
      <svg viewBox="-190 -75 380 150" className="cb-overlap-svg" role="img" aria-label={`${def.label}: orbitals ${d} units apart, ${pct} percent overlap`}>
        <defs>
          {B.map((l, k) => <clipPath key={k} id={`cbclipB${k}`}><ellipse cx={l.cx} cy={l.cy} rx={l.rx} ry={l.ry} /></clipPath>)}
        </defs>
        <line x1="-185" x2="185" y1="0" y2="0" className="cb-axis" />
        {A.map((l, k) => <ellipse key={`a${k}`} cx={l.cx} cy={l.cy} rx={l.rx} ry={l.ry} fill={col(l.sign)} fillOpacity=".38" stroke={col(l.sign)} strokeWidth="2" />)}
        {B.map((l, k) => <ellipse key={`b${k}`} cx={l.cx} cy={l.cy} rx={l.rx} ry={l.ry} fill={col(l.sign)} fillOpacity=".38" stroke={col(l.sign)} strokeWidth="2" />)}
        {A.flatMap((la, i) => B.map((lb, j) => (la.sign === lb.sign
          ? <ellipse key={`o${i}${j}`} cx={la.cx} cy={la.cy} rx={la.rx} ry={la.ry} clipPath={`url(#cbclipB${j})`} className="cb-overlap-zone" />
          : null)))}
        <circle cx={-d / 2} cy="0" r="4.5" className="cb-nuc" />
        <circle cx={d / 2} cy="0" r="4.5" className="cb-nuc b" />
        <text x="-185" y="-60" className="cb-hero-note">internuclear axis ➜</text>
      </svg>
      <Slider label="Distance between the nuclei" value={d} min={0} max={140} unit="" tone="#22d3ee" onChange={setD} />
      <div className="pc-row"><button className="pc-btn ghost" onClick={() => setD(def.dOpt)}>Snap to the best distance</button></div>
      <Readout items={[["Overlap", `${pct} %`, "#facc15"], ["Bond type", def.kind === "σ" ? "σ (head-on)" : "π (sideways)", "#a78bfa"]]} />
      <div className="pc-callout al-pop" key={`${id}-${status}`}><div className="pc-callout-label">{status}</div><p>{def.ex} {def.kind === "π" ? "The yellow regions lie above and below the axis." : "The yellow region lies on the internuclear axis."} Greater effective overlap generally gives a stronger bond.</p></div>
      <p className="pc-note">Blue and orange lobes show the two signs (phases) of each orbital; only lobes of the same sign add up to a bond. Sizes are schematic.</p>
    </div>
  );
}

/* ---------- count sigma and pi bonds ---------- */

const Stepper = ({ label, value, onChange, tone }) => (
  <div className="cb-stepper" style={{ "--c": tone }}>
    <span>{label}</span>
    <button onClick={() => onChange(Math.max(0, value - 1))} aria-label={`Decrease ${label}`}>−</button>
    <b>{value}</b>
    <button onClick={() => onChange(Math.min(9, value + 1))} aria-label={`Increase ${label}`}>+</button>
  </div>
);

export function SigmaPiCounter() {
  const [id, setId] = useState("c2h4");
  const [sig, setSig] = useState(0);
  const [pi, setPi] = useState(0);
  const [checked, setChecked] = useState(false);
  const m = SIGPI.find((x) => x.id === id);
  const ok = checked && sig === m.sigma && pi === m.pi;
  const choose = (v) => { setId(v); setSig(0); setPi(0); setChecked(false); };
  return (
    <div className="pc-panel">
      <Chips items={SIGPI.map((x) => ({ id: x.id, label: x.f.split(" ")[0] + (x.f.includes("(") ? " " + x.f.match(/\((.*)\)/)[1] : "") }))} value={id} onChange={choose} />
      <div className="cb-sp-target">How many σ and π bonds are there in <b>{m.f}</b>?</div>
      <div className="cb-sp-row">
        <Stepper label="σ bonds" value={sig} onChange={(v) => { setSig(v); setChecked(false); }} tone="#22d3ee" />
        <Stepper label="π bonds" value={pi} onChange={(v) => { setPi(v); setChecked(false); }} tone="#fb923c" />
        <button className="pc-btn" onClick={() => setChecked(true)}>Check</button>
      </div>
      {checked && (
        <div className={`pc-callout al-pop ${ok ? "" : "purple"}`}>
          <div className="pc-callout-label">{ok ? "Correct!" : "Not quite. Count each bond: the first one is always sigma."}</div>
          <div className="cb-bondlist">
            {m.bonds.map(([name, o], k) => <span key={k} className="cb-bondchip">{name}: 1σ{o > 1 ? ` + ${o - 1}π` : ""}</span>)}
          </div>
          <p>Total: <b>{m.sigma} σ</b> and <b>{m.pi} π</b>. Rule: single = 1σ, double = 1σ + 1π, triple = 1σ + 2π.</p>
        </div>
      )}
    </div>
  );
}

/* ---------- hybridisation ---------- */

const ORB_COL = { s: "#22d3ee", p: "#fb923c", d: "#a78bfa" };
const HYB_SHAPE = { sp: [2, 0], sp2: [3, 0], sp3: [4, 0], dsp2: [4, 2], sp3d: [5, 0], sp3d2: [6, 0] };

export function HybridLab() {
  const [id, setId] = useState("sp3");
  const [mixed, setMixed] = useState(false);
  const [rot, setRot] = useState(30);
  const h = HYBRIDS.find((x) => x.id === id);
  const [bp, lp] = HYB_SHAPE[id];
  return (
    <div className="pc-panel">
      <Chips items={HYBRIDS.map((x) => ({ id: x.id, label: x.name }))} value={id} onChange={(v) => { setId(v); setMixed(false); }} />
      <div className="cb-mix">
        <div className="cb-mix-col">
          <span className="cb-mix-lbl">Atomic orbitals</span>
          <div className="cb-orbs">
            {h.mix.map((o, k) => <span key={k} className={`cb-orb${mixed ? " gone" : ""}`} style={{ "--c": ORB_COL[o] }}>{o}</span>)}
          </div>
        </div>
        <div className="cb-mix-arrow">{mixed ? "✓" : "➜"}</div>
        <div className="cb-mix-col">
          <span className="cb-mix-lbl">{mixed ? `${h.n} equal ${h.name} hybrids` : "?"}</span>
          <div className="cb-orbs">
            {Array.from({ length: mixed ? h.n : 0 }, (_, k) => <span key={k} className="cb-orb hyb al-pop">{h.name}</span>)}
            {!mixed && <span className="cb-orb ghost">?</span>}
          </div>
        </div>
      </div>
      <div className="pc-row" style={{ justifyContent: "center" }}><button className="pc-btn" onClick={() => setMixed((m) => !m)}>{mixed ? "Un-mix" : "Mix the orbitals"}</button></div>
      <ShapeView bp={bp} lp={lp} rot={rot} hideLp={id === "dsp2"} />
      <Slider label="Rotate it" value={rot} min={0} max={360} step={5} unit="°" tone="#a78bfa" onChange={setRot} />
      <Readout items={[["Orbitals mixed", h.mix.join(" + "), "#22d3ee"], ["Hybrid orbitals", String(h.n), "#fb923c"], ["Geometry", h.geometry, "#4ade80"], ["Angle", h.angle, "#facc15"], ["Examples", h.ex, "#a78bfa"]]} />
      <div className="pc-callout"><p>The number of hybrid orbitals equals the number of atomic orbitals mixed. Hybrid orbitals normally form <b>σ bonds</b> by head-on overlap; any unhybridised p orbitals overlap sideways to give <b>π bonds</b>.</p></div>
      <p className="pc-note">Hybridisation is a model used to describe geometry. It is not a literal physical mixing process in an isolated atom.</p>
    </div>
  );
}

/* ---------- ethane, ethene, ethyne ---------- */

const CARB = {
  ethane: { name: "Ethane C₂H₆", hyb: "sp³", sigma: 7, pi: 0, angle: "109.5°", o: 1, hs: [[88, 52], [88, 148], [66, 100], [272, 52], [272, 148], [294, 100]] },
  ethene: { name: "Ethene C₂H₄", hyb: "sp²", sigma: 5, pi: 1, angle: "120°", o: 2, hs: [[92, 52], [92, 148], [268, 52], [268, 148]] },
  ethyne: { name: "Ethyne C₂H₂", hyb: "sp", sigma: 3, pi: 2, angle: "180°", o: 3, hs: [[56, 100], [304, 100]] },
};

export function CarbonLab() {
  const [id, setId] = useState("ethene");
  const [cloud, setCloud] = useState(true);
  const c = CARB[id];
  return (
    <div className="pc-panel">
      <Chips items={[{ id: "ethane", label: "Ethane" }, { id: "ethene", label: "Ethene" }, { id: "ethyne", label: "Ethyne" }]} value={id} onChange={setId} />
      <svg viewBox="0 0 360 200" className="cb-carbon-svg" role="img" aria-label={`${c.name}: each carbon is ${c.hyb} hybridised`}>
        {cloud && c.pi >= 1 && (
          <g>
            <ellipse cx="180" cy="64" rx="56" ry="16" className="cb-pi" />
            <ellipse cx="180" cy="136" rx="56" ry="16" className="cb-pi" />
            {c.pi === 2 && <rect x="124" y="82" width="112" height="36" rx="18" className="cb-pi dashed" />}
          </g>
        )}
        {c.hs.map(([x, y], k) => {
          const left = x < 180;
          return <line key={`l${k}`} x1={left ? 130 : 230} y1="100" x2={x} y2={y} className="cb-bond" />;
        })}
        {(() => {
          const offs = c.o === 1 ? [0] : c.o === 2 ? [-4, 4] : [-7, 0, 7];
          return offs.map((o, k) => <line key={k} x1="144" x2="216" y1={100 + o} y2={100 + o} className="cb-bond" />);
        })()}
        <circle cx="130" cy="100" r="16" className="cb-atom hl" /><text x="130" y="105" textAnchor="middle" className="cb-sym">C</text>
        <circle cx="230" cy="100" r="16" className="cb-atom hl" /><text x="230" y="105" textAnchor="middle" className="cb-sym">C</text>
        {c.hs.map(([x, y], k) => <g key={`h${k}`}><circle cx={x} cy={y} r="11" className="cb-atom out" /><text x={x} y={y + 4} textAnchor="middle" className="cb-sym small">H</text></g>)}
      </svg>
      {c.pi >= 1 && <div className="pc-row" style={{ justifyContent: "center" }}><button className={`pc-chipbtn${cloud ? " active" : ""}`} onClick={() => setCloud((v) => !v)}>{cloud ? "Hide" : "Show"} the π cloud</button></div>}
      <Readout items={[["Hybridisation", `${c.hyb} on each carbon`, "#22d3ee"], ["H–C–H / bond angle", c.angle, "#facc15"], ["σ bonds", String(c.sigma), "#4ade80"], ["π bonds", String(c.pi), "#fb923c"]]} />
      <div className="pc-callout"><p>{id === "ethane" ? "Each carbon uses four sp³ hybrids for four σ bonds. No π bond: all bonds are single." : id === "ethene" ? "Each carbon uses three sp² hybrids for σ bonds, and its leftover p orbital overlaps sideways with its neighbour's to form the π bond above and below the molecular plane." : "Each carbon uses two sp hybrids for σ bonds and keeps two p orbitals. They overlap sideways in two perpendicular directions, so C≡C has one σ and two π bonds."}</p></div>
    </div>
  );
}
