import { useId } from "react";

/* Atom colours, close to the usual model-kit colours. */
const TONE = {
  C: ["#cbd5e1", "#475569"], H: ["#ffffff", "#cbd5e1"], F: ["#99f6e4", "#0f766e"], Cl: ["#86efac", "#15803d"],
  Br: ["#fdba74", "#9a3412"], I: ["#d8b4fe", "#6b21a8"], O: ["#fda4af", "#be123c"], N: ["#93c5fd", "#1d4ed8"],
  Mg: ["#fde68a", "#a16207"], Ag: ["#f1f5f9", "#64748b"], Na: ["#c4b5fd", "#5b21b6"],
};

export function Defs({ id }) {
  return (
    <defs>
      {Object.entries(TONE).map(([el, [a, b]]) => (
        <radialGradient key={el} id={`${id}${el}`} cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor={a} />
          <stop offset="100%" stopColor={b} />
        </radialGradient>
      ))}
    </defs>
  );
}

/* a shaded ball with a label, for use inside any <svg> that has <Defs id> */
export function Ball({ id, x, y, e = "C", t = e, r, className = "", style }) {
  const rad = r ?? (e === "H" ? 14 : t === "" ? 7 : 23);
  return (
    <g className={`hx-ball ${className}`} style={{ transform: `translate(${x}px, ${y}px)`, ...style }}>
      <circle r={rad} fill={`url(#${id}${TONE[e] ? e : "C"})`} />
      {t !== "" && <text y="5" textAnchor="middle" className={`hx-bt${t.length > 2 ? " long" : ""}${e === "H" ? " dark" : ""}`}>{t}</text>}
    </g>
  );
}

/* a ball-and-stick drawing of a { atoms, bonds } molecule */
export function Mol({ mol, maxW = 340, label = "molecule", glow = [] }) {
  const id = useId().replace(/:/g, "");
  const xs = mol.atoms.map((a) => a.x), ys = mol.atoms.map((a) => a.y), pad = 36;
  const x0 = Math.min(...xs) - pad, y0 = Math.min(...ys) - pad;
  const w = Math.max(...xs) - x0 + pad, h = Math.max(...ys) - y0 + pad;
  return (
    <svg className="hx-mol" viewBox={`${x0} ${y0} ${w} ${h}`} style={{ maxWidth: Math.min(maxW, w * 1.25) }} role="img" aria-label={label}>
      <Defs id={id} />
      {mol.bonds.map(([a, b, order], k) => {
        const A = mol.atoms[a], B = mol.atoms[b];
        const len = Math.hypot(B.x - A.x, B.y - A.y) || 1, px = -(B.y - A.y) / len, py = (B.x - A.x) / len;
        const off = order === 1 ? [0] : order === 2 ? [-4.5, 4.5] : [-7, 0, 7];
        return off.map((d) => <line key={`${k}${d}`} x1={A.x + px * d} y1={A.y + py * d} x2={B.x + px * d} y2={B.y + py * d} className="hx-bond" />);
      })}
      {glow.map((i) => <circle key={`g${i}`} cx={mol.atoms[i].x} cy={mol.atoms[i].y} r="32" className="hx-glow" />)}
      {mol.atoms.map((a, i) => <Ball key={i} id={id} x={a.x} y={a.y} e={a.e} t={a.t ?? a.e} />)}
    </svg>
  );
}

export function Lab({ tag, title, sub, children }) {
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">{tag}</span><h4>{title}</h4></div>
      {sub && <p className="og-lab-sub">{sub}</p>}
      {children}
    </div>
  );
}
