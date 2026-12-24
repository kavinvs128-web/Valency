import { Tip, Callout, FlipCard, OrgFigure } from "../../organic/Primitives.jsx";
import { RoleCaster, MechanismMovie, ArrowReader, ArrowIcon } from "../R1Widgets.jsx";

export const station1 = {
  id: "s1", n: 1, emoji: "🎬", color: "var(--lime)",
  title: "Anatomy of a Reaction",
  hook: "Meet the cast of every reaction, and learn to read the arrows",
  blurb: "Substrate, reagent, intermediate and mechanism, plus the two kinds of curved arrow.",
  scenes: [
    {
      id: "s1a", kind: "story", title: "Every reaction is a little film",
      body: () => (
        <>
          <p>An <b>organic reaction</b> turns an organic <b>substrate</b> into one or more products. A <b>reaction mechanism</b> is the step-by-step story of which bonds break and which bonds form. Think of the equation as the poster, and the mechanism as the film.</p>
          <div className="og-gridauto" style={{ margin: "20px 0" }}>
            <FlipCard tone="sky" front={<><span style={{ fontSize: 46 }}>🧫</span><b style={{ fontSize: 25 }}>Substrate</b><small>The star of the film.</small><span className="hint">tap to flip</span></>}
              back={<><b style={{ fontSize: 23 }}>The organic molecule that undergoes the reaction</b><span>Example: CH₃CH₂Br in CH₃CH₂Br + OH⁻.</span></>} />
            <FlipCard tone="amber" front={<><span style={{ fontSize: 46 }}>🧪</span><b style={{ fontSize: 25 }}>Reagent</b><small>The partner that acts on it.</small><span className="hint">tap to flip</span></>}
              back={<><b style={{ fontSize: 23 }}>The substance that reacts with the substrate</b><span>Example: OH⁻, Cl₂, H₂ or Br₂.</span></>} />
            <FlipCard tone="violet" front={<><span style={{ fontSize: 46 }}>⏳</span><b style={{ fontSize: 25 }}>Intermediate</b><small>A guest star who appears and vanishes.</small><span className="hint">tap to flip</span></>}
              back={<><b style={{ fontSize: 23 }}>A short-lived species</b><span>Formed in one step and consumed in a later step. It is not in the final equation.</span></>} />
            <FlipCard tone="coral" front={<><span style={{ fontSize: 46 }}>🗺️</span><b style={{ fontSize: 25 }}>Mechanism</b><small>The script, frame by frame.</small><span className="hint">tap to flip</span></>}
              back={<><b style={{ fontSize: 23 }}>Step-by-step description of bond breaking and bond making</b><span>Drawn with curved arrows that show electrons moving.</span></>} />
          </div>
          <h3 style={{ margin: "26px 0 12px" }}>The language of arrows</h3>
          <div className="og-grid2">
            <div className="og-card" style={{ textAlign: "center" }}>
              <div className="rx-arrowdemo"><ArrowIcon kind="full" size={140} /></div>
              <h4>Full-headed curved arrow</h4>
              <p style={{ color: "var(--mut)", margin: "6px 0 0" }}>Shows the movement of an electron <b>pair</b>.</p>
            </div>
            <div className="og-card" style={{ textAlign: "center" }}>
              <div className="rx-arrowdemo"><ArrowIcon kind="half" size={140} /></div>
              <h4>Fish-hook arrow</h4>
              <p style={{ color: "var(--mut)", margin: "6px 0 0" }}>Shows the movement of a <b>single electron</b>.</p>
            </div>
          </div>
          <Callout tone="amber" title="Exam note">Two-mark favourite: <i>define reaction mechanism, substrate and reagent.</i> Learn the three one-line definitions above.</Callout>
          <OrgFigure dir="reactions" file="rx-reaction-anatomy.webp" alt="Substrate, reagent, intermediate and product in a reaction" caption="The cast of a reaction: substrate, reagent, intermediate, product" />
          <Tip>All of organic chemistry is electrons moving. Today we learn to read where they go.</Tip>
        </>
      ),
    },
    {
      id: "s1b", kind: "lab", title: "Casting call: who plays which part?",
      body: () => (
        <>
          <p>Before you can follow a mechanism you must know who is who. In each equation below, find the <b>substrate</b>, the <b>reagent</b> and a <b>product</b>.</p>
          <RoleCaster />
          <Tip mood="think">A quick trick: the substrate is almost always the <b>organic</b> molecule that changes, and the reagent is what you add to it.</Tip>
        </>
      ),
    },
    {
      id: "s1c", kind: "lab", title: "The mechanism movie",
      body: () => (
        <>
          <p>Intermediates are the best way to understand why a mechanism is a <i>sequence</i>. Watch methane react with chlorine, one frame at a time, and see which species are alive at each moment.</p>
          <MechanismMovie />
          <Callout tone="sky" title="Notice">An intermediate is created in one step and used up in a later step. That is why it never shows up in the overall equation.</Callout>
        </>
      ),
    },
    {
      id: "s1d", kind: "lab", title: "Arrow school",
      body: () => (
        <>
          <p>Reading a mechanism starts with reading the arrows. The rule has two parts: the arrow <b>starts</b> where the electrons are (a bond or a lone pair) and <b>ends</b> where they go. The <b>shape of its head</b> tells you how many electrons move.</p>
          <ArrowReader />
          <Tip>Full head: <b>two</b> electrons. Half head: <b>one</b> electron. Say it out loud twice and it will stay with you.</Tip>
        </>
      ),
    },
  ],
  checks: [
    { q: "A reaction mechanism is best described as", options: ["the speed of a reaction", "the step-by-step description of bond breaking and bond formation", "the list of products only", "the temperature needed"], correct: 1, explain: "A mechanism describes, step by step, which bonds break and which bonds form." },
    { q: "A short-lived species formed in one step and consumed in a later step is a(n)", options: ["substrate", "reagent", "intermediate", "product"], correct: 2, explain: "That is the definition of a reaction intermediate. It does not appear in the overall equation." },
    { q: "A fish-hook arrow shows the movement of", options: ["an electron pair", "one electron", "a proton", "a whole atom"], correct: 1, explain: "Fish-hook (half-headed) arrows move a single electron. Full-headed arrows move an electron pair." },
  ],
};
