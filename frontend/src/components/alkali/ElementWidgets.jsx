import { useState, useEffect } from "react";
import { RotateCcw, Zap } from "lucide-react";
import { ELEMENTS, TRENDS } from "../../data/alkaliData.js";
import { Chips } from "../hydrogen/shared.jsx";

const bySym = (s) => ELEMENTS.find((e) => e.sym === s);

/* ---------- a Bohr-style atom: electrons circle each shell, outer electrons can fly off ---------- */

function ShellAtom({ el, removed = 0, size = 320 }) {
  const c = 160;
  const count = el.shells.length;
  const gap = Math.min(34, 118 / Math.max(count - 1, 1));
  const color = el.g === 1 ? "#f472b6" : "#22d3ee";
  return (
    <svg viewBox="0 0 320 320" className="al-atom" style={{ maxWidth: size }} aria-label={`${el.name} atom with ${removed} outer electrons removed`}>
      <circle cx={c} cy={c} r="24" fill={color} className="al-nucleus" />
      <text x={c} y={c + 6} textAnchor="middle" fontSize="17" fontWeight="900" fill="#0b1220">{el.sym}</text>
      {el.shells.map((n, s) => {
        const r = 40 + s * gap;
        const outer = s === count - 1;
        // large shells are drawn with at most 12 dots so they stay readable
        const dots = Math.min(n, 12);
        return (
          <g key={`${el.sym}-${s}`}>
            <circle cx={c} cy={c} r={r} className={`al-shell${outer && removed >= el.shells[count - 1] ? " gone" : ""}`} />
            <g className="al-spin" style={{ animationDuration: `${7 + s * 3}s`, animationDirection: s % 2 ? "reverse" : "normal" }}>
              {Array.from({ length: dots }, (_, i) => {
                const a = (i / dots) * Math.PI * 2 - Math.PI / 2;
                const flying = outer && i < removed;
                return (
                  <circle
                    key={i}
                    cx={c + r * Math.cos(a)}
                    cy={c + r * Math.sin(a)}
                    r={outer ? 8 : 5}
                    fill={outer ? "#facc15" : "#94a3b8"}
                    className={flying ? "al-electron fly" : "al-electron"}
                    style={{ "--fx": `${Math.cos(a) * 150}px`, "--fy": `${Math.sin(a) * 150}px` }}
                  />
                );
              })}
            </g>
          </g>
        );
      })}
    </svg>
  );
}

/* ---------- hero: an atom that keeps losing its outer electrons ---------- */

const HERO_CYCLE = ["Na", "Mg", "K", "Ca", "Li", "Be"];

export function HeroShells() {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 1900);
    return () => clearInterval(id);
  }, []);
  const el = bySym(HERO_CYCLE[Math.floor(tick / 2) % HERO_CYCLE.length]);
  const ionised = tick % 2 === 1;
  const charge = el.g === 1 ? "⁺" : "²⁺";
  return (
    <div className="al-hero-visual">
      <ShellAtom el={el} removed={ionised ? el.g : 0} size={380} />
      <div className="al-hero-caption" key={tick}>
        {ionised ? <><b>{el.sym}{charge}</b> — {el.g === 1 ? "one electron lost" : "two electrons lost"}</> : <><b>{el.sym}</b> — {el.name}, Group {el.g}</>}
      </div>
    </div>
  );
}

/* ---------- where the s-block sits ---------- */

// [symbol, group, period] — enough of the table to show the shape of the s-block
const TABLE = [
  ["H", 1, 1], ["He", 18, 1],
  ...["Li", "Na", "K", "Rb", "Cs", "Fr"].map((s, i) => [s, 1, i + 2]),
  ...["Be", "Mg", "Ca", "Sr", "Ba", "Ra"].map((s, i) => [s, 2, i + 2]),
];
for (let p = 2; p <= 7; p++) {
  for (let g = 3; g <= 18; g++) {
    if ((p === 2 || p === 3) && g < 13) continue;
    TABLE.push(["", g, p]);
  }
}

export function SBlockTable() {
  const [group, setGroup] = useState("all");
  const [sym, setSym] = useState("Na");
  const el = ELEMENTS.find((e) => e.sym === sym);
  return (
    <div className="pc-panel">
      <Chips
        items={[{ id: "all", label: "Whole s-block" }, { id: "1", label: "Group 1" }, { id: "2", label: "Group 2" }]}
        value={group}
        onChange={setGroup}
      />
      <div className="al-pt-wrap">
        <div className="al-pt">
          {TABLE.map(([s, g, p], idx) => {
            const e = s && ELEMENTS.find((x) => x.sym === s);
            const lit = e && (group === "all" || String(g) === group);
            const style = { gridColumn: g, gridRow: p, "--i": p * 2 + g };
            if (!e) return <span key={idx} className="al-cell" style={style}>{s}</span>;
            return (
              <button key={idx} style={style} className={`al-cell s g${g}${lit ? " lit" : ""}${sym === s ? " sel" : ""}`} onClick={() => setSym(s)}>
                {s}
              </button>
            );
          })}
        </div>
      </div>
      <div className="pc-loc-detail" key={sym}>
        <b>{el.name} ({el.sym}), Z = {el.z}</b> — Group {el.g}, Period {el.period}. Configuration <span className="pc-mono">{el.config}</span>, commonly forms {el.sym}{el.g === 1 ? "⁺" : "²⁺"}.
      </div>
      <p className="pc-note">Tap any glowing element. Hydrogen sits above Group 1 but is not an alkali metal; helium (1s²) is a noble gas.</p>
    </div>
  );
}

/* ---------- electron stripper: take away the outer electrons ---------- */

export function ElectronStripper() {
  const [sym, setSym] = useState("Na");
  const [removed, setRemoved] = useState(0);
  const el = bySym(sym);
  const done = removed >= el.g;
  const ion = `${el.sym}${el.g === 1 ? "⁺" : "²⁺"}`;
  const pick = (s) => { setSym(s); setRemoved(0); };
  return (
    <div className="pc-panel">
      <Chips
        items={["Li", "Na", "K", "Be", "Mg", "Ca"].map((s) => ({ id: s, label: s }))}
        value={sym}
        onChange={pick}
      />
      <div className="hy-cols">
        <ShellAtom el={el} removed={removed} />
        <div>
          <div className="al-big">{done ? ion : el.sym}{!done && removed > 0 && <sup>+</sup>}</div>
          <p className="hy-pt">Group {el.g} · valence configuration <b>ns{el.g === 1 ? "¹" : "²"}</b></p>
          <p className="hy-pt">Electrons by shell: <span className="pc-mono">{el.shells.map((n, i) => (i === el.shells.length - 1 ? n - removed : n)).filter((n) => n > 0).join(", ")}</span></p>
          <div className="pc-row">
            <button className="pc-btn" disabled={done} onClick={() => setRemoved(el.g)}><Zap size={16} /> {el.g === 1 ? "Remove an outer electron" : "Remove two outer electrons"}</button>
            <button className="pc-btn ghost" onClick={() => setRemoved(0)}><RotateCcw size={16} /> Reset</button>
          </div>
          {done && <div className="hy-balanced">✓ {el.sym} → {ion} + {el.g === 1 ? "e⁻" : "2e⁻"} — a stable noble-gas core is left.</div>}
        </div>
      </div>
    </div>
  );
}

/* ---------- trends down a group ---------- */

export function TrendExplorer() {
  const [group, setGroup] = useState("1");
  const [prop, setProp] = useState("r");
  const t = TRENDS.find((x) => x.id === prop);
  const list = ELEMENTS.filter((e) => String(e.g) === group && e[prop] !== undefined);
  const max = Math.max(...ELEMENTS.filter((e) => String(e.g) === group && e[prop]).map((e) => e[prop]));
  return (
    <div className="pc-panel">
      <Chips items={[{ id: "1", label: "Group 1" }, { id: "2", label: "Group 2" }]} value={group} onChange={setGroup} />
      <Chips items={TRENDS.map((x) => ({ id: x.id, label: x.label }))} value={prop} onChange={setProp} />
      <div className="al-bars">
        {list.map((e, i) => (
          <div className="al-bar-row" key={e.sym}>
            <span className="al-bar-sym">{e.sym}</span>
            {prop === "r" && <span className="al-bar-ball" style={{ width: e.r / 6, height: e.r / 6, background: t.color }} />}
            <div className="al-bar-track">
              <i style={{ width: `${(e[prop] / max) * 100}%`, background: t.color, transitionDelay: `${i * 70}ms` }}>{e[prop]}</i>
            </div>
          </div>
        ))}
      </div>
      <p className="hy-pt" style={{ marginTop: 14 }}><b style={{ color: t.color }}>{t.dir}.</b> {t.why}</p>
      <p className="pc-note">Values in {t.unit}, rounded textbook figures<span className="hy-extra">extra</span></p>
    </div>
  );
}

/* ---------- the two odd ones out ---------- */

export function AnomalyCards({ items }) {
  const [open, setOpen] = useState(null);
  return (
    <div className="al-flip-grid">
      {items.map((a) => (
        <button key={a.sym} className={`al-flip${open === a.sym ? " on" : ""}`} onClick={() => setOpen(open === a.sym ? null : a.sym)}>
          <span className="al-flip-in">
            <span className="al-flip-face">
              <span className="al-flip-sym">{a.sym}</span>
              <span className="al-flip-title">{a.title}</span>
              <span className="al-flip-hint">tap to flip</span>
            </span>
            <span className="al-flip-face back">
              <span className="al-flip-title">{a.why}</span>
              <span className="al-flip-text">{a.extra}</span>
              <span className="hy-extra">extra</span>
            </span>
          </span>
        </button>
      ))}
    </div>
  );
}
