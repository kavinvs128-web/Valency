import { useState, useEffect, useRef } from "react";
import { RotateCcw } from "lucide-react";
import { Slider, Readout, Graph, Sci } from "../gaseous/LawWidgets.jsx";
import { ENTROPY_CHANGES, GIBBS_CASES, R_SI } from "../../data/thermoData.js";

const fmt = (x, d = 1) => (Number.isFinite(x) ? x.toFixed(d).replace("-", "−") : "—");
const sgn = (x, d = 1) => `${x > 0 ? "+" : x < 0 ? "−" : ""}${Math.abs(x).toFixed(d)}`;

/* ---------- gas spreading into a vacuum: entropy as arrangements ---------- */

const EW = 600, EH = 280;

export function EntropyBox() {
  const [N, setN] = useState(10);
  const [open, setOpen] = useState(false);
  const [left, setLeft] = useState(N);
  const canvasRef = useRef(null);
  const openRef = useRef(false);

  const setWall = (isOpen) => { openRef.current = isOpen; setOpen(isOpen); if (!isOpen) setLeft(N); };
  const choose = (n) => { openRef.current = false; setOpen(false); setN(n); setLeft(n); };
  const toggle = () => setWall(!open);
  const reset = () => setWall(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = EW * dpr;
    canvas.height = EH * dpr;
    ctx.scale(dpr, dpr);
    const calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0.3 : 1;
    const parts = Array.from({ length: N }, () => {
      const a = Math.random() * Math.PI * 2;
      return { x: 14 + Math.random() * (EW / 2 - 28), y: 14 + Math.random() * (EH - 28), dx: Math.cos(a), dy: Math.sin(a) };
    });
    let last = performance.now();
    let frame = 0;
    let since = last;
    let visible = true;
    const r = 7;
    const tick = (now) => {
      frame = requestAnimationFrame(tick);
      const dt = Math.min((now - last) / 1000, 0.04);
      last = now;
      if (!visible) return;
      const opened = openRef.current;
      const rightWall = EW, mid = EW / 2;
      ctx.clearRect(0, 0, EW, EH);
      ctx.fillStyle = "rgba(251, 146, 60, .07)";
      ctx.fillRect(0, 0, mid, EH);
      let inLeft = 0;
      for (const p of parts) {
        p.x += p.dx * 150 * calm * dt;
        p.y += p.dy * 150 * calm * dt;
        if (p.x < r) { p.x = r; p.dx = Math.abs(p.dx); }
        if (p.x > rightWall - r) { p.x = rightWall - r; p.dx = -Math.abs(p.dx); }
        if (!opened && p.x > mid - r) {
          if (p.x > mid + r) p.x = r + Math.random() * (mid - 3 * r); // the wall came back: bring stragglers home
          else { p.x = mid - r; p.dx = -Math.abs(p.dx); }
        }
        if (p.y < r) { p.y = r; p.dy = Math.abs(p.dy); }
        if (p.y > EH - r) { p.y = EH - r; p.dy = -Math.abs(p.dy); }
        if (p.x < mid) inLeft++;
        ctx.fillStyle = p.x < mid ? "#fb923c" : "#22d3ee";
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.strokeStyle = opened ? "rgba(148,163,184,.35)" : "#94a3b8";
      ctx.lineWidth = opened ? 2 : 6;
      ctx.setLineDash(opened ? [8, 8] : []);
      ctx.beginPath();
      ctx.moveTo(mid, 0);
      ctx.lineTo(mid, EH);
      ctx.stroke();
      ctx.setLineDash([]);
      if (now - since > 350) { since = now; setLeft(inLeft); }
    };
    const io = "IntersectionObserver" in window ? new IntersectionObserver(([en]) => { visible = en.isIntersecting; }) : null;
    if (io) io.observe(canvas);
    frame = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(frame); if (io) io.disconnect(); };
  }, [N]);

  const W = Math.pow(2, N);
  const wText = N <= 20 ? W.toLocaleString("en-IN") : `2^${N}`;
  const lnW = N * Math.LN2;
  return (
    <div className="pc-panel">
      <div className="pc-ctl-chips">
        {[4, 10, 30].map((n) => <button key={n} className={`pc-chipbtn${N === n ? " active" : ""}`} onClick={() => choose(n)}>{n} molecules</button>)}
      </div>
      <canvas ref={canvasRef} className="gs-chamber" style={{ marginTop: 16, aspectRatio: `${EW} / ${EH}` }} role="img" aria-label="Gas molecules, first held in the left half and then free to spread into the whole box" />
      <div className="pc-row" style={{ marginTop: 14 }}>
        <button className="pc-btn" onClick={toggle}>{open ? "🔒 Put the wall back" : "🔓 Remove the partition"}</button>
        <button className="pc-btn ghost" onClick={reset}><RotateCcw size={16} /> Reset</button>
      </div>
      <Readout items={[["Molecules in the left half", `${left} of ${N}`, "#fb923c"], ["Ways each molecule can be placed", open ? "left OR right" : "left only", "#22d3ee"], ["Arrangements W (halves)", open ? wText : "1", "#4ade80"], ["S = k ln W (units of k)", open ? fmt(lnW, 1) : "0", "#a78bfa"]]} />
      <p className="pc-note">{open ? `Once the wall is gone, each molecule may be on either side — ${N} molecules can be arranged in ${wText} ways. The chance that they all wander back into the left half is 1 in ${wText}. That is why gases spread out but never un-spread.` : "With the wall in place all the molecules are held on the left. There is only one arrangement, so the entropy is low. Remove the partition and watch."}</p>
    </div>
  );
}

/* ---------- ΔS = q(rev)/T ---------- */

export function EntropyChange() {
  const [id, setId] = useState("melt");
  const c = ENTROPY_CHANGES.find((x) => x.id === id);
  const dS = c.q / c.T;
  const maxAbs = 120;
  return (
    <div className="pc-panel">
      <div className="pc-ctl-chips">
        {ENTROPY_CHANGES.map((x) => <button key={x.id} className={`pc-chipbtn${id === x.id ? " active" : ""}`} onClick={() => setId(x.id)}>{x.label}</button>)}
      </div>
      <div className="gs-lab" style={{ marginTop: 18 }}>
        <div className="gs-answer-card">
          <div className="f">ΔS = q(rev) / T = {sgn(c.q, 0)} J ÷ {c.T} K</div>
          <div className="v" style={{ color: dS > 0 ? "#4ade80" : "#fb7185" }}>{sgn(dS, 1)} <small>J mol⁻¹ K⁻¹</small></div>
          <div className="r">{dS > 0 ? "Disorder increases" : "Disorder decreases"}</div>
        </div>
        <div>
          {ENTROPY_CHANGES.map((x) => {
            const v = x.q / x.T;
            return <div className="gs-hbar" key={x.id} style={{ opacity: x.id === id ? 1 : 0.5 }}><span style={{ width: 150 }}>{x.label.split(" at ")[0]}</span><div><i style={{ width: `${(Math.abs(v) / maxAbs) * 100}%`, background: v > 0 ? "#4ade80" : "#fb7185" }} /></div><b>{sgn(v, 1)}</b></div>;
          })}
        </div>
      </div>
      <p className="pc-note">Boiling gives a far bigger jump than melting: a gas is much more disordered than a liquid. Reverse the process and ΔS has the same size but the opposite sign. (q(rev) is the heat of fusion or vaporisation, typical values.)</p>
    </div>
  );
}

/* ---------- the entropy of the universe ---------- */

export function UniverseLab() {
  const [T, setT] = useState(280);
  const dSsys = 6010 / 273.15;
  const dSsur = -6010 / T;
  const dSuni = dSsys + dSsur;
  const state = Math.abs(dSuni) < 0.1 ? "eq" : dSuni > 0 ? "go" : "no";
  const text = { eq: "ΔS(universe) ≈ 0 — reversible. This is the melting point, 273 K.", go: "ΔS(universe) > 0 — melting is spontaneous.", no: "ΔS(universe) < 0 — melting does NOT happen; the reverse (freezing) is spontaneous." }[state];
  const col = { eq: "#facc15", go: "#4ade80", no: "#fb7185" }[state];
  return (
    <div className="pc-panel">
      <p className="pc-note" style={{ marginTop: 0 }}>1 mol of ice (ΔH(fusion) = +6010 J) is placed in surroundings at temperature T. Does it melt?</p>
      <Slider label="Temperature of the surroundings" value={T} min={255} max={295} step={1} unit="K" tone="#fb923c" onChange={setT} />
      <div className="td-uni">
        {[["ΔS(system)", dSsys, "#22d3ee"], ["ΔS(surroundings)", dSsur, "#fb923c"], ["ΔS(universe)", dSuni, col]].map(([k, v, c]) => (
          <div key={k} className="td-uni-col">
            <div className="td-uni-bar"><i style={{ height: `${Math.min(Math.abs(v) / 24, 1) * 100}%`, background: c, [v >= 0 ? "bottom" : "top"]: "50%" }} /></div>
            <b style={{ color: c }}>{sgn(v, 2)}</b>
            <span>{k}</span>
          </div>
        ))}
      </div>
      <div className="hy-eqline" style={{ borderLeftColor: col }}>ΔS(universe) = ΔS(system) + ΔS(surroundings) = {fmt(dSsys, 2)} + ({fmt(dSsur, 2)}) = <b>{sgn(dSuni, 2)} J K⁻¹</b></div>
      <p className="pc-note al-pop" key={state} style={{ color: col }}>{text}</p>
      <p className="pc-note">For a spontaneous process the entropy of the universe increases; for a reversible one it stays the same. Units: J mol⁻¹ K⁻¹. <span className="hy-extra">extra</span></p>
    </div>
  );
}

/* ---------- third law: a crystal at absolute zero ---------- */

export function AbsoluteZero() {
  const [T, setT] = useState(150);
  const amp = Math.sqrt(T / 300) * 9;
  const pct = Math.round((T / 300) * 100);
  return (
    <div className="pc-panel">
      <div className="gs-lab">
        <div className="td-crystal" style={{ "--amp": `${amp}px` }} aria-hidden="true">
          {Array.from({ length: 35 }, (_, i) => <i key={i} className={T === 0 ? "still" : ""} style={{ animationDelay: `${(i % 7) * -0.09}s`, animationDuration: `${0.22 + (i % 5) * 0.03}s` }} />)}
        </div>
        <div>
          <Slider label="Cool the perfect crystal" value={T} min={0} max={300} step={10} unit="K" tone="#22d3ee" onChange={setT} />
          <div className="gs-hbar"><span>Disorder (illustration)</span><div><i style={{ width: `${pct}%`, background: "#a78bfa" }} /></div><b>{T === 0 ? "S = 0" : "S > 0"}</b></div>
          <p className="pc-note">{T === 0 ? "At 0 K every particle sits perfectly still in a perfect pattern — there is exactly one arrangement, so S = 0. This is the third law." : "Cooling shrinks the vibrations and lowers the entropy. Slide to 0 K."}</p>
        </div>
      </div>
      <p className="pc-note">The third law fixes a zero point for entropy, so we can quote <b>absolute</b> entropies. The bar is a sketch, not a measured curve.</p>
    </div>
  );
}

/* ---------- Gibbs free energy ---------- */

export function GibbsLab() {
  const [dH, setDH] = useState(40);
  const [dS, setDS] = useState(150);
  const [T, setT] = useState(300);
  const dG = dH - (T * dS) / 1000;
  const Tc = dS !== 0 ? (dH * 1000) / dS : NaN;
  const hasCross = Number.isFinite(Tc) && Tc > 0 && Tc < 1000;
  const verdict = Math.abs(dG) < 0.5 ? { t: "At equilibrium (ΔG ≈ 0)", c: "#facc15" } : dG < 0 ? { t: "Spontaneous (ΔG < 0)", c: "#4ade80" } : { t: "Non-spontaneous (ΔG > 0)", c: "#fb7185" };
  const line = [[0, dH], [1000, dH - dS]];
  const load = (c) => { setDH(c.dH); setDS(c.dS); setT(c.T); };
  const active = (c) => c.dH === dH && c.dS === dS && c.T === T;
  return (
    <div className="pc-panel">
      <div className="pc-ctl-chips">
        {GIBBS_CASES.map((c) => <button key={c.id} className={`pc-chipbtn${active(c) ? " active" : ""}`} style={{ borderColor: c.tone }} onClick={() => load(c)}>{c.head}</button>)}
      </div>
      <div className="gs-lab" style={{ marginTop: 18 }}>
        <div>
          <Slider label="ΔH" value={dH} min={-200} max={200} step={10} unit="kJ mol⁻¹" tone="#fb923c" onChange={setDH} />
          <Slider label="ΔS" value={dS} min={-300} max={300} step={10} unit="J mol⁻¹ K⁻¹" tone="#22d3ee" onChange={setDS} />
          <Slider label="Temperature" value={T} min={100} max={1000} step={10} unit="K" tone="#a78bfa" onChange={setT} />
        </div>
        <Graph xMax={1000} yMin={-500} yMax={500} xTicks={5} yTicks={4} xLabel="Temperature (K)" yLabel="ΔG (kJ mol⁻¹)" curves={[{ pts: line, color: verdict.c }]} dot={[T, dG]} marks={hasCross ? [{ x: Tc, y: 0, color: "#facc15", text: `${fmt(Tc, 0)} K` }] : []} />
      </div>
      <div className="td-verdict" style={{ borderColor: verdict.c }}>
        <div className="td-verdict-g" style={{ color: verdict.c }}>ΔG = {sgn(dG, 1)} kJ mol⁻¹</div>
        <div className="td-verdict-t">{verdict.t}</div>
      </div>
      <div className="hy-eqline">ΔG = ΔH − TΔS = {fmt(dH, 0)} − ({T} × {fmt(dS / 1000, 3)}) = <b>{fmt(dG, 1)} kJ mol⁻¹</b></div>
      <p className="pc-note">Convert ΔS to kJ mol⁻¹ K⁻¹ (÷ 1000) before combining with ΔH in kJ. {hasCross ? `The line crosses ΔG = 0 at T = ΔH/ΔS ≈ ${fmt(Tc, 0)} K — the spontaneity switches there.` : "With these signs the line never crosses ΔG = 0 between 0 and 1000 K."}</p>
      <h4 className="td-sub">The four sign combinations</h4>
      <div className="td-sign-grid">
        {GIBBS_CASES.slice(0, 4).map((c) => (
          <button key={c.id} className="td-sign-card" style={{ "--c": c.tone }} onClick={() => load(c)}>
            <b>{c.head}</b>
            <span>{c.result}</span>
            <em>{c.eg}</em>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------- ΔG and the equilibrium constant ---------- */

export function EquilibriumLab() {
  const [dG0, setDG0] = useState(-10);
  const [xi, setXi] = useState(0.1);
  const T = 298;
  const RT = (R_SI * T) / 1000; // kJ mol⁻¹
  const K = Math.exp(-dG0 / RT);
  const xiEq = K / (1 + K);
  const G = (x) => dG0 * x + RT * (x * Math.log(x) + (1 - x) * Math.log(1 - x));
  const pts = Array.from({ length: 140 }, (_, i) => { const x = 0.0005 + (0.999 * i) / 139; return [x, G(x)]; });
  const dG = dG0 + RT * Math.log(xi / (1 - xi));
  const kText = K >= 1000 || K < 0.001 ? <Sci value={K} digits={1} /> : K.toFixed(K < 1 ? 3 : 2);
  const dir = Math.abs(dG) < 0.4 ? { t: "At equilibrium: ΔG ≈ 0", c: "#facc15" } : dG < 0 ? { t: "ΔG < 0: the reaction runs forward →", c: "#4ade80" } : { t: "ΔG > 0: the reaction runs backward ←", c: "#fb7185" };
  const kv = K > 1.05 ? "K > 1  →  ΔG° is negative" : K < 0.95 ? "K < 1  →  ΔG° is positive" : "K = 1  →  ΔG° = 0";
  return (
    <div className="pc-panel">
      <p className="pc-note" style={{ marginTop: 0 }}>A ⇌ B at 298 K. The curve shows the free energy of the whole mixture as A turns into B. Reactions slide <b>downhill</b> to the lowest point.</p>
      <div className="gs-lab">
        <div>
          <Slider label="Standard Gibbs energy change, ΔG°" value={dG0} min={-30} max={30} step={2.5} unit="kJ mol⁻¹" tone="#a78bfa" onChange={setDG0} />
          <Slider label="How far the reaction has gone (fraction B)" value={xi} min={0.02} max={0.98} step={0.02} unit="" tone="#22d3ee" onChange={setXi} />
          <div className="td-verdict" style={{ borderColor: dir.c }}>
            <div className="td-verdict-g" style={{ color: dir.c }}>ΔG = {sgn(dG, 1)} kJ</div>
            <div className="td-verdict-t">{dir.t}</div>
          </div>
        </div>
        <Graph xMax={1} yMin={-35} yMax={35} xTicks={5} yTicks={7} xLabel="Extent of reaction (fraction of B)" yLabel="G of mixture (kJ)" curves={[{ pts, color: "#a78bfa" }]} dot={[xi, G(xi)]} marks={[{ x: xiEq, y: G(xiEq), color: "#facc15", text: "equilibrium" }]} />
      </div>
      <Readout items={[["K = e^(−ΔG°/RT)", kText, "#a78bfa"], ["Mixture at equilibrium", `${fmt(xiEq * 100, 1)} % B`, "#facc15"], ["Rule", kv, "#4ade80"]]} />
      <div className="hy-eqline">ΔG° = −RT ln K</div>
      <p className="pc-note">At the bottom of the bowl the slope is zero — <b>ΔG of the mixture is zero</b>. ΔG° itself is zero only when K = 1. R = 8.314 J mol⁻¹ K⁻¹; K is dimensionless. The curve includes the mixing term, which is why the minimum is never at an end. <span className="hy-extra">extra</span></p>
    </div>
  );
}
