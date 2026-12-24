import { Tip, Callout, FlipCard, OrgVideo, OrgFigure } from "../../organic/Primitives.jsx";
import { MarkovExplorer } from "../H6Widgets.jsx";
import { Quick } from "../hcKit.jsx";

const PRED = [
  { big: "CH₃–CH=CH₂ + HBr", options: ["1-bromopropane", "2-bromopropane", "1,2-dibromopropane", "propan-2-ol"], a: 1, why: "Markovnikov: H goes to the carbon with more H (CH₂), and Br to the middle carbon. Product: CH₃–CHBr–CH₃, 2-bromopropane." },
  { big: "CH₃–CH=CH₂ + HBr, in the presence of peroxide", options: ["1-bromopropane", "2-bromopropane", "propane", "propan-1-ol"], a: 0, why: "The radical pathway reverses the orientation: Br goes to the end carbon, giving CH₃CH₂CH₂Br, 1-bromopropane (anti-Markovnikov)." },
  { big: "CH₃–CH=CH₂ + HCl, in the presence of peroxide", options: ["1-chloropropane", "2-chloropropane", "propane", "1,2-dichloropropane"], a: 1, why: "No peroxide effect for HCl, so the normal ionic Markovnikov product forms: 2-chloropropane." },
  { big: "CH₃–CH=CH–CH₃ + HBr", options: ["1-bromobutane", "1-bromobutane and 2-bromobutane equally", "2-bromobutane", "butane"], a: 2, why: "But-2-ene is symmetrical: both carbons carry one H, so either way the product is 2-bromobutane." },
  { big: "(CH₃)₂C=CH₂ + HBr", options: ["1-bromo-2-methylpropane", "2-methylpropane", "2-methylpropan-1-ol", "2-bromo-2-methylpropane"], a: 3, why: "H goes to CH₂ and Br to the carbon with two methyl groups (a tertiary carbocation): 2-bromo-2-methylpropane." },
].map((x) => ({ ...x, q: "What is the major product?" }));

const CONCEPT = [
  { q: "Why does Markovnikov addition happen in the ionic mechanism?", options: ["It forms the more stable carbocation", "It forms the less stable carbocation", "Peroxide is always present", "The double bond breaks into radicals"], a: 0, why: "H⁺ adds first so that the positive charge lands on the more substituted carbon: tertiary > secondary > primary." },
  { q: "The peroxide effect is reliably observed with", options: ["HBr only", "HCl", "HI", "HF"], a: 0, why: "Only HBr has the right bond strength for the radical chain steps to work. HCl and HI do not show the effect reliably." },
  { q: "In the peroxide effect the first attacking species is a", options: ["Br• radical", "H⁺ ion", "Br⁻ ion", "carbanion"], a: 0, why: "Peroxide starts a radical chain, so a bromine radical (Br•) adds to the double bond first." },
];

export const station6 = {
  id: "s6", n: 6, emoji: "🧭", color: "var(--violet)",
  title: "Where Does the H Go?",
  hook: "Markovnikov's rule and the peroxide effect",
  blurb: "Predict which carbon gets the hydrogen, and see how peroxide flips the answer.",
  scenes: [
    {
      id: "s6a", kind: "story", title: "Two possible products",
      body: () => (
        <>
          <p>When HBr adds to ethene there is only one possible product. But with <b>propene</b>, CH₃–CH=CH₂, the H could go to either carbon, giving two different products. In practice one dominates.</p>
          <div className="og-grid2" style={{ margin: "20px 0" }}>
            <FlipCard tone="violet" front={<><span style={{ fontSize: 44 }}>📜</span><b style={{ fontSize: 23 }}>Markovnikov's rule</b><span className="hint">tap to flip</span></>}
              back={<><b style={{ fontSize: 20 }}>"The rich get richer"</b><span>When an unsymmetrical reagent adds to an unsymmetrical alkene, the <b>H attaches to the carbon already carrying more H</b>. The negative part goes to the other carbon.</span></>} />
            <FlipCard tone="amber" front={<><span style={{ fontSize: 44 }}>🧪</span><b style={{ fontSize: 23 }}>Peroxide effect</b><span className="hint">tap to flip</span></>}
              back={<><b style={{ fontSize: 20 }}>Anti-Markovnikov, HBr only</b><span>With organic peroxide HBr adds by a free-radical path, and Br ends up on the carbon with more H. It does not work reliably with HCl or HI.</span></>} />
          </div>
          <div className="hc-reaction">CH₃–CH=CH₂ + HBr → CH₃–CHBr–CH₃ <i>major</i></div>
          <Callout tone="sky" title="Link to Lesson 12">The rule is not arbitrary. The ionic path goes through the <b>more stable carbocation</b> (tertiary &gt; secondary &gt; primary), because more alkyl groups push electron density and share it by hyperconjugation.</Callout>
          <OrgFigure dir="hydrocarbons" file="hc-markovnikov.webp" alt="Markovnikov and anti-Markovnikov addition of HBr to propene" caption="Same reagents, opposite orientation" />
        </>
      ),
    },
    {
      id: "s6b", kind: "lab", title: "Rule explorer",
      body: () => (
        <>
          <p>Change the alkene, the acid and the peroxide switch. Read the mechanism steps under the products to see <b>why</b> the answer changes.</p>
          <MarkovExplorer />
          <Tip mood="think">If you are unsure, ask two questions: <b>1.</b> Is peroxide present with HBr? If yes, expect the radical (anti-Markovnikov) product. <b>2.</b> If not, put H on the carbon with more H.</Tip>
        </>
      ),
    },
    {
      id: "s6c", kind: "lab", title: "Predict the product",
      body: () => (
        <>
          <p>Five predictions, like the exam ones. Take your time and use the two questions above.</p>
          <Quick tag="Prediction" title="Major product" sub="Four right answers earn the XP." items={PRED} awardKey="s6.predict" need={4} mono />
          <Quick tag="Concepts" title="Why it works" sub="All three right earns the XP." items={CONCEPT} awardKey="s6.concept" need={3} />
        </>
      ),
    },
    {
      id: "s6d", kind: "watch", title: "Watch: alkenes and Markovnikov's rule",
      body: () => (
        <>
          <p>A short film on addition across the double bond, how Markovnikov's rule picks the product and what peroxide does to HBr.</p>
          <OrgVideo title="Alkenes and Markovnikov's Rule" desc="Addition to alkenes, carbocation stability, and the peroxide effect with HBr." file="hydrocarbons/Alkenes and Markovnikovs Rule.mp4" />
        </>
      ),
    },
  ],
  checks: [
    { q: "Propene + HBr (no peroxide) gives mainly", options: ["1-bromopropane", "2-bromopropane", "1,2-dibromopropane", "propanol"], correct: 1, explain: "Markovnikov: H adds to the CH₂ carbon and Br to the middle carbon." },
    { q: "Which pair shows the peroxide effect?", options: ["Propene + HCl + peroxide", "Propene + HBr + peroxide", "Ethene + HBr", "Propane + HBr"], correct: 1, explain: "Only HBr reliably adds in the anti-Markovnikov direction when peroxide is present." },
    { q: "The most stable carbocation here is", options: ["CH₃⁺", "CH₃CH₂⁺", "(CH₃)₂CH⁺", "(CH₃)₃C⁺"], correct: 3, explain: "The tertiary carbocation has three alkyl groups releasing electrons, so it is the most stable." },
  ],
};
