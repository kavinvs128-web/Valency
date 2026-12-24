// A small drawing of a molecule or ion: atoms, bonds (single, double, triple), lone pairs and formal charges.
const R = 15; // atom circle radius

const diff = (a, b) => Math.abs((((a - b) % 360) + 540) % 360 - 180);

function lonePairAngles(i, atoms, bonds, k) {
  const me = atoms[i];
  const used = bonds
    .filter((b) => b.a === i || b.b === i)
    .map((b) => {
      const o = atoms[b.a === i ? b.b : b.a];
      return (Math.atan2(o.y - me.y, o.x - me.x) * 180) / Math.PI;
    });
  const out = [];
  for (let n = 0; n < k; n++) {
    let best = 270;
    let bestScore = -1;
    for (let c = 0; c < 360; c += 30) {
      const score = used.length ? Math.min(...used.map((u) => diff(c, u))) : c === 270 ? 999 : 0;
      if (score > bestScore) { bestScore = score; best = c; }
    }
    out.push(best);
    used.push(best);
  }
  return out;
}

const sgn = (n) => (typeof n === "string" ? n : n > 0 ? `+${n > 1 ? n : ""}` : `−${n < -1 ? -n : ""}`);
const tone = (n) => (typeof n === "string" ? (n.startsWith("−") ? "neg" : n.startsWith("+") ? "pos" : "") : n > 0 ? "pos" : n < 0 ? "neg" : "");

/*
  atoms: [{ s, x, y }]   bonds: [{ a, b, o, dash }]   lps: lone pairs per atom   fc: formal charges (or null)
  hl: atom indices to highlight
*/
export default function Mol({ atoms, bonds, lps, fc = null, hl = [], label }) {
  return (
    <svg viewBox="0 0 300 200" className="cb-svg" role="img" aria-label={label}>
      {bonds.map((b, k) => {
        const A = atoms[b.a], B = atoms[b.b];
        const dx = B.x - A.x, dy = B.y - A.y;
        const len = Math.hypot(dx, dy);
        const ux = dx / len, uy = dy / len;
        const nx = -uy, ny = ux;
        const offs = b.partial ? [-3.5, 3.5] : b.o === 1 ? [0] : b.o === 2 ? [-3.5, 3.5] : [-6, 0, 6];
        return offs.map((off, j) => (
          <line
            key={`${k}-${j}`}
            x1={A.x + ux * (R - 1) + nx * off} y1={A.y + uy * (R - 1) + ny * off}
            x2={B.x - ux * (R - 1) + nx * off} y2={B.y - uy * (R - 1) + ny * off}
            className="cb-bond" strokeDasharray={b.dash || (b.partial && j === 1) ? "5 5" : undefined}
          />
        ));
      })}
      {atoms.map((a, i) => (
        <g key={i}>
          <circle cx={a.x} cy={a.y} r={R} className={`cb-atom${hl.includes(i) ? " hl" : ""}`} />
          <text x={a.x} y={a.y + 5} textAnchor="middle" className="cb-sym">{a.s}</text>
          {lonePairAngles(i, atoms, bonds, lps[i] || 0).map((ang, j) => {
            const t = (ang * Math.PI) / 180;
            const cx = a.x + Math.cos(t) * (R + 10), cy = a.y + Math.sin(t) * (R + 10);
            const px = -Math.sin(t) * 3.6, py = Math.cos(t) * 3.6;
            return (
              <g key={j} className="cb-lp">
                <circle cx={cx + px} cy={cy + py} r="2.6" />
                <circle cx={cx - px} cy={cy - py} r="2.6" />
              </g>
            );
          })}
          {fc && (
            <text x={a.x + R + 2} y={a.y - R + 2} className={`cb-fc ${tone(fc[i])}`}>{fc[i] === 0 ? "0" : sgn(fc[i])}</text>
          )}
        </g>
      ))}
    </svg>
  );
}
