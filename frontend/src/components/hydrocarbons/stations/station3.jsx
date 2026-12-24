import { Tip, Callout, FlipCard, OrgFigure } from "../../organic/Primitives.jsx";
import { BoilingPoints, EthaneRotor, PrepLab, CombustionBalancer } from "../H3Widgets.jsx";
import { Quick } from "../hcKit.jsx";

const PREP = [
  { q: "Which reagent and catalyst turns ethene into ethane?", options: ["H₂ with Ni or Pt", "Na in dry ether", "NaOH + CaO, heat", "conc. H₂SO₄, heat"], a: 0, why: "Hydrogenation adds H₂ across the double bond with a nickel or platinum catalyst." },
  { q: "Sodium propanoate (C₂H₅COONa) is heated with soda lime (NaOH + CaO). The alkane formed is", options: ["propane", "butane", "ethane", "methane"], a: 2, why: "Decarboxylation removes the carboxylate carbon as Na₂CO₃, so the chain loses one carbon: C₂H₅COONa → C₂H₆." },
  { q: "2 CH₃CH₂Br + 2 Na in dry ether gives mainly", options: ["ethane", "butane", "propane", "ethene"], a: 1, why: "In the Wurtz reaction two alkyl groups join: C₂H₅ + C₂H₅ = C₄H₁₀, butane." },
  { q: "Which method gives an alkane with MORE carbons than the starting material?", options: ["Hydrogenation", "Decarboxylation", "Wurtz reaction", "Reduction of an alkyl halide"], a: 2, why: "The Wurtz reaction couples two R groups, doubling the carbon count." },
  { q: "CH₃Cl + 2[H] gives", options: ["CH₄ + HCl", "C₂H₆ + 2 NaCl", "CH₃OH + HCl", "CH₂=CH₂"], a: 0, why: "Reduction of an alkyl halide replaces the halogen with hydrogen: R–X + 2[H] → R–H + HX." },
  { q: "Why is the staggered form of ethane more stable than the eclipsed form?", options: ["It has fewer C–H bonds", "It has lower torsional strain", "It has a double bond", "It is polar"], a: 1, why: "In the staggered shape the C–H bonds on the two carbons are as far apart as possible, so repulsion (torsional strain) is lowest." },
];

export const station3 = {
  id: "s3", n: 3, emoji: "🕯️", color: "var(--amber)",
  title: "Alkanes: The Saturated Chains",
  hook: "Single bonds, free rotation and fuels that burn",
  blurb: "Boiling points, ethane conformations, four preparations and a combustion equation to balance.",
  scenes: [
    {
      id: "s3a", kind: "story", title: "Meet the alkanes",
      body: () => (
        <>
          <p><b>Alkanes</b> are saturated, open-chain hydrocarbons. Every carbon is <b>sp³</b> hybridised with a roughly <b>tetrahedral</b> shape (bond angle about 109.5°). With only C–C and C–H single bonds, they are non-polar and rather unreactive. That is why their old name was <i>paraffins</i>: "little affinity".</p>
          <div className="og-grid2" style={{ margin: "20px 0" }}>
            <FlipCard tone="amber" front={<><span style={{ fontSize: 44 }}>📏</span><b style={{ fontSize: 24 }}>Physical properties</b><span className="hint">tap to flip</span></>}
              back={<><b style={{ fontSize: 21 }}>Gas → liquid → solid</b><span>Lower alkanes are gases, the middle members liquids and the higher members solids. Non-polar: insoluble in water, soluble in non-polar solvents. Boiling point rises with mass; branching lowers it.</span></>} />
            <FlipCard tone="coral" front={<><span style={{ fontSize: 44 }}>🔥</span><b style={{ fontSize: 24 }}>Chemical properties</b><span className="hint">tap to flip</span></>}
              back={<><b style={{ fontSize: 21 }}>Combustion, halogenation, cracking</b><span>They burn in excess oxygen to give CO₂ and water. With UV light and chlorine they react by free-radical substitution (next station). Heat breaks big alkanes into smaller ones.</span></>} />
          </div>
          <Callout tone="sky" title="Isomers and shapes">Chain isomerism begins at butane (C₄H₁₀): n-butane and 2-methylpropane. And because a C–C single bond can rotate, one molecule can adopt many <b>conformations</b>. Ethane's staggered shape is the most stable one.</Callout>
          <OrgFigure dir="hydrocarbons" file="hc-alkane-facts.webp" alt="Properties and reactions of alkanes" caption="Alkanes at a glance" />
        </>
      ),
    },
    {
      id: "s3b", kind: "lab", title: "Boiling point explorer",
      body: () => (
        <>
          <p>Which alkanes are gases in a cylinder, and which are liquids in a petrol tank? The answer is written in their boiling points.</p>
          <BoilingPoints />
        </>
      ),
    },
    {
      id: "s3c", kind: "lab", title: "Spin the bond",
      body: () => (
        <>
          <p>Rotation about a C–C single bond is nearly free, but not completely free. Spin the front carbon of ethane and watch the energy rise and fall.</p>
          <EthaneRotor />
          <OrgFigure dir="hydrocarbons" file="hc-ethane-conformations.webp" alt="Staggered and eclipsed ethane" caption="Staggered (low energy) and eclipsed (high energy) ethane" />
        </>
      ),
    },
    {
      id: "s3d", kind: "lab", title: "Four ways to make an alkane",
      body: () => (
        <>
          <p>There are four standard preparations in this unit. Compare what goes in and what comes out, especially the <b>number of carbons</b>.</p>
          <PrepLab />
          <Quick tag="Practice" title="Choose the method" sub="Five right answers earn the XP." items={PREP} awardKey="s3.prepq" need={5} />
        </>
      ),
    },
    {
      id: "s3e", kind: "lab", title: "Burn it: balance the equation",
      body: () => (
        <>
          <p>Combustion is why alkanes are fuels: <b>alkane + oxygen → carbon dioxide + water + heat</b>. For methane, CH₄ + 2 O₂ → CO₂ + 2 H₂O. Now try the bigger ones.</p>
          <CombustionBalancer />
          <Tip>Balance carbon first (it only appears in CO₂), then hydrogen (only in H₂O), and leave oxygen for last because it appears on both sides of the arrow.</Tip>
        </>
      ),
    },
  ],
  checks: [
    { q: "Boiling points of straight-chain alkanes", options: ["fall as the chain gets longer", "rise as the chain gets longer", "stay the same", "are highest for methane"], correct: 1, explain: "Longer chains have stronger London forces between molecules, so more energy is needed to boil them." },
    { q: "The Wurtz reaction uses", options: ["sodium in dry ether", "aqueous NaOH", "KMnO₄", "conc. H₂SO₄"], correct: 0, explain: "Two alkyl halides react with sodium metal in dry ether to form a longer alkane: 2 R–X + 2 Na → R–R + 2 NaX." },
    { q: "The most stable conformation of ethane is", options: ["eclipsed", "staggered", "planar", "linear"], correct: 1, explain: "In the staggered form the C–H bonds are farthest apart, so torsional strain is lowest." },
  ],
};
