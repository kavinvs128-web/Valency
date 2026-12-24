import { Tip, Callout, FlipCard, OrgVideo, OrgFigure } from "../../organic/Primitives.jsx";
import { InductiveChain, PushPull, ElectromericLab, ResonanceLab, HyperconjLab, EffectMatch } from "../R5Widgets.jsx";

export const station5 = {
  id: "s5", n: 5, emoji: "🏋️", color: "var(--amber)",
  title: "Pushers and Pullers",
  hook: "Why electrons are not spread evenly, and what that does to a molecule",
  blurb: "The inductive, electromeric, resonance and hyperconjugation effects.",
  scenes: [
    {
      id: "s5a", kind: "story", title: "Electrons are never shared equally",
      body: () => (
        <>
          <p>Electrons inside a molecule are not spread evenly. Some groups <b>push</b> electron density, some <b>pull</b> it. These <b>electron displacement effects</b> explain stability, acidity, basicity and why reactions go where they do.</p>
          <div className="og-gridauto" style={{ margin: "20px 0" }}>
            <FlipCard tone="amber" front={<><span style={{ fontSize: 44 }}>➡️</span><b style={{ fontSize: 24 }}>Inductive</b><small>Permanent push or pull</small><span className="hint">tap to flip</span></>}
              back={<><b style={{ fontSize: 22 }}>Sigma electrons</b><span>Permanent polarisation along a chain. Fades quickly with distance.</span></>} />
            <FlipCard tone="coral" front={<><span style={{ fontSize: 44 }}>⏱️</span><b style={{ fontSize: 24 }}>Electromeric</b><small>Temporary full shift</small><span className="hint">tap to flip</span></>}
              back={<><b style={{ fontSize: 22 }}>Pi electrons</b><span>A π pair moves completely to one atom while a reagent attacks.</span></>} />
            <FlipCard tone="sky" front={<><span style={{ fontSize: 44 }}>🌊</span><b style={{ fontSize: 24 }}>Resonance</b><small>Electrons spread out</small><span className="hint">tap to flip</span></>}
              back={<><b style={{ fontSize: 22 }}>Pi electrons and lone pairs</b><span>Delocalisation over conjugated atoms. The real molecule is a hybrid.</span></>} />
            <FlipCard tone="violet" front={<><span style={{ fontSize: 44 }}>🤝</span><b style={{ fontSize: 24 }}>Hyperconjugation</b><small>C–H bonds lend a hand</small><span className="hint">tap to flip</span></>}
              back={<><b style={{ fontSize: 22 }}>Adjacent sigma bonds</b><span>σ electrons of C–H delocalise into an empty p orbital or π system.</span></>} />
          </div>
          <div className="og-card">
            <table className="og-table"><tbody>
              <tr><td><b>Effect</b></td><td><b>Nature</b></td><td><b>Electron system</b></td></tr>
              <tr><td>Inductive</td><td>Permanent polarisation</td><td>Sigma bonds</td></tr>
              <tr><td>Electromeric</td><td>Temporary complete shift</td><td>Pi bond during reagent attack</td></tr>
              <tr><td>Resonance</td><td>Delocalisation</td><td>Pi electrons / lone pairs in conjugated systems</td></tr>
              <tr><td>Hyperconjugation</td><td>Delocalisation</td><td>Adjacent sigma bonds</td></tr>
            </tbody></table>
          </div>
          <OrgFigure dir="reactions" file="rx-electron-effects.webp" alt="The four electron displacement effects" caption="Four effects, four electron systems" />
        </>
      ),
    },
    {
      id: "s5b", kind: "lab", title: "The inductive effect",
      body: () => (
        <>
          <p>An electronegative group on the end of a chain tugs on the sigma electrons of the <b>nearest</b> bond. That bond tugs on the next, and so on, but each tug is weaker than the last.</p>
          <InductiveChain />
          <div className="og-grid2" style={{ marginTop: 18 }}>
            <Callout tone="coral" title="−I groups (withdraw)">–NO₂, –CN, –COOH, –CHO and the halogens.</Callout>
            <Callout tone="lime" title="+I groups (release)">Alkyl groups, such as –CH₃, generally show the +I effect.</Callout>
          </div>
        </>
      ),
    },
    {
      id: "s5c", kind: "lab", title: "Pushers and pullers by resonance too",
      body: () => (
        <>
          <p>Groups can also push or pull through <b>resonance</b> (the R or M effect), when they are connected to a conjugated π system. Some groups show more than one effect at the same time.</p>
          <div className="og-grid2" style={{ margin: "14px 0" }}>
            <Callout tone="lime" title="+R / +M (donate)">–OH, –OR and –NH₂ when conjugated: their lone pair flows into the π system.</Callout>
            <Callout tone="coral" title="−R / −M (withdraw)">–NO₂, –CHO, –COR and –COOH when conjugated: they pull π electrons towards themselves.</Callout>
          </div>
          <PushPull />
          <Tip>Example from the lesson: –NO₂ withdraws through sigma bonds <b>and</b> by resonance when conjugated, so it shows both −I and −R.</Tip>
        </>
      ),
    },
    {
      id: "s5d", kind: "lab", title: "The electromeric effect",
      body: () => (
        <>
          <p>Unlike the inductive effect, this one is <b>temporary</b>. It happens only to a multiple bond, only when an attacking reagent comes near, and the π pair moves <b>completely</b>.</p>
          <ElectromericLab />
          <div className="og-grid2" style={{ marginTop: 18 }}>
            <Callout tone="amber" title="+E">The π electrons shift <b>towards</b> the atom to which the attacking reagent attaches.</Callout>
            <Callout tone="sky" title="−E">The π electrons shift <b>away from</b> the atom to which the attacking reagent attaches.</Callout>
          </div>
        </>
      ),
    },
    {
      id: "s5e", kind: "lab", title: "Resonance and hyperconjugation",
      body: () => (
        <>
          <p>Two ways electrons spread out to make a molecule or an intermediate more stable. First <b>resonance</b>, then <b>hyperconjugation</b>.</p>
          <ResonanceLab />
          <HyperconjLab />
          <Callout tone="lime" title="Why it matters">Resonance and hyperconjugation both <b>stabilise</b> by spreading electrons. That is how the allyl and benzyl cations, and tertiary cations, become more stable than their neighbours.</Callout>
          <OrgFigure dir="reactions" file="rx-resonance-hyperconj.webp" alt="Resonance in the allyl cation and hyperconjugation in an alkyl cation" caption="Resonance and hyperconjugation: two ways to spread charge" />
        </>
      ),
    },
    {
      id: "s5f", kind: "lab", title: "Which effect is it?",
      body: () => (
        <>
          <p>Four names, four ideas. The key is the <b>electron system</b> involved: σ or π, permanent or temporary.</p>
          <EffectMatch />
        </>
      ),
    },
    {
      id: "s5g", kind: "watch", title: "Watch: the four electron effects",
      body: () => (
        <>
          <p>A film that animates a pull travelling down a chain, a π pair shifting under attack, a resonance hybrid forming and C–H bonds lending electrons.</p>
          <OrgVideo title="The Four Electron Effects" desc="Inductive, electromeric, resonance and hyperconjugation, shown as moving electrons." file="reactions/The Four Electron Effects.mp4" />
        </>
      ),
    },
  ],
  checks: [
    { q: "The inductive effect is", options: ["a temporary shift of π electrons", "a permanent shift of σ electrons", "delocalisation of lone pairs only", "the movement of protons"], correct: 1, explain: "The inductive effect is a permanent polarisation of σ bonds that fades quickly with distance." },
    { q: "Which group shows a −I effect?", options: ["–CH₃", "–C₂H₅", "–NO₂", "any alkyl group"], correct: 2, explain: "–NO₂ withdraws electron density. Alkyl groups show +I." },
    { q: "The electromeric effect disappears when", options: ["the reagent is removed", "the temperature rises", "the pressure falls", "light is switched on"], correct: 0, explain: "It is a temporary effect that exists only while the attacking reagent is present." },
  ],
};
