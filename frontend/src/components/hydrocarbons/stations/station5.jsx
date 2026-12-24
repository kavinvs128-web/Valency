import { Tip, Callout, FlipCard, OrgFigure } from "../../organic/Primitives.jsx";
import { CisTrans, AdditionLab, TestTubes, Ozonolysis, PolymerBuilder } from "../H5Widgets.jsx";
import { Quick } from "../hcKit.jsx";

const CT = [
  { big: "CH₃–CH=CH–CH₃  (but-2-ene)", a: 0, why: "Each double-bond carbon carries two different groups (CH₃ and H), so cis and trans forms exist." },
  { big: "CH₃–CH₂–CH=CH₂  (but-1-ene)", a: 1, why: "The terminal CH₂ carbon has two identical hydrogens, so swapping them changes nothing: no cis–trans isomers." },
  { big: "CH₃–CH=CH₂  (propene)", a: 1, why: "One carbon of the double bond has two H atoms, so there is no geometrical isomerism." },
  { big: "(CH₃)₂C=CH₂  (2-methylpropene)", a: 1, why: "The carbon with two CH₃ groups, and the CH₂ carbon with two H atoms, each carry identical groups: no isomerism." },
  { big: "CH₃–CH=CH–CH₂–CH₃  (pent-2-ene)", a: 0, why: "Each carbon has two different groups (H and CH₃ on one, H and C₂H₅ on the other): cis and trans exist." },
].map((x) => ({ ...x, q: "Does this alkene show cis–trans isomerism?", options: ["Yes, it has cis and trans forms", "No, it has only one form"] }));

const PREP = [
  { q: "CH₃CH₂OH is heated with conc. H₂SO₄. The main product is", options: ["ethene", "ethane", "ethanal", "ethyne"], a: 0, why: "Dehydration: conc. H₂SO₄ removes H₂O from adjacent carbons, giving CH₂=CH₂." },
  { q: "CH₃CH₂Br is heated with alcoholic KOH. The main product is", options: ["ethanol", "ethane", "ethene", "ethyne"], a: 2, why: "Alcoholic KOH removes HBr (dehydrohalogenation): CH₃CH₂Br + KOH → CH₂=CH₂ + KBr + H₂O." },
  { q: "Same bromoethane, but with AQUEOUS KOH. The main product is", options: ["ethanol", "ethene", "ethane", "ethyne"], a: 0, why: "Aqueous KOH mostly gives substitution (OH replaces Br), so ethanol forms. The solvent decides between substitution and elimination." },
  { q: "BrCH₂–CH₂Br is warmed with zinc. The product is", options: ["ethane", "ethene", "ethanol", "ethyne"], a: 1, why: "Dehalogenation: zinc removes both Br atoms from neighbouring carbons, leaving a double bond and ZnBr₂." },
  { q: "All three alkene preparations are examples of", options: ["addition", "substitution", "elimination", "polymerisation"], a: 2, why: "In each case two groups leave from adjacent carbons and a C=C forms: elimination." },
];

const OZQ = [
  { q: "Ozonolysis of an alkene gives only ethanal (two molecules). The alkene is", options: ["but-2-ene", "propene", "but-1-ene", "ethene"], a: 0, why: "Cutting CH₃CH=CHCH₃ in the middle gives two CH₃CHO, so it is but-2-ene." },
  { q: "Ozonolysis gives methanal and propanone. The alkene is", options: ["propene", "but-1-ene", "2-methylpropene", "but-2-ene"], a: 2, why: "(CH₃)₂C=CH₂ gives (CH₃)₂C=O (propanone) and CH₂=O (methanal)." },
  { q: "Ozonolysis of CH₃CH=CH₂ gives", options: ["propane", "ethanal and methanal", "propan-2-ol", "two molecules of ethanal"], a: 1, why: "The CH₃CH= half becomes ethanal and the =CH₂ half becomes methanal." },
];

export const station5 = {
  id: "s5", n: 5, emoji: "🌿", color: "var(--teal)",
  title: "Alkenes: Where the Action Is",
  hook: "A locked double bond that loves to add things",
  blurb: "Cis–trans isomers, three preparations, addition and tests, ozonolysis and polymers.",
  scenes: [
    {
      id: "s5a", kind: "story", title: "The double bond",
      body: () => (
        <>
          <p>Alkenes have at least one C=C. Both carbons are <b>sp²</b> and <b>trigonal planar</b>. The double bond is one strong σ bond plus one weaker, exposed <b>π bond</b> above and below the plane. That π bond makes alkenes reactive, and it also <b>locks rotation</b>.</p>
          <div className="og-grid2" style={{ margin: "20px 0" }}>
            <FlipCard tone="sky" front={<><span style={{ fontSize: 44 }}>🔒</span><b style={{ fontSize: 24 }}>Restricted rotation</b><span className="hint">tap to flip</span></>}
              back={<><b style={{ fontSize: 21 }}>Geometrical isomers</b><span>If each double-bond carbon has two different groups, we get cis (same side) and trans (opposite side) forms, also called Z and E.</span></>} />
            <FlipCard tone="teal" front={<><span style={{ fontSize: 44 }}>➕</span><b style={{ fontSize: 24 }}>Addition reactions</b><span className="hint">tap to flip</span></>}
              back={<><b style={{ fontSize: 21 }}>π bond opens</b><span>Reagents add across the C=C: H₂, Br₂, HBr, H₂O. Alkenes do addition where alkanes do substitution.</span></>} />
          </div>
          <Callout tone="amber" title="The big picture">Alkane: C–C only, <b>substitution</b>. Alkene: C=C, <b>addition</b>. The place where the reactions happen is the π bond.</Callout>
          <OrgFigure dir="hydrocarbons" file="hc-alkene-reactions.webp" alt="Preparation and reactions of alkenes" caption="How alkenes are made and what they do" />
        </>
      ),
    },
    {
      id: "s5b", kind: "lab", title: "Twist test and cis–trans isomers",
      body: () => (
        <>
          <p>Why does butane have no cis and trans forms, while but-2-ene does? Try to twist each bond.</p>
          <CisTrans />
          <Quick tag="Practice" title="Does it show cis–trans isomerism?" sub="Four right answers earn the XP." items={CT} awardKey="s5.ctq" need={4} />
        </>
      ),
    },
    {
      id: "s5c", kind: "lab", title: "Making alkenes",
      body: () => (
        <>
          <p>Three routes make an alkene, and all are <b>eliminations</b>: two groups leave from neighbouring carbons.</p>
          <div className="og-card" style={{ margin: "12px 0 20px" }}>
            <table className="og-table"><tbody>
              <tr><td><b>Method</b></td><td><b>Reaction</b></td></tr>
              <tr><td>Dehydration of an alcohol</td><td className="og-mono">CH₃CH₂OH —conc. H₂SO₄, heat→ CH₂=CH₂ + H₂O</td></tr>
              <tr><td>Dehydrohalogenation</td><td className="og-mono">CH₃CH₂Br + KOH(alc) → CH₂=CH₂ + KBr + H₂O</td></tr>
              <tr><td>Dehalogenation</td><td className="og-mono">BrCH₂–CH₂Br + Zn → CH₂=CH₂ + ZnBr₂</td></tr>
            </tbody></table>
          </div>
          <Quick tag="Reagent check" title="Which conditions, which product?" sub="Four right answers earn the XP." items={PREP} awardKey="s5.prepq" need={4} />
        </>
      ),
    },
    {
      id: "s5d", kind: "lab", title: "Addition and the colour tests",
      body: () => (
        <>
          <p>Add each reagent to the double bond and see what you get. Then use the two classic <b>unsaturation tests</b>: bromine and cold dilute alkaline potassium permanganate both lose their colour when a C=C is present.</p>
          <AdditionLab />
          <TestTubes />
          <Tip mood="think">Benzene stays unchanged in both tubes. Remember that: it is the first hint that benzene is not an ordinary "alkene".</Tip>
        </>
      ),
    },
    {
      id: "s5e", kind: "lab", title: "Ozonolysis: find the double bond",
      body: () => (
        <>
          <p>Chemists once used ozonolysis to prove structures: cut the double bond, identify the pieces, and you know where it was.</p>
          <Ozonolysis />
          <Quick tag="Detective" title="Work backwards from the products" sub="All three right earns the XP." items={OZQ} awardKey="s5.ozq" need={3} />
        </>
      ),
    },
    {
      id: "s5f", kind: "lab", title: "Polymerisation",
      body: () => (
        <>
          <p>Alkenes add to <b>each other</b> as well. Thousands of monomers join, each using its double bond, to make a long saturated chain.</p>
          <PolymerBuilder />
          <OrgFigure dir="hydrocarbons" file="hc-polymers.webp" alt="Polythene, polypropene and PVC" caption="Alkene monomers and the polymers they build" />
        </>
      ),
    },
  ],
  checks: [
    { q: "The carbons of C=C in ethene are", options: ["sp³", "sp", "sp²", "unhybridised"], correct: 2, explain: "Each has three σ bonds and one π bond, so it is sp² with trigonal planar geometry." },
    { q: "Which reagent decolourises bromine solution?", options: ["Ethane", "Ethene", "Methane", "Hexane"], correct: 1, explain: "Ethene adds bromine across its C=C, using up the coloured Br₂. The alkanes do not react under these conditions." },
    { q: "Ozonolysis of propene (CH₃CH=CH₂) gives", options: ["propane", "propanol", "ethanal and methanal", "two moles of ethene"], correct: 2, explain: "The C=C is cut, and each carbon becomes C=O: CH₃CHO (ethanal) and HCHO (methanal)." },
  ],
};
