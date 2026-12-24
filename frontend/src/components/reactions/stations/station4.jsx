import { Tip, Callout, FlipCard, OrgVideo, OrgFigure } from "../../organic/Primitives.jsx";
import { ENSorter, ArrowSteps, AttackSite } from "../R4Widgets.jsx";

export const station4 = {
  id: "s4", n: 4, emoji: "🧲", color: "var(--sky)",
  title: "Givers and Takers",
  hook: "Electrophiles take an electron pair, nucleophiles give one",
  blurb: "Sort electrophiles from nucleophiles and follow the curved arrows of real mechanisms.",
  scenes: [
    {
      id: "s4a", kind: "story", title: "Who gives, and who takes?",
      body: () => (
        <>
          <p>Most reactions are an <b>electron-pair hand-over</b>. One species gives a pair, another accepts it, and a new covalent bond forms.</p>
          <div className="og-grid2" style={{ margin: "20px 0" }}>
            <FlipCard tone="coral" front={<><span style={{ fontSize: 46 }}>🧲</span><b style={{ fontSize: 25 }}>Electrophile</b><small>"Electron-lover": it wants a pair.</small><span className="hint">tap to flip</span></>}
              back={<><b style={{ fontSize: 23 }}>Accepts an electron pair</b><span>Electron-deficient; attracted to electron-rich regions. Examples: H⁺, NO₂⁺, BF₃, AlCl₃, the δ+ carbon of C=O.</span></>} />
            <FlipCard tone="sky" front={<><span style={{ fontSize: 46 }}>🎁</span><b style={{ fontSize: 25 }}>Nucleophile</b><small>"Nucleus-lover": it seeks positive centres.</small><span className="hint">tap to flip</span></>}
              back={<><b style={{ fontSize: 23 }}>Donates an electron pair</b><span>Electron-rich; attracted to electron-deficient regions. Examples: OH⁻, CN⁻, Cl⁻, NH₃, H₂O, RO⁻.</span></>} />
          </div>
          <div className="og-card">
            <table className="og-table"><tbody>
              <tr><td><b>Feature</b></td><td><b>Electrophile</b></td><td><b>Nucleophile</b></td></tr>
              <tr><td>Electron character</td><td>Electron deficient</td><td>Electron rich</td></tr>
              <tr><td>Role</td><td>Accepts electron pair</td><td>Donates electron pair</td></tr>
              <tr><td>Examples</td><td>H⁺, BF₃, NO₂⁺</td><td>OH⁻, CN⁻, NH₃, H₂O</td></tr>
            </tbody></table>
          </div>
          <Callout tone="amber" title="Two traps">Many electrophiles are positive, but <b>neutral</b> Lewis acids such as BF₃ and AlCl₃ are electrophiles too. A nucleophile can be <b>neutral</b> if it has a lone pair or π electrons: NH₃ and H₂O are nucleophiles.</Callout>
          <OrgFigure dir="reactions" file="rx-elec-nuc.webp" alt="Electrophiles and nucleophiles compared" caption="Electrophile and nucleophile: who gives and who takes" />
        </>
      ),
    },
    {
      id: "s4b", kind: "lab", title: "Sort the species",
      body: () => (
        <>
          <p>Ask one question: <b>does it have a pair to give, or room for a pair to take?</b> Sort eleven species.</p>
          <ENSorter />
        </>
      ),
    },
    {
      id: "s4c", kind: "lab", title: "Follow the curved arrows",
      body: () => (
        <>
          <p>Now watch the hand-over happen. Step through two reactions. The arrow always starts at a lone pair or a bond, and points at the atom that receives the electrons.</p>
          <ArrowSteps />
          <OrgFigure dir="reactions" file="rx-curved-arrows.webp" alt="Curved arrows in two mechanisms" caption="Two mechanisms with their curved arrows" />
        </>
      ),
    },
    {
      id: "s4d", kind: "lab", title: "Target practice",
      body: () => (
        <>
          <p>Where does a nucleophile attack? Look for the <b>δ+</b> atom, the one whose electrons are being pulled away by a more electronegative neighbour.</p>
          <AttackSite />
          <Tip mood="think">Electronegative atoms (O, Cl, Br) pull electrons and make their carbon partner δ+. That carbon is the target.</Tip>
        </>
      ),
    },
    {
      id: "s4e", kind: "watch", title: "Watch: electrophiles and nucleophiles",
      body: () => (
        <>
          <p>A short film that shows electron-pair donors and acceptors meeting, with curved arrows for NH₃ + H⁺ and OH⁻ + CH₃Br.</p>
          <OrgVideo title="Electrophiles and Nucleophiles" desc="Electron-pair acceptors and donors, and the curved arrows that join them." file="reactions/Electrophiles and Nucleophiles.mp4" />
        </>
      ),
    },
  ],
  checks: [
    { q: "Which of these is an electrophile?", options: ["OH⁻", "NH₃", "BF₃", "CN⁻"], correct: 2, explain: "BF₃ has an incomplete octet around boron, so it accepts an electron pair. The others have lone pairs to donate." },
    { q: "In NH₃ + H⁺ → NH₄⁺, the NH₃ is the", options: ["electrophile", "nucleophile", "free radical", "carbocation"], correct: 1, explain: "NH₃ donates its lone pair, so it is the nucleophile. H⁺ accepts the pair." },
    { q: "A nucleophile will attack a carbon that is", options: ["δ−", "δ+", "neutral and non-polar", "a free radical"], correct: 1, explain: "Nucleophiles are electron-rich, so they are attracted to electron-poor (δ+) carbon." },
  ],
};
