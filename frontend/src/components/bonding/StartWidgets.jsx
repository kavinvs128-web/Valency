import { useState } from "react";
import { Graph, Slider, Readout } from "../gaseous/LawWidgets.jsx";
import { Chips } from "../hydrogen/shared.jsx";
import Mol from "./LewisSvg.jsx";
import { SUBSTANCES, DOT_ELEMENTS } from "../../data/bondingData.js";
import { LEWIS, VALENCE, totalElectrons, formalCharges, formalCharge } from "./model.js";

const SUP = { 1: "", 2: "²", 3: "³" };
const ion = (s, n, plus) => `${s}${SUP[n] ?? n}${plus ? "⁺" : "⁻"}`;

/* ---------- hero: transfer, share or pool ---------- */

const SLOTS = Array.from({ length: 8 }, (_, k) => [Math.cos((k * Math.PI) / 4), Math.sin((k * Math.PI) / 4)]);
const WANDER = [[-40, 20], [30, -30], [-20, -34], [44, 18], [-48, -10], [22, 36], [-10, 40], [50, -12], [-34, 30], [8, -40], [40, 34], [-46, -30]];

export function HeroBond() {
  const [kind, setKind] = useState("ionic");
  const [go, setGo] = useState(false);
  const pick = (k) => { setKind(k); setGo(false); };
  const caption = {
    ionic: go ? "Na⁺ and Cl⁻ now attract each other: an ionic bond." : "Sodium has one outer electron too many; chlorine is one short.",
    cov: go ? "Both nuclei attract the shared pair: a covalent bond." : "Each hydrogen needs one more electron to fill its shell.",
    metal: "Metal ions sit in a sea of delocalised electrons that belongs to all of them.",
  }[kind];
  return (
    <div className="gs-hero-visual">
      <svg viewBox="20 20 320 180" className="cb-hero-svg" role="img" aria-label="Three ways atoms bond: transfer, share or pool electrons">
        {kind === "ionic" && (
          <g>
            <circle cx="110" cy="110" r="38" className="cb-shell" style={{ r: go ? 26 : 38 }} />
            <circle cx="110" cy="110" r="8" className="cb-nuc" />
            <text x="110" y="170" textAnchor="middle" className="cb-hero-lbl">{go ? "Na⁺" : "Na"}</text>
            <circle cx="250" cy="110" r="38" className="cb-shell b" />
            <circle cx="250" cy="110" r="46" className="cb-ring" style={{ opacity: go ? 1 : 0 }} />
            <circle cx="250" cy="110" r="8" className="cb-nuc b" />
            <text x="250" y="168" textAnchor="middle" className="cb-hero-lbl">{go ? "Cl⁻" : "Cl"}</text>
            {SLOTS.map(([cx, cy], k) => (k === 4 ? null : <circle key={k} cx={250 + cx * 38} cy={110 + cy * 38} r="4.5" className="cb-e" />))}
            <circle r="4.5" className="cb-e move" cx="148" cy="110" style={{ transform: go ? "translateX(64px)" : "none" }} />
            {go && <text x="180" y="62" textAnchor="middle" className="cb-hero-note">+ ⟷ −</text>}
          </g>
        )}
        {kind === "cov" && (
          <g>
            <g style={{ transform: go ? "translateX(24px)" : "none" }} className="cb-slide">
              <circle cx="120" cy="110" r="38" className="cb-shell" />
              <circle cx="120" cy="110" r="8" className="cb-nuc" />
            </g>
            <g style={{ transform: go ? "translateX(-24px)" : "none" }} className="cb-slide">
              <circle cx="240" cy="110" r="38" className="cb-shell b" />
              <circle cx="240" cy="110" r="8" className="cb-nuc b" />
            </g>
            <circle r="4.5" className="cb-e move" cx="158" cy="110" style={{ transform: go ? "translate(22px,-12px)" : "none" }} />
            <circle r="4.5" className="cb-e move" cx="202" cy="110" style={{ transform: go ? "translate(-22px,12px)" : "none" }} />
            <text x="180" y="176" textAnchor="middle" className="cb-hero-lbl">{go ? "H–H" : "H     H"}</text>
          </g>
        )}
        {kind === "metal" && (
          <g>
            {Array.from({ length: 15 }, (_, k) => {
              const c = k % 5, r = Math.floor(k / 5);
              return (
                <g key={k}>
                  <circle cx={60 + c * 60} cy={55 + r * 55} r="14" className="cb-metal-ion" />
                  <text x={60 + c * 60} y={60 + r * 55} textAnchor="middle" className="cb-sym small">+</text>
                </g>
              );
            })}
            {WANDER.map(([dx, dy], k) => (
              <circle key={k} cx={90 + (k % 4) * 60} cy={82 + Math.floor(k / 4) * 55} r="4.5" className="cb-e wander" style={{ "--dx": `${dx}px`, "--dy": `${dy}px`, animationDelay: `${k * -0.35}s` }} />
            ))}
          </g>
        )}
      </svg>
      <div className="pc-ctl-chips">
        <button className={`pc-chipbtn${kind === "ionic" ? " active" : ""}`} onClick={() => pick("ionic")}>🧂 Transfer</button>
        <button className={`pc-chipbtn${kind === "cov" ? " active" : ""}`} onClick={() => pick("cov")}>🤝 Share</button>
        <button className={`pc-chipbtn${kind === "metal" ? " active" : ""}`} onClick={() => pick("metal")}>🌊 Pool</button>
      </div>
      {kind !== "metal" && (
        <div className="pc-row" style={{ justifyContent: "center" }}>
          <button className="pc-btn" onClick={() => setGo((g) => !g)}>{go ? "Reset" : kind === "ionic" ? "Move the electron" : "Bring them together"}</button>
        </div>
      )}
      <div className="gs-hero-caption">{caption}</div>
    </div>
  );
}

/* ---------- four substances ---------- */

export function FourSubstances() {
  const [id, setId] = useState("salt");
  const [why, setWhy] = useState(false);
  const s = SUBSTANCES.find((x) => x.id === id);
  return (
    <div className="pc-panel">
      <div className="pc-ctl-chips">
        {SUBSTANCES.map((x) => (
          <button key={x.id} className={`pc-chipbtn${id === x.id ? " active" : ""}`} onClick={() => { setId(x.id); setWhy(false); }}>{x.ic} {x.name.split(" (")[0]}</button>
        ))}
      </div>
      <div className="cb-subst al-pop" key={id}>
        <div className="cb-subst-ic">{s.ic}</div>
        <div className="cb-subst-body">
          <h4>{s.name}</h4>
          <div className="cb-prop"><span>Melting point</span><b>{s.mp}</b></div>
          <div className="cb-prop"><span>Hardness</span><b>{s.hard}</b></div>
          <div className="cb-prop"><span>Conducts electricity?</span><b>{s.cond}</b></div>
        </div>
      </div>
      {!why ? (
        <div className="pc-row"><button className="pc-btn" onClick={() => setWhy(true)}>What holds it together?</button></div>
      ) : (
        <div className="pc-callout al-pop"><div className="pc-callout-label">{s.bond}</div><p>{s.why}</p></div>
      )}
    </div>
  );
}

/* ---------- energy against distance ---------- */

const D_E = 436, R_E = 74, A_M = 0.0194; // H₂: depth in kJ mol⁻¹, bond length in pm
const morse = (r) => D_E * (1 - Math.exp(-A_M * (r - R_E))) ** 2 - D_E;

export function EnergyLab() {
  const [r, setR] = useState(200);
  const V = morse(r);
  const pts = Array.from({ length: 136 }, (_, i) => { const x = 32 + i * 2; return [x, morse(x)]; });
  const state = r > R_E + 3 ? "Attraction wins: the energy falls as the atoms approach." : r < R_E - 3 ? "Nucleus–nucleus repulsion wins: the energy shoots up." : "The balance point: lowest energy. This is the bond.";
  const gap = (r / 300) * 200; // pixels between nuclei in the picture
  return (
    <div className="pc-panel">
      <p className="pc-note" style={{ marginTop: 0 }}>Drag the slider to bring two hydrogen atoms together and watch the energy of the pair.</p>
      <Slider label="Distance between the nuclei" value={r} min={32} max={300} unit="pm" tone="#22d3ee" onChange={setR} />
      <svg viewBox="0 0 400 90" className="cb-pair" role="img" aria-label={`Two hydrogen atoms ${r} picometres apart`}>
        <circle cx={200 - gap / 2} cy="45" r="30" className="cb-shell" />
        <circle cx={200 + gap / 2} cy="45" r="30" className="cb-shell b" />
        <circle cx={200 - gap / 2} cy="45" r="6" className="cb-nuc" />
        <circle cx={200 + gap / 2} cy="45" r="6" className="cb-nuc b" />
      </svg>
      <Graph
        xMin={0} xMax={300} yMin={-500} yMax={400} xTicks={6} yTicks={6}
        xLabel="distance r (pm)" yLabel="energy (kJ/mol)"
        curves={[{ pts, color: "#22d3ee" }]}
        dot={[r, V]}
        marks={[{ x: R_E, y: -D_E, text: "74 pm", color: "#facc15" }]}
        label="Energy of two hydrogen atoms against their distance apart"
      />
      <Readout items={[["Distance", `${r} pm`, "#22d3ee"], ["Energy", `${Math.round(V)} kJ/mol`, V < 0 ? "#4ade80" : "#fb7185"], ["Minimum", `−436 kJ/mol at 74 pm`, "#facc15"]]} />
      <div className="pc-callout"><div className="pc-callout-label">Reading the curve</div><p>{state} The depth of the well (436 kJ mol⁻¹) is the <b>bond enthalpy</b> of H–H; the position of its bottom (74 pm) is the <b>bond length</b>.</p></div>
      <p className="pc-note">The curve is a standard model (a Morse curve) fitted to H₂: it shows the shape of the idea, not a measurement.</p>
    </div>
  );
}

/* ---------- Lewis dot symbols ---------- */

const DOT_POS = [[0, -1], [1, 0], [0, 1], [-1, 0]]; // top, right, bottom, left
function dotLayout(sym, v) {
  const out = [];
  const place = (side, which) => {
    const [sx, sy] = DOT_POS[side];
    const px = sy !== 0 ? (which ? 6 : -6) : 0;
    const py = sx !== 0 ? (which ? 6 : -6) : 0;
    out.push([sx * 34 + px, sy * 34 + py]);
  };
  if (v === 2 && ["He", "Be", "Mg"].includes(sym)) { place(0, 0); place(0, 1); return out; }
  if (v === 3) { place(0, 0); place(0, 1); place(1, 0); return out; }
  for (let k = 0; k < Math.min(v, 4); k++) place(k, 0);
  for (let k = 0; k < v - 4; k++) place(k, 1);
  return out;
}
const NOBLE_OF = { Li: "He", Na: "Ne", Mg: "Ne", Al: "Ne" };

export function DotLab() {
  const [i, setI] = useState(10);
  const [stable, setStable] = useState(false);
  const e = DOT_ELEMENTS[i];
  const base = dotLayout(e.s, e.v);
  // extra dots for a gained shell go into the empty slots
  const full = e.kind === "gain" ? dotLayout("X", 8) : [];
  const extra = e.kind === "gain" ? full.filter((p) => !base.some((q) => q[0] === p[0] && q[1] === p[1])).slice(0, 8 - e.v) : [];
  const gainN = 8 - e.v;
  let msg;
  let ionLbl = e.s;
  if (e.kind === "lose") { ionLbl = ion(e.s, e.v, true); msg = `${e.name} loses ${e.v} electron${e.v > 1 ? "s" : ""} and gets the electron arrangement of ${NOBLE_OF[e.s]}: ${ionLbl}.`; }
  else if (e.kind === "gain") { ionLbl = ion(e.s, gainN, false); msg = `${e.name} gains ${gainN} electron${gainN > 1 ? "s" : ""} to make eight: ${ionLbl}. It can also reach eight by sharing ${gainN} pair${gainN > 1 ? "s" : ""}.`; }
  else if (e.kind === "share") msg = `${e.name} has ${e.v} valence electrons. It usually shares them to form covalent bonds rather than forming ions.`;
  else if (e.kind === "duplet") msg = "Hydrogen follows the duplet rule: it needs two electrons, the same as helium. It shares one pair (H–H) or gains one electron (H⁻).";
  else msg = `${e.name} already has a full outer shell, so it is very unreactive.`;
  const canChange = e.kind === "lose" || e.kind === "gain";
  return (
    <div className="pc-panel">
      <div className="cb-el-grid">
        {DOT_ELEMENTS.map((x, k) => (
          <button key={x.s} className={`cb-el${k === i ? " on" : ""}`} onClick={() => { setI(k); setStable(false); }}>{x.s}</button>
        ))}
      </div>
      <svg viewBox="-70 -62 140 124" className="cb-dot-svg" role="img" aria-label={`Lewis dot symbol of ${e.name} with ${e.v} valence electrons`}>
        <text x="0" y="14" textAnchor="middle" className="cb-dot-sym">{ionLbl.replace(/[⁺⁻²³]/g, "")}</text>
        {stable && canChange && (
          <text x="30" y="-12" className={`cb-dot-chg ${e.kind === "lose" ? "pos" : "neg"}`}>{ionLbl.replace(/^[A-Za-z]+/, "")}</text>
        )}
        {!(stable && e.kind === "lose") && base.map(([x, y], k) => <circle key={k} cx={x} cy={y} r="4.6" className="cb-dot" />)}
        {stable && e.kind === "gain" && extra.map(([x, y], k) => <circle key={`x${k}`} cx={x} cy={y} r="4.6" className="cb-dot gained" />)}
      </svg>
      <div className="pc-row" style={{ justifyContent: "center" }}>
        {canChange && <button className="pc-btn" onClick={() => setStable((s) => !s)}>{stable ? "Back to the atom" : "Reach a stable octet"}</button>}
      </div>
      <Readout items={[["Valence electrons", String(e.v), "#22d3ee"], ["Tendency", { lose: "Loses electrons", gain: "Gains / shares", share: "Shares", duplet: "Duplet", noble: "Already stable" }[e.kind], "#fb923c"]]} />
      <div className="pc-callout al-pop" key={`${i}-${stable}`}><p>{msg}</p></div>
    </div>
  );
}

/* ---------- Lewis structure builder ---------- */

function countText(sp) {
  const tally = {};
  sp.atoms.forEach((a) => { tally[a.s] = (tally[a.s] || 0) + 1; });
  const parts = Object.entries(tally).map(([s, n]) => `${n} × ${VALENCE[s]} (${s})`);
  const ch = sp.charge === 0 ? "" : sp.charge < 0 ? ` + ${-sp.charge} for the ${-sp.charge}− charge` : ` − ${sp.charge} for the ${sp.charge}+ charge`;
  return `${parts.join(" + ")}${ch} = ${totalElectrons(sp)} electrons`;
}

export function LewisBuilder() {
  const [id, setId] = useState("h2o");
  const [stage, setStage] = useState(0);
  const sp = LEWIS.find((x) => x.id === id);
  const total = totalElectrons(sp);
  const skel = sp.bonds.length * 2;
  const lp1 = sp.atoms.reduce((n, a) => n + a.lp1 * 2, 0);
  const finalLp = sp.atoms.reduce((n, a) => n + a.lp * 2, 0);
  const finalBonds = sp.bonds.reduce((n, b) => n + b[3] * 2, 0);
  const fcs = formalCharges(sp);

  const bondsShown = stage === 0 ? [] : sp.bonds.map(([a, b, o1, o2]) => ({ a, b, o: stage >= 3 ? o2 : o1 }));
  const lpsShown = sp.atoms.map((a) => (stage >= 3 ? a.lp : stage === 2 ? a.lp1 : 0));
  const around = sp.atoms.map((a, i) => 2 * a.lp + sp.bonds.filter((b) => b[0] === i || b[1] === i).reduce((n, b) => n + 2 * b[3], 0));

  const steps = [
    { t: "1. Count the valence electrons", d: countText(sp) },
    { t: "2. Join the atoms with single bonds", d: `${sp.bonds.length} bond${sp.bonds.length > 1 ? "s" : ""} use ${skel} electrons, leaving ${total - skel}.` },
    { t: "3. Complete the octets of the outer atoms", d: lp1 ? `${lp1} electrons go on the outer atoms as lone pairs, leaving ${total - skel - lp1}.` : "Nothing to add yet: hydrogen needs only a duplet." },
    { t: "4. Place what is left on the central atom, and form multiple bonds if it lacks an octet", d: sp.note },
    { t: "5. Check the electron count and the formal charges", d: `Electrons used: ${finalBonds} in bonds + ${finalLp} in lone pairs = ${finalBonds + finalLp} of ${total}. Formal charges add up to ${fcs.reduce((a, b) => a + b, 0)}, which is the charge on ${sp.f}.` },
  ];

  return (
    <div className="pc-panel">
      <div className="pc-ctl-chips">
        {LEWIS.map((x) => <button key={x.id} className={`pc-chipbtn${id === x.id ? " active" : ""}`} onClick={() => { setId(x.id); setStage(0); }}>{x.f}</button>)}
      </div>
      <Mol atoms={sp.atoms} bonds={bondsShown} lps={lpsShown} fc={stage >= 4 ? fcs : null} label={`Lewis structure of ${sp.f}, step ${stage + 1}`} />
      <div className="cb-steps">
        {steps.map((s, k) => (
          <div key={k} className={`cb-step${k === stage ? " now" : k < stage ? " done" : ""}`}>
            <b>{s.t}</b>
            {k <= stage && <span className="al-pop">{s.d}</span>}
          </div>
        ))}
      </div>
      {stage >= 4 && (
        <div className="cb-octet-row">
          {sp.atoms.map((a, i) => (
            <span key={i} className={`cb-octet${around[i] === (a.s === "H" ? 2 : 8) ? " ok" : " warn"}`}>{a.s}: {around[i]} e⁻ {around[i] === (a.s === "H" ? 2 : 8) ? "✓" : "⚠ not a full shell"}</span>
          ))}
        </div>
      )}
      <div className="pc-row">
        <button className="pc-btn ghost" disabled={stage === 0} onClick={() => setStage((s) => s - 1)}>Back</button>
        <button className="pc-btn" disabled={stage === 4} onClick={() => setStage((s) => s + 1)}>{stage === 0 ? "Start building" : "Next step"}</button>
        {stage > 0 && <button className="pc-btn ghost" onClick={() => setStage(0)}>Reset</button>}
      </div>
    </div>
  );
}

/* ---------- formal charge ---------- */

const FC_PRESETS = [
  { id: "nh4", label: "N in NH₄⁺", V: 5, N: 0, B: 8 },
  { id: "nh3", label: "N in NH₃", V: 5, N: 2, B: 6 },
  { id: "h3o", label: "O in H₃O⁺", V: 6, N: 2, B: 6 },
  { id: "co3s", label: "O in CO₃²⁻ (single bond)", V: 6, N: 6, B: 2 },
  { id: "co3d", label: "O in CO₃²⁻ (double bond)", V: 6, N: 4, B: 4 },
];

export function FormalChargeLab() {
  const [V, setV] = useState(5);
  const [N, setN] = useState(0);
  const [B, setB] = useState(8);
  const fc = formalCharge(V, N, B);
  return (
    <div className="pc-panel">
      <Chips items={FC_PRESETS} value={FC_PRESETS.find((p) => p.V === V && p.N === N && p.B === B)?.id} onChange={(pid) => { const p = FC_PRESETS.find((x) => x.id === pid); setV(p.V); setN(p.N); setB(p.B); }} />
      <Slider label="V: valence electrons of the free atom" value={V} min={1} max={8} unit="" tone="#22d3ee" onChange={setV} />
      <Slider label="N: non-bonding (lone-pair) electrons" value={N} min={0} max={8} step={2} unit="" tone="#fb923c" onChange={setN} />
      <Slider label="B: bonding electrons (two per bond)" value={B} min={0} max={8} step={2} unit="" tone="#a78bfa" onChange={setB} />
      <div className="hy-eqline">FC = V − N − ½B = {V} − {N} − ½({B}) = <b>{fc > 0 ? `+${fc}` : fc < 0 ? `−${-fc}` : "0"}</b></div>
      <div className="pc-callout"><p>{fc === 0 ? "A formal charge of 0: the atom owns exactly as many electrons as it had when free." : fc > 0 ? `+${fc}: the atom owns fewer electrons in the structure than it had when free.` : `−${-fc}: the atom owns more electrons in the structure than it had when free.`} The formal charges in a structure add up to the charge on the whole species.</p></div>
    </div>
  );
}
