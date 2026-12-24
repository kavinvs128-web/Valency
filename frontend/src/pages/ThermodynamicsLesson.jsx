import { useState, useEffect, useCallback } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import "../styles/PeriodicClassification.css";
import "../styles/Hydrogen.css";
import "../styles/Alkali.css";
import "../styles/Gaseous.css";
import "../styles/Thermodynamics.css";
import {
  sideNavItems, objectives, PROCESSES, everyday, industrial, higherEd, globalOps, skills, thinkQs,
  examTips, chain, midQuizData, fullQuizData, tfItems, flashcards,
  SORT_THERMO_KINETICS, SORT_SYSTEMS, SORT_PROPERTIES, SORT_FUNCTIONS, SORT_SIGNS, SORT_EXO, SORT_ENTROPY,
} from "../data/thermoData.js";
import { VideoBlock, Figure, SectionHead, RevealList } from "../components/hydrogen/shared.jsx";
import { MiniQuiz, TrueFalse, Flashcards, QuizPage } from "../components/hydrogen/StudyWidgets.jsx";
import { PredictQ, SortGame, HeroSystem, SystemTypes, PropertySplit, PVWorkLab, ProcessLab } from "../components/thermo/SystemWidgets.jsx";
import { FirstLawLab, EnthalpyProfile, DeltaHCalc, EquationMachine, EnthalpyTypes, HfCalc } from "../components/thermo/EnergyWidgets.jsx";
import { HessPaths, HessPuzzle, BornHaber, HeatLab, CpCv, Calorimeter } from "../components/thermo/HessWidgets.jsx";
import { EntropyBox, EntropyChange, UniverseLab, AbsoluteZero, GibbsLab, EquilibriumLab } from "../components/thermo/SpontWidgets.jsx";
import { SolvedExamples, NumericalArena, FormulaMatch, SelfCheck } from "../components/thermo/StudyBits.jsx";

const Img = (props) => <Figure folder="thermodynamics" {...props} />;

function HigherEdMap() {
  return (
    <div className="pc-mm-wrap">
      <div className="pc-mm-hub-row"><div className="pc-mm-hub">Energy</div></div>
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

export default function ThermodynamicsLesson({ onBack, onViewBeyond, darkMode = true }) {
  const [activeNav, setActiveNav] = useState("td-hero");
  const [progress, setProgress] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);
  const rootClass = darkMode ? "pc-root gs-root td-root" : "pc-root gs-root td-root light";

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
        title="Thermodynamics"
        icon="🔥"
        rootClass="gs-root td-root"
        passMsg="You passed — systems, the first law, enthalpy, Hess's law, entropy and Gibbs energy are in good shape."
        failMsg="Not quite — replay the first-law and Gibbs labs, check every sign, then retry."
      />
    );
  }

  return (
    <div className={rootClass}>
      <div className="pc-topbar">
        <div className="pc-top-left">
          <button className="pc-back-btn" onClick={onBack}><ArrowLeft size={16} /> Back to Class 11</button>
        </div>
        <div className="pc-page-pill"><span>🔥</span><span>Thermodynamics</span></div>
      </div>

      <div className="pc-progress-rail"><div className="pc-progress-fill" style={{ width: `${progress}%` }} /></div>

      <nav className="pc-side-nav">
        {sideNavItems.map((item) => (
          <button key={item.id} data-label={item.label} aria-label={item.label} className={activeNav === item.id ? "pc-active" : ""} onClick={() => jumpTo(item.id)} />
        ))}
      </nav>

      <header className="pc-hero gs-hero" id="td-hero">
        <div className="pc-hero-inner">
          <div className="pc-hero-text">
            <div className="pc-hero-eyebrow">Class 11 Chemistry <span className="pc-crumb">›</span> Unit 7</div>
            <h1 className="pc-hero-title td-title"><span className="o">Thermo</span><span className="c">dynamics</span></h1>
            <p className="pc-hero-sub">
              Why does ice melt, fuel burn and a cold pack get cold? Follow heat, work and disorder —
              and learn the one equation that decides whether anything can happen at all.
            </p>
            <div className="pc-chip-row">
              <div className="pc-chip o">ΔU = q + w <span className="full">— energy is conserved</span></div>
              <div className="pc-chip c">ΔG = ΔH − TΔS <span className="full">— will it happen?</span></div>
            </div>
          </div>
          <HeroSystem />
        </div>
      </header>

      <div className="pc-lesson-wrap">
        <section className="pc-section pc-reveal" id="td-sec-obj">
          <SectionHead num="1" tag="Your mission" title="Learning outcomes" />
          <p>By the end of this lesson you will be able to:</p>
          <div className="pc-obj-grid">
            {objectives.map((o, i) => (
              <div className="pc-obj" key={o}><span className="pc-obj-num">{String(i + 1).padStart(2, "0")}</span><p>{o}</p></div>
            ))}
          </div>
        </section>

        <section className="pc-section pc-reveal" id="td-sec-intro">
          <SectionHead num="2" tag="The science of energy" title="Introduction to thermodynamics" />
          <div className="pc-callout">
            <div className="pc-callout-label">What it is</div>
            <p>Thermodynamics is the branch of science that deals with the energy changes accompanying physical and chemical processes. It helps us understand heat, work, energy transfer, equilibrium and whether a process is thermodynamically spontaneous.</p>
          </div>
          <div className="pc-callout purple">
            <div className="pc-callout-label">What it does NOT tell you</div>
            <p>Thermodynamics predicts the <b>direction</b> and the <b>energy changes</b> of a process. It does not tell us <b>how fast</b> the process occurs — that is chemical kinetics.</p>
          </div>
          <h3>Game: thermodynamics or kinetics?</h3>
          <SortGame items={SORT_THERMO_KINETICS} kind="thermo" title="Which branch answers it?" />
          <VideoBlock title="Energy, Systems and Surroundings" desc="What thermodynamics is, and the three words every problem starts with." file="theromodynamics/Thermodynamics_ Energy, Systems, and Surroundings.mp4" />
        </section>

        <section className="pc-section pc-reveal" id="td-sec-system">
          <SectionHead num="3" tag="Draw the line" title="System, surroundings and boundary" />
          <div className="pc-term-grid">
            <div className="pc-term gs-var" style={{ "--c": "#fb923c" }}><span className="gs-var-ic">🧪</span><h4>System</h4><p>The part of the universe selected for investigation, such as reacting chemicals inside a flask.</p></div>
            <div className="pc-term gs-var" style={{ "--c": "#22d3ee" }}><span className="gs-var-ic">🌍</span><h4>Surroundings</h4><p>Everything outside the system that can interact with it.</p></div>
            <div className="pc-term gs-var" style={{ "--c": "#a78bfa" }}><span className="gs-var-ic">🧱</span><h4>Boundary</h4><p>The real or imaginary surface separating the system from its surroundings.</p></div>
          </div>
          <div className="pc-callout">
            <div className="pc-callout-label">The universe</div>
            <p><b>System + surroundings = the universe</b> for the thermodynamic study.</p>
          </div>
          <h3>Types of systems</h3>
          <PredictQ id="system" />
          <SystemTypes />
          <h3>Game: name the system</h3>
          <SortGame items={SORT_SYSTEMS} kind="systems" title="Open, closed or isolated?" />
          <Img file="thermo-systems.webp" alt="An open, a closed and an isolated system with arrows for matter and energy" caption="Open, closed and isolated systems" />
        </section>

        <section className="pc-section pc-reveal" id="td-sec-props">
          <SectionHead num="4" tag="Know your quantities" title="Properties: intensive, extensive, state and path" />
          <h3>Intensive and extensive properties</h3>
          <div className="pc-two">
            <div className="pc-callout"><div className="pc-callout-label">Intensive</div><p>Do <b>not</b> depend on the amount of matter. Examples: temperature, pressure and density.</p></div>
            <div className="pc-callout purple"><div className="pc-callout-label">Extensive</div><p>Depend on the amount of matter. Examples: mass, volume and internal energy.</p></div>
          </div>
          <PropertySplit />
          <SortGame items={SORT_PROPERTIES} kind="props" title="Intensive or extensive?" />
          <h3>State functions and path functions</h3>
          <div className="pc-two">
            <div className="pc-callout"><div className="pc-callout-label">State functions</div><p>Depend only on the initial and final states: pressure, volume, temperature, internal energy, enthalpy and entropy.</p></div>
            <div className="pc-callout purple"><div className="pc-callout-label">Path functions</div><p>Depend on the path followed. Heat (q) and work (w) are path functions.</p></div>
          </div>
          <SortGame items={SORT_FUNCTIONS} kind="funcs" title="State or path function?" />
          <h3>See it: same start, same end, different work</h3>
          <PVWorkLab />
          <Img file="thermo-state-path.webp" alt="Two routes between the same start and end points with different work" caption="State and path functions" />
        </section>

        <section className="pc-section pc-reveal" id="td-sec-process">
          <SectionHead num="5" tag="Ways to change" title="Thermodynamic processes" />
          <div className="td-proc-grid">
            {PROCESSES.map((p) => (
              <div className="td-proc-card" key={p.id}>
                <span className="td-proc-ic">{p.icon}</span>
                <h4>{p.label}</h4>
                <p>{p.cond}</p>
              </div>
            ))}
          </div>
          <ProcessLab />
          <div className="pc-two">
            <div className="pc-callout"><div className="pc-callout-label">Reversible process</div><p>Proceeds through equilibrium states and can be reversed by an infinitesimal change.</p></div>
            <div className="pc-callout purple"><div className="pc-callout-label">Irreversible process</div><p>Cannot exactly restore both the system and the surroundings. Natural processes are generally irreversible.</p></div>
          </div>
          <Img file="thermo-processes.webp" alt="Pressure–volume diagrams of isothermal, adiabatic, isobaric, isochoric and cyclic processes" caption="Five processes on a P–V diagram" />
        </section>

        <section className="pc-section pc-reveal" id="td-sec-first">
          <SectionHead num="6" tag="Energy is conserved" title="Heat, work, internal energy and the first law" />
          <div className="pc-term-grid">
            <div className="pc-term gs-var" style={{ "--c": "#fb7185" }}><span className="gs-var-ic">🔥</span><h4>Heat <span className="gs-sym">q</span></h4><p>Energy transferred because of a temperature difference.</p></div>
            <div className="pc-term gs-var" style={{ "--c": "#22d3ee" }}><span className="gs-var-ic">⚙️</span><h4>Work <span className="gs-sym">w</span></h4><p>Energy transferred when a force acts through a distance.</p></div>
            <div className="pc-term gs-var" style={{ "--c": "#4ade80" }}><span className="gs-var-ic">🔋</span><h4>Internal energy <span className="gs-sym">U</span></h4><p>Total microscopic kinetic and potential energy of the particles in a system.</p></div>
          </div>
          <h3>The chemistry sign convention</h3>
          <div className="pc-two">
            <div className="pc-callout"><div className="pc-callout-label">q</div><p><b>Positive</b> when heat is absorbed by the system; <b>negative</b> when heat is released.</p></div>
            <div className="pc-callout purple"><div className="pc-callout-label">w</div><p><b>Positive</b> when work is done <b>on</b> the system; <b>negative</b> when work is done <b>by</b> the system.</p></div>
          </div>
          <SortGame items={SORT_SIGNS} kind="signs" title="What is the sign?" />
          <LawBanner law="Energy can neither be created nor destroyed; it can only be converted from one form to another." formula="ΔU = q + w" note="chemistry sign convention" />
          <PredictQ id="firstlaw" />
          <FirstLawLab />
          <h3>Pressure–volume work</h3>
          <LawBanner law="At constant external pressure, the work of expansion or compression is:" formula="w = −P(ext) × ΔV = −P(ext)(V₂ − V₁)" />
          <div className="pc-two">
            <div className="pc-callout"><div className="pc-callout-label">Expansion</div><p>ΔV is positive, so <b>w is negative</b> — the system does work.</p></div>
            <div className="pc-callout purple"><div className="pc-callout-label">Compression</div><p>ΔV is negative, so <b>w is positive</b>. At constant volume the PV work is zero.</p></div>
          </div>
          <Img file="thermo-first-law.webp" alt="A gas in a cylinder with heat and work arrows and the sign convention" caption="Heat, work and the sign convention" />
          <VideoBlock title="Heat, Work and the First Law" desc="Why the signs matter, and how energy moves in and out of a system." file="theromodynamics/Heat, Work, and the First Law of Thermodynamics.mp4" />
        </section>

        <section className="pc-section pc-reveal" id="td-sec-enthalpy">
          <SectionHead num="7" tag="Heat at constant pressure" title="Enthalpy and enthalpy change" />
          <LawBanner law="Enthalpy is a state function defined by:" formula="H = U + PV" note="at constant pressure (PV work only), the heat exchanged = ΔH" />
          <div className="hy-eqline">ΔH = ΔU + Δ(PV)  ·  for ideal gases: ΔH = ΔU + Δn(g)RT</div>
          <p>Δn(g) = moles of gaseous products minus moles of gaseous reactants.</p>
          <h3>Exothermic and endothermic</h3>
          <EnthalpyProfile />
          <SortGame items={SORT_EXO} kind="exo" title="Heat out or heat in?" />
          <h3>ΔH from ΔU — try it</h3>
          <DeltaHCalc />
          <Img file="thermo-enthalpy-profiles.webp" alt="Enthalpy diagrams for an exothermic and an endothermic reaction" caption="Exothermic and endothermic" />
        </section>

        <section className="pc-section pc-reveal" id="td-sec-thermochem">
          <SectionHead num="8" tag="Equations with energy" title="Thermochemical equations and enthalpy changes" />
          <p>A thermochemical equation is a balanced equation that includes <b>physical states</b> and the <b>enthalpy change</b>.</p>
          <EquationMachine />
          <h3>Important enthalpy changes</h3>
          <EnthalpyTypes />
          <h3>Reaction enthalpy from formation enthalpies</h3>
          <div className="hy-eqline">ΔH(reaction) = Σ[coefficient × ΔHf(products)] − Σ[coefficient × ΔHf(reactants)]</div>
          <HfCalc />
        </section>

        <section className="pc-section pc-reveal" id="td-sec-hess">
          <SectionHead num="9" tag="The shortcut" title="Hess's law of constant heat summation" />
          <LawBanner law="The total enthalpy change for a reaction is the same whether it takes place in one step or several, provided the initial and final states are the same." formula="ΔH(total) = ΔH₁ + ΔH₂ + …" note="because enthalpy is a state function" />
          <PredictQ id="hess" />
          <HessPaths />
          <h3>How to use Hess's law</h3>
          <div className="pc-tip-list">
            {["Reverse an equation when necessary and reverse the sign of its enthalpy change.", "Multiply or divide an equation by a factor and do the same to its enthalpy change.", "Add the adjusted equations and cancel substances appearing on both sides.", "Add the adjusted enthalpy changes to obtain the required value."].map((t) => <div className="pc-tip" key={t}>{t}</div>)}
          </div>
          <h3>Puzzle: build the target equation</h3>
          <HessPuzzle />
          <Img file="thermo-hess-cycle.webp" alt="Enthalpy ladder showing a direct route and a two-step route with equal totals" caption="Hess's law" />
          <VideoBlock title="Enthalpy and Hess's Law" desc="Why heat of reaction can be added like a bank balance." file="theromodynamics/Understanding Enthalpy and Hess's Law.mp4" />
        </section>

        <section className="pc-section pc-reveal" id="td-sec-born">
          <SectionHead num="10" tag="Hess's law on a crystal" title="Lattice energy and the Born–Haber cycle" />
          <p>Lattice energy is associated with the formation or separation of an ionic crystal from its gaseous ions. Lattice enthalpy of <b>formation</b> is usually negative; lattice <b>dissociation</b> enthalpy is positive.</p>
          <p>The Born–Haber cycle combines sublimation, bond dissociation, ionisation, electron gain and lattice formation to calculate an unknown lattice enthalpy.</p>
          <BornHaber />
          <Img file="thermo-born-haber.webp" alt="Born–Haber cycle for sodium chloride as an energy staircase" caption="The Born–Haber cycle for NaCl" />
        </section>

        <section className="pc-section pc-reveal" id="td-sec-calor">
          <SectionHead num="11" tag="Measuring heat" title="Heat capacity and calorimetry" />
          <div className="pc-term-grid">
            <div className="pc-term gs-var" style={{ "--c": "#fb923c" }}><span className="gs-var-ic">🥣</span><h4>Heat capacity <span className="gs-sym">C</span></h4><p>Heat required to raise the temperature of a body by one kelvin.</p></div>
            <div className="pc-term gs-var" style={{ "--c": "#22d3ee" }}><span className="gs-var-ic">⚖️</span><h4>Specific heat <span className="gs-sym">c</span></h4><p>Heat required to raise unit mass by one kelvin.</p></div>
            <div className="pc-term gs-var" style={{ "--c": "#a78bfa" }}><span className="gs-var-ic">🧮</span><h4>Molar heat capacity</h4><p>Heat required to raise one mole by one kelvin.</p></div>
          </div>
          <LawBanner law="Heat absorbed or released when the temperature changes:" formula="q = m c ΔT" />
          <PredictQ id="calor" />
          <HeatLab />
          <h3>C<sub>p</sub> and C<sub>v</sub></h3>
          <p>At constant volume the heat capacity is C<sub>v</sub>; at constant pressure it is C<sub>p</sub>. For one mole of an ideal gas: <b>C<sub>p</sub> − C<sub>v</sub> = R</b>.</p>
          <CpCv />
          <h3>Calorimetry</h3>
          <p>In an ideal insulated experiment, heat lost by the hot part equals heat gained by the cold part and the calorimeter. The reaction heat is the <b>negative</b> of the heat absorbed by the calorimeter and its contents.</p>
          <Calorimeter />
          <Img file="thermo-calorimeters.webp" alt="A coffee-cup calorimeter and a bomb calorimeter side by side" caption="Constant pressure versus constant volume" />
        </section>

        <section className="pc-section pc-reveal" id="td-sec-entropy">
          <SectionHead num="12" tag="Which way does it go?" title="The second law and entropy" />
          <p>The first law accounts for conservation of energy but does not predict the <b>direction</b> of a spontaneous process. The second law introduces <b>entropy</b>.</p>
          <LawBanner law="Entropy (S) is a state function related to energy dispersal and the number of accessible microscopic arrangements. For a reversible change:" formula="ΔS = q(rev) / T" note="SI unit of molar entropy: J mol⁻¹ K⁻¹" />
          <PredictQ id="entropy" />
          <EntropyBox />
          <h3>Does the entropy rise or fall?</h3>
          <p>Entropy generally increases when a solid melts, a liquid vaporises, a gas expands, or the number of gas particles increases. The actual change depends on the process.</p>
          <SortGame items={SORT_ENTROPY} kind="entropy" title="Entropy up or down?" />
          <h3>ΔS = q(rev) / T</h3>
          <EntropyChange />
          <h3>Entropy change of the universe</h3>
          <div className="hy-eqline">ΔS(universe) = ΔS(system) + ΔS(surroundings)</div>
          <p>For a <b>spontaneous</b> process the total entropy change of the universe is <b>positive</b>. For a <b>reversible</b> process it is <b>zero</b>.</p>
          <UniverseLab />
          <h3>The third law</h3>
          <p>The entropy of a perfect crystalline substance is <b>zero at absolute zero (0 K)</b>. This gives a reference point for absolute entropies.</p>
          <AbsoluteZero />
          <Img file="thermo-entropy.webp" alt="Ordered ice, liquid water and steam showing rising entropy" caption="Entropy rises from solid to liquid to gas" />
        </section>

        <section className="pc-section pc-reveal" id="td-sec-gibbs">
          <SectionHead num="13" tag="The deciding equation" title="Gibbs free energy and spontaneity" />
          <LawBanner law="Gibbs free energy (G) is a state function: G = H − TS. At constant temperature and pressure:" formula="ΔG = ΔH − TΔS" note="use kelvin and consistent energy units" />
          <div className="td-three">
            <div className="td-three-card" style={{ "--c": "#4ade80" }}><b>ΔG negative</b><span>Spontaneous in the forward direction.</span></div>
            <div className="td-three-card" style={{ "--c": "#fb7185" }}><b>ΔG positive</b><span>Forward process is non-spontaneous; the reverse is favoured.</span></div>
            <div className="td-three-card" style={{ "--c": "#facc15" }}><b>ΔG zero</b><span>The reaction mixture is at equilibrium.</span></div>
          </div>
          <PredictQ id="gibbs" />
          <GibbsLab />
          <div className="pc-callout purple">
            <div className="pc-callout-label">Spontaneous does not mean fast</div>
            <p>Spontaneity (ΔG &lt; 0) says a change is <b>allowed</b>. How fast it runs is a question for kinetics. Diamond turning into graphite is spontaneous, yet no one has ever watched it happen.</p>
          </div>
          <Img file="thermo-gibbs-table.webp" alt="Table of the four ΔH and ΔS sign combinations and what they mean for spontaneity" caption="Temperature and spontaneity" />
          <VideoBlock title="Entropy and Gibbs Free Energy" desc="Disorder, temperature and the equation that decides what can happen." file="theromodynamics/Entropy and Gibbs Free Energy.mp4" />
        </section>

        <section className="pc-section pc-reveal" id="td-sec-k">
          <SectionHead num="14" tag="Energy meets equilibrium" title="Gibbs energy and the equilibrium constant" />
          <LawBanner law="Under standard conditions, with T in kelvin and K dimensionless:" formula="ΔG° = −RT ln K" />
          <div className="td-three">
            <div className="td-three-card" style={{ "--c": "#4ade80" }}><b>K &gt; 1</b><span>ΔG° is negative.</span></div>
            <div className="td-three-card" style={{ "--c": "#fb7185" }}><b>K &lt; 1</b><span>ΔG° is positive.</span></div>
            <div className="td-three-card" style={{ "--c": "#facc15" }}><b>K = 1</b><span>ΔG° is zero.</span></div>
          </div>
          <p>At equilibrium, ΔG for the reaction mixture is zero. The <b>standard</b> Gibbs energy change need not be zero unless K = 1.</p>
          <EquilibriumLab />
          <Img file="thermo-gibbs-k.webp" alt="Free energy against extent of reaction with its minimum at equilibrium" caption="Reactions roll downhill to equilibrium" />
        </section>

        <section className="pc-section pc-reveal" id="td-sec-worked">
          <SectionHead num="15" tag="Show your working" title="Worked examples and practice arena" />
          <p>Try each one in your notebook first, then open the solution step by step.</p>
          <SolvedExamples />
          <h3>Practice arena</h3>
          <p>10 questions in each set. Every new set has new numbers. Build a streak.</p>
          <NumericalArena />
          <h3>Match the quantity to its formula</h3>
          <FormulaMatch />
        </section>

        <section className="pc-section pc-reveal" id="td-sec-daily">
          <SectionHead num="16" tag="It's everywhere" title="Applications of thermodynamics" />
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
          <Img file="thermo-everyday.webp" alt="Thermodynamics in fuels, food, refrigeration, engines and industry" caption="Thermodynamics around you" />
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

        <section className="pc-section pc-reveal" id="td-sec-higher">
          <SectionHead num="17" tag="Looking ahead" title="Connections with higher education" />
          <HigherEdMap />
        </section>

        <section className="pc-section pc-reveal" id="td-sec-global">
          <SectionHead num="18" tag="The bigger picture" title="Global opportunities and career connections" />
          <p>Thermodynamics is the foundation of work in energy, chemicals, materials and climate.</p>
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
                <p>See the full roadmap after Class 12 — courses, entrance exams, jobs in India and abroad, industries and skills linked to thermodynamics. Every figure carries a verification tag.</p>
                <button className="pc-btn" onClick={onViewBeyond}>Explore careers <ArrowRight size={18} /></button>
              </div>
            </div>
          )}
        </section>

        <section className="pc-section pc-reveal" id="td-sec-think">
          <SectionHead num="19" tag="Your turn" title="Think and answer" />
          <p>Answer each one in your notebook first — then reveal the answer.</p>
          <RevealList items={thinkQs} />
        </section>

        <section className="pc-section pc-reveal" id="td-sec-quiz">
          <SectionHead num="20" tag="Check yourself" title="Quick quiz" />
          <p>Five quick questions. No pressure — you can retry.</p>
          <MiniQuiz data={midQuizData} />
        </section>

        <section className="pc-section pc-reveal" id="td-sec-check">
          <SectionHead num="21" tag="Self-evaluation" title="True or false, a revision round and your checklist" />
          <p>Mark each statement True or False.</p>
          <TrueFalse items={tfItems} />
          <h3>Rapid revision round — one-word answers</h3>
          <p>Say the answer out loud, then flip the card.</p>
          <Flashcards cards={flashcards} />
          <h3>Can you do all this?</h3>
          <SelfCheck />
        </section>

        <section className="pc-section pc-reveal" id="td-sec-memory">
          <SectionHead num="22" tag="Revise in a minute" title="Exam tips and one-minute memory sheet" />
          <div className="pc-formula-grid">
            <div className="pc-formula-card o"><div className="lbl">First law</div><div className="f">ΔU = q + w</div></div>
            <div className="pc-formula-card c"><div className="lbl">Expansion work</div><div className="f">w = −P(ext)ΔV</div></div>
            <div className="pc-formula-card g"><div className="lbl">Enthalpy</div><div className="f">H = U + PV</div></div>
            <div className="pc-formula-card o"><div className="lbl">ΔH and ΔU</div><div className="f">ΔH = ΔU + Δn(g)RT</div></div>
            <div className="pc-formula-card c"><div className="lbl">Heat change</div><div className="f">q = m c ΔT</div></div>
            <div className="pc-formula-card g"><div className="lbl">Heat capacities</div><div className="f">Cp − Cv = R</div></div>
            <div className="pc-formula-card o"><div className="lbl">Entropy</div><div className="f">ΔS = q(rev)/T</div></div>
            <div className="pc-formula-card c"><div className="lbl">Gibbs energy</div><div className="f">ΔG = ΔH − TΔS</div></div>
            <div className="pc-formula-card g"><div className="lbl">Equilibrium</div><div className="s al-sheet">ΔG° = −RT ln K</div></div>
          </div>
          <Img file="thermo-memory-sheet.webp" alt="One-minute revision sheet for thermodynamics" caption="Save or screenshot this for revision" />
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
            <p>Energy is conserved (ΔU = q + w), enthalpy tracks heat at constant pressure, and entropy measures dispersal. Together they give ΔG = ΔH − TΔS: negative ΔG means the change can happen by itself, and zero means equilibrium.</p>
          </div>
          <div className="pc-teacher">
            <p>Teacher note: items marked “extra” are standard textbook facts beyond the lesson notes, and numerical data (enthalpies, heat capacities) are typical data-table values. Follow the prescribed Tamil Nadu State Board textbook and current syllabus for the exact scope of examination coverage.</p>
          </div>
        </section>

        <div className="pc-cta-card">
          <div className="pc-cta-left">
            <div className="pc-cta-icon">🧠</div>
            <div>
              <h2 className="pc-cta-title">It's quiz time</h2>
              <p className="pc-cta-desc">Lock in what you've learned about energy and spontaneity and mark this lesson as complete.</p>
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
