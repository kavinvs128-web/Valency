import { useState, useEffect, useCallback } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import "../styles/PeriodicClassification.css";
import "../styles/Hydrogen.css";
import {
  sideNavItems, objectives, keyTerms, positionRows, physicalProps, USES, hydrideRows, waterFacts, waterReactions,
  hardRows, hardApplications, heavyPoints, peroxideProps, peroxideUses, hbondExplains, everyday, industrial,
  higherEd, globalOps, skills, thinkQs, examTips, chain,
} from "../data/hydrogenData.js";
import { VideoBlock, Figure, SectionHead, RevealList, SafetyNote } from "../components/hydrogen/shared.jsx";
import { HeroAtom, AtomHunt, PositionExplorer, IsotopeLab, OrthoPara } from "../components/hydrogen/AtomWidgets.jsx";
import { ZincLab, ProductionRoutes, ReactionBalancer, FuelCell, HydrideSorter } from "../components/hydrogen/ChemWidgets.jsx";
import {
  WaterMolecule, IceVsLiquid, SoapTest, SofteningLab, HardnessSorter, HeavyWaterCompare, PeroxideLab, HBondExplorer,
} from "../components/hydrogen/WaterWidgets.jsx";
import { MiniQuiz, TrueFalse, Flashcards, IsotopeActivity, LabelWater, QuizPage } from "../components/hydrogen/StudyWidgets.jsx";

/* ---------- small page-level pieces ---------- */

function UsesGrid() {
  const [sel, setSel] = useState(0);
  return (
    <>
      <div className="pc-use-grid">
        {USES.map((u, i) => (
          <div
            key={u.t}
            className="pc-use-card"
            role="button"
            tabIndex={0}
            style={sel === i ? { borderColor: "var(--or)" } : { cursor: "pointer" }}
            onClick={() => setSel(i)}
            onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setSel(i); } }}
          >
            <span className="pc-use-icon">{u.ic}</span>
            <h4>{u.t}</h4>
            <p>{u.d}</p>
          </div>
        ))}
      </div>
      <div className="pc-loc-detail" key={sel} style={{ marginTop: 22 }}>
        <b>{USES[sel].t}:</b> <span className="pc-mono" style={{ color: "var(--or)", fontWeight: 700 }}>{USES[sel].eq}</span>
      </div>
    </>
  );
}

function HigherEdMap() {
  return (
    <div className="pc-mm-wrap">
      <div className="pc-mm-hub-row"><div className="pc-mm-hub">Hydrogen</div></div>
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

/* ---------- main component ---------- */

export default function HydrogenLesson({ onBack, onViewBeyond, darkMode = true }) {
  const [activeNav, setActiveNav] = useState("hy-hero");
  const [progress, setProgress] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);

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
      { threshold: 0.05, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [showQuiz]);

  const jumpTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  if (showQuiz) return <QuizPage darkMode={darkMode} onBack={() => window.history.back()} />;

  return (
    <div className={darkMode ? "pc-root hy-root" : "pc-root hy-root light"}>
      <div className="pc-topbar">
        <div className="pc-top-left">
          <button className="pc-back-btn" onClick={onBack}><ArrowLeft size={16} /> Back to Class 11</button>
        </div>
        <div className="pc-page-pill"><span>🧪</span><span>Hydrogen</span></div>
      </div>

      <div className="pc-progress-rail"><div className="pc-progress-fill" style={{ width: `${progress}%` }} /></div>

      <nav className="pc-side-nav">
        {sideNavItems.map((item) => (
          <button key={item.id} data-label={item.label} aria-label={item.label} className={activeNav === item.id ? "pc-active" : ""} onClick={() => jumpTo(item.id)} />
        ))}
      </nav>

      {/* Hero */}
      <header className="pc-hero" id="hy-hero">
        <div className="pc-hero-inner">
          <div className="pc-hero-text">
            <div className="pc-hero-eyebrow">Class 11 Chemistry <span className="pc-crumb">›</span> Unit 4</div>
            <h1 className="pc-hero-title"><span className="o">Hydrogen</span> <span className="c">and its compounds</span></h1>
            <p className="pc-hero-sub">
              One proton, one electron — the simplest atom in the universe. Follow it from isotopes and fuel cells to water,
              hard water, heavy water and the hydrogen bond that holds life together.
            </p>
            <div className="pc-chip-row">
              <div className="pc-chip o">Z = 1 · 1s¹ <span className="full">— the simplest atom</span></div>
              <div className="pc-chip c">H₂O · D₂O · H₂O₂ <span className="full">— water and its relatives</span></div>
            </div>
          </div>
          <HeroAtom />
        </div>
      </header>

      <div className="pc-lesson-wrap">
        {/* 1. Objectives */}
        <section className="pc-section pc-reveal" id="hy-sec-obj">
          <SectionHead num="1" tag="Your mission" title="Learning objectives" />
          <p>By the end of this lesson you will be able to:</p>
          <div className="pc-obj-grid">
            {objectives.map((o, i) => (
              <div className="pc-obj" key={o}><span className="pc-obj-num">{String(i + 1).padStart(2, "0")}</span><p>{o}</p></div>
            ))}
          </div>
          <h3>Key terms</h3>
          <div className="pc-term-grid">
            {keyTerms.map((k) => (
              <div className="pc-term" key={k.t} style={{ "--c": k.c }}><h4>{k.t}</h4><p>{k.d}</p></div>
            ))}
          </div>
        </section>

        {/* 2. Intro */}
        <section className="pc-section pc-reveal" id="hy-sec-intro">
          <SectionHead num="2" tag="Meet the element" title="Why is hydrogen special?" />
          <div className="pc-callout">
            <div className="pc-callout-label">Think first</div>
            <p>Water, fuels and living things all contain hydrogen. What makes the simplest element so important?</p>
          </div>
          <p>
            Hydrogen has atomic number 1 and an atomic mass of about 1.008. Its electronic configuration is 1s¹ — a single proton
            in the nucleus and a single electron around it. It is the lightest and most abundant element in the universe, and it
            is part of water, fuels, acids and the molecules of living things.
          </p>
          <div className="pc-stat-grid" style={{ margin: "18px 0" }}>
            <div className="pc-stat o"><div className="k">Symbol</div><div className="v">H</div></div>
            <div className="pc-stat c"><div className="k">Atomic number</div><div className="v">1</div></div>
            <div className="pc-stat p"><div className="k">Atomic mass</div><div className="v">1.008</div></div>
            <div className="pc-stat g"><div className="k">Configuration</div><div className="v">1s¹</div></div>
          </div>
          <h3>Hydrogen hunt</h3>
          <p>Pick a molecule and count how many of its atoms are hydrogen.</p>
          <AtomHunt />
          <Figure file="hydrogen-intro.webp" alt="The hydrogen atom: one proton and one electron" caption="The hydrogen atom — Z = 1, 1s¹" />
        </section>

        {/* 3. Position */}
        <section className="pc-section pc-reveal" id="hy-sec-position">
          <SectionHead num="3" tag="A misfit in the table" title="Position of hydrogen in the periodic table" />
          <p>Hydrogen resembles Group 1 in one way and Group 17 in another, yet it is not exactly like either. Switch the view and watch it move.</p>
          <PositionExplorer />
          <div className="pc-table-wrap">
            <table className="pc-table">
              <thead><tr><th>Feature</th><th>Group 1</th><th>Hydrogen</th><th>Group 17</th></tr></thead>
              <tbody>
                {positionRows.map(([f, a, h, c]) => (
                  <tr key={f}><td className="hl">{f}</td><td>{a}</td><td className="hl2">{h}</td><td>{c}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <Figure file="hydrogen-position.webp" alt="Hydrogen placed between Group 1 and Group 17" caption="Hydrogen — a one-of-a-kind element" />
          <VideoBlock title="Why Hydrogen Is Special" desc="The simplest atom, and why it fits neither Group 1 nor Group 17 perfectly." file="hydrogen/Why Hydrogen Is Special.mp4" />
        </section>

        {/* 4. Isotopes */}
        <section className="pc-section pc-reveal" id="hy-sec-isotopes">
          <SectionHead num="4" tag="Same element, different mass" title="Isotopes of hydrogen" />
          <div className="pc-callout">
            <div className="pc-callout-label">Definition</div>
            <p>Isotopes are atoms of the same element with the same number of protons but different numbers of neutrons.</p>
          </div>
          <IsotopeLab />
          <h3>Ortho- and para-hydrogen</h3>
          <OrthoPara />
          <Figure file="hydrogen-isotopes.webp" alt="Protium, deuterium and tritium nuclei"  />
          <VideoBlock title="Isotopes of Hydrogen" desc="Zero, one or two neutrons — three versions of the same element." file="hydrogen/Isotopes of Hydrogen.mp4" />
        </section>

        {/* 5. Preparation */}
        <section className="pc-section pc-reveal" id="hy-sec-prep">
          <SectionHead num="5" tag="Making hydrogen" title="Preparation of hydrogen" />
          <p>Hydrogen can be made on a small scale in the lab and on a very large scale in industry.</p>
          <h3>In the laboratory — zinc and dilute acid</h3>
          <ZincLab />
          <Figure file="hydrogen-lab-preparation.webp" alt="Laboratory preparation of hydrogen" caption="Zinc + dilute HCl" />
          <h3>In industry</h3>
          <p>Switch between the methods to see the reactions.</p>
          <ProductionRoutes />
          <Figure file="hydrogen-production-flow.webp" alt="Industrial routes to hydrogen" caption="Routes to hydrogen: reforming and electrolysis" />
        </section>

        {/* 6. Properties */}
        <section className="pc-section pc-reveal" id="hy-sec-props">
          <SectionHead num="6" tag="How it behaves" title="Properties of hydrogen" />
          <h3>Physical properties</h3>
          <div className="pc-table-wrap">
            <table className="pc-table">
              <tbody>
                {physicalProps.map(([k, v]) => (<tr key={k}><td className="hl2">{k}</td><td>{v}</td></tr>))}
              </tbody>
            </table>
          </div>
          <h3>Chemical properties — balance the equation</h3>
          <p>Choose a reaction, then use + and − to balance it. Watch the atom counts turn green.</p>
          <ReactionBalancer />
          <VideoBlock title="Hydrogen Reactions and Uses" desc="Burning, combining and reducing — and where those reactions are used." file="hydrogen/Hydrogen Reactions and Uses.mp4" />
        </section>

        {/* 7. Uses */}
        <section className="pc-section pc-reveal" id="hy-sec-uses">
          <SectionHead num="7" tag="What it is used for" title="Uses of hydrogen" />
          <p>Tap a card to see the reaction or idea behind each use.</p>
          <UsesGrid />
          <h3>Inside a fuel cell</h3>
          <FuelCell />
          <Figure file="hydrogen-uses.webp" alt="Uses of hydrogen" caption="Where hydrogen is used" />
        </section>

        {/* 8. Hydrides */}
        <section className="pc-section pc-reveal" id="hy-sec-hydrides">
          <SectionHead num="8" tag="Hydrogen + another element" title="Hydrides" />
          <div className="pc-callout">
            <div className="pc-callout-label">Definition</div>
            <p>A hydride is a binary compound of hydrogen with another element.</p>
          </div>
          <div className="pc-table-wrap">
            <table className="pc-table">
              <thead><tr><th>Type</th><th>Description</th><th>Examples / notes</th></tr></thead>
              <tbody>
                {hydrideRows.map(([t, d, e]) => (<tr key={t}><td className="hl">{t}</td><td>{d}</td><td>{e}</td></tr>))}
              </tbody>
            </table>
          </div>
          <div className="pc-formula-grid">
            <div className="pc-formula-card o"><div className="lbl">Electron-precise</div><div className="f">CH₄</div><div className="s">Just the right number of electrons for normal two-centre bonds.</div></div>
            <div className="pc-formula-card c"><div className="lbl">Electron-rich</div><div className="f">NH₃ · H₂O</div><div className="s">Lone pairs are left over after bonding.</div></div>
            <div className="pc-formula-card g"><div className="lbl">Electron-deficient</div><div className="f">B₂H₆</div><div className="s">Fewer electrons than conventional bonds would need.</div></div>
          </div>
          <Figure file="hydrogen-hydrides.webp" alt="Ionic, covalent and metallic hydrides" caption="Three families of hydrides" />
          <h3>Sort the hydrides</h3>
          <HydrideSorter />
        </section>

        {/* 9. Water */}
        <section className="pc-section pc-reveal" id="hy-sec-water">
          <SectionHead num="9" tag="The most important hydride" title="Water" />
          <WaterMolecule />
          <h3>Properties</h3>
          <ul className="hy-list">{waterFacts.map((f) => <li key={f}>{f}</li>)}</ul>
          <h3>Why does ice float?</h3>
          <IceVsLiquid />
          <Figure file="hydrogen-water-structure.webp" alt="Bent, polar water molecule and ice versus liquid water" caption="Structure of water" />
          <h3>Water as a reactant</h3>
          <div className="pc-table-wrap">
            <table className="pc-table">
              <thead><tr><th>Reacts with</th><th>Example</th><th>Result</th></tr></thead>
              <tbody>
                {waterReactions.map(([a, e, r]) => (<tr key={a}><td className="hl">{a}</td><td className="hl2">{e}</td><td>{r}</td></tr>))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 10. Hard / soft */}
        <section className="pc-section pc-reveal" id="hy-sec-hard">
          <SectionHead num="10" tag="Why soap will not lather" title="Hard water and soft water" />
          <div className="pc-callout">
            <div className="pc-callout-label">Definition</div>
            <p>Hard water does not lather easily with soap because it contains dissolved calcium and/or magnesium ions. Soft water lathers readily.</p>
          </div>
          <SoapTest />
          <h3>Temporary and permanent hardness</h3>
          <div className="pc-table-wrap">
            <table className="pc-table">
              <thead><tr><th>Type</th><th>Cause</th><th>Removal</th></tr></thead>
              <tbody>
                {hardRows.map(([t, c, r]) => (<tr key={t}><td className="hl">{t}</td><td>{c}</td><td>{r}</td></tr>))}
              </tbody>
            </table>
          </div>
          <h3>Temporary or permanent?</h3>
          <HardnessSorter />
          <h3>Softening methods</h3>
          <p>Choose a method, then press “Treat the water”.</p>
          <SofteningLab />
          <div className="pc-callout purple">
            <div className="pc-callout-label">Why it matters</div>
            <p>{hardApplications}</p>
          </div>
          <Figure file="hydrogen-hard-water.webp" alt="Hard water, soap test and softening methods" caption="Hard water at a glance" />
        </section>

        {/* 11. Heavy water */}
        <section className="pc-section pc-reveal" id="hy-sec-heavy">
          <SectionHead num="11" tag="Deuterium oxide" title="Heavy water (D₂O)" />
          <HeavyWaterCompare />
          <ul className="hy-list" style={{ marginTop: 18 }}>{heavyPoints.map((p) => <li key={p}>{p}</li>)}</ul>
          <Figure file="hydrogen-heavy-water.webp" alt="Ordinary water compared with heavy water" caption="H₂O and D₂O" />
        </section>

        {/* 12. Hydrogen peroxide */}
        <section className="pc-section pc-reveal" id="hy-sec-h2o2">
          <SectionHead num="12" tag="Water's reactive cousin" title="Hydrogen peroxide (H₂O₂)" />
          <p>Industrially, hydrogen peroxide is commonly made by the anthraquinone process.</p>
          <ul className="hy-list">{peroxideProps.map((p) => <li key={p}>{p}</li>)}</ul>
          <PeroxideLab />
          <div className="pc-use-grid">
            {peroxideUses.map((u) => (
              <div className="pc-use-card" key={u.t}><span className="pc-use-icon">{u.ic}</span><h4>{u.t}</h4><p>{u.d}</p></div>
            ))}
          </div>
          <Figure file="hydrogen-peroxide.webp" alt="Hydrogen peroxide structure and uses" caption="Structure and uses of H₂O₂" />
        </section>

        {/* 13. Hydrogen bonding */}
        <section className="pc-section pc-reveal" id="hy-sec-hbond">
          <SectionHead num="13" tag="The bond that shapes life" title="Hydrogen bonding" />
          <div className="pc-callout">
            <div className="pc-callout-label">Definition</div>
            <p>A hydrogen bond is an attraction between a hydrogen atom bonded to a highly electronegative atom (N, O or F) and a lone pair on another N, O or F atom.</p>
          </div>
          <HBondExplorer />
          <h3>What it explains</h3>
          <ul className="hy-list">{hbondExplains.map((p) => <li key={p}>{p}</li>)}</ul>
          <Figure file="hydrogen-bonding-water.webp" alt="Hydrogen bonds between water molecules" caption="Hydrogen bonds in water" />
          <VideoBlock title="Water and Hydrogen Bonding" desc="Why water is bent, polar and so much stickier than its size suggests." file="hydrogen/Water and Hydrogen Bonding.mp4" />
        </section>

        {/* 14. Everyday + industrial */}
        <section className="pc-section pc-reveal" id="hy-sec-daily">
          <SectionHead num="14" tag="It's everywhere" title="Everyday and industrial applications" />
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
          <Figure file="hydrogen-everyday.webp" alt="Hydrogen in everyday life" caption="Hydrogen around you" />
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

        {/* 15. Higher education */}
        <section className="pc-section pc-reveal" id="hy-sec-higher">
          <SectionHead num="15" tag="Looking ahead" title="Connections with higher education" />
          <p>Hydrogen chemistry keeps coming back in later study. A quick map of where it leads:</p>
          <HigherEdMap />
        </section>

        {/* 16. Global opportunities */}
        <section className="pc-section pc-reveal" id="hy-sec-global">
          <SectionHead num="16" tag="The bigger picture" title="Global opportunities and career connections" />
          <div className="pc-callout">
            <div className="pc-callout-label">Honest note</div>
            <p>This chapter alone does not qualify a student for a particular job, but it builds foundational knowledge used in energy, chemical, environmental and research fields.</p>
          </div>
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
                <p>See the full roadmap after Class 12 — courses, entrance exams, jobs in India and abroad, industries and skills linked to hydrogen. Every figure carries a verification tag.</p>
                <button className="pc-btn" onClick={onViewBeyond}>Explore careers <ArrowRight size={18} /></button>
              </div>
            </div>
          )}
        </section>

        {/* 17. Activity */}
        <section className="pc-section pc-reveal" id="hy-sec-activity">
          <SectionHead num="17" tag="Try it" title="Student activity" />
          <h3>Activity 1 — the isotope table</h3>
          <IsotopeActivity />
          <h3>Activity 2 — label the diagram</h3>
          <p>Two water molecules are shown. Match each letter to the right label.</p>
          <LabelWater />
        </section>

        {/* 18. Think and answer */}
        <section className="pc-section pc-reveal" id="hy-sec-think">
          <SectionHead num="18" tag="Your turn" title="Think and answer" />
          <p>Answer each one in your notebook first — then reveal the answer.</p>
          <RevealList items={thinkQs} />
        </section>

        {/* 19. Quiz */}
        <section className="pc-section pc-reveal" id="hy-sec-quiz">
          <SectionHead num="19" tag="Check yourself" title="Quick quiz" />
          <p>Five questions on isotopes, hydrides, water and reactors. No pressure — you can retry.</p>
          <MiniQuiz />
        </section>

        {/* 20. Self-evaluation */}
        <section className="pc-section pc-reveal" id="hy-sec-check">
          <SectionHead num="20" tag="Self-evaluation" title="True or false, then a rapid revision round" />
          <p>Mark each statement True or False.</p>
          <TrueFalse />
          <h3>Rapid revision round — one-word answers</h3>
          <p>Say the answer out loud, then flip the card.</p>
          <Flashcards />
        </section>

        {/* 21. Memory sheet */}
        <section className="pc-section pc-reveal" id="hy-sec-memory">
          <SectionHead num="21" tag="Revise in a minute" title="Exam tips and one-minute memory sheet" />
          <div className="pc-formula-grid">
            <div className="pc-formula-card o"><div className="lbl">Hydrogen atom</div><div className="f">Z = 1 · 1s¹</div></div>
            <div className="pc-formula-card c"><div className="lbl">Isotopes (neutrons)</div><div className="s" style={{ fontSize: 19, color: "var(--tx)" }}>Protium 0 · Deuterium 1 · Tritium 2 (radioactive)</div></div>
            <div className="pc-formula-card g"><div className="lbl">Lab preparation</div><div className="s" style={{ fontSize: 19, color: "var(--tx)" }}>Zn + 2HCl → ZnCl₂ + H₂↑</div></div>
            <div className="pc-formula-card o"><div className="lbl">Haber process</div><div className="f" style={{ fontSize: 22 }}>N₂ + 3H₂ ⇌ 2NH₃</div></div>
            <div className="pc-formula-card"><div className="lbl">Hydrides</div><div className="s" style={{ fontSize: 19, color: "var(--tx)" }}>Ionic (NaH) · covalent (CH₄, NH₃, B₂H₆) · metallic / interstitial</div></div>
            <div className="pc-formula-card c"><div className="lbl">Hardness</div><div className="s" style={{ fontSize: 19, color: "var(--tx)" }}>Temporary: HCO₃⁻ → boiling, Clark's · Permanent: Cl⁻, SO₄²⁻ → washing soda, zeolite</div></div>
            <div className="pc-formula-card g"><div className="lbl">Peroxide</div><div className="f" style={{ fontSize: 22 }}>2H₂O₂ → 2H₂O + O₂</div></div>
          </div>
          <Figure file="hydrogen-memory-sheet.webp" alt="One-minute revision sheet for hydrogen" caption="Save or screenshot this for revision" />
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
          <SafetyNote>Never prepare or ignite hydrogen at home, and handle concentrated hydrogen peroxide only under supervision.</SafetyNote>
          <div className="pc-callout purple">
            <div className="pc-callout-label">Final takeaway</div>
            <p>Hydrogen is the simplest element, yet it links atomic structure to isotopes, hydrides, water, hardness, heavy water, peroxide and hydrogen bonding — and to the energy technologies of the future.</p>
          </div>
          <div className="pc-teacher">
            <p>Teacher note: values marked “extra” (ortho/para ratios, D₂O ice, boiling-point plot) are standard textbook figures, rounded. Cross-check terminology with the current prescribed textbook.</p>
          </div>
        </section>

        {/* Quiz CTA */}
        <div className="pc-cta-card">
          <div className="pc-cta-left">
            <div className="pc-cta-icon">🧠</div>
            <div>
              <h2 className="pc-cta-title">It's quiz time</h2>
              <p className="pc-cta-desc">Lock in what you've learned. Take this quiz to review hydrogen and mark this lesson as complete.</p>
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
