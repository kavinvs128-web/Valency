import { useState } from "react";
import { Readout } from "../gaseous/LawWidgets.jsx";
import { Chips } from "../hydrogen/shared.jsx";
import Mol from "./LewisSvg.jsx";
import { IONIC_PAIRS, LATTICE_BARS, BORN_HABER, BH_FORMATION, CONDUCT, CARBON_BONDS } from "../../data/bondingData.js";
import { sum } from "./model.js";

const SUB = "₀₁₂₃₄₅₆₇₈₉";
const sub = (n) => (n === 1 ? "" : String(n).split("").map((d) => SUB[d]).join(""));
const SUPD = { 1: "", 2: "²", 3: "³", 4: "⁴" };
const gcd = (a, b) => (b ? gcd(b, a % b) : a);

/* ---------- forming an ionic compound ---------- */

const Dots = ({ n, extra = 0 }) => (
  <span className="cb-dots">
    {Array.from({ length: n }, (_, k) => <i key={k} />)}
    {Array.from({ length: extra }, (_, k) => <i key={`g${k}`} className="gained" />)}
  </span>
);

export function IonicLab() {
  const [pid, setPid] = useState("nacl");
  const [step, setStep] = useState(0);
  const p = IONIC_PAIRS.find((x) => x.id === pid);
  const a = p.mv, b = 8 - p.nv;
  const g = gcd(a, b);
  const nM = b / g, nN = a / g;
  const formula = `${p.metal}${sub(nM)}${p.nonmetal}${sub(nN)}`;
  const pairs = IONIC_PAIRS.map((x) => ({ id: x.id, label: `${x.metal} + ${x.nonmetal}` }));
  const text = [
    `${p.metal} has ${p.mv} valence electron${p.mv > 1 ? "s" : ""}; ${p.nonmetal} has ${p.nv}. Metals tend to lose their few outer electrons; non-metals tend to gain electrons to complete an octet.`,
    `${p.metal} loses ${a} electron${a > 1 ? "s" : ""} and becomes ${p.metal}${SUPD[a]}⁺, with the full shell beneath.`,
    `Each ${p.nonmetal} gains ${b} electron${b > 1 ? "s" : ""} and becomes ${p.nonmetal}${SUPD[b]}⁻, with eight electrons.`,
    `The compound must be neutral: ${nM} × (+${a}) + ${nN} × (−${b}) = 0, so the formula is ${formula}. The ions pack into a lattice.`,
  ][step];
  return (
    <div className="pc-panel">
      <Chips items={pairs} value={pid} onChange={(v) => { setPid(v); setStep(0); }} />
      <div className="cb-ion-row">
        <div className={`cb-ion-box${step >= 1 ? " ion" : ""}`}>
          <b>{step >= 1 ? `${p.metal}${SUPD[a]}⁺` : p.metal}</b>
          {nM > 1 && step >= 3 && <em>× {nM}</em>}
          <Dots n={step >= 1 ? 0 : p.mv} />
          <span>{step >= 1 ? "outer electrons given away" : `${p.mv} valence e⁻`}</span>
        </div>
        <div className="cb-ion-arrow">{step === 1 || step === 2 ? "e⁻ ➜" : step === 3 ? "⟷" : "·"}</div>
        <div className={`cb-ion-box${step >= 2 ? " ion neg" : ""}`}>
          <b>{step >= 2 ? `${p.nonmetal}${SUPD[b]}⁻` : p.nonmetal}</b>
          {nN > 1 && step >= 3 && <em>× {nN}</em>}
          <Dots n={p.nv} extra={step >= 2 ? b : 0} />
          <span>{step >= 2 ? "full octet" : `${p.nv} valence e⁻`}</span>
        </div>
      </div>
      <div className="pc-callout al-pop" key={`${pid}-${step}`}><p>{text}</p></div>
      {step === 3 && (
        <div className="cb-lattice" aria-label="A small ionic lattice">
          {Array.from({ length: 20 }, (_, k) => { const r = Math.floor(k / 5), c = k % 5; const pos = (r + c) % 2 === 0; return <span key={k} className={pos ? "pos" : "neg"}>{pos ? "+" : "−"}</span>; })}
        </div>
      )}
      <div className="pc-row">
        <button className="pc-btn ghost" disabled={step === 0} onClick={() => setStep((s) => s - 1)}>Back</button>
        <button className="pc-btn" disabled={step === 3} onClick={() => setStep((s) => s + 1)}>{step === 0 ? "Transfer the electrons" : "Next"}</button>
      </div>
    </div>
  );
}

/* ---------- lattice enthalpy bars ---------- */

export function LatticeBars() {
  const [i, setI] = useState(1);
  const max = 3791;
  const cur = LATTICE_BARS[i];
  return (
    <div className="pc-panel">
      <p className="pc-note" style={{ marginTop: 0 }}>Energy released when gaseous ions pack into the solid (size of the lattice enthalpy). Tap a bar.</p>
      <div className="cb-bars">
        {LATTICE_BARS.map((b, k) => (
          <button key={b.f} className={`cb-bar-row${k === i ? " on" : ""}`} onClick={() => setI(k)}>
            <span className="cb-bar-name">{b.f}</span>
            <span className="cb-bar-track"><span className="cb-bar-fill" style={{ width: `${(b.v / max) * 100}%`, background: b.c }} /></span>
            <span className="cb-bar-val">{b.v}</span>
          </button>
        ))}
      </div>
      <div className="pc-callout al-pop" key={i}><div className="pc-callout-label">Lattice enthalpy</div><p><b>{cur.f}</b> ({cur.note}): {cur.v} kJ mol⁻¹. {cur.v > 2000 ? "Ions with a 2+ or 2− charge attract each other far more strongly, so more energy is released and the solid is harder to melt." : "Singly charged ions: a weaker attraction, so a lower lattice enthalpy. Smaller ions (LiF) pack closer and score higher than larger ones (KBr)."}</p></div>
      <p className="pc-note">Typical data-table values, rounded. Lattice enthalpy grows with ion charge and falls as the ions get bigger.</p>
    </div>
  );
}

/* ---------- Born–Haber cycle ---------- */

export function BornHaber() {
  const [k, setK] = useState(0);
  const [hide, setHide] = useState(false);
  const [peek, setPeek] = useState(false);
  const steps = BORN_HABER;
  const shown = hide && !peek ? Math.min(k, 4) : k;
  const cum = [0];
  steps.forEach((s) => cum.push(cum[cum.length - 1] + s.dH));
  const topV = 760, botV = -440, H = 300;
  const Y = (v) => 14 + ((topV - v) / (topV - botV)) * (H - 28);
  const known = sum(steps.slice(0, 4).map((s) => s.dH));
  const answer = BH_FORMATION - known;
  return (
    <div className="pc-panel">
      <p className="pc-note" style={{ marginTop: 0 }}>Hess's law: going from the elements to NaCl(s) by the direct route or by five steps must give the same total. Add the steps one at a time.</p>
      <svg viewBox="0 0 440 300" className="cb-bh" role="img" aria-label="Born-Haber cycle energy staircase for sodium chloride">
        <line x1="56" x2="420" y1={Y(0)} y2={Y(0)} className="cb-bh-zero" />
        <text x="50" y={Y(0) + 4} textAnchor="end" className="cb-bh-ax">0</text>
        {steps.slice(0, shown).map((s, i) => {
          const x = 70 + i * 66;
          const y1 = Y(cum[i]), y2 = Y(cum[i + 1]);
          return (
            <g key={s.id}>
              <line x1={x} x2={x + 50} y1={y1} y2={y1} className="cb-bh-lvl" />
              <rect x={x + 18} y={Math.min(y1, y2)} width="14" height={Math.abs(y2 - y1)} fill={s.color} opacity=".85" rx="3" />
              <line x1={x} x2={x + 50} y1={y2} y2={y2} className="cb-bh-lvl" />
              <text x={x + 25} y={y2 + (s.dH > 0 ? -6 : 14)} textAnchor="middle" className="cb-bh-num" style={{ fill: s.color }}>{s.dH > 0 ? "+" : "−"}{Math.abs(s.dH)}</text>
            </g>
          );
        })}
        {(!hide || peek) && shown === 5 && (
          <g>
            <line x1="52" x2="52" y1={Y(0)} y2={Y(BH_FORMATION)} className="cb-bh-direct" />
            <text x="62" y={Y(BH_FORMATION) - 4} className="cb-bh-ax">ΔHf = −411</text>
          </g>
        )}
        {hide && !peek && k === 5 && <text x="300" y="40" className="cb-bh-ax" textAnchor="middle">?</text>}
      </svg>
      <div className="cb-bh-list">
        {steps.map((s, i) => (
          <div key={s.id} className={`cb-bh-item${i < shown ? " on" : ""}`} style={{ "--c": s.color }}>
            <b>{s.label}</b><span>{s.eq}</span><i>{i === 4 && hide && !peek ? "?" : `${s.dH > 0 ? "+" : "−"}${Math.abs(s.dH)} kJ`}</i>
          </div>
        ))}
      </div>
      <Readout items={[["Steps added", `${shown} of 5`, "#22d3ee"], ["Running total", `${cum[shown] > 0 ? "+" : cum[shown] < 0 ? "−" : ""}${Math.abs(cum[shown])} kJ`, "#facc15"], ["ΔHf (NaCl)", "−411 kJ", "#4ade80"]]} />
      <div className="pc-row">
        <button className="pc-btn" disabled={k >= 5} onClick={() => setK((n) => n + 1)}>{k === 0 ? "Add the first step" : "Add the next step"}</button>
        <button className="pc-btn ghost" onClick={() => { setK(0); setPeek(false); }}>Reset</button>
        <button className={`pc-chipbtn${hide ? " active" : ""}`} onClick={() => { setHide((h) => !h); setPeek(false); }}>🎯 Challenge: find the lattice enthalpy</button>
      </div>
      {hide && (
        <div className="pc-callout al-pop">
          <div className="pc-callout-label">Hess's law</div>
          <p>ΔHf = ΔHsub + IE + ½D + EA + lattice. The first four steps add to {known > 0 ? "+" : ""}{known} kJ, so lattice = −411 − ({known}) = ?</p>
          {!peek ? <button className="pc-btn" onClick={() => { setPeek(true); setK(5); }}>Show the answer</button> : <p><b>lattice enthalpy = {answer} kJ mol⁻¹</b></p>}
        </div>
      )}
      <p className="pc-note">Extra: the Born–Haber cycle is named in the notes, with typical data-table values used here to show the idea.</p>
    </div>
  );
}

/* ---------- does it conduct? ---------- */

const STATE_LABELS = [{ id: "solid", label: "Solid" }, { id: "molten", label: "Molten" }, { id: "water", label: "Dissolved in water" }];

export function ConductivityLab() {
  const [sid, setSid] = useState("nacl");
  const [state, setState] = useState("solid");
  const sub = CONDUCT.find((x) => x.id === sid);
  const [on, why] = sub[state];
  return (
    <div className="pc-panel">
      <Chips items={CONDUCT.map((c) => ({ id: c.id, label: c.name }))} value={sid} onChange={setSid} />
      <Chips items={STATE_LABELS} value={state} onChange={setState} tone="o" />
      <div className="cb-circuit">
        <div className={`cb-bulb${on ? " lit" : ""}`}>{on === null ? "—" : "💡"}</div>
        <div className="cb-circuit-txt">
          <b>{on === null ? "Not possible" : on ? "The bulb lights: it conducts" : "The bulb stays dark"}</b>
          <span className="al-pop" key={`${sid}-${state}`}>{why}</span>
        </div>
      </div>
    </div>
  );
}

/* ---------- shared pairs ---------- */

const SHARED = [
  { id: "h2", f: "H₂", type: "Single bond", pairs: 1, len: 74, enth: 436, atoms: ["H", "H"], lp: 0, o: 1 },
  { id: "f2", f: "F₂", type: "Single bond", pairs: 1, len: 143, enth: 159, atoms: ["F", "F"], lp: 3, o: 1 },
  { id: "o2", f: "O₂", type: "Double bond", pairs: 2, len: 121, enth: 498, atoms: ["O", "O"], lp: 2, o: 2 },
  { id: "n2", f: "N₂", type: "Triple bond", pairs: 3, len: 110, enth: 945, atoms: ["N", "N"], lp: 1, o: 3 },
];

export function SharedPairs() {
  const [id, setId] = useState("h2");
  const m = SHARED.find((x) => x.id === id);
  const atoms = [{ s: m.atoms[0], x: 95, y: 100 }, { s: m.atoms[1], x: 205, y: 100 }];
  return (
    <div className="pc-panel">
      <Chips items={SHARED.map((s) => ({ id: s.id, label: s.f }))} value={id} onChange={setId} />
      <Mol atoms={atoms} bonds={[{ a: 0, b: 1, o: m.o }]} lps={[m.lp, m.lp]} label={`Lewis structure of ${m.f}`} />
      <Readout items={[["Bond", m.type, "#22d3ee"], ["Shared pairs", String(m.pairs), "#fb923c"], ["Bond length", `${m.len} pm`, "#4ade80"], ["Bond enthalpy", `${m.enth} kJ/mol`, "#a78bfa"]]} />
      <p className="pc-note">Typical data-table values. Each shared pair is a pair of electrons attracted by both nuclei.</p>
    </div>
  );
}

/* ---------- coordinate bonds ---------- */

const MH = (x, y) => ({ s: "H", x, y });
const COORD = [
  {
    id: "nh4", f: "NH₃ + H⁺ → NH₄⁺", donor: "NH₃", acc: "H⁺", prod: "NH₄⁺",
    D: { atoms: [{ s: "N", x: 150, y: 90 }, MH(80, 150), MH(150, 170), MH(220, 150)], bonds: [[0, 1], [0, 2], [0, 3]], lps: [1, 0, 0, 0] },
    A: { atoms: [{ s: "H⁺", x: 150, y: 100 }], bonds: [], lps: [0] },
    P: { atoms: [{ s: "N", x: 150, y: 100 }, MH(150, 28), MH(150, 172), MH(72, 100), MH(228, 100)], bonds: [[0, 1, true], [0, 2], [0, 3], [0, 4]], lps: [0, 0, 0, 0, 0] },
    text: "Nitrogen has a lone pair and H⁺ has an empty orbital. Nitrogen donates both electrons; once formed, all four N–H bonds in NH₄⁺ are identical.",
  },
  {
    id: "h3o", f: "H₂O + H⁺ → H₃O⁺", donor: "H₂O", acc: "H⁺", prod: "H₃O⁺",
    D: { atoms: [{ s: "O", x: 150, y: 80 }, MH(80, 145), MH(220, 145)], bonds: [[0, 1], [0, 2]], lps: [2, 0, 0] },
    A: { atoms: [{ s: "H⁺", x: 150, y: 100 }], bonds: [], lps: [0] },
    P: { atoms: [{ s: "O", x: 150, y: 90 }, MH(80, 150), MH(150, 175), MH(220, 150)], bonds: [[0, 1, true], [0, 2], [0, 3]], lps: [1, 0, 0, 0] },
    text: "Oxygen donates one of its two lone pairs to H⁺, forming the hydronium ion that makes water acidic.",
  },
  {
    id: "bf3", f: "NH₃ + BF₃ → H₃N→BF₃", donor: "NH₃", acc: "BF₃", prod: "H₃N→BF₃",
    D: { atoms: [{ s: "N", x: 150, y: 90 }, MH(80, 150), MH(150, 170), MH(220, 150)], bonds: [[0, 1], [0, 2], [0, 3]], lps: [1, 0, 0, 0] },
    A: { atoms: [{ s: "B", x: 150, y: 100 }, { s: "F", x: 150, y: 30 }, { s: "F", x: 88, y: 140 }, { s: "F", x: 212, y: 140 }], bonds: [[0, 1], [0, 2], [0, 3]], lps: [0, 3, 3, 3] },
    P: { atoms: [{ s: "N", x: 98, y: 100 }, MH(52, 40), MH(52, 160), MH(100, 172), { s: "B", x: 200, y: 100 }, { s: "F", x: 248, y: 40 }, { s: "F", x: 248, y: 160 }, { s: "F", x: 200, y: 172 }], bonds: [[0, 4, true], [0, 1], [0, 2], [0, 3], [4, 5], [4, 6], [4, 7]], lps: [0, 0, 0, 0, 0, 3, 3, 3] },
    text: "Boron in BF₃ has an incomplete octet (an empty orbital). Ammonia donates its lone pair to complete it.",
  },
];

const molProps = (m) => ({ atoms: m.atoms, bonds: m.bonds.map(([a, b, dash]) => ({ a, b, o: 1, dash: !!dash })), lps: m.lps });

export function CoordinateLab() {
  const [id, setId] = useState("nh4");
  const [done, setDone] = useState(false);
  const c = COORD.find((x) => x.id === id);
  return (
    <div className="pc-panel">
      <Chips items={COORD.map((x) => ({ id: x.id, label: x.f }))} value={id} onChange={(v) => { setId(v); setDone(false); }} />
      {!done ? (
        <div className="cb-coord">
          <figure><Mol {...molProps(c.D)} label={`Donor ${c.donor}`} /><figcaption>Donor: {c.donor}<br /><small>has a lone pair</small></figcaption></figure>
          <div className="cb-coord-op">+</div>
          <figure><Mol {...molProps(c.A)} label={`Acceptor ${c.acc}`} /><figcaption>Acceptor: {c.acc}<br /><small>has an empty orbital</small></figcaption></figure>
        </div>
      ) : (
        <div className="cb-coord one al-pop">
          <figure><Mol {...molProps(c.P)} label={`Product ${c.prod}`} /><figcaption>{c.prod}<br /><small>dashed bond = coordinate bond, donor ➜ acceptor</small></figcaption></figure>
        </div>
      )}
      <div className="pc-row" style={{ justifyContent: "center" }}>
        <button className="pc-btn" onClick={() => setDone((d) => !d)}>{done ? "Undo" : "Donate the lone pair ➜"}</button>
      </div>
      <div className="pc-callout"><p>{c.text}</p></div>
    </div>
  );
}

/* ---------- metal or salt under the hammer ---------- */

export function MetalLab() {
  const [hit, setHit] = useState({ ionic: false, metal: false });
  const cells = Array.from({ length: 24 }, (_, k) => ({ r: Math.floor(k / 6), c: k % 6 }));
  const ionSign = (r, c, shifted) => ((r === 1 && shifted ? c - 1 : c) + r) % 2 === 0;
  return (
    <div className="pc-panel">
      <div className="cb-hammer-grid">
        <div>
          <h4 className="cb-hm-title">🧂 Ionic crystal</h4>
          <div className={`cb-crystal${hit.ionic ? " broke" : ""}`}>
            {cells.map(({ r, c }) => {
              const pos = ionSign(r, c, hit.ionic);
              const shifted = hit.ionic && r === 1;
              return <span key={`${r}-${c}`} className={`cb-ion ${pos ? "pos" : "neg"}${shifted ? " shifted clash" : ""}`}>{pos ? "+" : "−"}</span>;
            })}
          </div>
          <p className="pc-note">{hit.ionic ? "A layer slid by one ion: like charges now face each other, repel, and the crystal splits. Brittle!" : "Alternating + and − ions: strong attraction in every direction."}</p>
          <button className="pc-btn" onClick={() => setHit((h) => ({ ...h, ionic: !h.ionic }))}>{hit.ionic ? "Repair" : "🔨 Hit it"}</button>
        </div>
        <div>
          <h4 className="cb-hm-title">🔶 Metal</h4>
          <div className={`cb-crystal metal${hit.metal ? " bent" : ""}`}>
            {cells.map(({ r, c }) => <span key={`${r}-${c}`} className={`cb-ion pos${hit.metal && r === 1 ? " shifted" : ""}`}>+</span>)}
            {Array.from({ length: 14 }, (_, k) => <i key={k} className="cb-sea" style={{ left: `${6 + ((k * 37) % 88)}%`, top: `${8 + ((k * 53) % 84)}%`, animationDelay: `${k * -0.3}s` }} />)}
          </div>
          <p className="pc-note">{hit.metal ? "The layer slid, but the sea of electrons still surrounds every ion: the metal bends and stays whole. Malleable!" : "Positive ions in a sea of delocalised electrons that belongs to all of them."}</p>
          <button className="pc-btn" onClick={() => setHit((h) => ({ ...h, metal: !h.metal }))}>{hit.metal ? "Repair" : "🔨 Hit it"}</button>
        </div>
      </div>
    </div>
  );
}

/* ---------- bond order, length and strength ---------- */

export function BondOrderLab() {
  const [id, setId] = useState("double");
  const cur = CARBON_BONDS.find((b) => b.id === id);
  return (
    <div className="pc-panel">
      <Chips items={CARBON_BONDS.map((b) => ({ id: b.id, label: `${b.label} (order ${b.order})` }))} value={id} onChange={setId} />
      <Mol atoms={[{ s: "C", x: 100, y: 100 }, { s: "C", x: 200, y: 100 }]} bonds={[{ a: 0, b: 1, o: cur.order }]} lps={[0, 0]} label={`A ${cur.label} bond`} />
      <div className="cb-compare">
        <div>
          <h4>Bond length (pm): shorter with higher order</h4>
          {CARBON_BONDS.map((b) => (
            <div key={b.id} className={`cb-cmp-row${b.id === id ? " on" : ""}`}><span>{b.label}</span><span className="cb-bar-track"><span className="cb-bar-fill" style={{ width: `${(b.length / 154) * 100}%`, background: "#22d3ee" }} /></span><b>{b.length}</b></div>
          ))}
        </div>
        <div>
          <h4>Bond enthalpy (kJ/mol): stronger with higher order</h4>
          {CARBON_BONDS.map((b) => (
            <div key={b.id} className={`cb-cmp-row${b.id === id ? " on" : ""}`}><span>{b.label}</span><span className="cb-bar-track"><span className="cb-bar-fill" style={{ width: `${(b.enthalpy / 839) * 100}%`, background: "#fb923c" }} /></span><b>{b.enthalpy}</b></div>
          ))}
        </div>
      </div>
      <div className="pc-callout"><p>{cur.label} (for example in {cur.ex}): bond order {cur.order}, length {cur.length} pm, enthalpy {cur.enthalpy} kJ mol⁻¹. For the same pair of atoms, a higher bond order means a <b>shorter, stronger</b> bond.</p></div>
      <p className="pc-note">Typical average data-table values.</p>
    </div>
  );
}

/* ---------- resonance ---------- */

const RES = {
  co3: {
    f: "CO₃²⁻",
    atoms: [{ s: "C", x: 150, y: 100 }, { s: "O", x: 150, y: 30 }, { s: "O", x: 90, y: 138 }, { s: "O", x: 210, y: 138 }],
    pairs: [[0, 1], [0, 2], [0, 3]],
    lengths: [["C–O single", 143, "#fb923c"], ["C=O double", 122, "#a78bfa"], ["Carbonate ion", 129, "#4ade80"]],
    text: "Each of the three structures puts the double bond on a different oxygen, but the real ion has three identical C–O bonds, each between a single and a double bond. Every oxygen carries −⅔.",
    hybridFc: ["0", "−⅔", "−⅔", "−⅔"],
    structs: 3,
  },
  o3: {
    f: "O₃",
    atoms: [{ s: "O", x: 80, y: 130 }, { s: "O", x: 150, y: 65 }, { s: "O", x: 220, y: 130 }],
    pairs: [[0, 1], [1, 2]],
    lengths: [["O–O single", 148, "#fb923c"], ["O=O double", 121, "#a78bfa"], ["Ozone", 128, "#4ade80"]],
    text: "Ozone can be drawn with the double bond on either side. In reality both O–O bonds are equal in length, so the molecule is a hybrid of the two.",
    hybridFc: ["−½", "+", "−½"],
    structs: 2,
  },
};

function resStruct(m, k) {
  const bonds = m.pairs.map(([a, b], i) => ({ a, b, o: i === k ? 2 : 1 }));
  if (m === RES.co3) {
    const lps = [0, 0, 0, 0].map((_, i) => (i === 0 ? 0 : i - 1 === k ? 2 : 3));
    const fc = [0, 0, 0, 0].map((_, i) => (i === 0 ? 0 : i - 1 === k ? 0 : -1));
    return { bonds, lps, fc };
  }
  // ozone: structure 0 has the double bond on the left, structure 1 on the right
  const lps = k === 0 ? [2, 1, 3] : [3, 1, 2];
  const fc = k === 0 ? [0, 1, -1] : [-1, 1, 0];
  return { bonds, lps, fc };
}

export function ResonanceLab() {
  const [id, setId] = useState("co3");
  const [view, setView] = useState(0); // 0..structs-1 = structure, -1 = hybrid
  const m = RES[id];
  const hybrid = view === -1;
  const data = hybrid
    ? { bonds: m.pairs.map(([a, b]) => ({ a, b, o: 1, partial: true })), lps: m.atoms.map((_, i) => (id === "co3" ? (i === 0 ? 0 : 3) : i === 1 ? 1 : 3)), fc: m.hybridFc }
    : resStruct(m, view);
  const views = [...Array.from({ length: m.structs }, (_, i) => ({ id: i, label: `Structure ${i + 1}` })), { id: -1, label: "Resonance hybrid" }];
  return (
    <div className="pc-panel">
      <Chips items={[{ id: "co3", label: "CO₃²⁻" }, { id: "o3", label: "O₃" }]} value={id} onChange={(v) => { setId(v); setView(0); }} />
      <div className="pc-ctl-chips">
        {views.map((v) => <button key={v.id} className={`pc-chipbtn${view === v.id ? " active" : ""}`} onClick={() => setView(v.id)}>{v.label}</button>)}
      </div>
      <Mol atoms={m.atoms} bonds={data.bonds} lps={data.lps} fc={data.fc} label={`${m.f}: ${hybrid ? "resonance hybrid" : `contributing structure ${view + 1}`}`} />
      <div className="cb-compare single">
        <div>
          <h4>Measured bond lengths (pm)</h4>
          {m.lengths.map(([name, len, c], i) => (
            <div key={name} className={`cb-cmp-row${hybrid && i === 2 ? " on" : ""}`}><span style={{ width: 110 }}>{name}</span><span className="cb-bar-track"><span className="cb-bar-fill" style={{ width: `${(len / 150) * 100}%`, background: c }} /></span><b>{len}</b></div>
          ))}
        </div>
      </div>
      <div className="pc-callout al-pop" key={`${id}-${view}`}><div className="pc-callout-label">{hybrid ? "The resonance hybrid" : "A contributing structure"}</div><p>{hybrid ? m.text : "This is only one way to draw it. Click the others, then the resonance hybrid."}</p></div>
      <div className="pc-callout purple"><div className="pc-callout-label">Common mistake</div><p>The molecule does <b>not</b> flip rapidly between structures. The real molecule is one steady structure, the hybrid, and it is more stable than any single drawing.</p></div>
      <p className="pc-note">Typical bond-length values from data tables.</p>
    </div>
  );
}

