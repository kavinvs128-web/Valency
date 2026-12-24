import { useState } from "react";
import { RotateCcw, Zap, Minus, Plus } from "lucide-react";
import { LAB_PAIRS, OILRIG_CARDS, AGENT_REACTIONS, OX_COMPOUNDS } from "../../data/redoxData.js";

const signed = (v) => (v > 0 ? `+${v}` : v < 0 ? `−${-v}` : "0");

/* ---------- hero: electrons jumping from zinc to the copper ion ---------- */

export function RedoxHero() {
  return (
    <svg viewBox="0 0 400 360" role="img" aria-label="Electrons moving from a zinc atom to a copper ion">
      <circle cx="90" cy="180" r="78" className="bc-ring" />
      <circle cx="310" cy="180" r="78" className="bc-ring" />
      <circle cx="90" cy="180" r="52" fill="#fb923c" className="bc-breathe" />
      <circle cx="310" cy="180" r="52" fill="#22d3ee" className="bc-breathe late" />
      <text x="90" y="189" textAnchor="middle" className="bc-svg-big">Zn</text>
      <text x="310" y="189" textAnchor="middle" className="bc-svg-big">Cu²⁺</text>
      <path id="bc-e-path" d="M96 112 Q200 20 304 112" fill="none" className="bc-ring" />
      {[0, 1.3].map((delay) => (
        <g key={delay} className="bc-smil">
          <circle r="14" fill="#facc15">
            <animateMotion dur="2.6s" begin={`${delay}s`} repeatCount="indefinite" path="M96 112 Q200 20 304 112" />
          </circle>
          <text y="5" textAnchor="middle" className="bc-svg-e">e⁻
            <animateMotion dur="2.6s" begin={`${delay}s`} repeatCount="indefinite" path="M96 112 Q200 20 304 112" />
          </text>
        </g>
      ))}
      <text x="90" y="290" textAnchor="middle" className="bc-svg-note" fill="var(--or)">loses e⁻</text>
      <text x="90" y="316" textAnchor="middle" className="bc-svg-note" fill="var(--or)">OXIDISED</text>
      <text x="310" y="290" textAnchor="middle" className="bc-svg-note" fill="var(--cy)">gains e⁻</text>
      <text x="310" y="316" textAnchor="middle" className="bc-svg-note" fill="var(--cy)">REDUCED</text>
    </svg>
  );
}

/* ---------- beaker lab ---------- */

const IONS = [[118, 196], [262, 214], [100, 252], [284, 262], [136, 286], [244, 290], [266, 170], [112, 160]];

export function ElectronLab({ onDone }) {
  const [id, setId] = useState("zn");
  const [dipped, setDipped] = useState(false);
  const [seen, setSeen] = useState([]);
  const p = LAB_PAIRS.find((x) => x.id === id);

  const pick = (next) => { setId(next); setDipped(false); };
  const run = () => {
    if (dipped) { setDipped(false); return; }
    setDipped(true);
    if (!seen.includes(id)) {
      const all = [...seen, id];
      setSeen(all);
      if (all.length === LAB_PAIRS.length) onDone?.();
    }
  };

  return (
    <div className="pc-panel">
      <div className="pc-ctl-chips">
        {LAB_PAIRS.map((x) => (
          <button key={x.id} className={`pc-chipbtn${id === x.id ? " active" : ""}`} onClick={() => pick(x.id)}>
            {x.label}{seen.includes(x.id) ? " ✓" : ""}
          </button>
        ))}
      </div>
      <div className="bc-cols">
        <svg viewBox="0 0 380 340" className={`bc-beaker${dipped ? " on" : ""}`} key={id} role="img" aria-label={`${p.label} beaker`}>
          <path d="M70 130 H310 V296 Q310 318 288 318 H92 Q70 318 70 296 Z" className="bc-liquid" style={{ fill: dipped ? p.to : p.from }} />
          <path d="M70 70 V296 Q70 318 92 318 H288 Q310 318 310 296 V70" className="bc-glass" />
          <g className="bc-rod">
            <rect x="166" y="6" width="48" height="240" rx="8" fill={p.rod} />
            <text x="190" y="36" textAnchor="middle" className="bc-svg-rod">{p.metal}</text>
            <g className="bc-coat">
              <path d="M166 150 q-12 10 -2 22 q-14 12 0 24 q-12 14 2 24 q-6 26 24 26 q30 0 24-26 q14-10 2-24 q14-12 0-24 q10-12-2-22 Z" fill={p.deposit} />
            </g>
          </g>
          {IONS.map(([x, y], i) => (
            <g key={`${x}-${y}`} className="bc-ion" style={{ "--dx": `${190 - x}px`, "--dy": `${200 - y}px`, "--i": i }}>
              <circle cx={x} cy={y} r="17" fill={p.ion === "Ag⁺" ? "#e2e8f0" : "#38bdf8"} />
              <text x={x} y={y + 5} textAnchor="middle" className="bc-svg-e">{p.ion}</text>
            </g>
          ))}
          {[0, 1, 2, 3].map((i) => (
            <circle key={i} cx={i % 2 ? 214 : 166} cy={150 + i * 26} r="7" className="bc-spark" style={{ "--i": i, "--sx": i % 2 ? "34px" : "-34px" }} />
          ))}
        </svg>
        <div>
          <p className="bc-eq">{p.eq}</p>
          <button className="pc-btn" onClick={run}>
            {dipped ? <><RotateCcw size={18} /> Reset the beaker</> : <><Zap size={18} /> Dip the metal</>}
          </button>
          <div className="bc-half ox"><span>Oxidised · OIL</span><b>{p.ox}</b></div>
          <div className="bc-half red"><span>Reduced · RIG</span><b>{p.red}</b></div>
          {dipped && <p className="bc-see">👀 {p.see}</p>}
          <p className="bc-dim">Try all three beakers: {seen.length}/{LAB_PAIRS.length}</p>
        </div>
      </div>
    </div>
  );
}

/* ---------- oxidation or reduction? ---------- */

export function OilRigSorter({ onDone }) {
  const [n, setN] = useState(0);
  const [pick, setPick] = useState(null);
  const [score, setScore] = useState(0);
  const card = OILRIG_CARDS[n];

  const choose = (v) => {
    if (pick) return;
    setPick(v);
    if (v === card.a) setScore((s) => s + 1);
    if (n === OILRIG_CARDS.length - 1) onDone?.();
  };
  const next = () => { setN(n + 1); setPick(null); };
  const restart = () => { setN(0); setPick(null); setScore(0); };

  if (!card) {
    return (
      <div className="pc-panel bc-center">
        <p className="bc-bignum">{score}/{OILRIG_CARDS.length}</p>
        <button className="pc-btn ghost" onClick={restart}><RotateCcw size={16} /> Play again</button>
      </div>
    );
  }

  return (
    <div className="pc-panel bc-center">
      <p className="bc-dim">Card {n + 1} of {OILRIG_CARDS.length} · score {score}</p>
      <div className="bc-card" key={n}>{card.q}</div>
      <div className="bc-two">
        {[["ox", "🔥 Oxidation"], ["red", "❄️ Reduction"]].map(([v, label]) => {
          let cls = "bc-choice";
          if (pick && v === card.a) cls += " ok";
          else if (pick === v) cls += " bad";
          return <button key={v} className={cls} disabled={!!pick} onClick={() => choose(v)}>{label}</button>;
        })}
      </div>
      {pick && (
        <>
          <p className={pick === card.a ? "bc-good" : "bc-warn"}>{pick === card.a ? "Correct. " : "Not quite. "}{card.why}</p>
          <button className="pc-btn" onClick={next}>{n === OILRIG_CARDS.length - 1 ? "See my score" : "Next card"}</button>
        </>
      )}
    </div>
  );
}

/* ---------- who is the agent? ---------- */

export function AgentSpotter({ onDone }) {
  const [n, setN] = useState(0);
  const [step, setStep] = useState("oa"); // oa -> ra -> done
  const [wrong, setWrong] = useState(null);
  const r = AGENT_REACTIONS[n];

  const tap = (s) => {
    if (step === "done") return;
    if (s !== r[step]) { setWrong(s); return; }
    setWrong(null);
    if (step === "oa") setStep("ra");
    else {
      setStep("done");
      if (n === AGENT_REACTIONS.length - 1) onDone?.();
    }
  };
  const next = () => { setN((n + 1) % AGENT_REACTIONS.length); setStep("oa"); setWrong(null); };

  return (
    <div className="pc-panel bc-center">
      <p className="bc-dim">Reaction {n + 1} of {AGENT_REACTIONS.length}</p>
      <p className="bc-eq big">{r.eq}</p>
      <p className="bc-q">
        {step === "oa" && "Tap the OXIDISING agent"}
        {step === "ra" && "Now tap the REDUCING agent"}
        {step === "done" && "Both found!"}
      </p>
      <div className="bc-two">
        {r.species.map((s) => {
          const isOa = step !== "oa" && s === r.oa;
          const isRa = step === "done" && s === r.ra;
          return (
            <button key={s} className={`bc-choice${isOa || isRa ? " ok" : ""}${wrong === s ? " bad" : ""}`} onClick={() => tap(s)}>
              {s}
              {isOa && <span>oxidising agent</span>}
              {isRa && <span>reducing agent</span>}
            </button>
          );
        })}
      </div>
      {wrong && <p className="bc-warn">Not that one. The agent does to the other species the opposite of what happens to itself.</p>}
      {step === "done" && (
        <>
          <p className="bc-good">{r.why}</p>
          <button className="pc-btn" onClick={next}>{n === AGENT_REACTIONS.length - 1 ? "Start over" : "Next reaction"}</button>
        </>
      )}
    </div>
  );
}

/* ---------- oxidation number balance ---------- */

export function OxNumberBuilder({ onDone }) {
  const [id, setId] = useState("kmno4");
  const [x, setX] = useState(0);
  const [solved, setSolved] = useState([]);
  const c = OX_COMPOUNDS.find((o) => o.id === id);
  const total = c.parts.reduce((sum, [, count, v]) => sum + count * (v === null ? x : v), 0);
  const right = x === c.x;

  const pick = (next) => { setId(next); setX(0); };
  const move = (d) => {
    const v = Math.max(-4, Math.min(8, x + d));
    setX(v);
    if (v === c.x && !solved.includes(id)) {
      const all = [...solved, id];
      setSolved(all);
      if (all.length === 3) onDone?.();
    }
  };

  return (
    <div className="pc-panel bc-center">
      <div className="pc-ctl-chips bc-mid">
        {OX_COMPOUNDS.map((o) => (
          <button key={o.id} className={`pc-chipbtn${id === o.id ? " active" : ""}`} onClick={() => pick(o.id)}>
            {o.f}{solved.includes(o.id) ? " ✓" : ""}
          </button>
        ))}
      </div>
      <p className="bc-q">Change x until the charges add up to {signed(c.charge)}. Here x is the oxidation number of {c.find}.</p>
      <div className="bc-atoms" key={id}>
        {c.parts.map(([el, count, v]) => (
          <div className="bc-atom-group" key={el}>
            <div className="bc-atom-row">
              {Array.from({ length: count }, (_, i) => (
                <span key={i} className={`bc-atom${v === null ? " unknown" : ""}`} style={{ "--i": i }}>{el}</span>
              ))}
            </div>
            <small>{count} × ({v === null ? "x" : signed(v)})</small>
          </div>
        ))}
      </div>
      <div className="bc-stepper">
        <button onClick={() => move(-0.5)} aria-label="Lower x"><Minus size={22} /></button>
        <b>x = {signed(x)}</b>
        <button onClick={() => move(0.5)} aria-label="Raise x"><Plus size={22} /></button>
      </div>
      <p className={`bc-total${right ? " ok" : ""}`}>Total charge = {signed(total)} {right ? "✓" : `(needs ${signed(c.charge)})`}</p>
      <p className="bc-dim">Solve any three: {Math.min(solved.length, 3)}/3</p>
    </div>
  );
}

/* ---------- one element, two roles ---------- */

const MODES = {
  dis: {
    label: "Disproportionation", eq: "2H₂O₂ → 2H₂O + O₂", levels: [0, -1, -2], el: "O",
    atoms: [{ from: -1, to: -2 }, { from: -1, to: -2 }, { from: -1, to: 0 }, { from: -1, to: 0 }],
    text: "All four oxygens start at −1. Two go down to −2 (in water) and two go up to 0 (in O₂).",
  },
  com: {
    label: "Comproportionation", eq: "Fe + 2Fe³⁺ → 3Fe²⁺", levels: [3, 2, 1, 0], el: "Fe",
    atoms: [{ from: 0, to: 2 }, { from: 3, to: 2 }, { from: 3, to: 2 }],
    text: "Iron metal (0) climbs to +2 while two Fe³⁺ (+3) come down to +2. They meet in the middle.",
  },
};

export function TwoRoles({ onDone }) {
  const [mode, setMode] = useState("dis");
  const [moved, setMoved] = useState(false);
  const [seen, setSeen] = useState([]);
  const m = MODES[mode];
  const top = (level) => m.levels.indexOf(level) * 84 + 20;

  const react = () => {
    if (moved) { setMoved(false); return; }
    setMoved(true);
    if (!seen.includes(mode)) {
      const all = [...seen, mode];
      setSeen(all);
      if (all.length === 2) onDone?.();
    }
  };

  return (
    <div className="pc-panel">
      <div className="pc-ctl-chips">
        {Object.entries(MODES).map(([k, v]) => (
          <button key={k} className={`pc-chipbtn${mode === k ? " active" : ""}`} onClick={() => { setMode(k); setMoved(false); }}>
            {v.label}{seen.includes(k) ? " ✓" : ""}
          </button>
        ))}
      </div>
      <p className="bc-eq">{m.eq}</p>
      <div className="bc-ladder" style={{ height: m.levels.length * 84 }} key={mode}>
        {m.levels.map((l) => (
          <div className="bc-rung" key={l} style={{ top: top(l) + 22 }}><b>{signed(l)}</b></div>
        ))}
        {m.atoms.map((a, i) => (
          <span
            key={i}
            className={`bc-token${moved ? (a.to > a.from ? " up" : " down") : ""}`}
            style={{ top: top(moved ? a.to : a.from), left: `calc(80px + ${i} * min(78px, 17%))` }}
          >
            {m.el}
          </span>
        ))}
      </div>
      <button className="pc-btn" onClick={react}>{moved ? <><RotateCcw size={18} /> Reset</> : <><Zap size={18} /> React</>}</button>
      {moved && <p className="bc-see">{m.text} <span className="bc-up">▲ up = oxidised</span> · <span className="bc-down">▼ down = reduced</span></p>}
    </div>
  );
}
