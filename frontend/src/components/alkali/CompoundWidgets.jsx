import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { NA_COMPOUNDS, CA_COMPOUNDS, LIME_STEPS, SULPHATE_USES, NAME_PAIRS, BIO_IONS } from "../../data/alkaliData.js";

/* ---------- sodium compounds ---------- */

export function SodiumShelf() {
  const [sel, setSel] = useState(0);
  const c = NA_COMPOUNDS[sel];
  return (
    <div className="pc-panel">
      <div className="al-jars">
        {NA_COMPOUNDS.map((x, i) => (
          <button key={x.f} className={`al-jar${sel === i ? " on" : ""}`} onClick={() => setSel(i)}>
            <span className="al-jar-lid" />
            <span className="al-jar-ic">{x.ic}</span>
            <b>{x.f}</b>
          </button>
        ))}
      </div>
      <div className="pc-loc-detail al-pop" key={c.f}>
        <b>{c.name}</b> — {c.common}
        <ul className="hy-list">{c.uses.map((u) => <li key={u}>{u}</li>)}</ul>
      </div>
    </div>
  );
}

/* ---------- heat baking soda and watch the dough rise ---------- */

export function BakingSoda() {
  const [heat, setHeat] = useState(false);
  return (
    <div className="pc-panel">
      <div className="hy-cols">
        <div className={`al-oven${heat ? " on" : ""}`}>
          <div className="al-dough">
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <i key={i} style={{ left: `${10 + ((i * 29) % 76)}%`, top: `${18 + ((i * 41) % 60)}%`, animationDelay: `${i * 0.2}s` }} />)}
          </div>
          {[0, 1, 2, 3, 4].map((i) => <span key={i} className="al-co2" style={{ left: `${18 + i * 15}%`, animationDelay: `${i * 0.4}s` }}>CO₂</span>)}
          <div className="al-coil" />
        </div>
        <div>
          <p className="hy-pt">Baking soda in dough breaks down when heated. The gas gets trapped and the dough swells.</p>
          <div className="pc-row">
            <button className="pc-btn" onClick={() => setHeat((h) => !h)}>{heat ? "Turn the oven off" : "🔥 Turn the oven on"}</button>
          </div>
          {heat && <div className="hy-eqline al-pop">2NaHCO₃ → Na₂CO₃ + CO₂↑ + H₂O</div>}
        </div>
      </div>
    </div>
  );
}

/* ---------- potassium / magnesium card grids ---------- */

export function CompoundCards({ items, tone }) {
  return (
    <div className="al-cards">
      {items.map((c, i) => (
        <div className="al-card" key={c.f} style={{ "--c": tone, "--i": i }}>
          <span className="al-card-ic">{c.ic}</span>
          <div className="al-formula">{c.f}</div>
          <h4>{c.name}</h4>
          <p>{c.d}</p>
        </div>
      ))}
    </div>
  );
}

/* ---------- the lime cycle ---------- */

export function LimeCycle() {
  const [step, setStep] = useState(0); // index of the next reaction to run
  const [ran, setRan] = useState(null);
  const current = LIME_STEPS[step].from;
  const run = () => { setRan(step); setStep((s) => (s + 1) % LIME_STEPS.length); };
  const nodes = [["CaCO₃", "Limestone", 200, 46], ["CaO", "Quicklime", 340, 270], ["Ca(OH)₂", "Slaked lime", 60, 270]];
  const done = ran === null ? null : LIME_STEPS[ran];
  return (
    <div className="pc-panel">
      <div className="hy-cols">
        <svg viewBox="0 0 400 340" className="al-cycle" aria-label="Lime cycle">
          {[["M240 74 Q 330 130 340 226", 0], ["M292 282 Q 200 320 108 282", 1], ["M60 226 Q 70 130 160 74", 2]].map(([d, i]) => (
            <path key={`${i}-${ran}`} d={d} className={`al-cycle-path${ran === i ? " on" : ""}`} />
          ))}
          {nodes.map(([f, n, x, y]) => (
            <g key={f} className={`al-node${current === f ? " on" : ""}`}>
              <circle cx={x} cy={y} r="44" />
              <text x={x} y={y + 5} textAnchor="middle" fontSize="17" fontWeight="800">{f}</text>
              <text x={x} y={y + 64} textAnchor="middle" fontSize="14">{n}</text>
            </g>
          ))}
          <text x="324" y="140" textAnchor="middle" fontSize="22">🔥</text>
          <text x="200" y="290" textAnchor="middle" fontSize="22">💧</text>
          <text x="76" y="140" textAnchor="middle" fontSize="22">💨</text>
        </svg>
        <div>
          <p className="hy-pt">You now have <b style={{ color: "var(--or)" }}>{current}</b>.</p>
          <div className="pc-row">
            <button className="pc-btn" onClick={run}>{LIME_STEPS[step].name} →</button>
            <button className="pc-btn ghost" onClick={() => { setStep(0); setRan(null); }}><RotateCcw size={16} /> Restart</button>
          </div>
          {done && (
            <div className="al-pop" key={done.id}>
              <div className="hy-eqline">{done.eq}</div>
              <p className="hy-pt" style={{ marginTop: 8 }}>{done.note}{done.extra && <span className="hy-extra">extra</span>}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------- plaster of Paris setting ---------- */

export function PlasterSet() {
  const [wet, setWet] = useState(false);
  return (
    <div className="pc-panel">
      <div className="hy-cols">
        <div className={`al-mould${wet ? " set" : ""}`}>
          <div className="al-mould-fill">{wet ? "Gypsum — hard solid" : "Plaster of Paris — powder"}</div>
          {wet && [0, 1, 2, 3, 4, 5].map((i) => <span key={i} className="al-drop" style={{ left: `${14 + i * 14}%`, animationDelay: `${i * 0.12}s` }}>💧</span>)}
        </div>
        <div>
          <p className="hy-pt">Add water and the powder takes it back into its crystals, setting into hard gypsum. That is why it is used for casts and moulds.</p>
          <div className="pc-row">
            <button className="pc-btn" onClick={() => setWet((v) => !v)}>{wet ? "Start again" : "💧 Add water"}</button>
          </div>
          {wet && <div className="hy-eqline al-pop">CaSO₄·½H₂O + 1½H₂O → CaSO₄·2H₂O</div>}
        </div>
      </div>
    </div>
  );
}

/* ---------- uses of gypsum and plaster of Paris ---------- */

export function SulphateUses() {
  return (
    <div className="al-uses">
      {SULPHATE_USES.map((s) => (
        <div className="al-uses-col" key={s.name} style={{ "--c": s.tone }}>
          <div className="al-uses-head">
            <span className="al-card-ic">{s.ic}</span>
            <div>
              <h4>{s.name}</h4>
              <div className="al-formula">{s.f}</div>
            </div>
          </div>
          <ul>
            {s.uses.map((u) => (
              <li key={u.t}>
                <span aria-hidden="true">{u.ic}</span>
                <p><b>{u.t}.</b> {u.d}</p>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function CalciumTable() {
  return (
    <div className="pc-table-wrap">
      <table className="pc-table">
        <thead><tr><th>Formula</th><th>Common name</th><th>Uses</th></tr></thead>
        <tbody>{CA_COMPOUNDS.map((c) => <tr key={c.f}><td className="hl2">{c.f}</td><td className="hl">{c.common}</td><td>{c.d}</td></tr>)}</tbody>
      </table>
    </div>
  );
}

/* ---------- match the common name to the formula ---------- */

export function NameMatch() {
  const formulas = [3, 0, 5, 2, 4, 1].map((i) => NAME_PAIRS[i][1]);
  const [name, setName] = useState(null);
  const [solved, setSolved] = useState([]);
  const [wrong, setWrong] = useState(null);
  const pickFormula = (f) => {
    if (!name) return;
    if (NAME_PAIRS.find(([n]) => n === name)[1] === f) { setSolved((s) => [...s, name]); setName(null); setWrong(null); }
    else setWrong(f);
  };
  return (
    <div className="pc-panel">
      <p className="pc-note" style={{ marginTop: 0 }}>Tap a common name, then tap its formula. Matched {solved.length} of {NAME_PAIRS.length}.</p>
      <div className="al-match">
        <div>
          {NAME_PAIRS.map(([n]) => (
            <button key={n} disabled={solved.includes(n)} className={`hy-type-btn${solved.includes(n) ? " ok" : ""}${name === n ? " sel" : ""}`} onClick={() => { setName(n); setWrong(null); }}>{n}</button>
          ))}
        </div>
        <div>
          {formulas.map((f) => {
            const used = NAME_PAIRS.some(([n, x]) => x === f && solved.includes(n));
            return <button key={f} disabled={used} className={`hy-type-btn pc-mono${used ? " ok" : wrong === f ? " bad" : ""}`} onClick={() => pickFormula(f)}>{f}</button>;
          })}
        </div>
      </div>
      {solved.length === NAME_PAIRS.length && (
        <div className="hy-balanced">🏆 All matched! <button className="pc-show-ans" onClick={() => setSolved([])}>play again</button></div>
      )}
    </div>
  );
}

/* ---------- ions at work in living things ---------- */

const SPOTS = { nerve: [120, 46], muscle: [66, 142], bone: [144, 236], leaf: [318, 110] };

export function BioMap() {
  const [sel, setSel] = useState("na");
  const ion = BIO_IONS.find((b) => b.id === sel);
  const [x, y] = SPOTS[ion.spot];
  return (
    <div className="pc-panel">
      <div className="al-ion-row">
        {BIO_IONS.map((b) => (
          <button key={b.id} className={`al-ion-btn${sel === b.id ? " on" : ""}`} style={{ "--c": b.color }} onClick={() => setSel(b.id)}>{b.ion}</button>
        ))}
      </div>
      <div className="hy-cols">
        <svg viewBox="0 0 400 320" className="al-bio" aria-label="Where each ion works: body and leaf">
          <circle cx="120" cy="46" r="30" />
          <path d="M90 84 H150 Q166 86 168 104 L176 184 H158 L150 122 V190 L160 298 H136 L120 210 L104 298 H80 L90 190 V122 L82 184 H64 L72 104 Q74 86 90 84 Z" />
          <path className="al-leaf" d="M318 40 C 376 72 388 150 318 196 C 248 150 260 72 318 40 Z" />
          <path className="al-vein" d="M318 60 V230 M318 100 L346 82 M318 128 L286 106 M318 154 L348 134" />
          <g key={sel} style={{ color: ion.color }}>
            <circle cx={x} cy={y} r="14" fill="currentColor" />
            <circle cx={x} cy={y} r="16" className="al-ping" />
            <circle cx={x} cy={y} r="16" className="al-ping late" />
          </g>
        </svg>
        <div className="al-pop" key={ion.id}>
          <div className="al-big" style={{ color: ion.color }}>{ion.ion}</div>
          <p className="hy-pt"><b>{ion.name}</b></p>
          <p className="hy-pt">{ion.role}</p>
        </div>
      </div>
      <p className="pc-note">The body needs these ions in balanced amounts — neither too little nor too much.</p>
    </div>
  );
}

/* ---------- student activity: build the comparison chart ---------- */

const CHART = [
  { row: "Electronic configuration", opts: ["ns¹", "ns²"] },
  { row: "Common oxidation state", opts: ["+1", "+2"] },
  { row: "Reactivity down the group", opts: ["Increases", "Decreases"], right: [0, 0] },
  { row: "One important compound", opts: ["NaOH", "CaO"] },
];

export function ChartBuilder() {
  const [pick, setPick] = useState({});
  const [checked, setChecked] = useState(false);
  const rightFor = (r, col) => (r.right ? r.right[col] : col);
  const all = CHART.every((r, i) => [0, 1].every((col) => pick[`${i}-${col}`] === rightFor(r, col)));
  return (
    <div className="pc-panel">
      <div className="pc-table-wrap">
        <table className="hy-act-table">
          <thead><tr><th>Feature</th><th>Group 1</th><th>Group 2</th></tr></thead>
          <tbody>
            {CHART.map((r, i) => (
              <tr key={r.row}>
                <td><b>{r.row}</b></td>
                {[0, 1].map((col) => {
                  const k = `${i}-${col}`;
                  return (
                    <td key={k}>
                      <select className={`hy-sel${checked ? (pick[k] === rightFor(r, col) ? " ok" : " bad") : ""}`} value={pick[k] ?? ""} aria-label={`Group ${col + 1} ${r.row}`}
                        onChange={(e) => { setChecked(false); setPick((s) => ({ ...s, [k]: e.target.value === "" ? undefined : Number(e.target.value) })); }}>
                        <option value="">Choose…</option>
                        {r.opts.map((o, n) => <option key={o} value={n}>{o}</option>)}
                      </select>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="pc-row">
        <button className="pc-btn" onClick={() => setChecked(true)}>Check my chart</button>
        <button className="pc-btn ghost" onClick={() => { setPick({}); setChecked(false); }}><RotateCcw size={16} /> Clear</button>
        {checked && (all
          ? <span style={{ color: "var(--gr)", fontWeight: 700 }}>Perfect chart! Now copy it into your notebook and add pictures.</span>
          : <span style={{ color: "var(--or)" }}>Some boxes are not right yet — the red ones need another look.</span>)}
      </div>
    </div>
  );
}
