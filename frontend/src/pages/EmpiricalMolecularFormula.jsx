import { AlertTriangle } from "lucide-react";
import LessonShell from "../components/basic/LessonShell.jsx";
import { Section, Hero, Objectives, Activity, Worked, Beyond } from "../components/basic/Parts.jsx";
import { useMissions } from "../components/basic/useMissions.js";
import {
  FormulaHero, RecipeSimplifier, GoldenLab, FractionLab, MoleculeBuilder, MistakeHunt,
} from "../components/basic/FormulaWidgets.jsx";
import { VideoBlock, Figure, RevealList } from "../components/hydrogen/shared.jsx";
import { MiniQuiz, TrueFalse, Flashcards } from "../components/hydrogen/StudyWidgets.jsx";
import {
  sideNavItems, MISSIONS, objectives, comparisonRows, mistakes, flashcards, tfItems, midQuizData, fullQuizData,
  industryCards, practiceQuestions, higherEdBranches,
} from "../data/formulaData.js";

const quiz = {
  questions: fullQuizData,
  intro: "Five questions on the golden method and formulas.",
  passMsg: "You passed the Empirical & Molecular Formula quiz — the golden method is clicking into place.",
  failMsg: "Not quite — review the Golden Method and the fractional-ratio table, then try again.",
};

function Fig({ file, alt, caption }) {
  return <Figure folder="formula" file={file} alt={alt} caption={caption} />;
}

export default function EmpiricalMolecularFormula({ onBack, onViewBeyond, darkMode = true }) {
  const m = useMissions("valency_formula13_v1", MISSIONS);

  const hero = (
    <Hero
      id="emf-hero"
      unit="1.3"
      title={<><span className="o">Empirical</span> &amp; <span className="c">Molecular</span> Formula</>}
      sub="Percentage composition alone can't hand you a formula — you have to go through moles first. This is the golden method that turns raw lab data into real chemical formulas."
      chips={(
        <>
          <div className="pc-chip o">% → g → mol <span className="full">→ ratio → formula</span></div>
          <div className="pc-chip c">n = M ÷ E <span className="full">— molecular ÷ empirical mass</span></div>
        </>
      )}
      visual={<FormulaHero />}
    />
  );

  return (
    <LessonShell
      rootClass="bc-formula" darkMode={darkMode} onBack={onBack} icon="🧬" title="Empirical & Molecular Formula"
      navItems={sideNavItems} missions={m} quiz={quiz} hero={hero}
    >
      <Section id="emf-sec-obj" num="1" tag="Your mission" title="Learning objectives">
        <p>By the end of this lesson you will be able to:</p>
        <Objectives items={objectives} />
      </Section>

      <Section id="emf-sec-what" num="2" tag="Foundation" title="What are these formulas?">
        <p><b>Empirical formula</b> is the simplest whole-number ratio of atoms of each element in a compound. <b>Molecular formula</b> is the actual number of atoms of each element in one molecule.</p>
        <div className="pc-table-wrap">
          <table className="pc-table">
            <thead><tr><th>Compound</th><th>Empirical formula</th><th>Molecular formula</th></tr></thead>
            <tbody>
              {comparisonRows.map((r) => (
                <tr key={r.compound}><td>{r.compound}</td><td className="hl2">{r.empirical}</td><td className="hl">{r.molecular}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="pc-callout">
          <div className="pc-callout-label">Think of it like a recipe</div>
          <p>If a recipe uses 6 parts of one ingredient and 12 parts of another, the simplest ratio is 1 : 2 — you don&apos;t need to write &quot;6 and 12&quot; every time. Similarly, C₆H₁₂O₆ becomes CH₂O once every subscript is divided by 6.</p>
        </div>
        <Activity n="1" title="Find the repeating unit" done={m.has("recipe")}>
          <RecipeSimplifier onDone={() => m.win("recipe")} />
        </Activity>
        <Fig file="ef-what.webp" alt="Empirical and molecular formulae of five compounds" caption="Simplest ratio against actual count" />
      </Section>

      <Section id="emf-sec-method" num="3" tag="The golden method" title="Percentage → Mass → Mole → Ratio → Formula">
        <p>Six steps, always in this order. Walk three real compounds through every stage.</p>
        <Activity n="2" title="The golden method lab" done={m.has("golden")}>
          <GoldenLab onDone={() => m.win("golden")} />
        </Activity>
        <Fig file="ef-golden-method.webp" alt="Six steps from percentage to formula" caption="Follow the six steps in order" />
        <VideoBlock title="Finding the Empirical Formula" desc="From percentages to a formula." file="formula/Finding the Empirical Formula.mp4" />
      </Section>

      <Section id="emf-sec-worked1" num="4" tag="Step by step" title="Worked example — finding an empirical formula">
        <Worked
          q="A compound contains C = 40%, H = 6.67%, O = 53.33%. Find its empirical formula."
          steps={["Moles: C = 40/12 = 3.33, H = 6.67/1 = 6.67, O = 53.33/16 = 3.33", "Divide by smallest (3.33): C = 1, H = 2, O = 1"]}
          answer="Empirical formula = CH₂O"
        />
        <Fig file="ef-worked.webp" alt="Table that finds CH2O from percentage composition" caption="The same example as a table" />
      </Section>

      <Section id="emf-sec-fractions" num="5" tag="Very important" title="Fractional ratios">
        <p>Decimal subscripts can&apos;t be used. Multiply every ratio by a suitable small integer.</p>
        <Activity n="3" title="Clear the fraction" done={m.has("fraction")}>
          <FractionLab onDone={() => m.win("fraction")} />
        </Activity>
        <Fig file="ef-fractions.webp" alt="Table of multipliers for fractional ratios" caption="Which number to multiply by" />
      </Section>

      <Section id="emf-sec-worked2" num="6" tag="Step by step" title="Worked example — a simple 1:1 ratio">
        <Worked
          q="C = 92.3%, H = 7.7%. Find the empirical formula."
          steps={["Assume 100 g: C = 92.3 g, H = 7.7 g", "Moles: C = 92.3/12 = 7.69, H = 7.7/1 = 7.70", "Divide by 7.69 → approximately 1 : 1"]}
          answer="Empirical formula = CH"
        />
      </Section>

      <Section id="emf-sec-molecular" num="7" tag="Try it yourself" title="Molecular formula — the easy method">
        <p>n = molecular mass ÷ empirical formula mass, then multiply every subscript in the empirical formula by n. Pick an empirical formula and drag the molecular-mass slider.</p>
        <Activity n="4" title="Molecule builder" done={m.has("builder")}>
          <MoleculeBuilder onDone={() => m.win("builder")} />
        </Activity>
        <Fig file="ef-molecular.webp" alt="Finding the molecular formula using n" caption="Find n, then multiply" />
        <VideoBlock title="From Empirical to Molecular Formula" desc="Find n, then multiply." file="formula/From Empirical to Molecular Formula.mp4" />
      </Section>

      <Section id="emf-sec-combined" num="8" tag="Putting it together" title="Combined &amp; higher-order examples">
        <Worked
          q="C = 40%, H = 6.67%, O = 53.33%; molecular mass = 180. Find both formulas."
          steps={["Empirical formula = CH₂O. Empirical formula mass = 30.", "n = 180/30 = 6"]}
          answer="Molecular formula = C₆H₁₂O₆"
        />
        <Worked
          q="A compound contains C = 54.55%, H = 9.09%, O = 36.36%. Molecular mass = 88. Find both formulas."
          steps={["Moles: C = 54.55/12 = 4.55, H = 9.09/1 = 9.09, O = 36.36/16 = 2.27", "Divide by 2.27 → ratio 2 : 4 : 1 → Empirical formula = C₂H₄O (mass 44)", "n = 88/44 = 2"]}
          answer="Molecular formula = C₄H₈O₂"
        />
      </Section>

      <Section id="emf-sec-mistakes" num="9" tag="Watch out" title="Common student mistakes">
        <div className="bc-mistakes">
          {mistakes.map((t) => (
            <div className="bc-mistake" key={t}><AlertTriangle size={22} /><span>{t}</span></div>
          ))}
        </div>
        <Activity n="5" title="Catch the mistake" done={m.has("mistake")}>
          <MistakeHunt onDone={() => m.win("mistake")} />
        </Activity>
        <Fig file="ef-mistakes.webp" alt="Common mistakes and the correct method" caption="Wrong way and right way" />
      </Section>

      <Section id="emf-sec-industry" num="10" tag="Why it matters" title="Industrial applications">
        <p>Composition analysis isn&apos;t just an exam topic — it&apos;s how industries verify what&apos;s actually in a product.</p>
        <div className="pc-industry-scroll">
          {industryCards.map((c) => (
            <div className="pc-industry-card" key={c.num}>
              <span className="pc-ic-num">{c.num}</span><h4>{c.title}</h4><p>{c.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="emf-sec-practice" num="11" tag="Your turn" title="Practice on your own">
        <p>Work these out in a notebook first, then reveal the answer.</p>
        <RevealList items={practiceQuestions} />
      </Section>

      <Section id="emf-sec-mindmap" num="12" tag="Looking ahead" title="Where this topic is used in higher education">
        <p>A quick map of the degrees and careers that build directly on empirical and molecular formula skills.</p>
        <div className="pc-mm-wrap">
          <div className="pc-mm-hub-row"><div className="pc-mm-hub">Where formula skills lead</div></div>
          <div className="pc-mm-connector"><div className="pc-mm-v" /></div>
          <div className="pc-mm-tree">
            {higherEdBranches.map((b) => (
              <div className="pc-mm-row" key={b.title}>
                <span className="pc-mm-tick" />
                <div className={`pc-mm-box ${b.c}`}><h4>{b.title}</h4><p>{b.desc}</p></div>
              </div>
            ))}
          </div>
        </div>
        <Beyond onViewBeyond={onViewBeyond} topic="empirical and molecular formulae" />
      </Section>

      <Section id="emf-sec-play" num="13" tag="Play and revise" title="Revision games">
        <h3>True or false?</h3>
        <TrueFalse items={tfItems} />
        <h3>Flip cards</h3>
        <Flashcards cards={flashcards} />
      </Section>

      <Section id="emf-sec-quiz" num="14" tag="Check yourself" title="Quick quiz">
        <p>Five questions on the golden method and formula conversions. No pressure — you can retry.</p>
        <MiniQuiz data={midQuizData} />
      </Section>
    </LessonShell>
  );
}
