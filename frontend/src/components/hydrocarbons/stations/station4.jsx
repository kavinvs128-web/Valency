import { Tip, Callout, OrgVideo, OrgFigure } from "../../organic/Primitives.jsx";
import { ChainReactor, PolyChlor, Cracker } from "../H4Widgets.jsx";
import { Quick } from "../hcKit.jsx";

const STEPS = [
  { big: "Cl₂ → 2 Cl•  (UV light)", a: 0, why: "A molecule splits into radicals. Radicals are created, so this is initiation." },
  { big: "Cl• + CH₄ → HCl + •CH₃", a: 1, why: "A radical goes in and a different radical comes out. The radical count stays the same: propagation." },
  { big: "•CH₃ + Cl₂ → CH₃Cl + Cl•", a: 1, why: "One radical in, one radical out, and the new Cl• carries the chain on: propagation." },
  { big: "Cl• + Cl• → Cl₂", a: 2, why: "Two radicals combine into a stable molecule. Radicals disappear: termination." },
  { big: "•CH₃ + •CH₃ → C₂H₆", a: 2, why: "Two methyl radicals pair up into ethane. No radicals remain: termination. (It is also why a little ethane can appear in the mixture.)" },
  { big: "•CH₃ + Cl• → CH₃Cl", a: 2, why: "Two radicals meet and form a stable product, ending two chains at once: termination." },
].map((x) => ({ ...x, q: "Which stage of the chain reaction is this step?", options: ["Initiation", "Propagation", "Termination"] }));

export const station4 = {
  id: "s4", n: 4, emoji: "💡", color: "var(--coral)",
  title: "The Radical Chain Reaction",
  hook: "How light turns methane into chloromethane",
  blurb: "Run a chain reaction, sort its steps and see why cracking is so useful.",
  scenes: [
    {
      id: "s4a", kind: "story", title: "Light, radicals and a chain",
      body: () => (
        <>
          <p>Alkanes are unreactive towards most reagents, but in <b>sunlight or UV light</b> they react with chlorine. A hydrogen is replaced by chlorine in a <b>free-radical substitution</b>:</p>
          <div className="hc-reaction">CH₄ + Cl₂ <i>UV light</i> CH₃Cl + HCl</div>
          <p>It runs as a <b>chain</b> in three stages. You met the key idea in Lesson 12: <b>homolytic fission</b>, where a bond splits and each atom keeps one electron, makes <b>free radicals</b>.</p>
          <div className="og-grid3" style={{ margin: "18px 0" }}>
            <div className="og-card hc-stage i"><span>1</span><h3>Initiation</h3><p>UV light splits Cl₂ into two Cl• radicals. <b>Radicals are made.</b></p></div>
            <div className="og-card hc-stage p"><span>2</span><h3>Propagation</h3><p>A radical reacts and another radical is produced. The chain keeps going.</p></div>
            <div className="og-card hc-stage t"><span>3</span><h3>Termination</h3><p>Two radicals combine into a stable molecule. <b>Radicals vanish.</b></p></div>
          </div>
          <Callout tone="amber" title="The two propagation steps">Cl• + CH₄ → HCl + •CH₃ and then •CH₃ + Cl₂ → CH₃Cl + Cl•. The Cl• at the end is the one needed at the start, so the cycle repeats thousands of times per initiation.</Callout>
          <OrgFigure dir="hydrocarbons" file="hc-radical-chain.webp" alt="Initiation, propagation and termination of methane chlorination" caption="The three stages of free-radical chlorination" />
        </>
      ),
    },
    {
      id: "s4b", kind: "lab", title: "Run the chain reaction",
      body: () => (
        <>
          <p>You control the reactor. One UV flash creates radicals; each propagation cycle uses up a little CH₄ and Cl₂ and makes product, but the radical count stays level.</p>
          <ChainReactor />
          <Tip mood="think">Why does a tiny amount of light make a lot of product? Because every propagation step <b>regenerates</b> a radical. Light only has to start the chain.</Tip>
        </>
      ),
    },
    {
      id: "s4c", kind: "lab", title: "Initiation, propagation or termination?",
      body: () => (
        <>
          <p>The exam trick: <b>count the radicals</b> on each side of the arrow. More out than in is initiation, equal is propagation, none out is termination.</p>
          <Quick tag="Sorting" title="Name the stage" sub="Five right answers earn the XP." items={STEPS} awardKey="s4.stages" need={5} mono />
        </>
      ),
    },
    {
      id: "s4d", kind: "lab", title: "Why not just CH₃Cl?",
      body: () => (
        <>
          <p>A radical does not know that it should stop after one substitution. Chloromethane still has C–H bonds, so it can react again. Change the ratio of the starting materials and see which products dominate.</p>
          <PolyChlor />
        </>
      ),
    },
    {
      id: "s4e", kind: "lab", title: "Cracking",
      body: () => (
        <>
          <p>Petroleum contains lots of large alkanes and not enough small ones. <b>Cracking</b> breaks big hydrocarbons into smaller alkanes <b>and alkenes</b>. The alkenes are valuable: they are the starting point for polythene and many other chemicals.</p>
          <Cracker />
          <OrgFigure dir="hydrocarbons" file="hc-cracking.webp" alt="Cracking a large alkane" caption="Cracking splits a long chain into an alkane and an alkene" />
        </>
      ),
    },
    {
      id: "s4f", kind: "watch", title: "Watch: alkanes and free-radical chlorination",
      body: () => (
        <>
          <p>A short film on the chain reaction: UV light, radicals and the three stages, then how cracking splits large alkanes.</p>
          <OrgVideo title="Alkanes and Free-Radical Chlorination" desc="Initiation, propagation and termination in the chlorination of methane, plus cracking." file="hydrocarbons/Alkanes and Free-Radical Chlorination.mp4" />
        </>
      ),
    },
  ],
  checks: [
    { q: "Chlorination of methane in UV light is a", options: ["addition", "free-radical substitution", "elimination", "polymerisation"], correct: 1, explain: "A hydrogen is replaced by chlorine through a radical chain mechanism." },
    { q: "In the propagation stage", options: ["radicals are created from molecules", "a radical reacts and another radical forms", "two radicals combine to give a molecule", "no radicals take part"], correct: 1, explain: "Propagation steps consume one radical and produce another, so the chain carries on." },
    { q: "Cracking of a large alkane gives", options: ["only a bigger alkane", "smaller alkanes and alkenes", "only carbon dioxide", "an alcohol"], correct: 1, explain: "Heat and a catalyst break C–C bonds, giving smaller alkanes and alkenes. It is important in petroleum refining." },
  ],
};
