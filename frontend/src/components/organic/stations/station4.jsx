import { Tip, Callout, OrgVideo, OrgFigure, FlipCard } from "../Primitives.jsx";
import { IsomerFactory, TwinSpotter, DoorLock, ChiralFinder, Enantiomers } from "../S4Widgets.jsx";

const TYPES = [
  { t: "Chain", d: "Different carbon skeleton", e: "butane / 2-methylpropane", tone: "lime" },
  { t: "Position", d: "Group or bond on a different carbon", e: "propan-1-ol / propan-2-ol", tone: "sky" },
  { t: "Functional", d: "Different functional group", e: "ethanol / methoxymethane", tone: "amber" },
  { t: "Metamerism", d: "Different groups on each side of the same functional atom", e: "ethoxyethane / methoxypropane", tone: "coral" },
  { t: "Tautomerism", d: "Two forms that quickly convert by moving an H", e: "propanone / prop-1-en-2-ol", tone: "violet" },
];

export const station4 = {
  id: "s4", n: 4, emoji: "👯", color: "var(--violet)",
  title: "Isomer Twins",
  hook: "Same formula, different molecules. Find them, name them, tell them apart",
  blurb: "One formula can hide many compounds. Learn the seven kinds of twins.",
  scenes: [
    {
      id: "s4a", kind: "story", title: "Same formula, different compound",
      body: () => (
        <>
          <p><b>Isomers</b> are compounds with the <b>same molecular formula</b> but a <b>different arrangement of atoms</b>. Different arrangement means different properties. For example, ethanol and methoxymethane are both C₂H₆O, but one is a liquid you can mix with water and the other is a gas.</p>
          <div className="og-tree">
            <div className="og-tree-root">Isomerism</div>
            <div className="og-tree-row">
              <div className="og-tree-col"><div className="og-tree-node a">Structural<small>different connectivity</small></div></div>
              <div className="og-tree-col"><div className="og-tree-node b">Stereo<small>same connectivity, different 3D</small></div></div>
            </div>
          </div>
          <h4 style={{ margin: "18px 0 10px" }}>Structural isomers (tap to flip)</h4>
          <div className="og-gridauto">
            {TYPES.map((x) => (
              <FlipCard key={x.t} tone={x.tone}
                front={<><b>{x.t}</b><span className="hint">tap to flip</span></>}
                back={<><span>{x.d}</span><b className="og-mono" style={{ fontSize: 17 }}>{x.e}</b></>} />
            ))}
          </div>
          <h4 style={{ margin: "22px 0 10px" }}>Stereoisomers</h4>
          <div className="og-grid2">
            <div className="og-card"><h4 style={{ color: "var(--violet)" }}>Geometrical (cis–trans)</h4><p style={{ marginBottom: 0 }}>Same-side and opposite-side arrangements around a C=C that cannot rotate.</p></div>
            <div className="og-card"><h4 style={{ color: "var(--violet)" }}>Optical (enantiomers)</h4><p style={{ marginBottom: 0 }}>Mirror images that cannot be superimposed, because of a chiral carbon.</p></div>
          </div>
          <OrgFigure file="or-isomer-tree.webp" alt="Types of isomerism" caption="The isomerism family tree" />
        </>
      ),
    },
    {
      id: "s4b", kind: "lab", title: "Build the isomer factory",
      body: () => (
        <>
          <p>A good chemist never trusts a drawing at first sight: the same compound can be drawn bent, flipped or turned. <b>Rotation of a drawing never creates a new isomer.</b> Only a different connection does.</p>
          <IsomerFactory />
          <Tip mood="think">Trick: count the neighbours of each carbon, and follow the chain from a free end. If both drawings give the same path, they are the same molecule.</Tip>
        </>
      ),
    },
    {
      id: "s4c", kind: "lab", title: "Twin spotter",
      body: () => (
        <>
          <p>Name the relationship. The five structural types are in the cards you just flipped.</p>
          <TwinSpotter />
        </>
      ),
    },
    {
      id: "s4d", kind: "lab", title: "Stereo: locked doors and mirror hands",
      body: () => (
        <>
          <p>Stereoisomers have the <b>same connectivity</b> but are different in 3D. There are two big ideas, and each has a simple test.</p>
          <DoorLock />
          <ChiralFinder />
          <Enantiomers />
          <Callout tone="violet" title="Two tests to remember"><b>Cis–trans:</b> a C=C with two different groups on each carbon. <b>Optical:</b> a carbon with four different groups (a chiral centre). A 50:50 mixture of two enantiomers is a <b>racemic mixture</b>, which does not rotate plane-polarised light.</Callout>
          <OrgFigure file="or-stereo.webp" alt="Stereoisomerism" caption="Cis–trans and optical isomers" />
        </>
      ),
    },
    {
      id: "s4e", kind: "watch", title: "Watch: isomerism, structural and stereo",
      body: () => (
        <>
          <p>A film that shows the chain, position, functional, cis–trans and optical isomers side by side, with molecules turning in 3D.</p>
          <OrgVideo title="Isomerism: Structural and Stereo" desc="Chain, position, functional, metamerism, tautomerism, cis–trans and optical isomers." file="organic/Isomerism Structural and Stereo.mp4" />
        </>
      ),
    },
  ],
  checks: [
    { q: "Butane and 2-methylpropane are", options: ["Position isomers", "Functional isomers", "Chain isomers", "The same compound"], correct: 2, explain: "Both are C₄H₁₀. One is a straight chain and one is branched, so they are chain isomers." },
    { q: "Which of these can show cis–trans isomerism?", options: ["Propene", "But-2-ene", "2-Methylpropene", "1,1-Dichloroethene"], correct: 1, explain: "In but-2-ene each C=C carbon has an H and a CH₃ (two different groups). In the others one carbon has two identical groups." },
    { q: "A carbon with four different groups is called", options: ["A chiral centre", "A functional group", "A tautomer", "A racemic centre"], correct: 0, explain: "A chiral (asymmetric) centre gives two mirror-image forms called enantiomers." },
  ],
};
