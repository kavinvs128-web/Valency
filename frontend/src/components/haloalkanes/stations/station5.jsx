import { Tip, Callout, OrgFigure } from "../../organic/Primitives.jsx";
import { SN2Player, RateLab, CrowdLab } from "../X5Widgets.jsx";

export const station5 = {
  id: "s5", n: 5, emoji: "🎯", color: "var(--coral)",
  title: "SN2: The Backside Attack",
  hook: "One step, and the molecule turns inside out",
  blurb: "Drive the mechanism, test the rate law and feel the crowding.",
  scenes: [
    {
      id: "s5a", kind: "story", title: "Nucleophilic substitution",
      body: () => (
        <>
          <p>A <b>nucleophile</b> (Nu⁻) is electron-rich. It attacks the δ+ carbon and pushes the halide out.</p>
          <div className="hc-reaction">R–X + Nu⁻ → R–Nu + X⁻</div>
          <div className="og-grid2" style={{ margin: "18px 0" }}>
            <div className="og-card"><h3 style={{ marginBottom: 8 }}>OH⁻ makes an alcohol</h3><p className="og-mono">CH₃Br + OH⁻ → CH₃OH + Br⁻</p></div>
            <div className="og-card"><h3 style={{ marginBottom: 8 }}>CN⁻ makes a nitrile</h3><p className="og-mono">C₂H₅Br + CN⁻ → C₂H₅CN + Br⁻</p></div>
          </div>
          <p>It can happen in two different ways. The first is <b>SN2</b>: <b>S</b>ubstitution, <b>N</b>ucleophilic, with <b>2</b> species in the rate step.</p>
          <Callout tone="amber" title="SN2 in one line">One concerted step: the new bond forms from the back while the old bond breaks at the front.</Callout>
          <OrgFigure dir="haloalkanes" file="hx-sn2.webp" alt="SN2 mechanism with backside attack" caption="SN2: backside attack, transition state and inversion" />
        </>
      ),
    },
    {
      id: "s5b", kind: "lab", title: "Drive the attack",
      body: () => (
        <>
          <p>You control time. Watch the hydrogens of bromomethane as OH⁻ pushes Br⁻ out.</p>
          <SN2Player />
          <Tip mood="wow">Like an umbrella blown inside out by the wind. At a chiral carbon this is called <b>inversion of configuration</b>.</Tip>
        </>
      ),
    },
    {
      id: "s5c", kind: "lab", title: "The rate law",
      body: () => (
        <>
          <p>Because both partners collide in the single step, the rate depends on <b>both</b> concentrations: second order.</p>
          <RateLab kind="sn2" />
        </>
      ),
    },
    {
      id: "s5d", kind: "lab", title: "Crowding",
      body: () => (
        <>
          <p>The nucleophile has to squeeze in behind the carbon. Big groups stand in its way. This is <b>steric hindrance</b>.</p>
          <CrowdLab />
        </>
      ),
    },
  ],
  checks: [
    { q: "In SN2 the nucleophile attacks", options: ["from the same side as X", "from the side opposite to X", "the halogen atom", "only after X has left"], correct: 1, explain: "Backside attack keeps it away from the leaving group." },
    { q: "The SN2 rate law is", options: ["k[R–X]", "k[Nu⁻]", "k[R–X][Nu⁻]", "k[R–X]²"], correct: 2, explain: "Both take part in the single, rate-determining step." },
    { q: "Which reacts fastest by SN2?", options: ["(CH₃)₃CBr", "(CH₃)₂CHBr", "CH₃CH₂Br", "CH₃Br"], correct: 3, explain: "A methyl carbon is the least crowded." },
  ],
};
