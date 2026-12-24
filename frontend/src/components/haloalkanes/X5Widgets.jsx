import { useState, useEffect, useId } from "react";
import { Seg } from "../organic/Primitives.jsx";
import { useOrg } from "../organic/ctx.js";
import { Lab, Defs, Ball } from "./hxKit.jsx";

const lerp = (a, b, t) => a + (b - a) * t;

/* ============ SN2: backside attack and the umbrella flip ============ */
export function SN2Player() {
  const { award } = useOrg();
  const id = useId().replace(/:/g, "");
  const [t, setT] = useState(0);
  const [play, setPlay] = useState(false);

  useEffect(() => {
    if (!play) return undefined;
    const h = setInterval(() => setT((v) => Math.min(100, v + 2)), 45);
    return () => clearInterval(h);
  }, [play]);
  useEffect(() => { if (t >= 100) award("s5.attack", 15); }, [t, award]);

  const p = t / 100;
  const cx = 320, cy = 150;
  const nu = lerp(60, cx - 92, p);                 // hydroxide comes in from the left
  const br = lerp(cx + 100, 585, p);               // bromide leaves to the right
  const hx = lerp(cx - 46, cx + 46, p);            // the three H atoms swing through like an umbrella
  const hs = [["H", hx, cy - 82], ["H", lerp(cx - 62, cx + 62, p) - 20, cy + 68], ["H", lerp(cx - 24, cx + 24, p) + 20, cy + 88]];
  const stage = t < 30 ? "OH⁻ approaches from the side opposite to Br" : t < 70 ? "Transition state: the C–O bond is forming while the C–Br bond is breaking" : t < 100 ? "Br⁻ is leaving and the three hydrogens are flipping over" : "Product formed: the configuration is inverted";

  return (
    <Lab tag="SN2 movie" title="Drive the attack yourself" sub="Drag the slider, or press play. Watch the three hydrogens turn inside out.">
      <svg className="hx-wide tall" viewBox="0 0 640 300" role="img" aria-label="SN2 mechanism">
        <Defs id={id} />
        <line x1={nu + 24} y1={cy} x2={cx} y2={cy} className="hx-bond thick" style={{ opacity: p, strokeDasharray: p < 0.85 ? "9 9" : "none" }} />
        <line x1={cx} y1={cy} x2={br - 26} y2={cy} className="hx-bond thick" style={{ opacity: 1 - p, strokeDasharray: p > 0.15 ? "9 9" : "none" }} />
        {hs.map(([, x, y], i) => <line key={i} x1={cx} y1={cy} x2={x} y2={y} className="hx-bond" />)}
        <Ball id={id} x={cx} y={cy} e="C" r={28} />
        {hs.map(([h, x, y], i) => <Ball key={i} id={id} x={x} y={y} e={h} r={17} />)}
        <Ball id={id} x={nu} y={cy} e="O" t="HO" r={26} />
        <Ball id={id} x={br} y={cy} e="Br" r={30} />
        <text x={nu} y={cy - 40} textAnchor="middle" className="hx-delta minus">{p < 0.3 ? "−" : p < 0.9 ? "δ−" : ""}</text>
        <text x={br} y={cy - 44} textAnchor="middle" className="hx-delta minus">{p > 0.9 ? "−" : p > 0.3 ? "δ−" : ""}</text>
        {p > 0.3 && p < 0.7 && <path d={`M${cx - 130} 40 h-14 v220 h14 M${cx + 130} 40 h14 v220 h-14`} className="hx-measure" />}
        {p > 0.3 && p < 0.7 && <text x={cx + 164} y="52" className="hx-lbl amber">‡</text>}
      </svg>
      <input className="og-range hx-fullrange" type="range" min="0" max="100" value={t} aria-label="reaction progress" onChange={(e) => { setPlay(false); setT(+e.target.value); }} />
      <div className="og-row">
        <button className="og-btn small" onClick={() => { if (t >= 100) { setT(0); setPlay(true); } else setPlay((v) => !v); }}>{play && t < 100 ? "Pause" : "▶ Play"}</button>
        <button className="og-btn ghost small" onClick={() => { setPlay(false); setT(0); }}>Reset</button>
      </div>
      <div className="og-msg ok"><b>{stage}.</b></div>
    </Lab>
  );
}

/* ============ rate laws ============ */
export function RateLab({ kind = "sn2" }) {
  const { award } = useOrg();
  const [rx, setRx] = useState(1);
  const [nu, setNu] = useState(1);
  const [moved, setMoved] = useState({});
  const rate = kind === "sn2" ? rx * nu : rx;
  const touch = (k) => {
    const m = { ...moved, [k]: true };
    setMoved(m);
    if (m.rx && m.nu) award(`${kind === "sn2" ? "s5" : "s6"}.rate`, 10);
  };
  return (
    <Lab tag="Rate lab" title={kind === "sn2" ? "SN2: what speeds it up?" : "SN1: what speeds it up?"} sub="Change both concentrations and watch the rate. Move both sliders to earn the XP.">
      <div className="hx-ratewrap">
        <div>
          <div className="og-ctl"><label className="og-ctl-l">[haloalkane] = {rx}×</label><input type="range" className="og-range" min="1" max="4" value={rx} onChange={(e) => { setRx(+e.target.value); touch("rx"); }} /></div>
          <div className="og-ctl" style={{ marginTop: 10 }}><label className="og-ctl-l">[nucleophile] = {nu}×</label><input type="range" className="og-range" min="1" max="4" value={nu} onChange={(e) => { setNu(+e.target.value); touch("nu"); }} /></div>
        </div>
        <div className="hx-rate">
          <div className="hx-ratebar"><i style={{ height: `${(rate / 16) * 100}%` }} /></div>
          <b>{rate}×</b><small>relative rate</small>
        </div>
      </div>
      <div className="hc-reaction">{kind === "sn2" ? "Rate = k [R–X] [Nu⁻]" : "Rate = k [R–X]"}</div>
      <p className="hc-small">{kind === "sn2" ? "Both species meet in the single step, so doubling either one doubles the rate." : "The slow step is only the haloalkane falling apart. The nucleophile waits, so adding more of it changes nothing."}</p>
    </Lab>
  );
}

/* ============ crowding ============ */
const CROWD = [
  { v: 0, l: "Methyl", f: "CH₃Br", groups: 0, rel: 100, word: "wide open" },
  { v: 1, l: "Primary", f: "CH₃CH₂Br", groups: 1, rel: 62, word: "fairly open" },
  { v: 2, l: "Secondary", f: "(CH₃)₂CHBr", groups: 2, rel: 26, word: "crowded" },
  { v: 3, l: "Tertiary", f: "(CH₃)₃CBr", groups: 3, rel: 4, word: "blocked" },
];

export function CrowdLab() {
  const { award } = useOrg();
  const id = useId().replace(/:/g, "");
  const [k, setK] = useState(0);
  const [seen, setSeen] = useState({ 0: true });
  const c = CROWD[k];
  const go = (v) => { setK(v); const s = { ...seen, [v]: true }; setSeen(s); if (Object.keys(s).length === 4) award("s5.crowd", 10); };
  const spots = [[250, 46], [250, 214], [196, 130]];
  return (
    <Lab tag="Crowding" title="Can the nucleophile get in?" sub="The nucleophile must reach the carbon from the left. Add CH₃ groups and see what blocks the door.">
      <Seg value={k} onChange={(v) => go(+v)} items={CROWD.map((x) => ({ v: x.v, l: x.l }))} />
      <svg className="hx-wide tall" viewBox="0 0 560 260" role="img" aria-label="steric hindrance">
        <Defs id={id} />
        <line x1="290" y1="130" x2="390" y2="130" className="hx-bond thick" />
        {spots.map(([x, y], i) => <line key={i} x1="290" y1="130" x2={x} y2={y} className="hx-bond" />)}
        <Ball id={id} x={290} y={130} e="C" r={28} />
        {spots.map(([x, y], i) => (
          <Ball key={`${i}${i < c.groups}`} id={id} x={x} y={y} e={i < c.groups ? "C" : "H"} t={i < c.groups ? "CH₃" : "H"} r={i < c.groups ? 34 : 17} />
        ))}
        <Ball id={id} x={390} y={130} e="Br" r={30} />
        <g className={`hx-nu ${c.groups === 3 ? "bounce" : "enter"}`} key={k} style={{ animationDuration: `${1 + c.groups * 0.6}s` }}>
          <Ball id={id} x={60} y={130} e="O" t="HO⁻" r={24} />
        </g>
      </svg>
      <div className="hx-meters one"><div><small>SN2 speed (relative trend)</small><i><u style={{ width: `${c.rel}%` }} /></i><b>{c.word}</b></div></div>
      <p className="hc-small"><b>{c.f}</b>. SN2 speed falls in the order methyl &gt; primary &gt; secondary ≫ tertiary. The bars show the order, not measured values.</p>
    </Lab>
  );
}
