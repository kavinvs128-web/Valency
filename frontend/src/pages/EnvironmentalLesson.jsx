import { useState, useEffect, useCallback } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import "../styles/PeriodicClassification.css";
import "../styles/Hydrogen.css";
import "../styles/Environment.css";
import {
  sideNavItems, MISSIONS, objectives, airRows, airControl, acidEffects, ACID_STEPS, EUTRO_STEPS, GHG,
  warmingImpacts, warmingActions, soilSources, soilPrevention, greenPrinciples, higherEd, thinkQs,
  flashcards, tfItems, midQuizData, fullQuizData, revision, examTips, flowPractice,
} from "../data/environmentData.js";
import { VideoBlock, Figure, SectionHead, RevealList, SafetyNote } from "../components/hydrogen/shared.jsx";
import { MiniQuiz, TrueFalse, Flashcards, QuizPage } from "../components/hydrogen/StudyWidgets.jsx";
import { EarthHero, OrderGame, WordScramble, EcoPledge } from "../components/environment/PlayWidgets.jsx";
import {
  SphereExplorer, PollutionHunt, PollutantSorter, PollutantMatch, SmogLab, ChimneyCleaner,
} from "../components/environment/AirWidgets.jsx";
import { AcidRainLab, GreenhouseSim, OzoneGame } from "../components/environment/SkyWidgets.jsx";
import {
  WaterDetective, SewagePlant, Biomagnification, WasteSorter, ThreeRChallenge, GreenChoice,
} from "../components/environment/EarthWidgets.jsx";

const STORE = "valency_env15_v1";

function loadDone() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE));
    return Array.isArray(saved) ? saved.filter((m) => MISSIONS.includes(m)) : [];
  } catch {
    return [];
  }
}

function Fig({ file, alt, caption }) {
  return <Figure folder="environment" file={file} alt={alt} caption={caption} />;
}

function Activity({ n, title, done, children }) {
  return (
    <div className="ev-activity">
      <div className="ev-activity-head">
        <span className="ev-activity-tag">Activity {n}</span>
        <h3>{title}</h3>
        {done && <span className="ev-done">✓ Mission complete</span>}
      </div>
      {children}
    </div>
  );
}

function List({ items }) {
  return <ul className="hy-list">{items.map((t) => <li key={t}>{t}</li>)}</ul>;
}

export default function EnvironmentalLesson({ onBack, onViewBeyond, darkMode = true }) {
  const [activeNav, setActiveNav] = useState("ev-hero");
  const [progress, setProgress] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);
  const [done, setDone] = useState(loadDone);

  useEffect(() => {
    try { localStorage.setItem(STORE, JSON.stringify(done)); } catch { /* storage may be unavailable */ }
  }, [done]);

  const win = useCallback((id) => setDone((d) => (d.includes(id) ? d : [...d, id])), []);
  const has = (id) => done.includes(id);
  const health = done.length / MISSIONS.length;

  useEffect(() => {
    function handlePopState(e) {
      const level = e.state && e.state.level;
      setShowQuiz(level === "quiz");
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
      // threshold 0: some sections are taller than a phone screen many times over
      { threshold: 0, rootMargin: "0px 0px -40px 0px" }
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
        title="Environmental Chemistry"
        icon="🌍"
        rootClass="ev-root"
        passMsg="You passed! Pollutants, smog, acid rain, climate, ozone, water and waste are in good shape."
        failMsg="Not quite — revisit smog, the ozone cycle and water-quality indicators, then try again."
      />
    );
  }

  return (
    <div className={darkMode ? "pc-root ev-root" : "pc-root ev-root light"}>
      <div className="pc-topbar">
        <div className="pc-top-left">
          <button className="pc-back-btn" onClick={onBack}><ArrowLeft size={16} /> Back to Class 11</button>
        </div>
        <div className="pc-page-pill"><span>🌍</span><span>Environmental Chemistry</span></div>
        <div className="ev-health" title="Complete activities to heal the planet">
          <span>Planet health</span>
          <div className="ev-meter"><i style={{ width: `${health * 100}%` }} /></div>
          <b>{done.length}/{MISSIONS.length}</b>
        </div>
      </div>

      <div className="pc-progress-rail"><div className="pc-progress-fill" style={{ width: `${progress}%` }} /></div>

      <nav className="pc-side-nav">
        {sideNavItems.map((item) => (
          <button key={item.id} data-label={item.label} aria-label={item.label} className={activeNav === item.id ? "pc-active" : ""} onClick={() => jumpTo(item.id)} />
        ))}
      </nav>

      <header className="pc-hero" id="ev-hero">
        <div className="pc-hero-inner">
          <div className="pc-hero-text">
            <div className="pc-hero-eyebrow">Class 11 Chemistry <span className="pc-crumb">›</span> Unit 15</div>
            <h1 className="pc-hero-title"><span className="o">Environmental</span> <span className="c">Chemistry</span></h1>
            <p className="pc-hero-sub">
              The air you breathe, the water you drink, the soil that feeds you. Investigate what pollutes them — and
              finish missions to clean up the planet on the right.
            </p>
            <div className="pc-chip-row">
              <div className="pc-chip o">{MISSIONS.length} missions <span className="full">— heal the planet</span></div>
              <div className="pc-chip c">Air · Water · Soil <span className="full">— and what protects them</span></div>
            </div>
          </div>
          <EarthHero health={health} />
        </div>
      </header>

      <div className="pc-lesson-wrap">
        <section className="pc-section pc-reveal" id="ev-sec-obj">
          <SectionHead num="1" tag="Your mission" title="Learning objectives" />
          <p>By the end of this lesson you will be able to:</p>
          <div className="pc-obj-grid">
            {objectives.map((o, i) => (
              <div className="pc-obj" key={o}><span className="pc-obj-num">{String(i + 1).padStart(2, "0")}</span><p>{o}</p></div>
            ))}
          </div>
        </section>

        <section className="pc-section pc-reveal" id="ev-sec-env">
          <SectionHead num="2" tag="Our home" title="What is environmental chemistry?" />
          <div className="pc-callout">
            <div className="pc-callout-label">Definition</div>
            <p>Environmental chemistry studies the chemical processes in air, water and soil, and how human activities affect them.</p>
          </div>
          <p>The environment has living (<b>biotic</b>) and non-living (<b>abiotic</b>) parts, spread over four spheres.</p>
          <Activity n="1" title="Explore the four spheres" done={has("spheres")}>
            <SphereExplorer onDone={() => win("spheres")} />
          </Activity>
          <div className="pc-callout purple">
            <div className="pc-callout-label">Pollution</div>
            <p>Pollution happens when substances or forms of energy enter the environment at levels that harm living things, ecosystems or materials.</p>
          </div>
          <Fig file="ev-spheres.webp" alt="Atmosphere, hydrosphere, lithosphere and biosphere" caption="The four spheres" />
        </section>

        <section className="pc-section pc-reveal" id="ev-sec-pollutants">
          <SectionHead num="3" tag="Who is the culprit?" title="Pollutants and their sources" />
          <p>A <b>pollutant</b> is a substance or agent that causes pollution. Before you classify them, go and find them.</p>
          <Activity n="2" title="Pollution detective" done={has("hunt")}>
            <PollutionHunt onDone={() => win("hunt")} />
          </Activity>
          <div className="pc-term-grid">
            <div className="pc-term" style={{ "--c": "var(--or)" }}><h4>Primary</h4><p>Emitted directly: CO, SO₂, NOx, particulate matter.</p></div>
            <div className="pc-term" style={{ "--c": "var(--pu)" }}><h4>Secondary</h4><p>Formed by reactions: ground-level ozone, smog components.</p></div>
            <div className="pc-term" style={{ "--c": "var(--gr)" }}><h4>Biodegradable</h4><p>Broken down by microorganisms: food waste, parts of sewage.</p></div>
            <div className="pc-term" style={{ "--c": "var(--rd)" }}><h4>Persistent</h4><p>Resist breakdown: many plastics, toxic metals, some organic chemicals.</p></div>
          </div>
          <Activity n="3" title="Sort the pollutant cards" done={has("sorter")}>
            <PollutantSorter onDone={() => win("sorter")} />
          </Activity>
          <Fig file="ev-pollutants.webp" alt="Primary and secondary pollutants and their sources" caption="Where pollutants come from" />
        </section>

        <section className="pc-section pc-reveal" id="ev-sec-air">
          <SectionHead num="4" tag="What we breathe" title="Air pollution" />
          <p>Harmful gases, droplets or particles in the atmosphere at levels that damage health, plants, buildings or climate.</p>
          <div className="pc-table-wrap">
            <table className="pc-table">
              <thead><tr><th>Pollutant</th><th>Main sources</th><th>Effects</th></tr></thead>
              <tbody>{airRows.map(([a, b, c]) => <tr key={a}><td className="hl">{a}</td><td>{b}</td><td>{c}</td></tr>)}</tbody>
            </table>
          </div>
          <Activity n="4" title="Match pollutant and effect" done={has("match")}>
            <PollutantMatch onDone={() => win("match")} />
          </Activity>
          <Fig file="ev-air-pollution.webp" alt="Effects of air pollutants on the body" caption="Air pollutants and the body" />
        </section>

        <section className="pc-section pc-reveal" id="ev-sec-smog">
          <SectionHead num="5" tag="Smoke + fog" title="Smog" />
          <div className="pc-formula-grid">
            <div className="pc-formula-card o"><div className="lbl">Classical (sulphurous)</div><div className="s">Cool, humid weather and coal burning. Smoke, particles and sulphur compounds.</div></div>
            <div className="pc-formula-card c"><div className="lbl">Photochemical</div><div className="s">NOx + VOCs in sunlight. Gives ozone, aldehydes and PAN. Irritates eyes and lungs, damages plants.</div></div>
          </div>
          <Activity n="5" title="Smog laboratory" done={has("smog")}>
            <SmogLab onDone={() => win("smog")} />
          </Activity>
          <div className="pc-callout">
            <div className="pc-callout-label">Good up high, bad nearby</div>
            <p>Ozone in the stratosphere protects us, but ozone at ground level is harmful.</p>
          </div>
          <Fig file="ev-smog.webp" alt="Classical and photochemical smog" caption="Two kinds of smog" />
          <VideoBlock title="Smog: How Sunlight Cooks Pollution" desc="Classical and photochemical smog, acid rain and clean-up." file="environment/Smog How Sunlight Cooks Pollution.mp4" />
        </section>

        <section className="pc-section pc-reveal" id="ev-sec-control">
          <SectionHead num="6" tag="Fix it" title="Controlling air pollution" />
          <List items={airControl} />
          <Activity n="6" title="Choose the chimney cleaner" done={has("chimney")}>
            <ChimneyCleaner onDone={() => win("chimney")} />
          </Activity>
          <Fig file="ev-air-control.webp" alt="Electrostatic precipitator, bag filter and scrubber" caption="Cleaning industrial exhaust" />
        </section>

        <section className="pc-section pc-reveal" id="ev-sec-acid">
          <SectionHead num="7" tag="When rain bites" title="Acid rain (acid deposition)" />
          <p>
            SO₂ and NOx turn into acids in the atmosphere and return to the surface in rain, snow, fog or dry particles.
            Normal rain is already mildly acidic because of dissolved CO₂; acid rain is more acidic than that.
          </p>
          <Activity n="7" title="Build the story of acid rain" done={has("acid")}>
            <OrderGame steps={ACID_STEPS} seed={7} onDone={() => win("acid")} doneText="That is how a chimney ends up damaging a lake far away." />
          </Activity>
          <Activity n="8" title="The disappearing statue" done={has("ph")}>
            <AcidRainLab onDone={() => win("ph")} />
          </Activity>
          <p className="pc-note">pH 5.6 for normal rain and the pH of everyday liquids are typical textbook values (extra).</p>
          <h3>Effects</h3>
          <List items={acidEffects} />
          <h3>Prevention</h3>
          <p>Cut SO₂ and NOx with cleaner energy, low-sulphur fuels, better combustion, public transport and emission limits. Adding lime to a lake or soil gives temporary relief only; it does not remove the source.</p>
          <Fig file="ev-acid-rain.webp" alt="Formation and effects of acid rain" caption="From chimney to lake" />
        </section>

        <section className="pc-section pc-reveal" id="ev-sec-climate">
          <SectionHead num="8" tag="A warming blanket" title="Greenhouse effect and global warming" />
          <p>
            The greenhouse effect is <b>natural</b>: some gases absorb and re-emit infrared radiation and keep Earth warm.
            Human activities have added more of these gases and made the effect stronger. <b>Global warming</b> is the
            long-term rise in Earth&apos;s average surface temperature, mainly due to that increase.
          </p>
          <Activity n="9" title="Greenhouse simulator" done={has("greenhouse")}>
            <GreenhouseSim onDone={() => win("greenhouse")} />
          </Activity>
          <div className="pc-use-grid">
            {GHG.map((g) => (
              <div className="pc-use-card" key={g.f}><span className="pc-use-icon ev-formula">{g.f}</span><h4>{g.n}</h4><p>{g.src}</p></div>
            ))}
          </div>
          <div className="pc-two">
            <div><h3>Possible impacts</h3><List items={warmingImpacts} /></div>
            <div><h3>Mitigation and adaptation</h3><List items={warmingActions} /></div>
          </div>
          <Fig file="ev-greenhouse.webp" alt="The greenhouse effect" caption="How the greenhouse effect works" />
          <VideoBlock title="Greenhouse Effect and Global Warming" desc="Why a natural blanket is getting thicker." file="environment/Greenhouse Effect and Global Warming.mp4" />
        </section>

        <section className="pc-section pc-reveal" id="ev-sec-ozone">
          <SectionHead num="9" tag="Earth's sunscreen" title="Ozone layer depletion" />
          <p>
            Stratospheric ozone absorbs much of the Sun&apos;s harmful UV-B radiation. Chlorofluorocarbons (CFCs) and related
            compounds release reactive chlorine or bromine there.
          </p>
          <Activity n="10" title="One chlorine, many ozone molecules" done={has("ozone")}>
            <OzoneGame onDone={() => win("ozone")} />
          </Activity>
          <div className="pc-formula-grid">
            <div className="pc-formula-card o"><div className="lbl">Effects on people</div><div className="s">More UV-B raises the risk of skin cancer and cataracts and can weaken immunity.</div></div>
            <div className="pc-formula-card g"><div className="lbl">Effects on nature</div><div className="s">Harms phytoplankton and crops and damages some materials.</div></div>
            <div className="pc-formula-card c"><div className="lbl">Control</div><div className="s">Montreal Protocol (1987) phases out ozone-depleting substances; use safer alternatives and stop leaks.</div></div>
          </div>
          <Fig file="ev-ozone.webp" alt="Chlorine radical cycle destroying ozone" caption="The catalytic cycle" />
          <VideoBlock title="The Ozone Story" desc="How CFCs damaged the ozone layer and how the world responded." file="environment/The Ozone Story.mp4" />
        </section>

        <section className="pc-section pc-reveal" id="ev-sec-water">
          <SectionHead num="10" tag="Is it safe to drink?" title="Water pollution" />
          <p>Harmful substances or microorganisms make water unsafe for drinking, recreation, farming or aquatic life.</p>
          <div className="pc-industry-scroll">
            {[
              ["Domestic sewage", "Organic matter, detergents and germs"],
              ["Industrial effluents", "Chemicals, dyes, acids, alkalis, toxic metals"],
              ["Farm runoff", "Fertilisers, pesticides and animal waste"],
              ["Spills and dumping", "Oil, plastics and solid waste"],
            ].map(([t, d], i) => (
              <div className="pc-industry-card" key={t}><span className="pc-ic-num">{String(i + 1).padStart(2, "0")}</span><h4>{t}</h4><p>{d}</p></div>
            ))}
          </div>
          <div className="pc-callout">
            <div className="pc-callout-label">Three oxygen words</div>
            <p><b>DO</b> is the oxygen dissolved in water. <b>BOD</b> is the oxygen microbes need to break down organic matter. <b>COD</b> is the oxygen needed to oxidise substances chemically, usually measured faster than BOD.</p>
          </div>
          <Activity n="11" title="Water quality detective" done={has("water")}>
            <WaterDetective onDone={() => win("water")} />
          </Activity>
          <Fig file="ev-water-quality.webp" alt="Water-quality indicators" caption="DO, BOD, COD, pH and turbidity" />
        </section>

        <section className="pc-section pc-reveal" id="ev-sec-eutro">
          <SectionHead num="11" tag="Too much food" title="Eutrophication" />
          <div className="pc-callout">
            <div className="pc-callout-label">Definition</div>
            <p>Eutrophication is the excessive enrichment of water with nutrients, especially nitrates and phosphates.</p>
          </div>
          <Activity n="12" title="How a lake suffocates" done={has("eutro")}>
            <OrderGame steps={EUTRO_STEPS} seed={11} onDone={() => win("eutro")} doneText="Cut the extra nutrients and you break the chain at its start." />
          </Activity>
          <p>Prevention: use no more fertiliser than the crop needs, keep strips of plants beside water bodies and treat sewage before release.</p>
          <Fig file="ev-eutrophication.webp" alt="Stages of eutrophication" caption="Nutrients, algae, lost oxygen" />
        </section>

        <section className="pc-section pc-reveal" id="ev-sec-sewage">
          <SectionHead num="12" tag="Cleaning used water" title="Sewage treatment" />
          <Activity n="13" title="Run the treatment plant" done={has("sewage")}>
            <SewagePlant onDone={() => win("sewage")} />
          </Activity>
          <p>Industrial effluents must be treated before discharge, never dumped straight into water bodies.</p>
          <Fig file="ev-sewage.webp" alt="Primary, secondary and tertiary treatment" caption="Three stages of treatment" />
          <VideoBlock title="Saving Our Water" desc="Water pollution, BOD, eutrophication and sewage treatment." file="environment/Saving Our Water.mp4" />
        </section>

        <section className="pc-section pc-reveal" id="ev-sec-soil">
          <SectionHead num="13" tag="Under our feet" title="Soil pollution" />
          <p>Harmful chemicals or wastes build up in soil until they reduce its quality or harm living things.</p>
          <div className="pc-two">
            <div><h3>Sources and effects</h3><List items={soilSources} /></div>
            <div><h3>Prevention</h3><List items={soilPrevention} /></div>
          </div>
          <Activity n="14" title="Follow the DDT up the food chain" done={has("ddt")}>
            <Biomagnification onDone={() => win("ddt")} />
          </Activity>
          <Fig file="ev-soil.webp" alt="Soil pollution and biomagnification" caption="What goes into soil comes back to us" />
        </section>

        <section className="pc-section pc-reveal" id="ev-sec-waste">
          <SectionHead num="14" tag="Bin it right" title="Solid-waste management and the 3Rs" />
          <p>Solid waste comes from homes, schools, markets, industries and institutions. Segregate it where it is produced.</p>
          <Activity n="15" title="60-second bin challenge" done={has("bins")}>
            <WasteSorter onDone={() => win("bins")} />
          </Activity>
          <Activity n="16" title="Which R fits best?" done={has("threeR")}>
            <ThreeRChallenge onDone={() => win("threeR")} />
          </Activity>
          <List items={[
            "Compost suitable organic waste",
            "Send recyclables to authorised collection and recycling systems",
            "Never burn plastics or mix batteries and e-waste with household waste",
            "Use sanitary landfills and authorised facilities for what remains",
          ]} />
          <Fig file="ev-waste.webp" alt="Waste segregation and the 3R principle" caption="Segregate, then Reduce, Reuse, Recycle" />
        </section>

        <section className="pc-section pc-reveal" id="ev-sec-green">
          <SectionHead num="15" tag="Design it clean" title="Green chemistry and sustainable practice" />
          <div className="pc-callout purple">
            <div className="pc-callout-label">Definition</div>
            <p>Green chemistry designs products and processes that reduce or eliminate the use and generation of hazardous substances.</p>
          </div>
          <List items={greenPrinciples} />
          <Activity n="17" title="Choose the greener option" done={has("greenpick")}>
            <GreenChoice onDone={() => win("greenpick")} />
          </Activity>
          <Fig file="ev-green-chemistry.webp" alt="Principles of green chemistry" caption="Prevent, do not just clean up" />
        </section>

        <section className="pc-section pc-reveal" id="ev-sec-global">
          <SectionHead num="16" tag="Looking ahead" title="Where this chapter leads" />
          <p>Environmental chemistry connects to several fields of later study.</p>
          <div className="pc-mm-wrap">
            <div className="pc-mm-hub-row"><div className="pc-mm-hub">Environment</div></div>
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
          {onViewBeyond && (
            <div className="hy-beyond-card">
              <div className="hy-beyond-icon">🧭</div>
              <div className="hy-beyond-body">
                <h3>Beyond the Bond</h3>
                <p>Courses, entrance exams, jobs and skills linked to environmental chemistry.</p>
                <button className="pc-btn" onClick={onViewBeyond}>Explore careers <ArrowRight size={18} /></button>
              </div>
            </div>
          )}
        </section>

        <section className="pc-section pc-reveal" id="ev-sec-pledge">
          <SectionHead num="17" tag="Your part" title="My green pledge" />
          <p>Tick only what you really mean to do. Your choices are saved on this device.</p>
          <Activity n="18" title="Make your promise" done={has("pledge")}>
            <EcoPledge onDone={() => win("pledge")} />
          </Activity>
          <div className="pc-callout">
            <div className="pc-callout-label">Take it outside</div>
            <p>Do a one-day waste audit at school or home: list what is thrown away, sort it into the four groups and suggest one change.</p>
          </div>
        </section>

        <section className="pc-section pc-reveal" id="ev-sec-revise">
          <SectionHead num="18" tag="Play and revise" title="Revision games" />
          <Activity n="19" title="Unscramble the key words" done={has("scramble")}>
            <WordScramble onDone={() => win("scramble")} />
          </Activity>
          <h3>True or false?</h3>
          <TrueFalse items={tfItems} />
          <h3>Flip cards</h3>
          <Flashcards cards={flashcards} />
        </section>

        <section className="pc-section pc-reveal" id="ev-sec-think">
          <SectionHead num="19" tag="Your turn" title="Think, draw and answer" />
          <p>Answer in your notebook first, then reveal.</p>
          <RevealList items={thinkQs} />
          {flowPractice.map((f, i) => (
            <div key={f.id}>
              <h3>{f.title}</h3>
              <OrderGame steps={f.steps} seed={13 + i} doneText="Now draw this flow chart in your notebook." />
            </div>
          ))}
        </section>

        <section className="pc-section pc-reveal" id="ev-sec-quiz">
          <SectionHead num="20" tag="Check yourself" title="Quick quiz" />
          <MiniQuiz data={midQuizData} />
        </section>

        <section className="pc-section pc-reveal" id="ev-sec-memory">
          <SectionHead num="21" tag="Revise in a minute" title="One-minute memory sheet" />
          <div className="pc-table-wrap">
            <table className="pc-table">
              <thead><tr><th>Concept</th><th>Key point</th></tr></thead>
              <tbody>{revision.map(([a, b]) => <tr key={a}><td className="hl">{a}</td><td>{b}</td></tr>)}</tbody>
            </table>
          </div>
          <Fig file="ev-memory-sheet.webp" alt="One-minute revision sheet for environmental chemistry" caption="Save or screenshot this for revision" />
          <h3>Exam tips</h3>
          <div className="pc-tip-list">{examTips.map((t) => <div className="pc-tip" key={t}>{t}</div>)}</div>
          <SafetyNote>Do not burn plastic or mixed waste. Never taste laboratory chemicals or pour them into sinks unless your supervisor tells you to. Handle samples and reagents only under teacher supervision.</SafetyNote>
        </section>

        <div className="pc-cta-card">
          <div className="pc-cta-left">
            <div className="pc-cta-icon">🧠</div>
            <div>
              <h2 className="pc-cta-title">It&apos;s quiz time</h2>
              <p className="pc-cta-desc">15 questions on the whole chapter. You have completed {done.length} of {MISSIONS.length} missions.</p>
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
