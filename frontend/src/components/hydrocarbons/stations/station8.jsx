import { Tip, Callout, FlipCard, OrgFigure } from "../../organic/Primitives.jsx";
import { KekuleLab, HuckelChecker, Stabilisation } from "../H8Widgets.jsx";
import { Quick } from "../hcKit.jsx";

const SAFE = [
  { q: "Benzene should be described as", options: ["harmless and sweet-smelling", "toxic and known to cause cancer", "safe to handle with bare hands", "used as a drink additive"], a: 1, why: "Benzene is toxic and carcinogenic. Avoid breathing its vapour and avoid skin contact." },
  { q: "How should benzene reactions be shown in an ordinary classroom?", options: ["By pouring a sample into a dish", "With diagrams, models or simulations", "By heating it over a flame", "With students smelling it"], a: 1, why: "Benzene is not demonstrated in ordinary classrooms. Use diagrams, simulations or safer alternatives." },
  { q: "Which routes of exposure to benzene are dangerous?", options: ["Only drinking it", "Inhalation and skin contact", "Only touching glass", "None of these"], a: 1, why: "Benzene is volatile, so vapour is easily inhaled, and it can also pass through skin." },
  { q: "Polynuclear aromatic hydrocarbons, some of them carcinogenic, form mainly from", options: ["incomplete combustion of coal, tobacco and fuels", "photosynthesis in leaves", "dissolving salt in water", "freezing water"], a: 0, why: "When organic matter such as coal, petroleum or tobacco burns incompletely, aromatic rings join up and form harmful polycyclic compounds." },
  { q: "Hydrocarbon fuels such as petrol and kerosene should be kept", options: ["near a flame to warm them", "away from flames and sparks", "in open dishes", "next to oxidisers"], a: 1, why: "Hydrocarbon fuels are flammable. Keep them away from flames and follow lab safety rules." },
];

export const station8 = {
  id: "s8", n: 8, emoji: "💍", color: "var(--sky)",
  title: "Benzene: The Stable Ring",
  hook: "Six carbons, six shared electrons and unusual stability",
  blurb: "See why benzene is flat, equal and stable, and why it is a hazard.",
  scenes: [
    {
      id: "s8a", kind: "story", title: "Meet benzene",
      body: () => (
        <>
          <p><b>Aromatic hydrocarbons</b> contain stable conjugated ring systems. <b>Benzene, C₆H₆</b>, is the simplest and most important. Its formula looks like a very unsaturated compound, yet it behaves nothing like an alkene.</p>
          <div className="og-grid2" style={{ margin: "20px 0" }}>
            <FlipCard tone="sky" front={<><span style={{ fontSize: 44 }}>⬡</span><b style={{ fontSize: 24 }}>The structure</b><span className="hint">tap to flip</span></>}
              back={<><b style={{ fontSize: 21 }}>Planar ring, six sp² carbons</b><span>Each carbon contributes one p orbital. Sideways overlap makes a delocalised π cloud above and below the ring. All six C–C bonds are equal.</span></>} />
            <FlipCard tone="violet" front={<><span style={{ fontSize: 44 }}>🛡️</span><b style={{ fontSize: 24 }}>The stability</b><span className="hint">tap to flip</span></>}
              back={<><b style={{ fontSize: 21 }}>Electron delocalisation</b><span>Spreading six π electrons over the whole ring lowers the energy. Benzene therefore prefers <b>substitution</b>, which keeps the ring, to addition, which would destroy it.</span></>} />
          </div>
          <Callout tone="amber" title="Hückel's rule">A planar, cyclic, fully conjugated ring is <b>aromatic</b> if it has <b>(4n + 2)</b> π electrons, with n = 0, 1, 2 and so on. Benzene has 6, so n = 1.</Callout>
          <OrgFigure dir="hydrocarbons" file="hc-benzene-structure.webp" alt="Kekulé structures and the delocalised pi cloud of benzene" caption="Benzene: two Kekulé drawings, the hybrid, and the π cloud" />
        </>
      ),
    },
    {
      id: "s8b", kind: "lab", title: "What does benzene really look like?",
      body: () => (
        <>
          <p>No single drawing shows benzene correctly. Compare the two Kekulé structures with the real, delocalised picture.</p>
          <KekuleLab />
        </>
      ),
    },
    {
      id: "s8c", kind: "lab", title: "Is it aromatic?",
      body: () => (
        <>
          <p>Apply the four tests from your notes to five rings. Aromatic needs <b>all</b> of them.</p>
          <HuckelChecker />
        </>
      ),
    },
    {
      id: "s8d", kind: "lab", title: "Proof of extra stability",
      body: () => (
        <>
          <p>The strongest evidence that benzene is special comes from adding hydrogen to it.</p>
          <Stabilisation />
          <Tip mood="think">If benzene were just "cyclohexatriene" it would release 3 × 120 = 360 kJ/mol. It releases only 208, so it was already about 150 kJ/mol more stable than expected.</Tip>
        </>
      ),
    },
    {
      id: "s8e", kind: "lab", title: "Health and safety",
      body: () => (
        <>
          <p>Benzene is a useful starting material and a dangerous chemical: it is <b>toxic and known to cause cancer</b>. Some larger aromatic compounds, formed in smoke and exhaust, are carcinogenic too. Never handle benzene in an ordinary classroom: use diagrams and simulations.</p>
          <Callout tone="coral" title="Rules to remember">Avoid <b>inhaling</b> benzene vapour and avoid <b>skin contact</b>. Keep hydrocarbon fuels away from flames. Follow laboratory safety rules every time.</Callout>
          <Quick tag="Safety check" title="Safe or unsafe?" sub="Four right answers earn the XP." items={SAFE} awardKey="s8.safety" need={4} />
        </>
      ),
    },
  ],
  checks: [
    { q: "How many π electrons does benzene have?", options: ["2", "4", "6", "8"], correct: 2, explain: "Each of the six carbons gives one p electron to the delocalised π cloud: 6 = 4(1) + 2, so Hückel's rule is satisfied." },
    { q: "In benzene, the six carbon–carbon bonds are", options: ["three single and three double", "all equal, of intermediate length", "all double bonds", "all single bonds"], correct: 1, explain: "Delocalisation makes all six bonds identical, about 139 pm, between a C–C and a C=C." },
    { q: "Benzene mostly gives substitution, not addition, because it", options: ["has no π electrons", "preserves aromatic stability", "is saturated", "contains ionic bonds"], correct: 1, explain: "Substitution keeps the stable ring intact, while addition would destroy the delocalised π system." },
  ],
};
