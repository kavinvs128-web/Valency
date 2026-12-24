import { useState, useEffect, useRef } from "react";
import { RotateCcw } from "lucide-react";
import ParticleBox from "./ParticleBox.jsx";
import { Slider, Readout, Graph } from "./LawWidgets.jsx";
import { R_ATM, K_B, MIX_GASES, VAPOUR, KMT, SPEED_GASES, speedMP, speedAvg, speedRMS, maxwell } from "../../data/gaseousData.js";

const MOLAR = { o2: 32, n2: 28, co2: 44 };

/* ---------- Dalton mixer ---------- */

export function DaltonMixer() {
  const [n, setN] = useState({ o2: 1, n2: 2, co2: 0.5 });
  const V = R_ATM * 300; // litres chosen so that 1 mol gives exactly 1 atm at 300 K
  const p = (id) => (n[id] * R_ATM * 300) / V;
  const total = MIX_GASES.reduce((s, g) => s + p(g.id), 0);
  return (
    <div className="pc-panel">
      <div className="gs-lab">
        <ParticleBox species={MIX_GASES.map((g) => ({ n: Math.round(n[g.id] * 12), color: g.c, M: MOLAR[g.id] }))} label="A mixture of three gases in one container" />
        <div>
          {MIX_GASES.map((g) => (
            <Slider key={g.id} label={`${g.label} ${g.f}`} value={n[g.id]} min={0} max={3} step={0.5} unit="mol" tone={g.c} onChange={(v) => setN((s) => ({ ...s, [g.id]: v }))} />
          ))}
        </div>
      </div>
      <div className="gs-stack" aria-hidden="true">
        {MIX_GASES.map((g) => <span key={g.id} style={{ width: `${(p(g.id) / 9) * 100}%`, background: g.c }} />)}
      </div>
      <Readout items={[...MIX_GASES.map((g) => [`p(${g.f})`, `${p(g.id).toFixed(2)} atm`, g.c]), ["P total", `${total.toFixed(2)} atm`, "#facc15"]]} />
      {total > 0 && <p className="pc-note">Each gas pushes as if it were alone. Its share of the total equals its mole fraction — here oxygen is {(p("o2") / total).toFixed(2)} of the pressure. <span className="hy-extra">extra</span></p>}
    </div>
  );
}

/* ---------- gas collected over water ---------- */

export function OverWater() {
  const [i, setI] = useState(3);
  const [temp, vp] = VAPOUR[i];
  const total = 760;
  return (
    <div className="pc-panel">
      <div className="gs-lab">
        <svg viewBox="0 0 360 290" className="gs-water-svg" role="img" aria-label="Gas being collected in an upturned jar over water">
          <rect x="20" y="190" width="320" height="86" rx="6" fill="#0e7490" opacity=".45" />
          <path d="M20,150 V276 H340 V150" fill="none" stroke="#94a3b8" strokeWidth="4" />
          <path d="M190,230 V40 q0,-14 14,-14 h72 q14,0 14,14 V230" fill="rgba(148,163,184,.08)" stroke="#cbd5e1" strokeWidth="4" />
          <rect x="192" y="146" width="96" height="84" fill="#0e7490" opacity=".55" />
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => <circle key={`g${k}`} cx={206 + ((k * 31) % 72)} cy={44 + ((k * 23) % 88)} r="6" fill="#fb7185" className="gs-jitter" style={{ animationDelay: `${k * -0.3}s` }} />)}
          {Array.from({ length: 2 + i * 2 }, (_, k) => <circle key={`w${k}`} cx={202 + ((k * 43) % 78)} cy={58 + ((k * 37) % 76)} r="4" fill="#7dd3fc" className="gs-jitter" style={{ animationDelay: `${k * -0.5}s` }} />)}
          <path d="M40,60 H120 V250 H220 V232" fill="none" stroke="#94a3b8" strokeWidth="6" />
          {[0, 1, 2].map((k) => <circle key={`b${k}`} cx="220" cy="222" r="6" fill="none" stroke="#fff" strokeWidth="2" className="gs-bubble" style={{ animationDelay: `${k * 0.7}s` }} />)}
          <text x="40" y="48" className="gs-svg-text">gas in</text>
          <text x="300" y="70" className="gs-svg-text" style={{ fill: "#fb7185" }}>gas</text>
          <text x="300" y="92" className="gs-svg-text" style={{ fill: "#7dd3fc" }}>vapour</text>
          <text x="80" y="266" className="gs-svg-text">water</text>
        </svg>
        <div>
          <Slider label="Water temperature" value={temp} min={10} max={40} step={5} unit="°C" onChange={(t) => setI(VAPOUR.findIndex((v) => v[0] === t))} />
          <Readout items={[["Total pressure", `${total} mmHg`, "#facc15"], ["Water vapour", `${vp} mmHg`, "#7dd3fc"], ["Dry gas", `${(total - vp).toFixed(1)} mmHg`, "#fb7185"]]} />
          <div className="hy-eqline">P(dry) = P(total) − P(water) = {total} − {vp} = {(total - vp).toFixed(1)} mmHg</div>
          <p className="pc-note">Warmer water gives off more vapour, so the dry gas has less of the total.</p>
        </div>
      </div>
    </div>
  );
}

/* ---------- kinetic theory flip cards ---------- */

export function KmtCards() {
  const [open, setOpen] = useState(() => new Set());
  const flip = (i) => setOpen((s) => { const n = new Set(s); if (n.has(i)) n.delete(i); else n.add(i); return n; });
  return (
    <div className="gs-kmt">
      {KMT.map((k, i) => (
        <button key={k.t} className={`gs-kmt-card${open.has(i) ? " on" : ""}`} onClick={() => flip(i)} style={{ "--i": i }} aria-expanded={open.has(i)}>
          <span className="ic">{k.ic}</span>
          <b>{k.t}</b>
          <span>{k.d}</span>
          <em>{open.has(i) ? k.x : "Tap: what if it weren't so?"}</em>
        </button>
      ))}
    </div>
  );
}

/* ---------- speed distribution ---------- */

export function SpeedCurve() {
  const [id, setId] = useState("N2");
  const [T, setT] = useState(300);
  const g = SPEED_GASES.find((x) => x.id === id);
  const xMax = Math.ceil((3 * speedMP(1000, g.M)) / 500) * 500;
  // Plotted per 1000 m/s so the axis shows short numbers.
  const height = (v, temp) => maxwell(v, temp, g.M) * 1000;
  const yMax = Math.ceil(height(speedMP(150, g.M), 150) * 1.1 * 2) / 2;
  const curve = (temp) => Array.from({ length: 121 }, (_, i) => { const v = (i * xMax) / 120; return [v, height(v, temp)]; });
  const at = (v, color, text) => ({ x: v, y: height(v, T), color, text });
  return (
    <div className="pc-panel">
      <div className="pc-ctl-chips">
        {SPEED_GASES.map((x) => <button key={x.id} className={`pc-chipbtn${id === x.id ? " active" : ""}`} onClick={() => setId(x.id)}>{x.f}</button>)}
      </div>
      <Slider label="Temperature" value={T} min={150} max={1000} step={10} unit="K" tone="#fb923c" onChange={setT} />
      <div className="gs-wide-graph">
        <Graph xMax={xMax} yMax={yMax} xTicks={5} yTicks={Math.round(yMax * 2)} xLabel="Speed (m/s)" yLabel="Share of molecules"
          curves={[{ pts: curve(300), color: "#64748b", dash: "5 5" }, { pts: curve(T), color: g.c }]}
          marks={[at(speedMP(T, g.M), "#facc15", "①"), at(speedAvg(T, g.M), "#fb923c", "②"), at(speedRMS(T, g.M), "#fb7185", "③")]} />
      </div>
      <Readout items={[["① Most probable √(2RT/M)", `${Math.round(speedMP(T, g.M))} m/s`, "#facc15"], ["② Average √(8RT/πM)", `${Math.round(speedAvg(T, g.M))} m/s`, "#fb923c"], ["③ RMS √(3RT/M)", `${Math.round(speedRMS(T, g.M))} m/s`, "#fb7185"], ["Average KE = (3/2)kT", `${(1.5 * K_B * T * 1e21).toFixed(2)} × 10⁻²¹ J`, "#4ade80"]]} />
      <p className="pc-note">The dashed curve is 300 K. Heat the gas and the peak slides right and flattens. Change the gas at one temperature: the speeds change, the average kinetic energy does not.</p>
    </div>
  );
}

/* ---------- effusion race ---------- */

export function EffusionRace() {
  const [a, setA] = useState("H2");
  const [b, setB] = useState("O2");
  const [running, setRunning] = useState(false);
  const [time, setTime] = useState(0);
  const raf = useRef(0);
  const A = SPEED_GASES.find((x) => x.id === a);
  const B = SPEED_GASES.find((x) => x.id === b);
  // The lighter gas always finishes in 3 seconds; the other takes √(M ratio) times as long.
  const light = Math.min(A.M, B.M);
  const need = (g) => 3 * Math.sqrt(g.M / light);
  const end = Math.max(need(A), need(B));

  useEffect(() => {
    if (!running) return undefined;
    let start = null;
    const tick = (now) => {
      if (start === null) start = now;
      const t = (now - start) / 1000;
      setTime(t);
      if (t < end) raf.current = requestAnimationFrame(tick);
      else setRunning(false);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [running, end]);

  const pick = (set) => (e) => { setRunning(false); setTime(0); set(e.target.value); };
  const ratio = Math.sqrt(B.M / A.M);
  return (
    <div className="pc-panel">
      <div className="pc-ctl-row">
        <select className="hy-sel" value={a} onChange={pick(setA)} aria-label="First gas">{SPEED_GASES.map((g) => <option key={g.id} value={g.id}>{g.f}</option>)}</select>
        <span className="gs-vs">VS</span>
        <select className="hy-sel" value={b} onChange={pick(setB)} aria-label="Second gas">{SPEED_GASES.map((g) => <option key={g.id} value={g.id}>{g.f}</option>)}</select>
        <button className="pc-btn" onClick={() => { setTime(0); setRunning(true); }} disabled={running}>▶ Start the race</button>
      </div>
      {[A, B].map((g, lane) => {
        const done = Math.min(1, time / need(g));
        return (
          <div className="gs-lane" key={lane}>
            <div className="gs-tank" style={{ "--c": g.c }}>
              <b>{g.f}</b>
              {running && done < 1 && [0, 1, 2, 3, 4].map((k) => <i key={k} style={{ animationDuration: `${0.45 * Math.sqrt(g.M / light)}s`, animationDelay: `${k * 0.12}s`, top: `${20 + k * 14}%` }} />)}
            </div>
            <div className="gs-hole" />
            <div className="gs-track"><span style={{ width: `${done * 100}%`, background: g.c }} /><em>{Math.round(done * 100)}% escaped</em></div>
          </div>
        );
      })}
      <div className="hy-eqline">r({A.f}) / r({B.f}) = √(M₂/M₁) = √({B.M}/{A.M}) = {ratio.toFixed(2)}</div>
      <p className="pc-note">{ratio > 1.001 ? `${A.f} is ${ratio.toFixed(2)} times faster than ${B.f}.` : ratio < 0.999 ? `${B.f} is ${(1 / ratio).toFixed(2)} times faster than ${A.f}.` : "Same gas, same speed — it is a tie."}</p>
    </div>
  );
}

/* ---------- ammonia / hydrogen chloride diffusion tube ---------- */

export function AmmoniaTube() {
  const [go, setGo] = useState(false);
  const meet = Math.sqrt(36.5) / (Math.sqrt(36.5) + Math.sqrt(17)); // fraction of tube covered by NH3
  return (
    <div className="pc-panel">
      <div className={`gs-tube${go ? " go" : ""}`} style={{ "--meet": `${(meet * 100).toFixed(1)}%` }}>
        <span className="gs-plug l">NH₃</span>
        <span className="gs-cloud l" />
        <span className="gs-cloud r" />
        <span className="gs-ring" />
        <span className="gs-plug r">HCl</span>
      </div>
      <div className="pc-row">
        {go
          ? <button className="pc-btn ghost" onClick={() => setGo(false)}><RotateCcw size={16} /> Reset</button>
          : <button className="pc-btn" onClick={() => setGo(true)}>Let them diffuse</button>}
        {go && <span className="gs-late">White ring of NH₄Cl forms nearer the HCl end.</span>}
      </div>
      <p className="pc-note">NH₃ (M = 17) is lighter than HCl (M = 36.5), so it travels about 1.47 times as far in the same time. A classic demonstration — shown here as a simulation only. <span className="hy-extra">extra</span></p>
    </div>
  );
}
