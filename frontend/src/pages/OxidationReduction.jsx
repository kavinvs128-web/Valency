import LessonShell from "../components/basic/LessonShell.jsx";
import { Section, Hero, Objectives, Activity, Worked, Beyond } from "../components/basic/Parts.jsx";
import { useMissions } from "../components/basic/useMissions.js";
import { RedoxHero, ElectronLab, OilRigSorter, AgentSpotter, OxNumberBuilder, TwoRoles } from "../components/basic/RedoxWidgets.jsx";
import { VideoBlock, Figure, RevealList } from "../components/hydrogen/shared.jsx";
import { MiniQuiz, TrueFalse, Flashcards } from "../components/hydrogen/StudyWidgets.jsx";
import {
  sideNavItems, MISSIONS, objectives, flashcards, tfItems, midQuizData, fullQuizData, industryCards, practiceQuestions,
} from "../data/redoxData.js";
import careerMap from "../assets/oxidation-career-map.webp";

const quiz = {
  questions: fullQuizData,
  intro: "Five questions to lock in what you've learned.",
  passMsg: "You passed the Oxidation & Reduction quiz — you have a solid understanding of redox reactions, oxidation numbers, and agents.",
  failMsg: "Not quite — review the sections on OIL RIG, oxidation numbers, and disproportionation, then try again.",
};

function Fig({ file, alt, caption }) {
  return <Figure folder="redox" file={file} alt={alt} caption={caption} />;
}

export default function OxidationReduction({ onBack, onViewBeyond, darkMode = true }) {
  const m = useMissions("valency_redox11_v1", MISSIONS);

  const hero = (
    <Hero
      id="or-hero"
      unit="1.1"
      title={<><span className="o">Oxidation</span> &amp; <span className="c">Reduction</span></>}
      sub="Every redox reaction is really just electrons moving house. Learn to spot who's losing them, who's gaining them, and why it never happens alone."
      chips={(
        <>
          <div className="pc-chip o">OIL <span className="full">— Oxidation Is Loss of e⁻</span></div>
          <div className="pc-chip c">RIG <span className="full">— Reduction Is Gain of e⁻</span></div>
        </>
      )}
      visual={<RedoxHero />}
    />
  );

  return (
    <LessonShell
      rootClass="bc-redox" darkMode={darkMode} onBack={onBack} icon="🧪" title="Oxidation And Reduction"
      navItems={sideNavItems} missions={m} quiz={quiz} hero={hero}
    >
      <Section id="or-sec-obj" num="1" tag="Your mission" title="Learning objectives">
        <p>By the end of this lesson you will be able to:</p>
        <Objectives items={objectives} />
      </Section>

      <Section id="or-sec-redox" num="2" tag="Foundation" title="What is a redox reaction?">
        <p>A reaction in which oxidation and reduction happen <b>at the same time</b> is called a redox reaction. One species can&apos;t lose electrons unless another is there to take them.</p>
        <div className="pc-callout">
          <div className="pc-callout-label">Classic example</div>
          <p className="bc-eq big">Zn + CuSO₄ → ZnSO₄ + Cu</p>
        </div>
        <p><span className="bc-tag o">Zn is oxidized</span> <span className="bc-tag c">Cu²⁺ is reduced</span></p>
        <Fig file="rx-what.webp" alt="Zinc gives two electrons to the copper ion" caption="Zinc loses, copper ion gains" />
      </Section>

      <Section id="or-sec-electron" num="3" tag="See it happen" title="Watch the electrons move">
        <p>Zinc hands two electrons to copper. That&apos;s the entire reaction. Try it in three different beakers.</p>
        <Activity n="1" title="The electron transfer lab" done={m.has("lab")}>
          <ElectronLab onDone={() => m.win("lab")} />
        </Activity>
        <VideoBlock title="Electrons on the Move" desc="Watch zinc hand its electrons to copper." file="redox/Electrons on the Move.mp4" />
      </Section>

      <Section id="or-sec-rules" num="4" tag="Definitions" title="Four ways to spot each one">
        <p>Oxidation and reduction mirror each other exactly — whatever oxidation does, reduction undoes.</p>
        <div className="bc-split">
          <div className="bc-def ox">
            <h4>🔥 Oxidation</h4>
            <ul>
              <li>Gains oxygen <span>2Mg + O₂ → 2MgO</span></li>
              <li>Loses hydrogen <span>CH₃CH₂OH → CH₃CHO + H₂</span></li>
              <li>Loses electrons <span>Zn → Zn²⁺ + 2e⁻</span></li>
              <li>Oxidation number increases <span>Fe²⁺ → Fe³⁺ + e⁻ (+2 → +3)</span></li>
            </ul>
          </div>
          <div className="bc-def red">
            <h4>❄️ Reduction</h4>
            <ul>
              <li>Loses oxygen <span>CuO + H₂ → Cu + H₂O</span></li>
              <li>Gains hydrogen <span>CH₂=CH₂ + H₂ → CH₃–CH₃</span></li>
              <li>Gains electrons <span>Cu²⁺ + 2e⁻ → Cu</span></li>
              <li>Oxidation number decreases <span>Fe³⁺ + e⁻ → Fe²⁺ (+3 → +2)</span></li>
            </ul>
          </div>
        </div>
        <Activity n="2" title="Oxidation or reduction?" done={m.has("oilrig")}>
          <OilRigSorter onDone={() => m.win("oilrig")} />
        </Activity>
        <Fig file="rx-four-ways.webp" alt="Four ways to identify oxidation and reduction" caption="Oxidation and reduction side by side" />
      </Section>

      <Section id="or-sec-agents" num="5" tag="Agents" title="Oxidizing &amp; reducing agents">
        <p>The agent is named for what it <em>does to the other guy</em> — and the opposite happens to itself.</p>
        <div className="bc-split">
          <div className="bc-def ox">
            <h4>Oxidizing agent</h4>
            <p>Causes oxidation of another substance — and gets reduced itself.</p>
            <div className="bc-pills"><span>KMnO₄</span><span>K₂Cr₂O₇</span><span>H₂O₂</span><span>O₂</span><span>Cl₂</span></div>
            <p className="bc-example">Cu + Cl₂ → CuCl₂<br />Cl₂ is the oxidizing agent</p>
          </div>
          <div className="bc-def red">
            <h4>Reducing agent</h4>
            <p>Causes reduction of another substance — and gets oxidized itself.</p>
            <div className="bc-pills"><span>H₂</span><span>CO</span><span>Zn</span><span>Fe</span><span>NaBH₄</span></div>
            <p className="bc-example">CuO + H₂ → Cu + H₂O<br />H₂ is the reducing agent</p>
          </div>
        </div>
        <Activity n="3" title="Spot the agents" done={m.has("agents")}>
          <AgentSpotter onDone={() => m.win("agents")} />
        </Activity>
        <Fig file="rx-agents.webp" alt="Oxidising and reducing agents in CuO plus H2" caption="Who oxidises whom" />
      </Section>

      <Section id="or-sec-number" num="6" tag="Bookkeeping" title="Oxidation number rules">
        <div className="bc-rules">
          <div className="bc-rule"><b>01</b><div><strong>Free elements = 0</strong><span>Na, Fe, He, Ne → all 0</span></div></div>
          <div className="bc-rule"><b>02</b><div><strong>Homoatomic elements = 0</strong><span>H₂, Cl₂, O₃, N₂ → all also 0</span></div></div>
          <div className="bc-rule"><b>03</b><div><strong>Monoatomic ions = their charge</strong><span>Na⁺ = +1 · Mg²⁺ = +2 · Cl⁻ = −1</span></div></div>
          <div className="bc-rule"><b>04</b><div><strong>Hydrogen</strong><span>usually +1 (e.g. HCl → H is +1)</span><span>metal hydrides −1 (e.g. NaH → H is −1)</span></div></div>
          <div className="bc-rule"><b>05</b><div><strong>Oxygen</strong><span>usually −2 (e.g. H₂O → O is −2)</span><span>peroxide −1 (e.g. H₂O₂ → O is −1)</span><span>superoxide −1/2 (e.g. KO₂ → O is −1/2)</span></div></div>
        </div>
        <Activity n="4" title="Balance the charges" done={m.has("number")}>
          <OxNumberBuilder onDone={() => m.win("number")} />
        </Activity>
        <Fig file="rx-rules.webp" alt="Six rules for oxidation numbers" caption="The rules at a glance" />
        <VideoBlock title="Cracking Oxidation Numbers" desc="The rules, then manganese in KMnO₄." file="redox/Cracking Oxidation Numbers.mp4" />
        <h3>High-frequency oxidation numbers (JEE &amp; NEET)</h3>
        <div className="pc-formula-grid">
          <div className="pc-formula-card o"><div className="lbl">KMnO₄</div><div className="f">Mn = +7</div></div>
          <div className="pc-formula-card c"><div className="lbl">K₂Cr₂O₇</div><div className="f">Cr = +6</div></div>
          <div className="pc-formula-card g"><div className="lbl">H₂O₂</div><div className="f">O = −1</div></div>
          <div className="pc-formula-card o"><div className="lbl">KO₂</div><div className="f">O = −1/2</div></div>
          <div className="pc-formula-card c"><div className="lbl">ClO₄⁻</div><div className="f">Cl = +7</div></div>
        </div>
      </Section>

      <Section id="or-sec-special" num="7" tag="Special cases" title="When one element plays both roles">
        <VideoBlock title="Disproportionation Reaction Explained" desc="Watch this short explanation before reading the notes below." file="disproportionation.mp4" />
        <div className="pc-callout purple">
          <div className="pc-callout-label">Disproportionation</div>
          <p>The same element is oxidized <em>and</em> reduced in the same reaction.</p>
          <p className="bc-eq">2H₂O₂ → 2H₂O + O₂</p>
          <p className="bc-dim">Oxygen goes from −1 → −2 (reduced) and −1 → 0 (oxidized), simultaneously.</p>
        </div>
        <div className="pc-callout">
          <div className="pc-callout-label">Comproportionation</div>
          <p>Two different oxidation states of the same element combine into one intermediate state.</p>
          <p className="bc-eq">Fe + 2Fe³⁺ → 3Fe²⁺</p>
        </div>
        <Activity n="5" title="Watch the oxidation numbers move" done={m.has("roles")}>
          <TwoRoles onDone={() => m.win("roles")} />
        </Activity>
        <Fig file="rx-disproportionation.webp" alt="Disproportionation and comproportionation" caption="Split apart or meet in the middle" />
      </Section>

      <Section id="or-sec-worked" num="8" tag="Step by step" title="Worked examples">
        <Worked q="Find the oxidation number of Mn in KMnO₄" steps={["(+1) + x + 4(−2) = 0", "1 + x − 8 = 0"]} answer="x = +7" />
        <Worked q="Find the oxidation number of Cr in K₂Cr₂O₇" steps={["2(+1) + 2x + 7(−2) = 0", "2 + 2x − 14 = 0", "2x = 12"]} answer="x = +6" />
        <Worked q="(JEE level) Oxidation number of S in Na₂S₄O₆" steps={["2(+1) + 4x + 6(−2) = 0", "2 + 4x − 12 = 0", "4x = 10"]} answer="x = +2.5" />
        <Fig file="rx-solve.webp" alt="Solving for the oxidation number of Mn, Cr and S" caption="Three solved examples" />
      </Section>

      <Section id="or-sec-industry" num="9" tag="Why it matters" title="Redox in industry">
        <p>This isn&apos;t just an exam topic — it&apos;s how metal gets extracted, fertilizer gets made, and your phone battery works.</p>
        <div className="pc-industry-scroll">
          {industryCards.map((c) => (
            <div className="pc-industry-card" key={c.num}>
              <span className="pc-ic-num">{c.num}</span><h4>{c.title}</h4><p className="bc-card-eq">{c.eq}</p><p>{c.use}</p>
            </div>
          ))}
        </div>
        <div className="bc-career"><img src={careerMap} alt="Oxidation and Reduction Career Pathway" loading="lazy" /></div>
        <Beyond onViewBeyond={onViewBeyond} topic="oxidation and reduction" />
      </Section>

      <Section id="or-sec-practice" num="10" tag="Your turn" title="Practice on your own">
        <p>Work these out in a notebook first, then reveal the answer.</p>
        <RevealList items={practiceQuestions} />
      </Section>

      <Section id="or-sec-play" num="11" tag="Play and revise" title="Revision games">
        <h3>True or false?</h3>
        <TrueFalse items={tfItems} />
        <h3>Flip cards</h3>
        <Flashcards cards={flashcards} />
      </Section>

      <Section id="or-sec-quiz" num="12" tag="Check yourself" title="Quick quiz">
        <p>Five questions pulled straight from JEE/NEET patterns. No pressure — you can retry.</p>
        <MiniQuiz data={midQuizData} />
      </Section>
    </LessonShell>
  );
}
