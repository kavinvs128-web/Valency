import { useState, useEffect, useMemo } from "react";
import { RotateCcw } from "lucide-react";
import { PLEDGES, SCRAMBLE } from "../../data/environmentData.js";

// A fixed "shuffle": the same mixed order every time, so renders stay pure.
function mix(n, seed = 3) {
  const order = Array.from({ length: n }, (_, i) => i);
  let s = seed * 9301 + 49297;
  for (let i = n - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  if (order.every((v, i) => v === i)) order.reverse();
  return order;
}

/* ---------- hero: a planet that gets healthier ---------- */

export function EarthHero({ health }) {
  const smog = Math.max(0, 0.75 - health * 0.75);
  const trees = Math.round(health * 6);
  return (
    <div className="ev-hero-visual">
      <svg viewBox="0 0 400 400" role="img" aria-label={`Planet health ${Math.round(health * 100)} percent`}>
        <defs>
          <radialGradient id="ev-sea" cx="35%" cy="30%">
            <stop offset="0%" stopColor="#7dd3fc" />
            <stop offset="100%" stopColor="#1d4ed8" />
          </radialGradient>
          <clipPath id="ev-globe"><circle cx="200" cy="200" r="135" /></clipPath>
        </defs>
        <circle cx="200" cy="200" r="166" className="ev-halo" />
        <circle cx="200" cy="200" r="135" fill="url(#ev-sea)" />
        <g clipPath="url(#ev-globe)">
          <g fill={health > 0.5 ? "#4ade80" : health > 0.2 ? "#a3a35a" : "#8b7355"}>
            <path d="M92 130q30-40 80-28t38 45q-28 14-20 40t-30 32q-34-2-36-38t-42-24z" />
            <path d="M232 92q46 2 70 40t-6 56q-30 6-34 34t-28 6q-16-30 2-52t-26-40z" />
            <path d="M190 262q34-12 58 10t4 48q-30 22-54 2t-8-60z" />
          </g>
          {[[130, 150], [268, 138], [222, 292], [158, 196], [296, 176], [118, 118]].slice(0, trees).map(([x, y]) => (
            <text key={`${x}-${y}`} x={x} y={y} fontSize="26" textAnchor="middle" className="ev-sprout">🌳</text>
          ))}
          <rect x="60" y="60" width="280" height="280" fill="#57534e" opacity={smog} style={{ transition: "opacity .9s" }} />
        </g>
        <g className="ev-orbit">
          <circle cx="200" cy="34" r="16" fill="#facc15" />
          <text x="200" y="40" fontSize="15" textAnchor="middle">☀️</text>
        </g>
        <text x="200" y="382" textAnchor="middle" fontSize="19" fill="var(--mut)">Planet health: {Math.round(health * 100)}%</text>
      </svg>
    </div>
  );
}

/* ---------- put the steps in order ---------- */

export function OrderGame({ steps, seed = 3, onDone, doneText = "Perfect order!" }) {
  const order = useMemo(() => mix(steps.length, seed), [steps.length, seed]);
  const [placed, setPlaced] = useState(0);
  const [wrong, setWrong] = useState(null);
  const finished = placed === steps.length;

  const tap = (idx) => {
    if (idx === placed) {
      setPlaced(placed + 1);
      setWrong(null);
      if (placed + 1 === steps.length) onDone?.();
    } else {
      setWrong(idx);
    }
  };

  return (
    <div className="pc-panel">
      <p className="pc-note" style={{ marginTop: 0 }}>Tap the steps in the order they happen.</p>
      <ol className="ev-ordered">
        {steps.slice(0, placed).map((s) => <li key={s}>{s}</li>)}
      </ol>
      {!finished && (
        <div className="ev-choices">
          {order.filter((i) => i >= placed).map((i) => (
            <button key={steps[i]} className={`ev-choice${wrong === i ? " bad" : ""}`} onClick={() => tap(i)}>{steps[i]}</button>
          ))}
        </div>
      )}
      {wrong !== null && !finished && <p className="ev-warn">Not yet — something else happens first.</p>}
      {finished && (
        <div className="pc-row">
          <span className="ev-good">✓ {doneText}</span>
          <button className="pc-btn ghost" onClick={() => { setPlaced(0); setWrong(null); }}><RotateCcw size={16} /> Play again</button>
        </div>
      )}
    </div>
  );
}

/* ---------- unscramble the word ---------- */

export function WordScramble({ onDone }) {
  const [n, setN] = useState(0);
  const [picked, setPicked] = useState([]);
  const [solved, setSolved] = useState(0);
  const finished = n >= SCRAMBLE.length;
  const item = finished ? null : SCRAMBLE[n];
  const letters = useMemo(() => (item ? mix(item.w.length, n + 5).map((i) => item.w[i]) : []), [item, n]);
  const guess = picked.map((i) => letters[i]).join("");
  const right = item && guess === item.w;
  const full = item && guess.length === item.w.length;

  const tap = (i) => {
    const next = [...picked, i];
    setPicked(next);
    if (next.map((k) => letters[k]).join("") === item.w) {
      setSolved((s) => s + 1);
      if (n === SCRAMBLE.length - 1) onDone?.();
    }
  };
  const next = () => { setN(n + 1); setPicked([]); };

  if (finished) {
    return (
      <div className="pc-panel">
        <p className="ev-good">✓ You solved {solved} of {SCRAMBLE.length} words.</p>
        <button className="pc-btn ghost" onClick={() => { setN(0); setSolved(0); setPicked([]); }}><RotateCcw size={16} /> Play again</button>
      </div>
    );
  }

  return (
    <div className="pc-panel">
      <p className="pc-note" style={{ marginTop: 0 }}>Word {n + 1} of {SCRAMBLE.length} · Clue: <b>{item.clue}</b></p>
      <div className="ev-slots" aria-live="polite">
        {Array.from(item.w).map((_, i) => (
          <span key={i} className={`ev-slot${right ? " ok" : full ? " bad" : ""}`}>{guess[i] || ""}</span>
        ))}
      </div>
      <div className="ev-letters">
        {letters.map((ch, i) => (
          <button key={`${n}-${i}`} className="ev-letter" disabled={picked.includes(i) || right} onClick={() => tap(i)}>{ch}</button>
        ))}
      </div>
      <div className="pc-row">
        <button className="pc-btn ghost" disabled={right} onClick={() => setPicked([])}>Clear</button>
        <button className="pc-btn" onClick={next}>{right ? "Next word" : "Skip"}</button>
        {right && <span className="ev-good">✓ Correct</span>}
        {full && !right && <span className="ev-warn">Try again.</span>}
      </div>
    </div>
  );
}

/* ---------- my green pledge (saved on this device) ---------- */

const PLEDGE_KEY = "valency_env15_pledge";

export function EcoPledge({ onDone }) {
  const [ticked, setTicked] = useState(() => {
    try { return JSON.parse(localStorage.getItem(PLEDGE_KEY)) || []; } catch { return []; }
  });
  useEffect(() => { try { localStorage.setItem(PLEDGE_KEY, JSON.stringify(ticked)); } catch { /* storage may be unavailable */ } }, [ticked]);

  const toggle = (i) => {
    const next = ticked.includes(i) ? ticked.filter((x) => x !== i) : [...ticked, i];
    setTicked(next);
    if (next.length >= 4) onDone?.();
  };
  const level = ticked.length >= 7 ? "🌳 Earth Guardian" : ticked.length >= 4 ? "🌿 Green Citizen" : ticked.length >= 1 ? "🌱 Seedling" : "Tick at least four to finish this mission";

  return (
    <div className="pc-panel">
      <div className="ev-pledges">
        {PLEDGES.map((p, i) => (
          <label key={p} className={`ev-pledge${ticked.includes(i) ? " on" : ""}`}>
            <input type="checkbox" checked={ticked.includes(i)} onChange={() => toggle(i)} />
            <span>{p}</span>
          </label>
        ))}
      </div>
      <div className="ev-meter"><i style={{ width: `${(ticked.length / PLEDGES.length) * 100}%` }} /></div>
      <p className="ev-level">{ticked.length} of {PLEDGES.length} promises · {level}</p>
    </div>
  );
}
