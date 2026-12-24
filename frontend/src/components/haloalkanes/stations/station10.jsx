import { Tip, Callout, FlipCard, OrgVideo, OrgFigure } from "../../organic/Primitives.jsx";
import { BottleLab, OzoneLab, FoodChain } from "../X10Widgets.jsx";

const card = (tone, icon, name, f, back) => (
  <FlipCard tone={tone} front={<><span style={{ fontSize: 44 }}>{icon}</span><b style={{ fontSize: 25 }}>{name}</b><small>{f}</small><span className="hint">tap to flip</span></>} back={<span>{back}</span>} />
);

export const station10 = {
  id: "s10", n: 10, emoji: "🌍", color: "var(--teal)",
  title: "Polyhalogens and the Planet",
  hook: "Useful molecules with a hidden cost",
  blurb: "Solvents, CFCs and DDT, and what they do to people and nature.",
  scenes: [
    {
      id: "s10a", kind: "story", title: "Six to know",
      body: () => (
        <>
          <p>Compounds with several halogens have been very useful. Several of them have also caused serious harm.</p>
          <div className="og-grid3" style={{ margin: "18px 0" }}>
            {card("sky", "🧴", "Dichloromethane", "CH₂Cl₂", "A volatile industrial solvent. Its vapour affects the central nervous system, so ventilation is essential.")}
            {card("amber", "😴", "Chloroform", "CHCl₃", "Once an anaesthetic, now restricted as toxic. Used as a solvent and intermediate. Air and light can turn it into phosgene.")}
            {card("lime", "🩹", "Iodoform", "CHI₃", "A yellow crystalline solid with a strong smell. It has been used as an antiseptic.")}
            {card("coral", "☠️", "Carbon tetrachloride", "CCl₄", "Toxic, damages the liver and depletes ozone. Its use is now heavily restricted.")}
            {card("violet", "❄️", "Freons (CFCs)", "e.g. CCl₂F₂", "Once used in refrigerators and sprays. In the stratosphere they release chlorine radicals that destroy ozone.")}
            {card("amber", "🦟", "DDT", "an organochlorine", "A powerful, long-lasting insecticide. It builds up in body fat and along food chains. Banned or restricted in many countries, with limited public-health exceptions.")}
          </div>
          <Callout tone="coral" title="Safety">Many halo compounds are volatile, toxic or persistent. Avoid breathing them or touching them. Learn them from diagrams and videos, not from open bottles, and follow your school's disposal rules.</Callout>
          <OrgFigure dir="haloalkanes" file="hx-polyhalogens.webp" alt="Important polyhalogen compounds" caption="Polyhalogen compounds: uses and hazards" />
        </>
      ),
    },
    {
      id: "s10b", kind: "lab", title: "The chloroform bottle",
      body: () => (
        <>
          <p>Why does chloroform always come in a dark bottle? Find out.</p>
          <BottleLab />
          <Tip>A little ethanol is often added too. It turns any phosgene formed into a harmless compound.</Tip>
        </>
      ),
    },
    {
      id: "s10c", kind: "lab", title: "The ozone destroyer",
      body: () => (
        <>
          <p>CFCs are unreactive near the ground, so they drift unchanged up to the ozone layer. There, UV light breaks them open.</p>
          <OzoneLab />
          <OrgFigure dir="haloalkanes" file="hx-ozone.webp" alt="Catalytic destruction of ozone by chlorine radicals" caption="One chlorine radical can destroy many ozone molecules" />
        </>
      ),
    },
    {
      id: "s10d", kind: "lab", title: "DDT and the food chain",
      body: () => (
        <>
          <p>DDT dissolves in fat, not in water, and breaks down very slowly. So it is not washed out of a living body.</p>
          <FoodChain />
        </>
      ),
    },
    {
      id: "s10e", kind: "watch", title: "Watch: CFCs, DDT and the ozone layer",
      body: () => (
        <>
          <p>A short film on the environmental effects of polyhalogen compounds.</p>
          <OrgVideo title="Polyhalogens and the Ozone Layer" desc="Chloroform, CFCs, ozone depletion, DDT and biomagnification." file="haloalkanes/Polyhalogens and the Ozone Layer.mp4" />
        </>
      ),
    },
  ],
  checks: [
    { q: "CFCs harm the environment mainly by", options: ["fixing nitrogen", "depleting the ozone layer", "making water hard", "feeding algae"], correct: 1, explain: "Chlorine radicals released by UV light catalyse ozone destruction." },
    { q: "DDT is known for", options: ["rapid breakdown", "use as a fertiliser", "persistence and bioaccumulation", "being a noble gas"], correct: 2, explain: "It stays in fatty tissue and concentrates up food chains." },
    { q: "Chloroform exposed to air and light can form", options: ["phosgene", "methane", "iodoform", "ethanol"], correct: 0, explain: "2 CHCl₃ + O₂ → 2 COCl₂ + 2 HCl." },
  ],
};
