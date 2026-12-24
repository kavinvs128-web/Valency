import { useMemo, useState } from "react";
import { Slider, Readout } from "../gaseous/LawWidgets.jsx";
import { KINDS, STATES, PREP_TASKS, STOCKS } from "../../data/solutionsData.js";
import { SOLUTES, concentrations, waterDensity, spread, M_WATER } from "./model.js";

const SUPS = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const sci = (x) => {
  if (!Number.isFinite(x)) return "—";
  if (x === 0) return "0";
  if (Math.abs(x) >= 100000 || Math.abs(x) < 0.001) {
    const [m, e] = x.toExponential(2).split("e");
    return `${m} × 10${[...String(Number(e))].map((c) => (c === "-" ? "⁻" : SUPS[c])).join("")}`;
  }
  return Number(x.toPrecision(3)).toString();
};

/* ---------- hero: stir, then sample from anywhere ---------- */

const ROWS = 9;
const COLS = 10;
const BAND_CELLS = (b) => Array.from({ length: COLS * 3 }, (_, k) => b * COLS * 3 + k);
const byHash = (cells, seed) => [...cells].sort((a, b) => spread(a, seed, 3) - spread(b, seed, 3));

export function HeroSolution() {
  const [spoons, setSpoons] = useState(3);
  const [mixed, setMixed] = useState(false);
  const [band, setBand] = useState(null);

  const targets = useMemo(() => {
    const total = spoons * 3;
    if (!mixed) return byHash(BAND_CELLS(2), 11).slice(0, total);
    const lists = [0, 1, 2].map((b) => byHash(BAND_CELLS(b), 17 + b).slice(0, spoons));
    return Array.from({ length: total }, (_, k) => lists[k % 3][Math.floor(k / 3)]);
  }, [spoons, mixed]);

  const taken = new Set(targets);
  const inBand = band === null ? 0 : targets.filter((c) => Math.floor(c / (COLS * 3)) === band).length;
  const place = (c) => ({ left: `${((c % COLS) + 0.5) * (100 / COLS)}%`, top: `${(Math.floor(c / COLS) + 0.5) * (100 / ROWS)}%` });

  return (
    <div className="gs-hero-visual">
      <div className="so-beaker" role="img" aria-label={`A glass of water with ${spoons * 3} sugar particles, ${mixed ? "stirred evenly" : "settled at the bottom"}`}>
        <div className="so-water">
          {Array.from({ length: ROWS * COLS }, (_, c) => (taken.has(c) ? null : <span key={`w${c}`} className="so-dot w" style={place(c)} />))}
          {targets.map((c, k) => <span key={`s${k}`} className="so-dot s" style={place(c)} />)}
          {band !== null && <span className="so-band" style={{ top: `${band * (100 / 3)}%` }} />}
        </div>
      </div>
      <div className="pc-ctl-chips">
        <button className={`pc-chipbtn${mixed ? " active" : ""}`} onClick={() => setMixed((v) => !v)}>🥄 {mixed ? "Stirred" : "Stir it"}</button>
        {["Top", "Middle", "Bottom"].map((l, b) => (
          <button key={l} className={`pc-chipbtn${band === b ? " active" : ""}`} onClick={() => setBand(band === b ? null : b)}>🔎 {l} sip</button>
        ))}
      </div>
      <Slider label="Spoonfuls of sugar" value={spoons} min={0} max={8} unit="" tone="#fb923c" onChange={setSpoons} />
      <div className="gs-hero-caption">
        {band === null
          ? mixed ? "Even all through: a homogeneous solution." : "Not mixed yet: sugar sits at the bottom."
          : `${["Top", "Middle", "Bottom"][band]} sip: ${inBand} of 30 particles are sugar (${Math.round((inBand / 30) * 100)} %).`}
      </div>
    </div>
  );
}

/* ---------- nine kinds of solutions ---------- */

export function KindsGrid() {
  const [pick, setPick] = useState(["Solid", "Liquid"]);
  const k = KINDS[pick[0]][pick[1]];
  return (
    <div className="pc-panel">
      <p className="pc-note" style={{ marginTop: 0 }}>Rows are the <b>solute</b> (the smaller amount); columns are the <b>solvent</b>. Tap a box.</p>
      <div className="so-kinds">
        <span />
        {STATES.map((s) => <b key={s} className="so-kind-head">in {s.toLowerCase()}</b>)}
        {STATES.map((sol) => (
          <span key={sol} style={{ display: "contents" }}>
            <b className="so-kind-head">{sol}</b>
            {STATES.map((solv) => (
              <button key={solv} className={`so-kind${pick[0] === sol && pick[1] === solv ? " on" : ""}`} onClick={() => setPick([sol, solv])}>
                {KINDS[sol][solv].name}{KINDS[sol][solv].extra && <i>extra</i>}
              </button>
            ))}
          </span>
        ))}
      </div>
      <div className="pc-callout al-pop" key={pick.join()}>
        <div className="pc-callout-label">{k.name}</div>
        <p><b>Example:</b> {k.ex}. {k.note}</p>
        <p style={{ marginTop: 6, fontSize: 20 }}>The solution takes the <b>physical state of the solvent</b>: here, {pick[1].toLowerCase()}.</p>
      </div>
    </div>
  );
}

/* ---------- concentration dashboard ---------- */

export function ConcentrationLab() {
  const [si, setSi] = useState(0);
  const [gS, setGS] = useState(10);
  const [gW, setGW] = useState(200);
  const [unit, setUnit] = useState("M");
  const solute = SOLUTES[si];
  const c = concentrations(solute, gS, gW);
  const soluteDots = Math.max(c.x > 0 ? 1 : 0, Math.round(c.x * 100));

  const working = {
    wPct: [`mass of solution = ${gS} + ${gW} = ${c.mass} g`, `% w/w = ${gS} ÷ ${c.mass} × 100 = ${sci(c.wPct)} %`],
    wvPct: [`volume of solution ≈ ${c.mass} mL (1 mL ≈ 1 g)`, `% w/v = ${gS} g ÷ ${c.mass} mL × 100 = ${sci(c.wvPct)} g per 100 mL`],
    ppm: [`mass fraction = ${gS} ÷ ${c.mass} = ${sci(gS / c.mass)}`, `ppm = ${sci(gS / c.mass)} × 10⁶ = ${sci(c.ppm)}`],
    x: [`moles of solute = ${gS} ÷ ${solute.mm} = ${sci(c.n)} mol`, `moles of water = ${gW} ÷ ${M_WATER} = ${sci(c.nw)} mol`, `x(solute) = ${sci(c.n)} ÷ (${sci(c.n)} + ${sci(c.nw)}) = ${sci(c.x)}`],
    M: [`moles of solute = ${gS} ÷ ${solute.mm} = ${sci(c.n)} mol`, `volume ≈ ${c.mass} mL = ${sci(c.litres)} L`, `M = ${sci(c.n)} ÷ ${sci(c.litres)} = ${sci(c.M)} mol L⁻¹`],
    m: [`moles of solute = ${gS} ÷ ${solute.mm} = ${sci(c.n)} mol`, `mass of solvent = ${gW} g = ${gW / 1000} kg`, `m = ${sci(c.n)} ÷ ${gW / 1000} = ${sci(c.m)} mol kg⁻¹`],
    N: solute.nf ? [`equivalents per mole of ${solute.name} = ${solute.nf}`, `N = M × ${solute.nf} = ${sci(c.M)} × ${solute.nf} = ${sci(c.N)} eq L⁻¹`] : [`Normality is used for acids, bases and redox reagents; ${solute.name} is not one of them here.`],
    F: [`formula units = ${gS} ÷ ${solute.mm} = ${sci(c.n)}`, `F = ${sci(c.n)} ÷ ${sci(c.litres)} L = ${sci(c.F)} F (the same number as M for this solute)`],
  };
  const chips = [["wPct", "% w/w"], ["wvPct", "% w/v"], ["ppm", "ppm"], ["x", "x"], ["M", "M"], ["m", "m"], ["N", "N"], ["F", "F"]];

  return (
    <div className="pc-panel">
      <div className="pc-ctl-chips">
        {SOLUTES.map((s, i) => <button key={s.id} className={`pc-chipbtn${si === i ? " active" : ""}`} onClick={() => setSi(i)}>{s.name}</button>)}
      </div>
      <Slider label={`Mass of ${solute.name} (molar mass ${solute.mm} g mol⁻¹)`} value={gS} min={1} max={60} step={1} unit="g" tone="#fb923c" onChange={setGS} />
      <Slider label="Mass of water" value={gW} min={100} max={1000} step={10} unit="g" tone="#22d3ee" onChange={setGW} />
      <div className="eq-molrow" aria-hidden="true">
        {Array.from({ length: 100 }, (_, i) => <span key={i} className={`eq-cell ${i < soluteDots ? "a" : "b"}`} />)}
      </div>
      <p className="pc-note" style={{ marginTop: 0 }}>Every 100 particles in the solution: <b style={{ color: "var(--or)" }}>{soluteDots} solute</b> and {100 - soluteDots} water — that is the mole fraction.</p>
      <Readout items={[
        ["% w/w", `${sci(c.wPct)} %`, "#22d3ee"],
        ["% w/v", `${sci(c.wvPct)} g/100 mL`, "#fb923c"],
        ["ppm", sci(c.ppm), "#22d3ee"],
        ["Mole fraction x", sci(c.x), "#22d3ee"],
        ["Molarity M", `${sci(c.M)} mol/L`, "#fb923c"],
        ["Molality m", `${sci(c.m)} mol/kg`, "#22d3ee"],
        ["Normality N", c.N === null ? "n/a" : `${sci(c.N)} eq/L`, "#fb923c"],
      ]} />
      <p className="pc-note"><span style={{ color: "#22d3ee" }}>●</span> uses only masses or moles &nbsp; <span style={{ color: "#fb923c" }}>●</span> divides by <b>volume</b>, so it shifts with temperature. Assumes 1 mL of solution weighs 1 g, which is fine for dilute solutions.</p>
      <div className="pc-ctl-chips">
        {chips.map(([id, l]) => <button key={id} className={`pc-chipbtn${unit === id ? " active" : ""}`} onClick={() => setUnit(id)}>Show working: {l}</button>)}
      </div>
      <ol className="gs-steps" key={unit}>
        {working[unit].map((t, i) => <li key={t} className={i === working[unit].length - 1 ? "ans" : ""} style={{ "--i": i * 0.4 }}>{t}</li>)}
      </ol>
    </div>
  );
}

/* ---------- molarity drifts with temperature, molality does not ---------- */

export function TempLab() {
  const [T, setT] = useState(20);
  // 0.100 mol of solute in 1.000 kg of water; the solution is taken to expand like water
  const n = 0.1;
  const massSolution = 1018; // g (about 18 g of glucose in 1 kg water)
  const V = (T0) => massSolution / waterDensity(T0) / 1000; // litres
  const M = n / V(T);
  const M20 = n / V(20);
  const change = ((M - M20) / M20) * 100;
  const level = 36 + (V(T) / V(20) - 1) * 300; // exaggerated on purpose
  return (
    <div className="pc-panel">
      <p className="pc-note" style={{ marginTop: 0 }}>The same flask: <b>0.100 mol</b> of glucose in <b>1.000 kg</b> of water. Heat it and watch which units budge.</p>
      <div className="so-tank-row">
        <div className="so-tank" role="img" aria-label={`Solution volume ${V(T).toFixed(4)} litres at ${T} degrees`}>
          <div className="so-tank-liquid" style={{ height: `${level}%`, background: `color-mix(in srgb, #fb923c ${T * 0.5}%, #38bdf8)` }} />
          <span className="so-tank-line" style={{ bottom: "36%" }}>20 °C level</span>
        </div>
        <div className="so-tank-side">
          <Slider label="Temperature" value={T} min={0} max={90} step={5} unit="°C" tone="#fb923c" onChange={setT} />
          <Readout items={[
            ["Volume of solution", `${(V(T) * 1000).toFixed(1)} mL`, "#fb923c"],
            ["Molarity", `${M.toFixed(4)} mol/L`, "#fb923c"],
            ["Molality", "0.1000 mol/kg", "#22d3ee"],
            ["Mole fraction", "0.00179", "#22d3ee"],
          ]} />
        </div>
      </div>
      <div className={`eq-status${Math.abs(change) < 0.05 ? "" : " on"}`}>
        {Math.abs(change) < 0.05 ? "At 20 °C: the reference point." : `Molarity has changed by ${change > 0 ? "+" : "−"}${Math.abs(change).toFixed(1)} % compared with 20 °C, while molality and mole fraction did not move.`}
      </div>
      <p className="pc-note">The level is drawn several times exaggerated so you can see it. The real change is a few percent, small but real in careful work.</p>
    </div>
  );
}

/* ---------- weigh out a solution ---------- */

const STAGE_TEXT = [
  "Press a step to see it.",
  "1 · Weigh the solute on a balance.",
  "2 · Dissolve it in a little less than the final volume of water.",
  "3 · Pour into a volumetric flask and add water up to the mark.",
];

export function SolutionMaker() {
  const [ti, setTi] = useState(0);
  const [guess, setGuess] = useState("");
  const [result, setResult] = useState(null);
  const [stage, setStage] = useState(0);
  const t = PREP_TASKS[ti];
  const moles = (t.M * t.V) / 1000;
  const mass = moles * t.mm;
  const check = () => {
    const g = Number(guess);
    setResult(Number.isFinite(g) && Math.abs(g - mass) <= Math.max(0.02, mass * 0.01) ? "ok" : "bad");
  };
  const next = () => { setTi((ti + 1) % PREP_TASKS.length); setGuess(""); setResult(null); setStage(0); };
  return (
    <div className="pc-panel">
      <div className="td-sort-card" key={ti}>Make <b>{t.V} mL</b> of <b>{t.M} M {t.solute}</b> solution. How many grams of {t.solute} (molar mass {t.mm} g mol⁻¹) must you weigh?</div>
      <div className="pc-row" style={{ alignItems: "center" }}>
        <input className="so-input" type="number" inputMode="decimal" placeholder="grams" value={guess} onChange={(e) => { setGuess(e.target.value); setResult(null); }} aria-label="Mass in grams" />
        <span style={{ fontSize: 20 }}>g</span>
        <button className="pc-btn" disabled={guess === ""} onClick={check}>Check</button>
        <button className="pc-btn ghost" onClick={next}>Next task</button>
      </div>
      {result && (
        <div className="gs-predict-fb al-pop" style={{ marginTop: 14 }}>
          <b>{result === "ok" ? "Correct!" : "Not quite."}</b> Moles = M × V = {t.M} × {t.V / 1000} L = {sci(moles)} mol, so mass = {sci(moles)} × {t.mm} = <b>{sci(mass)} g</b>.
        </div>
      )}
      <h3 style={{ marginTop: 22 }}>Then make it properly</h3>
      <div className="pc-ctl-chips">
        {["Weigh", "Dissolve", "Make up to the mark"].map((l, i) => <button key={l} className={`pc-chipbtn${stage === i + 1 ? " active" : ""}`} onClick={() => setStage(i + 1)}>{i + 1} · {l}</button>)}
      </div>
      <div className="so-flask" role="img" aria-label={STAGE_TEXT[stage]}>
        <div className="so-flask-liquid" style={{ height: stage === 0 ? "0%" : stage === 1 ? "0%" : stage === 2 ? "42%" : "74%", opacity: stage >= 2 ? 1 : 0 }} />
        {stage === 1 && <span className="so-powder" />}
        <span className="so-flask-mark">{t.V} mL mark</span>
      </div>
      <p className="pc-note" style={{ textAlign: "center" }}>{STAGE_TEXT[stage]}</p>
    </div>
  );
}

/* ---------- dilution: M₁V₁ = M₂V₂ ---------- */

export function DilutionLab() {
  const [si, setSi] = useState(0);
  const [M2, setM2] = useState(1);
  const [V2, setV2] = useState(500);
  const [order, setOrder] = useState(null);
  const M1 = STOCKS[si].M1;
  const m2 = Math.min(M2, M1);
  const V1 = (m2 * V2) / M1;
  const water = V2 - V1;
  const n = (m2 * V2) / 1000;
  const dots = Math.min(16, Math.max(2, Math.round(n * 4)));
  const flask = (fill, color, label, sub, withDots) => (
    <div className="so-vessel">
      <div className="so-vessel-glass">
        <div className="so-vessel-fill" style={{ height: `${fill}%`, background: color }} />
        <div className="so-vessel-dots">{withDots && Array.from({ length: dots }, (_, i) => <i key={i} />)}</div>
      </div>
      <b>{label}</b><span>{sub}</span>
    </div>
  );
  return (
    <div className="pc-panel">
      <div className="pc-ctl-chips">
        {STOCKS.map((s, i) => <button key={s.id} className={`pc-chipbtn${si === i ? " active" : ""}`} onClick={() => setSi(i)}>{s.label}</button>)}
      </div>
      <Slider label="Wanted concentration, M₂" value={Math.round(m2 * 10) / 10} min={0.1} max={M1} step={0.1} unit="M" tone="#22d3ee" onChange={(v) => setM2(Math.round(v * 10) / 10)} />
      <Slider label="Wanted volume, V₂" value={V2} min={100} max={1000} step={50} unit="mL" tone="#a78bfa" onChange={setV2} />
      <div className="so-trio">
        {flask(Math.max(6, (V1 / V2) * 100), "#fb923c", "Stock taken", `V₁ = ${sci(V1)} mL of ${M1} M`, true)}
        <em>+</em>
        {flask(Math.max(6, (water / V2) * 100), "#38bdf8", "Add water", `${sci(water)} mL`, false)}
        <em>=</em>
        {flask(100, `color-mix(in srgb, #fb923c ${(m2 / M1) * 100}%, #38bdf8)`, "Final solution", `${V2} mL of ${m2} M`, true)}
      </div>
      <ol className="gs-steps">
        <li><b>Moles never change:</b> M₁V₁ = M₂V₂</li>
        <li><b>Substitute:</b> {M1} × V₁ = {m2} × {V2}</li>
        <li className="ans"><b>V₁ = {sci(V1)} mL</b> of stock, plus {sci(water)} mL of water. Moles before = {sci(n)} mol = moles after.</li>
      </ol>
      <h3>Safety: which way round?</h3>
      <div className="pc-ctl-chips">
        <button className={`pc-chipbtn${order === "good" ? " active" : ""}`} onClick={() => setOrder("good")}>Pour acid into water</button>
        <button className={`pc-chipbtn${order === "bad" ? " active" : ""}`} onClick={() => setOrder("bad")}>Pour water into acid</button>
      </div>
      {order && (
        <div className="gs-predict-fb al-pop" style={{ borderColor: order === "good" ? "#4ade80" : "#fb7185" }}>
          {order === "good"
            ? <><b>Right.</b> Always add acid to water, slowly, stirring. The large amount of water soaks up the heat.</>
            : <><b>Never do this.</b> The first drops of water meet concentrated acid and release so much heat that they can boil and spit acid. Always add <b>acid to water</b>.</>}
        </div>
      )}
    </div>
  );
}
