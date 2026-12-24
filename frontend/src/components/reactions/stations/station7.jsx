import { Tip, Callout, OrgFigure, Reveal } from "../../organic/Primitives.jsx";
import { RoutePlanner, RoutePuzzle, SelfCheck } from "../R7Widgets.jsx";

const FGI = [
  ["Alkene", "Addition of water", "Alcohol"],
  ["Alcohol", "Oxidation", "Aldehyde, ketone or acid, depending on structure and conditions"],
  ["Alcohol", "Dehydration", "Alkene"],
  ["Haloalkane", "Hydrolysis with aqueous OH⁻", "Alcohol"],
  ["Carboxylic acid", "Reduction", "Primary alcohol"],
  ["Alkene", "Addition of hydrogen", "Alkane"],
];
const WORKED = [
  { t: "Example 1: Bond cleavage", q: "Cl₂ —UV→ 2Cl•", a: "Homolytic cleavage. Two chlorine radicals form." },
  { t: "Example 2: Electrophile and nucleophile", q: "NH₃ + H⁺ → NH₄⁺", a: "NH₃ donates its lone pair, so it is the nucleophile. H⁺ accepts the pair, so it is the electrophile." },
  { t: "Example 3: Reaction classification", q: "CH₂=CH₂ + Br₂ → BrCH₂–CH₂Br", a: "Addition reaction. Bromine adds across the carbon–carbon double bond." },
  { t: "Example 4: Electron effects", q: "What does –NO₂ show?", a: "–NO₂ withdraws electrons through sigma bonds and, when conjugated, by resonance. It shows −I and −R." },
  { t: "Example 5: Carbocation stability", q: "Order CH₃⁺, CH₃CH₂⁺, (CH₃)₂CH⁺, (CH₃)₃C⁺", a: "CH₃⁺ < CH₃CH₂⁺ < (CH₃)₂CH⁺ < (CH₃)₃C⁺, increasing stability. Electron-releasing inductive and hyperconjugative effects increase with more alkyl groups." },
];
const PRACTICE = [
  { q: "Identify the nucleophile and the electrophile in OH⁻ + CH₃Br → CH₃OH + Br⁻.", a: "OH⁻ has lone pairs to donate, so it is the nucleophile. The carbon of CH₃Br is δ+ (bromine pulls electrons), so it is the electrophilic centre. Br⁻ leaves with the bonding pair." },
  { q: "Classify CH₃CH₂Br + OH⁻ → CH₃CH₂OH + Br⁻.", a: "Substitution: OH replaces Br." },
  { q: "Classify CH₃CH₂OH → CH₂=CH₂ + H₂O.", a: "Elimination (dehydration): water is removed and a C=C forms." },
  { q: "Arrange methyl, primary, secondary and tertiary carbocations in increasing stability.", a: "Methyl < primary < secondary < tertiary." },
  { q: "State the effects shown by –NO₂ and –CH₃.", a: "–NO₂ shows −I and (when conjugated) −R. –CH₃ shows +I, and it also takes part in hyperconjugation." },
];

export const station7 = {
  id: "s7", n: 7, emoji: "🗺️", color: "#f472b6",
  title: "The Functional Group Map",
  hook: "Plan how to turn one functional group into another",
  blurb: "Functional group interconversion, worked examples and your self-check.",
  scenes: [
    {
      id: "s7a", kind: "story", title: "Chemists plan routes, not just reactions",
      body: () => (
        <>
          <p><b>Functional group interconversion (FGI)</b> means converting one functional group into another with suitable reactions. It is the heart of <b>planning an organic synthesis</b>: you know where you start, you know what you want, and you choose the steps.</p>
          <div className="og-card">
            <table className="og-table"><tbody>
              <tr><td><b>Starting group</b></td><td><b>Reaction type</b></td><td><b>Possible product</b></td></tr>
              {FGI.map(([a, b, c]) => <tr key={a + b}><td>{a}</td><td>{b}</td><td>{c}</td></tr>)}
            </tbody></table>
          </div>
          <Callout tone="amber" title="Important">The reagent and the conditions decide the product. This table gives <b>broad examples</b>, not a complete list of methods.</Callout>
          <Tip>Each row is a reaction type from station 6, used as a tool to change one group into another.</Tip>
        </>
      ),
    },
    {
      id: "s7b", kind: "lab", title: "Plan a route",
      body: () => (
        <>
          <p>Here is the lesson's map of functional groups. Every arrow is a reaction you already know. Choose a start and a goal and the map will plan the route.</p>
          <RoutePlanner />
          <OrgFigure dir="reactions" file="rx-fgi-map.webp" alt="Functional group interconversion map" caption="The functional group map on one page" />
        </>
      ),
    },
    {
      id: "s7c", kind: "lab", title: "Now you are the chemist",
      body: () => (
        <>
          <p>This time <b>you</b> choose every step. Reach the goal, then see how your route compares with the shortest one.</p>
          <RoutePuzzle />
        </>
      ),
    },
    {
      id: "s7d", kind: "story", title: "Worked examples and practice",
      body: () => (
        <>
          <p>These are the examples and practice problems from the lesson. Try each one in your head first, then reveal the answer.</p>
          <div className="og-grid2">
            <div className="og-card">
              <h3 style={{ marginBottom: 12 }}>Worked examples</h3>
              {WORKED.map((w) => (
                <div key={w.t} style={{ marginBottom: 14 }}>
                  <b>{w.t}</b><div className="og-mono" style={{ color: "var(--lime)", margin: "4px 0" }}>{w.q}</div>
                  <Reveal label="Show the answer">{w.a}</Reveal>
                </div>
              ))}
            </div>
            <div className="og-card">
              <h3 style={{ marginBottom: 12 }}>Practice problems</h3>
              {PRACTICE.map((p, i) => (
                <div key={p.q} style={{ marginBottom: 14 }}>
                  <div><b>{i + 1}.</b> {p.q}</div>
                  <Reveal label="Show the answer">{p.a}</Reveal>
                </div>
              ))}
            </div>
          </div>
          <Callout tone="sky" title="For every reaction, ask four things">What is the <b>substrate</b>? What is the <b>reagent</b>? Which <b>bonds</b> change? What <b>type</b> of reaction is it?</Callout>
        </>
      ),
    },
    {
      id: "s7e", kind: "lab", title: "Self-check and memory sheet",
      body: () => (
        <>
          <SelfCheck />
          <OrgFigure dir="reactions" file="rx-memory-sheet.webp" alt="One-page revision sheet for organic reactions" caption="Your one-page memory sheet" />
          <Tip>Done? Take the Boss Quiz from the mission map. Any topic you could not tick is a station worth replaying first.</Tip>
        </>
      ),
    },
  ],
  checks: [
    { q: "An alkene reacting with water by addition gives", options: ["an alkane", "an alcohol", "an aldehyde", "a haloalkane"], correct: 1, explain: "Addition of water to a C=C gives an alcohol." },
    { q: "Which change is a reduction?", options: ["alcohol → aldehyde", "alkene → alkane with H₂", "alkane → haloalkane", "aldehyde → carboxylic acid"], correct: 1, explain: "Adding hydrogen increases the number of C–H bonds, which is reduction." },
    { q: "Hydrolysis of a haloalkane with aqueous OH⁻ gives", options: ["an alkene", "an acid", "an alcohol", "an alkane"], correct: 2, explain: "OH⁻ replaces the halogen, so the product is an alcohol." },
  ],
};
