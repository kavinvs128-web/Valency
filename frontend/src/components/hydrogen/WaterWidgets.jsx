import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { SOFTENING, BOILING, HBOND_TYPES } from "../../data/hydrogenData.js";
import { Chips, SafetyNote } from "./shared.jsx";

/* ---------- 9. the water molecule ---------- */

export function WaterMolecule() {
  const [view, setView] = useState("shape");
  return (
    <div className="pc-panel">
      <div className="pc-ctl-row">
        <span className="pc-ctl-label">Look at</span>
        <Chips items={[{ id: "shape", label: "Shape" }, { id: "polar", label: "Polarity" }]} value={view} onChange={setView} />
      </div>
      <div className="hy-cols">
        <svg viewBox="0 0 320 220" className="hy-water-svg" aria-hidden="true">
          <line x1="160" y1="86" x2="105" y2="140" stroke="#cbd5e1" strokeWidth="6" />
          <line x1="160" y1="86" x2="215" y2="140" stroke="#cbd5e1" strokeWidth="6" />
          {view === "shape" && (
            <g style={{ animation: "pcFade .5s ease" }}>
              <path d="M 128 118 A 40 40 0 0 0 192 118" fill="none" stroke="#fb923c" strokeWidth="3" strokeDasharray="5 4" />
              <text x="160" y="176" textAnchor="middle" fontSize="20" fontWeight="800" fill="#fb923c">104.5°</text>
              <text x="160" y="206" textAnchor="middle" fontSize="15" fill="#94a3b8">bent (V-shaped)</text>
            </g>
          )}
          {view === "polar" && (
            <g style={{ animation: "pcFade .5s ease" }}>
              <text x="160" y="36" textAnchor="middle" fontSize="24" fontWeight="800" fill="#f87171">δ2−</text>
              <text x="82" y="124" textAnchor="middle" fontSize="22" fontWeight="800" fill="#22d3ee">δ+</text>
              <text x="238" y="124" textAnchor="middle" fontSize="22" fontWeight="800" fill="#22d3ee">δ+</text>
              <path d="M 160 175 L 160 135" stroke="#a78bfa" strokeWidth="4" />
              <path d="M 150 145 L 160 130 L 170 145" fill="none" stroke="#a78bfa" strokeWidth="4" />
              <text x="160" y="204" textAnchor="middle" fontSize="15" fill="#94a3b8">polar molecule</text>
            </g>
          )}
          <circle cx="160" cy="86" r="30" fill="#ef4444" />
          <text x="160" y="94" textAnchor="middle" fontSize="22" fontWeight="800" fill="#450a0a">O</text>
          <circle cx="105" cy="140" r="18" fill="#7dd3fc" />
          <text x="105" y="146" textAnchor="middle" fontSize="16" fontWeight="800" fill="#082f49">H</text>
          <circle cx="215" cy="140" r="18" fill="#7dd3fc" />
          <text x="215" y="146" textAnchor="middle" fontSize="16" fontWeight="800" fill="#082f49">H</text>
        </svg>
        <div key={view}>
          {view === "shape" ? (
            <ul className="hy-list">
              <li>Oxygen has two lone pairs, so the molecule is <b>bent</b>, not straight.</li>
              <li>The H–O–H angle is about <b>104.5°</b>.</li>
            </ul>
          ) : (
            <ul className="hy-list">
              <li>Oxygen attracts the shared electrons more strongly, so it carries a small negative charge (δ2−).</li>
              <li>Each hydrogen carries a small positive charge (δ+).</li>
              <li>Because the molecule is bent, these charges do not cancel — water is <b>polar</b>.</li>
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------- 9b. ice vs liquid ---------- */

const RING = (r, n) => Array.from({ length: n }, (_, i) => {
  const a = (i / n) * Math.PI * 2 - Math.PI / 2;
  return [160 + r * Math.cos(a), 110 + r * Math.sin(a)];
});
const ICE = [...RING(78, 6), [160, -40], [160, -40]];
const LIQ = [...RING(52, 7), [160, 110]];

export function IceVsLiquid() {
  const [state, setState] = useState("ice");
  const pos = state === "ice" ? ICE : LIQ;
  const ice6 = RING(78, 6);
  return (
    <div className="pc-panel">
      <div className="pc-ctl-row">
        <span className="pc-ctl-label">State</span>
        <Chips items={[{ id: "ice", label: "❄️ Ice" }, { id: "liq", label: "💧 Liquid water" }]} value={state} onChange={setState} />
      </div>
      <div className="hy-cols">
        <svg viewBox="0 0 320 220" className="hy-water-svg" aria-hidden="true">
          {ice6.map((p, i) => {
            const q = ice6[(i + 1) % 6];
            return <line key={i} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} className="hy-hb" style={{ opacity: state === "ice" ? 1 : 0 }} />;
          })}
          {pos.map(([x, y], i) => (
            <g key={i} className="hy-mol" style={{ transform: `translate(${x}px, ${y}px)` }}>
              <circle r="13" fill="#ef4444" />
              <circle cx="-14" cy="12" r="7" fill="#7dd3fc" />
              <circle cx="14" cy="12" r="7" fill="#7dd3fc" />
            </g>
          ))}
          <text x="160" y="214" textAnchor="middle" fontSize="14" fill="#94a3b8">same space — {state === "ice" ? "6 molecules, open hexagonal gaps" : "8 molecules, packed closer"}</text>
        </svg>
        <div>
          <ul className="hy-list" key={state}>
            {state === "ice" ? (
              <>
                <li>Hydrogen bonds hold the molecules in an open, hexagonal arrangement with empty gaps.</li>
                <li>Fewer molecules fit in the same space, so ice is <b>less dense</b> than liquid water.</li>
                <li>That is why <b>ice floats</b>.</li>
              </>
            ) : (
              <>
                <li>In the liquid, hydrogen bonds keep breaking and re-forming.</li>
                <li>Molecules can slip into the gaps, so more fit in the same space — liquid water is <b>denser</b>.</li>
              </>
            )}
          </ul>
          <p className="pc-note">Typical values: ice ≈ 0.92 g/cm³, liquid water ≈ 1.00 g/cm³ at 0 °C.</p>
        </div>
      </div>
    </div>
  );
}

/* ---------- 10a. soap test ---------- */

export function SoapTest() {
  const [soap, setSoap] = useState(false);
  const make = (n) => Array.from({ length: n }, (_, i) => <b key={i} style={{ "--i": i }} />);
  return (
    <div className="pc-panel">
      <div className="hy-beakers">
        <div className="hy-beaker">
          <div className="glass">
            <div className="foam" style={{ height: soap ? 72 : 0 }}>{make(34)}</div>
          </div>
          <h4>Soft water</h4>
          <p>{soap ? "Rich lather" : "Add soap to see"}</p>
        </div>
        <div className="hy-beaker">
          <div className="glass">
            <div className="foam" style={{ height: soap ? 12 : 0 }}>{make(4)}</div>
            <div className="scum" style={{ height: soap ? 26 : 0 }} />
          </div>
          <h4>Hard water</h4>
          <p>{soap ? "Little lather + white scum" : "Add soap to see"}</p>
        </div>
      </div>
      <div className="pc-row" style={{ justifyContent: "center" }}>
        <button className="pc-btn" onClick={() => setSoap((v) => !v)}>{soap ? <><RotateCcw size={16} /> Reset</> : "Add soap to both"}</button>
      </div>
      {soap && (
        <p className="hy-pt" style={{ textAlign: "center", margin: "12px auto 0", animation: "pcFade .4s ease" }}>
          Ca²⁺ and Mg²⁺ ions react with soap to form an insoluble scum, so hard water does not lather easily.
        </p>
      )}
    </div>
  );
}

/* ---------- 10b. softening methods ---------- */

const IONS = [
  { x: 14, y: 20, t: "ca", s: "Ca" }, { x: 34, y: 62, t: "mg", s: "Mg" }, { x: 54, y: 24, t: "ca", s: "Ca" },
  { x: 72, y: 70, t: "mg", s: "Mg" }, { x: 86, y: 34, t: "ca", s: "Ca" }, { x: 24, y: 112, t: "mg", s: "Mg" },
];

export function SofteningLab() {
  const [id, setId] = useState("boil");
  const [treated, setTreated] = useState(false);
  const m = SOFTENING.find((x) => x.id === id);
  const swap = m.kind === "swap";
  const choose = (v) => { setId(v); setTreated(false); };
  return (
    <div className="pc-panel">
      <div className="pc-ctl-row">
        <span className="pc-ctl-label">Method</span>
        <Chips items={SOFTENING.map((s) => ({ id: s.id, label: s.label }))} value={id} onChange={choose} tone="o" />
      </div>
      <div className="hy-ion-stage">
        {IONS.map((p, i) => {
          const targetY = swap ? 176 : 214;
          const dy = treated ? targetY - p.y - 30 : 0;
          return (
            <span key={i} className={`hy-ionp ${p.t}${treated && !swap ? " ppt" : ""}`}
              style={{ left: `${p.x}%`, top: p.y, transform: `translateY(${dy}px)` }}>{p.s}</span>
          );
        })}
        {swap && IONS.map((p, i) => (
          <span key={`na${i}`} className={`hy-ionp na${treated ? " show" : ""}`} style={{ left: `${p.x}%`, top: p.y }}>Na</span>
        ))}
        {swap ? <div className="hy-bed">zeolite bed</div> : <div className={`hy-sed${treated ? " on" : ""}`} />}
      </div>
      <div className="pc-row">
        <button className="pc-btn" onClick={() => setTreated((v) => !v)}>{treated ? <><RotateCcw size={16} /> Reset</> : "Treat the water"}</button>
        <span className="pc-note" style={{ margin: 0 }}>Removes: <b>{m.removes}</b></span>
      </div>
      <div className="pc-loc-detail" key={id + treated}>
        <b>How it works.</b> {m.how}
        <div className="pc-eq" style={{ marginTop: 10, fontSize: 19 }}><b>{m.eq}</b></div>
        {treated && <div style={{ marginTop: 8 }}>Result: {m.out}.</div>}
      </div>
    </div>
  );
}

/* ---------- 10c. temporary or permanent? ---------- */

const HARD_ITEMS = [
  { f: "Ca(HCO₃)₂", a: "T", why: "A hydrogencarbonate — boiling removes it." },
  { f: "MgCl₂", a: "P", why: "A chloride — boiling does not remove it." },
  { f: "Mg(HCO₃)₂", a: "T", why: "A hydrogencarbonate — temporary hardness." },
  { f: "CaSO₄", a: "P", why: "A sulphate — permanent hardness." },
  { f: "CaCl₂", a: "P", why: "A chloride — permanent hardness." },
];

export function HardnessSorter() {
  const [ans, setAns] = useState({});
  const done = Object.keys(ans).length === HARD_ITEMS.length;
  const score = HARD_ITEMS.filter((h, i) => ans[i] === h.a).length;
  return (
    <>
      <div className="pc-tf">
        {HARD_ITEMS.map((h, i) => {
          const a = ans[i];
          const has = a !== undefined;
          return (
            <div key={h.f} className={`pc-tf-item${has ? (a === h.a ? " right" : " wrong") : ""}`}>
              <div className="pc-tf-q"><b className="pc-mono" style={{ color: "var(--cy)", fontSize: 26 }}>{h.f}</b> <span style={{ color: "var(--mut)" }}>causes…</span></div>
              <div className="pc-tf-btns">
                {[["T", "Temporary"], ["P", "Permanent"]].map(([v, l]) => (
                  <button key={v} className={`pc-chipbtn${has && a === v ? " active" : ""}`} disabled={has} onClick={() => setAns((s) => ({ ...s, [i]: v }))}>{l}</button>
                ))}
              </div>
              {has && <div className="pc-tf-fb"><b className={a === h.a ? "r" : "w"}>{a === h.a ? "Correct." : `It is ${h.a === "T" ? "temporary" : "permanent"}.`}</b> {h.why}</div>}
            </div>
          );
        })}
      </div>
      {done && (
        <p className="pc-note" style={{ fontSize: 20 }}>
          Score: <b style={{ color: "var(--gr)" }}>{score}/{HARD_ITEMS.length}</b> <button className="pc-show-ans" onClick={() => setAns({})}>reset</button>
        </p>
      )}
    </>
  );
}

/* ---------- 11. heavy water ---------- */

function WaterPic({ heavy }) {
  const sym = heavy ? "D" : "H";
  return (
    <svg viewBox="0 0 190 150" aria-hidden="true">
      <line x1="95" y1="52" x2="52" y2="96" stroke="#cbd5e1" strokeWidth="5" />
      <line x1="95" y1="52" x2="138" y2="96" stroke="#cbd5e1" strokeWidth="5" />
      <circle cx="95" cy="52" r="24" fill="#ef4444" />
      <text x="95" y="59" textAnchor="middle" fontSize="18" fontWeight="800" fill="#450a0a">O</text>
      {[52, 138].map((x) => (
        <g key={x}>
          <circle cx={x} cy="98" r="15" fill={heavy ? "#a78bfa" : "#7dd3fc"} />
          {heavy && <circle cx={x + 11} cy="108" r="7" fill="#94a3b8" stroke="#e2e8f0" />}
          <text x={x} y="104" textAnchor="middle" fontSize="15" fontWeight="800" fill="#0b1220">{sym}</text>
        </g>
      ))}
      <text x="95" y="140" textAnchor="middle" fontSize="18" fontWeight="800" fill={heavy ? "#a78bfa" : "#7dd3fc"}>{heavy ? "D₂O" : "H₂O"}</text>
    </svg>
  );
}

const WPROPS = [
  { k: "Density (g/cm³)", h: 1.0, d: 1.11, max: 1.2 },
  { k: "Boiling point (°C)", h: 100, d: 101.4, max: 110 },
  { k: "Melting point (°C)", h: 0, d: 3.8, max: 5 },
];

export function HeavyWaterCompare() {
  const [cube, setCube] = useState("h");
  return (
    <div className="pc-panel">
      <div className="hy-wm-row">
        <div className="hy-wm"><WaterPic heavy={false} /><div className="pc-note" style={{ marginTop: 0 }}>Ordinary water<br />(¹H = protium)</div></div>
        <div className="hy-wm"><WaterPic heavy /><div className="pc-note" style={{ marginTop: 0 }}>Heavy water<br />(²H = deuterium, with a neutron)</div></div>
      </div>
      <div className="hy-bars">
        {WPROPS.map((p) => (
          <div key={p.k}>
            <div className="pc-note" style={{ margin: "0 0 4px" }}>{p.k}</div>
            <div className="hy-bar-row" style={{ gridTemplateColumns: "70px 1fr" }}>
              <span>H₂O</span>
              <div className="hy-bar-track"><i style={{ width: `${(p.h / p.max) * 100}%`, background: "var(--cy)" }}>{p.h}</i></div>
            </div>
            <div className="hy-bar-row" style={{ gridTemplateColumns: "70px 1fr", marginTop: 6 }}>
              <span>D₂O</span>
              <div className="hy-bar-track"><i style={{ width: `${(p.d / p.max) * 100}%`, background: "var(--pu)" }}>{p.d}</i></div>
            </div>
          </div>
        ))}
      </div>
      <p className="pc-note">Rounded textbook values. D₂O is denser and has higher boiling and melting points than H₂O.</p>

      <h4 style={{ margin: "22px 0 6px", fontSize: 20 }}>Drop an ice cube into ordinary water <span className="hy-extra">extra</span></h4>
      <div className="pc-ctl-row">
        <Chips items={[{ id: "h", label: "H₂O ice cube" }, { id: "d", label: "D₂O ice cube" }]} value={cube} onChange={setCube} />
      </div>
      <div className="hy-cube-stage">
        <div style={{ position: "absolute", left: 0, right: 0, top: 40, bottom: 0, background: "rgba(34,211,238,.18)" }} />
        <div className="hy-cube" style={{ top: cube === "h" ? 20 : 112, background: cube === "h" ? "#bae6fd" : "#ddd6fe" }}>{cube === "h" ? "H₂O" : "D₂O"}</div>
      </div>
      <p className="pc-note" style={{ textAlign: "center" }}>{cube === "h" ? "Ordinary ice is less dense than water, so it floats." : "D₂O ice is denser than ordinary water, so it sinks."}</p>
    </div>
  );
}

/* ---------- 12. hydrogen peroxide ---------- */

export function PeroxideLab() {
  const [fast, setFast] = useState(false);
  const n = fast ? 9 : 3;
  return (
    <div className="pc-panel">
      <div className="pc-ctl-row">
        <span className="pc-ctl-label">Conditions</span>
        <Chips items={[{ id: "slow", label: "Cool, dark bottle" }, { id: "fast", label: "Catalyst, light or heat" }]} value={fast ? "fast" : "slow"} onChange={(v) => setFast(v === "fast")} tone="o" />
      </div>
      <div className="hy-cols">
        <div className="hy-flask hy-pon" key={fast ? "f" : "s"}>
          <svg viewBox="0 0 210 230" aria-hidden="true">
            <path d="M 85 14 L 85 90 L 30 196 Q 24 214 44 214 L 166 214 Q 186 214 180 196 L 125 90 L 125 14 Z" fill="rgba(148,163,184,.08)" stroke="#94a3b8" strokeWidth="4" />
            <path d="M 52 160 L 158 160 L 176 196 Q 182 210 166 210 L 44 210 Q 28 210 34 196 Z" fill={fast ? "rgba(167,243,208,.3)" : "rgba(125,211,252,.28)"} style={{ transition: "fill .5s" }} />
            {Array.from({ length: n }, (_, i) => (
              <circle key={i} className="hy-pbub" cx={78 + ((i * 17) % 56)} cy="190" r={4 + (i % 3)} style={{ "--del": `${(i * 0.55).toFixed(2)}s`, "--dur": fast ? "1.6s" : "4.5s" }} />
            ))}
            <text x="105" y="196" textAnchor="middle" fontSize="15" fontWeight="800" fill="#e2e8f0">H₂O₂</text>
          </svg>
        </div>
        <div>
          <div className="pc-eq"><b>2H₂O₂ → 2H₂O + O₂</b>↑</div>
          <p className="hy-pt" style={{ marginTop: 12 }}>
            {fast ? "Fast decomposition: many bubbles of oxygen escape." : "Slow decomposition: only a few bubbles — dark, cool storage keeps it longer."}
          </p>
          <svg viewBox="0 0 240 70" style={{ width: 240, height: 70 }} aria-hidden="true">
            <line x1="30" y1="35" x2="85" y2="35" stroke="#cbd5e1" strokeWidth="4" /><line x1="85" y1="35" x2="155" y2="35" stroke="#cbd5e1" strokeWidth="4" /><line x1="155" y1="35" x2="210" y2="35" stroke="#cbd5e1" strokeWidth="4" />
            <circle cx="30" cy="35" r="14" fill="#7dd3fc" /><circle cx="85" cy="35" r="20" fill="#ef4444" /><circle cx="155" cy="35" r="20" fill="#ef4444" /><circle cx="210" cy="35" r="14" fill="#7dd3fc" />
            <text x="30" y="40" textAnchor="middle" fontSize="13" fontWeight="800" fill="#082f49">H</text>
            <text x="85" y="41" textAnchor="middle" fontSize="16" fontWeight="800" fill="#450a0a">O</text>
            <text x="155" y="41" textAnchor="middle" fontSize="16" fontWeight="800" fill="#450a0a">O</text>
            <text x="210" y="40" textAnchor="middle" fontSize="13" fontWeight="800" fill="#082f49">H</text>
          </svg>
        </div>
      </div>
      <SafetyNote>Concentrated hydrogen peroxide is corrosive and a strong oxidiser. Use only the dilute solutions approved for school or household use.</SafetyNote>
    </div>
  );
}

/* ---------- 13. hydrogen bonding ---------- */

function InterPic() {
  return (
    <svg viewBox="0 0 330 230" className="hy-water-svg" aria-hidden="true">
      {/* molecule A */}
      <line x1="90" y1="70" x2="52" y2="112" stroke="#cbd5e1" strokeWidth="5" />
      <line x1="90" y1="70" x2="136" y2="106" stroke="#cbd5e1" strokeWidth="5" />
      <circle cx="90" cy="70" r="24" fill="#ef4444" /><text x="90" y="77" textAnchor="middle" fontSize="18" fontWeight="800" fill="#450a0a">O</text>
      <circle cx="52" cy="112" r="14" fill="#7dd3fc" /><circle cx="136" cy="106" r="14" fill="#7dd3fc" />
      {/* molecule B */}
      <line x1="236" y1="150" x2="282" y2="112" stroke="#cbd5e1" strokeWidth="5" />
      <line x1="236" y1="150" x2="282" y2="192" stroke="#cbd5e1" strokeWidth="5" />
      <circle cx="236" cy="150" r="24" fill="#ef4444" /><text x="236" y="157" textAnchor="middle" fontSize="18" fontWeight="800" fill="#450a0a">O</text>
      <circle cx="282" cy="112" r="14" fill="#7dd3fc" /><circle cx="282" cy="192" r="14" fill="#7dd3fc" />
      <line x1="136" y1="106" x2="214" y2="144" className="hy-hb" strokeWidth="3" />
      <text x="170" y="112" textAnchor="middle" fontSize="13" fill="#4ade80">H···O</text>
      <text x="165" y="222" textAnchor="middle" fontSize="14" fill="#94a3b8">between two water molecules</text>
    </svg>
  );
}

function IntraPic() {
  return (
    <svg viewBox="0 0 330 230" className="hy-water-svg" aria-hidden="true">
      <polygon points="170,82 211,106 211,154 170,178 129,154 129,106" fill="rgba(148,163,184,.1)" stroke="#94a3b8" strokeWidth="3" />
      {/* three alternating double bonds of the benzene ring */}
      <path d="M173.3 93.5 L199.5 108.9 M199.5 151.1 L173.3 166.5 M137.2 145.4 L137.2 114.6" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
      <line x1="129" y1="106" x2="95" y2="78" stroke="#cbd5e1" strokeWidth="4" />
      <line x1="170" y1="82" x2="170" y2="46" stroke="#cbd5e1" strokeWidth="4" />
      <line x1="170" y1="46" x2="136" y2="22" stroke="#cbd5e1" strokeWidth="4" />
      <line x1="170" y1="46" x2="206" y2="22" stroke="#cbd5e1" strokeWidth="4" />
      <line x1="95" y1="78" x2="92" y2="44" stroke="#cbd5e1" strokeWidth="4" />
      <circle cx="95" cy="78" r="14" fill="#ef4444" /><text x="95" y="83" textAnchor="middle" fontSize="13" fontWeight="800" fill="#450a0a">O</text>
      <circle cx="92" cy="40" r="10" fill="#7dd3fc" /><text x="92" y="44" textAnchor="middle" fontSize="11" fontWeight="800" fill="#082f49">H</text>
      <circle cx="170" cy="46" r="12" fill="#a78bfa" /><text x="170" y="50" textAnchor="middle" fontSize="12" fontWeight="800" fill="#1e1b4b">N</text>
      <circle cx="136" cy="22" r="11" fill="#ef4444" /><text x="136" y="26" textAnchor="middle" fontSize="12" fontWeight="800" fill="#450a0a">O</text>
      <circle cx="206" cy="22" r="11" fill="#ef4444" /><text x="206" y="26" textAnchor="middle" fontSize="12" fontWeight="800" fill="#450a0a">O</text>
      <line x1="100" y1="38" x2="126" y2="26" className="hy-hb" strokeWidth="3" />
      <text x="165" y="214" textAnchor="middle" fontSize="14" fill="#94a3b8">within one molecule (o-nitrophenol)</text>
    </svg>
  );
}

const Y = (bp) => 250 - ((bp + 100) / 220) * 210;
const BX = [100, 230, 360, 490];

function BoilingPlot() {
  const y0 = Y(0);
  return (
    <svg viewBox="0 0 600 300" className="hy-bp-svg" aria-hidden="true">
      <line x1="50" y1="250" x2="570" y2="250" stroke="#475569" />
      <line x1="50" y1="20" x2="50" y2="250" stroke="#475569" />
      <line x1="50" y1={y0} x2="570" y2={y0} stroke="#475569" strokeDasharray="4 5" />
      <text x="44" y={y0 + 4} textAnchor="end" fontSize="13" fill="#94a3b8">0</text>
      <text x="44" y={Y(100) + 4} textAnchor="end" fontSize="13" fill="#94a3b8">100</text>
      <text x="44" y="254" textAnchor="end" fontSize="13" fill="#94a3b8">−100</text>
      <text x="14" y="140" fontSize="13" fill="#94a3b8" transform="rotate(-90 14 140)" textAnchor="middle">boiling point (°C)</text>
      {/* expected trend */}
      <polyline points={`${BX[3]},${Y(-2)} ${BX[2]},${Y(-41)} ${BX[1]},${Y(-60)} ${BX[0]},${Y(-80)}`} fill="none" stroke="#64748b" strokeWidth="2" strokeDasharray="6 6" />
      <circle cx={BX[0]} cy={Y(-80)} r="8" fill="none" stroke="#64748b" strokeWidth="2" strokeDasharray="3 3" />
      <text x={BX[0] - 20} y={Y(-80) + 26} fontSize="13" fill="#94a3b8">expected ≈ −80 °C</text>
      {/* actual */}
      <line x1={BX[0]} y1={Y(100)} x2={BX[0]} y2={Y(-80)} stroke="#f87171" strokeWidth="2" strokeDasharray="3 4" />
      {BOILING.map((b, i) => (
        <g key={b.f}>
          <circle cx={BX[i]} cy={Y(b.bp)} r={i === 0 ? 11 : 8} fill={i === 0 ? "#f87171" : "#22d3ee"} style={{ animation: "pcPop .6s ease backwards", animationDelay: `${i * 0.2}s` }} />
          <text x={BX[i]} y={Y(b.bp) - 16} textAnchor="middle" fontSize="15" fontWeight="800" fill="#e2e8f0">{b.bp} °C</text>
          <text x={BX[i]} y="274" textAnchor="middle" fontSize="16" fontWeight="800" fill="#fb923c">{b.f}</text>
        </g>
      ))}
      <text x={BX[0] + 18} y={Y(10)} fontSize="13" fill="#f87171">≈ 180 °C higher — hydrogen bonding</text>
    </svg>
  );
}

export function HBondExplorer() {
  const [t, setT] = useState("inter");
  const info = HBOND_TYPES[t];
  return (
    <div className="pc-panel">
      <div className="pc-ctl-row">
        <span className="pc-ctl-label">Type</span>
        <Chips items={Object.entries(HBOND_TYPES).map(([id, v]) => ({ id, label: v.label }))} value={t} onChange={setT} tone="o" />
      </div>
      <div className="hy-cols">
        {t === "inter" ? <InterPic /> : <IntraPic />}
        <div key={t}>
          <h4 style={{ margin: "0 0 6px", fontSize: 24 }}>{info.label} hydrogen bond</h4>
          <p className="hy-pt"><b>Where:</b> {info.meaning}</p>
          <p className="hy-pt"><b>Example:</b> {info.example}</p>
        </div>
      </div>
      <h4 style={{ margin: "26px 0 4px", fontSize: 22 }}>Why is water's boiling point so high? <span className="hy-extra">extra data</span></h4>
      <BoilingPlot />
      <p className="pc-note">Boiling points of the Group 16 hydrides (rounded). Going down the group the values rise as molecules get bigger — water breaks the pattern because of strong hydrogen bonds.</p>
    </div>
  );
}
