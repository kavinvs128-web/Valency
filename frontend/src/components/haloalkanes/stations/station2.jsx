import { Tip, Callout, OrgFigure } from "../../organic/Primitives.jsx";
import { Quick } from "../../hydrocarbons/hcKit.jsx";
import { NameMachine, OrthoMetaPara } from "../X2Widgets.jsx";
import { Mol } from "../hxKit.jsx";
import { chainMol, ringMol } from "../hxLogic.js";

const card = (mol, options, a, why) => ({ visual: () => <Mol mol={mol} maxW={320} label="molecule to name" />, q: "Choose the IUPAC name.", options, a, why });
const NAMES = [
  card(chainMol(2, { 1: ["Cl"] }), ["chloromethane", "chloroethane", "1,2-dichloroethane", "chloroethene"], 1, "Two carbons (eth) with one chlorine."),
  card(chainMol(3, { 1: ["Cl"] }), ["1-chloropropane", "2-chlorobutane", "2-chloropropane", "3-chloropropane"], 2, "Chlorine is on the middle carbon of propane."),
  card(chainMol(4, { 1: ["Br"] }), ["3-bromobutane", "2-bromobutane", "1-bromobutane", "2-bromopropane"], 1, "Number from the end nearer to Br: position 2, not 3."),
  card(chainMol(2, { 0: ["Cl"], 1: ["Cl"] }), ["1,1-dichloroethane", "1,2-dichloroethane", "dichloromethane", "1,2-dichloroethene"], 1, "One chlorine on each carbon."),
  card(chainMol(3, { 1: ["Br", "CH₃"] }), ["2-bromobutane", "1-bromo-2-methylpropane", "2-bromo-2-methylpropane", "3-bromo-3-methylpropane"], 2, "Longest chain is propane; Br and a methyl are both on carbon 2."),
  card(ringMol({ 1: "Cl", 2: "Cl" }), ["1,4-dichlorobenzene", "1,3-dichlorobenzene", "chlorobenzene", "1,2-dichlorobenzene"], 3, "Neighbouring ring positions: 1,2, the ortho isomer."),
];

export const station2 = {
  id: "s2", n: 2, emoji: "🏷️", color: "var(--sky)",
  title: "Name That Halide",
  hook: "Halogens are prefixes, numbers say where",
  blurb: "Build molecules and watch the IUPAC name write itself.",
  scenes: [
    {
      id: "s2a", kind: "story", title: "Four naming rules",
      body: () => (
        <>
          <p>A halogen never changes the end of the name. It is added as a <b>prefix</b>: <b>fluoro-, chloro-, bromo-, iodo-</b>.</p>
          <div className="hc-steps" style={{ margin: "18px 0" }}>
            {[["Longest chain", "Pick the longest carbon chain. It gives the parent name: propane, butane and so on."], ["Lowest numbers", "Number the chain from the end that gives the groups the smallest locants."], ["Alphabetical order", "List the prefixes alphabetically: bromo before chloro before fluoro before iodo before methyl."], ["Count repeats", "Use di, tri or tetra for repeated groups. These counting words do not affect alphabetical order."]].map(([h, t], i) => (
              <div className="hc-step" key={h}><span>{i + 1}</span><div><b>{h}</b><p>{t}</p></div></div>
            ))}
          </div>
          <Callout tone="sky" title="Examples from your lesson">CH₃CH₂Cl is chloroethane. CH₃CHClCH₃ is 2-chloropropane. ClCH₂CH₂Cl is 1,2-dichloroethane. C₆H₅Cl is chlorobenzene.</Callout>
          <OrgFigure dir="haloalkanes" file="hx-naming.webp" alt="IUPAC naming of haloalkanes" caption="Chain, numbers, then prefixes in alphabetical order" />
        </>
      ),
    },
    {
      id: "s2b", kind: "lab", title: "The naming machine",
      body: () => (
        <>
          <p>Build your own molecule. The name updates as you add each group.</p>
          <NameMachine />
          <Tip mood="wow">Try putting one Br on carbon 3 of butane. The name says 2-bromobutane, because numbering from the other end gives a smaller number.</Tip>
        </>
      ),
    },
    {
      id: "s2c", kind: "lab", title: "Ring positions",
      body: () => (
        <>
          <p>On a benzene ring with two groups, the three arrangements have their own short names: <b>ortho</b>, <b>meta</b> and <b>para</b>.</p>
          <OrthoMetaPara />
        </>
      ),
    },
    {
      id: "s2d", kind: "lab", title: "Name it yourself",
      body: () => (
        <>
          <p>Six molecules. Check the chain first, then the numbers.</p>
          <Quick tag="Naming" title="What is its name?" sub="Five right answers earn the XP." items={NAMES} awardKey="s2.names" need={5} />
        </>
      ),
    },
  ],
  checks: [
    { q: "The IUPAC name of CH₃CHBrCH₂CH₃ is", options: ["3-bromobutane", "1-bromobutane", "2-bromobutane", "2-bromopropane"], correct: 2, explain: "Four carbons, and numbering from the nearer end puts Br on carbon 2." },
    { q: "Which prefix comes first in a name?", options: ["chloro", "bromo", "iodo", "methyl"], correct: 1, explain: "Alphabetical order: bromo comes before chloro, iodo and methyl." },
    { q: "1,4-dichlorobenzene is the", options: ["para isomer", "ortho isomer", "meta isomer", "geminal isomer"], correct: 0, explain: "Positions 1 and 4 are opposite each other: para." },
  ],
};
