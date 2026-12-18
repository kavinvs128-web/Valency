import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { Slider, Readout } from "../gaseous/LawWidgets.jsx";
import { KC_REACTIONS, KP_REACTIONS } from "../../data/equilibriumData.js";
import { solveHI, quotientHI, R_ATM } from "./model.js";

const SUP = { "-3": "⁻³", "-2": "⁻²", "-1": "⁻¹", 0: "⁰", 1: "", 2: "²", 3: "³", 4: "⁴" };
const fmt = (x, d = 2) => (Number.isFinite(x) ? x.toFixed(d).replace("-", "−") : "—");
const sci = (x) => {
  if (!Number.isFinite(x)) return "∞";
  if (x === 0) return "0";
  if (x >= 1000 || x < 0.01) {
    const [m, e] = x.toExponential(2).split("e");
    return `${m} × 10${[...String(Number(e))].map((c) => (c === "-" ? "⁻" : "⁰¹²³⁴⁵⁶⁷⁸⁹"[c])).join("")}`;
  }
  return Number(x.toPrecision(3)).toString();
};

/* ---------- build the Kc expression ---------- */

const blank = (r) => r.species.map(() => ({ where: null, n: 1 }));

export function KcBuilder() {
  const [i, setI] = useState(0);
  const [sel, setSel] = useState(() => blank(KC_REACTIONS[0]));
  const [checked, setChecked] = useState(false);
  const rx = KC_REACTIONS[i];

  const pick = (k) => { setI(k); setSel(blank(KC_REACTIONS[k])); setChecked(false); };
  const edit = (k, patch) => { setSel((s) => s.map((x, j) => (j === k ? { ...x, ...patch } : x))); setChecked(false); };

  const rightWhere = (sp) => (sp.phase === "s" || sp.phase === "l" ? "out" : sp.side === "p" ? "top" : "bottom");
  const fine = (sp, x) => x.where === rightWhere(sp) && (x.where === "out" || x.n === sp.n);
  const allRight = rx.species.every((sp, k) => fine(sp, sel[k]));
  const side = (where) => rx.species.map((sp, k) => (sel[k].where === where ? `[${sp.f.replace(/\((g|s|l|aq)\)$/, "")}]${SUP[sel[k].n]}` : null)).filter(Boolean).join(" ");

  return (
    <div className="pc-panel">
      <div className="pc-ctl-chips">
        {KC_REACTIONS.map((r, k) => <button key={r.id} className={`pc-chipbtn${i === k ? " active" : ""}`} onClick={() => pick(k)}>{k + 1}</button>)}
      </div>
      <div className="hy-eqline">{rx.eq}</div>
      {rx.species.map((sp, k) => (
        <div className={`eq-build-row${checked ? (fine(sp, sel[k]) ? " ok" : " bad") : ""}`} key={sp.f}>
          <b>{sp.f}</b>
          <div className="eq-seg">
            {[["top", "Top"], ["bottom", "Bottom"], ["out", "Leave out"]].map(([id, label]) => (
              <button key={id} className={sel[k].where === id ? "on" : ""} onClick={() => edit(k, { where: id })}>{label}</button>
            ))}
          </div>
          <div className="eq-seg" aria-label={`Power of ${sp.f}`}>
            {[1, 2, 3, 4].map((n) => <button key={n} className={sel[k].n === n ? "on" : ""} disabled={sel[k].where === "out"} onClick={() => edit(k, { n })}>{n}</button>)}
          </div>
        </div>
      ))}
      <div className="eq-frac">
        <span className="eq-frac-k">Kc =</span>
        <span className="eq-frac-body"><span>{side("top") || "1"}</span><i /><span>{side("bottom") || "1"}</span></span>
      </div>
      <div className="pc-row">
        <button className="pc-btn" disabled={sel.some((x) => !x.where)} onClick={() => setChecked(true)}>Check my expression</button>
        <button className="pc-btn ghost" onClick={() => pick(i)}><RotateCcw size={16} /> Clear</button>
        <button className="pc-btn ghost" onClick={() => pick((i + 1) % KC_REACTIONS.length)}>Next reaction</button>
      </div>
      {checked && (
        <p className="pc-note al-pop" style={{ color: allRight ? "var(--gr)" : "var(--or)" }}>
          {allRight ? "Perfect! Products on top, reactants below, powers from the balanced equation." : "Check the red rows: products go on top, reactants below, the power is the coefficient, and pure solids or liquids are left out."}
        </p>
      )}
    </div>
  );
}

/* ---------- ICE table for H₂ + I₂ ⇌ 2HI ---------- */

export function IceLab() {
  const [h2, setH2] = useState(1);
  const [i2, setI2] = useState(1);
  const [hi, setHi] = useState(0);
  const [K, setK] = useState(54);
  const eq = solveHI({ h2, i2, hi }, K);
  const x = eq.x;
  const bar = (v, color) => <div className="eq-col"><i style={{ height: `${Math.min(100, (v / 3.2) * 100)}%`, background: color }} /><b>{v.toFixed(2)}</b></div>;
  const nothing = h2 === 0 && hi === 0 ? true : i2 === 0 && hi === 0;
  return (
    <div className="pc-panel">
      <div className="hy-eqline">H₂(g) + I₂(g) ⇌ 2HI(g)</div>
      <Slider label="Initial [H₂]" value={h2} min={0} max={1.5} step={0.1} unit="M" tone="#fb923c" onChange={(v) => setH2(Math.round(v * 10) / 10)} />
      <Slider label="Initial [I₂]" value={i2} min={0} max={1.5} step={0.1} unit="M" tone="#a78bfa" onChange={(v) => setI2(Math.round(v * 10) / 10)} />
      <Slider label="Initial [HI]" value={hi} min={0} max={1.5} step={0.1} unit="M" tone="#22d3ee" onChange={(v) => setHi(Math.round(v * 10) / 10)} />
      <div className="pc-ctl-chips">
        {[1, 10, 54].map((k) => <button key={k} className={`pc-chipbtn${K === k ? " active" : ""}`} onClick={() => setK(k)}>Kc = {k}</button>)}
      </div>
      <table className="pc-table eq-ice">
        <thead><tr><th></th><th>H₂</th><th>I₂</th><th>HI</th></tr></thead>
        <tbody>
          <tr><td>Initial</td><td>{h2.toFixed(2)}</td><td>{i2.toFixed(2)}</td><td>{hi.toFixed(2)}</td></tr>
          <tr><td>Change</td><td>{x >= 0 ? "−" : "+"}{Math.abs(x).toFixed(2)}</td><td>{x >= 0 ? "−" : "+"}{Math.abs(x).toFixed(2)}</td><td>{x >= 0 ? "+" : "−"}{Math.abs(2 * x).toFixed(2)}</td></tr>
          <tr className="eq-row-e"><td>Equilibrium</td><td>{eq.h2.toFixed(2)}</td><td>{eq.i2.toFixed(2)}</td><td>{eq.hi.toFixed(2)}</td></tr>
        </tbody>
      </table>
      <div className="eq-bars">
        <div><div className="eq-pair">{bar(h2, "#fb923c55")}{bar(eq.h2, "#fb923c")}</div><span>H₂</span></div>
        <div><div className="eq-pair">{bar(i2, "#a78bfa55")}{bar(eq.i2, "#a78bfa")}</div><span>I₂</span></div>
        <div><div className="eq-pair">{bar(hi, "#22d3ee55")}{bar(eq.hi, "#22d3ee")}</div><span>HI</span></div>
      </div>
      <p className="pc-note">Faded bar = start, solid bar = equilibrium.</p>
      {nothing
        ? <p className="pc-note" style={{ color: "var(--or)" }}>One reactant and HI are both zero, so no reaction can happen. Add some.</p>
        : <div className="hy-eqline">Check: Kc = [HI]² / ([H₂][I₂]) = {eq.hi.toFixed(3)}² / ({eq.h2.toFixed(3)} × {eq.i2.toFixed(3)}) = {sci(quotientHI(eq))}</div>}
    </div>
  );
}

/* ---------- Kp from Kc ---------- */

export function KpConverter() {
  const [id, setId] = useState("nh3");
  const [T, setT] = useState(500);
  const rx = KP_REACTIONS.find((r) => r.id === id);
  const dn = rx.products - rx.reactants;
  const rt = R_ATM * T;
  const kp = rx.kc * rt ** dn;
  return (
    <div className="pc-panel">
      <div className="pc-ctl-chips">
        {KP_REACTIONS.map((r) => <button key={r.id} className={`pc-chipbtn${id === r.id ? " active" : ""}`} onClick={() => setId(r.id)}>{r.eq.split(" ⇌ ")[1]}</button>)}
      </div>
      <div className="hy-eqline">{rx.eq}</div>
      <div className="eq-count">
        <div style={{ "--c": "#4ade80" }}><span>gas moles of products</span><div>{Array.from({ length: rx.products }, (_, k) => <i key={k} />)}</div><b>{rx.products}</b></div>
        <em>−</em>
        <div style={{ "--c": "#fb7185" }}><span>gas moles of reactants</span><div>{Array.from({ length: rx.reactants }, (_, k) => <i key={k} />)}</div><b>{rx.reactants}</b></div>
        <em>=</em>
        <div style={{ "--c": "#facc15" }}><span>Δn(g)</span><b>{dn > 0 ? `+${dn}` : String(dn).replace("-", "−")}</b></div>
      </div>
      <Slider label="Temperature" value={T} min={300} max={1000} step={25} unit="K" tone="#fb923c" onChange={setT} />
      <ol className="gs-steps">
        <li><b>RT:</b> 0.08206 × {T} = {rt.toFixed(2)} L atm mol⁻¹</li>
        <li><b>Formula:</b> Kp = Kc (RT)^Δn(g)</li>
        <li><b>Substitute:</b> Kp = {rx.kc} × ({rt.toFixed(2)})<sup>{String(dn).replace("-", "−")}</sup></li>
        <li className="ans"><b>Kp:</b> {sci(kp)}</li>
      </ol>
      <p className="pc-note">The Kc values are round teaching numbers, held fixed here so you can see the effect of (RT)^Δn. In reality Kc itself also changes with temperature.</p>
    </div>
  );
}

/* ---------- what the size of K means ---------- */

export function KMagnitude() {
  const [p, setP] = useState(0);
  const K = 10 ** p;
  const frac = K / (1 + K);
  const verdict = p >= 3 ? "K ≫ 1: products are strongly favoured." : p <= -3 ? "K ≪ 1: reactants are strongly favoured." : Math.abs(p) <= 0.5 ? "K ≈ 1: plenty of both reactant and product." : p > 0 ? "K > 1: more product than reactant." : "K < 1: more reactant than product.";
  return (
    <div className="pc-panel">
      <div className="hy-eqline">A ⇌ B &nbsp;·&nbsp; K = [B] / [A] = {sci(K)}</div>
      <div className="eq-gauge">
        <div className="a" style={{ width: `${(1 - frac) * 100}%` }} />
        <div className="b" style={{ width: `${frac * 100}%` }} />
      </div>
      <div className="eq-gauge-cap"><span>A: {((1 - frac) * 100).toFixed(1)} %</span><span>B: {(frac * 100).toFixed(1)} %</span></div>
      <div className="eq-molrow" aria-hidden="true">
        {Array.from({ length: 40 }, (_, i) => <span key={i} className={`eq-cell ${i < Math.round((1 - frac) * 40) ? "a" : "b"}`} />)}
      </div>
      <Slider label="log₁₀ K" value={p} min={-6} max={6} step={0.5} unit="" tone="#a78bfa" onChange={setP} />
      <p className="pc-note"><b>{verdict}</b> Remember: K says how far, never how fast.</p>
    </div>
  );
}

/* ---------- the K machine ---------- */

export function KMachine() {
  const [s, setS] = useState({ rev: false, mult: 1, add: false });
  const K1 = 4;
  const K2 = 5;
  const base = s.add ? K1 * K2 : K1;
  let K = base ** s.mult;
  if (s.rev) K = 1 / K;
  const coef = s.mult === 1 ? "" : s.mult === 0.5 ? "½" : s.mult;
  const from = `${coef}A`;
  const to = `${coef}${s.add ? "C" : "B"}`;
  const eq = s.rev ? `${to} ⇌ ${from}` : `${from} ⇌ ${to}`;
  const steps = [
    s.add && "added B ⇌ C (K = 5): multiply → 4 × 5 = 20",
    s.mult !== 1 && `coefficients × ${s.mult === 0.5 ? "½" : s.mult}: K^${s.mult === 0.5 ? "½" : s.mult}`,
    s.rev && "reversed: 1/K",
  ].filter(Boolean);
  return (
    <div className="pc-panel">
      <p className="pc-note" style={{ marginTop: 0 }}>Start with A ⇌ B, K = 4. Press the buttons and watch K obey the rules.</p>
      <div className="td-eq-screen" key={`${s.rev}${s.mult}${s.add}`}>
        <div className="td-eq">{eq}</div>
        <div className="td-eq"><b>K = {Number(K.toPrecision(4))}</b></div>
      </div>
      <div className="pc-ctl-chips">
        <button className={`pc-chipbtn${s.rev ? " active" : ""}`} onClick={() => setS((v) => ({ ...v, rev: !v.rev }))}>🔁 Reverse</button>
        <button className="pc-chipbtn" disabled={s.mult >= 3} onClick={() => setS((v) => ({ ...v, mult: v.mult === 0.5 ? 1 : v.mult + 1 }))}>Coefficients up</button>
        <button className="pc-chipbtn" disabled={s.mult <= 0.5} onClick={() => setS((v) => ({ ...v, mult: v.mult === 1 ? 0.5 : v.mult - 1 }))}>Coefficients down</button>
        <button className={`pc-chipbtn${s.add ? " active" : ""}`} onClick={() => setS((v) => ({ ...v, add: !v.add }))}>➕ Add B ⇌ C</button>
        <button className="pc-chipbtn" onClick={() => setS({ rev: false, mult: 1, add: false })}><RotateCcw size={15} /> Reset</button>
      </div>
      <ol className="gs-steps">{steps.map((t) => <li key={t}>{t}</li>)}</ol>
    </div>
  );
}

/* ---------- reaction quotient meter ---------- */

export function QMeter() {
  const K = 54;
  const [c, setC] = useState({ h2: 1, i2: 1, hi: 1 });
  const [running, setRunning] = useState(false);
  const timer = useRef(null);
  const stop = () => { clearInterval(timer.current); timer.current = null; };
  useEffect(() => stop, []);

  const Q = quotientHI(c);
  const at = !Number.isNaN(Q) && Math.abs(Math.log10(Q || 1e-9) - Math.log10(K)) < 0.03;
  const pos = (q) => Math.max(0, Math.min(100, ((Math.log10(Math.max(q, 1e-9)) + 2) / 6) * 100));
  const set = (key) => (v) => { stop(); setRunning(false); setC((p) => ({ ...p, [key]: Math.round(v * 10) / 10 })); };

  const react = () => {
    const goal = solveHI(c, K);
    stop();
    setRunning(true);
    timer.current = setInterval(() => {
      setC((p) => {
        const next = { h2: p.h2 + (goal.h2 - p.h2) * 0.16, i2: p.i2 + (goal.i2 - p.i2) * 0.16, hi: p.hi + (goal.hi - p.hi) * 0.16 };
        if (Math.abs(goal.hi - next.hi) < 0.002) { stop(); setRunning(false); return { h2: goal.h2, i2: goal.i2, hi: goal.hi }; }
        return next;
      });
    }, 90);
  };

  return (
    <div className="pc-panel">
      <div className="hy-eqline">H₂ + I₂ ⇌ 2HI &nbsp;·&nbsp; K = 54 (about 700 K)</div>
      <Slider label="[H₂] now" value={Math.round(c.h2 * 100) / 100} min={0} max={1.5} step={0.1} unit="M" tone="#fb923c" onChange={set("h2")} />
      <Slider label="[I₂] now" value={Math.round(c.i2 * 100) / 100} min={0} max={1.5} step={0.1} unit="M" tone="#a78bfa" onChange={set("i2")} />
      <Slider label="[HI] now" value={Math.round(c.hi * 100) / 100} min={0} max={2.5} step={0.1} unit="M" tone="#22d3ee" onChange={set("hi")} />
      <div className="eq-line">
        <span className="eq-mark k" style={{ left: `${pos(K)}%` }}>K</span>
        {!Number.isNaN(Q) && <span className="eq-mark q" style={{ left: `${pos(Q)}%` }}>Q</span>}
      </div>
      <div className="eq-gauge-cap"><span>0.01</span><span>1</span><span>100</span><span>10 000</span></div>
      <Readout items={[["Q now", Number.isNaN(Q) ? "—" : sci(Q), "#facc15"], ["K", "54", "#4ade80"]]} />
      <div className={`eq-status${at ? " on" : ""}`}>
        {Number.isNaN(Q) ? "Add some substances." : at ? "Q = K — at equilibrium" : Q < K ? "Q < K → forward reaction: more HI forms" : "Q > K → reverse reaction: HI breaks up"}
      </div>
      <button className="pc-btn" disabled={running || at || Number.isNaN(Q)} onClick={react}>▶ Let it react</button>
    </div>
  );
}

/* ---------- which way? quick game ---------- */

const rnd = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
const newRound = () => {
  const K = [2, 4, 5, 10][rnd(0, 3)];
  const a = rnd(1, 4);
  const kind = rnd(0, 2); // 0 forward, 1 reverse, 2 at equilibrium
  const b = kind === 2 ? K * a : kind === 0 ? Math.max(1, K * a - rnd(1, K * a - 1)) : K * a + rnd(1, 8);
  return { K, a, b };
};
const FIRST_ROUND = { K: 5, a: 2, b: 4 };

export function QGame() {
  const [r, setR] = useState(FIRST_ROUND);
  const [pick, setPick] = useState(null);
  const [streak, setStreak] = useState(0);
  const Q = r.b / r.a;
  const answer = Math.abs(Q - r.K) < 1e-9 ? "eq" : Q < r.K ? "fwd" : "rev";
  const choose = (id) => {
    if (pick) return;
    setPick(id);
    setStreak((s) => (id === answer ? s + 1 : 0));
  };
  return (
    <div className="pc-panel td-sort">
      <div className="gs-score"><span>🧭 Which way will it go?</span><span>🔥 {streak} in a row</span></div>
      <div className="td-sort-card">A ⇌ B &nbsp; K = {r.K} &nbsp; · &nbsp; now [A] = {r.a} M, [B] = {r.b} M</div>
      <div className="td-sort-opts">
        {[["fwd", "Forward →", "#4ade80"], ["eq", "At equilibrium", "#facc15"], ["rev", "← Reverse", "#fb7185"]].map(([id, label, tone]) => (
          <button key={id} className={`td-sort-btn${pick && id === answer ? " right" : ""}${pick === id && id !== answer ? " wrong" : ""}`} style={{ "--c": tone }} disabled={!!pick} onClick={() => choose(id)}>{label}</button>
        ))}
      </div>
      {pick && (
        <div className="gs-predict-fb al-pop">
          <b>{pick === answer ? "Correct!" : "Not quite."}</b> Q = [B]/[A] = {r.b}/{r.a} = {fmt(Q, 2)}, {answer === "eq" ? "equal to" : answer === "fwd" ? "less than" : "greater than"} K = {r.K}.
          <div style={{ marginTop: 12 }}><button className="pc-btn" onClick={() => { setR(newRound()); setPick(null); }}>Next round</button></div>
        </div>
      )}
    </div>
  );
}
