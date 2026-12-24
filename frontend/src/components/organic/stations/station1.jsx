import { Tip, Callout, FlipCard, OrgFigure } from "../Primitives.jsx";
import { OrgOrNot, HandsLab, ChainGrowth, ShapeShifter, HybridTap } from "../S1Widgets.jsx";

const reasons = [
  { k: "Tetravalency", t: "4 valence electrons → 4 covalent bonds", d: "Carbon has four valence electrons, so it forms four bonds. Four 'hands' are enough to join in many directions.", tone: "lime", e: "🖐️" },
  { k: "Catenation", t: "Carbon joins carbon", d: "Strong C–C bonds let carbon form long chains, branched chains and rings that stay stable.", tone: "sky", e: "⛓️" },
  { k: "Multiple bonding", t: "Single, double, triple", d: "Carbon can share one, two or three pairs with a neighbour, giving C–C, C=C and C≡C.", tone: "amber", e: "🟰" },
  { k: "Many partners", t: "H, O, N, S and halogens", d: "Carbon forms stable bonds with these atoms too, which gives alcohols, acids, amines and more.", tone: "violet", e: "🤝" },
];

export const station1 = {
  id: "s1", n: 1, emoji: "⚛️", color: "var(--lime)",
  title: "Meet Carbon",
  hook: "Why one element can build millions of different molecules",
  blurb: "Wöhler's surprise, carbon's four hands, endless chains, and the three shapes every carbon can take.",
  scenes: [
    {
      id: "s1a", kind: "story", title: "The element behind every living thing",
      body: () => (
        <>
          <p><b>Organic chemistry</b> is the branch of chemistry that deals mainly with the <b>compounds of carbon</b>. Medicines, fuels, plastics, food and your own body are all built from it.</p>
          <div className="og-grid2" style={{ margin: "18px 0" }}>
            <FlipCard tone="coral" front={<><span style={{ fontSize: 46 }}>🧬</span><b style={{ fontSize: 25 }}>The old idea</b><small>"Organic compounds can only be made by living things, using a mysterious vital force."</small><span className="hint">tap to test it</span></>}
              back={<><b style={{ fontSize: 23 }}>Busted in 1828!</b><span>Friedrich Wöhler heated <b>ammonium cyanate</b> (a lab chemical, NH₄CNO) and got <b>urea</b>, the compound found in urine. No living body was needed.</span></>} />
            <div className="og-card" style={{ textAlign: "center" }}>
              <div className="og-eq">NH₄CNO <span className="arrow">— heat →</span> H₂N–CO–NH₂</div>
              <p style={{ margin: "10px 0 0", color: "var(--mut)", fontSize: 20 }}>ammonium cyanate (inorganic) → urea (organic). Chemistry is chemistry, whether it happens in a flask or in a body.</p>
            </div>
          </div>
          <OrgOrNot />
          <Callout tone="amber" title="Exam note">Simple compounds such as <b>CO, CO₂, carbonates and carbides</b> contain carbon but are generally treated as inorganic.</Callout>
          <OrgFigure file="or-carbon-hands.webp" alt="Carbon forms four bonds" caption="Carbon: four valence electrons, four bonds" />
          <Tip>Do not memorise lists yet. Just remember the question we answer in this whole lesson: <b>why does carbon build so many things?</b></Tip>
        </>
      ),
    },
    {
      id: "s1b", kind: "lab", title: "Carbon has four hands",
      body: () => (
        <>
          <p>The secret is <b>tetravalency</b>. Carbon has <b>four valence electrons</b>, so it forms <b>four covalent bonds</b>. Think of an atom with four hands: it will not be happy until every hand is holding something.</p>
          <HandsLab />
          <div className="og-gridauto" style={{ marginTop: 22 }}>
            {reasons.map((r) => (
              <FlipCard key={r.k} tone={r.tone}
                front={<><span style={{ fontSize: 44 }}>{r.e}</span><b style={{ fontSize: 25 }}>{r.k}</b><span className="hint">why carbon is special</span></>}
                back={<><b>{r.t}</b><span>{r.d}</span></>} />
            ))}
          </div>
        </>
      ),
    },
    {
      id: "s1c", kind: "lab", title: "Catenation: carbon joins carbon",
      body: () => (
        <>
          <p><b>Catenation</b> is the ability of an element to join its own atoms into chains and rings. Carbon does it better than any other element because the <b>C–C bond is very strong</b>.</p>
          <ChainGrowth />
          <Tip mood="wow">With only 10 carbons there are already 75 different alkane skeletons. That is the reason organic chemistry has millions of compounds.</Tip>
        </>
      ),
    },
    {
      id: "s1d", kind: "lab", title: "Three shapes of carbon",
      body: () => (
        <>
          <p>A carbon atom can bond in three different ways, and each way gives it a different shape. The way carbon mixes its orbitals is called <b>hybridisation</b>.</p>
          <ShapeShifter />
          <Callout tone="lime" title="The counting rule">Count the <b>σ bonds</b> around the carbon: <b>4 → sp³</b> (tetrahedral, 109.5°), <b>3 → sp²</b> (trigonal planar, 120°), <b>2 → sp</b> (linear, 180°). A double or triple bond still counts only <b>one</b> σ bond; the extra bonds are π bonds.</Callout>
          <OrgFigure file="or-hybrid.webp" alt="sp3, sp2 and sp carbon" caption="sp³, sp² and sp carbon at a glance" />
        </>
      ),
    },
    {
      id: "s1e", kind: "lab", title: "Your turn: name the hybridisation",
      body: () => (
        <>
          <p>Time to use the counting rule on real molecules. Remember: <b>σ bonds = neighbouring atoms + hydrogens</b>.</p>
          <HybridTap />
        </>
      ),
    },
  ],
  checks: [
    { q: "Which set of reasons best explains why there are millions of carbon compounds?", options: ["Carbon is the most abundant element on Earth", "Tetravalency, catenation and multiple bonding", "Carbon always forms ionic bonds", "Carbon atoms are radioactive"], correct: 1, explain: "Four bonds, strong C–C chains and rings, and single/double/triple bonding give carbon almost unlimited arrangements." },
    { q: "In CH₃–CH=CH₂, the hybridisation of the three carbons (left to right) is", options: ["sp², sp², sp²", "sp³, sp³, sp³", "sp³, sp², sp²", "sp³, sp, sp²"], correct: 2, explain: "CH₃ has 4 σ bonds (sp³). Each carbon of the C=C has 3 σ bonds (sp²)." },
    { q: "Which of these is generally treated as an inorganic compound?", options: ["CH₄", "C₂H₅OH", "CCl₄", "CO₂"], correct: 3, explain: "Simple oxides of carbon, carbonates and carbides are treated as inorganic." },
  ],
};
