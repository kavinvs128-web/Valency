import { Tip, Callout, OrgFigure } from "../../organic/Primitives.jsx";
import { Decider, SaytzeffLab, WurtzLab } from "../X7Widgets.jsx";

export const station7 = {
  id: "s7", n: 7, emoji: "🔀", color: "var(--lime)",
  title: "Elimination and Coupling",
  hook: "Substitute, or lose HX and make a double bond",
  blurb: "Predict products, apply Saytzeff's rule and couple with sodium.",
  scenes: [
    {
      id: "s7a", kind: "story", title: "The other choice",
      body: () => (
        <>
          <p>Hydroxide can act as a <b>nucleophile</b> (attacking carbon) or as a <b>base</b> (pulling off a hydrogen). When it acts as a base, HX is removed and an alkene forms: <b>dehydrohalogenation</b>.</p>
          <div className="og-grid2" style={{ margin: "18px 0" }}>
            <div className="og-card"><h3 style={{ marginBottom: 8 }}>💧 Aqueous KOH</h3><p className="og-mono">CH₃CH₂Br + KOH(aq) → CH₃CH₂OH + KBr</p><p>Substitution gives an alcohol.</p></div>
            <div className="og-card"><h3 style={{ marginBottom: 8 }}>🔥 Alcoholic KOH, heat</h3><p className="og-mono">CH₃CH₂Br + KOH(alc) → CH₂=CH₂ + KBr + H₂O</p><p>Elimination gives an alkene.</p></div>
          </div>
          <Callout tone="amber" title="Two words to remember">A<b>q</b>ueous substitutes. A<b>lc</b>oholic eliminates.</Callout>
          <OrgFigure dir="haloalkanes" file="hx-elimination.webp" alt="Substitution compared with elimination" caption="The same halide, two different conditions, two different products" />
        </>
      ),
    },
    {
      id: "s7b", kind: "lab", title: "Product decider",
      body: () => (
        <>
          <p>Before predicting a product, ask: what is the substrate, what is the reagent, what solvent, how hot?</p>
          <Decider />
        </>
      ),
    },
    {
      id: "s7c", kind: "lab", title: "Saytzeff's rule",
      body: () => (
        <>
          <p>Sometimes there is more than one hydrogen that can leave, so two alkenes are possible.</p>
          <SaytzeffLab />
        </>
      ),
    },
    {
      id: "s7d", kind: "lab", title: "Wurtz coupling",
      body: () => (
        <>
          <p>Sodium in dry ether takes the halogens away and joins the two alkyl groups.</p>
          <div className="hc-reaction">2 R–X + 2 Na <i>dry ether</i> R–R + 2 NaX</div>
          <WurtzLab />
          <Tip mood="think">Wurtz is a chain <b>builder</b>: two small molecules become one bigger alkane.</Tip>
        </>
      ),
    },
  ],
  checks: [
    { q: "Alcoholic KOH and heat favour", options: ["hydration", "hydrogenation", "nitration", "elimination"], correct: 3, explain: "HX is removed and an alkene is formed." },
    { q: "The major product of dehydrohalogenation of 2-bromobutane is", options: ["but-2-ene", "but-1-ene", "butane", "butan-2-ol"], correct: 0, explain: "Saytzeff's rule: the more substituted alkene is usually major." },
    { q: "Bromoethane with sodium in dry ether gives", options: ["ethane", "butane", "ethene", "ethanol"], correct: 1, explain: "Wurtz reaction: two ethyl groups join to make butane." },
  ],
};
