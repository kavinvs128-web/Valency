import { Tip, Callout, FlipCard, OrgVideo, OrgFigure } from "../../organic/Primitives.jsx";
import { PatternPlayer, ReactionCourt, OxRedLadder, HydrideShift } from "../R6Widgets.jsx";

export const station6 = {
  id: "s6", n: 6, emoji: "🔀", color: "var(--teal)",
  title: "Six Kinds of Reactions",
  hook: "Substitution, addition, elimination, rearrangement, oxidation and reduction",
  blurb: "Spot the pattern in any equation and name the reaction type.",
  scenes: [
    {
      id: "s6a", kind: "story", title: "Six patterns cover almost everything",
      body: () => (
        <>
          <p>Hundreds of reactions, but only a few <b>patterns</b>. For any equation, ask: <i>what happened to the pieces?</i></p>
          <div className="og-gridauto" style={{ margin: "20px 0" }}>
            <FlipCard tone="sky" front={<><span style={{ fontSize: 44 }}>🔁</span><b style={{ fontSize: 24 }}>Substitution</b><small>Swap one piece for another</small><span className="hint">tap to flip</span></>}
              back={<><b style={{ fontSize: 21 }}>CH₄ + Cl₂ —UV→ CH₃Cl + HCl</b><span>An atom or group is replaced by another. This one is free-radical chlorination; further substitution may occur.</span></>} />
            <FlipCard tone="lime" front={<><span style={{ fontSize: 44 }}>➕</span><b style={{ fontSize: 24 }}>Addition</b><small>Pieces add across C=C or C≡C</small><span className="hint">tap to flip</span></>}
              back={<><b style={{ fontSize: 21 }}>CH₂=CH₂ + Br₂ → BrCH₂–CH₂Br</b><span>Also CH₂=CH₂ + H₂ —Ni→ CH₃–CH₃. The multiple bond is used up.</span></>} />
            <FlipCard tone="coral" front={<><span style={{ fontSize: 44 }}>➖</span><b style={{ fontSize: 24 }}>Elimination</b><small>Pieces leave, a double bond forms</small><span className="hint">tap to flip</span></>}
              back={<><b style={{ fontSize: 21 }}>CH₃CH₂OH → CH₂=CH₂ + H₂O</b><span>Conc. H₂SO₄ and heat remove water from adjacent atoms.</span></>} />
            <FlipCard tone="violet" front={<><span style={{ fontSize: 44 }}>🔀</span><b style={{ fontSize: 24 }}>Rearrangement</b><small>A piece moves inside the molecule</small><span className="hint">tap to flip</span></>}
              back={<><b style={{ fontSize: 21 }}>Hydride or alkyl shift</b><span>Carbocations may shift to form a more stable carbocation.</span></>} />
            <FlipCard tone="amber" front={<><span style={{ fontSize: 44 }}>🔺</span><b style={{ fontSize: 24 }}>Oxidation</b><small>More C–O or fewer C–H</small><span className="hint">tap to flip</span></>}
              back={<><b style={{ fontSize: 21 }}>CH₃CH₂OH → CH₃CHO → CH₃COOH</b><span>Oxidation commonly increases C–O bonds or decreases C–H bonds.</span></>} />
            <FlipCard tone="sky" front={<><span style={{ fontSize: 44 }}>🔻</span><b style={{ fontSize: 24 }}>Reduction</b><small>More C–H or fewer C–O</small><span className="hint">tap to flip</span></>}
              back={<><b style={{ fontSize: 21 }}>CH₂=CH₂ + H₂ → CH₃–CH₃</b><span>Reduction commonly increases C–H bonds or decreases C–O bonds.</span></>} />
          </div>
          <div className="og-card">
            <table className="og-table"><tbody>
              <tr><td><b>Type</b></td><td><b>Main change</b></td></tr>
              <tr><td>Substitution</td><td>Replacement of an atom or group</td></tr>
              <tr><td>Addition</td><td>Addition across a multiple bond</td></tr>
              <tr><td>Elimination</td><td>Removal of groups; multiple bond often forms</td></tr>
              <tr><td>Rearrangement</td><td>Internal migration / connectivity changes</td></tr>
              <tr><td>Oxidation</td><td>More C–O or fewer C–H bonds</td></tr>
              <tr><td>Reduction</td><td>More C–H or fewer C–O bonds</td></tr>
            </tbody></table>
          </div>
          <OrgFigure dir="reactions" file="rx-reaction-types.webp" alt="Six types of organic reaction" caption="Six reaction types and the pattern of each" />
        </>
      ),
    },
    {
      id: "s6b", kind: "lab", title: "See how the pieces move",
      body: () => (
        <>
          <p>Each type has a signature movement. Watch the four that move pieces around, then notice what stays the same in each.</p>
          <PatternPlayer />
        </>
      ),
    },
    {
      id: "s6c", kind: "lab", title: "Reaction court",
      body: () => (
        <>
          <p>Nine equations stand trial. For each, name the type. Some belong to more than one category, and the court will tell you when that happens.</p>
          <ReactionCourt />
          <Tip mood="think">Start with the bonds: did a C=C appear (elimination) or disappear (addition)? Did a group swap places (substitution)? Did oxygen or hydrogen change on carbon (oxidation or reduction)?</Tip>
        </>
      ),
    },
    {
      id: "s6d", kind: "lab", title: "Oxidation and reduction in carbon chemistry",
      body: () => (
        <>
          <p>In organic chemistry we often judge oxidation and reduction by counting bonds on carbon, not by tracking electrons. Climb the ladder from alcohol to acid and watch the counts.</p>
          <OxRedLadder />
          <Callout tone="amber" title="Rule of thumb">Oxidation: <b>more C–O</b>, or <b>fewer C–H</b>. Reduction: <b>more C–H</b>, or <b>fewer C–O</b>.</Callout>
          <OrgFigure dir="reactions" file="rx-ox-red.webp" alt="The oxidation ladder from ethanol to ethanoic acid" caption="Up the ladder by oxidation, down by reduction" />
        </>
      ),
    },
    {
      id: "s6e", kind: "lab", title: "Rearrangement: a carbocation on the move",
      body: () => (
        <>
          <p>A carbocation that starts in an unstable place can fix itself. A hydride (H with its bonding pair) slides to the neighbouring carbon, and the positive charge ends up somewhere more stable.</p>
          <HydrideShift />
        </>
      ),
    },
    {
      id: "s6f", kind: "watch", title: "Watch: six types of organic reactions",
      body: () => (
        <>
          <p>The film runs through all six patterns with moving atoms, then finishes with oxidation and reduction as bond counts.</p>
          <OrgVideo title="Six Types of Organic Reactions" desc="Substitution, addition, elimination, rearrangement, oxidation and reduction, each shown as pieces moving." file="reactions/Six Types of Organic Reactions.mp4" />
        </>
      ),
    },
  ],
  checks: [
    { q: "CH₃CH₂OH —conc. H₂SO₄, heat→ CH₂=CH₂ + H₂O is a(n)", options: ["substitution", "addition", "elimination", "oxidation"], correct: 2, explain: "Water is removed from adjacent carbons and a double bond forms: elimination." },
    { q: "Oxidation of an organic compound commonly", options: ["increases C–O bonds or decreases C–H bonds", "decreases C–O bonds only", "increases C–H bonds", "adds only hydrogen"], correct: 0, explain: "More C–O bonds or fewer C–H bonds on carbon means oxidation." },
    { q: "CH₃CH₂Br + OH⁻ → CH₃CH₂OH + Br⁻ is a(n)", options: ["addition", "elimination", "substitution", "rearrangement"], correct: 2, explain: "OH⁻ replaces Br: a substitution reaction." },
  ],
};
