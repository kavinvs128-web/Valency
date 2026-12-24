import { useState, useEffect, useCallback } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import "../styles/PeriodicClassification.css";
import "../styles/Hydrogen.css";
import "../styles/Alkali.css";
import "../styles/Gaseous.css";
import "../styles/Thermodynamics.css";
import "../styles/Equilibrium.css";
import "../styles/Solutions.css";
import {
  sideNavItems, objectives, PREDICT, SORT_CLASSES, SORT_ROLE, SORT_TYPE, SORT_LIKE, SORT_TDEP, SORT_DEV, SORT_COLL, SORT_IFAC,
  CONC_TERMS, EXAMPLES, MATCH_PAIRS, selfChecks, everyday, industrial, higherEd, globalOps, skills, thinkQs,
  examTips, chain, midQuizData, fullQuizData, tfItems, flashcards, VIDEOS,
} from "../data/solutionsData.js";
import { VideoBlock, Figure, SectionHead, RevealList } from "../components/hydrogen/shared.jsx";
import { MiniQuiz, TrueFalse, Flashcards, QuizPage } from "../components/hydrogen/StudyWidgets.jsx";
import { PredictQ, SortGame } from "../components/thermo/SystemWidgets.jsx";
import { SolvedExamples, NumericalArena, FormulaMatch, SelfCheck } from "../components/thermo/StudyBits.jsx";
import { HeroSolution, KindsGrid, ConcentrationLab, TempLab, SolutionMaker, DilutionLab } from "../components/solutions/ConcentrationWidgets.jsx";
import { SolubilityLab, HenryLab, DiverLab, RaoultSurface, MixLab, DeviationLab } from "../components/solutions/GasLiquidWidgets.jsx";
import { BoilFreezeLab, OsmosisLab, CellLab, RoPlant, IFactorLab } from "../components/solutions/ColligativeWidgets.jsx";
import { PROBLEMS, FIRST_PROBLEM } from "../components/solutions/problems.js";

const Img = (props) => <Figure folder="solutions" {...props} />;
const Predict = ({ id }) => <PredictQ id={id} data={PREDICT} />;
const Sort = (props) => <SortGame classes={SORT_CLASSES} {...props} />;

function HigherEdMap() {
  return (
    <div className="pc-mm-wrap">
      <div className="pc-mm-hub-row"><div className="pc-mm-hub">Solutions</div></div>
      <div className="pc-mm-connector"><div className="pc-mm-v" /></div>
      <div className="pc-mm-tree">
        {higherEd.map((h) => (
          <div className="pc-mm-row" key={h.t}>
            <span className="pc-mm-tick" />
            <div className={`pc-mm-box ${h.c}`}><h4>{h.t}</h4><p>{h.d}</p></div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LawBanner({ law, formula, note }) {
  return (
    <div className="gs-law">
      <p>{law}</p>
      <div className="gs-law-f">{formula}</div>
      {note && <div className="gs-law-c">{note}</div>}
    </div>
  );
}

export default function SolutionsLesson({ onBack, onViewBeyond, darkMode = true }) {
  const [activeNav, setActiveNav] = useState("so-hero");
  const [progress, setProgress] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);
  const rootClass = `pc-root gs-root td-root eq-root so-root${darkMode ? "" : " light"}`;

  useEffect(() => {
    function handlePopState(e) {
      setShowQuiz((e.state && e.state.level) === "quiz");
    }
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const startQuiz = () => {
    window.history.pushState({ app: true, level: "quiz" }, "", window.location.href);
    setShowQuiz(true);
  };

  const handleScroll = useCallback(() => {
    const h = document.documentElement;
    const scrolled = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
    setProgress(scrolled || 0);
    let active = sideNavItems[0].id;
    for (const item of sideNavItems) {
      const el = document.getElementById(item.id);
      if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) active = item.id;
    }
    setActiveNav(active);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    const id = requestAnimationFrame(handleScroll);
    return () => { window.removeEventListener("scroll", handleScroll); cancelAnimationFrame(id); };
  }, [handleScroll]);

  useEffect(() => {
    if (showQuiz) return;
    const els = document.querySelectorAll(".pc-reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("pc-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("pc-in"); io.unobserve(en.target); }
      }),
      { threshold: 0.01, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [showQuiz]);

  const jumpTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  if (showQuiz) {
    return (
      <QuizPage
        darkMode={darkMode}
        onBack={() => window.history.back()}
        questions={fullQuizData}
        title="Solutions"
        icon="🧪"
        rootClass="gs-root td-root eq-root so-root"
        passMsg="You passed — concentration, colligative properties and osmosis are well dissolved in your mind."
        failMsg="Not quite — play with the concentration lab and the osmosis lab again, then retry."
      />
    );
  }

  return (
    <div className={rootClass}>
      <div className="pc-topbar">
        <div className="pc-top-left">
          <button className="pc-back-btn" onClick={onBack}><ArrowLeft size={16} /> Back to Class 11</button>
        </div>
        <div className="pc-page-pill"><span>🧪</span><span>Solutions</span></div>
      </div>

      <div className="pc-progress-rail"><div className="pc-progress-fill" style={{ width: `${progress}%` }} /></div>

      <nav className="pc-side-nav">
        {sideNavItems.map((item) => (
          <button key={item.id} data-label={item.label} aria-label={item.label} className={activeNav === item.id ? "pc-active" : ""} onClick={() => jumpTo(item.id)} />
        ))}
      </nav>

      <header className="pc-hero gs-hero" id="so-hero">
        <div className="pc-hero-inner">
          <div className="pc-hero-text">
            <div className="pc-hero-eyebrow">Class 11 Chemistry <span className="pc-crumb">›</span> Unit 9</div>
            <h1 className="pc-hero-title td-title"><span className="o">Solu</span><span className="c">tions</span></h1>
            <p className="pc-hero-sub">
              A pinch of salt, a fizzy drink, the saline drip in a hospital: each one is a solution.
              Learn to measure how much is dissolved, and discover why dissolved particles change how liquids freeze, boil and flow through cell walls.
            </p>
            <div className="pc-chip-row">
              <div className="pc-chip o">M = n ÷ V <span className="full">— how strong is it?</span></div>
              <div className="pc-chip c">π = CRT <span className="full">— the push of osmosis</span></div>
            </div>
          </div>
          <HeroSolution />
        </div>
      </header>

      <div className="pc-lesson-wrap">
        <section className="pc-section pc-reveal" id="so-sec-obj">
          <SectionHead num="1" tag="Your mission" title="Learning outcomes" />
          <p>By the end of this lesson you will be able to:</p>
          <div className="pc-obj-grid">
            {objectives.map((o, i) => (
              <div className="pc-obj" key={o}><span className="pc-obj-num">{String(i + 1).padStart(2, "0")}</span><p>{o}</p></div>
            ))}
          </div>
        </section>

        <section className="pc-section pc-reveal" id="so-sec-intro">
          <SectionHead num="2" tag="Evenly mixed" title="What is a solution?" />
          <p>A <b>solution</b> is a <b>homogeneous mixture</b> of two or more substances, with a <b>uniform composition</b> throughout. The component present in the larger amount is generally the <b>solvent</b>; the component(s) in smaller amounts are the <b>solutes</b>.</p>
          <Predict id="spoon" />
          <p>Use the glass at the top of the page: stir the sugar in, then take a sip from the top, middle and bottom.</p>
          <h3>Game: solute or solvent?</h3>
          <Sort items={SORT_ROLE} kind="role" title="Which is which?" />
        </section>

        <section className="pc-section pc-reveal" id="so-sec-types">
          <SectionHead num="3" tag="Not just liquids" title="Types of solutions" />
          <p>The solute and the solvent can each be a gas, a liquid or a solid. That gives nine kinds of solution.</p>
          <KindsGrid />
          <h3>Game: name the type</h3>
          <Sort items={SORT_TYPE} kind="type" title="Which kind of solution?" />
          <Img file="so-types.webp" alt="Examples of gas, liquid and solid solutions" caption="Air, soda, spirit and brass are all solutions" />
        </section>

        <section className="pc-section pc-reveal" id="so-sec-conc">
          <SectionHead num="4" tag="How strong?" title="Expressing the concentration of solutions" />
          <p>Concentration tells you the amount of solute present in a specified amount of solution or solvent. Chemists use several units.</p>
          <div className="pc-table-wrap">
            <table className="pc-table">
              <thead><tr><th>Term</th><th>Definition / formula</th><th>Changes with temperature?</th></tr></thead>
              <tbody>
                {CONC_TERMS.map((t) => (
                  <tr key={t.id}><td className="hl">{t.name}</td><td>{t.f}</td><td className={`so-dep ${t.dep ? "yes" : "no"}`}>{t.dep ? "Yes — uses volume" : "No"}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="pc-note">The “temperature” column is the idea behind the next section. Volume percentage, mass by volume, normality and formality also use volume, so they behave like molarity (extra).</p>
          <h3>The concentration dashboard</h3>
          <p>Choose a solute, change the masses, and watch every unit update. Open the working for any unit.</p>
          <ConcentrationLab />
          <Img file="so-concentration.webp" alt="The main concentration units and their formulas" caption="One solution, many ways to say how strong it is" />
          <VideoBlock title="Solutions and Concentration" desc="What a solution is and the units chemists use." file={VIDEOS.concentration} />
        </section>

        <section className="pc-section pc-reveal" id="so-sec-temp">
          <SectionHead num="5" tag="Mass beats volume" title="Molarity versus molality" />
          <div className="pc-two">
            <div className="pc-callout"><div className="pc-callout-label">Molarity depends on temperature</div><p>It divides by the <b>volume</b> of solution, and volume changes when you heat or cool.</p></div>
            <div className="pc-callout purple"><div className="pc-callout-label">Molality does not</div><p>Molality, mole fraction and mass-based units use <b>masses or moles</b>, which stay the same.</p></div>
          </div>
          <Predict id="hot" />
          <TempLab />
          <h3>Game: does it change with temperature?</h3>
          <Sort items={SORT_TDEP} kind="tdep" title="Volume-based or mass-based?" />
          <Img file="so-molarity-molality.webp" alt="A flask at two temperatures showing volume change" caption="Molarity moves with the volume; molality stays put" />
        </section>

        <section className="pc-section pc-reveal" id="so-sec-prep">
          <SectionHead num="6" tag="In the laboratory" title="Making and diluting solutions" />
          <h3>Weigh it out</h3>
          <p>To make a solution of a given molarity, work out the moles first, then the mass. Try the task, then make it step by step.</p>
          <SolutionMaker />
          <h3>Dilution: M₁V₁ = M₂V₂</h3>
          <LawBanner law="On dilution, the number of moles of solute remains unchanged." formula="M₁V₁ = M₂V₂" note="M₁, V₁ = initial concentration and volume; M₂, V₂ = final" />
          <Predict id="dilute" />
          <DilutionLab />
          <Img file="so-dilution.webp" alt="Taking a small volume of stock and adding water to make a dilute solution" caption="More water, the same moles" />
        </section>

        <section className="pc-section pc-reveal" id="so-sec-solub">
          <SectionHead num="7" tag="How much will dissolve?" title="Solubility" />
          <p><b>Solubility</b> is the maximum amount of solute that dissolves in a specified amount of solvent at a given temperature to form a <b>saturated solution</b>.</p>
          <div className="td-three">
            <div className="td-three-card" style={{ "--c": "#4ade80" }}><b>Unsaturated</b><span>Less solute than the saturation limit.</span></div>
            <div className="td-three-card" style={{ "--c": "#facc15" }}><b>Saturated</b><span>The maximum dissolved amount at that temperature.</span></div>
            <div className="td-three-card" style={{ "--c": "#fb7185" }}><b>Supersaturated</b><span>More dissolved than a saturated solution holds. Unstable.</span></div>
          </div>
          <h3>Three factors</h3>
          <div className="pc-term-grid">
            <div className="pc-term gs-var" style={{ "--c": "#a78bfa" }}><span className="gs-var-ic">🧲</span><h4>Nature of solute and solvent</h4><p>Substances with compatible intermolecular interactions tend to dissolve in one another.</p></div>
            <div className="pc-term gs-var" style={{ "--c": "#fb923c" }}><span className="gs-var-ic">🌡️</span><h4>Temperature</h4><p>Solubility of many solids increases with temperature, depending on the process; gas solubility usually decreases.</p></div>
            <div className="pc-term gs-var" style={{ "--c": "#22d3ee" }}><span className="gs-var-ic">🗜️</span><h4>Pressure</h4><p>Little effect on solids and liquids, but a strong effect on gases dissolved in liquids.</p></div>
          </div>
          <Predict id="cool" />
          <SolubilityLab />
          <h3>Game: will it dissolve?</h3>
          <p>A handy rule of thumb: “like dissolves like”.</p>
          <Sort items={SORT_LIKE} kind="like" title="Dissolves or stays separate?" />
          <Img file="so-solubility.webp" alt="Solubility curves and unsaturated, saturated and supersaturated solutions" caption="Below the curve, on it, above it" />
        </section>

        <section className="pc-section pc-reveal" id="so-sec-henry">
          <SectionHead num="8" tag="Fizz and the bends" title="Solubility of gases: Henry's law" />
          <LawBanner law="At constant temperature, the solubility of a gas in a liquid is directly proportional to the partial pressure of the gas above the solution." formula="p = KH x" note="p = partial pressure; x = mole fraction of dissolved gas; KH = Henry's law constant" />
          <div className="pc-tip-list">
            {["Higher gas pressure generally increases gas solubility.", "Higher temperature generally decreases gas solubility.", "A larger KH means the gas is less soluble at the same pressure (extra)."].map((t) => <div className="pc-tip" key={t}>{t}</div>)}
          </div>
          <Predict id="henry" />
          <HenryLab />
          <Predict id="fizz" />
          <h3>Applications</h3>
          <p>Carbonated drinks are bottled under high CO₂ pressure, and gas solubility matters in deep-sea diving. See both.</p>
          <DiverLab />
          <Img file="so-henry.webp" alt="Gas dissolving more when the pressure above the liquid is higher" caption="More pressure, more dissolved gas" />
        </section>

        <section className="pc-section pc-reveal" id="so-sec-raoult">
          <SectionHead num="9" tag="Escaping molecules" title="Vapour pressure and Raoult's law" />
          <p><b>Vapour pressure</b> is the pressure exerted by a vapour in equilibrium with its liquid at a given temperature. Adding a <b>non-volatile</b> solute generally <b>lowers</b> the vapour pressure of the solvent.</p>
          <LawBanner law="Raoult's law, for a component A:" formula="pA = xA pA°" note="for two volatile components: P = pA + pB = xA pA° + xB pB°" />
          <LawBanner law="Relative lowering of vapour pressure:" formula="(pA° − pA) ÷ pA° = xB" note="xB = mole fraction of the non-volatile solute" />
          <Predict id="raoult" />
          <RaoultSurface />
          <h3>Two volatile liquids</h3>
          <MixLab />
          <Img file="so-raoult.webp" alt="Solute particles blocking the surface so fewer solvent molecules escape" caption="Fewer escapes, lower vapour pressure" />
          <VideoBlock title="Henry's Law and Raoult's Law" desc="How pressure and composition control dissolved gases and vapour pressure." file={VIDEOS.laws} />
        </section>

        <section className="pc-section pc-reveal" id="so-sec-ideal">
          <SectionHead num="10" tag="Well-behaved or not?" title="Ideal and non-ideal solutions" />
          <div className="pc-two">
            <div className="pc-callout"><div className="pc-callout-label">Ideal solutions</div><p>Obey Raoult's law over the whole composition range, with <b>ΔHmix = 0</b> and <b>ΔVmix = 0</b>. Benzene and toluene form an approximately ideal solution.</p></div>
            <div className="pc-callout purple"><div className="pc-callout-label">Non-ideal solutions</div><p>Show <b>positive</b> or <b>negative</b> deviations from Raoult's law, depending on how strong the A–B attractions are.</p></div>
          </div>
          <div className="pc-table-wrap">
            <table className="pc-table">
              <thead><tr><th>Deviation</th><th>Intermolecular attraction</th><th>Vapour pressure</th></tr></thead>
              <tbody>
                <tr><td className="hl">Positive</td><td>A–B attractions weaker than A–A and B–B</td><td>Higher than Raoult's law prediction</td></tr>
                <tr><td className="hl">Negative</td><td>A–B attractions stronger than A–A and B–B</td><td>Lower than Raoult's law prediction</td></tr>
              </tbody>
            </table>
          </div>
          <p>Positive deviation is commonly associated with <b>endothermic</b> mixing; negative deviation with <b>exothermic</b> mixing. Some non-ideal mixtures form <b>azeotropes</b>, which boil at constant composition.</p>
          <Predict id="warm" />
          <DeviationLab />
          <h3>Game: which behaviour?</h3>
          <Sort items={SORT_DEV} kind="dev" title="Ideal, positive or negative?" />
          <Img file="so-deviations.webp" alt="Pressure–composition graphs for ideal, positive and negative deviation" caption="Ideal, positive and negative deviation" />
        </section>

        <section className="pc-section pc-reveal" id="so-sec-coll">
          <SectionHead num="11" tag="Count, don't name" title="Colligative properties" />
          <LawBanner law="Colligative properties depend on the number of dissolved solute particles, not their chemical identity, for sufficiently dilute solutions." formula="number of particles, not kind" />
          <div className="td-three">
            <div className="td-three-card" style={{ "--c": "#4ade80" }}><b>Relative lowering of vapour pressure</b><span>= xB</span></div>
            <div className="td-three-card" style={{ "--c": "#fb923c" }}><b>Elevation of boiling point</b><span>ΔTb = Kb m</span></div>
            <div className="td-three-card" style={{ "--c": "#22d3ee" }}><b>Depression of freezing point</b><span>ΔTf = Kf m</span></div>
          </div>
          <div className="pc-callout"><div className="pc-callout-label">And a fourth</div><p><b>Osmotic pressure</b>, π = CRT, which you will meet shortly.</p></div>
          <Predict id="freeze" />
          <h3>Game: is it colligative?</h3>
          <Sort items={SORT_COLL} kind="coll" title="Number of particles, or something else?" />
        </section>

        <section className="pc-section pc-reveal" id="so-sec-bpfp">
          <SectionHead num="12" tag="Hotter boil, colder freeze" title="Boiling-point elevation and freezing-point depression" />
          <LawBanner law="A. Elevation of boiling point (Kb is the ebullioscopic constant, m is molality):" formula="ΔTb = Tb − Tb° = Kb m" />
          <LawBanner law="B. Depression of freezing point (Kf is the cryoscopic constant):" formula="ΔTf = Tf° − Tf = Kf m" />
          <BoilFreezeLab />
          <Img file="so-colligative.webp" alt="A solution boiling at a higher and freezing at a lower temperature than the pure solvent" caption="A solute widens the liquid range" />
          <VideoBlock title="Colligative Properties" desc="Why dissolved particles change boiling points, freezing points and more." file={VIDEOS.colligative} />
        </section>

        <section className="pc-section pc-reveal" id="so-sec-osmosis">
          <SectionHead num="13" tag="Through the membrane" title="Osmosis and osmotic pressure" />
          <p><b>Osmosis</b> is the movement of solvent through a <b>semipermeable membrane</b> from a dilute solution (or pure solvent) to a more concentrated solution. <b>Osmotic pressure</b> is the minimum external pressure required to stop osmosis.</p>
          <LawBanner law="Osmotic pressure:" formula="π = CRT = (n / V) R T" note="C = molar concentration; R = 0.08206 L atm mol⁻¹ K⁻¹; T in kelvin" />
          <Predict id="raisin" />
          <OsmosisLab />
          <h3>A living cell in salt water</h3>
          <CellLab />
          <Img file="so-osmosis.webp" alt="Water crossing a semipermeable membrane into a concentrated solution" caption="Water follows the higher concentration" />
        </section>

        <section className="pc-section pc-reveal" id="so-sec-ro">
          <SectionHead num="14" tag="Push it back" title="Reverse osmosis" />
          <p><b>Reverse osmosis</b> occurs when a pressure <b>greater than the osmotic pressure</b> is applied to the solution side, forcing solvent through the membrane in the reverse direction. It is used in <b>water purification and desalination</b>.</p>
          <Predict id="ro" />
          <RoPlant />
          <VideoBlock title="Osmosis and Reverse Osmosis" desc="From a raisin in water to a desalination plant." file={VIDEOS.osmosis} />
        </section>

        <section className="pc-section pc-reveal" id="so-sec-abn">
          <SectionHead num="15" tag="When the count is off" title="Abnormal molar mass and the van't Hoff factor" />
          <p><b>Abnormal molar mass</b> occurs when solute molecules <b>associate</b> or <b>dissociate</b> in solution, which changes the number of particles and therefore the colligative property.</p>
          <LawBanner law="The van't Hoff factor:" formula="i = observed ÷ calculated colligative property" note="i = normal molar mass ÷ observed molar mass" />
          <div className="td-three">
            <div className="td-three-card" style={{ "--c": "#4ade80" }}><b>Dissociation</b><span>More particles: i &gt; 1.</span></div>
            <div className="td-three-card" style={{ "--c": "#facc15" }}><b>Neither</b><span>i is approximately 1.</span></div>
            <div className="td-three-card" style={{ "--c": "#fb7185" }}><b>Association</b><span>Fewer particles: i &lt; 1.</span></div>
          </div>
          <LawBanner law="Dissociation into n particles, degree of dissociation α:" formula="i = 1 + (n − 1)α" />
          <LawBanner law="Association of n molecules into one aggregate, degree of association α:" formula="i = 1 − α(1 − 1/n)" />
          <Predict id="dimer" />
          <IFactorLab />
          <h3>Game: bigger, smaller or the same?</h3>
          <Sort items={SORT_IFAC} kind="ifac" title="Is i above, about, or below 1?" />
          <Img file="so-vant-hoff.webp" alt="Dissociation increasing and association decreasing the number of particles" caption="More particles, i above 1; fewer, i below 1" />
        </section>

        <section className="pc-section pc-reveal" id="so-sec-worked">
          <SectionHead num="16" tag="Show your working" title="Worked examples and practice arena" />
          <p>Try each one in your notebook first, then open the solution step by step. For every numerical: <b>given data → required quantity → formula → substitution → final unit</b>.</p>
          <SolvedExamples examples={EXAMPLES} />
          <h3>Practice arena</h3>
          <p>10 questions in each set. Every new set has new numbers. Build a streak.</p>
          <NumericalArena makers={PROBLEMS} first={FIRST_PROBLEM} />
          <h3>Match the idea to its formula</h3>
          <FormulaMatch pairs={MATCH_PAIRS} />
        </section>

        <section className="pc-section pc-reveal" id="so-sec-daily">
          <SectionHead num="17" tag="It's everywhere" title="Everyday and industrial applications" />
          <div className="pc-use-grid">
            {everyday.map((e) => (
              <div className="pc-use-card" key={e.t}>
                <span className="pc-use-icon">{e.ic}</span>
                <h4>{e.t}</h4>
                <p><b>Where:</b> {e.where}</p>
                <p style={{ marginTop: 4 }}>{e.why}</p>
              </div>
            ))}
          </div>
          <Img file="so-everyday.webp" alt="Solutions in soft drinks, saline drips, antifreeze, salted roads and water purifiers" caption="Solutions around you" />
          <h3>In industry</h3>
          <div className="pc-industry-scroll">
            {industrial.map((c, i) => (
              <div className="pc-industry-card" key={c.t}>
                <span className="pc-ic-num">{String(i + 1).padStart(2, "0")}</span>
                <h4>{c.t}</h4>
                <p>{c.d}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="pc-section pc-reveal" id="so-sec-higher">
          <SectionHead num="18" tag="Looking ahead" title="Connections with higher education" />
          <HigherEdMap />
        </section>

        <section className="pc-section pc-reveal" id="so-sec-global">
          <SectionHead num="19" tag="The bigger picture" title="Global opportunities and career connections" />
          <p>Anyone who prepares, purifies or analyses a solution uses this chapter.</p>
          <div className="pc-global">
            {globalOps.map((g) => (
              <div className="pc-global-item" key={g.t}><span className="pc-global-ic">{g.i}</span><p>{g.t}</p></div>
            ))}
          </div>
          <h3>Useful skills</h3>
          <div className="pc-row">
            {skills.map((s) => <span key={s} className="pc-chipbtn active" style={{ cursor: "default" }}>{s}</span>)}
          </div>
          {onViewBeyond && (
            <div className="hy-beyond-card">
              <div className="hy-beyond-icon">🧭</div>
              <div className="hy-beyond-body">
                <h3>Beyond the Bond</h3>
                <p>See the full roadmap after Class 12 — courses, entrance exams, jobs in India and abroad, industries and skills linked to solutions. Every figure carries a verification tag.</p>
                <button className="pc-btn" onClick={onViewBeyond}>Explore careers <ArrowRight size={18} /></button>
              </div>
            </div>
          )}
        </section>

        <section className="pc-section pc-reveal" id="so-sec-think">
          <SectionHead num="20" tag="Your turn" title="Think and answer" />
          <p>Answer each one in your notebook first — then reveal the answer.</p>
          <RevealList items={thinkQs} />
        </section>

        <section className="pc-section pc-reveal" id="so-sec-quiz">
          <SectionHead num="21" tag="Check yourself" title="Quick quiz" />
          <p>Five quick questions. No pressure — you can retry.</p>
          <MiniQuiz data={midQuizData} />
        </section>

        <section className="pc-section pc-reveal" id="so-sec-check">
          <SectionHead num="22" tag="Self-evaluation" title="True or false, a revision round and your checklist" />
          <p>Mark each statement True or False.</p>
          <TrueFalse items={tfItems} />
          <h3>Rapid revision round</h3>
          <p>Say the answer out loud, then flip the card.</p>
          <Flashcards cards={flashcards} />
          <h3>Can you do all this?</h3>
          <SelfCheck items={selfChecks} />
        </section>

        <section className="pc-section pc-reveal" id="so-sec-memory">
          <SectionHead num="23" tag="Revise in a minute" title="Exam tips and one-minute memory sheet" />
          <div className="pc-formula-grid">
            <div className="pc-formula-card o"><div className="lbl">Molarity</div><div className="s al-sheet">M = n ÷ V(L)</div></div>
            <div className="pc-formula-card c"><div className="lbl">Molality</div><div className="s al-sheet">m = n ÷ kg solvent</div></div>
            <div className="pc-formula-card g"><div className="lbl">Dilution</div><div className="s al-sheet">M₁V₁ = M₂V₂</div></div>
            <div className="pc-formula-card o"><div className="lbl">Henry's law</div><div className="s al-sheet">p = KH x</div></div>
            <div className="pc-formula-card c"><div className="lbl">Raoult's law</div><div className="s al-sheet">pA = xA pA°</div></div>
            <div className="pc-formula-card g"><div className="lbl">Boiling / freezing</div><div className="s al-sheet">ΔTb = Kb m · ΔTf = Kf m</div></div>
            <div className="pc-formula-card o"><div className="lbl">Osmotic pressure</div><div className="s al-sheet">π = CRT</div></div>
            <div className="pc-formula-card c"><div className="lbl">Van't Hoff factor</div><div className="s al-sheet">i = observed ÷ calculated</div></div>
          </div>
          <Img file="so-memory-sheet.webp" alt="One-minute revision sheet for solutions" caption="Save or screenshot this for revision" />
          <h3>Examination preparation tips</h3>
          <div className="pc-tip-list">
            {examTips.map((t) => <div className="pc-tip" key={t}>{t}</div>)}
          </div>
          <h3>Final concept map</h3>
          <div className="pc-chain">
            {chain.map((c, i) => (
              <span key={c} style={{ display: "contents" }}>
                <span className="pc-chain-node" style={{ "--i": i }}>{c}</span>
                {i < chain.length - 1 && <span className="pc-chain-arrow">→</span>}
              </span>
            ))}
          </div>
          <div className="pc-callout purple">
            <div className="pc-callout-label">Final takeaway</div>
            <p>A solution is an even mixture whose strength we measure in several units. Dissolved particles lower vapour pressure and freezing point, raise boiling point and create osmotic pressure, depending only on how many particles there are. The van't Hoff factor corrects the count when molecules split or join.</p>
          </div>
          <div className="pc-teacher">
            <p>Teacher note: items marked “extra” go beyond the lesson notes, and the numbers inside the simulations are model or typical data-table values chosen to show the ideas. Follow the prescribed Tamil Nadu State Board textbook and current syllabus for the exact scope of examination coverage.</p>
          </div>
        </section>

        <div className="pc-cta-card">
          <div className="pc-cta-left">
            <div className="pc-cta-icon">🧠</div>
            <div>
              <h2 className="pc-cta-title">It's quiz time</h2>
              <p className="pc-cta-desc">Lock in what you've learned about solutions and mark this lesson as complete.</p>
              <div className="pc-cta-meta">
                <span>✅ Get 60% or more to pass</span>
                <span>🕐 ~6 minutes</span>
              </div>
              <button className="pc-cta-btn" onClick={startQuiz}>Start Quiz <ArrowRight size={16} /></button>
            </div>
          </div>
          <div className="pc-cta-trophy">🏆</div>
        </div>
      </div>
    </div>
  );
}
