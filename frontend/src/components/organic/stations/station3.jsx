import { Tip, Callout, OrgVideo, OrgFigure } from "../Primitives.jsx";
import { RootRace, NameMachine, NameDetective, FourWays } from "../S3Widgets.jsx";

const ROOT_ROWS = [["1", "meth"], ["2", "eth"], ["3", "prop"], ["4", "but"], ["5", "pent"], ["6", "hex"], ["7", "hept"], ["8", "oct"], ["9", "non"], ["10", "dec"]];
const SUFFIX_ROWS = [["–ane", "only single bonds", "propane"], ["–ene", "C=C", "prop-1-ene"], ["–yne", "C≡C", "propyne"], ["–ol", "alcohol, –OH", "ethanol"], ["–al", "aldehyde, –CHO", "ethanal"], ["–one", "ketone, C=O", "propanone"], ["–oic acid", "carboxylic acid, –COOH", "ethanoic acid"]];

export const station3 = {
  id: "s3", n: 3, emoji: "✏️", color: "var(--amber)",
  title: "Name & Draw",
  hook: "Read and write IUPAC names like a sentence, and draw them four ways",
  blurb: "A name is a recipe: how many carbons, what bonds, which group, where.",
  scenes: [
    {
      id: "s3a", kind: "story", title: "A name is a sentence, not a spell",
      body: () => (
        <>
          <p>IUPAC names look long, but every one is built from <b>three kinds of words</b>. Read it left to right and it tells you the structure.</p>
          <div className="og-anatomy">
            <span className="np-prefix">2-methyl</span><span className="np-root">but</span><span className="np-mid">an</span><span className="np-suffix">-1-ol</span>
          </div>
          <div className="og-grid4" style={{ margin: "6px 0 22px" }}>
            <div className="og-card tiny"><b className="np-prefix">side groups</b><br />methyl on carbon 2</div>
            <div className="og-card tiny"><b className="np-root">root</b><br />4 carbons in the longest chain</div>
            <div className="og-card tiny"><b className="np-mid">-an-</b><br />only single C–C bonds</div>
            <div className="og-card tiny"><b className="np-suffix">main group</b><br />–OH on carbon 1</div>
          </div>
          <div className="og-grid2">
            <div className="og-card">
              <h4 style={{ marginBottom: 8 }}>Word roots</h4>
              <div className="og-roots">{ROOT_ROWS.map(([n, r]) => <span key={n}><b>{n}</b> {r}</span>)}</div>
            </div>
            <div className="og-card">
              <h4 style={{ marginBottom: 8 }}>Endings (suffixes)</h4>
              <table className="og-table"><tbody>{SUFFIX_ROWS.map(([s, m, e]) => <tr key={s}><td><b className="og-mono">{s}</b></td><td>{m} <span style={{ color: "var(--dim)" }}>({e})</span></td></tr>)}</tbody></table>
            </div>
          </div>
          <RootRace />
        </>
      ),
    },
    {
      id: "s3b", kind: "lab", title: "The name machine",
      body: () => (
        <>
          <p>Here are the four steps chemists follow. The machine below does exactly the same, so watch what it does when you change something.</p>
          <ol className="og-steps">
            <li><b>Find the longest chain</b> that contains the main group. Its length gives the root.</li>
            <li><b>Number the carbons</b> from the end that gives the main group the <b>lowest number</b>. (Then the double/triple bond, then the side groups.)</li>
            <li><b>Name the side groups</b> (methyl, chloro, bromo) and put them in <b>alphabetical order</b>. Use di-, tri- for repeats.</li>
            <li><b>Assemble:</b> prefixes + root + bond ending + main-group ending, with locants (numbers) in the right places.</li>
          </ol>
          <NameMachine />
          <Callout tone="amber" title="Three rules that win marks">
            Lowest number to the <b>main group</b> first. Substituents are listed <b>alphabetically</b> (chloro before methyl), ignoring di-/tri-. Write numbers with hyphens and separate numbers with commas: <b className="og-mono">2,3-dimethylbutane</b>.
          </Callout>
        </>
      ),
    },
    {
      id: "s3c", kind: "lab", title: "Detective: name the skeleton",
      body: () => (
        <>
          <p>Now you do the thinking. The machine is switched off. You see the drawing, you choose the name. If you slip, you will see the four steps for that exact molecule.</p>
          <NameDetective />
          <Tip mood="think">Most mistakes happen at step 2: counting from the wrong end. Always ask, "which end gives the main group the smaller number?"</Tip>
        </>
      ),
    },
    {
      id: "s3d", kind: "lab", title: "One molecule, four ways to draw it",
      body: () => (
        <>
          <p>Chemists switch between <b>molecular</b>, <b>condensed</b>, <b>structural</b> and <b>skeletal</b> formulae depending on what they want to show. Skeletal drawings are the fastest, and you will use them all the time in later chapters.</p>
          <FourWays />
          <Callout tone="sky" title="Skeletal rules">Each line end or corner is a carbon. Hydrogens on carbon are not drawn. Atoms other than C and H are written (O, N, Cl…). Double and triple bonds are drawn as two or three lines.</Callout>
          <OrgFigure file="or-representations.webp" alt="Four ways to represent an organic molecule" caption="Molecular, condensed, structural and skeletal formulae" />
          <OrgFigure file="or-iupac.webp" alt="IUPAC naming steps" caption="IUPAC naming on one page" />
        </>
      ),
    },
    {
      id: "s3e", kind: "watch", title: "Watch: IUPAC naming step by step",
      body: () => (
        <>
          <p>This film walks through naming propane, 2-methylpropane, ethanol, propanone, prop-1-ene and 2-methylbutane with the numbering decisions explained.</p>
          <OrgVideo title="IUPAC Naming Step by Step" desc="Longest chain, lowest numbers, alphabetical prefixes and the main-group suffix." file="organic/IUPAC Naming Step by Step.mp4" />
        </>
      ),
    },
  ],
  checks: [
    { q: "What is the IUPAC name of CH₃CH(CH₃)CH₂CH₃?", options: ["Pentane", "2-Methylbutane", "3-Methylbutane", "Isobutane"], correct: 1, explain: "The longest chain has 4 carbons (butane) with a methyl on carbon 2. Numbering from the other end would give 3, which is higher." },
    { q: "The ending –oic acid tells you the compound contains which group?", options: ["–OH", "C=O inside the chain", "–COOH", "–CHO"], correct: 2, explain: "–oic acid is the suffix of a carboxylic acid, –COOH, for example propanoic acid." },
    { q: "In a name with chloro and methyl groups, which is written first?", options: ["The smaller locant always", "Methyl, because it has carbon", "Chloro, because it is first alphabetically", "Whichever is nearer the left"], correct: 2, explain: "Prefixes are listed alphabetically: chloro (c) comes before methyl (m)." },
  ],
};
