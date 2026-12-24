import { layoutSpec, sub } from "./chem.js";
import { fmt, hCount } from "./mols.js";

// Draws a molecule graph (see mols.js) as an SVG skeletal structure.
//   mode: "skeletal" (carbons are bare vertices) | "carbons" (draw the letter C) | "condensed" (CH3, CH2 ...)
export function MolSvg({
  mol, mode = "skeletal", hl = [], hlColor = "var(--lime)", marks = {}, selected = [], onAtom,
  pad = 28, maxW, className = "", flat = false, label,
}) {
  if (!mol) return null;
  const xs = mol.atoms.map((a) => a.x), ys = mol.atoms.map((a) => a.y);
  const minX = Math.min(...xs) - pad, maxX = Math.max(...xs) + pad;
  const minY = Math.min(...ys) - pad - (Object.keys(marks).length ? 10 : 0), maxY = Math.max(...ys) + pad;
  const w = maxX - minX, h = maxY - minY;

  const textOf = (i) => {
    const a = mol.atoms[i];
    if (a.label) return fmt(a.label);
    if (mode === "condensed" && a.el === "C") {
      const n = hCount(mol, i);
      return "C" + (n ? "H" + (n > 1 ? sub(n) : "") : "");
    }
    if (mode === "carbons" && a.el === "C") return "C";
    return null;
  };
  const gap = (i) => {
    const t = textOf(i);
    if (!t) return 0;
    return t.length > 2 ? 17 : t.length > 1 ? 14 : 10;
  };

  const lines = [];
  mol.bonds.forEach((b, k) => {
    const A = mol.atoms[b.a], B = mol.atoms[b.b];
    const dx = B.x - A.x, dy = B.y - A.y;
    const L = Math.hypot(dx, dy) || 1;
    const ux = dx / L, uy = dy / L, px = -uy, py = ux;
    const ga = gap(b.a), gb = gap(b.b);
    const x1 = A.x + ux * ga, y1 = A.y + uy * ga, x2 = B.x - ux * gb, y2 = B.y - uy * gb;
    const seg = (ox, oy, shrink = 0, key) => (
      <line key={`${k}-${key}`} x1={x1 + ox + ux * shrink} y1={y1 + oy + uy * shrink} x2={x2 + ox - ux * shrink} y2={y2 + oy - uy * shrink} />
    );
    if (b.order === 1) lines.push(seg(0, 0, 0, "a"));
    else if (b.order === 2 && b.c) {
      const mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2;
      let sx = px, sy = py;
      if ((b.c[0] - mx) * sx + (b.c[1] - my) * sy < 0) { sx = -sx; sy = -sy; }
      lines.push(seg(0, 0, 0, "a"), seg(sx * 7, sy * 7, 9, "b"));
    } else if (b.order === 2) lines.push(seg(px * 3.6, py * 3.6, 0, "a"), seg(-px * 3.6, -py * 3.6, 0, "b"));
    else lines.push(seg(0, 0, 0, "a"), seg(px * 5.2, py * 5.2, 0, "b"), seg(-px * 5.2, -py * 5.2, 0, "c"));
  });

  return (
    <svg
      className={`og-mol${flat ? " flat" : ""} ${className}`}
      viewBox={`${minX} ${minY} ${w} ${h}`}
      style={{ maxWidth: maxW ?? Math.max(120, Math.round(w * 1.0)) }}
      role="img"
      aria-label={label || mol.name || "molecule"}
    >
      {hl.map((i) => (
        <circle key={`h${i}`} cx={mol.atoms[i].x} cy={mol.atoms[i].y} r={19} fill={hlColor} fillOpacity="0.22" stroke={hlColor} strokeOpacity="0.9" strokeWidth="1.5" className="og-hl" />
      ))}
      {selected.map((i) => (
        <circle key={`s${i}`} cx={mol.atoms[i].x} cy={mol.atoms[i].y} r={21} fill="none" stroke="var(--amber)" strokeWidth="3" className="og-sel" />
      ))}
      <g className="og-bonds">{lines}</g>
      {mol.atoms.map((a, i) => {
        const t = textOf(i);
        return t ? (
          <text key={i} x={a.x} y={a.y + 6} textAnchor="middle" className={`og-atom el-${a.el}`}>{t}</text>
        ) : null;
      })}
      {Object.entries(marks).map(([i, m]) => (
        <text key={`m${i}`} x={mol.atoms[i].x} y={mol.atoms[i].y - 25} textAnchor="middle" className="og-mark" fill={m.color || "var(--lime)"}>{m.text}</text>
      ))}
      {onAtom && mol.atoms.map((a, i) => (a.el === "C" || a.pick ? (
        <circle key={`c${i}`} cx={a.x} cy={a.y} r={18} fill="transparent" className="og-pick" onClick={() => onAtom(i)} />
      ) : null))}
    </svg>
  );
}

// draws a chain spec (from chem.js)
export function SpecSvg({ spec, ...rest }) {
  const mol = layoutSpec(spec);
  return mol ? <MolSvg mol={mol} {...rest} /> : null;
}
