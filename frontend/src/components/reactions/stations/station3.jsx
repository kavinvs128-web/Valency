import { Tip, Callout, FlipCard, OrgVideo, OrgFigure } from "../../organic/Primitives.jsx";
import { IntermediateBuilder, StabilityLadder, SpeciesSort } from "../R3Widgets.jsx";

export const station3 = {
  id: "s3", n: 3, emoji: "🧬", color: "var(--violet)",
  title: "Meet the Intermediates",
  hook: "Free radicals, carbocations and carbanions: three short-lived carbon characters",
  blurb: "What they are, how they form and which are most stable.",
  scenes: [
    {
      id: "s3a", kind: "story", title: "Three guests who never stay long",
      body: () => (
        <>
          <p>When a bond breaks, carbon can be left in an unusual state. These <b>reactive intermediates</b> live for a tiny fraction of a second, but they decide what the reaction does next.</p>
          <div className="og-gridauto" style={{ margin: "20px 0" }}>
            <FlipCard tone="amber" front={<><span style={{ fontSize: 46 }}>🙋</span><b style={{ fontSize: 25 }}>Free radical</b><small>"I have one electron and I want a partner."</small><span className="hint">tap to flip</span></>}
              back={<><b style={{ fontSize: 23 }}>Contains an unpaired electron</b><span>Neutral. Formed by homolysis. Examples: Cl• and CH₃•.</span></>} />
            <FlipCard tone="coral" front={<><span style={{ fontSize: 46 }}>🥺</span><b style={{ fontSize: 25 }}>Carbocation</b><small>"I am missing electrons. Give me a pair!"</small><span className="hint">tap to flip</span></>}
              back={<><b style={{ fontSize: 23 }}>Carbon carries a positive charge</b><span>Three σ bonds and a vacant p orbital: R₃C⁺. Electron-deficient.</span></>} />
            <FlipCard tone="sky" front={<><span style={{ fontSize: 46 }}>🎁</span><b style={{ fontSize: 25 }}>Carbanion</b><small>"I have an extra pair to share."</small><span className="hint">tap to flip</span></>}
              back={<><b style={{ fontSize: 23 }}>Carbon carries a negative charge and a lone pair</b><span>R₃C⁻. Acts as an electron-pair donor, or a base.</span></>} />
          </div>
          <div className="og-card">
            <table className="og-table"><tbody>
              <tr><td><b>Intermediate</b></td><td><b>Key feature</b></td><td><b>Behaviour</b></td></tr>
              <tr><td>Free radical</td><td>Unpaired electron; neutral</td><td>Radical reactions</td></tr>
              <tr><td>Carbocation</td><td>Positive carbon; electron deficient</td><td>Electron-pair acceptor character</td></tr>
              <tr><td>Carbanion</td><td>Negative carbon; lone pair</td><td>Electron-pair donor / base</td></tr>
            </tbody></table>
          </div>
          <OrgFigure dir="reactions" file="rx-intermediates.webp" alt="Free radical, carbocation and carbanion compared" caption="Three reactive intermediates, side by side" />
        </>
      ),
    },
    {
      id: "s3b", kind: "lab", title: "One carbon, three personalities",
      body: () => (
        <>
          <p>All three below are a carbon with three hydrogens. The only difference is the <b>last electron or two</b>. Switch between them and watch the p orbital.</p>
          <IntermediateBuilder />
        </>
      ),
    },
    {
      id: "s3c", kind: "lab", title: "Climb the stability ladder",
      body: () => (
        <>
          <p>Some intermediates last longer than others. For <b>simple alkyl</b> species the order depends on how many alkyl groups surround the charged carbon. Build each ladder yourself.</p>
          <StabilityLadder />
          <div className="og-grid2" style={{ marginTop: 18 }}>
            <Callout tone="lime" title="Cations and radicals">tertiary &gt; secondary &gt; primary &gt; methyl. Alkyl groups help: they push electrons (+I) and share C–H electrons (hyperconjugation).</Callout>
            <Callout tone="sky" title="Carbanions">methyl &gt; primary &gt; secondary &gt; tertiary. The order flips, because alkyl groups add electrons to a carbon that already has too many.</Callout>
          </div>
          <Callout tone="amber" title="Resonance bonus">Allylic and benzylic carbocations (and carbanions) are extra stable because resonance spreads the charge. Apply the trends only to the stated class of intermediate.</Callout>
          <OrgFigure dir="reactions" file="rx-stability-order.webp" alt="Stability order of carbocations, radicals and carbanions" caption="Stability orders: note that carbanions go the other way" />
        </>
      ),
    },
    {
      id: "s3d", kind: "lab", title: "Sort the species",
      body: () => (
        <>
          <p>Look for the clue on each species: a <b>dot</b>, a <b>plus</b> or a <b>minus</b>. File each one correctly.</p>
          <SpeciesSort />
          <Tip>A dot beside an atom is not a charge. It marks a single electron, so it is a radical.</Tip>
        </>
      ),
    },
    {
      id: "s3e", kind: "watch", title: "Watch: bond fission and reactive intermediates",
      body: () => (
        <>
          <p>This film shows homolysis and heterolysis with electron-dot animations, then introduces radicals, carbocations and carbanions and their stability orders.</p>
          <OrgVideo title="Bond Fission and Reactive Intermediates" desc="Fish-hook and full-headed arrows, then radicals, carbocations and carbanions with their stability orders." file="reactions/Bond Fission and Reactive Intermediates.mp4" />
        </>
      ),
    },
  ],
  checks: [
    { q: "A carbocation carbon has", options: ["a lone pair and three bonds", "three bonds and an empty p orbital", "four bonds", "one unpaired electron"], correct: 1, explain: "A carbocation has three σ bonds and a vacant p orbital, so it is electron-deficient." },
    { q: "Which is the most stable simple alkyl carbocation?", options: ["CH₃⁺", "CH₃CH₂⁺", "(CH₃)₂CH⁺", "(CH₃)₃C⁺"], correct: 3, explain: "Tertiary carbocations have the most alkyl groups to release electrons and share C–H electrons." },
    { q: "Among simple alkyl carbanions, the most stable is", options: ["tertiary", "secondary", "primary", "methyl"], correct: 3, explain: "For carbanions the order is reversed: methyl > primary > secondary > tertiary." },
  ],
};
