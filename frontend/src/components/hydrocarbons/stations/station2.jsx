import { Tip, Callout, OrgFigure } from "../../organic/Primitives.jsx";
import { NameBuilder, NumberingRound, NamingRound, IsomerCards } from "../H2Widgets.jsx";
import { ChainDraw } from "../hcKit.jsx";

const STEPS = [
  ["1", "Longest chain", "Choose the longest carbon chain that contains the principal multiple bond, if there is one."],
  ["2", "Number it", "Number from the end that gives the multiple bond the lowest number, then the substituents."],
  ["3", "Name the branches", "Name each side chain. Use di-, tri- and tetra- for repeated ones."],
  ["4", "Choose the ending", "-ane for alkanes, -ene for alkenes, -yne for alkynes."],
  ["5", "Write the locant", "Put the position of the double or triple bond before the ending: but-2-yne."],
];

const EXAMPLES = [
  { name: "propane", f: "CH₃–CH₂–CH₃", n: 3, o: [1, 1], b: [] },
  { name: "prop-1-ene (propene)", f: "CH₃–CH=CH₂", n: 3, o: [1, 2], b: [] },
  { name: "but-2-yne", f: "CH₃–C≡C–CH₃", n: 4, o: [1, 3, 1], b: [] },
  { name: "2-methylpropane", f: "CH₃–CH(CH₃)–CH₃", n: 3, o: [1, 1], b: [2] },
];

export const station2 = {
  id: "s2", n: 2, emoji: "🏷️", color: "var(--sky)",
  title: "Name It Right",
  hook: "Five quick steps turn any chain into a name",
  blurb: "Build names, pick the numbering end and name molecules from their drawings.",
  scenes: [
    {
      id: "s2a", kind: "story", title: "The quick method",
      body: () => (
        <>
          <p>An IUPAC name is a small recipe: <b>root</b> (how many carbons) + <b>ending</b> (the family) + <b>locants</b> (where things are). Follow five steps, in order, and you can name almost anything in this unit.</p>
          <div className="hc-steps">
            {STEPS.map(([k, t, d]) => <div className="hc-step" key={k}><span>{k}</span><div><b>{t}</b><p>{d}</p></div></div>)}
          </div>
          <div className="og-card" style={{ marginTop: 22 }}>
            <table className="og-table"><tbody>
              <tr><td><b>Carbons</b></td><td>1 meth</td><td>2 eth</td><td>3 prop</td><td>4 but</td><td>5 pent</td><td>6 hex</td></tr>
              <tr><td><b>Ending</b></td><td colSpan="2">alkane <b>-ane</b></td><td colSpan="2">alkene <b>-ene</b></td><td colSpan="2">alkyne <b>-yne</b></td></tr>
            </tbody></table>
          </div>
          <h3 style={{ margin: "26px 0 12px" }}>Four examples from the textbook</h3>
          <div className="og-grid2">
            {EXAMPLES.map((e) => (
              <div className="og-card hc-excard" key={e.name}>
                <ChainDraw n={e.n} orders={e.o} branches={e.b} />
                <b>{e.name}</b>
                <span className="og-mono">{e.f}</span>
              </div>
            ))}
          </div>
          <Callout tone="sky" title="Rings and benzene">Rings use the prefix <b>cyclo-</b>: cyclohexane. Benzene derivatives often keep common names such as <b>toluene</b>, but the systematic name is methylbenzene.</Callout>
          <OrgFigure dir="hydrocarbons" file="hc-naming-steps.webp" alt="The five steps for naming hydrocarbons" caption="Root, ending and locant: the naming recipe" />
        </>
      ),
    },
    {
      id: "s2b", kind: "lab", title: "Name builder",
      body: () => (
        <>
          <p>Build a chain with the sliders and watch the name, the condensed formula and the molecular formula change together.</p>
          <NameBuilder />
          <Tip mood="think">Notice how the numbering end can flip when you move the multiple bond. The <b>multiple bond gets the lowest number</b>, and only then do branches count.</Tip>
        </>
      ),
    },
    {
      id: "s2c", kind: "lab", title: "Which end do we count from?",
      body: () => (
        <>
          <p>Most naming mistakes come from counting from the wrong end. Decide for each chain.</p>
          <NumberingRound />
        </>
      ),
    },
    {
      id: "s2d", kind: "lab", title: "Name the molecule",
      body: () => (
        <>
          <p>Read each drawing, find the longest chain, number it correctly and pick the name. The wrong options are the classic slips: wrong end, wrong ending, wrong chain length.</p>
          <NamingRound />
        </>
      ),
    },
    {
      id: "s2e", kind: "lab", title: "Isomer gallery",
      body: () => (
        <>
          <p>Chain isomers share a formula but have different carbon skeletons. They need different names, and they behave a little differently too.</p>
          <IsomerCards />
        </>
      ),
    },
  ],
  checks: [
    { q: "What is the name of CH₃–CH=CH₂?", options: ["propane", "prop-1-ene", "prop-2-ene", "propyne"], correct: 1, explain: "Three carbons (prop), one double bond (ene), numbered from the end that gives the double bond locant 1: prop-1-ene, also called propene." },
    { q: "Which name is correct for CH₃–C≡C–CH₃?", options: ["but-1-yne", "but-2-ene", "but-2-yne", "butane"], correct: 2, explain: "The triple bond sits between carbons 2 and 3 whichever end you count from, so it is but-2-yne." },
    { q: "The IUPAC name of CH₃–CH(CH₃)–CH₃ is", options: ["butane", "2-methylpropane", "1-methylpropane", "isopropane"], correct: 1, explain: "The longest chain has three carbons (propane) with a methyl group on carbon 2: 2-methylpropane." },
  ],
};
