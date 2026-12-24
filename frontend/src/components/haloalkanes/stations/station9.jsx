import { Tip, Callout, OrgVideo, OrgFigure } from "../../organic/Primitives.jsx";
import { ResonanceLab, CompareLab, DirectorGame } from "../X9Widgets.jsx";

export const station9 = {
  id: "s9", n: 9, emoji: "🛡️", color: "var(--amber)",
  title: "Haloarenes: The Tough Ring",
  hook: "Why chlorobenzene refuses to react",
  blurb: "Make haloarenes, see their resonance and aim at the ring.",
  scenes: [
    {
      id: "s9a", kind: "story", title: "Making haloarenes",
      body: () => (
        <>
          <p>A <b>haloarene</b> has its halogen directly on the ring. There are two main ways to make one.</p>
          <div className="hc-reaction">C₆H₆ + Cl₂ <i>FeCl₃</i> C₆H₅Cl + HCl</div>
          <div className="hc-reaction">C₆H₆ + Br₂ <i>FeBr₃</i> C₆H₅Br + HBr</div>
          <p>The second way starts from a <b>diazonium salt</b>. This is the <b>Sandmeyer reaction</b>:</p>
          <div className="hc-reaction">C₆H₅N₂⁺Cl⁻ <i>CuCl</i> C₆H₅Cl + N₂ ↑</div>
          <OrgFigure dir="haloalkanes" file="hx-haloarene-prep.webp" alt="Preparation of chlorobenzene" caption="Chlorobenzene from benzene, or from a diazonium salt" />
        </>
      ),
    },
    {
      id: "s9b", kind: "lab", title: "Resonance",
      body: () => (
        <>
          <p>Chlorine sits next to a ring full of π electrons, and it has lone pairs to share with them.</p>
          <ResonanceLab />
        </>
      ),
    },
    {
      id: "s9c", kind: "lab", title: "Why so unreactive?",
      body: () => (
        <>
          <p>Haloarenes are much less reactive than haloalkanes towards nucleophiles. There are three reasons: partial double bond, an sp² carbon, and a ring that blocks the back.</p>
          <CompareLab />
          <Callout tone="sky" title="Not impossible">Under harsh conditions it does happen. For example, chlorobenzene with NaOH at about 623 K and 300 atm, followed by acid, gives phenol (the Dow process).</Callout>
        </>
      ),
    },
    {
      id: "s9d", kind: "lab", title: "Aim at the ring",
      body: () => (
        <>
          <p>The ring itself still reacts with <b>electrophiles</b>. The chlorine already there decides where the newcomer goes.</p>
          <DirectorGame />
          <OrgFigure dir="haloalkanes" file="hx-haloarene-reactions.webp" alt="Electrophilic substitution of chlorobenzene" caption="Chlorine is deactivating, yet ortho and para directing" />
          <Tip mood="think">Say it as one phrase: halogens are <b>deactivating but ortho/para directing</b>.</Tip>
        </>
      ),
    },
    {
      id: "s9e", kind: "watch", title: "Watch: haloarenes",
      body: () => (
        <>
          <p>A short film on making haloarenes, resonance and why the ring resists nucleophiles.</p>
          <OrgVideo title="Haloarenes and Their Reactions" desc="Preparation, resonance, low reactivity and ortho/para substitution." file="haloalkanes/Haloarenes and Their Reactions.mp4" />
        </>
      ),
    },
  ],
  checks: [
    { q: "Haloarenes resist nucleophilic substitution because the C–X bond has", options: ["no electrons", "partial double-bond character", "only ionic character", "a hydrogen bond"], correct: 1, explain: "Resonance with the ring makes the bond shorter and stronger." },
    { q: "Converting a diazonium chloride into chlorobenzene with CuCl is the", options: ["Wurtz reaction", "Swarts reaction", "Sandmeyer reaction", "Finkelstein reaction"], correct: 2, explain: "Sandmeyer: the N₂⁺ group is replaced and nitrogen gas escapes." },
    { q: "Nitration of chlorobenzene mainly gives", options: ["meta product", "no product", "a side-chain product", "ortho and para products"], correct: 3, explain: "Chlorine directs to ortho and para, with para as the major product." },
  ],
};
