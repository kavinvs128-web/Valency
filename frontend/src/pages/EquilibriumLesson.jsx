import { useState, useEffect, useCallback } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import "../styles/PeriodicClassification.css";
import "../styles/Hydrogen.css";
import "../styles/Alkali.css";
import "../styles/Gaseous.css";
import "../styles/Thermodynamics.css";
import "../styles/Equilibrium.css";
import {
  sideNavItems, objectives, PREDICT, SORT_CLASSES, SORT_PHYSICAL, SORT_PHASE, SORT_DN, SORT_SHIFT,
  EXAMPLES, MATCH_PAIRS, selfChecks, everyday, industrial, higherEd, globalOps, skills, thinkQs,
  examTips, chain, midQuizData, fullQuizData, tfItems, flashcards, VIDEOS,
} from "../data/equilibriumData.js";
import { VideoBlock, Figure, SectionHead, RevealList } from "../components/hydrogen/shared.jsx";
import { MiniQuiz, TrueFalse, Flashcards, QuizPage } from "../components/hydrogen/StudyWidgets.jsx";
import { PredictQ, SortGame } from "../components/thermo/SystemWidgets.jsx";
import { SolvedExamples, NumericalArena, FormulaMatch, SelfCheck } from "../components/thermo/StudyBits.jsx";
import { HeroEquilibrium, DynamicLab, PhysicalLab, VapourLab, SodaLab } from "../components/equilibrium/DynamicWidgets.jsx";
import { KcBuilder, IceLab, KpConverter, KMagnitude, KMachine, QMeter, QGame } from "../components/equilibrium/ConstantWidgets.jsx";
import { LeChatelierLab, NO2Syringe, CatalystLab, HaberPlant, VantHoffLab } from "../components/equilibrium/ShiftWidgets.jsx";
import { PROBLEMS, FIRST_PROBLEM } from "../components/equilibrium/problems.js";

const Img = (props) => <Figure folder="equilibrium" {...props} />;
const Predict = ({ id }) => <PredictQ id={id} data={PREDICT} />;
const Sort = (props) => <SortGame classes={SORT_CLASSES} {...props} />;

function HigherEdMap() {
  return (
    <div className="pc-mm-wrap">
      <div className="pc-mm-hub-row"><div className="pc-mm-hub">Equilibrium</div></div>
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

export default function EquilibriumLesson({ onBack, onViewBeyond, darkMode = true }) {
  const [activeNav, setActiveNav] = useState("eq-hero");
  const [progress, setProgress] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);
  const rootClass = `pc-root gs-root td-root eq-root${darkMode ? "" : " light"}`;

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
        title="Physical and Chemical Equilibrium"
        icon="⚖️"
        rootClass="gs-root td-root eq-root"
        passMsg="You passed — equilibrium constants, Q and Le Chatelier's principle are in good balance."
        failMsg="Not quite — play with the Le Chatelier lab and the Q meter again, then retry."
      />
    );
  }

  return (
    <div className={rootClass}>
      <div className="pc-topbar">
        <div className="pc-top-left">
          <button className="pc-back-btn" onClick={onBack}><ArrowLeft size={16} /> Back to Class 11</button>
        </div>
        <div className="pc-page-pill"><span>⚖️</span><span>Physical and Chemical Equilibrium</span></div>
      </div>

      <div className="pc-progress-rail"><div className="pc-progress-fill" style={{ width: `${progress}%` }} /></div>

      <nav className="pc-side-nav">
        {sideNavItems.map((item) => (
          <button key={item.id} data-label={item.label} aria-label={item.label} className={activeNav === item.id ? "pc-active" : ""} onClick={() => jumpTo(item.id)} />
        ))}
      </nav>

      <header className="pc-hero gs-hero" id="eq-hero">
        <div className="pc-hero-inner">
          <div className="pc-hero-text">
            <div className="pc-hero-eyebrow">Class 11 Chemistry <span className="pc-crumb">›</span> Unit 8</div>
            <h1 className="pc-hero-title td-title"><span className="o">Equili</span><span className="c">brium</span></h1>
            <p className="pc-hero-sub">
              Nothing seems to happen — yet billions of molecules are changing every instant.
              Discover the busy balance behind soft drinks, your blood and the fertiliser that feeds the world.
            </p>
            <div className="pc-chip-row">
              <div className="pc-chip o">rate → = rate ← <span className="full">— dynamic balance</span></div>
              <div className="pc-chip c">Q vs K <span className="full">— which way will it go?</span></div>
            </div>
          </div>
          <HeroEquilibrium />
        </div>
      </header>

      <div className="pc-lesson-wrap">
        <section className="pc-section pc-reveal" id="eq-sec-obj">
          <SectionHead num="1" tag="Your mission" title="Learning outcomes" />
          <p>By the end of this lesson you will be able to:</p>
          <div className="pc-obj-grid">
            {objectives.map((o, i) => (
              <div className="pc-obj" key={o}><span className="pc-obj-num">{String(i + 1).padStart(2, "0")}</span><p>{o}</p></div>
            ))}
          </div>
        </section>

        <section className="pc-section pc-reveal" id="eq-sec-intro">
          <SectionHead num="2" tag="Two-way traffic" title="Reversible reactions and dynamic equilibrium" />
          <p>A <b>reversible reaction</b> can proceed in both the forward and the reverse direction. In a <b>closed system</b>, equilibrium is established when the two opposing processes occur at <b>equal rates</b>.</p>
          <div className="hy-eqline">A + B ⇌ C + D</div>
          <Predict id="dynamic" />
          <DynamicLab />
          <Predict id="equal" />
          <div className="pc-callout">
            <div className="pc-callout-label">At equilibrium</div>
            <p>Concentration, pressure and colour stay <b>constant with time</b>. The amounts of reactants and products <b>need not be equal</b>.</p>
          </div>
          <Img file="eq-dynamic.webp" alt="Rate–time and concentration–time graphs reaching equilibrium" caption="Rates meet, concentrations level off" />
          <VideoBlock title="Dynamic Equilibrium" desc="Why a reaction that looks still is never at rest." file={VIDEOS.dynamic} />
        </section>

        <section className="pc-section pc-reveal" id="eq-sec-physical">
          <SectionHead num="3" tag="Change of state" title="Physical equilibrium" />
          <p>Physical equilibrium occurs between different physical states of a substance, or between a dissolved substance and its undissolved form. It too is <b>dynamic</b>.</p>
          <PhysicalLab />
          <h3>Evaporation: closed flask or open beaker?</h3>
          <VapourLab />
          <div className="pc-callout purple">
            <div className="pc-callout-label">Equilibrium vapour pressure</div>
            <p>The pressure exerted by a vapour when it is in equilibrium with its liquid.</p>
          </div>
          <h3>Game: name the equilibrium</h3>
          <Sort items={SORT_PHYSICAL} kind="physical" title="Which physical equilibrium?" />
          <Img file="eq-physical.webp" alt="Solid–liquid, liquid–vapour, solid–vapour and dissolution equilibria" caption="Four physical equilibria" />
        </section>

        <section className="pc-section pc-reveal" id="eq-sec-gas">
          <SectionHead num="4" tag="Fizz science" title="Gas dissolved in a liquid" />
          <p>A gas dissolved in a liquid can reach dynamic equilibrium with the gas above it. In a sealed soft drink, dissolved CO₂ is in equilibrium with the CO₂ in the space above. <b>Increasing the gas pressure generally increases its solubility.</b></p>
          <Predict id="soda" />
          <SodaLab />
          <Img file="eq-soda.webp" alt="A sealed and an opened soft-drink bottle showing dissolved carbon dioxide" caption="CO₂(g) ⇌ CO₂(aq)" />
        </section>

        <section className="pc-section pc-reveal" id="eq-sec-chem">
          <SectionHead num="5" tag="Balance in reactions" title="Chemical equilibrium" />
          <LawBanner law="Chemical equilibrium is the state of a reversible reaction at which the forward and reverse rates are equal." formula="Forward rate = Reverse rate" note="both reactions continue, though concentrations stay constant" />
          <h3>Its characteristics</h3>
          <div className="pc-tip-list">
            {["It is established in a closed system for a reversible reaction.", "Forward and reverse reactions continue at equal rates.", "Reactant and product concentrations remain constant with time.", "It can be approached from either direction.", "A catalyst helps it to be reached faster but does not change the composition.", "At a fixed temperature, K has a definite value for the reaction as written."].map((t) => <div className="pc-tip" key={t}>{t}</div>)}
          </div>
          <h3>Homogeneous and heterogeneous</h3>
          <div className="pc-two">
            <div className="pc-callout"><div className="pc-callout-label">Homogeneous</div><p>All substances are in the <b>same phase</b>. Example: H₂(g) + I₂(g) ⇌ 2HI(g)</p></div>
            <div className="pc-callout purple"><div className="pc-callout-label">Heterogeneous</div><p>Substances are in <b>different phases</b>. Example: CaCO₃(s) ⇌ CaO(s) + CO₂(g)</p></div>
          </div>
          <Sort items={SORT_PHASE} kind="phase" title="Same phase or different?" />
        </section>

        <section className="pc-section pc-reveal" id="eq-sec-mass">
          <SectionHead num="6" tag="The big law" title="Law of mass action" />
          <p>At a given temperature, the rate of a reaction is proportional to the product of the <b>active masses</b> of the reactants, each raised to a power equal to its stoichiometric coefficient. For dilute solutions, concentration is used.</p>
          <LawBanner law="For aA + bB ⇌ cC + dD:" formula="Kc = [C]^c [D]^d / ([A]^a [B]^b)" note="square brackets = equilibrium molar concentrations" />
          <h3>Rules for writing Kc</h3>
          <div className="pc-tip-list">
            {["Use equilibrium concentrations, not initial ones.", "Write and balance the equation first.", "Raise each concentration to its stoichiometric coefficient.", "Omit pure solids and pure liquids in heterogeneous equilibria.", "K depends on temperature and on how the equation is written."].map((t) => <div className="pc-tip" key={t}>{t}</div>)}
          </div>
          <h3>Build the expression yourself</h3>
          <KcBuilder />
          <Img file="eq-mass-action.webp" alt="How to write the equilibrium constant expression from a balanced equation" caption="Products over reactants, powers from coefficients" />
        </section>

        <section className="pc-section pc-reveal" id="eq-sec-kc">
          <SectionHead num="7" tag="Put numbers in" title="Kc examples and the ICE table" />
          <div className="pc-term-grid">
            <div className="pc-term gs-var" style={{ "--c": "#a78bfa" }}><span className="gs-var-ic">🟣</span><h4>Hydrogen iodide</h4><p>H₂ + I₂ ⇌ 2HI<br /><b>Kc = [HI]² / ([H₂][I₂])</b></p></div>
            <div className="pc-term gs-var" style={{ "--c": "#4ade80" }}><span className="gs-var-ic">🌾</span><h4>Ammonia</h4><p>N₂ + 3H₂ ⇌ 2NH₃<br /><b>Kc = [NH₃]² / ([N₂][H₂]³)</b></p></div>
            <div className="pc-term gs-var" style={{ "--c": "#fb923c" }}><span className="gs-var-ic">🧫</span><h4>Phosphorus pentachloride</h4><p>PCl₅ ⇌ PCl₃ + Cl₂<br /><b>Kc = [PCl₃][Cl₂] / [PCl₅]</b></p></div>
            <div className="pc-term gs-var" style={{ "--c": "#22d3ee" }}><span className="gs-var-ic">🪨</span><h4>Limestone</h4><p>CaCO₃(s) ⇌ CaO(s) + CO₂(g)<br /><b>Kc = [CO₂]</b></p></div>
          </div>
          <h3>ICE table: Initial, Change, Equilibrium (extra)</h3>
          <p>Choose any starting mixture and watch it settle. Whatever you start with, the final ratio always equals Kc.</p>
          <IceLab />
        </section>

        <section className="pc-section pc-reveal" id="eq-sec-kp">
          <SectionHead num="8" tag="Gases use pressure" title="Kp and its relationship with Kc" />
          <LawBanner law="For the gaseous reaction aA + bB ⇌ cC + dD, using equilibrium partial pressures:" formula="Kp = (PC^c × PD^d) / (PA^a × PB^b)" note="for ammonia: Kp = PNH₃² / (PN₂ × PH₂³)" />
          <LawBanner law="The two constants are linked by:" formula="Kp = Kc (RT)^Δn(g)" note="Δn(g) = gaseous product moles − gaseous reactant moles; T in kelvin, consistent units" />
          <div className="td-three">
            <div className="td-three-card" style={{ "--c": "#facc15" }}><b>Δn(g) = 0</b><span>Kp = Kc</span></div>
            <div className="td-three-card" style={{ "--c": "#4ade80" }}><b>Δn(g) positive</b><span>Kp = Kc × a positive power of RT</span></div>
            <div className="td-three-card" style={{ "--c": "#fb7185" }}><b>Δn(g) negative</b><span>Kp = Kc ÷ a positive power of RT</span></div>
          </div>
          <h3>Game: sign of Δn(g)</h3>
          <Sort items={SORT_DN} kind="dn" title="Count only the gases" />
          <h3>Convert Kc to Kp</h3>
          <KpConverter />
          <Img file="eq-kp-kc.webp" alt="Counting gas moles to relate Kp and Kc" caption="Kp = Kc (RT)^Δn(g)" />
        </section>

        <section className="pc-section pc-reveal" id="eq-sec-k">
          <SectionHead num="9" tag="Read the number" title="What the equilibrium constant tells you" />
          <p>The size of K shows the relative extent to which products or reactants are favoured. It does <b>not</b> give the reaction rate.</p>
          <KMagnitude />
          <h3>Rules for changing an equation</h3>
          <div className="td-three">
            <div className="td-three-card" style={{ "--c": "#22d3ee" }}><b>Reverse</b><span>K becomes 1/K</span></div>
            <div className="td-three-card" style={{ "--c": "#a78bfa" }}><b>Multiply by n</b><span>K becomes Kⁿ</span></div>
            <div className="td-three-card" style={{ "--c": "#fb923c" }}><b>Add reactions</b><span>Multiply their constants</span></div>
          </div>
          <KMachine />
        </section>

        <section className="pc-section pc-reveal" id="eq-sec-q">
          <SectionHead num="10" tag="Where are we now?" title="Reaction quotient, Q" />
          <p>Q has the <b>same form</b> as K, but uses the concentrations or pressures at <b>any instant</b>, not necessarily at equilibrium.</p>
          <div className="td-three">
            <div className="td-three-card" style={{ "--c": "#4ade80" }}><b>Q &lt; K</b><span>Forward reaction favoured; more products form.</span></div>
            <div className="td-three-card" style={{ "--c": "#facc15" }}><b>Q = K</b><span>The system is at equilibrium.</span></div>
            <div className="td-three-card" style={{ "--c": "#fb7185" }}><b>Q &gt; K</b><span>Reverse reaction favoured; more reactants form.</span></div>
          </div>
          <QMeter />
          <h3>Quick-fire rounds</h3>
          <QGame />
          <Img file="eq-q-vs-k.webp" alt="A number line comparing the reaction quotient with the equilibrium constant" caption="Q moves until it reaches K" />
          <VideoBlock title="Equilibrium Constant and Reaction Quotient" desc="Kc, Kp and how Q points the way." file={VIDEOS.constant} />
        </section>

        <section className="pc-section pc-reveal" id="eq-sec-lech">
          <SectionHead num="11" tag="Push back" title="Le Chatelier's principle" />
          <LawBanner law="When a system at equilibrium is disturbed by a change in concentration, pressure or temperature, it shifts in the direction that tends to oppose the disturbance and establishes a new equilibrium." formula="Disturb → shift to oppose → new equilibrium" />
          <div className="pc-two">
            <div className="pc-callout"><div className="pc-callout-label">Concentration</div><p>Adding a reactant or removing a product shifts <b>forward</b>. Removing a reactant or adding a product shifts <b>reverse</b>.</p></div>
            <div className="pc-callout purple"><div className="pc-callout-label">Pressure and volume</div><p>Higher pressure (smaller volume) favours <b>fewer</b> gas moles; lower pressure favours <b>more</b>. Equal moles on both sides: no shift.</p></div>
          </div>
          <div className="pc-callout">
            <div className="pc-callout-label">Temperature</div>
            <p>Raising the temperature favours the <b>endothermic</b> direction; lowering it favours the <b>exothermic</b> direction. Temperature is the only one of these that <b>changes K</b>.</p>
          </div>
          <h3>The lab: disturb it, predict, then watch</h3>
          <LeChatelierLab />
          <Img file="eq-le-chatelier.webp" alt="How concentration, pressure and temperature changes shift an equilibrium" caption="Le Chatelier's principle at a glance" />
          <VideoBlock title="Le Chatelier's Principle" desc="How a system at equilibrium answers when you push it." file={VIDEOS.shift} />
        </section>

        <section className="pc-section pc-reveal" id="eq-sec-no2">
          <SectionHead num="12" tag="See the shift" title="The brown gas you can watch" />
          <p>Nitrogen dioxide is brown and its partner N₂O₄ is colourless, so you can <b>see</b> an equilibrium move.</p>
          <Predict id="syringe" />
          <NO2Syringe />
          <Img file="eq-no2.webp" alt="Sealed tubes of NO2 and N2O4 in ice and in hot water" caption="Cold is pale, hot is dark" />
        </section>

        <section className="pc-section pc-reveal" id="eq-sec-cat">
          <SectionHead num="13" tag="Faster, not further" title="Catalysts and inert gases" />
          <div className="pc-two">
            <div className="pc-callout"><div className="pc-callout-label">Catalyst</div><p>Increases the rates of <b>both</b> reactions. Equilibrium is reached faster; K and the composition do <b>not</b> change.</p></div>
            <div className="pc-callout purple"><div className="pc-callout-label">Inert gas</div><p>At <b>constant volume</b>: no shift. At <b>constant pressure</b>: the volume increases and equilibrium may shift towards <b>more</b> gas moles.</p></div>
          </div>
          <Predict id="catalyst" />
          <CatalystLab />
          <h3>Game: right, left or no shift?</h3>
          <Sort items={SORT_SHIFT} kind="shift" title="Where does it shift?" />
          <Img file="eq-catalyst.webp" alt="A catalyst lowers the time to reach the same equilibrium" caption="Same equilibrium, sooner" />
        </section>

        <section className="pc-section pc-reveal" id="eq-sec-haber">
          <SectionHead num="14" tag="Feeding the world" title="Industrial application: the Haber process" />
          <div className="hy-eqline">N₂(g) + 3H₂(g) ⇌ 2NH₃(g) + heat</div>
          <p>The forward reaction is <b>exothermic</b> and the number of gas moles falls from <b>four to two</b>.</p>
          <div className="pc-term-grid">
            <div className="pc-term gs-var" style={{ "--c": "#22d3ee" }}><span className="gs-var-ic">🗜️</span><h4>High pressure</h4><p>Favours ammonia, the side with fewer gas moles.</p></div>
            <div className="pc-term gs-var" style={{ "--c": "#fb923c" }}><span className="gs-var-ic">🌡️</span><h4>Compromise temperature</h4><p>Low favours yield, but a practical rate needs more heat.</p></div>
            <div className="pc-term gs-var" style={{ "--c": "#a78bfa" }}><span className="gs-var-ic">⚙️</span><h4>Iron catalyst</h4><p>Reaches equilibrium faster; does not change the yield.</p></div>
            <div className="pc-term gs-var" style={{ "--c": "#4ade80" }}><span className="gs-var-ic">📤</span><h4>Remove NH₃</h4><p>Pulls the equilibrium towards more product.</p></div>
          </div>
          <HaberPlant />
          <Img file="eq-haber.webp" alt="Flow diagram of the Haber process with recycle of unreacted gases" caption="The Haber process" />
        </section>

        <section className="pc-section pc-reveal" id="eq-sec-vant">
          <SectionHead num="15" tag="K and temperature" title="The Van't Hoff equation" />
          <LawBanner law="It describes how the equilibrium constant changes with temperature. Differential form:" formula="d(ln K) / dT = ΔH° / (RT²)" />
          <LawBanner law="If ΔH° is roughly constant over the range, the integrated form is:" formula="ln(K₂/K₁) = (ΔH° / R) (1/T₁ − 1/T₂)" note="T in kelvin; use consistent units for ΔH° and R" />
          <div className="pc-two">
            <div className="pc-callout"><div className="pc-callout-label">Endothermic</div><p>K <b>increases</b> as temperature increases.</p></div>
            <div className="pc-callout purple"><div className="pc-callout-label">Exothermic</div><p>K <b>decreases</b> as temperature increases.</p></div>
          </div>
          <Predict id="vant" />
          <VantHoffLab />
          <Img file="eq-vant-hoff.webp" alt="Graphs of ln K against 1/T for exothermic and endothermic reactions" caption="The Van't Hoff plot" />
          <VideoBlock title="Haber Process and Van't Hoff Equation" desc="Choosing the best conditions, and why K depends on temperature." file={VIDEOS.haber} />
        </section>

        <section className="pc-section pc-reveal" id="eq-sec-worked">
          <SectionHead num="16" tag="Show your working" title="Worked examples and practice arena" />
          <p>Try each one in your notebook first, then open the solution step by step.</p>
          <SolvedExamples examples={EXAMPLES} />
          <h3>Practice arena</h3>
          <p>10 questions in each set. Every new set has new numbers. Build a streak.</p>
          <NumericalArena makers={PROBLEMS} first={FIRST_PROBLEM} />
          <h3>Match the idea to its formula</h3>
          <FormulaMatch pairs={MATCH_PAIRS} />
        </section>

        <section className="pc-section pc-reveal" id="eq-sec-daily">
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
          <Img file="eq-everyday.webp" alt="Equilibrium in soft drinks, blood, lime kilns, factories and natural water" caption="Equilibrium around you" />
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

        <section className="pc-section pc-reveal" id="eq-sec-higher">
          <SectionHead num="18" tag="Looking ahead" title="Connections with higher education" />
          <HigherEdMap />
        </section>

        <section className="pc-section pc-reveal" id="eq-sec-global">
          <SectionHead num="19" tag="The bigger picture" title="Global opportunities and career connections" />
          <p>Equilibrium thinking is used wherever a reaction can run both ways.</p>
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
                <p>See the full roadmap after Class 12 — courses, entrance exams, jobs in India and abroad, industries and skills linked to equilibrium. Every figure carries a verification tag.</p>
                <button className="pc-btn" onClick={onViewBeyond}>Explore careers <ArrowRight size={18} /></button>
              </div>
            </div>
          )}
        </section>

        <section className="pc-section pc-reveal" id="eq-sec-think">
          <SectionHead num="20" tag="Your turn" title="Think and answer" />
          <p>Answer each one in your notebook first — then reveal the answer.</p>
          <RevealList items={thinkQs} />
        </section>

        <section className="pc-section pc-reveal" id="eq-sec-quiz">
          <SectionHead num="21" tag="Check yourself" title="Quick quiz" />
          <p>Five quick questions. No pressure — you can retry.</p>
          <MiniQuiz data={midQuizData} />
        </section>

        <section className="pc-section pc-reveal" id="eq-sec-check">
          <SectionHead num="22" tag="Self-evaluation" title="True or false, a revision round and your checklist" />
          <p>Mark each statement True or False.</p>
          <TrueFalse items={tfItems} />
          <h3>Rapid revision round — one-word answers</h3>
          <p>Say the answer out loud, then flip the card.</p>
          <Flashcards cards={flashcards} />
          <h3>Can you do all this?</h3>
          <SelfCheck items={selfChecks} />
        </section>

        <section className="pc-section pc-reveal" id="eq-sec-memory">
          <SectionHead num="23" tag="Revise in a minute" title="Exam tips and one-minute memory sheet" />
          <div className="pc-formula-grid">
            <div className="pc-formula-card o"><div className="lbl">Equilibrium</div><div className="s al-sheet">rate(f) = rate(r)</div></div>
            <div className="pc-formula-card c"><div className="lbl">Kc</div><div className="s al-sheet">[C]^c[D]^d / [A]^a[B]^b</div></div>
            <div className="pc-formula-card g"><div className="lbl">Kp–Kc</div><div className="s al-sheet">Kp = Kc(RT)^Δn(g)</div></div>
            <div className="pc-formula-card o"><div className="lbl">Q &lt; K</div><div className="s al-sheet">forward</div></div>
            <div className="pc-formula-card c"><div className="lbl">Q &gt; K</div><div className="s al-sheet">reverse</div></div>
            <div className="pc-formula-card g"><div className="lbl">Van't Hoff</div><div className="s al-sheet">ln(K₂/K₁) = (ΔH°/R)(1/T₁ − 1/T₂)</div></div>
          </div>
          <Img file="eq-memory-sheet.webp" alt="One-minute revision sheet for equilibrium" caption="Save or screenshot this for revision" />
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
            <p>Equilibrium is a busy balance: both reactions run at equal rates. K says how far a reaction goes, Q says which way it must move now, and Le Chatelier tells you how it answers a push. Only temperature changes K.</p>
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
              <p className="pc-cta-desc">Lock in what you've learned about equilibrium and mark this lesson as complete.</p>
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
