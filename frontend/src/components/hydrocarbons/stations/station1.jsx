import { Tip, Callout, FlipCard, OrgFigure } from "../../organic/Primitives.jsx";
import { FormulaFactory, HybridShapes, HybridHunter } from "../H1Widgets.jsx";
import { Quick } from "../hcKit.jsx";

const FORMULAS = [
  { big: "C₅H₁₂", a: 0, why: "n = 5, and 2n + 2 = 12. It fits CₙH₂ₙ₊₂, so it is an alkane (pentane)." },
  { big: "C₄H₈", a: 1, why: "n = 4, and 2n = 8. It fits CₙH₂ₙ, so an open-chain compound with this formula is an alkene (butene)." },
  { big: "C₃H₄", a: 2, why: "n = 3, and 2n − 2 = 4. It fits CₙH₂ₙ₋₂: an alkyne (propyne)." },
  { big: "C₆H₆", a: 3, why: "Six carbons but only six hydrogens, far fewer than an alkyne. A planar ring with delocalised π electrons: benzene, an aromatic hydrocarbon." },
  { big: "C₇H₁₆", a: 0, why: "n = 7, and 2n + 2 = 16: an alkane (heptane)." },
  { big: "C₂H₂", a: 2, why: "n = 2, and 2n − 2 = 2: ethyne, the simplest alkyne." },
  { big: "C₈H₁₆", a: 1, why: "n = 8, and 2n = 16: an open-chain alkene (octene)." },
  { big: "C₂H₆", a: 0, why: "n = 2, and 2n + 2 = 6: ethane, an alkane." },
].map((x) => ({ ...x, q: "Which family does this open-chain or ring formula fit?", options: ["Alkane", "Alkene", "Alkyne", "Aromatic (benzene-type)"] }));

export const station1 = {
  id: "s1", n: 1, emoji: "🔥", color: "var(--lime)",
  title: "Meet the Hydrocarbon Family",
  hook: "Only carbon and hydrogen, yet four huge families",
  blurb: "Classify hydrocarbons, count their hydrogens and see their three shapes.",
  scenes: [
    {
      id: "s1a", kind: "story", title: "What is a hydrocarbon?",
      body: () => (
        <>
          <p>A <b>hydrocarbon</b> contains <b>only carbon and hydrogen</b>. That is a short definition for a huge group: the gas in your kitchen, petrol, candle wax, plastics and benzene are all hydrocarbons. We sort them by the <b>type of bond between carbon atoms</b>.</p>
          <div className="og-grid2" style={{ margin: "20px 0" }}>
            <FlipCard tone="lime" front={<><span style={{ fontSize: 44 }}>🕯️</span><b style={{ fontSize: 25 }}>Alkanes</b><small>Saturated: only C–C single bonds</small><span className="hint">tap to flip</span></>}
              back={<><b style={{ fontSize: 22 }}>CₙH₂ₙ₊₂</b><span>Open chain. Example: methane CH₄. "Saturated" means the chain holds as many hydrogens as it possibly can.</span></>} />
            <FlipCard tone="sky" front={<><span style={{ fontSize: 44 }}>🌿</span><b style={{ fontSize: 25 }}>Alkenes</b><small>Unsaturated: at least one C=C</small><span className="hint">tap to flip</span></>}
              back={<><b style={{ fontSize: 22 }}>CₙH₂ₙ</b><span>One double bond in an open chain. Example: ethene C₂H₄. Fewer hydrogens, so room for addition.</span></>} />
            <FlipCard tone="coral" front={<><span style={{ fontSize: 44 }}>⚡</span><b style={{ fontSize: 25 }}>Alkynes</b><small>Unsaturated: at least one C≡C</small><span className="hint">tap to flip</span></>}
              back={<><b style={{ fontSize: 22 }}>CₙH₂ₙ₋₂</b><span>One triple bond in an open chain. Example: ethyne C₂H₂, used in welding.</span></>} />
            <FlipCard tone="violet" front={<><span style={{ fontSize: 44 }}>💍</span><b style={{ fontSize: 25 }}>Aromatics</b><small>Ring with delocalised π electrons</small><span className="hint">tap to flip</span></>}
              back={<><b style={{ fontSize: 22 }}>Benzene C₆H₆</b><span>A flat, very stable ring. It behaves quite differently from alkenes, as you will see in stations 8 and 9.</span></>} />
          </div>
          <Callout tone="amber" title="Watch the wording">The formulas CₙH₂ₙ₊₂, CₙH₂ₙ and CₙH₂ₙ₋₂ apply to <b>open-chain</b> hydrocarbons with <b>one</b> relevant multiple bond. A ring or a second double bond changes the count.</Callout>
          <OrgFigure dir="hydrocarbons" file="hc-family-tree.webp" alt="Family tree of hydrocarbons" caption="The hydrocarbon family tree: alkanes, alkenes, alkynes and aromatics" />
        </>
      ),
    },
    {
      id: "s1b", kind: "lab", title: "Formula factory",
      body: () => (
        <>
          <p>Each π bond takes away <b>two</b> hydrogens from the full, saturated chain. Move the slider and switch families to see the pattern.</p>
          <FormulaFactory />
          <Tip mood="think">A quick test: take the number of carbons n, work out 2n + 2, then ask how many hydrogens are missing. Zero missing is an alkane, two missing is an alkene (or a ring), four missing is an alkyne.</Tip>
        </>
      ),
    },
    {
      id: "s1c", kind: "lab", title: "Formula detective",
      body: () => (
        <>
          <p>Eight formulas, four families. Use n, 2n + 2 and the missing-hydrogens idea.</p>
          <Quick tag="Detective" title="Which family is it?" sub="Six right answers earn the XP." items={FORMULAS} awardKey="s1.detective" need={6} mono />
        </>
      ),
    },
    {
      id: "s1d", kind: "lab", title: "Three carbon shapes",
      body: () => (
        <>
          <p>The family a carbon belongs to follows from <b>how its orbitals mix</b>. One s and three p orbitals mix to make four <b>sp³</b> hybrids; one s and two p make three <b>sp²</b> hybrids and leave one p orbital for a π bond; one s and one p make two <b>sp</b> hybrids and leave two p orbitals.</p>
          <HybridShapes />
          <OrgFigure dir="hydrocarbons" file="hc-hybridisation.webp" alt="sp3, sp2 and sp carbon geometries" caption="Tetrahedral, trigonal planar and linear carbon" />
        </>
      ),
    },
    {
      id: "s1e", kind: "lab", title: "Hybridisation hunt",
      body: () => (
        <>
          <p>One molecule, all three hybridisations. The quick rule: <b>count the σ bonds around the carbon</b>, counting each hydrogen too.</p>
          <HybridHunter />
          <Tip>A double or triple bond counts as <b>one</b> σ bond plus π bonds. So CH₂ in a C=C still has three σ bonds, and that makes it sp².</Tip>
        </>
      ),
    },
  ],
  checks: [
    { q: "Which formula fits an open-chain alkane?", options: ["C₅H₁₀", "C₅H₁₂", "C₅H₈", "C₅H₅"], correct: 1, explain: "Alkanes follow CₙH₂ₙ₊₂. For n = 5 that is C₅H₁₂." },
    { q: "The two carbons of ethene are", options: ["sp³", "sp²", "sp", "dsp²"], correct: 1, explain: "Each carbon of C=C has three σ bonds and one π bond, so it is sp² with trigonal planar geometry." },
    { q: "Which carbon has a bond angle of 180°?", options: ["sp³ carbon in methane", "sp² carbon in ethene", "sp carbon in ethyne", "carbon in cyclohexane"], correct: 2, explain: "An sp carbon forms two σ bonds arranged in a straight line, so the angle is 180°." },
  ],
};
