import { useState, useEffect, useCallback } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import "../styles/PeriodicClassification.css";
import "../styles/Hydrogen.css";
import "../styles/Alkali.css";
import "../styles/Gaseous.css";
import {
  sideNavItems, objectives, variables, examplesOfGases, everyday, industrial, higherEd, globalOps, skills, thinkQs,
  examTips, chain, midQuizData, fullQuizData, tfItems, flashcards,
} from "../data/gaseousData.js";
import { VideoBlock, Figure, SectionHead, RevealList, SafetyNote } from "../components/hydrogen/shared.jsx";
import { MiniQuiz, TrueFalse, Flashcards, QuizPage } from "../components/hydrogen/StudyWidgets.jsx";
import {
  HeroChamber, StatesCompare, UnitConverter, Predict, BoyleLab, CharlesLab, PressureLab, AvogadroLab,
  CombinedSolver, IdealGasCalc, PickR, DensityCards,
} from "../components/gaseous/LawWidgets.jsx";
import { DaltonMixer, OverWater, KmtCards, SpeedCurve, EffusionRace, AmmoniaTube } from "../components/gaseous/KineticWidgets.jsx";
import { ZGraph, VdwExplorer, Liquefier, SolvedExamples, NumericalArena, FormulaMatch, SelfCheck } from "../components/gaseous/RealWidgets.jsx";

const Img = (props) => <Figure folder="gaseous" {...props} />;

function HigherEdMap() {
  return (
    <div className="pc-mm-wrap">
      <div className="pc-mm-hub-row"><div className="pc-mm-hub">Gases</div></div>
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

function LawBanner({ law, formula, constant }) {
  return (
    <div className="gs-law">
      <p>{law}</p>
      <div className="gs-law-f">{formula}</div>
      <div className="gs-law-c">🔒 Kept constant: <b>{constant}</b></div>
    </div>
  );
}

export default function GaseousLesson({ onBack, onViewBeyond, darkMode = true }) {
  const [activeNav, setActiveNav] = useState("gs-hero");
  const [progress, setProgress] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);
  const rootClass = darkMode ? "pc-root gs-root" : "pc-root gs-root light";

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
        title="Gaseous State"
        icon="🎈"
        rootClass="gs-root"
        passMsg="You passed — the gas laws, PV = nRT, kinetic theory and real gases are in good shape."
        failMsg="Not quite — play with the gas labs again, check which quantity each law keeps constant, then retry."
      />
    );
  }

  return (
    <div className={rootClass}>
      <div className="pc-topbar">
        <div className="pc-top-left">
          <button className="pc-back-btn" onClick={onBack}><ArrowLeft size={16} /> Back to Class 11</button>
        </div>
        <div className="pc-page-pill"><span>🎈</span><span>Gaseous State</span></div>
      </div>

      <div className="pc-progress-rail"><div className="pc-progress-fill" style={{ width: `${progress}%` }} /></div>

      <nav className="pc-side-nav">
        {sideNavItems.map((item) => (
          <button key={item.id} data-label={item.label} aria-label={item.label} className={activeNav === item.id ? "pc-active" : ""} onClick={() => jumpTo(item.id)} />
        ))}
      </nav>

      <header className="pc-hero gs-hero" id="gs-hero">
        <div className="pc-hero-inner">
          <div className="pc-hero-text">
            <div className="pc-hero-eyebrow">Class 11 Chemistry <span className="pc-crumb">›</span> Unit 6</div>
            <h1 className="pc-hero-title"><span className="o">Gaseous</span> <span className="c">State</span></h1>
            <p className="pc-hero-sub">
              Billions of tiny particles you cannot see are hitting your skin right now. Squeeze them, heat them,
              race them — and discover the simple laws they all obey.
            </p>
            <div className="pc-chip-row">
              <div className="pc-chip o">P · V · T · n <span className="full">— the four variables</span></div>
              <div className="pc-chip c">PV = nRT <span className="full">— one equation to link them</span></div>
            </div>
          </div>
          <HeroChamber />
        </div>
      </header>

      <div className="pc-lesson-wrap">
        <section className="pc-section pc-reveal" id="gs-sec-obj">
          <SectionHead num="1" tag="Your mission" title="Learning outcomes" />
          <p>By the end of this lesson you will be able to:</p>
          <div className="pc-obj-grid">
            {objectives.map((o, i) => (
              <div className="pc-obj" key={o}><span className="pc-obj-num">{String(i + 1).padStart(2, "0")}</span><p>{o}</p></div>
            ))}
          </div>
        </section>

        <section className="pc-section pc-reveal" id="gs-sec-intro">
          <SectionHead num="2" tag="The third state" title="Introduction to the gaseous state" />
          <div className="pc-callout">
            <div className="pc-callout-label">What makes a gas a gas</div>
            <p>A gas has neither a fixed shape nor a fixed volume. It expands to fill its container, is highly compressible, has relatively low density and mixes readily with other gases.</p>
          </div>
          <StatesCompare />
          <div className="pc-row">
            {examplesOfGases.map((g) => <span key={g} className="pc-chipbtn active" style={{ cursor: "default" }}>{g}</span>)}
          </div>
          <h3>The four things we measure</h3>
          <div className="pc-term-grid">
            {variables.map((v) => (
              <div className="pc-term gs-var" key={v.q} style={{ "--c": v.c }}>
                <span className="gs-var-ic">{v.ic}</span>
                <h4>{v.q} <span className="gs-sym">{v.s}</span></h4>
                <p>{v.d}</p>
                <p className="gs-units">{v.u}</p>
              </div>
            ))}
          </div>
          <h3>Unit converter</h3>
          <p>1 atm = 101325 Pa ≈ 760 mmHg · 1 bar = 100000 Pa · 1 L = 0.001 m³ · K = °C + 273.15</p>
          <UnitConverter />
          <Img file="gaseous-states.webp" alt="Particle arrangement in a solid, a liquid and a gas" caption="Solid, liquid and gas" />
          <VideoBlock title="The Invisible World of Gases" desc="Why a gas fills every corner, and what pressure really is." file="gaseous/The Invisible World of Gases.mp4" />
        </section>

        <section className="pc-section pc-reveal" id="gs-sec-boyle">
          <SectionHead num="3" tag="Squeeze it" title="Boyle's law — pressure and volume" />
          <LawBanner law="At constant temperature and fixed amount of gas, the volume is inversely proportional to the pressure." formula="P₁V₁ = P₂V₂" constant="temperature, amount" />
          <Predict id="boyle" />
          <BoyleLab />
          <p><b>Example:</b> when a closed syringe plunger is pushed, the gas volume decreases and the pressure increases.</p>
          <Img file="gaseous-boyle.webp" alt="A syringe at large and small volume with its P–V graph" caption="Boyle's law" />
        </section>

        <section className="pc-section pc-reveal" id="gs-sec-charles">
          <SectionHead num="4" tag="Warm it" title="Charles's law — volume and temperature" />
          <LawBanner law="At constant pressure and fixed amount of gas, volume is directly proportional to absolute temperature." formula="V₁/T₁ = V₂/T₂" constant="pressure, amount" />
          <Predict id="charles" />
          <CharlesLab />
          <p><b>Example:</b> a balloon tends to contract on cooling and expand on warming, if the pressure is about constant.</p>
          <Img file="gaseous-charles.webp" alt="A balloon in ice and in warm water with its V–T graph" caption="Charles's law" />
        </section>

        <section className="pc-section pc-reveal" id="gs-sec-plaw">
          <SectionHead num="5" tag="Lock it in" title="Gay-Lussac's pressure law" />
          <LawBanner law="At constant volume and fixed amount of gas, pressure is directly proportional to absolute temperature." formula="P₁/T₁ = P₂/T₂" constant="volume, amount" />
          <Predict id="plaw" />
          <PressureLab />
          <SafetyNote>The pressure inside a sealed rigid container rises when its temperature increases. Never heat a sealed gas container.</SafetyNote>
          <Img file="gaseous-pressure-law.webp" alt="Sealed cylinder pressure gauge at low and high temperature" caption="The pressure law" />
        </section>

        <section className="pc-section pc-reveal" id="gs-sec-avogadro">
          <SectionHead num="6" tag="Count them" title="Avogadro's law" />
          <LawBanner law="At the same temperature and pressure, equal volumes of all gases contain equal numbers of molecules, so volume is proportional to moles." formula="V₁/n₁ = V₂/n₂" constant="temperature, pressure" />
          <Predict id="avogadro" />
          <AvogadroLab />
          <Img file="gaseous-avogadro.webp" alt="Equal volumes of different gases holding equal numbers of molecules" caption="Avogadro's law" />
          <VideoBlock title="The Gas Laws in Action" desc="Syringes, balloons and sealed cylinders — the four laws side by side." file="gaseous/The Gas Laws in Action.mp4" />
          <h3>Match the law to its formula</h3>
          <FormulaMatch />
        </section>

        <section className="pc-section pc-reveal" id="gs-sec-ideal">
          <SectionHead num="7" tag="All in one" title="Combined and ideal gas equations" />
          <h3>Combined gas equation</h3>
          <p>For a fixed amount of gas the basic laws combine to give <b>P₁V₁/T₁ = P₂V₂/T₂</b>. Always convert temperature to kelvin first, and keep pressure and volume units consistent.</p>
          <CombinedSolver />
          <h3>Ideal gas equation</h3>
          <div className="gs-hero-eq">PV = nRT</div>
          <IdealGasCalc />
          <div className="pc-callout purple">
            <div className="pc-callout-label">Useful rearrangements</div>
            <p>n = PV/RT · Molar volume = V/n · Density d = PM/RT</p>
          </div>
          <h3>Pick the right R</h3>
          <PickR />
          <h3>One mole, one box</h3>
          <DensityCards />
          <Img file="gaseous-ideal-equation.webp" alt="PV = nRT with each symbol and its unit" caption="The ideal gas equation" />
        </section>

        <section className="pc-section pc-reveal" id="gs-sec-dalton">
          <SectionHead num="8" tag="Gases share" title="Dalton's law of partial pressures" />
          <p>For a mixture of non-reacting ideal gases, the total pressure is the sum of the partial pressures. A partial pressure is the pressure that gas would exert if it alone filled the whole volume at the same temperature.</p>
          <DaltonMixer />
          <h3>Gas collected over water</h3>
          <p>A gas collected over water is mixed with water vapour, so: <b>P(dry gas) = P(total) − P(water vapour)</b>.</p>
          <OverWater />
          <Img file="gaseous-dalton.webp" alt="Three containers of separate gases and one mixture" caption="Partial pressures add up" />
          <Img file="gaseous-over-water.webp" alt="Apparatus for collecting a gas over water" caption="Collecting a gas over water" />
        </section>

        <section className="pc-section pc-reveal" id="gs-sec-kmt">
          <SectionHead num="9" tag="Why the laws work" title="Kinetic molecular theory" />
          <p>The theory explains gas behaviour through the motion of tiny particles. These are its main assumptions for an ideal gas.</p>
          <KmtCards />
          <div className="pc-callout">
            <div className="pc-callout-label">Temperature and energy</div>
            <p>Average translational kinetic energy per molecule = (3/2) kT, where k is the Boltzmann constant. At the same temperature all ideal gases have the same average kinetic energy, although their molecules have different average speeds.</p>
          </div>
          <Img file="gaseous-kinetic-theory.webp" alt="Particle motion with the assumptions of kinetic theory" caption="Kinetic molecular theory" />
          <VideoBlock title="Molecules in Motion" desc="Temperature, speed, and why light molecules win the race." file="gaseous/Molecules in Motion.mp4" />
        </section>

        <section className="pc-section pc-reveal" id="gs-sec-speed">
          <SectionHead num="10" tag="Not all the same" title="Molecular speeds" />
          <p>Gas molecules do not all move at the same speed. Three speeds are commonly discussed. M must be in kg/mol when R is in J mol⁻¹ K⁻¹.</p>
          <SpeedCurve />
          <Img file="gaseous-speeds.webp" alt="Speed distribution curves at two temperatures" caption="Molecular speed distribution" />
        </section>

        <section className="pc-section pc-reveal" id="gs-sec-graham">
          <SectionHead num="11" tag="On the move" title="Diffusion, effusion and Graham's law" />
          <div className="pc-callout">
            <div className="pc-callout-label">Two words to separate</div>
            <p><b>Diffusion</b> is the spontaneous mixing of gas particles due to random motion. <b>Effusion</b> is the escape of gas particles through a very small opening.</p>
          </div>
          <p>At the same temperature and pressure, the rate is inversely proportional to the square root of molar mass: <b>r₁/r₂ = √(M₂/M₁)</b>.</p>
          <h3>Effusion race</h3>
          <EffusionRace />
          <h3>Diffusion in a tube</h3>
          <AmmoniaTube />
          <Img file="gaseous-graham.webp" alt="Diffusion and effusion compared" caption="Diffusion and effusion" />
        </section>

        <section className="pc-section pc-reveal" id="gs-sec-real">
          <SectionHead num="12" tag="Reality check" title="Real gases and deviation from ideal behaviour" />
          <p>An ideal gas is a theoretical model. Real molecules have a finite volume and attract one another, so real gases deviate from PV = nRT, especially at <b>high pressure</b> and <b>low temperature</b>.</p>
          <div className="pc-two">
            <div className="pc-callout"><div className="pc-callout-label">High pressure</div><p>Particles are crowded together, so their own volume becomes significant.</p></div>
            <div className="pc-callout purple"><div className="pc-callout-label">Low temperature</div><p>Particles move slowly, so intermolecular attractions become more important.</p></div>
          </div>
          <h3>Compressibility factor, Z</h3>
          <p>Z = PV/nRT. For an ideal gas Z = 1. For a real gas Z may be above or below 1, depending on the balance between repulsive and attractive effects.</p>
          <ZGraph />
          <h3>The van der Waals equation</h3>
          <p>The constant <b>a</b> accounts for intermolecular attraction; <b>b</b> accounts for the finite volume of the molecules.</p>
          <VdwExplorer />
          <h3>Liquefaction of gases</h3>
          <p>A gas can be liquefied by cooling and/or compression. The <b>critical temperature</b> is the highest temperature at which liquefaction by pressure is possible.</p>
          <Liquefier />
          <Img file="gaseous-real-gas.webp" alt="Ideal and real gas molecules compared at high pressure" caption="Ideal versus real" />
          <VideoBlock title="When Gases Stop Behaving" desc="Crowding, attraction and the moment a gas turns into a liquid." file="gaseous/When Gases Stop Behaving_ Real vs. Ideal.mp4" />
        </section>

        <section className="pc-section pc-reveal" id="gs-sec-worked">
          <SectionHead num="13" tag="Show your working" title="Worked examples and practice arena" />
          <p>Try each one in your notebook first, then open the solution step by step.</p>
          <SolvedExamples />
          <h3>Practice arena</h3>
          <p>10 questions in each set. Every new set has new numbers. Build a streak.</p>
          <NumericalArena />
        </section>

        <section className="pc-section pc-reveal" id="gs-sec-daily">
          <SectionHead num="14" tag="It's everywhere" title="Everyday life and industry" />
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
          <Img file="gaseous-everyday.webp" alt="Gas laws in tyres, balloons, diving and medicine" caption="Gas laws around you" />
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

        <section className="pc-section pc-reveal" id="gs-sec-higher">
          <SectionHead num="15" tag="Looking ahead" title="Connections with higher education" />
          <HigherEdMap />
        </section>

        <section className="pc-section pc-reveal" id="gs-sec-global">
          <SectionHead num="16" tag="The bigger picture" title="Global opportunities and career connections" />
          <p>The study of gases is a foundation for work in chemistry, engineering, the environment and safety.</p>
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
                <p>See the full roadmap after Class 12 — courses, entrance exams, jobs in India and abroad, industries and skills linked to gases. Every figure carries a verification tag.</p>
                <button className="pc-btn" onClick={onViewBeyond}>Explore careers <ArrowRight size={18} /></button>
              </div>
            </div>
          )}
        </section>

        <section className="pc-section pc-reveal" id="gs-sec-think">
          <SectionHead num="17" tag="Your turn" title="Think and answer" />
          <p>Answer each one in your notebook first — then reveal the answer.</p>
          <RevealList items={thinkQs} />
        </section>

        <section className="pc-section pc-reveal" id="gs-sec-quiz">
          <SectionHead num="18" tag="Check yourself" title="Quick quiz" />
          <p>Five quick questions. No pressure — you can retry.</p>
          <MiniQuiz data={midQuizData} />
        </section>

        <section className="pc-section pc-reveal" id="gs-sec-check">
          <SectionHead num="19" tag="Self-evaluation" title="True or false, a revision round and your checklist" />
          <p>Mark each statement True or False.</p>
          <TrueFalse items={tfItems} />
          <h3>Rapid revision round — one-word answers</h3>
          <p>Say the answer out loud, then flip the card.</p>
          <Flashcards cards={flashcards} />
          <h3>Can you do all this?</h3>
          <SelfCheck />
        </section>

        <section className="pc-section pc-reveal" id="gs-sec-memory">
          <SectionHead num="20" tag="Revise in a minute" title="Exam tips and one-minute memory sheet" />
          <div className="pc-formula-grid">
            <div className="pc-formula-card o"><div className="lbl">Boyle (T, n)</div><div className="f">P₁V₁ = P₂V₂</div></div>
            <div className="pc-formula-card c"><div className="lbl">Charles (P, n)</div><div className="f">V₁/T₁ = V₂/T₂</div></div>
            <div className="pc-formula-card g"><div className="lbl">Pressure (V, n)</div><div className="f">P₁/T₁ = P₂/T₂</div></div>
            <div className="pc-formula-card o"><div className="lbl">Avogadro (T, P)</div><div className="f">V₁/n₁ = V₂/n₂</div></div>
            <div className="pc-formula-card c"><div className="lbl">Ideal gas</div><div className="f">PV = nRT</div></div>
            <div className="pc-formula-card g"><div className="lbl">Dalton</div><div className="f">P = Σpᵢ</div></div>
            <div className="pc-formula-card o"><div className="lbl">Graham</div><div className="f">r₁/r₂ = √(M₂/M₁)</div></div>
            <div className="pc-formula-card c"><div className="lbl">Real gas</div><div className="s al-sheet">Z = PV/nRT · (P + an²/V²)(V − nb) = nRT</div></div>
          </div>
          <Img file="gaseous-memory-sheet.webp" alt="One-minute revision sheet for the gaseous state" caption="Save or screenshot this for revision" />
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
            <p>Gas particles in constant random motion explain pressure and the gas laws. PV = nRT links the four variables for an ideal gas, and real gases depart from it when molecules are crowded or slow.</p>
          </div>
          <div className="pc-teacher">
            <p>Teacher note: items marked “extra” are standard textbook facts beyond the lesson notes. Follow the prescribed Tamil Nadu State Board textbook and current syllabus for the exact scope of examination coverage.</p>
          </div>
        </section>

        <div className="pc-cta-card">
          <div className="pc-cta-left">
            <div className="pc-cta-icon">🧠</div>
            <div>
              <h2 className="pc-cta-title">It's quiz time</h2>
              <p className="pc-cta-desc">Lock in what you've learned about gases and mark this lesson as complete.</p>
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
