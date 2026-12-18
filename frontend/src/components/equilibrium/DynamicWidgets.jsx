import { useEffect, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { Slider, Readout, Graph } from "../gaseous/LawWidgets.jsx";
import { useFlip, DT, KEEP } from "./useFlip.js";
import { waterVP, spread } from "./model.js";

/* ---------- hero: a live A ⇌ B see-saw ---------- */

export function HeroEquilibrium() {
  const [lean, setLean] = useState(50); // percentage B at equilibrium
  const kf = lean / 50;
  const kr = (100 - lean) / 50;
  const sim = useFlip({ n: 60, kf, kr });
  const share = sim.b / 60;
  const settled = Math.abs(share - lean / 100) < 0.12;
  return (
    <div className="gs-hero-visual">
      <div className="eq-pond" aria-label={`${sim.a} reactant molecules and ${sim.b} product molecules`}>
        {sim.inA.map((isA, i) => (
          <span key={i} className={`eq-dot ${isA ? "a" : "b"}`} style={{ left: `${4 + spread(i, 61, 7) * 90}%`, top: `${5 + spread(i, 37, 13) * 86}%`, animationDelay: `${-(i % 9) / 5}s` }} />
        ))}
      </div>
      <div className="eq-beam-wrap" aria-hidden="true">
        <div className="eq-beam" style={{ transform: `rotate(${(share - 0.5) * 22}deg)` }}>
          <span className="l">A · {sim.a}</span><span className="r">B · {sim.b}</span>
        </div>
        <div className="eq-pivot" />
      </div>
      <Slider label="⚖️ Where should it settle?" value={lean} min={10} max={90} step={5} unit="% B" tone="#22d3ee" onChange={setLean} />
      <div className="gs-hero-caption">{settled ? "Balanced — yet molecules never stop changing." : "Settling… one direction is winning for now."}</div>
    </div>
  );
}

/* ---------- the dynamic-equilibrium lab ---------- */

export function DynamicLab() {
  const N = 100;
  const [kf0, setKf] = useState(0.6);
  const [kr0, setKr] = useState(0.3);
  const [fast, setFast] = useState(false);
  const [running, setRunning] = useState(true);
  const [tag, setTag] = useState(false);
  const boost = fast ? 4 : 1;
  const kf = kf0 * boost;
  const kr = kr0 * boost;
  const sim = useFlip({ n: N, kf, kr, running });
  const conc = (key) => sim.hist.map((h, i) => [i * DT, h[key]]);
  const rf = kf * sim.a;
  const rr = kr * sim.b;
  const rateMax = Math.ceil(Math.max(kf, kr) * N / 20) * 20;
  const near = Math.abs(rf - rr) <= 0.2 * Math.max(rf, rr, 1);
  return (
    <div className="pc-panel">
      <div className="pc-ctl-chips">
        <button className="pc-chipbtn" onClick={() => { sim.reset(1); setRunning(true); }}>▶ Start with only A</button>
        <button className="pc-chipbtn" onClick={() => { sim.reset(0); setRunning(true); }}>▶ Start with only B</button>
        <button className={`pc-chipbtn${fast ? " active" : ""}`} onClick={() => setFast((v) => !v)}>⚡ Catalyst {fast ? "on" : "off"}</button>
        <button className={`pc-chipbtn${tag ? " active" : ""}`} onClick={() => setTag((v) => !v)}>🔍 Follow one molecule</button>
        <button className="pc-chipbtn" onClick={() => setRunning((v) => !v)}>{running ? <><Pause size={15} /> Pause</> : <><Play size={15} /> Run</>}</button>
      </div>
      <div className="eq-grid" aria-label={`${sim.a} molecules of A and ${sim.b} of B`}>
        {sim.inA.map((isA, i) => <span key={i} className={`eq-cell ${isA ? "a" : "b"}${tag && i === 0 ? " tag" : ""}`} />)}
      </div>
      {tag && <p className="pc-note al-pop">The ringed molecule is now <b>{sim.inA[0] ? "A" : "B"}</b>. Times it has switched since the start: <b>{sim.flips}</b>. It keeps switching even when the totals are steady.</p>}
      <Readout items={[["A (orange)", sim.a, "#fb923c"], ["B (cyan)", sim.b, "#22d3ee"], ["Forward rate", rf.toFixed(0), "#fb923c"], ["Reverse rate", rr.toFixed(0), "#22d3ee"]]} />
      <div className={`eq-status${near ? " on" : ""}`}>{near ? "⚖️ Forward rate ≈ reverse rate: dynamic equilibrium" : "⏳ Not yet at equilibrium"}</div>
      <div className="pc-two">
        <div>
          <Graph label="Number of A and B molecules against time" xMax={KEEP * DT} yMax={N} xLabel="time (s)" yLabel="molecules" curves={[{ pts: conc("a"), color: "#fb923c" }, { pts: conc("b"), color: "#22d3ee" }]} />
          <p className="pc-note">Amounts become <b>constant</b> (not necessarily equal).</p>
        </div>
        <div>
          <Graph label="Forward and reverse rates against time" xMax={KEEP * DT} yMax={rateMax} xLabel="time (s)" yLabel="rate" curves={[{ pts: sim.hist.map((h, i) => [i * DT, kf * h.a]), color: "#fb923c" }, { pts: sim.hist.map((h, i) => [i * DT, kr * h.b]), color: "#22d3ee" }]} />
          <p className="pc-note">The two rates <b>meet</b> and stay together.</p>
        </div>
      </div>
      <Slider label="Forward rate constant" value={kf0} min={0.1} max={1.2} step={0.1} unit="s⁻¹" tone="#fb923c" onChange={(v) => setKf(Math.round(v * 10) / 10)} />
      <Slider label="Reverse rate constant" value={kr0} min={0.1} max={1.2} step={0.1} unit="s⁻¹" tone="#22d3ee" onChange={(v) => setKr(Math.round(v * 10) / 10)} />
      <p className="pc-note">At equilibrium B : A tends to k(forward) : k(reverse) = <b>{(kf0 / kr0).toFixed(2)}</b>. The catalyst speeds up both, so this ratio does not move.</p>
    </div>
  );
}

/* ---------- physical equilibria: molecules hopping between two phases ---------- */

const CASES = [
  { id: "sl", label: "🧊 Ice ⇌ water", eq: "H₂O(s) ⇌ H₂O(l)", one: "solid ice", two: "liquid water", fwd: "melting", rev: "freezing", note: "Holds only at the melting point, with both phases present." },
  { id: "lv", label: "💧 Water ⇌ vapour", eq: "H₂O(l) ⇌ H₂O(g)", one: "liquid", two: "vapour", fwd: "evaporation", rev: "condensation", note: "In a closed container the vapour settles at the equilibrium vapour pressure." },
  { id: "sv", label: "🟣 Iodine", eq: "I₂(s) ⇌ I₂(g)", one: "solid iodine", two: "violet vapour", fwd: "sublimation", rev: "deposition", note: "Solid turns straight into vapour and back again." },
  { id: "ds", label: "🍬 Sugar in water", eq: "sugar(s) ⇌ sugar(aq)", one: "undissolved sugar", two: "dissolved sugar", fwd: "dissolving", rev: "crystallising", note: "A saturated solution — only while some solid remains." },
];

function phasePos(kind, isOne, i) {
  const col = i % 12;
  const row = Math.floor(i / 12);
  if (isOne) {
    if (kind === "lv") return { left: 4 + spread(i, 61, 3) * 90, top: 62 + spread(i, 29, 11) * 32 };
    if (kind === "sl") return { left: 6 + col * 3.6, top: 60 + row * 9 };
    return { left: 27 + col * 4, top: 66 + row * 8 };
  }
  if (kind === "sl") return { left: 54 + spread(i, 61, 3) * 40, top: 48 + spread(i, 29, 11) * 46 };
  if (kind === "ds") return { left: 4 + spread(i, 61, 3) * 90, top: 8 + spread(i, 29, 11) * 52 };
  return { left: 4 + spread(i, 61, 3) * 90, top: 5 + spread(i, 29, 11) * 46 };
}

export function PhysicalLab() {
  const [id, setId] = useState("sl");
  const c = CASES.find((x) => x.id === id);
  const n = 48;
  const sim = useFlip({ n, kf: 0.5, kr: 0.5 });
  return (
    <div className="pc-panel">
      <div className="pc-ctl-chips">
        {CASES.map((x) => <button key={x.id} className={`pc-chipbtn${id === x.id ? " active" : ""}`} onClick={() => { setId(x.id); sim.reset(1); }}>{x.label}</button>)}
      </div>
      <div className="hy-eqline">{c.eq}</div>
      <div className={`eq-vessel eq-vessel--${id}`} aria-label={`${sim.a} particles as ${c.one}, ${sim.b} as ${c.two}`}>
        {sim.inA.map((isOne, i) => {
          const p = phasePos(id, isOne, i);
          return <span key={i} className={`eq-part ${isOne ? "one" : "two"}`} style={{ left: `${p.left}%`, top: `${p.top}%` }} />;
        })}
      </div>
      <Readout items={[[c.one, sim.a, "#a78bfa"], [c.two, sim.b, "#22d3ee"], [`${c.fwd} / s`, (0.5 * sim.a).toFixed(0), "#fb923c"], [`${c.rev} / s`, (0.5 * sim.b).toFixed(0), "#4ade80"]]} />
      <p className="pc-note">{c.note} Watch: particles keep crossing both ways, but the totals barely move.</p>
    </div>
  );
}

/* ---------- vapour pressure: closed versus open ---------- */

export function VapourLab() {
  const [temp, setTemp] = useState(50);
  const [open, setOpen] = useState(false);
  const [s, setS] = useState({ vap: 0, gone: 0 });
  const TOTAL = 120;
  const share = 0.05 + 0.55 * (waterVP(temp) / 760); // fraction in the vapour at equilibrium (closed)

  useEffect(() => {
    const id = setInterval(() => {
      setS((p) => {
        const liquid = TOTAL - p.vap - p.gone;
        if (open) {
          const out = Math.min(liquid, Math.max(liquid > 0 ? 1 : 0, Math.round(liquid * share * 0.09)));
          const left = Math.ceil(p.vap * 0.5);
          return { vap: p.vap - left + out, gone: p.gone + left };
        }
        const gap = Math.round(share * (TOTAL - p.gone)) - p.vap;
        const step = gap === 0 ? 0 : Math.sign(gap) * Math.max(1, Math.round(Math.abs(gap) * 0.12));
        return { vap: p.vap + step, gone: p.gone };
      });
    }, 200);
    return () => clearInterval(id);
  }, [share, open]);

  const liquid = TOTAL - s.vap - s.gone;
  const pressure = open ? null : waterVP(temp) * Math.min(1, s.vap / Math.max(1, share * (TOTAL - s.gone)));
  return (
    <div className="pc-panel">
      <div className="pc-ctl-chips">
        <button className={`pc-chipbtn${!open ? " active" : ""}`} onClick={() => setOpen(false)}>🔒 Closed flask</button>
        <button className={`pc-chipbtn${open ? " active" : ""}`} onClick={() => setOpen(true)}>💨 Open beaker</button>
        <button className="pc-chipbtn" onClick={() => setS({ vap: 0, gone: 0 })}><RotateCcw size={15} /> Refill</button>
      </div>
      <div className={`eq-flask${open ? " open" : ""}`}>
        <div className="eq-water" style={{ height: `${8 + (liquid / TOTAL) * 40}%` }} />
        {Array.from({ length: s.vap }, (_, i) => (
          <span key={i} className="eq-steam" style={{ left: `${4 + spread(i, 61, 7) * 90}%`, top: `${6 + spread(i, 37, 3) * 40}%`, animationDelay: `${-(i % 7) / 4}s` }} />
        ))}
      </div>
      <Slider label="🌡️ Temperature" value={temp} min={20} max={100} step={5} unit="°C" tone="#fb923c" onChange={setTemp} />
      <Readout items={[["Liquid left", `${Math.round((liquid / TOTAL) * 100)} %`, "#38bdf8"], ["Water vapour pressure", open ? "never settles" : `${pressure.toFixed(0)} mm Hg`, "#a78bfa"], ["Equilibrium value", `${waterVP(temp).toFixed(0)} mm Hg`, "#4ade80"]]} />
      <p className="pc-note">{open
        ? "Open system: vapour escapes, so condensation cannot keep up. The water keeps disappearing — no equilibrium."
        : "Closed system: vapour builds up until it condenses as fast as it evaporates. Heat it and the equilibrium vapour pressure rises; at 100 °C it reaches 760 mm Hg."}</p>
    </div>
  );
}

/* ---------- the soft-drink bottle ---------- */

export function SodaLab() {
  const [p, setP] = useState(3);
  const [open, setOpen] = useState(false);
  const [diss, setDiss] = useState(0.102);
  const target = open ? 0 : 0.034 * p;

  useEffect(() => {
    const id = setInterval(() => {
      setDiss((d) => (Math.abs(target - d) < 0.0008 ? target : d + (target - d) * (open ? 0.05 : 0.2)));
    }, 150);
    return () => clearInterval(id);
  }, [target, open]);

  const bubbles = open ? Math.round(diss * 220) : 0;
  return (
    <div className="pc-panel">
      <div className="pc-ctl-chips">
        <button className={`pc-chipbtn${!open ? " active" : ""}`} onClick={() => setOpen(false)}>🔒 Cap on</button>
        <button className={`pc-chipbtn${open ? " active" : ""}`} onClick={() => setOpen(true)}>🍾 Open the cap</button>
      </div>
      <div className="eq-bottle-row">
        <div className={`eq-bottle${open ? " open" : ""}`}>
          <div className="eq-cap" />
          <div className="eq-head">
            {!open && Array.from({ length: p * 7 }, (_, i) => <span key={i} className="eq-co2" style={{ left: `${6 + spread(i, 61, 7) * 84}%`, top: `${8 + spread(i, 37, 3) * 76}%` }} />)}
          </div>
          <div className="eq-cola">
            {Array.from({ length: Math.round(diss * 200) }, (_, i) => <span key={i} className="eq-co2 in" style={{ left: `${6 + spread(i, 61, 7) * 84}%`, top: `${6 + spread(i, 37, 3) * 86}%` }} />)}
            {Array.from({ length: bubbles }, (_, i) => <span key={`b${i}`} className="eq-fizz" style={{ left: `${8 + spread(i, 43, 9) * 80}%`, animationDelay: `${-spread(i, 77, 5) * 2}s` }} />)}
          </div>
        </div>
        <div className="eq-bottle-side">
          <Slider label="CO₂ pressure used to fill" value={p} min={1} max={5} unit="atm" tone="#22d3ee" onChange={setP} />
          <Readout items={[["Dissolved CO₂", `${diss.toFixed(3)} mol/L`, "#22d3ee"], ["State", open ? (diss < 0.005 ? "flat" : "fizzing") : "sealed, at equilibrium", "#4ade80"]]} />
          <p className="pc-note">Sealed: CO₂(g) ⇌ CO₂(aq). More gas pressure means more gas dissolves (Henry's law, about 0.034 mol L⁻¹ atm⁻¹ at 25 °C — extra). Opened: the gas above escapes, so the equilibrium shifts out of solution.</p>
        </div>
      </div>
    </div>
  );
}
