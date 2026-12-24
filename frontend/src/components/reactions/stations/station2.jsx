import { Tip, Callout, FlipCard, OrgFigure } from "../../organic/Primitives.jsx";
import { BondBreaker, CleaveClassifier } from "../R2Widgets.jsx";

export const station2 = {
  id: "s2", n: 2, emoji: "✂️", color: "var(--coral)",
  title: "Breaking Bonds",
  hook: "A covalent bond can split fairly, or one atom can grab both electrons",
  blurb: "Homolysis gives radicals, heterolysis gives ions. Learn the clues that tell them apart.",
  scenes: [
    {
      id: "s2a", kind: "story", title: "Two ways to cut a shared pair",
      body: () => (
        <>
          <p>Two atoms in a covalent bond share a pair of electrons, like two friends sharing two sweets. When the bond breaks, there are only two sensible ways to divide them.</p>
          <div className="og-grid2" style={{ margin: "20px 0" }}>
            <FlipCard tone="amber" front={<><span style={{ fontSize: 46 }}>⚖️</span><b style={{ fontSize: 25 }}>Homolysis</b><small>Fair split: one sweet each.</small><span className="hint">tap to flip</span></>}
              back={<><b style={{ fontSize: 23 }}>A–B → A• + B•</b><span>Each atom takes <b>one</b> electron and becomes a <b>free radical</b>. Drawn with <b>fish-hook</b> arrows.</span></>} />
            <FlipCard tone="coral" front={<><span style={{ fontSize: 46 }}>🏃</span><b style={{ fontSize: 25 }}>Heterolysis</b><small>One atom grabs both sweets.</small><span className="hint">tap to flip</span></>}
              back={<><b style={{ fontSize: 23 }}>A–B → A⁺ + B⁻</b><span>One atom takes <b>both</b> electrons. A <b>cation</b> and an <b>anion</b> form. Drawn with a <b>full-headed</b> arrow.</span></>} />
          </div>
          <div className="og-card">
            <table className="og-table"><tbody>
              <tr><td><b>Feature</b></td><td><b>Homolytic</b></td><td><b>Heterolytic</b></td></tr>
              <tr><td>Electron distribution</td><td>One electron to each atom</td><td>Both electrons to one atom</td></tr>
              <tr><td>Products</td><td>Free radicals</td><td>Cation and anion</td></tr>
              <tr><td>Arrow</td><td>Fish-hook</td><td>Full-headed curved arrow</td></tr>
            </tbody></table>
          </div>
          <div className="og-grid2" style={{ marginTop: 20 }}>
            <Callout tone="amber" title="Favoured by">Heat, ultraviolet light or radical initiators. Example: <b className="og-mono">Cl–Cl —UV→ Cl• + Cl•</b></Callout>
            <Callout tone="coral" title="Favoured by">A polar bond broken in a medium that stabilises ions. The pair goes to the more electronegative atom.</Callout>
          </div>
        </>
      ),
    },
    {
      id: "s2b", kind: "lab", title: "The bond breaker",
      body: () => (
        <>
          <p>Time to do it yourself. Pick a bond, choose a way to break it and press the button. Watch the two electrons and the arrows.</p>
          <BondBreaker />
          <Tip mood="think">In heterolysis, ask which atom is <b>more electronegative</b>. Real bonds break so that atom keeps the pair.</Tip>
        </>
      ),
    },
    {
      id: "s2c", kind: "lab", title: "Which way will it break?",
      body: () => (
        <>
          <p>Chemists decide homolysis or heterolysis from <b>clues</b>: the conditions, the type of bond, the products, even the style of arrow. Practise reading the clues.</p>
          <CleaveClassifier />
        </>
      ),
    },
    {
      id: "s2d", kind: "story", title: "One-page summary",
      body: () => (
        <>
          <OrgFigure dir="reactions" file="rx-bond-fission.webp" alt="Homolytic and heterolytic bond fission compared" caption="Homolysis against heterolysis on one page" />
          <Callout tone="lime" title="Remember">Homo = same: each atom gets the same share. Hetero = different: the shares are unequal.</Callout>
          <Tip>Radicals come from homolysis and ions come from heterolysis. Next we meet them properly.</Tip>
        </>
      ),
    },
  ],
  checks: [
    { q: "Homolytic cleavage gives", options: ["a cation and an anion", "two free radicals", "two salts", "a carbanion only"], correct: 1, explain: "Each atom keeps one electron, so two free radicals form." },
    { q: "Which arrow represents the movement of ONE electron?", options: ["full-headed curved arrow", "double-headed straight arrow", "fish-hook arrow", "dotted line"], correct: 2, explain: "A fish-hook (half-headed) arrow moves a single electron." },
    { q: "Which condition mainly promotes heterolysis?", options: ["UV light on Cl₂", "a polar bond in a medium that stabilises ions", "a radical initiator", "heating a non-polar bond strongly"], correct: 1, explain: "Polar bonds in ion-stabilising media break unevenly, giving a cation and an anion." },
  ],
};
