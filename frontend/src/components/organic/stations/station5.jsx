import { Tip, Callout, OrgFigure, FlipCard } from "../Primitives.jsx";
import { FusionTranslator, TestBench, CombustionTrain, StepSolver, MethodMatch } from "../S5Widgets.jsx";

const EST = [
  { t: "Carbon and hydrogen", s: "Combustion (Liebig)", d: "Burn with CuO. CO₂ goes into KOH, H₂O into CaCl₂. Weigh the gains.", tone: "lime" },
  { t: "Nitrogen (gas volume)", s: "Dumas method", d: "Heat with CuO in CO₂. Nitrogen is released as N₂ and its volume is measured.", tone: "sky" },
  { t: "Nitrogen (titration)", s: "Kjeldahl method", d: "Digest with H₂SO₄ to (NH₄)₂SO₄, boil with NaOH, collect NH₃, titrate. Not for nitro or azo.", tone: "amber" },
  { t: "Halogens, sulphur", s: "Carius method", d: "Fuming HNO₃ in a sealed tube. Precipitate as AgX (halogens) or BaSO₄ (sulphur) and weigh.", tone: "coral" },
  { t: "Phosphorus", s: "Oxidise to phosphate", d: "Oxidise to phosphoric acid, precipitate as ammonium phosphomolybdate or magnesium pyrophosphate and weigh.", tone: "violet" },
];

export const station5 = {
  id: "s5", n: 5, emoji: "🔬", color: "var(--coral)",
  title: "Element Detective",
  hook: "Which elements are inside? Detect them, then measure how much",
  blurb: "Sodium fusion, colour tests, and the combustion calculation.",
  scenes: [
    {
      id: "s5a", kind: "story", title: "First, turn covalent into ionic",
      body: () => (
        <>
          <p>Before we can find which elements a compound contains, we face a problem: carbon compounds are held by <b>covalent</b> bonds, so there are no ions to test. <b>Lassaigne's test</b> solves this by fusing the compound with sodium metal.</p>
          <FusionTranslator />
          <OrgFigure file="or-lassaigne.webp" alt="Lassaigne's test" caption="Lassaigne's test: from sodium fusion to colour tests" />
        </>
      ),
    },
    {
      id: "s5b", kind: "lab", title: "Run the test bench",
      body: () => (
        <>
          <p>Eight unknown samples are waiting. Run the colour tests on each extract and work out what is inside.</p>
          <TestBench />
          <Callout tone="coral" title="Colour code to remember">
            <b>Nitrogen:</b> Prussian blue · <b>Sulphur:</b> violet (nitroprusside) or black PbS (lead acetate) · <b>Nitrogen + sulphur:</b> blood red · <b>Chlorine:</b> white · <b>Bromine:</b> pale yellow · <b>Iodine:</b> yellow (AgX precipitates, after boiling with HNO₃) · <b>Phosphorus:</b> yellow with ammonium molybdate.
          </Callout>
          <Tip mood="think">Why boil with nitric acid before adding AgNO₃? It destroys any CN⁻ or S²⁻ ions, which would otherwise give false precipitates with silver.</Tip>
        </>
      ),
    },
    {
      id: "s5c", kind: "lab", title: "Now measure: the estimation methods",
      body: () => (
        <>
          <p>Detecting an element answers "is it there?". Estimation answers "<b>how much</b> is there?". Each element has its own method. Tap the cards to see them.</p>
          <div className="og-gridauto">
            {EST.map((x) => (
              <FlipCard key={x.s} tone={x.tone}
                front={<><span className="og-ctl-l" style={{ margin: 0 }}>{x.t}</span><b>{x.s}</b><span className="hint">tap to flip</span></>}
                back={<span style={{ fontSize: 18, lineHeight: 1.4 }}>{x.d}</span>} />
            ))}
          </div>
          <MethodMatch />
        </>
      ),
    },
    {
      id: "s5d", kind: "lab", title: "Burn it, weigh it, calculate",
      body: () => (
        <>
          <p>This is the one calculation you must master. Percentage of carbon and hydrogen come from two weighings.</p>
          <div className="og-grid2" style={{ margin: "10px 0 6px" }}>
            <div className="og-card"><div className="og-ctl-l">Carbon</div><div className="og-mono" style={{ fontSize: 22 }}>%C = (12 / 44) × (m<sub>CO₂</sub> / m) × 100</div></div>
            <div className="og-card"><div className="og-ctl-l">Hydrogen</div><div className="og-mono" style={{ fontSize: 22 }}>%H = (2 / 18) × (m<sub>H₂O</sub> / m) × 100</div></div>
          </div>
          <CombustionTrain />
          <StepSolver />
          <Callout tone="amber" title="Common slips"><b>1.</b> Using 12/22 or 2/9 by mistake. <b>2.</b> Forgetting to divide by the <b>sample</b> mass. <b>3.</b> Giving the mass of CO₂ as the mass of carbon. <b>4.</b> Writing oxygen as a measured value: it is found by <b>difference</b>.</Callout>
        </>
      ),
    },
  ],
  checks: [
    { q: "In Lassaigne's test, a compound containing both nitrogen and sulphur gives with FeCl₃", options: ["Prussian blue", "Blood-red colour", "Violet colour", "White precipitate"], correct: 1, explain: "With N and S, sodium thiocyanate (NaSCN) forms, which gives a blood-red colour with Fe³⁺." },
    { q: "0.25 g of an organic compound gives 0.55 g of CO₂. The percentage of carbon is", options: ["40.0", "50.0", "60.0", "30.0"], correct: 2, explain: "%C = (12/44) × (0.55/0.25) × 100 = 60.0 %." },
    { q: "The Kjeldahl method is unsuitable for", options: ["Amines", "Nitro compounds", "Amides", "Proteins"], correct: 1, explain: "Nitrogen in nitro and azo compounds is not completely converted to ammonium sulphate." },
  ],
};
