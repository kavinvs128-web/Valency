import { Tip, Callout, OrgVideo, OrgFigure, FlipCard } from "../Primitives.jsx";
import { MixDoctor, PressureBoil, RfRace } from "../S6Widgets.jsx";

const CHROM = [
  { t: "Paper chromatography", d: "The paper holds water (the stationary phase). The solvent climbs and separates the compounds by how they share between the two.", tone: "lime" },
  { t: "TLC", d: "A thin layer of silica gel or alumina on a plate is the stationary phase. Fast, needs a tiny sample.", tone: "sky" },
  { t: "Column chromatography", d: "A glass column packed with silica or alumina. The mixture is poured in and eluted, and fractions are collected.", tone: "amber" },
  { t: "Partition chromatography", d: "Separation by different solubility in a liquid stationary phase and a moving liquid phase.", tone: "violet" },
];

export const station6 = {
  id: "s6", n: 6, emoji: "🧹", color: "var(--teal)",
  title: "Clean-Up Crew",
  hook: "Purify a compound: choose the right tool for each mixture",
  blurb: "Crystallisation, sublimation, three kinds of distillation, extraction and chromatography.",
  scenes: [
    {
      id: "s6a", kind: "watch", title: "Watch: detect, estimate and purify",
      body: () => (
        <>
          <p>A short film that follows one compound through the lab: detect its elements, estimate them, then purify it. Watch it first and the games will feel easy.</p>
          <OrgVideo title="Detect, Estimate and Purify" desc="Lassaigne's test, the combustion calculation, distillation and chromatography." file="organic/Detect Estimate and Purify.mp4" />
          <OrgFigure file="or-purify.webp" alt="Purification methods" caption="The purification toolbox" />
        </>
      ),
    },
    {
      id: "s6b", kind: "lab", title: "The mix doctor",
      body: () => (
        <>
          <p>Every purification method uses <b>one physical difference</b> between the compound and its impurities. Find the difference and you find the method.</p>
          <ul className="og-bullets">
            <li><b>Solubility changes with temperature</b> → crystallisation</li>
            <li><b>One solid sublimes</b> → sublimation</li>
            <li><b>Boiling points differ</b> → distillation (simple, fractional, steam or reduced pressure)</li>
            <li><b>Solubility differs between two solvents</b> → differential extraction</li>
            <li><b>Held differently by a surface</b> → chromatography</li>
          </ul>
          <MixDoctor />
        </>
      ),
    },
    {
      id: "s6c", kind: "lab", title: "Why distil under reduced pressure?",
      body: () => (
        <>
          <p>Some liquids, such as <b>glycerol</b>, break down before they reach their normal boiling point. The trick is to pump the pressure down so the liquid boils at a much lower temperature.</p>
          <PressureBoil />
          <Callout tone="sky" title="Three distillations compared"><b>Fractional:</b> close boiling points, uses a column. <b>Steam:</b> for liquids immiscible with water that are steam-volatile (aniline). <b>Reduced pressure:</b> for liquids that decompose near their boiling point (glycerol).</Callout>
        </>
      ),
    },
    {
      id: "s6d", kind: "lab", title: "Chromatography: the great race",
      body: () => (
        <>
          <p>In chromatography the compounds race up a surface, and each runs at its own speed. A compound that sticks strongly to the surface lags behind. One that prefers the moving solvent runs far.</p>
          <RfRace />
          <h4 style={{ margin: "22px 0 10px" }}>Four kinds (tap to flip)</h4>
          <div className="og-gridauto">
            {CHROM.map((x) => <FlipCard key={x.t} tone={x.tone} front={<><b>{x.t}</b><span className="hint">tap to flip</span></>} back={<span style={{ fontSize: 18, lineHeight: 1.4 }}>{x.d}</span>} />)}
          </div>
          <Tip>In paper chromatography the real stationary phase is the water held in the paper, not the paper fibres. That small point appears in exam questions.</Tip>
        </>
      ),
    },
  ],
  checks: [
    { q: "A liquid that decomposes below its normal boiling point is purified by", options: ["Simple distillation", "Fractional distillation", "Distillation under reduced pressure", "Sublimation"], correct: 2, explain: "Lowering the pressure lowers the boiling point, so the liquid distils before it can decompose. Glycerol is the standard example." },
    { q: "A spot travels 3.2 cm while the solvent front travels 8.0 cm. The Rf value is", options: ["0.25", "0.40", "2.50", "0.80"], correct: 1, explain: "Rf = 3.2 / 8.0 = 0.40. Rf is always less than 1." },
    { q: "Aniline mixed with tarry impurities is best purified by", options: ["Crystallisation", "Steam distillation", "Sublimation", "Paper chromatography"], correct: 1, explain: "Aniline is steam-volatile and does not mix with water, so it distils with steam at below 100 °C and leaves the impurities behind." },
  ],
};
