import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { SPHERES, HUNT, POLLUTANT_ROUNDS, MATCH, DEVICES, CHIMNEY_JOBS } from "../../data/environmentData.js";

const press = (fn) => (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } };

/* ---------- 1. tap the four spheres ---------- */

export function SphereExplorer({ onDone }) {
  const [sel, setSel] = useState("atmo");
  const [seen, setSeen] = useState(["atmo"]);
  const s = SPHERES.find((x) => x.id === sel);
  const open = (id) => {
    setSel(id);
    if (seen.includes(id)) return;
    const next = [...seen, id];
    setSeen(next);
    if (next.length === SPHERES.length) onDone?.();
  };
  return (
    <div className="pc-panel">
      <p className="pc-note" style={{ marginTop: 0 }}>Tap each part of the picture or its name. {seen.length}/4 explored.</p>
      <div className="ev-cols">
        <svg viewBox="0 0 340 300" className="ev-svg" role="group" aria-label="The four spheres">
          {[
            ["atmo", <path key="a" d="M0 0h340v170H0z" />],
            ["litho", <path key="l" d="M0 170h200l20 30 40 10 80-6v96H0z" />],
            ["hydro", <path key="h" d="M200 170h140v34l-80 6-40-10z" />],
            // two round-topped trees
            ["bio", <path key="b" d="M55 172v-40C28 136 20 110 38 100C34 74 80 70 86 98C108 108 96 136 69 132v40zM125 172v-28c-20 3-27-17-13-25c-3-20 32-22 36-2c17 8 8 30-12 27v28z" />],
          ].map(([id, shape]) => (
            <g key={id} role="button" tabIndex={0} aria-label={SPHERES.find((x) => x.id === id).name}
              className={`ev-zone${sel === id ? " on" : ""}`} fill={SPHERES.find((x) => x.id === id).c}
              onClick={() => open(id)} onKeyDown={press(() => open(id))}>
              {shape}
            </g>
          ))}
          <g pointerEvents="none" fontSize="17" fontWeight="800" fill="#08111f" textAnchor="middle">
            <text x="240" y="50">Atmosphere</text>
            <text x="276" y="192">Hydrosphere</text>
            <text x="110" y="245">Lithosphere</text>
            <text x="84" y="192">Biosphere</text>
            <text x="240" y="90" fontSize="30">☁️</text>
            <text x="300" y="132" fontSize="24">🐦</text>
          </g>
        </svg>
        <div>
          <div className="ev-chiprow">
            {SPHERES.map((x) => (
              <button key={x.id} className={`pc-chipbtn${sel === x.id ? " active" : ""}`} onClick={() => open(x.id)}>
                {x.ic} {x.name}{seen.includes(x.id) ? " ✓" : ""}
              </button>
            ))}
          </div>
          <div className="ev-info" key={s.id} style={{ borderColor: s.c }}>
            <h4>{s.ic} {s.name}</h4>
            <p>{s.text}</p>
            <p className="ev-dim">Examples: {s.eg}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- 2. find the pollution sources in a town ---------- */

export function PollutionHunt({ onDone }) {
  const [found, setFound] = useState([]);
  const [last, setLast] = useState(null);
  const tap = (h) => {
    setLast(h);
    if (found.includes(h.id)) return;
    const next = [...found, h.id];
    setFound(next);
    if (next.length === HUNT.length) onDone?.();
  };
  return (
    <div className="pc-panel">
      <p className="pc-note" style={{ marginTop: 0 }}>Detective mission: tap every source of pollution in this town. Found <b>{found.length}/{HUNT.length}</b>.</p>
      <p className="pc-note ev-swipe">Swipe the picture sideways to see the whole town.</p>
      <div className="ev-scroll">
        <svg viewBox="0 0 800 420" className="ev-town" role="group" aria-label="A town with hidden pollution sources">
          <rect width="800" height="420" fill="#bfdbfe" />
          <circle cx="720" cy="62" r="34" fill="#fde047" />
          <path d="M320 215l100-120 100 120z" fill="#78716c" />
          <path d="M0 215h800v205H0z" fill="#86efac" />
          <path d="M270 215c60 50-10 120 40 205h70c-50-80 30-150-50-205z" fill="#60a5fa" />
          <path d="M0 325h290v46H0zM345 325h455v46H345z" fill="#475569" />
          <path d="M290 325h55v46h-55z" fill="#94a3b8" />
          <rect x="60" y="150" width="100" height="65" fill="#94a3b8" />
          <rect x="72" y="105" width="18" height="48" fill="#64748b" />
          <rect x="112" y="92" width="18" height="60" fill="#64748b" />
          <rect x="158" y="236" width="130" height="10" fill="#57534e" />
          <rect x="590" y="225" width="170" height="70" fill="#fcd34d" opacity=".55" />
          <g fontSize="44" textAnchor="middle">
            <text x="62" y="300">🏠</text><text x="180" y="305">🏫</text><text x="520" y="300">🌳</text><text x="735" y="395">🌳</text>
          </g>
          {HUNT.map((h) => {
            const got = found.includes(h.id);
            return (
              <g key={h.id} role="button" tabIndex={0} aria-label={got ? `${h.name}, found` : "Something to inspect"}
                className={`ev-hot${got ? " got" : ""}`} onClick={() => tap(h)} onKeyDown={press(() => tap(h))}>
                <circle cx={h.x} cy={h.y} r="33" />
                <text x={h.x} y={h.y + 13} fontSize="38" textAnchor="middle">{h.ic}</text>
                {got && <text x={h.x + 26} y={h.y - 18} fontSize="24" textAnchor="middle">✅</text>}
              </g>
            );
          })}
        </svg>
      </div>
      <div className="ev-info" style={{ borderColor: "var(--gr)" }} aria-live="polite">
        {last
          ? <><h4>{last.ic} {last.name}</h4><p>{last.note}</p></>
          : <p>Nothing found yet. Look at the sky, the river and the ground.</p>}
      </div>
      {found.length === HUNT.length && (
        <div className="pc-row">
          <span className="ev-good">✓ Town cleared! You found natural and human-made sources.</span>
          <button className="pc-btn ghost" onClick={() => { setFound([]); setLast(null); }}><RotateCcw size={16} /> Hunt again</button>
        </div>
      )}
    </div>
  );
}

/* ---------- 3. card sorter ---------- */

export function PollutantSorter({ onDone }) {
  const [round, setRound] = useState(0);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const r = POLLUTANT_ROUNDS[round];
  const card = r.cards[i];
  const total = r.cards.length;

  const choose = (bin) => {
    if (picked) return;
    setPicked(bin);
    if (bin === card.a) setScore((s) => s + 1);
    if (round === POLLUTANT_ROUNDS.length - 1 && i === total - 1) onDone?.();
  };
  const goRound = (k) => { setRound(k); setI(0); setPicked(null); setScore(0); };
  const next = () => {
    if (i < total - 1) { setI(i + 1); setPicked(null); }
    else if (round < POLLUTANT_ROUNDS.length - 1) goRound(round + 1);
    else goRound(0);
  };

  return (
    <div className="pc-panel">
      <p className="pc-note" style={{ marginTop: 0 }}>Round {round + 1} of {POLLUTANT_ROUNDS.length} · card {i + 1} of {total} · score <b>{score}</b></p>
      <p className="ev-q">{r.q}</p>
      <div className="ev-flip-card" key={`${round}-${i}`}>{card.t}</div>
      <div className="ev-two">
        {r.bins.map((b) => (
          <button key={b.id} disabled={!!picked} onClick={() => choose(b.id)}
            className={`ev-bin${picked ? (b.id === card.a ? " ok" : b.id === picked ? " bad" : "") : ""}`}>
            <b>{b.label}</b><span>{b.sub}</span>
          </button>
        ))}
      </div>
      {picked && (
        <div className="pc-row">
          <span className={picked === card.a ? "ev-good" : "ev-warn"}>{picked === card.a ? "✓ Correct." : "✗ Not quite."} {card.why}</span>
          <button className="pc-btn" onClick={next}>
            {i < total - 1 ? "Next card" : round < POLLUTANT_ROUNDS.length - 1 ? "Round 2" : "Start over"}
          </button>
        </div>
      )}
    </div>
  );
}

/* ---------- 4. match the pairs ---------- */

const EFFECT_ORDER = [3, 0, 5, 1, 4, 2];

export function PollutantMatch({ onDone }) {
  const [left, setLeft] = useState(null);
  const [done, setDone] = useState([]);
  const [miss, setMiss] = useState(null);
  const pickRight = (k) => {
    if (left === null || done.includes(k)) return;
    if (k === left) {
      const next = [...done, k];
      setDone(next); setLeft(null); setMiss(null);
      if (next.length === MATCH.length) onDone?.();
    } else {
      setMiss(k);
    }
  };
  return (
    <div className="pc-panel">
      <p className="pc-note" style={{ marginTop: 0 }}>Tap a pollutant, then tap what it does. Matched {done.length}/{MATCH.length}.</p>
      <div className="ev-match">
        <div>
          {MATCH.map((m, k) => (
            <button key={m.p} disabled={done.includes(k)} onClick={() => { setLeft(k); setMiss(null); }}
              className={`ev-choice${left === k ? " sel" : ""}${done.includes(k) ? ` ok m${done.indexOf(k)}` : ""}`}>{m.p}</button>
          ))}
        </div>
        <div>
          {EFFECT_ORDER.map((k) => (
            <button key={MATCH[k].e} disabled={done.includes(k)} onClick={() => pickRight(k)}
              className={`ev-choice${miss === k ? " bad" : ""}${done.includes(k) ? ` ok m${done.indexOf(k)}` : ""}`}>{MATCH[k].e}</button>
          ))}
        </div>
      </div>
      {done.length === MATCH.length && (
        <div className="pc-row">
          <span className="ev-good">✓ All six matched.</span>
          <button className="pc-btn ghost" onClick={() => setDone([])}><RotateCcw size={16} /> Play again</button>
        </div>
      )}
    </div>
  );
}

/* ---------- 5. smog simulator ---------- */

export function SmogLab({ onDone }) {
  const [sun, setSun] = useState(20);
  const [nox, setNox] = useState(30);
  const [voc, setVoc] = useState(30);
  // A teaching model: all three are needed, so the level follows their product.
  const calc = (a, b, c) => Math.round((a * b * c) / 10000);
  const level = calc(sun, nox, voc);
  const word = level >= 45 ? "Heavy smog" : level >= 15 ? "Hazy" : "Mostly clear";
  const change = (setter, which) => (e) => {
    const v = Number(e.target.value);
    setter(v);
    const vals = { sun, nox, voc, [which]: v };
    if (calc(vals.sun, vals.nox, vals.voc) >= 45) onDone?.();
  };
  return (
    <div className="pc-panel">
      <p className="pc-note" style={{ marginTop: 0 }}>Mission: make heavy photochemical smog, then find which single slider can clear it.</p>
      <div className="ev-cols">
        <svg viewBox="0 0 340 250" className="ev-svg" role="img" aria-label={`Sky over a city: ${word}`}>
          <rect width="340" height="250" fill="#7dd3fc" />
          <circle cx="280" cy="52" r={14 + sun * 0.24} fill="#fde047" opacity={0.25 + sun / 135} />
          <g fill="#475569">
            <rect x="20" y="140" width="46" height="90" /><rect x="76" y="106" width="52" height="124" /><rect x="138" y="160" width="40" height="70" />
            <rect x="188" y="124" width="56" height="106" /><rect x="254" y="150" width="62" height="80" />
          </g>
          <rect y="226" width="340" height="24" fill="#334155" />
          <text x={40 + (nox % 40)} y="222" fontSize="26">🚗</text>
          <text x="200" y="222" fontSize="26">🚌</text>
          <rect width="340" height="226" fill="#a16207" opacity={Math.min(0.82, level / 100 + 0.02)} style={{ transition: "opacity .4s" }} />
          {level >= 45 && <text x="170" y="86" fontSize="42" textAnchor="middle">😷</text>}
        </svg>
        <div>
          {[["☀️ Sunlight", sun, setSun, "sun"], ["🚗 NOx", nox, setNox, "nox"], ["⛽ VOCs", voc, setVoc, "voc"]].map(([label, val, setter, id]) => (
            <label className="ev-slider-row" key={id}>
              <span>{label}</span>
              <input type="range" min="0" max="100" value={val} onChange={change(setter, id)} />
              <b>{val}</b>
            </label>
          ))}
          <div className={`ev-readout${level >= 45 ? " bad" : level >= 15 ? " mid" : " ok"}`}>
            Smog level {level} · {word}
          </div>
          <p className="ev-dim">{sun === 0 || nox === 0 || voc === 0 ? "Take away any one of the three and photochemical smog cannot form." : "Model only: the numbers are not real air-quality units."}</p>
        </div>
      </div>
      <div className="ev-rxns">
        <span>NO₂ <em>sunlight</em> → NO + O</span>
        <span>O + O₂ → O₃</span>
      </div>
    </div>
  );
}

/* ---------- 6. choose the chimney cleaner ---------- */

export function ChimneyCleaner({ onDone }) {
  const [n, setN] = useState(0);
  const [picked, setPicked] = useState(null);
  const job = CHIMNEY_JOBS[n];
  const right = picked === job.a;
  const choose = (id) => {
    setPicked(id);
    if (id === job.a && n === CHIMNEY_JOBS.length - 1) onDone?.();
  };
  return (
    <div className="pc-panel">
      <p className="pc-note" style={{ marginTop: 0 }}>You are the pollution-control engineer. Job {n + 1} of {CHIMNEY_JOBS.length}:</p>
      <p className="ev-q">{job.t}</p>
      <div className="ev-cols">
        <svg viewBox="0 0 340 260" className="ev-svg" role="img" aria-label={right ? "Clean gas leaving the chimney" : "Dirty smoke leaving the chimney"}>
          <rect x="140" y="80" width="60" height="180" fill="#64748b" />
          <rect x="120" y="150" width="100" height="56" rx="10" fill={picked ? (right ? "#22c55e" : "#ef4444") : "#334155"} />
          <text x="170" y="185" textAnchor="middle" fontSize="17" fontWeight="800" fill="#fff">{picked ? DEVICES.find((d) => d.id === picked).id.toUpperCase() : "?"}</text>
          {Array.from({ length: 14 }, (_, k) => (
            <circle key={k} cx={152 + (k * 17) % 38} cy="76" r={right ? 5 : 8} className="ev-puff"
              fill={right ? "#e0f2fe" : "#57534e"} style={{ animationDelay: `${k * 0.22}s` }} />
          ))}
        </svg>
        <div className="ev-stack">
          {DEVICES.map((d) => (
            <button key={d.id} onClick={() => choose(d.id)} disabled={right}
              className={`ev-choice${picked === d.id ? (d.id === job.a ? " ok" : " bad") : ""}`}>
              <b>{d.name}</b><br /><span className="ev-dim">{d.how}</span>
            </button>
          ))}
        </div>
      </div>
      {picked && (
        <div className="pc-row">
          <span className={right ? "ev-good" : "ev-warn"}>
            {right ? `✓ ${job.why}` : `Not the best choice — this device suits ${DEVICES.find((d) => d.id === picked).best.toLowerCase()}.`}
          </span>
          {right && (
            <button className="pc-btn" onClick={() => { setN((n + 1) % CHIMNEY_JOBS.length); setPicked(null); }}>
              {n < CHIMNEY_JOBS.length - 1 ? "Next job" : "Start over"}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
