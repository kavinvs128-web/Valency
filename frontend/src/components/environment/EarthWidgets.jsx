import { useState, useEffect } from "react";
import { RotateCcw } from "lucide-react";
import { WATER_SAMPLES, WATER_TESTS, SEWAGE, CHAIN, BINS, WASTE, SCENARIOS, GREEN_PICKS, GREEN_ANSWERS } from "../../data/environmentData.js";

/* ---------- water detective ---------- */

export function WaterDetective({ onDone }) {
  const [done, setDone] = useState({}); // "A-bod": true
  const [verdict, setVerdict] = useState(null);
  const ran = Object.keys(done).length;
  const bodRun = WATER_SAMPLES.every((s) => done[`${s.id}-bod`]);
  const judge = (id) => { setVerdict(id); if (id === "B") onDone?.(); };
  return (
    <div className="pc-panel">
      <p className="pc-note" style={{ marginTop: 0 }}>Three water samples have arrived. Tap a test box to run that test, then name the sample polluted by organic waste.</p>
      <div className="ev-samples">
        {WATER_SAMPLES.map((s) => (
          <div className="ev-sample" key={s.id}>
            <div className="ev-tube"><i style={{ background: s.look }} /></div>
            <h4>{s.name}</h4>
            {WATER_TESTS.map((t) => {
              const key = `${s.id}-${t.id}`;
              return (
                <button key={t.id} className={`ev-test${done[key] ? " on" : ""}`} onClick={() => setDone((d) => ({ ...d, [key]: true }))}>
                  <span>{t.name}</span>
                  <b>{done[key] ? `${s[t.id]} ${t.unit}` : "run test"}</b>
                </button>
              );
            })}
          </div>
        ))}
      </div>
      {ran > 0 && (
        <ul className="ev-notes">
          {WATER_TESTS.filter((t) => WATER_SAMPLES.some((s) => done[`${s.id}-${t.id}`])).map((t) => <li key={t.id}><b>{t.name}:</b> {t.info}</li>)}
        </ul>
      )}
      <p className="pc-note">Textbook guide values (extra): clean water has BOD below about 5 mg/L; 17 mg/L or more means highly polluted. Fish suffer when dissolved oxygen falls below about 6 mg/L.</p>
      <p className="ev-q">Which sample is polluted by organic waste?</p>
      <div className="pc-row">
        {WATER_SAMPLES.map((s) => (
          <button key={s.id} disabled={!bodRun} className={`pc-chipbtn${verdict === s.id ? " active" : ""}`} onClick={() => judge(s.id)}>Sample {s.id}</button>
        ))}
        {!bodRun && <span className="ev-dim">Run the BOD test on all three first.</span>}
        {verdict === "B" && <span className="ev-good">✓ High BOD, low dissolved oxygen and cloudy: organic waste is entering it.</span>}
        {verdict && verdict !== "B" && <span className="ev-warn">Look again at the BOD and dissolved-oxygen values.</span>}
      </div>
    </div>
  );
}

/* ---------- sewage treatment plant ---------- */

const JUMBLE = [1, 2, 0];

export function SewagePlant({ onDone }) {
  const [n, setN] = useState(0);
  const [wrong, setWrong] = useState(null);
  const tap = (k) => {
    if (k !== n) { setWrong(k); return; }
    setWrong(null);
    setN(n + 1);
    if (n + 1 === SEWAGE.length) onDone?.();
  };
  const stage = n > 0 ? SEWAGE[n - 1] : null;
  const water = stage ? stage.color : "#5c4a32";
  const clear = stage ? stage.clear : 10;
  return (
    <div className="pc-panel">
      <p className="pc-note" style={{ marginTop: 0 }}>Run the treatment plant: switch on the three stages in the right order.</p>
      <div className="ev-plant">
        {["Raw sewage", "After primary", "After secondary", "After tertiary"].map((label, k) => (
          <div key={label} className="ev-tankwrap">
            <div className={`ev-tank${n >= k ? " full" : ""}`}>
              <i style={{ background: k === 0 ? "#5c4a32" : SEWAGE[k - 1].color }} />
              {k === 0 && <span>🧴🍂🪨</span>}
              {k === 1 && n >= 1 && <span>🦠🦠</span>}
              {k === 2 && n >= 2 && <span>🫧</span>}
              {k === 3 && n >= 3 && <span>✨🐟</span>}
            </div>
            <b>{label}</b>
          </div>
        ))}
      </div>
      <div className="ev-readout" style={{ borderColor: water }}>Water clarity: {clear}% <em className="ev-dim">(picture only)</em></div>
      <div className="pc-row">
        {JUMBLE.map((k) => (
          <button key={SEWAGE[k].id} disabled={k < n} className={`pc-chipbtn${k < n ? " active" : ""}`} onClick={() => tap(k)}>
            {SEWAGE[k].name} treatment
          </button>
        ))}
        {n > 0 && <button className="pc-btn ghost" onClick={() => { setN(0); setWrong(null); }}><RotateCcw size={16} /> Drain</button>}
      </div>
      {wrong !== null && <p className="ev-warn">{SEWAGE[wrong].name} treatment comes later. Remove the big things first.</p>}
      {stage && (
        <div className="ev-info" key={stage.id} style={{ borderColor: "var(--cy)" }}>
          <h4>{stage.name} treatment</h4>
          <p>{stage.what}.</p>
          <p className="ev-dim">Removes: {stage.removes}</p>
        </div>
      )}
    </div>
  );
}

/* ---------- biomagnification of DDT ---------- */

export function Biomagnification({ onDone }) {
  const [guess, setGuess] = useState(null);
  const top = CHAIN.length - 1;
  const fmt = (v) => (v < 0.001 ? v.toFixed(6) : String(v));
  return (
    <div className="pc-panel">
      <p className="pc-note" style={{ marginTop: 0 }}>DDT has washed into a lake. Predict first: which living thing ends up with the <b>highest</b> concentration?</p>
      <div className="ev-chain">
        {CHAIN.map((c, k) => (
          <button key={c.n} className={`ev-link${guess === k ? (k === top ? " ok" : " bad") : ""}`} style={{ "--k": k }}
            onClick={() => { setGuess(k); onDone?.(); }}>
            <span className="ic">{c.ic}</span>
            <b>{c.n}</b>
            {guess !== null && (
              <>
                <span className="ev-dots">{Array.from({ length: k * 5 + 1 }, (_, d) => <i key={d} />)}</span>
                <em>{fmt(c.ppm)} ppm</em>
              </>
            )}
          </button>
        ))}
      </div>
      {guess !== null && (
        <>
          <p className={guess === top ? "ev-good" : "ev-warn"}>
            {guess === top ? "✓ Right." : "Not that one."} DDT does not break down or wash out easily, so each animal keeps what its food contained. It builds up towards the top: this is biomagnification.
          </p>
          <p className="pc-note">The ppm figures are illustrative; the rising pattern is the point.</p>
          <button className="pc-btn ghost" onClick={() => setGuess(null)}><RotateCcw size={16} /> Predict again</button>
        </>
      )}
    </div>
  );
}

/* ---------- timed waste-sorting game ---------- */

const TIME = 60;

export function WasteSorter({ onDone }) {
  const [state, setState] = useState("ready"); // ready | playing | over
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [left, setLeft] = useState(TIME);
  const [flash, setFlash] = useState(null);

  useEffect(() => {
    if (state !== "playing") return undefined;
    const t = setInterval(() => {
      setLeft((s) => {
        if (s <= 1) { setState("over"); return 0; }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [state]);

  const start = () => { setState("playing"); setI(0); setScore(0); setLeft(TIME); setFlash(null); };
  const drop = (bin) => {
    const item = WASTE[i];
    const ok = item.b === bin;
    const total = score + (ok ? 1 : 0);
    setScore(total);
    setFlash({ ok, text: ok ? `${item.t}: correct` : `${item.t} goes in ${BINS.find((b) => b.id === item.b).name}` });
    // counts as soon as the 9th correct drop lands, even if the clock then runs out
    if (total >= 9) onDone?.();
    if (i === WASTE.length - 1) setState("over");
    else setI(i + 1);
  };

  return (
    <div className="pc-panel">
      <div className="ev-hud">
        <span>⏱ {left}s</span>
        <span>Score {score}/{WASTE.length}</span>
      </div>
      {state === "ready" && (
        <>
          <p className="ev-q">Sort 12 items into the right bins in 60 seconds. Score 9 or more to clear the mission.</p>
          <button className="pc-btn" onClick={start}>Start sorting</button>
        </>
      )}
      {state === "playing" && (
        <>
          <div className="ev-item" key={i}><span>{WASTE[i].ic}</span><b>{WASTE[i].t}</b></div>
          <div className="ev-bins">
            {BINS.map((b) => (
              <button key={b.id} className={`ev-bin ${b.id}`} onClick={() => drop(b.id)}>
                <b>{b.ic} {b.name}</b><span>{b.sub}</span>
              </button>
            ))}
          </div>
        </>
      )}
      {state === "over" && (
        <>
          <p className={score >= 9 ? "ev-good" : "ev-warn"}>{score >= 9 ? "✓ Mission cleared!" : "Time to try again."} You sorted {score} of {WASTE.length} correctly.</p>
          <button className="pc-btn" onClick={start}><RotateCcw size={16} /> Play again</button>
        </>
      )}
      {flash && <p className={flash.ok ? "ev-good" : "ev-warn"} aria-live="polite">{flash.ok ? "✓" : "✗"} {flash.text}</p>}
    </div>
  );
}

/* ---------- which R? ---------- */

const RS = ["Reduce", "Reuse", "Recycle"];

export function ThreeRChallenge({ onDone }) {
  const [n, setN] = useState(0);
  const [picked, setPicked] = useState(null);
  const q = SCENARIOS[n];
  const choose = (k) => {
    setPicked(k);
    if (k === q.a && n === SCENARIOS.length - 1) onDone?.();
  };
  return (
    <div className="pc-panel">
      <p className="pc-note" style={{ marginTop: 0 }}>Real-life situation {n + 1} of {SCENARIOS.length}: what is the <b>best</b> R?</p>
      <p className="ev-q">{q.s}</p>
      <div className="ev-three">
        {RS.map((r, k) => (
          <button key={r} onClick={() => choose(k)} disabled={picked === q.a}
            className={`ev-bin${picked === k ? (k === q.a ? " ok" : " bad") : ""}`}>
            <b>{["🚫", "🔁", "♻️"][k]} {r}</b>
          </button>
        ))}
      </div>
      {picked !== null && (
        <div className="pc-row">
          <span className={picked === q.a ? "ev-good" : "ev-warn"}>{picked === q.a ? `✓ ${q.why}` : "There is a better choice. Remember the order: Reduce, then Reuse, then Recycle."}</span>
          {picked === q.a && (
            <button className="pc-btn" onClick={() => { setN((n + 1) % SCENARIOS.length); setPicked(null); }}>
              {n < SCENARIOS.length - 1 ? "Next" : "Start over"}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

/* ---------- this or that: the greener choice ---------- */

export function GreenChoice({ onDone }) {
  const [picks, setPicks] = useState({});
  const answered = Object.keys(picks).length;
  const score = GREEN_PICKS.filter((_, k) => picks[k] === GREEN_ANSWERS[k]).length;
  const choose = (k, v) => {
    if (picks[k] !== undefined) return;
    setPicks((p) => ({ ...p, [k]: v }));
    if (answered + 1 === GREEN_PICKS.length) onDone?.();
  };
  return (
    <div className="pc-panel">
      <p className="pc-note" style={{ marginTop: 0 }}>This or that? Pick the greener option each time.</p>
      {GREEN_PICKS.map((g, k) => {
        const mine = picks[k];
        return (
          <div className="ev-vs" key={g.q}>
            <p>{k + 1}. {g.q}</p>
            <div className="ev-two">
              {[g.a, g.b].map((opt, v) => (
                <button key={opt} disabled={mine !== undefined} onClick={() => choose(k, v)}
                  className={`ev-choice${mine !== undefined ? (v === GREEN_ANSWERS[k] ? " ok" : v === mine ? " bad" : "") : ""}`}>{opt}</button>
              ))}
            </div>
            {mine !== undefined && <p className="ev-dim">{g.why}</p>}
          </div>
        );
      })}
      {answered === GREEN_PICKS.length && (
        <div className="pc-row">
          <span className="ev-good">✓ {score} of {GREEN_PICKS.length} green choices.</span>
          <button className="pc-btn ghost" onClick={() => setPicks({})}><RotateCcw size={16} /> Try again</button>
        </div>
      )}
    </div>
  );
}
