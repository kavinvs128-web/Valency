import { useState, useEffect } from "react";
import { RotateCcw, Zap } from "lucide-react";
import { NA, substances, JOURNEYS, ATOMS, TARGETS, COUNT_SPEEDS, REACTIONS, memoryPairs } from "../../data/moleData.js";

// 3.011e+23 -> 3.011 × 10²³
function Sci({ value }) {
  const [mantissa, power] = value.toExponential(3).split("e");
  return <>{mantissa} × 10<sup>{Number(power)}</sup></>;
}

/* ---------- hero: a jar holding one mole ---------- */

export function MoleHero() {
  return (
    <svg viewBox="0 0 400 380" role="img" aria-label="A jar full of moving particles labelled one mole">
      <rect x="128" y="22" width="144" height="30" rx="8" fill="var(--mut)" />
      <path d="M118 52 H282 Q322 74 322 118 V292 Q322 326 288 326 H112 Q78 326 78 292 V118 Q78 74 118 52 Z" className="bc-glass" />
      {Array.from({ length: 56 }, (_, i) => {
        const col = i % 8;
        const row = Math.floor(i / 8);
        return (
          <circle
            key={i}
            cx={104 + col * 27 + (row % 2) * 6}
            cy={128 + row * 29}
            r="10"
            fill={["#22d3ee", "#a78bfa", "#fb923c", "#4ade80"][(col + row) % 4]}
            className="bc-jiggle"
            style={{ "--i": i % 11 }}
          />
        );
      })}
      <rect x="112" y="178" width="176" height="62" rx="12" fill="var(--card)" stroke="var(--bd)" strokeWidth="2" />
      <text x="200" y="219" textAnchor="middle" className="bc-svg-big" style={{ fill: "var(--tx)" }}>1 mol</text>
      <text x="200" y="364" textAnchor="middle" className="bc-svg-note" fill="var(--or)">6.022 × 10²³ particles</text>
    </svg>
  );
}

/* ---------- how long to count a mole? ---------- */

const AGE_OF_UNIVERSE = 1.38e10;

function words(years) {
  if (years >= 1e15) return `${(years / 1e15).toFixed(0)} thousand trillion years`;
  if (years >= 1e9) return `${(years / 1e9).toFixed(0)} billion years`;
  return `${(years / 1e6).toFixed(1)} million years`;
}

export function CountingChallenge({ onDone }) {
  const [id, setId] = useState(null);
  const [tried, setTried] = useState([]);
  const speed = COUNT_SPEEDS.find((s) => s.id === id);
  const years = speed ? NA / speed.rate / 3.156e7 : 0;
  const universes = years / AGE_OF_UNIVERSE;

  const pick = (next) => {
    setId(next);
    if (!tried.includes(next)) {
      const all = [...tried, next];
      setTried(all);
      if (all.length === COUNT_SPEEDS.length) onDone?.();
    }
  };

  return (
    <div className="pc-panel bc-center">
      <p className="bc-q">You start counting the particles in one mole. How fast can you count?</p>
      <div className="pc-ctl-chips bc-mid">
        {COUNT_SPEEDS.map((s) => (
          <button key={s.id} className={`pc-chipbtn${id === s.id ? " active" : ""}`} onClick={() => pick(s.id)}>{s.label}</button>
        ))}
      </div>
      {speed ? (
        <div key={id} className="bc-pop">
          <p className="bc-bignum">{words(years)}</p>
          <p className="bc-see">
            {universes >= 1
              ? `That is about ${universes >= 1000 ? `${(universes / 1e6).toFixed(1)} million` : universes.toFixed(1)} times the age of the universe.`
              : "Faster, and still millions of years!"}
          </p>
        </div>
      ) : (
        <p className="bc-dim">Pick a speed to see how long it takes.</p>
      )}
      <p className="bc-dim">Try all four speeds: {tried.length}/{COUNT_SPEEDS.length}</p>
    </div>
  );
}

/* ---------- mass → moles → particles, one station at a time ---------- */

export function MoleJourney({ onDone }) {
  const [id, setId] = useState("h2o");
  const [step, setStep] = useState(0);
  const j = JOURNEYS.find((x) => x.id === id);
  const n = j.mass / j.M;

  useEffect(() => {
    if (step !== 1 && step !== 2) return undefined;
    const t = setTimeout(() => setStep(step + 1), 1300);
    return () => clearTimeout(t);
  }, [step]);

  const start = () => {
    if (step) { setStep(0); return; }
    setStep(1);
    onDone?.();
  };

  const stations = [
    { k: "Mass", v: `${j.mass} g`, c: "o", on: step >= 1 },
    { k: "Moles", v: step >= 2 ? `${n} mol` : "?", c: "g", on: step >= 2 },
    { k: j.unit, v: step >= 3 ? <Sci value={n * NA} /> : "?", c: "c", on: step >= 3 },
  ];

  return (
    <div className="pc-panel bc-center">
      <div className="pc-ctl-chips bc-mid">
        {JOURNEYS.map((x) => (
          <button key={x.id} className={`pc-chipbtn${id === x.id ? " active" : ""}`} onClick={() => { setId(x.id); setStep(0); }}>{x.label}</button>
        ))}
      </div>
      <div className="bc-track">
        {stations.map((s, i) => (
          <div key={s.k} className="bc-track-part">
            <div className={`bc-station ${s.c}${s.on ? " on" : ""}`}>
              <small>{s.k}</small>
              <b>{s.v}</b>
            </div>
            {i < 2 && (
              <div className={`bc-pipe${step >= i + 2 ? " on" : ""}`}>
                <i />
                <span>{i === 0 ? <>÷ {j.M} g/mol</> : <>× N<sub>A</sub></>}</span>
              </div>
            )}
          </div>
        ))}
      </div>
      <button className="pc-btn" onClick={start}>
        {step ? <><RotateCcw size={18} /> Reset</> : <><Zap size={18} /> Convert {j.label}</>}
      </button>
      {step >= 3 && <p className="bc-see">n = {j.mass} ÷ {j.M} = {n} mol, then N = {n} × 6.022 × 10²³ {j.unit} of {j.f}.</p>}
    </div>
  );
}

/* ---------- build a molecule, watch the molar mass add up ---------- */

export function MolarMassBuilder({ onDone }) {
  const [t, setT] = useState(0);
  const [picked, setPicked] = useState([]);
  const [solved, setSolved] = useState([]);
  const target = TARGETS[t];
  const count = picked.reduce((acc, s) => ({ ...acc, [s]: (acc[s] || 0) + 1 }), {});
  const total = picked.reduce((sum, s) => sum + ATOMS.find((a) => a.s === s).m, 0);
  const matches = (c, need) => Object.keys({ ...c, ...need }).every((k) => c[k] === need[k]);
  const right = matches(count, target.need);
  const tooMany = Object.keys(count).some((k) => count[k] > (target.need[k] || 0));

  const add = (s) => {
    if (right || picked.length >= 8) return;
    const next = [...picked, s];
    setPicked(next);
    const nc = { ...count, [s]: (count[s] || 0) + 1 };
    if (matches(nc, target.need) && !solved.includes(target.f)) {
      const all = [...solved, target.f];
      setSolved(all);
      if (all.length === TARGETS.length) onDone?.();
    }
  };
  const choose = (i) => { setT(i); setPicked([]); };

  return (
    <div className="pc-panel bc-center">
      <div className="pc-ctl-chips bc-mid">
        {TARGETS.map((x, i) => (
          <button key={x.f} className={`pc-chipbtn${t === i ? " active" : ""}`} onClick={() => choose(i)}>
            {x.f}{solved.includes(x.f) ? " ✓" : ""}
          </button>
        ))}
      </div>
      <p className="bc-q">Tap atoms to build {target.name}, {target.f}.</p>
      <div className="bc-palette">
        {ATOMS.map((a) => (
          <button key={a.s} className="bc-ball" style={{ "--c": a.color }} onClick={() => add(a.s)}>
            <b>{a.s}</b><small>{a.m}</small>
          </button>
        ))}
      </div>
      <div className={`bc-tray${right ? " ok" : ""}${tooMany ? " bad" : ""}`}>
        {picked.length === 0 && <span className="bc-dim">Your molecule appears here</span>}
        {picked.map((s, i) => (
          <span key={i} className="bc-ball in" style={{ "--c": ATOMS.find((a) => a.s === s).color }}><b>{s}</b></span>
        ))}
      </div>
      <p className={`bc-total${right ? " ok" : ""}`}>Mass so far = {total} g/mol</p>
      {right && <p className="bc-good">✓ Molar mass of {target.f} = {total} g/mol</p>}
      {tooMany && <p className="bc-warn">Too many of one atom for {target.f}.</p>}
      <div className="bc-row">
        <button className="pc-btn ghost" onClick={() => setPicked([])}><RotateCcw size={16} /> Clear</button>
        <span className="bc-dim">Built {solved.length}/{TARGETS.length}</span>
      </div>
    </div>
  );
}

/* ---------- mole balance: slider, live results, challenge ---------- */

export function MoleBalance({ onDone }) {
  const [subId, setSubId] = useState("h2o");
  const [mass, setMass] = useState(18);
  const [hit, setHit] = useState(false);
  const s = substances.find((x) => x.id === subId);
  const n = mass / s.M;
  const dots = Math.min(40, Math.max(1, Math.round(n * 6)));
  const made = mass === s.M * 2;

  const change = (v) => {
    setMass(v);
    if (v === s.M * 2) { setHit(true); onDone?.(); }
  };
  const pick = (id) => {
    setSubId(id);
    if (mass === substances.find((x) => x.id === id).M * 2) { setHit(true); onDone?.(); }
  };

  return (
    <div className="pc-panel">
      <div className="pc-ctl-chips">
        {substances.map((x) => (
          <button key={x.id} className={`pc-chipbtn${subId === x.id ? " active" : ""}`} onClick={() => pick(x.id)}>
            {x.label} · {x.M} g/mol
          </button>
        ))}
      </div>
      <div className="bc-scale">
        <div className="bc-pile">
          {Array.from({ length: dots }, (_, i) => <i key={i} />)}
        </div>
        <div className="bc-pan" />
        <div className="bc-stand" />
        <div className="bc-screen">{mass} g</div>
      </div>
      <div className="bc-slider">
        <span>Mass of {s.name}</span>
        <input type="range" min="0.5" max="200" step="0.5" value={mass} onChange={(e) => change(Number(e.target.value))} />
        <b>{mass} g</b>
      </div>
      <div className="pc-stat-grid">
        <div className="pc-stat g"><div className="k">Number of moles</div><div className="v">{Number(n.toPrecision(4))} mol</div><div className="s">n = {mass} ÷ {s.M}</div></div>
        <div className="pc-stat c"><div className="k">Number of particles</div><div className="v"><Sci value={n * NA} /></div><div className="s">N = n × N<sub>A</sub></div></div>
      </div>
      <p className={made || hit ? "bc-good" : "bc-q"}>
        {made ? `✓ Exactly 2 mol of ${s.label}!` : hit ? "✓ Challenge done. Try another substance." : `Challenge: put exactly 2 mol of ${s.label} on the balance.`}
      </p>
    </div>
  );
}

/* ---------- a balanced equation as molecules ---------- */

function Side({ list, batches }) {
  return list.map((sp, i) => (
    <div className="bc-side-part" key={sp.f}>
      {i > 0 && <span className="bc-sign">+</span>}
      <div className="bc-species">
        <div className="bc-mols">
          {Array.from({ length: sp.n * batches }, (_, k) => (
            <span key={k} className="bc-mol" style={{ "--c": sp.color }}>{sp.f}</span>
          ))}
        </div>
        <b>{sp.n * batches} mol {sp.f}</b>
      </div>
    </div>
  ));
}

export function RatioReactor({ onDone }) {
  const [id, setId] = useState("water");
  const [batches, setBatches] = useState(1);
  const [solved, setSolved] = useState([]);
  const r = REACTIONS.find((x) => x.id === id);
  const made = r.right[0].n * batches;
  const reached = made === r.goal.moles;

  const check = (rid, b) => {
    const x = REACTIONS.find((y) => y.id === rid);
    if (x.right[0].n * b !== x.goal.moles || solved.includes(rid)) return;
    const all = [...solved, rid];
    setSolved(all);
    if (all.length === REACTIONS.length) onDone?.();
  };

  return (
    <div className="pc-panel bc-center">
      <div className="pc-ctl-chips bc-mid">
        {REACTIONS.map((x) => (
          <button key={x.id} className={`pc-chipbtn${id === x.id ? " active" : ""}`} onClick={() => { setId(x.id); check(x.id, batches); }}>
            {x.label}{solved.includes(x.id) ? " ✓" : ""}
          </button>
        ))}
      </div>
      <p className="bc-eq big">{r.eq}</p>
      <div className="bc-reactor" key={id}>
        <Side list={r.left} batches={batches} />
        <span className="bc-sign arrow">→</span>
        <Side list={r.right} batches={batches} />
      </div>
      <div className="bc-slider">
        <span>Scale the reaction</span>
        <input type="range" min="1" max="6" step="1" value={batches} onChange={(e) => { const b = Number(e.target.value); setBatches(b); check(id, b); }} />
        <b>× {batches}</b>
      </div>
      <p className={reached ? "bc-good" : "bc-q"}>
        {reached ? `✓ You made ${r.goal.moles} mol of ${r.goal.f}. The ratio never changed.` : `Challenge: make ${r.goal.moles} mol of ${r.goal.f}.`}
      </p>
    </div>
  );
}

/* ---------- formula match-up ---------- */

function shuffleTiles() {
  const tiles = memoryPairs.flatMap((p) => [
    { uid: `${p.id}-t`, pairId: p.id, label: p.term },
    { uid: `${p.id}-m`, pairId: p.id, label: p.meaning },
  ]);
  for (let i = tiles.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
  }
  return tiles;
}

export function MemoryMatch({ onDone }) {
  const [tiles, setTiles] = useState(shuffleTiles);
  const [open, setOpen] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);
  const all = matched.length === memoryPairs.length;
  const mismatch = open.length === 2 && tiles[open[0]].pairId !== tiles[open[1]].pairId;

  useEffect(() => {
    if (!mismatch) return undefined;
    const t = setTimeout(() => setOpen([]), 1000);
    return () => clearTimeout(t);
  }, [mismatch]);

  const click = (i) => {
    if (open.length === 2 || open.includes(i) || matched.includes(tiles[i].pairId)) return;
    const next = [...open, i];
    setOpen(next);
    if (next.length < 2) return;
    setMoves((m) => m + 1);
    const pair = tiles[next[0]].pairId;
    if (pair === tiles[next[1]].pairId) {
      const got = [...matched, pair];
      setMatched(got);
      setOpen([]);
      if (got.length === memoryPairs.length) onDone?.();
    }
  };
  const again = () => { setTiles(shuffleTiles()); setOpen([]); setMatched([]); setMoves(0); };

  return (
    <div className="pc-panel">
      <div className="bc-row between"><span className="bc-dim">Moves: {moves}</span><span className="bc-dim">Matched: {matched.length}/{memoryPairs.length}</span></div>
      <div className="bc-match">
        {tiles.map((tile, i) => {
          const done = matched.includes(tile.pairId);
          const up = done || open.includes(i);
          return (
            <button key={tile.uid} className={`bc-tile${up ? " up" : ""}${done ? " ok" : ""}${mismatch && open.includes(i) ? " bad" : ""}`} onClick={() => click(i)}>
              <span className="bc-tile-in">
                <span className="bc-tile-face front">?</span>
                <span className="bc-tile-face back">{up ? tile.label : ""}</span>
              </span>
            </button>
          );
        })}
      </div>
      {all && (
        <div className="bc-center">
          <p className="bc-good">🎉 All matched in {moves} moves.</p>
          <button className="pc-btn" onClick={again}><RotateCcw size={16} /> Play again</button>
        </div>
      )}
    </div>
  );
}
