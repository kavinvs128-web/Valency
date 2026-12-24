import { useState } from "react";
import { Seg } from "../organic/Primitives.jsx";
import { useOrg } from "../organic/ctx.js";

function Bubbles({ x0, x1, y, on, n = 9 }) {
  if (!on) return null;
  return (
    <g>
      {Array.from({ length: n }, (_, k) => (
        <circle key={k} cx={x0 + ((x1 - x0) * ((k * 37) % 100)) / 100} cy={y} r={4 + (k % 3) * 2} className="hc-bubble" style={{ animationDelay: `${(k % 5) * 0.28}s`, animationDuration: `${1.6 + (k % 4) * 0.3}s` }} />
      ))}
    </g>
  );
}

/* ============ the carbide lab ============ */
export function CarbideLab() {
  const { award } = useOrg();
  const [pieces, setPieces] = useState(0);
  const add = () => {
    const p = Math.min(pieces + 1, 4);
    setPieces(p);
    if (p >= 3) award("s7.carbide", 10);
  };
  const gas = pieces * 22;
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Gas lab</span><h4>Make ethyne from calcium carbide</h4></div>
      <p className="og-lab-sub">Drop three pieces of calcium carbide into water and collect the gas to earn the XP. <b>Pieces added: {pieces}</b></p>
      <div className="hc-carbide-grid">
        <svg className="hc-flask" viewBox="0 0 360 300" role="img" aria-label="calcium carbide in water with gas collected">
          <rect x="228" y="30" width="74" height="190" rx="10" className="hc-jar" />
          <rect x="230" y={218 - gas} width="70" height={Math.max(gas, 0)} className="hc-gasfill" style={{ transition: "all .8s" }} />
          <text x="265" y="125" textAnchor="middle" className="hc-axlab">{pieces ? "HC≡CH" : ""}</text>
          <path d="M 150 120 L 150 80 Q 150 60 175 60 L 250 60 L 250 30" className="hc-pipe" />
          <path d="M 110 120 L 110 150 L 60 250 Q 55 270 80 270 L 190 270 Q 215 270 210 250 L 170 150 L 170 120 Z" className="hc-flaskbody" />
          <rect x="62" y="195" width="146" height="72" rx="14" className="hc-water" style={{ fill: pieces ? "rgba(235,235,235,.35)" : undefined }} />
          <Bubbles x0={80} x1={190} y={250} on={pieces > 0} />
          {pieces > 0 && <text x="135" y="232" textAnchor="middle" className="hc-axlab">milky Ca(OH)₂</text>}
          <rect x="110" y="108" width="60" height="16" rx="4" className="hc-cork" />
        </svg>
        <div>
          <div className="hc-reaction" style={{ fontSize: 24 }}>CaC₂ + 2 H₂O → HC≡CH + Ca(OH)₂</div>
          <ul className="hc-bullets">
            <li>Calcium carbide is an ionic solid containing C₂²⁻ ions. Water protonates the ions to give <b>ethyne</b> gas.</li>
            <li>The other product, calcium hydroxide, makes the water milky.</li>
            <li>Ethyne burns with oxygen at very high temperature, which is why it is used in <b>oxy-acetylene welding</b>.</li>
          </ul>
          <div className="og-row"><button className="og-btn small" onClick={add} disabled={pieces >= 4}>🪨 Drop in a piece of CaC₂</button><button className="og-btn ghost small" onClick={() => setPieces(0)}>Empty the flask</button></div>
        </div>
      </div>
    </div>
  );
}

/* ============ one or two equivalents ============ */
const STAGES = {
  h2: { l: "H₂ / Ni", s: [["HC≡CH", "ethyne", 2], ["CH₂=CH₂", "ethene", 1], ["CH₃–CH₃", "ethane", 0]], note: "Two molecules of H₂ add in turn, ending at ethane. (With Ni the reaction normally runs through to ethane.)" },
  br2: { l: "Br₂", s: [["HC≡CH", "ethyne", 2], ["CHBr=CHBr", "1,2-dibromoethene", 1], ["CHBr₂–CHBr₂", "1,1,2,2-tetrabromoethane", 0]], note: "Two molecules of Br₂ add, giving CHBr₂–CHBr₂." },
  hcl: { l: "HCl", s: [["HC≡CH", "ethyne", 2], ["CH₂=CHCl", "chloroethene (vinyl chloride)", 1], ["CH₃–CHCl₂", "1,1-dichloroethane", 0]], note: "One HCl gives vinyl chloride, the monomer of PVC. A second HCl would add by Markovnikov's rule, putting both Cl on the same carbon." },
};

export function StageAdd() {
  const { award } = useOrg();
  const [r, setR] = useState("h2");
  const [st, setSt] = useState(0);
  const [seen, setSeen] = useState({});
  const go = (v, k) => {
    setR(v); setSt(k);
    if (k === 2) {
      const s = { ...seen, [v]: true };
      setSeen(s);
      if (s.h2 && s.br2 && s.hcl) award("s7.stages", 10);
    }
  };
  const S = STAGES[r];
  const [f, n, pi] = S.s[st];
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Double addition</span><h4>Two π bonds, two additions</h4></div>
      <p className="og-lab-sub">An alkyne has <b>two π bonds</b>, so it can add reagent twice. Take each reagent all the way to the second addition to earn the XP.</p>
      <Seg value={r} onChange={(v) => { setR(v); setSt(0); }} items={Object.entries(STAGES).map(([v, x]) => ({ v, l: x.l }))} />
      <div className="hc-stagebar">
        {[0, 1, 2].map((k) => <button key={k} className={`og-tabchip${st === k ? " on" : ""}`} onClick={() => go(r, k)}>{k === 0 ? "Start" : `After ${k} ${k === 1 ? "molecule" : "molecules"}`}</button>)}
      </div>
      <div className="hc-stagebox">
        <b className="og-mono">{f}</b>
        <span>{n}</span>
        <div className="hc-pis">{[0, 1].map((k) => <i key={k} className={k < pi ? "on" : ""}>π</i>)}<small>{pi} π bond{pi === 1 ? "" : "s"} left</small></div>
      </div>
      <p className="hc-small">{S.note}</p>
    </div>
  );
}

/* ============ acidity of terminal alkynes ============ */
const ACID = {
  ethane: { l: "Ethane C–H", hyb: "sp³", s: 25, pka: "about 50", dist: 74, note: "The electrons of the C–H bond (and of the anion left behind) are held far from the nucleus. Hard to lose H⁺." },
  ethene: { l: "Ethene C–H", hyb: "sp²", s: 33, pka: "about 44", dist: 58, note: "More s-character: the carbanion is held a little closer to the nucleus, so it is a little more stable." },
  ethyne: { l: "Ethyne C–H", hyb: "sp", s: 50, pka: "about 25", dist: 40, note: "Half s-character: the pair sits closest to the positive nucleus, the anion is the most stable, and H⁺ is lost most easily." },
};
const TESTS = [
  { id: "ethyne", f: "HC≡CH", n: "ethyne", yes: true, eq: "HC≡CH + 2 Na → NaC≡CNa + H₂" },
  { id: "propyne", f: "CH₃–C≡CH", n: "propyne (terminal)", yes: true, eq: "2 CH₃C≡CH + 2 Na → 2 CH₃C≡CNa + H₂" },
  { id: "but2yne", f: "CH₃–C≡C–CH₃", n: "but-2-yne (internal)", yes: false },
  { id: "ethene", f: "CH₂=CH₂", n: "ethene", yes: false },
];

export function AcidityLab() {
  const { award } = useOrg();
  const [k, setK] = useState("ethane");
  const [seen, setSeen] = useState({ ethane: true });
  const [t, setT] = useState("ethyne");
  const [fizz, setFizz] = useState(false);
  const [log, setLog] = useState({});
  const A = ACID[k];
  const T = TESTS.find((x) => x.id === t);
  const check = (l, s) => { if (Object.keys(l).length >= 3 && Object.keys(s).length >= 3) award("s7.acid", 10); };
  const goAcid = (v) => { const s = { ...seen, [v]: true }; setK(v); setSeen(s); check(log, s); };
  const run = () => {
    setFizz(true);
    const l = { ...log, [t]: true };
    setLog(l);
    check(l, seen);
  };
  return (
    <div className="og-lab">
      <div className="og-lab-head"><span className="og-lab-tag">Acidity lab</span><h4>Why is the terminal C–H acidic?</h4></div>
      <p className="og-lab-sub">Compare the three C–H bonds, then test four compounds with sodium. Do both (all three bonds and three sodium tests) to earn the XP.</p>
      <Seg value={k} onChange={goAcid} items={Object.entries(ACID).map(([v, x]) => ({ v, l: x.l }))} />
      <div className="hc-acid-grid">
        <svg className="hc-acid" viewBox="0 0 320 170" role="img" aria-label="carbanion orbital shape">
          <circle cx="60" cy="85" r="12" className="hc-nucleus" /><text x="60" y="90" textAnchor="middle" className="hc-ct small">C</text>
          <ellipse cx={60 + A.dist / 2 + 12} cy="85" rx={A.dist / 2 + 10} ry={26 + (74 - A.dist) / 4} className="hc-lobe" style={{ transition: "all .5s" }} />
          <circle cx={60 + A.dist} cy="80" r="6" className="hc-pair" style={{ transition: "all .5s" }} /><circle cx={60 + A.dist} cy="92" r="6" className="hc-pair" style={{ transition: "all .5s" }} />
          <text x="160" y="150" textAnchor="middle" className="hc-axlab">lone pair of the carbanion</text>
        </svg>
        <div>
          <div className="hc-facts">
            <div><small>Hybridisation</small><b>{A.hyb}</b></div>
            <div><small>s-character</small><b>{A.s}%</b></div>
            <div><small>pKa</small><b>{A.pka}</b></div>
            <div><small>Acidity</small><b>{k === "ethyne" ? "weakly acidic" : "not acidic"}</b></div>
          </div>
          <p className="hc-small">{A.note}</p>
        </div>
      </div>

      <h4 style={{ margin: "26px 0 10px" }}>The sodium test</h4>
      <div className="hc-chips">{TESTS.map((x) => <button key={x.id} className={`og-tabchip${t === x.id ? " on" : ""}`} onClick={() => { setT(x.id); setFizz(false); }}>{x.n}</button>)}</div>
      <div className="hc-tube-row">
        <svg className="hc-tube-svg" viewBox="0 0 120 190"><rect x="30" y="10" width="60" height="170" rx="26" className="hc-tubeglass" /><rect x="34" y="70" width="52" height="106" rx="22" className="hc-tubeliq" /><Bubbles x0={44} x1={76} y={150} on={fizz && T.yes} n={7} /></svg>
        <div className="hc-tube-info">
          <p>Sample: <b className="og-mono">{T.f}</b>, {T.n}. Add a small piece of sodium.</p>
          <button className="og-btn small" disabled={fizz} onClick={run}>Add sodium</button>
          {fizz && (T.yes
            ? <div className="og-msg ok"><b>Hydrogen gas bubbles off.</b> The terminal C–H is acidic enough for sodium to replace H. <div className="og-mono" style={{ marginTop: 8 }}>{T.eq}</div></div>
            : <div className="og-msg info"><b>No reaction.</b> {T.id === "but2yne" ? "An internal alkyne has no hydrogen on an sp carbon." : "The C–H bonds on sp² carbon are not acidic enough."}</div>)}
        </div>
      </div>
    </div>
  );
}
