import { useState, useId } from "react";
import { Seg } from "../organic/Primitives.jsx";
import { useOrg } from "../organic/ctx.js";
import { Lab, Defs, Ball } from "./hxKit.jsx";

/* ============ storing chloroform ============ */
export function BottleLab() {
  const { award } = useOrg();
  const [glass, setGlass] = useState("clear");
  const [fill, setFill] = useState("half");
  const light = glass === "clear", air = fill === "half";
  const risk = light && air ? 92 : light || air ? 40 : 6;
  const safe = !light && !air;
  const set = (g, f) => { setGlass(g); setFill(f); if (g === "dark" && f === "full") award("s10.bottle", 10); };
  return (
    <Lab tag="Store room" title="Keep chloroform from turning into phosgene" sub="Light and oxygen are the problem. Find the safest way to store the bottle.">
      <div className="og-row">
        <Seg value={glass} onChange={(v) => set(v, fill)} items={[{ v: "clear", l: "Clear glass" }, { v: "dark", l: "Dark glass" }]} />
        <Seg value={fill} onChange={(v) => set(glass, v)} items={[{ v: "half", l: "Half full" }, { v: "full", l: "Filled to the top" }]} />
      </div>
      <div className="hc-reaction">2 CHCl₃ + O₂ <i>light</i> 2 COCl₂ + 2 HCl</div>
      <div className="hx-bottle-wrap">
        <svg className="hx-bottle" viewBox="0 0 220 240" role="img" aria-label="chloroform bottle">
          {light && <g className="hx-sun"><circle cx="32" cy="34" r="17" />{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <line key={a} x1={32 + Math.cos(a * Math.PI / 180) * 23} y1={34 + Math.sin(a * Math.PI / 180) * 23} x2={32 + Math.cos(a * Math.PI / 180) * 32} y2={34 + Math.sin(a * Math.PI / 180) * 32} />)}</g>}
          <path className={`hx-bot ${glass}`} d="M92 20 h36 v34 q34 12 34 46 v110 q0 14 -14 14 h-76 q-14 0 -14 -14 v-110 q0 -34 34 -46 z" />
          <rect className="hx-botliq" x="62" y={air ? 140 : 56} width="96" height={air ? 76 : 160} rx="8" />
          {air && <text x="110" y="120" textAnchor="middle" className="hx-lbl dim">air (O₂)</text>}
          <text x="110" y="190" textAnchor="middle" className="hx-lbl">CHCl₃</text>
        </svg>
        <div>
          <div className="hx-meters one"><div><small>Phosgene risk (illustration)</small><i><u style={{ width: `${risk}%` }} className={safe ? "" : "coral"} /></i><b>{safe ? "low" : risk > 60 ? "high" : "medium"}</b></div></div>
          <div className={`og-msg ${safe ? "ok" : "no"}`}>{safe ? <><b>Correct.</b> Dark bottles keep light out, and filling them to the top leaves no room for air.</> : "Poisonous phosgene (COCl₂) can form. Remove the light and the air."}</div>
        </div>
      </div>
    </Lab>
  );
}

/* ============ the ozone destroyer ============ */
const CYCLE = [
  { eq: "CF₂Cl₂ → •CF₂Cl + Cl•  (UV light)", text: "High in the stratosphere, UV light breaks a C–Cl bond and frees a chlorine radical." },
  { eq: "Cl• + O₃ → ClO• + O₂", text: "The radical tears one oxygen atom from ozone." },
  { eq: "ClO• + O → Cl• + O₂", text: "An oxygen atom takes the oxygen back off, and the chlorine radical is free again." },
];

export function OzoneLab() {
  const { award } = useOrg();
  const id = useId().replace(/:/g, "");
  const [s, setS] = useState({ step: 0, gone: 0 });
  const next = () => {
    const step = s.step === 1 ? 2 : 1;               // 0 -> 1 -> 2 -> 1 -> 2 ...
    const gone = step === 1 ? s.gone + 1 : s.gone;
    setS({ step, gone });
    if (gone >= 3) award("s10.ozone", 15);
  };
  const c = CYCLE[s.step];
  return (
    <Lab tag="Catalytic cycle" title="One chlorine radical, many ozone molecules" sub="Keep pressing. Destroy three ozone molecules with the same chlorine atom to earn the XP.">
      <div className="hc-reaction">{c.eq}</div>
      <svg className="hx-wide" viewBox="0 0 560 190" role="img" aria-label="ozone destruction cycle">
        <Defs id={id} />
        {s.step === 0 && (
          <g className="hx-pop">
            <line x1="220" y1="95" x2="300" y2="95" className="hx-bond thick" />
            <Ball id={id} x={220} y={95} e="C" t="CF₂Cl" r={30} />
            <Ball id={id} x={300} y={95} e="Cl" />
            <path d="M330 30 l-12 18 h16 l-14 22" className="hx-zap" />
            <text x="370" y="40" className="hx-lbl amber">UV</text>
          </g>
        )}
        {s.step === 1 && (
          <g className="hx-pop" key={`a${s.gone}`}>
            <line x1="160" y1="95" x2="204" y2="95" className="hx-bond thick" />
            <Ball id={id} x={160} y={95} e="Cl" /><Ball id={id} x={204} y={95} e="O" />
            <line x1="340" y1="95" x2="384" y2="95" className="hx-bond thick" />
            <Ball id={id} x={340} y={95} e="O" /><Ball id={id} x={384} y={95} e="O" />
            <text x="182" y="150" textAnchor="middle" className="hx-lbl">ClO•</text>
            <text x="362" y="150" textAnchor="middle" className="hx-lbl">O₂</text>
          </g>
        )}
        {s.step === 2 && (
          <g className="hx-pop" key={`b${s.gone}`}>
            <Ball id={id} x={170} y={95} e="Cl" />
            <line x1="340" y1="95" x2="384" y2="95" className="hx-bond thick" />
            <Ball id={id} x={340} y={95} e="O" /><Ball id={id} x={384} y={95} e="O" />
            <text x="170" y="150" textAnchor="middle" className="hx-lbl">Cl• (free again)</text>
            <text x="362" y="150" textAnchor="middle" className="hx-lbl">O₂</text>
          </g>
        )}
      </svg>
      <div className="og-msg info">{c.text}</div>
      <div className="og-row" style={{ marginTop: 14 }}>
        <button className="og-btn small" onClick={next}>{s.step === 0 ? "Release Cl• and attack ozone" : s.step === 1 ? "Free the chlorine" : "Attack another ozone"}</button>
        <button className="og-btn ghost small" onClick={() => setS({ step: 0, gone: 0 })}>Reset</button>
        <span className="hx-counter">O₃ destroyed: <b>{s.gone}</b></span>
      </div>
      {s.gone >= 3 && <div className="og-msg no"><b>The same chlorine atom is still there.</b> It is a catalyst, so one radical can destroy many thousands of ozone molecules. That is why the Montreal Protocol phased down CFCs.</div>}
    </Lab>
  );
}

/* ============ DDT up the food chain ============ */
const FOOD = [
  { icon: "💧", who: "Water", ppm: "0.000003" },
  { icon: "🦐", who: "Tiny plankton", ppm: "0.04" },
  { icon: "🐟", who: "Small fish", ppm: "0.5" },
  { icon: "🐠", who: "Large fish", ppm: "2" },
  { icon: "🦅", who: "Fish-eating birds", ppm: "25" },
];

export function FoodChain() {
  const { award } = useOrg();
  const [n, setN] = useState(1);
  const up = () => { const v = Math.min(FOOD.length, n + 1); setN(v); if (v === FOOD.length) award("s10.ddt", 10); };
  return (
    <Lab tag="Food chain" title="Follow DDT upwards" sub="Each animal eats many of the one below and cannot get rid of DDT, which stays in its fat.">
      <div className="hx-pyramid">
        {FOOD.slice(0, n).map((f, i) => (
          <div key={f.who} className="hx-level hx-pop" style={{ width: `${100 - i * 13}%` }}>
            <span className="ico">{f.icon}</span><b>{f.who}</b><em>{f.ppm} ppm</em>
            <span className="dots">{"•".repeat(2 + i * 3)}</span>
          </div>
        )).reverse()}
      </div>
      <div className="og-row">
        <button className="og-btn small" disabled={n === FOOD.length} onClick={up}>Who eats that? ↑</button>
        <button className="og-btn ghost small" onClick={() => setN(1)}>Reset</button>
      </div>
      {n === FOOD.length && <div className="og-msg no"><b>Biomagnification:</b> the concentration rises at every step. In birds, DDT led to thin eggshells that broke in the nest.</div>}
      <p className="hc-small">A classic textbook example. The numbers are illustrative, not a measurement from any one lake.</p>
    </Lab>
  );
}
