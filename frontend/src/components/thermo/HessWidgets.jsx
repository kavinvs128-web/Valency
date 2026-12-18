import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { Slider, Readout } from "../gaseous/LawWidgets.jsx";
import { HESS, HESS_PUZZLE, BORN_STEPS, BORN_FORMATION, BORN_LATTICE, MATERIALS, GAS_CP, R_SI } from "../../data/thermoData.js";

const fmt = (x, d = 1) => (Number.isFinite(x) ? x.toFixed(d).replace("-", "−") : "—");
const sgn = (x, d = 1) => `${x > 0 ? "+" : x < 0 ? "−" : ""}${Math.abs(x).toFixed(d)}`;

/* ---------- Hess's law: two routes, one answer ---------- */

export function HessPaths() {
  const [route, setRoute] = useState("direct");
  const Y = (h) => 44 + -h * 0.58;
  const yTop = Y(0), yMid = Y(HESS.step1.dh), yBot = Y(HESS.direct.dh);
  const direct = route === "direct";
  const dim = (on) => ({ opacity: on ? 1 : 0.16, transition: "opacity .4s" });
  const arrow = (x, y1, y2, c) => (
    <>
      <line x1={x} x2={x} y1={y1} y2={y2 - 10} stroke={c} strokeWidth="5" />
      <polygon points={`${x},${y2} ${x - 9},${y2 - 15} ${x + 9},${y2 - 15}`} fill={c} />
    </>
  );
  return (
    <div className="pc-panel">
      <div className="pc-ctl-chips">
        <button className={`pc-chipbtn${direct ? " active" : ""}`} onClick={() => setRoute("direct")}>🚀 One step</button>
        <button className={`pc-chipbtn${!direct ? " active" : ""}`} onClick={() => setRoute("steps")}>🪜 Two steps</button>
      </div>
      <div className="gs-lab" style={{ marginTop: 18 }}>
        <svg viewBox="0 0 440 300" className="gs-graph" role="img" aria-label="Enthalpy levels for carbon turning into carbon dioxide by one or two steps">
          <path d="M18,12 V290" className="gs-axis" />
          <text transform="translate(10 150) rotate(-90)" textAnchor="middle" className="gs-axis-name">Enthalpy, H</text>
          <line x1="34" x2="250" y1={yTop} y2={yTop} stroke="#fb923c" strokeWidth="6" strokeLinecap="round" />
          <text x="34" y={yTop - 12} className="gs-axis-name">C(s) + O₂(g)</text>
          <line x1="150" x2="350" y1={yMid} y2={yMid} stroke="#facc15" strokeWidth="6" strokeLinecap="round" style={dim(!direct)} />
          <text x="258" y={yMid - 12} className="gs-axis-name" style={dim(!direct)}>CO(g) + ½O₂(g)</text>
          <line x1="34" x2="420" y1={yBot} y2={yBot} stroke="#22d3ee" strokeWidth="6" strokeLinecap="round" />
          <text x="34" y={yBot - 12} className="gs-axis-name">CO₂(g)</text>
          <g style={dim(direct)}>
            {arrow(70, yTop + 6, yBot - 4, "#4ade80")}
            <text x="82" y={(yTop + yBot) / 2 + 20} className="td-dh-text" style={{ fill: "#4ade80" }}>{sgn(HESS.direct.dh)}</text>
          </g>
          <g style={dim(!direct)}>
            {arrow(200, yTop + 6, yMid - 4, "#facc15")}
            <text x="212" y={(yTop + yMid) / 2 + 6} className="td-dh-text" style={{ fill: "#facc15" }}>ΔH₁ {sgn(HESS.step1.dh)}</text>
            {arrow(330, yMid + 6, yBot - 4, "#22d3ee")}
            <text x="342" y={(yMid + yBot) / 2 + 6} className="td-dh-text" style={{ fill: "#22d3ee" }}>ΔH₂ {sgn(HESS.step2.dh)}</text>
          </g>
        </svg>
        <div>
          {direct ? (
            <div className="td-route al-pop" key="d"><b>One step</b><span>{HESS.direct.eq}</span><em>ΔH = {sgn(HESS.direct.dh)} kJ</em></div>
          ) : (
            <div className="al-pop" key="s">
              <div className="td-route"><b>Step 1</b><span>{HESS.step1.eq}</span><em>ΔH₁ = {sgn(HESS.step1.dh)} kJ</em></div>
              <div className="td-route"><b>Step 2</b><span>{HESS.step2.eq}</span><em>ΔH₂ = {sgn(HESS.step2.dh)} kJ</em></div>
              <div className="td-route total"><b>Total</b><span>ΔH₁ + ΔH₂</span><em>{sgn(HESS.step1.dh + HESS.step2.dh)} kJ</em></div>
            </div>
          )}
          <p className="pc-note">Both routes begin at C + O₂ and end at CO₂ — and both give <b>{sgn(HESS.direct.dh)} kJ</b>. The step through CO is useful because ΔH₁ is hard to measure directly (the burning never stops cleanly at CO).</p>
        </div>
      </div>
    </div>
  );
}

/* ---------- Hess's law puzzle ---------- */

const SPECIES = ["C(s)", "CO(g)", "CO₂(g)", "O₂(g)"];
const GIVENS = [
  { lhs: [["C(s)", 1], ["O₂(g)", 1]], rhs: [["CO₂(g)", 1]], dh: HESS_PUZZLE.givens[0].dh },
  { lhs: [["CO(g)", 1], ["O₂(g)", 0.5]], rhs: [["CO₂(g)", 1]], dh: HESS_PUZZLE.givens[1].dh },
];
const FACTORS = [[1, "keep as it is"], [-1, "reverse it"], [2, "× 2"], [0.5, "÷ 2"], [-2, "reverse and × 2"], [-0.5, "reverse and ÷ 2"]];
const half = (n) => { const r = Math.abs(Math.round(n * 100) / 100); if (r === 1) return ""; if (r === 0.5) return "½"; return String(r).replace(".5", "½"); };

function netOf(fs) {
  const net = {};
  GIVENS.forEach((g, i) => {
    g.rhs.forEach(([s, n]) => { net[s] = (net[s] || 0) + fs[i] * n; });
    g.lhs.forEach(([s, n]) => { net[s] = (net[s] || 0) - fs[i] * n; });
  });
  return net;
}

export function HessPuzzle() {
  const [fs, setFs] = useState([1, 1]);
  const net = netOf(fs);
  const eps = (x) => Math.abs(x) > 1e-9;
  const react = SPECIES.filter((s) => net[s] < -1e-9).map((s) => `${half(net[s])}${s}`);
  const prod = SPECIES.filter((s) => net[s] > 1e-9).map((s) => `${half(net[s])}${s}`);
  const total = fs[0] * GIVENS[0].dh + fs[1] * GIVENS[1].dh;
  const solved = fs[0] === HESS_PUZZLE.givens[0].need && fs[1] === HESS_PUZZLE.givens[1].need;
  const clean = SPECIES.every((s) => !eps(net[s] || 0) || ["C(s)", "O₂(g)", "CO(g)"].includes(s));
  return (
    <div className="pc-panel td-puzzle">
      <p className="pc-note" style={{ marginTop: 0 }}>🎯 <b>Target:</b> {HESS_PUZZLE.target}</p>
      {GIVENS.map((g, i) => (
        <div className="td-given" key={i}>
          <div>
            <span className="td-given-n">Given {i + 1}</span>
            <div className="td-given-eq">{HESS_PUZZLE.givens[i].eq} &nbsp;<b>ΔH = {sgn(g.dh)} kJ</b></div>
          </div>
          <select className="hy-sel" value={fs[i]} onChange={(e) => setFs((o) => o.map((v, k) => (k === i ? Number(e.target.value) : v)))} aria-label={`What to do with given equation ${i + 1}`}>
            {FACTORS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </div>
      ))}
      <div className="hy-eqline">Sum: {react.length ? react.join(" + ") : "…"} → {prod.length ? prod.join(" + ") : "…"}</div>
      <Readout items={[["Net ΔH so far", `${sgn(total)} kJ`, solved ? "#4ade80" : "#fb923c"], ["CO₂ cancelled?", !eps(net["CO₂(g)"] || 0) ? "yes ✔" : "not yet", !eps(net["CO₂(g)"] || 0) ? "#4ade80" : "#fb7185"]]} />
      {solved ? (
        <p className="pc-note al-pop" style={{ color: "var(--gr)" }}>🎉 Solved! Keep equation 1 and reverse equation 2 so that CO₂ cancels. ΔH = −393.5 + 283.0 = <b>{sgn(HESS_PUZZLE.answer)} kJ</b>.</p>
      ) : (
        <p className="pc-note">{clean ? "Close — check which species is on the wrong side." : "Hint: CO₂ should appear on neither side of the final equation. Which equation must you reverse so that CO is a product?"}</p>
      )}
      <button className="pc-btn ghost" onClick={() => setFs([1, 1])}><RotateCcw size={16} /> Reset</button>
    </div>
  );
}

/* ---------- Born–Haber cycle ---------- */

export function BornHaber() {
  const [k, setK] = useState(0); // steps revealed (0–4), 5 = lattice question
  const [guess, setGuess] = useState("");
  const [solved, setSolved] = useState(false);
  const levels = [0];
  BORN_STEPS.forEach((s) => levels.push(levels[levels.length - 1] + s.dh));
  const top = Math.max(...levels), bot = BORN_FORMATION;
  const Y = (e) => 28 + ((top - e) / (top - bot)) * 200;
  const sum = BORN_STEPS.reduce((s, x) => s + x.dh, 0);
  const check = (e) => {
    e.preventDefault();
    if (Math.abs(Number(guess) - BORN_LATTICE) <= 3) setSolved(true);
    else setSolved(false);
  };
  const xs = [34, 120, 206, 292, 378];
  return (
    <div className="pc-panel">
      <p className="pc-note" style={{ marginTop: 0 }}>Build the cycle for NaCl(s) from Na(s) and ½Cl₂(g). Energies are in kJ mol⁻¹ (typical data-table values).</p>
      <div className="gs-lab">
        <svg viewBox="0 0 440 270" className="gs-graph" role="img" aria-label="Born–Haber cycle for sodium chloride">
          <path d="M14,10 V250" className="gs-axis" />
          <text transform="translate(8 130) rotate(-90)" textAnchor="middle" className="gs-axis-name">Enthalpy</text>
          <line x1="22" x2="440" y1={Y(0)} y2={Y(0)} className="gs-grid" strokeDasharray="4 5" />
          <line x1="30" x2="76" y1={Y(0)} y2={Y(0)} stroke="#94a3b8" strokeWidth="6" strokeLinecap="round" />
          <text x="30" y={Y(0) + 20} className="gs-axis-name">Na(s) + ½Cl₂</text>
          {BORN_STEPS.slice(0, k).map((s, i) => (
            <g key={s.id} className="al-pop">
              <line x1={xs[i] + 6} x2={xs[i] + 6} y1={Y(levels[i])} y2={Y(levels[i + 1])} stroke={s.c} strokeWidth="5" />
              <line x1={xs[i]} x2={xs[i] + 60} y1={Y(levels[i + 1])} y2={Y(levels[i + 1])} stroke={s.c} strokeWidth="6" strokeLinecap="round" />
              <text x={xs[i] + 12} y={(Y(levels[i]) + Y(levels[i + 1])) / 2 + 4} className="td-bh-val" style={{ fill: s.c }}>{sgn(s.dh, 0)}</text>
            </g>
          ))}
          {k >= 5 && (
            <g className="al-pop">
              <line x1="378" x2="438" y1={Y(BORN_FORMATION)} y2={Y(BORN_FORMATION)} stroke="#4ade80" strokeWidth="6" strokeLinecap="round" />
              <line x1="384" x2="384" y1={Y(levels[4])} y2={Y(BORN_FORMATION)} stroke="#4ade80" strokeWidth="5" strokeDasharray={solved ? "0" : "6 5"} />
              <text x="330" y={Y(BORN_FORMATION) - 8} className="gs-axis-name">NaCl(s)</text>
              <text x="392" y={(Y(levels[4]) + Y(BORN_FORMATION)) / 2} className="td-bh-val" style={{ fill: "#4ade80" }}>{solved ? sgn(BORN_LATTICE, 0) : "U = ?"}</text>
              <line x1="46" x2="46" y1={Y(0)} y2={Y(BORN_FORMATION)} stroke="#a78bfa" strokeWidth="4" strokeDasharray="3 5" />
              <text x="52" y={Y(BORN_FORMATION) - 8} className="td-bh-val" style={{ fill: "#a78bfa" }}>ΔHf = {BORN_FORMATION}</text>
            </g>
          )}
        </svg>
        <div>
          <ol className="td-bh-list">
            {BORN_STEPS.map((s, i) => (
              <li key={s.id} className={i < k ? "on" : ""} style={{ "--c": s.c }}>
                <b>{i + 1}. {s.label}</b>
                <span>{s.eq}</span>
                <em>{i < k ? `${sgn(s.dh, 0)} kJ` : "?"}</em>
              </li>
            ))}
            <li className={k >= 5 ? "on" : ""} style={{ "--c": "#4ade80" }}>
              <b>5. Gaseous ions form the crystal</b>
              <span>Na⁺(g) + Cl⁻(g) → NaCl(s)</span>
              <em>{solved ? `${sgn(BORN_LATTICE, 0)} kJ` : "lattice enthalpy"}</em>
            </li>
          </ol>
          {k < 5 && <button className="pc-btn" onClick={() => setK((v) => v + 1)}>{k === 0 ? "Start building" : k < 4 ? "Add the next step" : "Close the cycle"}</button>}
          {k >= 5 && !solved && (
            <form onSubmit={check} className="al-pop">
              <p className="hy-pt">By Hess's law: ΔHf = (steps 1–4) + U. The four steps total <b>{sgn(sum, 0)} kJ</b> and ΔHf(NaCl) = <b>{BORN_FORMATION} kJ</b>. Find U.</p>
              <div className="pc-row">
                <input className="hy-inp gs-inp" inputMode="decimal" value={guess} onChange={(e) => setGuess(e.target.value)} aria-label="Lattice enthalpy" placeholder="U in kJ" />
                <button className="pc-btn" type="submit">Check</button>
                <button className="pc-btn ghost" type="button" onClick={() => setSolved(true)}>Show me</button>
              </div>
              {guess !== "" && <p className="pc-note" style={{ color: "var(--or)" }}>Not yet — U = ΔHf − (sum of steps 1–4). Mind the sign.</p>}
            </form>
          )}
          {solved && <p className="pc-note al-pop" style={{ color: "var(--gr)" }}>✔ U = {BORN_FORMATION} − ({sgn(sum, 0)}) = <b>{BORN_LATTICE} kJ mol⁻¹</b>. Lattice enthalpy of formation is negative (the crystal is stable); the dissociation enthalpy is the same number with a + sign.</p>}
          <button className="pc-btn ghost" style={{ marginTop: 12 }} onClick={() => { setK(0); setGuess(""); setSolved(false); }}><RotateCcw size={16} /> Start again</button>
        </div>
      </div>
    </div>
  );
}

/* ---------- q = m c ΔT ---------- */

export function HeatLab() {
  const [mat, setMat] = useState("water");
  const [m, setM] = useState(100);
  const [dT, setDT] = useState(10);
  const x = MATERIALS.find((a) => a.id === mat);
  const q = m * x.c * dT;
  const top = Math.max(...MATERIALS.map((a) => m * a.c * dT));
  return (
    <div className="pc-panel">
      <div className="pc-ctl-chips">
        {MATERIALS.map((a) => <button key={a.id} className={`pc-chipbtn${mat === a.id ? " active" : ""}`} onClick={() => setMat(a.id)}><i className="gs-swatch" style={{ background: a.col }} />{a.label}</button>)}
      </div>
      <div className="gs-lab" style={{ marginTop: 18 }}>
        <div className="td-heat-stage" aria-hidden="true">
          <div className="td-heat-vessel"><span style={{ background: x.col, height: `${20 + (m / 500) * 62}%` }} /></div>
          <div className="td-flame" style={{ transform: `scale(${0.5 + dT / 80})` }}>🔥</div>
          <b className="td-heat-t">+{dT} K</b>
        </div>
        <div>
          <Slider label="Mass, m" value={m} min={50} max={500} step={50} unit="g" tone="#22d3ee" onChange={setM} />
          <Slider label="Temperature rise, ΔT" value={dT} min={5} max={80} step={5} unit="K" tone="#fb923c" onChange={setDT} />
          <div className="gs-answer-card">
            <div className="f">q = m × c × ΔT = {m} × {x.c} × {dT}</div>
            <div className="v">{fmt(q, 0)} <small>J</small></div>
            <div className="r">c = {x.c} J g⁻¹ K⁻¹ for {x.label.toLowerCase()}</div>
          </div>
        </div>
      </div>
      <h4 className="td-sub">Same mass, same ΔT — how much heat does each material need?</h4>
      {MATERIALS.map((a) => (
        <div className="gs-hbar" key={a.id}><span>{a.label}</span><div><i style={{ width: `${((m * a.c * dT) / top) * 100}%`, background: a.col }} /></div><b>{fmt(m * a.c * dT, 0)} J</b></div>
      ))}
      <p className="pc-note">Water needs a lot of heat for each degree — that is why it is a good coolant and why coastal places have mild weather.</p>
    </div>
  );
}

/* ---------- Cp − Cv = R ---------- */

export function CpCv() {
  const [gas, setGas] = useState("N2");
  const [dT, setDT] = useState(10);
  const g = GAS_CP.find((x) => x.id === gas);
  const cv = g.cp - R_SI;
  const qV = cv * dT;
  const qP = g.cp * dT;
  const work = R_SI * dT;
  return (
    <div className="pc-panel">
      <div className="pc-ctl-chips">
        {GAS_CP.map((x) => <button key={x.id} className={`pc-chipbtn${gas === x.id ? " active" : ""}`} onClick={() => setGas(x.id)}>{x.f}</button>)}
      </div>
      <Slider label="Temperature rise, ΔT (1 mol of gas)" value={dT} min={5} max={50} step={5} unit="K" tone="#fb923c" onChange={setDT} />
      <div className="td-cyl-row">
        <div className="td-cyl">
          <div className="td-cyl-body" aria-hidden="true"><span className="td-cyl-gas" style={{ height: "46%" }} /><i className="td-cyl-pist fixed" style={{ bottom: "46%" }} /></div>
          <h4>Rigid vessel (constant V)</h4>
          <p>All the heat raises the internal energy.</p>
          <div className="td-split"><span style={{ width: "100%", background: "#fb7185" }}>C<sub>v</sub>ΔT = {fmt(qV, 0)} J</span></div>
        </div>
        <div className="td-cyl">
          <div className="td-cyl-body" aria-hidden="true"><span className="td-cyl-gas" style={{ height: `${46 + dT * 0.7}%` }} /><i className="td-cyl-pist" style={{ bottom: `${46 + dT * 0.7}%` }} /></div>
          <h4>Free piston (constant P)</h4>
          <p>Heat raises U <b>and</b> pushes the piston out.</p>
          <div className="td-split"><span style={{ width: `${(qV / qP) * 100}%`, background: "#fb7185" }}>U: {fmt(qV, 0)}</span><span style={{ width: `${(work / qP) * 100}%`, background: "#22d3ee" }}>work: {fmt(work, 0)}</span></div>
        </div>
      </div>
      <Readout items={[["C_p (given)", `${fmt(g.cp, 1)} J mol⁻¹ K⁻¹`, "#22d3ee"], ["C_v = C_p − R", `${fmt(cv, 1)} J mol⁻¹ K⁻¹`, "#fb7185"], ["C_p − C_v", `${fmt(g.cp - cv, 3)} = R`, "#4ade80"]]} />
      <p className="pc-note">For one mole of an ideal gas, C_p − C_v = R. At constant pressure, extra heat is needed because part of it leaves as expansion work (PΔV = RΔT). Heat-capacity values are typical room-temperature data. <span className="hy-extra">extra</span></p>
    </div>
  );
}

/* ---------- calorimeters ---------- */

export function Calorimeter() {
  const [kind, setKind] = useState("cup");
  const [dTc, setDTc] = useState(6.8);
  const [mass, setMass] = useState(1.0);
  const [dTb, setDTb] = useState(1.56);
  // coffee cup: 50 mL 1 M HCl + 50 mL 1 M NaOH → 0.050 mol of water
  const qCup = 100 * 4.18 * dTc; // J absorbed by the solution
  const dHcup = -qCup / 0.05 / 1000; // kJ per mol
  // bomb: glucose, M = 180.16 g/mol, calorimeter constant 10.0 kJ/K
  const Ccal = 10.0;
  const qBomb = Ccal * dTb;
  const nGlu = mass / 180.16;
  const dUbomb = -qBomb / nGlu;
  return (
    <div className="pc-panel">
      <div className="pc-ctl-chips">
        <button className={`pc-chipbtn${kind === "cup" ? " active" : ""}`} onClick={() => setKind("cup")}>☕ Coffee-cup (constant P)</button>
        <button className={`pc-chipbtn${kind === "bomb" ? " active" : ""}`} onClick={() => setKind("bomb")}>💣 Bomb (constant V)</button>
      </div>
      {kind === "cup" ? (
        <div className="gs-lab" style={{ marginTop: 18 }} key="cup">
          <div className="td-cal-stage" aria-hidden="true">
            <div className="td-cup"><span style={{ background: `hsl(${200 - dTc * 8} 80% 55%)` }} /><i className="td-cup-lid" /></div>
            <div className="td-cal-therm"><i style={{ height: `${20 + dTc * 6}%` }} /></div>
          </div>
          <div>
            <p className="hy-pt">50 mL of 1 M HCl is mixed with 50 mL of 1 M NaOH in an open insulated cup. The solution warms up.</p>
            <Slider label="Measured temperature rise" value={dTc} min={1} max={10} step={0.2} unit="K" tone="#fb923c" onChange={setDTc} />
            <Readout items={[["Heat absorbed by 100 g solution", `${fmt(qCup, 0)} J`, "#fb923c"], ["Water formed", "0.050 mol", "#22d3ee"], ["ΔH of neutralisation", `${fmt(dHcup, 1)} kJ mol⁻¹`, "#4ade80"]]} />
          </div>
        </div>
      ) : (
        <div className="gs-lab" style={{ marginTop: 18 }} key="bomb">
          <div className="td-cal-stage" aria-hidden="true">
            <div className="td-bomb"><i /><b>sealed steel bomb</b></div>
            <div className="td-cal-therm"><i style={{ height: `${15 + dTb * 18}%` }} /></div>
          </div>
          <div>
            <p className="hy-pt">A sample of glucose burns in oxygen inside a sealed, rigid steel bomb sitting in water. The calorimeter constant is 10.0 kJ K⁻¹.</p>
            <Slider label="Mass of glucose burnt" value={mass} min={0.5} max={2} step={0.1} unit="g" tone="#22d3ee" onChange={setMass} />
            <Slider label="Measured temperature rise" value={dTb} min={0.5} max={4} step={0.02} unit="K" tone="#fb923c" onChange={setDTb} />
            <Readout items={[["q(calorimeter)", `${fmt(qBomb, 1)} kJ`, "#fb923c"], ["Reaction heat", `${fmt(-qBomb, 1)} kJ`, "#fb7185"], ["ΔU per mole", `${fmt(dUbomb, 0)} kJ mol⁻¹`, "#4ade80"]]} />
          </div>
        </div>
      )}
      <div className="hy-eqline">{kind === "cup" ? "q(solution) = m c ΔT  →  heat of reaction = − q(solution)  →  q(p) = ΔH" : "q(calorimeter) = C(cal) × ΔT  →  heat of reaction = − q(calorimeter)  →  q(v) = ΔU"}</div>
      <p className="pc-note">{kind === "cup" ? "The cup is open to the air, so pressure is constant and the heat measured equals ΔH. Literature value is about −57 kJ mol⁻¹. The simple calculation ignores the heat taken by the cup itself." : "The bomb is sealed and rigid, so there is no PV work and the heat measured equals ΔU. For glucose, Δn(g) = 0, so ΔH ≈ ΔU here. The real value is near −2800 kJ mol⁻¹."} <span className="hy-extra">extra data</span></p>
    </div>
  );
}
