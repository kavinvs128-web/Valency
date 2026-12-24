import { Tip, Callout, OrgVideo, OrgFigure } from "../../organic/Primitives.jsx";
import { Quick } from "../../hydrocarbons/hcKit.jsx";
import { SN1Player, EnergyLab, CationLadder } from "../X6Widgets.jsx";
import { RateLab } from "../X5Widgets.jsx";

const CLUES = [
  ["Rate = k[R–X]", 0, "First order: only the haloalkane is in the slow step."],
  ["Rate = k[R–X][Nu⁻]", 1, "Second order: both collide in one step."],
  ["A carbocation intermediate forms", 0, "Only SN1 has an intermediate."],
  ["The configuration is inverted", 1, "Backside attack turns the carbon inside out."],
  ["Favoured by tertiary halides", 0, "A tertiary carbocation is stable, and backside attack is blocked."],
  ["Favoured by methyl halides", 1, "Nothing blocks the back of a methyl carbon."],
  ["Often gives a racemic mixture", 0, "A flat carbocation can be attacked from either face."],
  ["Happens in a single step", 1, "SN2 is concerted."],
].map(([big, a, why]) => ({ big, a, why, q: "Which mechanism does this clue describe?", options: ["SN1", "SN2"] }));

export const station6 = {
  id: "s6", n: 6, emoji: "🌗", color: "var(--violet)",
  title: "SN1: The Carbocation Route",
  hook: "Leave first, attack later",
  blurb: "Step through SN1, compare energy hills and duel it with SN2.",
  scenes: [
    {
      id: "s6a", kind: "story", title: "Two steps",
      body: () => (
        <>
          <p>A tertiary haloalkane is too crowded for SN2. It takes another road: the halide <b>leaves first</b>, and the nucleophile attacks afterwards.</p>
          <div className="hc-reaction">Step 1 (slow): R–X → R⁺ + X⁻</div>
          <div className="hc-reaction">Step 2 (fast): R⁺ + Nu⁻ → R–Nu</div>
          <Callout tone="amber" title="What favours SN1">A stable carbocation (especially <b>tertiary</b>) and a <b>polar protic solvent</b> such as water or alcohol, which helps to pull the ions apart.</Callout>
          <OrgFigure dir="haloalkanes" file="hx-sn1.webp" alt="SN1 mechanism through a carbocation" caption="SN1: ionisation, a flat carbocation, then attack from either face" />
        </>
      ),
    },
    {
      id: "s6b", kind: "lab", title: "Step through SN1",
      body: () => (
        <>
          <p>Follow 2-bromo-2-methylpropane turning into an alcohol.</p>
          <SN1Player />
        </>
      ),
    },
    {
      id: "s6c", kind: "lab", title: "Carbocation stability",
      body: () => (
        <>
          <p>SN1 is only as easy as making the carbocation. So which carbocations are stable?</p>
          <CationLadder />
        </>
      ),
    },
    {
      id: "s6d", kind: "lab", title: "Rate and energy",
      body: () => (
        <>
          <p>The slow step involves only the haloalkane, so SN1 is <b>first order</b>.</p>
          <RateLab kind="sn1" />
          <EnergyLab />
        </>
      ),
    },
    {
      id: "s6e", kind: "lab", title: "SN1 vs SN2 duel",
      body: () => (
        <>
          <table className="og-table hx-duel">
            <tbody>
              <tr><td>Feature</td><td><b>SN1</b></td><td><b>SN2</b></td></tr>
              <tr><td>Steps</td><td>Two</td><td>One</td></tr>
              <tr><td>Rate law</td><td>k[R–X]</td><td>k[R–X][Nu⁻]</td></tr>
              <tr><td>Best substrate</td><td>Usually tertiary</td><td>Methyl or primary</td></tr>
              <tr><td>Intermediate</td><td>Carbocation</td><td>None</td></tr>
              <tr><td>Stereochemistry</td><td>Often racemisation</td><td>Inversion</td></tr>
            </tbody>
          </table>
          <Quick tag="Duel" title="SN1 or SN2?" sub="Seven right answers earn the XP." items={CLUES} awardKey="s6.duel" need={7} />
          <Tip>Exam tip: always name the substrate first (methyl, primary, secondary or tertiary). Half the answer follows from it.</Tip>
        </>
      ),
    },
    {
      id: "s6f", kind: "watch", title: "Watch: SN1 and SN2",
      body: () => (
        <>
          <p>A short film showing both mechanisms side by side: the backside attack, the carbocation and the two rate laws.</p>
          <OrgVideo title="SN1 and SN2 Mechanisms" desc="Nucleophilic substitution of haloalkanes by both routes, with their rate laws and stereochemistry." file="haloalkanes/SN1 and SN2 Mechanisms.mp4" />
        </>
      ),
    },
  ],
  checks: [
    { q: "The slow step of SN1 is", options: ["attack by the nucleophile", "loss of a proton", "formation of the carbocation", "collision of two halides"], correct: 2, explain: "Ionisation of R–X to R⁺ and X⁻ is rate-determining." },
    { q: "The most stable of these carbocations is", options: ["CH₃⁺", "CH₃CH₂⁺", "(CH₃)₂CH⁺", "(CH₃)₃C⁺"], correct: 3, explain: "Three methyl groups release electrons towards the positive carbon." },
    { q: "SN1 at a chiral carbon often gives", options: ["racemisation", "only inversion", "only retention", "no product"], correct: 0, explain: "The flat carbocation can be attacked from both faces, often not exactly equally." },
  ],
};
