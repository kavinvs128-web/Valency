import { Tip, Callout, FlipCard, OrgVideo, OrgFigure } from "../../organic/Primitives.jsx";
import { CarbideLab, StageAdd, AcidityLab } from "../H7Widgets.jsx";
import { Quick } from "../hcKit.jsx";

const TERM = [
  { big: "CH₃–C≡CH", a: 0, why: "The C≡C is at the end of the chain, so one hydrogen is attached to an sp carbon: a terminal alkyne." },
  { big: "CH₃–C≡C–CH₃", a: 1, why: "Both triple-bond carbons carry a CH₃ group, so there is no H on an sp carbon: an internal alkyne." },
  { big: "HC≡CH", a: 0, why: "Both ends have an H on an sp carbon. Ethyne is terminal, and with sodium it can lose both: HC≡CH + 2 Na → NaC≡CNa + H₂." },
  { big: "CH₃–CH₂–C≡CH", a: 0, why: "But-1-yne ends in ≡CH, so the triple bond is terminal and the C–H is acidic." },
  { big: "CH₃–CH₂–C≡C–CH₃", a: 1, why: "Pent-2-yne is internal. No hydrogen is bonded to an sp carbon, so no reaction with sodium." },
].map((x) => ({ ...x, q: "Terminal or internal alkyne? (Does it give hydrogen with sodium?)", options: ["Terminal: yes, it reacts with Na", "Internal: no, it does not react with Na"] }));

export const station7 = {
  id: "s7", n: 7, emoji: "⚡", color: "var(--coral)",
  title: "Alkynes: The Triple Bond",
  hook: "Linear molecules, two π bonds and an acidic hydrogen",
  blurb: "Make ethyne, add reagents twice and see why a terminal C–H loses its proton.",
  scenes: [
    {
      id: "s7a", kind: "story", title: "Straight and strong",
      body: () => (
        <>
          <p>Alkynes contain at least one C≡C. Each triple-bond carbon is <b>sp</b> hybridised, so the two σ bonds point in opposite directions and the bond angle is <b>180°</b>. The two leftover p orbitals on each carbon overlap sideways to make <b>two π bonds</b>.</p>
          <div className="og-grid2" style={{ margin: "20px 0" }}>
            <FlipCard tone="coral" front={<><span style={{ fontSize: 44 }}>📐</span><b style={{ fontSize: 24 }}>Linear shape</b><span className="hint">tap to flip</span></>}
              back={<><b style={{ fontSize: 21 }}>H–C≡C–H in a straight line</b><span>The shortest, strongest carbon–carbon bond: about 120 pm, compared with 134 pm for C=C and 154 pm for C–C.</span></>} />
            <FlipCard tone="amber" front={<><span style={{ fontSize: 44 }}>🔥</span><b style={{ fontSize: 24 }}>Uses of ethyne</b><span className="hint">tap to flip</span></>}
              back={<><b style={{ fontSize: 21 }}>Welding and synthesis</b><span>Burning ethyne in oxygen gives a very hot flame for oxy-acetylene welding. Other alkynes are starting materials in organic synthesis.</span></>} />
          </div>
          <Callout tone="sky" title="Three ways to remember">Alkanes: <b>sp³, 109.5°, substitution</b>. Alkenes: <b>sp², 120°, addition</b>. Alkynes: <b>sp, 180°, addition</b> (twice) and a special acidic hydrogen.</Callout>
          <OrgFigure dir="hydrocarbons" file="hc-alkyne-facts.webp" alt="Structure and reactions of ethyne" caption="Ethyne: structure, preparation and reactions" />
        </>
      ),
    },
    {
      id: "s7b", kind: "lab", title: "Make ethyne",
      body: () => (
        <>
          <p>Ethyne is made in the lab by adding water to calcium carbide. It can also be made from a 1,2-dihaloalkane by elimination: <span className="og-mono">CH₂Br–CH₂Br + 2 KOH(alc) → HC≡CH + 2 KBr + 2 H₂O</span>.</p>
          <CarbideLab />
        </>
      ),
    },
    {
      id: "s7c", kind: "lab", title: "Add twice",
      body: () => (
        <>
          <p>Because of the second π bond, alkynes can take <b>two</b> molecules of a reagent. Step through the three reactions from your notes.</p>
          <StageAdd />
          <Tip mood="think">Count π bonds: each addition removes one. Two π bonds means two additions to reach a fully saturated product.</Tip>
        </>
      ),
    },
    {
      id: "s7d", kind: "lab", title: "The acidic hydrogen",
      body: () => (
        <>
          <p><b>Terminal alkynes</b> (R–C≡C–H) are weakly acidic. The hydrogen sits on an <b>sp carbon</b>, which has 50% s-character. s electrons are held close to the nucleus, so the carbon pulls the bonding pair strongly and the anion left behind is stabilised.</p>
          <AcidityLab />
          <Quick tag="Practice" title="Terminal or internal?" sub="Four right answers earn the XP." items={TERM} awardKey="s7.term" need={4} mono />
        </>
      ),
    },
    {
      id: "s7e", kind: "watch", title: "Watch: alkynes and the acidic hydrogen",
      body: () => (
        <>
          <p>A short film on the sp carbon, the triple bond, the preparation of ethyne, and why the terminal hydrogen can be replaced by sodium.</p>
          <OrgVideo title="Alkynes and the Acidic Hydrogen" desc="Linear sp carbons, two π bonds, double addition, and the acidity of terminal alkynes." file="hydrocarbons/Alkynes and the Acidic Hydrogen.mp4" />
        </>
      ),
    },
  ],
  checks: [
    { q: "The bond angle at the carbon atoms of ethyne is", options: ["109.5°", "120°", "180°", "90°"], correct: 2, explain: "sp hybridised carbon forms two σ bonds that point in opposite directions: a linear molecule." },
    { q: "Terminal alkynes are weakly acidic because the C–H carbon is", options: ["sp³", "sp²", "sp", "not hybridised"], correct: 2, explain: "sp carbon has the most s-character (50%), so it holds the electron pair of the conjugate base closest to the nucleus and stabilises it." },
    { q: "Ethyne is prepared in the laboratory from", options: ["calcium carbide and water", "ethanol and H₂SO₄", "bromoethane and Zn", "sodium ethanoate and soda lime"], correct: 0, explain: "CaC₂ + 2 H₂O → HC≡CH + Ca(OH)₂." },
  ],
};
