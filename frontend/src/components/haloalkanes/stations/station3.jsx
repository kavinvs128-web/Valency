import { Tip, Callout, OrgFigure } from "../../organic/Primitives.jsx";
import { BondLab, LeavingRace, BoilingLab, LayerLab } from "../X3Widgets.jsx";

export const station3 = {
  id: "s3", n: 3, emoji: "🧲", color: "var(--amber)",
  title: "The C–X Bond",
  hook: "A tug of war for electrons",
  blurb: "Polarity, bond strength, leaving groups and physical properties.",
  scenes: [
    {
      id: "s3a", kind: "story", title: "A polar bond",
      body: () => (
        <>
          <p>Halogens pull electrons more strongly than carbon does. The shared pair sits closer to the halogen, so the carbon becomes slightly positive (<b>δ+</b>) and the halogen slightly negative (<b>δ−</b>).</p>
          <div className="hc-reaction">C<sup>δ+</sup> — X<sup>δ−</sup></div>
          <p>That δ+ carbon is a <b>target</b>. An electron-rich species, called a <b>nucleophile</b>, can attack it. Nearly everything haloalkanes do starts here.</p>
          <div className="og-grid2" style={{ margin: "18px 0" }}>
            <div className="og-card"><h3 style={{ marginBottom: 8 }}>📏 Length</h3><p>C–F &lt; C–Cl &lt; C–Br &lt; C–I. Bigger halogen, longer bond.</p></div>
            <div className="og-card"><h3 style={{ marginBottom: 8 }}>💪 Strength</h3><p>C–F &gt; C–Cl &gt; C–Br &gt; C–I. Longer bond, weaker bond.</p></div>
          </div>
          <Callout tone="amber" title="Reactivity is not only the bond">How fast a halide reacts also depends on the carbon skeleton, the solvent, the nucleophile and the conditions.</Callout>
          <OrgFigure dir="haloalkanes" file="hx-cx-bond.webp" alt="Polarity of the carbon halogen bond" caption="The carbon to halogen bond is polar" />
        </>
      ),
    },
    {
      id: "s3b", kind: "lab", title: "Stretch the bond",
      body: () => (
        <>
          <p>Swap the halogen and watch four properties move together.</p>
          <BondLab />
        </>
      ),
    },
    {
      id: "s3c", kind: "lab", title: "The leaving group race",
      body: () => (
        <>
          <p>When a nucleophile takes over, the halogen leaves as a halide ion. It is called the <b>leaving group</b>.</p>
          <LeavingRace />
          <Tip mood="think">Iodine holds on weakly, so it lets go first. Fluorine holds on very tightly, which is why alkyl fluorides are so unreactive.</Tip>
        </>
      ),
    },
    {
      id: "s3d", kind: "lab", title: "Boiling points",
      body: () => (
        <>
          <p>Lower haloalkanes are gases or volatile liquids. Their boiling points are usually higher than those of the matching hydrocarbons, because the molecules are polar and heavier.</p>
          <BoilingLab />
        </>
      ),
    },
    {
      id: "s3e", kind: "lab", title: "Float or sink?",
      body: () => (
        <>
          <p>Haloalkanes are only slightly soluble in water but dissolve well in many organic solvents. Many with heavier or several halogens are <b>denser than water</b>.</p>
          <LayerLab />
        </>
      ),
    },
  ],
  checks: [
    { q: "The C–X bond is polar mainly because", options: ["carbon is more electronegative", "the halogen is more electronegative", "of metallic bonding", "of hydrogen bonding"], correct: 1, explain: "The halogen pulls the shared electrons towards itself." },
    { q: "Which bond is the strongest?", options: ["C–I", "C–Br", "C–F", "C–Cl"], correct: 2, explain: "C–F is the shortest and strongest of the four." },
    { q: "Among isomers, more branching usually", options: ["lowers the boiling point", "raises the boiling point", "makes no difference", "makes it water soluble"], correct: 0, explain: "A rounder molecule has less surface contact, so the attractions are weaker." },
  ],
};
