import { useState } from "react";
import { HUNT, MINI_TABLE, POSITION_MODES, ISOTOPES, ORTHO_PARA } from "../../data/hydrogenData.js";
import { Chips } from "./shared.jsx";

/* ---------- hero: a hydrogen atom, one proton and one orbiting electron ---------- */

export function HeroAtom() {
  const path = "M 320 200 A 120 120 0 1 1 80 200 A 120 120 0 1 1 320 200";
  return (
    <div className="hy-hero-visual" aria-hidden="true">
      <svg viewBox="0 0 400 400">
        <defs>
          <radialGradient id="hyNuc" cx="35%" cy="35%"><stop offset="0%" stopColor="#fecaca" /><stop offset="100%" stopColor="#ef4444" /></radialGradient>
          <radialGradient id="hyEl" cx="35%" cy="35%"><stop offset="0%" stopColor="#e0f2fe" /><stop offset="100%" stopColor="#22d3ee" /></radialGradient>
          <radialGradient id="hyHalo"><stop offset="0%" stopColor="#22d3ee" stopOpacity=".35" /><stop offset="100%" stopColor="#22d3ee" stopOpacity="0" /></radialGradient>
        </defs>
        <circle cx="200" cy="200" r="190" fill="url(#hyHalo)" className="hy-nuc-glow" />
        <circle cx="200" cy="200" r="120" className="hy-orbit-ring" strokeWidth="2" />
        <circle cx="200" cy="200" r="26" fill="url(#hyNuc)" />
        <text x="200" y="208" textAnchor="middle" fontSize="24" fontWeight="800" fill="#450a0a">+</text>
        <circle r="13" fill="url(#hyEl)">
          <animateMotion dur="5s" repeatCount="indefinite" path={path} />
        </circle>
        <g className="hy-floaty" style={{ animationDelay: "-1s" }}>
          <circle cx="62" cy="70" r="22" fill="rgba(34,211,238,.12)" stroke="#22d3ee" strokeOpacity=".5" />
          <text x="62" y="76" textAnchor="middle" fontSize="16" fill="#22d3ee" fontWeight="700">H₂</text>
        </g>
        <g className="hy-floaty" style={{ animationDelay: "-3s" }}>
          <circle cx="342" cy="332" r="24" fill="rgba(167,139,250,.12)" stroke="#a78bfa" strokeOpacity=".5" />
          <text x="342" y="338" textAnchor="middle" fontSize="16" fill="#a78bfa" fontWeight="700">H₂O</text>
        </g>
        <text x="200" y="372" textAnchor="middle" fontSize="18" fill="#94a3b8">1 proton · 1 electron · 1s¹</text>
      </svg>
    </div>
  );
}

/* ---------- atom hunt: how many of the atoms in this molecule are hydrogen? ---------- */

export function AtomHunt() {
  const [id, setId] = useState("water");
  const m = HUNT.find((x) => x.id === id);
  const total = m.H + m.other;
  const pct = Math.round((m.H / total) * 100);
  const dots = [
    ...Array.from({ length: m.H }, (_, i) => ({ k: `h${i}`, h: true })),
    ...Array.from({ length: m.other }, (_, i) => ({ k: `x${i}`, h: false })),
  ];
  return (
    <div className="pc-panel">
      <div className="pc-ctl-row">
        <span className="pc-ctl-label">Pick a molecule</span>
        <Chips items={HUNT.map((h) => ({ id: h.id, label: h.name }))} value={id} onChange={setId} />
      </div>
      <div style={{ fontSize: 34, fontWeight: 800, fontFamily: "'JetBrains Mono', monospace", color: "var(--cy)" }}>{m.f}</div>
      <div className="hy-hunt-stage" key={id}>
        {dots.map((d, i) => (
          <span key={d.k} className={`hy-dot ${d.h ? "h" : "x"}`} style={{ "--i": i }}>{d.h ? "H" : m.otherLabel.split(", ")[i % m.otherLabel.split(", ").length]}</span>
        ))}
      </div>
      <div className="pc-note" style={{ marginTop: 0 }}>
        <b>{m.H}</b> of <b>{total}</b> atoms are hydrogen ({pct}%) — blue = hydrogen, orange = {m.otherLabel}
      </div>
      <div className="hy-meter"><i style={{ width: `${pct}%` }} /></div>
    </div>
  );
}

/* ---------- where does hydrogen belong? ---------- */

const GROUPS = Array.from({ length: 18 }, (_, i) => i + 1);

function IonView({ mode }) {
  return (
    <svg viewBox="0 0 230 170" aria-hidden="true">
      {mode === "g1" && (
        <>
          <circle cx="90" cy="85" r="44" fill="none" stroke="#64748b" strokeDasharray="4 5" />
          <circle cx="90" cy="85" r="14" fill="#ef4444" />
          <text x="90" y="91" textAnchor="middle" fontSize="18" fontWeight="800" fill="#450a0a">+</text>
          <circle cx="134" cy="85" r="9" fill="#22d3ee" className="hy-e-fly" />
          <text x="90" y="156" textAnchor="middle" fontSize="15" fill="#fb923c" fontWeight="700">H⁺ (bare proton)</text>
        </>
      )}
      {mode === "g17" && (
        <>
          <circle cx="90" cy="85" r="44" fill="none" stroke="#64748b" strokeDasharray="4 5" />
          <circle cx="90" cy="85" r="14" fill="#ef4444" />
          <text x="90" y="91" textAnchor="middle" fontSize="18" fontWeight="800" fill="#450a0a">+</text>
          <circle cx="90" cy="41" r="9" fill="#22d3ee" />
          <circle cx="134" cy="85" r="9" fill="#22d3ee" className="hy-e-in" />
          <text x="90" y="156" textAnchor="middle" fontSize="15" fill="#22d3ee" fontWeight="700">H⁻ (1s², like helium)</text>
        </>
      )}
      {mode === "none" && (
        <>
          <circle cx="62" cy="85" r="14" fill="#ef4444" />
          <circle cx="128" cy="85" r="14" fill="#ef4444" />
          <ellipse cx="95" cy="85" rx="44" ry="22" fill="rgba(34,211,238,.12)" stroke="#22d3ee" strokeDasharray="4 4" />
          <circle cx="86" cy="85" r="8" fill="#22d3ee" className="hy-floaty" />
          <circle cx="104" cy="85" r="8" fill="#22d3ee" className="hy-floaty" style={{ animationDelay: "-2.5s" }} />
          <text x="95" y="156" textAnchor="middle" fontSize="15" fill="#a78bfa" fontWeight="700">H₂ (shared pair)</text>
        </>
      )}
    </svg>
  );
}

export function PositionExplorer() {
  const [mode, setMode] = useState("g1");
  const m = POSITION_MODES.find((x) => x.id === mode);
  const col = mode === "g1" ? 1 : mode === "g17" ? 17 : 9;
  const rows = [1, 2, 3];
  const find = (g, p) => MINI_TABLE.find((e) => e[2] === g && e[3] === p);
  return (
    <div className="pc-panel">
      <div className="pc-ctl-row">
        <span className="pc-ctl-label">Hydrogen behaves…</span>
        <Chips items={POSITION_MODES.map((x) => ({ id: x.id, label: x.label }))} value={mode} onChange={setMode} tone="o" />
      </div>
      <div className="hy-mt-wrap">
        <div className="hy-mt-inner">
          <div className="hy-mt-head">
            {GROUPS.map((g) => (
              <span key={g} className={(mode === "g1" && g === 1) || (mode === "g17" && g === 17) ? "on" : ""}>{g}</span>
            ))}
          </div>
          <div style={{ position: "relative" }}>
            <div className="hy-mt">
              {GROUPS.map((g) => <div key={`t${g}`} className="hy-mt-cell hide"><div /></div>)}
              {rows.flatMap((p) => GROUPS.map((g) => {
                const e = find(g, p);
                if (!e) return <div key={`${p}-${g}`} className="hy-mt-cell hide"><div /></div>;
                const isH = e[0] === "H";
                const cls = isH ? "slot" : g === 1 && mode === "g1" ? "g1" : g === 17 && mode === "g17" ? "g17" : "";
                return (
                  <div key={`${p}-${g}`} className={`hy-mt-cell ${cls}`}><div>{isH ? "·" : e[0]}</div></div>
                );
              }))}
            </div>
            <div className="hy-mt-token" style={{ "--col": col }}><div>H</div></div>
          </div>
        </div>
      </div>
      <div className="hy-ion" style={{ marginTop: 18 }}>
        <IonView mode={mode} />
        <div style={{ flex: "1 1 320px" }} key={mode}>
          <h4 style={{ margin: "0 0 6px", fontSize: 24 }}>{m.head}</h4>
          <ul className="hy-list">{m.points.map((p) => <li key={p}>{p}</li>)}</ul>
          <div className="hy-eqline c">{m.eq}</div>
        </div>
      </div>
    </div>
  );
}

/* ---------- isotope lab ---------- */

const SUP = { 1: "¹", 2: "²", 3: "³" };
const NUC = {
  Protium: { p: [[0, 0]], n: [] },
  Deuterium: { p: [[-9, 0]], n: [[9, 0]] },
  Tritium: { p: [[0, -10]], n: [[-11, 8], [11, 8]] },
};

export function IsotopeLab() {
  const [name, setName] = useState("Protium");
  const iso = ISOTOPES.find((i) => i.name === name);
  const nuc = NUC[name];
  const orbit = "M 260 140 A 80 80 0 1 1 100 140 A 80 80 0 1 1 260 140";
  return (
    <div className="pc-panel">
      <div className="pc-ctl-row">
        <span className="pc-ctl-label">Choose an isotope</span>
        <Chips items={ISOTOPES.map((i) => ({ id: i.name, label: i.name }))} value={name} onChange={setName} tone="o" />
      </div>
      <div className="hy-cols">
        <svg viewBox="0 0 360 280" className="hy-nucleus-grid" aria-hidden="true">
          <circle cx="180" cy="140" r="80" fill="none" stroke="#64748b" strokeDasharray="4 6" />
          {!iso.stable && (
            <>
              <circle cx="180" cy="140" r="26" className="hy-pulse-ring" />
              <circle cx="180" cy="140" r="26" className="hy-pulse-ring" style={{ animationDelay: "-1.1s" }} />
              <circle cx="206" cy="112" r="5" fill="#facc15" className="hy-rad" />
              <circle cx="154" cy="112" r="4" fill="#facc15" className="hy-rad" style={{ animationDelay: "-.9s" }} />
            </>
          )}
          <g transform="translate(180 140) scale(1.7) translate(-180 -140)">
            {nuc.n.map(([x, y], i) => (
              <g key={`n${i}`}><circle cx={180 + x} cy={140 + y} r="14" fill="#94a3b8" stroke="#cbd5e1" /><text x={180 + x} y={145 + y} textAnchor="middle" fontSize="13" fontWeight="800" fill="#0f172a">n</text></g>
            ))}
            {nuc.p.map(([x, y], i) => (
              <g key={`p${i}`}><circle cx={180 + x} cy={140 + y} r="14" fill="#ef4444" stroke="#fecaca" /><text x={180 + x} y={146 + y} textAnchor="middle" fontSize="16" fontWeight="800" fill="#450a0a">+</text></g>
            ))}
          </g>
          <circle r="10" fill="#22d3ee"><animateMotion dur="4s" repeatCount="indefinite" path={orbit} /></circle>
          <text x="180" y="256" textAnchor="middle" fontSize="18" fontWeight="700" fill="#e2e8f0">{SUP[iso.mass]}₁{iso.sym} — {iso.name}</text>
        </svg>
        <div>
          <div className="pc-stat-grid">
            <div className="pc-stat o"><div className="k">Protons</div><div className="v pc-pop" key={`p${name}`}>{iso.p}</div></div>
            <div className="pc-stat c"><div className="k">Neutrons</div><div className="v pc-pop" key={`n${name}`}>{iso.n}</div></div>
            <div className="pc-stat p"><div className="k">Mass number</div><div className="v pc-pop" key={`m${name}`}>{iso.mass}</div></div>
            <div className={`pc-stat ${iso.stable ? "g" : "o"}`}><div className="k">Nucleus</div><div className="v" style={{ fontSize: 22 }}>{iso.stable ? "Stable" : "Radioactive"}</div></div>
          </div>
          <div className="pc-eq" style={{ marginTop: 14 }}>
            neutrons = mass number − protons<br />
            n = <b>{iso.mass}</b> − <b>{iso.p}</b> = <b>{iso.n}</b>
          </div>
          <p className="pc-note"><b>{iso.name}:</b> {iso.note}</p>
        </div>
      </div>
      <div className="pc-callout purple" style={{ marginBottom: 0 }}>
        <div className="pc-callout-label">Remember</div>
        <p>Same element, same number of protons (1) — only the neutrons change: <b>0, 1, 2</b>.</p>
      </div>
    </div>
  );
}

/* ---------- ortho and para hydrogen ---------- */

function SpinPic({ same }) {
  return (
    <svg viewBox="0 0 190 90" aria-hidden="true">
      <circle cx="62" cy="52" r="16" fill="#ef4444" />
      <circle cx="128" cy="52" r="16" fill="#ef4444" />
      <text x="62" y="26" textAnchor="middle" fontSize="26" fill="#22d3ee" fontWeight="800">↑</text>
      <text x="128" y="26" textAnchor="middle" fontSize="26" fill={same ? "#22d3ee" : "#fb923c"} fontWeight="800">{same ? "↑" : "↓"}</text>
      <line x1="78" y1="52" x2="112" y2="52" stroke="#94a3b8" strokeWidth="3" />
    </svg>
  );
}

export function OrthoPara() {
  const [pick, setPick] = useState("ortho");
  const [i, setI] = useState(0);
  const pt = ORTHO_PARA[i];
  return (
    <div className="pc-panel">
      <p className="pc-note" style={{ marginTop: 0 }}>
        In H₂, each nucleus (proton) has a spin. <b>Ortho</b> and <b>para</b> hydrogen differ in whether the two nuclear spins point the same way.
      </p>
      <div className="hy-spin-row">
        {[
          { id: "ortho", name: "Ortho-hydrogen", d: "Nuclear spins parallel (same direction)", same: true },
          { id: "para", name: "Para-hydrogen", d: "Nuclear spins antiparallel (opposite directions)", same: false },
        ].map((c) => (
          <div key={c.id} className={`hy-spin-card${pick === c.id ? " on" : ""}`} onClick={() => setPick(c.id)} role="button" tabIndex={0}
            onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setPick(c.id); } }} style={{ cursor: "pointer" }}>
            <SpinPic same={c.same} />
            <h4>{c.name}</h4>
            <p>{c.d}</p>
          </div>
        ))}
      </div>
      <h4 style={{ margin: "22px 0 6px", fontSize: 20 }}>Cool it down <span className="hy-extra">extra</span></h4>
      <div className="pc-ctl-row">
        <input type="range" className="hy-slider" min="0" max={ORTHO_PARA.length - 1} step="1" value={i} onChange={(e) => setI(Number(e.target.value))} aria-label="Temperature" />
        <span className="pc-mono" style={{ fontSize: 22, color: "var(--cy)" }}>{pt.K} K</span>
      </div>
      <div className="hy-bar-row" style={{ gridTemplateColumns: "110px 1fr" }}>
        <span>para</span>
        <div className="hy-bar-track"><i style={{ width: `${pt.para}%`, background: "var(--pu)" }}>{pt.para}%</i></div>
      </div>
      <div className="hy-bar-row" style={{ gridTemplateColumns: "110px 1fr", marginTop: 8 }}>
        <span>ortho</span>
        <div className="hy-bar-track"><i style={{ width: `${Math.max(100 - pt.para, 2)}%`, background: "var(--or)" }}>{Math.round((100 - pt.para) * 10) / 10}%</i></div>
      </div>
      <p className="pc-note">Approximate equilibrium mix of the two forms. At room temperature it is about 3 : 1 ortho : para; at very low temperature almost all of it is para. (Extra information beyond the notes.)</p>
    </div>
  );
}
