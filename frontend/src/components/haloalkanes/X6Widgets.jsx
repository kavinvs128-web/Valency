import { useState, useId } from "react";
import { Seg } from "../organic/Primitives.jsx";
import { useOrg } from "../organic/ctx.js";
import { Lab, Defs, Ball } from "./hxKit.jsx";
import { StepBar } from "../hydrocarbons/hcKit.jsx";

/* ============ SN1 step player ============ */
const TEXT = [
  ["Start", "A tertiary halide: three CH₃ groups crowd the carbon, so a nucleophile cannot attack it from behind."],
  ["Step 1 (slow): the bond breaks", "The C–Br bond breaks on its own and Br⁻ takes both electrons. This slow step sets the rate."],
  ["The carbocation is flat", "The positive carbon is sp² hybridised. Its three groups lie in one plane, leaving an open face on each side."],
  ["Step 2 (fast): attack", "OH⁻ can arrive from either face. Choose a side below."],
];

export function SN1Player() {
  const { award } = useOrg();
  const id = useId().replace(/:/g, "");
  const [i, setI] = useState(0);
  const [face, setFace] = useState(null);
  const [faces, setFaces] = useState({});
  const attack = (f) => {
    setFace(f);
    const s = { ...faces, [f]: true };
    setFaces(s);
    if (s.left && s.right) award("s6.faces", 15);
  };
  const set = (k) => { setI(k); setFace(null); };
  const flat = i >= 2 && !(i === 3 && face);
  const cx = 320, cy = 150;
  // which way the three groups lean: -1 lean left, 0 flat, +1 lean right
  const lean = flat ? 0 : i === 3 && face === "left" ? 1 : -1;
  const groups = [[cx + lean * 46, cy - 88], [cx + lean * 62 - 32, cy + 68], [cx + lean * 14 + 32, cy + 88]];
  const brX = i === 0 ? cx + 104 : i === 1 ? cx + 190 : 590;
  const showBr = !(i === 3 && face === "right");
  return (
    <Lab tag="SN1 movie" title="Two steps, one flat ion" sub="Step through the mechanism. At the end, try attacking from both faces.">
      <svg className="hx-wide tall" viewBox="0 0 640 300" role="img" aria-label="SN1 mechanism">
        <Defs id={id} />
        {flat && <ellipse cx={cx} cy={cy} rx="72" ry="128" className="hx-plane" />}
        {i <= 1 && <line x1={cx} y1={cy} x2={brX} y2={cy} className="hx-bond thick" style={{ strokeDasharray: i === 1 ? "10 10" : "none" }} />}
        {face && <line x1={cx} y1={cy} x2={face === "left" ? cx - 100 : cx + 100} y2={cy} className="hx-bond thick" />}
        {groups.map(([x, y], k) => <line key={k} x1={cx} y1={cy} x2={x} y2={y} className="hx-bond" />)}
        <Ball id={id} x={cx} y={cy} e="C" r={28} className="hx-move" />
        {groups.map(([x, y], k) => <Ball key={k} id={id} x={x} y={y} e="C" t="CH₃" r={27} className="hx-move" />)}
        {showBr && <Ball id={id} x={brX} y={cy} e="Br" r={28} className="hx-move" />}
        {flat && <text x={cx - 42} y={cy - 24} className="hx-delta plus">+</text>}
        {i >= 1 && showBr && <text x={brX} y={cy - 40} textAnchor="middle" className="hx-delta minus">−</text>}
        {i === 3 && !face && (
          <>
            <Ball id={id} x={110} y={cy} e="O" t="HO⁻" r={24} />
            <Ball id={id} x={500} y={cy} e="O" t="OH⁻" r={24} />
            <path d={`M140 ${cy} H${cx - 60}`} className="hx-push" />
            <path d={`M470 ${cy} H${cx + 60}`} className="hx-push" />
          </>
        )}
        {face && <Ball id={id} x={face === "left" ? cx - 100 : cx + 100} y={cy} e="O" t="OH" r={24} />}
      </svg>
      <div className="og-msg info"><b>{TEXT[i][0]}.</b> {TEXT[i][1]}</div>
      {i === 3 && (
        <div className="og-row" style={{ marginTop: 14 }}>
          <Seg value={face} onChange={attack} items={[{ v: "left", l: "Attack from the left" }, { v: "right", l: "Attack from the right" }]} />
        </div>
      )}
      {faces.left && faces.right && <div className="og-msg ok"><b>Both faces work.</b> At a chiral carbon the two faces give mirror-image products, so the result is <b>racemisation</b> (often only partial, because the leaving ion can shield one face). This (CH₃)₃C⁺ is not chiral, so both sides give the same alcohol.</div>}
      <StepBar i={i} n={4} set={set} />
    </Lab>
  );
}

/* ============ energy profiles ============ */
export function EnergyLab() {
  const { award } = useOrg();
  const [k, setK] = useState("sn2");
  const [seen, setSeen] = useState({ sn2: true });
  const go = (v) => { setK(v); const s = { ...seen, [v]: true }; setSeen(s); if (s.sn1 && s.sn2) award("s6.energy", 10); };
  const one = k === "sn2";
  return (
    <Lab tag="Energy hills" title="One hill or two?" sub="Compare the two energy profiles.">
      <Seg value={k} onChange={go} items={[{ v: "sn2", l: "SN2" }, { v: "sn1", l: "SN1" }]} />
      <svg className="hx-wide tall" viewBox="0 0 560 270" role="img" aria-label="energy profile">
        <path d="M50 20 V230 H530" className="hc-axis" fill="none" />
        <text x="28" y="130" transform="rotate(-90 28 130)" textAnchor="middle" className="hx-lbl dim">energy</text>
        <text x="290" y="262" textAnchor="middle" className="hx-lbl dim">progress of reaction</text>
        <path key={k} className="hx-profile" d={one ? "M60 170 C150 170 200 45 280 45 S410 200 520 200" : "M60 170 C110 170 130 40 185 40 S240 120 285 120 S340 80 375 80 S450 205 520 205"} />
        {one ? <text x="280" y="34" textAnchor="middle" className="hx-lbl amber">one transition state ‡</text> : (
          <>
            <text x="185" y="30" textAnchor="middle" className="hx-lbl amber">‡1 (high: slow)</text>
            <text x="285" y="146" textAnchor="middle" className="hx-lbl">carbocation</text>
            <text x="385" y="68" textAnchor="middle" className="hx-lbl amber">‡2 (low: fast)</text>
          </>
        )}
      </svg>
      <p className="hc-small">{one ? "A single hill: bond making and bond breaking happen together, with no intermediate." : "Two hills with a valley between them. The valley is the carbocation intermediate, and the taller first hill is the rate-determining step."}</p>
    </Lab>
  );
}

/* ============ carbocation stability ============ */
const CAT = [["CH₃⁺", "methyl", 0, 22], ["CH₃CH₂⁺", "primary", 1, 40], ["(CH₃)₂CH⁺", "secondary", 2, 64], ["(CH₃)₃C⁺", "tertiary", 3, 92]];

export function CationLadder() {
  const { award } = useOrg();
  const [k, setK] = useState(null);
  const [seen, setSeen] = useState({});
  const go = (v) => { setK(v); const s = { ...seen, [v]: true }; setSeen(s); if (Object.keys(s).length === 4) award("s6.cation", 10); };
  return (
    <Lab tag="Stability ladder" title="Which carbocation is happiest?" sub="Tap each step of the ladder. Taller means more stable.">
      <div className="hx-ladder">
        {CAT.map(([f, n, g, h]) => (
          <button key={f} className={`hx-rung${k === g ? " on" : ""}`} onClick={() => go(g)}>
            <i style={{ height: h * 1.6 }} /><b>{f}</b><small>{n}</small>
          </button>
        ))}
      </div>
      <div className="og-msg ok">
        {k === null ? "Tap a step to see why." : <><b>{CAT[k][0]}</b> has {CAT[k][2]} CH₃ group{CAT[k][2] === 1 ? "" : "s"} on the positive carbon. {k === 0 ? "Nothing pushes electrons towards the charge, so it is very unstable." : "Each one pushes electron density towards the charge (+I effect and hyperconjugation), spreading it out."}</>}
      </div>
    </Lab>
  );
}
