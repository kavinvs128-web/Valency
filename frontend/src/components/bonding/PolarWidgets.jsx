import { useState } from "react";
import { Slider, Readout } from "../gaseous/LawWidgets.jsx";
import { Chips } from "../hydrogen/shared.jsx";
import { EN, HX } from "../../data/bondingData.js";
import { enDiff, bondKind, DEBYE_PER_E_PM, DIPOLE_MOLS, bondDipoles, netDipole, project } from "./model.js";

const ATOMS = ["H", "Li", "Na", "K", "C", "N", "O", "F", "Cl", "Br", "I", "S", "P"];

function Arrow({ x1, y1, x2, y2, cls }) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const h = 9;
  return (
    <g className={cls}>
      <line x1={x1} y1={y1} x2={x2 - Math.cos(a) * h * 0.6} y2={y2 - Math.sin(a) * h * 0.6} />
      <path d={`M${x2} ${y2}L${x2 - Math.cos(a - 0.45) * h} ${y2 - Math.sin(a - 0.45) * h}L${x2 - Math.cos(a + 0.45) * h} ${y2 - Math.sin(a + 0.45) * h}z`} />
    </g>
  );
}

/* ---------- electronegativity tug-of-war ---------- */

export function PolarityLab() {
  const [A, setA] = useState("H");
  const [B, setB] = useState("Cl");
  const d = enDiff(A, B);
  const kind = bondKind(d);
  const toB = EN[B] - EN[A]; // positive: B pulls harder
  const shift = Math.max(-62, Math.min(62, toB * 34));
  const same = d < 0.05;
  const lowSym = EN[A] <= EN[B] ? A : B;
  const highSym = EN[A] <= EN[B] ? B : A;
  const ionic = kind.id === "ion";
  const posX = EN[A] <= EN[B] ? 110 : 250;
  const negX = EN[A] <= EN[B] ? 250 : 110;
  return (
    <div className="pc-panel">
      <div className="cb-pick-row">
        <label>First atom
          <select className="cb-select" value={A} onChange={(e) => setA(e.target.value)}>{ATOMS.map((s) => <option key={s}>{s}</option>)}</select>
        </label>
        <span className="cb-pick-dash">–</span>
        <label>Second atom
          <select className="cb-select" value={B} onChange={(e) => setB(e.target.value)}>{ATOMS.map((s) => <option key={s}>{s}</option>)}</select>
        </label>
      </div>
      <svg viewBox="0 0 360 200" className="cb-polar-svg" role="img" aria-label={`${A}–${B} bond: ${kind.label}`}>
        <defs>
          <radialGradient id="cbCloud"><stop offset="0%" stopColor="#fb923c" stopOpacity=".55" /><stop offset="100%" stopColor="#fb923c" stopOpacity="0" /></radialGradient>
        </defs>
        <ellipse cx={180 + (ionic ? (toB > 0 ? 70 : -70) : shift)} cy="90" rx="96" ry="44" fill="url(#cbCloud)" />
        <circle cx="110" cy="90" r="36" className="cb-shell" />
        <circle cx="250" cy="90" r="36" className="cb-shell b" />
        <text x="110" y="96" textAnchor="middle" className="cb-sym big">{A}</text>
        <text x="250" y="96" textAnchor="middle" className="cb-sym big">{B}</text>
        {!same && (
          <g>
            <text x={posX} y="42" textAnchor="middle" className="cb-delta pos">{ionic ? "+" : "δ+"}</text>
            <text x={negX} y="42" textAnchor="middle" className="cb-delta neg">{ionic ? "−" : "δ−"}</text>
            <line x1={posX} x2={negX} y1="158" y2="158" className="cb-dip-arrow" markerEnd="url(#cbHead)" />
            <line x1={posX} x2={posX} y1="150" y2="166" className="cb-dip-arrow" />
            <defs><marker id="cbHead" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#fb923c" /></marker></defs>
          </g>
        )}
        <text x="180" y="190" textAnchor="middle" className="cb-hero-note">{same ? "equal sharing" : `electrons pulled towards ${highSym}`}</text>
      </svg>
      <Readout items={[[`EN of ${A}`, String(EN[A]), "#22d3ee"], [`EN of ${B}`, String(EN[B]), "#a78bfa"], ["ΔEN", d.toFixed(2), "#fb923c"], ["Bond type", kind.label, "#4ade80"]]} />
      <div className="pc-callout"><p>{same ? "Two identical atoms (or equal pull): the pair is shared equally. A non-polar covalent bond." : `${highSym} is more electronegative than ${lowSym}, so the shared pair sits closer to ${highSym}. ${ionic ? "The difference is so large that the electron is almost completely transferred." : "Partial charges δ+ and δ− appear, and the bond has a dipole moment."}`}</p></div>
      <p className="pc-note">Pauling electronegativities. The ΔEN cut-offs here (below 0.4 non-polar, 0.4–1.7 polar, above 1.7 largely ionic) are a rule of thumb (extra), not sharp limits.</p>
    </div>
  );
}

/* ---------- dipole moment ---------- */

export function DipoleLab() {
  const [id, setId] = useState("HCl");
  const h = HX.find((x) => x.f === id);
  const q = h.mu / (DEBYE_PER_E_PM * h.r);
  const dEN = enDiff("H", id.slice(1));
  return (
    <div className="pc-panel">
      <Chips items={HX.map((x) => ({ id: x.f, label: x.f }))} value={id} onChange={setId} />
      <div className="hy-eqline">μ = q × r  →  q = μ ÷ r = {h.mu} D ÷ {h.r} pm ≈ <b>{q.toFixed(2)} e</b></div>
      <div className="cb-ionic-meter">
        <span className="cb-ionic-label">Charge shifted: {(q * 100).toFixed(0)} % of a full electron</span>
        <span className="cb-bar-track tall"><span className="cb-bar-fill" style={{ width: `${Math.min(100, q * 100)}%`, background: "linear-gradient(90deg,#22d3ee,#fb923c)" }} /></span>
      </div>
      <Readout items={[["Dipole moment μ", `${h.mu} D`, "#fb923c"], ["Bond length r", `${h.r} pm`, "#22d3ee"], ["ΔEN", dEN.toFixed(2), "#a78bfa"]]} />
      <div className="pc-callout"><p>Down the group from HF to HI the electronegativity difference falls, so the charge separation and the dipole moment fall too, even though the bond gets longer. 1 debye = 3.336 × 10⁻³⁰ C m.</p></div>
      <p className="pc-note">Measured dipole moments are typical data-table values; the “charge shifted” figure is calculated from μ = q × r (extra).</p>
    </div>
  );
}

/* ---------- do the dipoles cancel? ---------- */

export function DipoleCancel() {
  const [id, setId] = useState("co2");
  const [rot, setRot] = useState(25);
  const m = DIPOLE_MOLS.find((x) => x.id === id);
  const bonds = bondDipoles(m);
  const net = netDipole(m);
  const netLen = Math.hypot(...net);
  const polar = netLen > 0.08;
  const S = 86; // pixels per unit bond length
  const cx = 134, cy = 108;
  const pts = bonds.map((b) => ({ ...b, p: project(b.dir, rot) })).sort((a, b) => a.p.z - b.p.z);
  const netP = project(net, rot);
  return (
    <div className="pc-panel">
      <Chips items={DIPOLE_MOLS.map((x) => ({ id: x.id, label: x.f }))} value={id} onChange={setId} />
      <svg viewBox="0 0 360 220" className="cb-dipoles" role="img" aria-label={`${m.f}: ${polar ? "bond dipoles add up to a net dipole" : "bond dipoles cancel"}`}>
        {pts.map((b, k) => {
          const ox = cx + b.p.x * S, oy = cy + b.p.y * S;
          return (
            <g key={k}>
              <line x1={cx} y1={cy} x2={ox} y2={oy} className="cb-bond" />
              <circle cx={ox} cy={oy} r="13" className="cb-atom" />
              <text x={ox} y={oy + 4} textAnchor="middle" className="cb-sym small">{b.outer}</text>
            </g>
          );
        })}
        <circle cx={cx} cy={cy} r="15" className="cb-atom hl" />
        <text x={cx} y={cy + 5} textAnchor="middle" className="cb-sym">{m.c}</text>
        {pts.map((b, k) => {
          const dx = b.p.x * S, dy = b.p.y * S;
          const len = Math.hypot(dx, dy) || 1;
          const t1 = b.sign > 0 ? 0.3 : 0.88, t2 = b.sign > 0 ? 0.88 : 0.3;
          const s = 0.55 + Math.min(0.45, b.mag * 0.3);
          const mid = (t1 + t2) / 2;
          const a1 = mid + ((t1 - mid) * s), a2 = mid + ((t2 - mid) * s);
          const nx = (-dy / len) * 9, ny = (dx / len) * 9;
          return <Arrow key={`a${k}`} cls="cb-bd" x1={cx + dx * a1 + nx} y1={cy + dy * a1 + ny} x2={cx + dx * a2 + nx} y2={cy + dy * a2 + ny} />;
        })}
        <line x1="268" x2="268" y1="30" y2="190" className="cb-divider" />
        <text x="314" y="40" textAnchor="middle" className="cb-hero-note">Net dipole</text>
        {polar
          ? <Arrow cls="cb-net" x1={314 - netP.x * 22} y1={118 - netP.y * 22} x2={314 + netP.x * 22} y2={118 + netP.y * 22} />
          : <g><circle cx="314" cy="118" r="20" className="cb-zero" /><text x="314" y="125" textAnchor="middle" className="cb-sym big">0</text></g>}
      </svg>
      <Slider label="Rotate the molecule" value={rot} min={0} max={360} step={5} unit="°" tone="#a78bfa" onChange={setRot} />
      <div className={`pc-callout al-pop ${polar ? "" : "purple"}`} key={id}>
        <div className="pc-callout-label">{m.shape} — {polar ? "polar molecule" : "non-polar molecule"}</div>
        <p><b>{m.f}:</b> {polar
          ? "The bond dipoles do not cancel, so the molecule has a net dipole moment and a positive and a negative end."
          : "The polar bonds are arranged symmetrically, so the bond dipoles add up to zero. The molecule is non-polar overall."}</p>
      </div>
      <p className="pc-note">Arrows point towards the more electronegative atom; their length reflects ΔEN (Pauling values).</p>
    </div>
  );
}
