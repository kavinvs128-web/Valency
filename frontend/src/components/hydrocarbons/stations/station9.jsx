import { Tip, Callout, OrgVideo, OrgFigure } from "../../organic/Primitives.jsx";
import { SubstitutionStepper, ReactionWheel, DirectorLab } from "../H9Widgets.jsx";
import { Quick } from "../hcKit.jsx";

const REAGENTS = [
  { q: "Which reagents nitrate benzene?", options: ["conc. HNO₃ + conc. H₂SO₄", "Cl₂ + FeCl₃", "CH₃Cl + AlCl₃", "fuming H₂SO₄"], a: 0, why: "A mixture of concentrated nitric and sulphuric acids makes the nitronium ion NO₂⁺." },
  { q: "Benzene + CH₃Cl in the presence of AlCl₃ gives", options: ["chlorobenzene", "toluene", "nitrobenzene", "cyclohexane"], a: 1, why: "Friedel–Crafts alkylation puts an alkyl group on the ring: C₆H₆ + CH₃Cl → C₆H₅CH₃ + HCl." },
  { q: "The catalyst commonly used for chlorination of benzene is", options: ["FeCl₃", "Ni", "NaOH", "CaO"], a: 0, why: "Anhydrous FeCl₃ polarises Cl₂ so that it behaves as an electrophile." },
  { q: "Benzene + CH₃COCl / AlCl₃ gives", options: ["toluene", "benzoic acid", "acetophenone (C₆H₅COCH₃)", "chlorobenzene"], a: 2, why: "Friedel–Crafts acylation attaches an acyl group (CH₃CO–) to the ring." },
  { q: "Benzene + SO₃ in fuming H₂SO₄ gives", options: ["benzenesulphonic acid", "nitrobenzene", "phenol", "sulphur dioxide"], a: 0, why: "Sulphonation replaces H by SO₃H: C₆H₆ + SO₃ → C₆H₅SO₃H." },
  { q: "Benzene mostly undergoes substitution rather than addition because", options: ["it has no double bonds", "substitution preserves the aromatic ring", "it is ionic", "addition is impossible with any reagent"], a: 1, why: "Substituting an H keeps the delocalised π system intact. Addition would destroy about 150 kJ/mol of stabilisation." },
];

const DIRECT = [
  { q: "Nitration of nitrobenzene gives mainly", options: ["1,2-dinitrobenzene", "1,3-dinitrobenzene (meta)", "1,4-dinitrobenzene", "no reaction at all"], a: 1, why: "–NO₂ is electron-withdrawing and meta directing, so the second NO₂ goes to the meta position." },
  { q: "Chlorination of toluene (Cl₂, FeCl₃) gives mainly", options: ["meta-chlorotoluene", "ortho- and para-chlorotoluene", "only the meta product", "benzene"], a: 1, why: "The methyl group is electron-donating, so it directs the incoming group to ortho and para." },
  { q: "Why are halogens on benzene deactivating but ortho/para directing?", options: ["−I withdraws electrons overall, but a lone pair donates (+R) at o/p", "They donate electrons by induction", "They have no lone pairs", "They make the ring aromatic"], a: 0, why: "Inductive withdrawal makes the ring less reactive, but resonance donation from the lone pair enriches the ortho and para positions." },
  { q: "Sulphonation of benzoic acid (C₆H₅COOH) goes mainly to the", options: ["ortho position", "para position", "meta position", "no position"], a: 2, why: "–COOH is electron-withdrawing and meta directing." },
  { q: "Which group is a meta director?", options: ["–OH", "–CH₃", "–Cl", "–CHO"], a: 3, why: "–CHO withdraws electrons by resonance and induction, so it is deactivating and meta directing." },
  { q: "Nitration of phenol gives mainly", options: ["meta-nitrophenol", "ortho- and para-nitrophenol", "no products", "nitrobenzene"], a: 1, why: "–OH is a strong electron donor (+R), activating and o/p directing." },
];

const FAMILIES = [
  { q: "A hydrocarbon decolourises bromine water and adds H₂ with Ni, and its carbons are sp². It is an", options: ["alkane", "alkene", "alkyne", "arene"], a: 1, why: "Decolourising bromine and adding H₂ show C=C or C≡C, and sp² carbons point to an alkene." },
  { q: "A hydrocarbon reacts with Cl₂ only in UV light, by substitution, and does not decolourise bromine. It is an", options: ["alkane", "alkene", "alkyne", "arene"], a: 0, why: "Free-radical substitution in UV light is the hallmark of alkanes." },
  { q: "A hydrocarbon releases H₂ with sodium and decolourises bromine. It is a", options: ["alkane", "alkene", "terminal alkyne", "arene"], a: 2, why: "Acidic sp C–H (reacts with Na) plus a triple bond (decolourises bromine) means a terminal alkyne." },
  { q: "A hydrocarbon does not decolourise bromine, but reacts with conc. HNO₃/H₂SO₄ to give a nitro compound. It is an", options: ["alkane", "alkene", "alkyne", "arene (benzene)"], a: 3, why: "Resisting addition but undergoing electrophilic substitution is typical of benzene." },
];

export const station9 = {
  id: "s9", n: 9, emoji: "🎯", color: "var(--amber)",
  title: "Substituting the Ring",
  hook: "Electrophiles attack benzene, and groups steer the next one",
  blurb: "Follow the nitration mechanism, tour five reactions and predict where new groups go.",
  scenes: [
    {
      id: "s9a", kind: "story", title: "Electrophilic substitution",
      body: () => (
        <>
          <p>Benzene's π cloud is rich in electrons, so it is attacked by <b>electrophiles</b>. But the aromatic ring is precious, so the reaction ends with H being <b>replaced</b>, not with a new group added across the ring. That is <b>electrophilic aromatic substitution</b>.</p>
          <div className="og-card">
            <table className="og-table"><tbody>
              <tr><td><b>Reaction</b></td><td><b>Equation</b></td></tr>
              <tr><td>Nitration</td><td className="og-mono">C₆H₆ + HNO₃ —conc. H₂SO₄→ C₆H₅NO₂ + H₂O</td></tr>
              <tr><td>Sulphonation</td><td className="og-mono">C₆H₆ + SO₃ —fuming H₂SO₄→ C₆H₅SO₃H</td></tr>
              <tr><td>Halogenation</td><td className="og-mono">C₆H₆ + Cl₂ —FeCl₃→ C₆H₅Cl + HCl</td></tr>
              <tr><td>Friedel–Crafts alkylation</td><td className="og-mono">C₆H₆ + CH₃Cl —AlCl₃→ C₆H₅CH₃ + HCl</td></tr>
              <tr><td>Friedel–Crafts acylation</td><td className="og-mono">C₆H₆ + CH₃COCl —AlCl₃→ C₆H₅COCH₃ + HCl</td></tr>
            </tbody></table>
          </div>
          <Callout tone="sky" title="Combustion too">Like other hydrocarbons, benzene burns: 2 C₆H₆ + 15 O₂ → 12 CO₂ + 6 H₂O. With its high carbon content it burns with a sooty flame, and it is a flammable, volatile liquid.</Callout>
          <OrgFigure dir="hydrocarbons" file="hc-benzene-reactions.webp" alt="Electrophilic substitution reactions of benzene" caption="Five substitutions, one mechanism" />
        </>
      ),
    },
    {
      id: "s9b", kind: "lab", title: "Follow the mechanism",
      body: () => (
        <>
          <p>Nitration is the model. Watch the ring lose its aromaticity for an instant and win it back.</p>
          <SubstitutionStepper />
        </>
      ),
    },
    {
      id: "s9c", kind: "lab", title: "Five reactions, one pattern",
      body: () => (
        <>
          <p>Each substitution needs a reagent that makes an electrophile. Tour all five, then test yourself.</p>
          <ReactionWheel />
          <Quick tag="Practice" title="Match reagents and products" sub="Five right answers earn the XP." items={REAGENTS} awardKey="s9.reagents" need={5} />
        </>
      ),
    },
    {
      id: "s9d", kind: "lab", title: "Where does the next group go?",
      body: () => (
        <>
          <p>If the ring already carries a substituent, it <b>steers</b> the new one. Groups that push electrons in direct to <b>ortho and para</b>; groups that pull electrons out direct to <b>meta</b>.</p>
          <DirectorLab />
          <Tip mood="think">One exception to learn: halogens. They are <b>deactivating</b> (the ring reacts more slowly than benzene) and yet <b>ortho/para directing</b>.</Tip>
        </>
      ),
    },
    {
      id: "s9e", kind: "lab", title: "Predict the major product",
      body: () => (
        <>
          <p>The exam question: given a substituted benzene and a reagent, where does the new group go?</p>
          <Quick tag="Prediction" title="Directing effects" sub="Five right answers earn the XP." items={DIRECT} awardKey="s9.direct" need={5} />
        </>
      ),
    },
    {
      id: "s9f", kind: "lab", title: "The big comparison",
      body: () => (
        <>
          <p>Put all four families side by side, then identify an unknown hydrocarbon from its behaviour.</p>
          <div className="og-card">
            <table className="og-table"><tbody>
              <tr><td><b>Feature</b></td><td><b>Alkanes</b></td><td><b>Alkenes</b></td><td><b>Alkynes</b></td><td><b>Benzene</b></td></tr>
              <tr><td>Bond</td><td>C–C single</td><td>C=C</td><td>C≡C</td><td>delocalised ring</td></tr>
              <tr><td>General formula*</td><td>CₙH₂ₙ₊₂</td><td>CₙH₂ₙ</td><td>CₙH₂ₙ₋₂</td><td>C₆H₆</td></tr>
              <tr><td>Hybridisation</td><td>sp³</td><td>sp²</td><td>sp</td><td>sp²</td></tr>
              <tr><td>Typical reaction</td><td>substitution (radical)</td><td>addition</td><td>addition</td><td>electrophilic substitution</td></tr>
              <tr><td>Example</td><td>ethane</td><td>ethene</td><td>ethyne</td><td>benzene</td></tr>
            </tbody></table>
          </div>
          <p className="hc-small">*Open-chain compounds with one relevant multiple bond.</p>
          <Quick tag="Detective" title="Which family is the unknown?" sub="Three right answers earn the XP." items={FAMILIES} awardKey="s9.family" need={3} />
        </>
      ),
    },
    {
      id: "s9g", kind: "watch", title: "Watch: benzene and electrophilic substitution",
      body: () => (
        <>
          <p>A short film on benzene's delocalised ring, Hückel's rule, the nitration mechanism and the directing effects of substituents.</p>
          <OrgVideo title="Benzene and Electrophilic Substitution" desc="Aromaticity, the arenium ion mechanism, and ortho/para and meta directors." file="hydrocarbons/Benzene and Electrophilic Substitution.mp4" />
        </>
      ),
    },
  ],
  checks: [
    { q: "The nitro group (–NO₂) on benzene is generally", options: ["ortho/para directing", "meta directing", "activating", "neutral"], correct: 1, explain: "–NO₂ withdraws electrons strongly, so it deactivates the ring and directs new groups to the meta position." },
    { q: "Halogens on benzene are", options: ["activating meta directors", "deactivating ortho/para directors", "activating ortho/para directors", "always meta directors"], correct: 1, explain: "They withdraw electrons by induction (so deactivate) but donate lone-pair density by resonance (so direct ortho/para)." },
    { q: "The electrophile in the nitration of benzene is", options: ["NO₃⁻", "NO₂⁺", "H₂SO₄", "HSO₄⁻"], correct: 1, explain: "Concentrated H₂SO₄ and HNO₃ generate the nitronium ion NO₂⁺, which is attacked by the ring." },
  ],
};
