import { Tip, Callout, FlipCard, OrgFigure } from "../../organic/Primitives.jsx";
import { Quick } from "../../hydrocarbons/hcKit.jsx";
import { SwapLab, DegreeLab, DihalideLab } from "../X1Widgets.jsx";
import { Mol } from "../hxKit.jsx";
import { chainMol, ringMol } from "../hxLogic.js";

const OPTS = ["Primary", "Secondary", "Tertiary", "Aryl", "Vinylic", "Allylic", "Benzylic"];
const card = (mol, a, why, options) => ({ visual: () => <Mol mol={mol} maxW={260} label="mystery halide" />, q: "What kind of halide is this?", a: options.indexOf(OPTS[a]), options, why });

const SORT = [
  card(chainMol(3, { 0: ["Cl"] }), 0, "The carbon holding Cl is joined to only one other carbon.", ["Primary", "Secondary", "Tertiary", "Aryl"]),
  card(chainMol(4, { 1: ["Br"] }), 1, "The carbon holding Br is joined to two other carbons.", ["Primary", "Secondary", "Tertiary", "Vinylic"]),
  card(chainMol(3, { 1: ["Cl", "CH₃"] }), 2, "The carbon holding Cl is joined to three carbons.", ["Primary", "Secondary", "Tertiary", "Allylic"]),
  card(ringMol({ 1: "Br" }), 3, "Br is joined directly to the aromatic ring: an aryl halide (haloarene).", ["Secondary", "Aryl", "Benzylic", "Vinylic"]),
  card(chainMol(2, { 1: ["Cl"] }, [2]), 4, "Cl sits directly on a double-bond carbon: vinylic.", ["Allylic", "Primary", "Vinylic", "Aryl"]),
  card(chainMol(3, { 2: ["Br"] }, [2, 1]), 5, "Br is on the carbon next to a C=C double bond: allylic.", ["Vinylic", "Allylic", "Benzylic", "Secondary"]),
  card(ringMol({ 1: "CH₂Cl" }), 6, "Cl is on a carbon next to the benzene ring, not on the ring itself: benzylic.", ["Aryl", "Allylic", "Benzylic", "Tertiary"]),
];

export const station1 = {
  id: "s1", n: 1, emoji: "🧪", color: "var(--lime)",
  title: "Meet the Halo Compounds",
  hook: "Swap one hydrogen for a halogen and everything changes",
  blurb: "Classify halides by the carbon that holds the halogen.",
  scenes: [
    {
      id: "s1a", kind: "story", title: "What is a halo compound?",
      body: () => (
        <>
          <p>Take a hydrocarbon and replace one or more hydrogen atoms with <b>F, Cl, Br or I</b>. You now have a <b>halo compound</b>. They are all around us: solvents, anaesthetics, antiseptics, refrigerants, plastics and many medicines.</p>
          <div className="og-grid2" style={{ margin: "20px 0" }}>
            <FlipCard tone="lime" front={<><span style={{ fontSize: 44 }}>🔗</span><b style={{ fontSize: 25 }}>Haloalkanes</b><small>R–X</small><span className="hint">tap to flip</span></>}
              back={<><b style={{ fontSize: 22 }}>sp³ carbon</b><span>The halogen is joined to an sp³ carbon of an alkyl group. Example: chloroethane CH₃CH₂Cl.</span></>} />
            <FlipCard tone="amber" front={<><span style={{ fontSize: 44 }}>💍</span><b style={{ fontSize: 25 }}>Haloarenes</b><small>Ar–X</small><span className="hint">tap to flip</span></>}
              back={<><b style={{ fontSize: 22 }}>Ring carbon</b><span>The halogen is joined directly to an aromatic ring. Example: chlorobenzene C₆H₅Cl.</span></>} />
            <FlipCard tone="sky" front={<><span style={{ fontSize: 44 }}>🚪</span><b style={{ fontSize: 25 }}>Allylic and benzylic</b><small>next door</small><span className="hint">tap to flip</span></>}
              back={<><b style={{ fontSize: 22 }}>One carbon away</b><span>X is on the carbon next to a C=C (allylic) or next to a benzene ring (benzylic).</span></>} />
            <FlipCard tone="coral" front={<><span style={{ fontSize: 44 }}>⚡</span><b style={{ fontSize: 25 }}>Vinylic</b><small>right on the double bond</small><span className="hint">tap to flip</span></>}
              back={<><b style={{ fontSize: 22 }}>sp² carbon</b><span>X is directly on a double-bond carbon. Example: chloroethene CH₂=CHCl, the monomer of PVC.</span></>} />
          </div>
          <Callout tone="amber" title="One or many">A <b>monohalo</b> compound has one halogen. A <b>polyhalo</b> compound has two or more.</Callout>
          <OrgFigure dir="haloalkanes" file="hx-family.webp" alt="Family tree of halo compounds" caption="The halo compound family: haloalkanes, haloarenes and their relatives" />
        </>
      ),
    },
    {
      id: "s1b", kind: "lab", title: "Swap a hydrogen",
      body: () => (
        <>
          <p>This is the whole idea of the unit in one move. Pick a hydrocarbon and pop a halogen in.</p>
          <SwapLab />
        </>
      ),
    },
    {
      id: "s1c", kind: "lab", title: "Primary, secondary, tertiary",
      body: () => (
        <>
          <p>Haloalkanes are sorted by the carbon that holds the halogen. Count <b>how many other carbons</b> that carbon is joined to: one is <b>primary</b>, two is <b>secondary</b>, three is <b>tertiary</b>.</p>
          <DegreeLab />
          <Tip mood="think">Remember this well. In stations 5 and 6 this one number decides <b>how</b> the molecule reacts.</Tip>
        </>
      ),
    },
    {
      id: "s1d", kind: "lab", title: "Geminal or vicinal?",
      body: () => (
        <>
          <p>With two halogens, their positions get special names. <b>Geminal</b> means twins on one carbon. <b>Vicinal</b> means neighbours.</p>
          <DihalideLab />
        </>
      ),
    },
    {
      id: "s1e", kind: "lab", title: "Halide detective",
      body: () => (
        <>
          <p>Seven mystery molecules. First find the halogen, then look at the carbon that holds it and at its neighbours.</p>
          <Quick tag="Detective" title="Name the kind" sub="Five right answers earn the XP." items={SORT} awardKey="s1.detective" need={5} />
        </>
      ),
    },
  ],
  checks: [
    { q: "In a haloarene the halogen is joined to", options: ["an sp³ carbon", "a carbon of an aromatic ring", "an oxygen atom", "a triple-bond carbon"], correct: 1, explain: "Ar–X means the halogen is bonded directly to an aromatic ring carbon." },
    { q: "CH₃CHClCH₃ is a", options: ["primary halide", "tertiary halide", "secondary halide", "vinylic halide"], correct: 2, explain: "The carbon holding Cl is joined to two other carbons." },
    { q: "Two halogens on neighbouring carbons make a", options: ["vicinal dihalide", "geminal dihalide", "allylic halide", "haloarene"], correct: 0, explain: "Vicinal means adjacent carbons; geminal means the same carbon." },
  ],
};
