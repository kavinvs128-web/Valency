import LessonShell from "../components/basic/LessonShell.jsx";
import { Section, Hero, Objectives, Activity, Worked, Beyond } from "../components/basic/Parts.jsx";
import { useMissions } from "../components/basic/useMissions.js";
import {
  MoleHero, CountingChallenge, MoleJourney, MolarMassBuilder, MoleBalance, RatioReactor, MemoryMatch,
} from "../components/basic/MoleWidgets.jsx";
import { VideoBlock, Figure, RevealList } from "../components/hydrogen/shared.jsx";
import { MiniQuiz, TrueFalse, Flashcards } from "../components/hydrogen/StudyWidgets.jsx";
import {
  sideNavItems, MISSIONS, objectives, flashcards, tfItems, midQuizData, fullQuizData, industryCards, practiceQuestions, careerMapRows,
} from "../data/moleData.js";

const quiz = {
  questions: fullQuizData,
  intro: "Five questions on the mole concept.",
  passMsg: "You passed the Mole Concept quiz — mass, moles and particles are clicking into place.",
  failMsg: "Not quite — review the four formulas and the worked examples, then try again.",
};

function Fig({ file, alt, caption }) {
  return <Figure folder="mole" file={file} alt={alt} caption={caption} />;
}

export default function MoleConcept({ onBack, onViewBeyond, darkMode = true }) {
  const m = useMissions("valency_mole12_v1", MISSIONS);

  const hero = (
    <Hero
      id="mc-hero"
      unit="1.2"
      title={<><span className="o">Mole</span> <span className="c">Concept</span></>}
      sub="Atoms and molecules are far too small to count one by one. The mole is the counting unit chemists invented instead — connecting mass, particles, and chemical equations with just a handful of formulas."
      chips={(
        <>
          <div className="pc-chip o">1 mol <span className="full">= 6.022 × 10²³ particles</span></div>
          <div className="pc-chip c"><span>N<sub>A</sub></span> <span className="full">— the Avogadro constant</span></div>
        </>
      )}
      visual={<MoleHero />}
    />
  );

  return (
    <LessonShell
      rootClass="bc-mole" darkMode={darkMode} onBack={onBack} icon="⚗️" title="Mole Concept"
      navItems={sideNavItems} missions={m} quiz={quiz} hero={hero}
    >
      <Section id="mc-sec-obj" num="1" tag="Your mission" title="Learning objectives">
        <p>By the end of this lesson you will be able to:</p>
        <Objectives items={objectives} />
      </Section>

      <Section id="mc-sec-what" num="2" tag="Foundation" title="What is a mole?">
        <p>Just as a <b>dozen</b> always means 12 objects, a <b>mole</b> always means a fixed number of particles — no matter what those particles are.</p>
        <div className="pc-callout">
          <div className="pc-callout-label">The comparison</div>
          <p className="bc-eq">1 dozen = 12 objects</p>
          <p className="bc-eq">1 mole = 6.022 × 10²³ particles</p>
        </div>
        <p><span className="bc-tag o">N<sub>A</sub> = 6.022 × 10²³ mol⁻¹</span> <span className="bc-tag c">particles can be atoms, molecules, ions or electrons</span></p>
        <Activity n="1" title="Just how big is a mole?" done={m.has("count")}>
          <CountingChallenge onDone={() => m.win("count")} />
        </Activity>
        <Fig file="mc-what.webp" alt="A mole compared with a dozen" caption="A counting unit for very small things" />
        <VideoBlock title="Meet the Mole" desc="A counting unit, and what one mole weighs." file="mole/_Meet the Mole.mp4" />
      </Section>

      <Section id="mc-sec-formulas" num="3" tag="Must remember" title="The four formulas">
        <p>Every mole-concept question is really just one of these four rearranged.</p>
        <div className="pc-formula-grid">
          <div className="pc-formula-card o"><div className="lbl">① Number of moles</div><div className="f">n = m ÷ M</div><div className="s">mass ÷ molar mass</div></div>
          <div className="pc-formula-card g"><div className="lbl">② Mass</div><div className="f">m = n × M</div><div className="s">moles × molar mass</div></div>
          <div className="pc-formula-card c"><div className="lbl">③ Number of particles</div><div className="f">N = n × N<sub>A</sub></div><div className="s">moles × Avogadro constant</div></div>
          <div className="pc-formula-card o"><div className="lbl">④ Moles from particles</div><div className="f">n = N ÷ N<sub>A</sub></div><div className="s">particles ÷ Avogadro constant</div></div>
        </div>
        <Fig file="mc-map.webp" alt="Mole map linking mass, moles and particles" caption="Mass, moles and particles" />
      </Section>

      <Section id="mc-sec-stage" num="4" tag="See it happen" title="Mass → Moles → Particles">
        <p>This is the golden sequence behind every mole calculation. Walk a sample through it, station by station.</p>
        <Activity n="2" title="The mole journey" done={m.has("journey")}>
          <MoleJourney onDone={() => m.win("journey")} />
        </Activity>
        <VideoBlock title="Mass, Moles and Particles" desc="Follow 22 g of CO₂ across the mole map." file="mole/Mass Moles and Particles.mp4" />
      </Section>

      <Section id="mc-sec-molar" num="5" tag="Add it up" title="Molar mass">
        <p>The <b>molar mass</b> is the mass of one mole, in grams per mole. Add the atomic masses of every atom in the formula.</p>
        <Activity n="3" title="Build the molecule" done={m.has("molar")}>
          <MolarMassBuilder onDone={() => m.win("molar")} />
        </Activity>
        <Fig file="mc-molar-mass.webp" alt="Molar masses of six substances" caption="One mole of six common substances" />
      </Section>

      <Section id="mc-sec-calculator" num="6" tag="Try it yourself" title="The mole balance">
        <p>Pick a substance, drag the mass slider, and watch the moles and particle count update live.</p>
        <Activity n="4" title="Weigh out two moles" done={m.has("balance")}>
          <MoleBalance onDone={() => m.win("balance")} />
        </Activity>
      </Section>

      <Section id="mc-sec-worked" num="7" tag="Step by step" title="Worked examples">
        <Worked q="Find the number of moles in 18 g of H₂O" steps={["Molar mass of H₂O = 2(H) + 1(O)", "Molar mass of H₂O = 2(1) + 16 = 18 g mol⁻¹", "n = m ÷ M = 18 ÷ 18"]} answer="n = 1 mol" />
        <Worked q="Find the mass of 2 moles of CO₂" steps={["Molar mass of CO₂ = 1(C) + 2(O)", "Molar mass of CO₂ = 12 + 2(16) = 44 g mol⁻¹", "m = n × M = 2 × 44"]} answer="m = 88 g" />
        <Worked q="22 g of CO₂ — find the moles, then the number of molecules" steps={["n = m ÷ M = 22 ÷ 44 = 0.5 mol", "N = n × Nₐ = 0.5 × 6.022 × 10²³"]} answer="N = 3.011 × 10²³ molecules" />
        <Fig file="mc-worked.webp" alt="22 g of carbon dioxide converted to moles and molecules" caption="Grams to moles to molecules" />
      </Section>

      <Section id="mc-sec-equations" num="8" tag="Reactions" title="Mole and chemical equations">
        <p>The coefficients in a balanced equation are mole ratios — that&apos;s the entire basis of stoichiometry.</p>
        <Activity n="5" title="The ratio reactor" done={m.has("reactor")}>
          <RatioReactor onDone={() => m.win("reactor")} />
        </Activity>
        <p><span className="bc-tag o">2 mol H₂</span> + <span className="bc-tag o">1 mol O₂</span> → <span className="bc-tag c">2 mol H₂O</span></p>
        <Fig file="mc-equation.webp" alt="Hydrogen and oxygen forming water in mole ratio 2 to 1 to 2" caption="Coefficients are mole ratios" />
        <div className="pc-callout purple">
          <div className="pc-callout-label">Ammonia synthesis · Haber process</div>
          <p className="bc-eq big">N₂ + 3H₂ → 2NH₃</p>
          <p>Mole ratio <b>N₂ : H₂ : NH₃ = 1 : 3 : 2</b> — this tells a fertilizer plant exactly how much nitrogen and hydrogen to feed in.</p>
        </div>
        <Fig file="mc-haber.webp" alt="Nitrogen and hydrogen forming ammonia in ratio 1 to 3 to 2" caption="The Haber process ratio" />
      </Section>

      <Section id="mc-sec-industry" num="9" tag="Why it matters" title="The mole concept in industry">
        <p>Raw materials → chemical reaction → product — every industrial process runs on mole calculations to get this right.</p>
        <div className="pc-industry-scroll">
          {industryCards.map((c) => (
            <div className="pc-industry-card" key={c.num}>
              <span className="pc-ic-num">{c.num}</span><h4>{c.title}</h4><p className="bc-card-eq">{c.eq}</p><p>{c.use}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="mc-sec-practice" num="10" tag="Your turn" title="Practice on your own">
        <p>Work these out in a notebook first, then reveal the answer.</p>
        <RevealList items={practiceQuestions} />
      </Section>

      <Section id="mc-sec-mindmap" num="11" tag="Looking ahead" title="Your future plan">
        <p>A quick-glance map of where mastering the mole concept leads — courses, exams, jobs in India and abroad, and the industries and skills behind them. Head to the full career roadmap below for verified figures and details.</p>
        <div className="pc-mm-wrap">
          <div className="pc-mm-hub-row"><div className="pc-mm-hub">Mole concept careers</div></div>
          <div className="pc-mm-connector"><div className="pc-mm-v" /></div>
          <div className="pc-mm-tree">
            {careerMapRows.map((r) => (
              <div className="pc-mm-row" key={r.id}>
                <span className="pc-mm-tick" />
                <div className={`pc-mm-box ${r.c}`}>
                  <h4>{r.title}</h4>
                  {r.badge && <span className={`bc-badge ${r.badge.tone}`}>{r.badge.text}</span>}
                  <p>{r.items}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <Beyond onViewBeyond={onViewBeyond} topic="the mole concept" />
      </Section>

      <Section id="mc-sec-play" num="12" tag="Play and revise" title="Revision games">
        <p>Flip two tiles at a time and pair each formula with its meaning. Clear the board in as few moves as possible.</p>
        <Activity n="6" title="Formula match-up" done={m.has("match")}>
          <MemoryMatch onDone={() => m.win("match")} />
        </Activity>
        <h3>True or false?</h3>
        <TrueFalse items={tfItems} />
        <h3>Flip cards</h3>
        <Flashcards cards={flashcards} />
      </Section>

      <Section id="mc-sec-quiz" num="13" tag="Check yourself" title="Quick quiz">
        <p>Five questions on the core formulas. No pressure — you can retry.</p>
        <MiniQuiz data={midQuizData} />
      </Section>
    </LessonShell>
  );
}
