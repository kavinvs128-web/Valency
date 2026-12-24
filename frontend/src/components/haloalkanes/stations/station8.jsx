import { Tip, Callout, OrgVideo, OrgFigure } from "../../organic/Primitives.jsx";
import { Quick } from "../../hydrocarbons/hcKit.jsx";
import { FlaskLab, GrignardMachine } from "../X8Widgets.jsx";

const ITEMS = [
  { big: "a primary alcohol", options: ["CO₂", "HCHO", "CH₃CHO", "CH₃COCH₃"], a: 1, why: "Methanal, HCHO, gives a primary alcohol." },
  { big: "a secondary alcohol", options: ["CH₃CHO", "HCHO", "CO₂", "H₂O"], a: 0, why: "An aldehyde other than methanal gives a secondary alcohol." },
  { big: "a tertiary alcohol", options: ["HCHO", "CH₃CHO", "CH₃COCH₃", "CO₂"], a: 2, why: "A ketone gives a tertiary alcohol." },
  { big: "a carboxylic acid", options: ["H₂O", "CH₃COCH₃", "HCHO", "CO₂"], a: 3, why: "CO₂ followed by acid gives RCOOH." },
  { big: "CH₃COOH from CH₃MgBr", options: ["CO₂", "H₂O", "HCHO", "CH₃CHO"], a: 0, why: "CH₃MgBr + CO₂, then H₃O⁺, gives ethanoic acid." },
  { big: "CH₄ from CH₃MgBr", options: ["CO₂", "H₂O", "HCHO", "CH₃CHO"], a: 1, why: "Water protonates the carbon and destroys the reagent." },
].map((x) => ({ ...x, q: "Which partner makes this?" }));

export const station8 = {
  id: "s8", n: 8, emoji: "🪄", color: "var(--sky)",
  title: "Grignard Reagents",
  hook: "Magnesium turns carbon into a builder",
  blurb: "Make the reagent, keep it dry and use it to build new molecules.",
  scenes: [
    {
      id: "s8a", kind: "story", title: "Magnesium in the middle",
      body: () => (
        <>
          <p>Magnesium in <b>absolutely dry ether</b> slips between carbon and halogen. The product, <b>R–Mg–X</b>, is a <b>Grignard reagent</b>.</p>
          <div className="hc-reaction">R–X + Mg <i>dry ether</i> R–Mg–X</div>
          <div className="og-grid2" style={{ margin: "18px 0" }}>
            <div className="og-card"><h3 style={{ marginBottom: 8 }}>Before</h3><p>In R–X the carbon is <b>δ+</b>. It is attacked by nucleophiles.</p></div>
            <div className="og-card"><h3 style={{ marginBottom: 8 }}>After</h3><p>In R–MgX the carbon is <b>δ−</b>. Now it does the attacking.</p></div>
          </div>
          <Callout tone="coral" title="Keep it dry">Moisture destroys the reagent: R–Mg–X + H₂O → R–H + Mg(OH)X.</Callout>
          <OrgFigure dir="haloalkanes" file="hx-grignard.webp" alt="Preparation and uses of a Grignard reagent" caption="One Grignard reagent, many products" />
        </>
      ),
    },
    {
      id: "s8b", kind: "lab", title: "Make it, then ruin it",
      body: () => (
        <>
          <p>Prepare methylmagnesium bromide and find out why chemists dry their glassware so carefully.</p>
          <FlaskLab />
        </>
      ),
    },
    {
      id: "s8c", kind: "lab", title: "Synthesis machine",
      body: () => (
        <>
          <p>Grignard reagents make new <b>carbon–carbon bonds</b>. Change the partner and you change the product.</p>
          <GrignardMachine />
          <Tip mood="wow">HCHO gives primary, other aldehydes give secondary, ketones give tertiary, CO₂ gives an acid.</Tip>
        </>
      ),
    },
    {
      id: "s8d", kind: "lab", title: "Work backwards",
      body: () => (
        <>
          <p>A synthetic chemist starts with the target and asks which partner is needed.</p>
          <Quick tag="Retro" title="Choose the partner" sub="Five right answers earn the XP." items={ITEMS} awardKey="s8.retro" need={5} mono />
        </>
      ),
    },
    {
      id: "s8e", kind: "watch", title: "Watch: Grignard reagents",
      body: () => (
        <>
          <p>A short film on making the reagent, why it must stay dry and what it can build.</p>
          <OrgVideo title="Grignard Reagents" desc="Preparation in dry ether, the effect of moisture and the synthesis of alcohols and acids." file="haloalkanes/Grignard Reagents.mp4" />
        </>
      ),
    },
  ],
  checks: [
    { q: "A Grignard reagent has the formula", options: ["RCOOH", "RX₂", "RMgX", "R₂O"], correct: 2, explain: "An organomagnesium halide, R–Mg–X." },
    { q: "It must be protected from", options: ["moisture", "nitrogen", "argon", "helium"], correct: 0, explain: "Water turns RMgX into R–H." },
    { q: "RMgX with CO₂, then acid, gives", options: ["an alkane", "an ether", "an alkene", "a carboxylic acid"], correct: 3, explain: "CO₂ adds a carboxyl group." },
  ],
};
