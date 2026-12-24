import { Tip, Callout, OrgVideo, OrgFigure } from "../Primitives.jsx";
import { MolSvg } from "../Mol.jsx";
import { MOL, zig } from "../mols.js";
import { ClassifyTree, GroupDex, FamilyTrain } from "../S2Widgets.jsx";

const ETHANE = { name: "ethane", ...zig([null, null]) };

const personalities = [
  { mol: ETHANE, hl: [], name: "Ethane", f: "C₂H₆", fg: "none (just C–C and C–H)", p: "A gas that hardly reacts. It mostly just burns.", tone: "sky" },
  { mol: MOL.ethanol, hl: [2], name: "Ethanol", f: "C₂H₅OH", fg: "–OH (alcohol)", p: "A liquid that mixes with water. Used in hand sanitiser and as a fuel.", tone: "amber" },
  { mol: MOL.ethanoicAcid, hl: [1, 2, 3], name: "Ethanoic acid", f: "CH₃COOH", fg: "–COOH (acid)", p: "Sour and acidic. It is the acid in vinegar.", tone: "coral" },
];

export const station2 = {
  id: "s2", n: 2, emoji: "🧭", color: "var(--sky)",
  title: "Sort the Zoo",
  hook: "Classify compounds, meet the functional groups, join a homologous family",
  blurb: "Open or closed? Saturated or not? Which group gives a molecule its personality?",
  scenes: [
    {
      id: "s2a", kind: "lab", title: "How do we sort millions of compounds?",
      body: () => (
        <>
          <p>Nobody can memorise millions of compounds, so chemists sort them. The first question is always: <b>is the carbon skeleton open or closed?</b></p>
          <div className="og-gridauto">
            <div className="og-card"><h4 style={{ color: "var(--sky)", marginBottom: 6 }}>Open-chain</h4><p style={{ marginBottom: 6 }}>Carbons in straight or branched chains.</p><p style={{ marginBottom: 0, color: "var(--mut)", fontSize: 20 }}><b>Saturated</b>: only C–C single bonds. <b>Unsaturated</b>: one or more C=C or C≡C.</p></div>
            <div className="og-card"><h4 style={{ color: "var(--amber)", marginBottom: 6 }}>Cyclic</h4><p style={{ marginBottom: 6 }}>Carbons joined into a ring.</p><p style={{ marginBottom: 0, color: "var(--mut)", fontSize: 20 }}><b>Homocyclic</b> (ring of only carbon): <b>alicyclic</b> (not aromatic, e.g. cyclohexane) or <b>aromatic</b> (delocalised π electrons, e.g. benzene). <b>Heterocyclic</b>: carbon plus N, O or S in the ring (pyridine, furan).</p></div>
          </div>
          <ClassifyTree />
          <OrgFigure file="or-classify-tree.webp" alt="Classification of organic compounds" caption="The classification tree on one page" />
        </>
      ),
    },
    {
      id: "s2b", kind: "story", title: "Same skeleton, different personality",
      body: () => (
        <>
          <p>A <b>functional group</b> is an atom or group of atoms that is responsible for the <b>characteristic reactions</b> of a compound. Two molecules with the same two-carbon skeleton can behave in completely different ways:</p>
          <div className="og-grid3" style={{ margin: "20px 0" }}>
            {personalities.map((x) => (
              <div key={x.name} className="og-card og-person">
                <div className="og-mol-box" style={{ minHeight: 120, marginBottom: 12 }}><MolSvg mol={x.mol} mode="condensed" hl={x.hl} hlColor="var(--amber)" maxW={200} label={x.name} /></div>
                <h4>{x.name}</h4>
                <div className="og-mono" style={{ color: "var(--lime)", margin: "2px 0 6px" }}>{x.f}</div>
                <p style={{ marginBottom: 6 }}><b>Group:</b> {x.fg}</p>
                <p style={{ marginBottom: 0, color: "var(--mut)", fontSize: 20 }}>{x.p}</p>
              </div>
            ))}
          </div>
          <Callout tone="sky" title="Why it matters">Learn the groups and you can predict how a new molecule behaves, even one you have never seen. That is why the next game is about collecting them.</Callout>
          <OrgFigure file="or-functional-groups.webp" alt="Functional groups" caption="The 13 functional groups in your syllabus" />
          <Tip>Skeleton = the body. Functional group = the personality. Same body, different personality, different compound.</Tip>
        </>
      ),
    },
    {
      id: "s2c", kind: "lab", title: "Collect the functional-group cards",
      body: () => (
        <>
          <p>Thirteen groups appear in your syllabus: alkene, alkyne, halo compound, alcohol, ether, aldehyde, ketone, carboxylic acid, ester, amine, amide, nitrile and nitro. Spot each one to put its card in your deck.</p>
          <GroupDex />
          <Callout tone="amber" title="Suffix shortcut"><b>–ol</b> alcohol · <b>–al</b> aldehyde · <b>–one</b> ketone · <b>–oic acid</b> carboxylic acid · <b>–ene</b> alkene · <b>–yne</b> alkyne · <b>–amine</b> amine. Learn the ending and you can read a name like a sentence.</Callout>
        </>
      ),
    },
    {
      id: "s2d", kind: "lab", title: "Families: homologous series",
      body: () => (
        <>
          <p>A <b>homologous series</b> is a family of compounds with the <b>same functional group</b> and the <b>same general formula</b>. Neighbouring members differ by exactly one <b>–CH₂–</b> unit, which is <b>14 u</b>.</p>
          <FamilyTrain />
          <Tip mood="think">If you know one member's chemistry, you know the whole family's. Chemists love homologous series because they save a lot of memorising.</Tip>
          <OrgFigure file="or-homologous.webp" alt="Homologous series" caption="Alkanes, alkenes, alkynes, alcohols and acids" />
        </>
      ),
    },
    {
      id: "s2e", kind: "watch", title: "Watch: carbon, classes and functional groups",
      body: () => (
        <>
          <p>A short film that ties the whole station together: why carbon is special, how compounds are classified and what each functional group looks like.</p>
          <OrgVideo title="Carbon and Functional Groups" desc="Tetravalency, catenation, classification and the common functional groups." file="organic/Carbon and Functional Groups.mp4" />
        </>
      ),
    },
  ],
  checks: [
    { q: "Which of these is an alicyclic (non-aromatic carbon ring) compound?", options: ["Benzene", "Pyridine", "But-1-ene", "Cyclohexane"], correct: 3, explain: "Cyclohexane is a ring of carbon atoms with only single bonds. Benzene is aromatic, pyridine is heterocyclic and but-1-ene is open-chain." },
    { q: "CH₃COCH₃ contains which functional group?", options: ["Ketone", "Aldehyde", "Ester", "Carboxylic acid"], correct: 0, explain: "A C=O between two carbons is a ketone. The compound is propanone." },
    { q: "Which pair belongs to the same homologous series?", options: ["CH₃OH and C₂H₅OH", "C₂H₅OH and CH₃OCH₃", "CH₄ and C₂H₄", "CH₃CHO and CH₃COOH"], correct: 0, explain: "Methanol and ethanol are both alcohols and differ by one CH₂. The other pairs have different groups or different general formulas." },
  ],
};
