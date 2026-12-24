import { useState, useEffect, useCallback } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import "../styles/PeriodicClassification.css";
import "../styles/Hydrogen.css";
import "../styles/Alkali.css";
import "../styles/Gaseous.css";
import "../styles/Thermodynamics.css";
import "../styles/Equilibrium.css";
import "../styles/Bonding.css";
import {
  sideNavItems, objectives, PREDICT, SORT_CLASSES, SORT_OCTET, SORT_BKIND, SORT_HYB, SORT_SOLID, SORT_MAG, SORT_POL,
  PARAMS, SHAPES, EXAMPLES, MATCH_PAIRS, selfChecks, everyday, industrial, higherEd, globalOps, skills, thinkQs,
  examTips, chain, midQuizData, fullQuizData, tfItems, flashcards, VIDEOS,
} from "../data/bondingData.js";
import { VideoBlock, Figure, SectionHead, RevealList } from "../components/hydrogen/shared.jsx";
import { MiniQuiz, TrueFalse, Flashcards, QuizPage } from "../components/hydrogen/StudyWidgets.jsx";
import { PredictQ, SortGame } from "../components/thermo/SystemWidgets.jsx";
import { SolvedExamples, NumericalArena, FormulaMatch, SelfCheck } from "../components/thermo/StudyBits.jsx";
import { HeroBond, FourSubstances, EnergyLab, DotLab, LewisBuilder, FormalChargeLab } from "../components/bonding/StartWidgets.jsx";
import { IonicLab, LatticeBars, BornHaber, ConductivityLab, SharedPairs, CoordinateLab, MetalLab, BondOrderLab, ResonanceLab } from "../components/bonding/TypeWidgets.jsx";
import { PolarityLab, DipoleLab, DipoleCancel } from "../components/bonding/PolarWidgets.jsx";
import { VseprLab, ShapeGame, OverlapLab, SigmaPiCounter, HybridLab, CarbonLab } from "../components/bonding/ShapeWidgets.jsx";
import { MOLab } from "../components/bonding/MOWidgets.jsx";
import { PROBLEMS, FIRST_PROBLEM } from "../components/bonding/problems.js";

const Img = (props) => <Figure folder="bonding" {...props} />;
const Predict = ({ id }) => <PredictQ id={id} data={PREDICT} />;
const Sort = (props) => <SortGame classes={SORT_CLASSES} {...props} />;

function HigherEdMap() {
  return (
    <div className="pc-mm-wrap">
      <div className="pc-mm-hub-row"><div className="pc-mm-hub">Chemical bonding</div></div>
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

export default function ChemicalBondingLesson({ onBack, onViewBeyond, darkMode = true }) {
  const [activeNav, setActiveNav] = useState("cb-hero");
  const [progress, setProgress] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);
  const rootClass = `pc-root gs-root td-root eq-root cb-root${darkMode ? "" : " light"}`;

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
        title="Chemical Bonding"
        icon="🔗"
        rootClass="gs-root td-root eq-root cb-root"
        passMsg="You passed — Lewis structures, shapes, hybridisation and molecular orbitals are bonding well in your mind."
        failMsg="Not quite — play with the shape explorer and the molecular orbital lab again, then retry."
      />
    );
  }

  return (
    <div className={rootClass}>
      <div className="pc-topbar">
        <div className="pc-top-left">
          <button className="pc-back-btn" onClick={onBack}><ArrowLeft size={16} /> Back to Class 11</button>
        </div>
        <div className="pc-page-pill"><span>🔗</span><span>Chemical Bonding</span></div>
      </div>

      <div className="pc-progress-rail"><div className="pc-progress-fill" style={{ width: `${progress}%` }} /></div>

      <nav className="pc-side-nav">
        {sideNavItems.map((item) => (
          <button key={item.id} data-label={item.label} aria-label={item.label} className={activeNav === item.id ? "pc-active" : ""} onClick={() => jumpTo(item.id)} />
        ))}
      </nav>

      <header className="pc-hero gs-hero" id="cb-hero">
        <div className="pc-hero-inner">
          <div className="pc-hero-text">
            <div className="pc-hero-eyebrow">Class 11 Chemistry <span className="pc-crumb">›</span> Unit 10</div>
            <h1 className="pc-hero-title td-title"><span className="o">Chemical </span><span className="c">Bonding</span></h1>
            <p className="pc-hero-sub">
              Salt, water, diamond and copper are all made of atoms, yet they behave completely differently.
              Discover how atoms hold on to each other by giving, sharing or pooling electrons, and how that decides the shape, strength and personality of everything around you.
            </p>
            <div className="pc-chip-row">
              <div className="pc-chip o">Octet rule <span className="full">— eight to be stable</span></div>
              <div className="pc-chip c">BO = (Nb − Na) ÷ 2 <span className="full">— how strong is the bond?</span></div>
            </div>
          </div>
          <HeroBond />
        </div>
      </header>

      <div className="pc-lesson-wrap">
        <section className="pc-section pc-reveal" id="cb-sec-obj">
          <SectionHead num="1" tag="Your mission" title="Learning outcomes" />
          <p>By the end of this lesson you will be able to:</p>
          <div className="pc-obj-grid">
            {objectives.map((o, i) => (
              <div className="pc-obj" key={o}><span className="pc-obj-num">{String(i + 1).padStart(2, "0")}</span><p>{o}</p></div>
            ))}
          </div>
        </section>

        <section className="pc-section pc-reveal" id="cb-sec-why">
          <SectionHead num="2" tag="Why atoms stick together" title="What is a chemical bond?" />
          <p>A <b>chemical bond</b> is the attractive force that holds atoms or ions together in a stable chemical species. Atoms combine because the bonded arrangement is generally <b>more stable and has lower energy</b> than the separated atoms.</p>
          <Predict id="why" />
          <FourSubstances />
          <h3>Energy and distance</h3>
          <p>Bring two atoms together: they attract, the energy falls, and then repulsion between the nuclei takes over. The lowest point on the curve is the bond.</p>
          <EnergyLab />
          <Img file="bo-why.webp" alt="Energy curve of two atoms approaching and forming a bond" caption="A bond forms at the lowest-energy distance" />
        </section>

        <section className="pc-section pc-reveal" id="cb-sec-octet">
          <SectionHead num="3" tag="Kossel and Lewis" title="The octet rule and Lewis symbols" />
          <p>The <b>Kossel-Lewis approach</b> explains bonding by the <b>transfer or sharing of valence electrons</b>. A <b>Lewis symbol</b> shows the valence electrons as dots around the element symbol. The <b>octet rule</b> says that atoms tend to gain, lose or share electrons until they have <b>eight electrons</b> in the valence shell. Hydrogen and helium follow the <b>duplet rule</b>.</p>
          <Predict id="octet" />
          <DotLab />
          <h3>Exceptions to the octet rule</h3>
          <div className="td-three" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))" }}>
            <div className="td-three-card" style={{ "--c": "#facc15" }}><b>Incomplete octet</b><span>BeCl₂ and BF₃: fewer than eight electrons around the centre.</span></div>
            <div className="td-three-card" style={{ "--c": "#fb923c" }}><b>Odd-electron molecules</b><span>NO and NO₂: an odd number of electrons, so one is unpaired.</span></div>
            <div className="td-three-card" style={{ "--c": "#a78bfa" }}><b>Expanded octet</b><span>PCl₅ and SF₆: more than eight electrons around the centre.</span></div>
          </div>
          <p className="pc-note">The octet rule alone cannot explain molecular shape, bond energy or all magnetic properties. That is why the later theories are needed.</p>
          <h3>Game: does it obey the octet?</h3>
          <Sort items={SORT_OCTET} kind="octet" title="Octet or exception?" />
          <Img file="bo-octet.webp" alt="Lewis dot symbols and the octet rule with its exceptions" caption="Dots, octets and exceptions" />
        </section>

        <section className="pc-section pc-reveal" id="cb-sec-lewis">
          <SectionHead num="4" tag="Drawing with dots" title="Lewis structures and formal charge" />
          <p>Follow the steps, one at a time:</p>
          <div className="pc-tip-list">
            {["Count the total valence electrons; add one for each negative charge and subtract one for each positive charge.", "Choose the central atom (usually the least electronegative, never hydrogen).", "Connect the atoms with single bonds and complete the octets of the outer atoms first.", "Place the remaining electrons on the central atom; form multiple bonds if it lacks an octet.", "Check the electron count and the formal charges."].map((t) => <div className="pc-tip" key={t}>{t}</div>)}
          </div>
          <h3>Build one yourself</h3>
          <LewisBuilder />
          <LawBanner law="Formal charge:" formula="FC = V − N − ½B" note="V = valence electrons of the free atom; N = non-bonding electrons; B = bonding electrons" />
          <FormalChargeLab />
        </section>

        <section className="pc-section pc-reveal" id="cb-sec-ionic">
          <SectionHead num="5" tag="Give and take" title="Ionic or electrovalent bonds" />
          <p>An <b>ionic bond</b> is the electrostatic attraction between oppositely charged ions, formed by the <b>transfer of electrons</b>. It usually forms between an <b>electropositive</b> and an <b>electronegative</b> element.</p>
          <div className="hy-eqline">Na → Na⁺ + e⁻ &nbsp;·&nbsp; Cl + e⁻ → Cl⁻ &nbsp;·&nbsp; Na⁺ + Cl⁻ → NaCl</div>
          <IonicLab />
          <h3>Properties of ionic compounds</h3>
          <div className="pc-tip-list">
            {["Generally crystalline solids with high melting and boiling points.", "They conduct electricity in the molten state or in aqueous solution, because the ions are mobile; solid ionic crystals generally do not conduct.", "Many dissolve in polar solvents such as water, but solubility varies."].map((t) => <div className="pc-tip" key={t}>{t}</div>)}
          </div>
          <ConductivityLab />
          <h3>Lattice enthalpy</h3>
          <p><b>Lattice enthalpy</b> is the enthalpy change associated with forming an ionic solid from gaseous ions (negative for formation), or the energy needed to separate the solid into gaseous ions (positive, depending on convention). The bigger it is, the harder the crystal is to melt.</p>
          <Predict id="lattice" />
          <LatticeBars />
          <h3>The Born–Haber cycle</h3>
          <p>The <b>Born–Haber cycle</b> applies <b>Hess's law</b> to relate lattice enthalpy to the steps of sublimation, ionisation, bond dissociation and electron gain.</p>
          <BornHaber />
          <Img file="bo-ionic.webp" alt="Sodium giving an electron to chlorine and the ions packing into a lattice" caption="From electron transfer to a crystal lattice" />
        </section>

        <section className="pc-section pc-reveal" id="cb-sec-cov">
          <SectionHead num="6" tag="Share and share alike" title="Covalent and coordinate covalent bonds" />
          <p>A <b>covalent bond</b> forms when two atoms <b>share one or more pairs of electrons</b>.</p>
          <div className="pc-table-wrap">
            <table className="pc-table">
              <thead><tr><th>Bond</th><th>Shared pairs</th><th>Examples</th></tr></thead>
              <tbody>
                <tr><td className="hl">Single</td><td>One</td><td>H–H, Cl–Cl</td></tr>
                <tr><td className="hl">Double</td><td>Two</td><td>O=O, O=C=O</td></tr>
                <tr><td className="hl">Triple</td><td>Three</td><td>N≡N</td></tr>
              </tbody>
            </table>
          </div>
          <SharedPairs />
          <div className="pc-tip-list">
            {["Many simple molecular covalent substances have relatively low melting and boiling points.", "They are often gases, liquids or soft solids; giant covalent networks such as diamond are very hard.", "Most simple molecular covalent substances are poor electrical conductors."].map((t) => <div className="pc-tip" key={t}>{t}</div>)}
          </div>
          <h3>Coordinate (dative) bonds</h3>
          <p>A <b>coordinate bond</b> is a covalent bond in which <b>both shared electrons come from one atom</b> (the donor) and go to an electron-deficient atom or ion (the acceptor). The arrow points from donor to acceptor.</p>
          <div className="hy-eqline">NH₃ + H⁺ → [NH₄]⁺</div>
          <Predict id="coord" />
          <CoordinateLab />
          <Img file="bo-covalent.webp" alt="Shared electron pairs in single, double and triple bonds and a coordinate bond" caption="Share a pair, or donate one" />
          <VideoBlock title="Ionic, Covalent and Coordinate Bonds" desc="How atoms give, share or donate electrons." file={VIDEOS.types} />
        </section>

        <section className="pc-section pc-reveal" id="cb-sec-metal">
          <SectionHead num="7" tag="A sea of electrons" title="Metallic bonding" />
          <p><b>Metallic bonding</b> is the attraction between <b>positive metal ion cores</b> and <b>delocalised valence electrons</b>. It helps explain electrical and thermal conductivity, malleability and ductility.</p>
          <Predict id="hammer" />
          <MetalLab />
          <Predict id="metal" />
        </section>

        <section className="pc-section pc-reveal" id="cb-sec-param">
          <SectionHead num="8" tag="Measuring a bond" title="Bond parameters" />
          <div className="pc-table-wrap">
            <table className="pc-table">
              <thead><tr><th>Parameter</th><th>Meaning</th></tr></thead>
              <tbody>{PARAMS.map(([a, b]) => <tr key={a}><td className="hl">{a}</td><td>{b}</td></tr>)}</tbody>
            </table>
          </div>
          <div className="pc-tip-list">
            {["For the same atom pair, a higher bond order generally means a shorter and stronger bond.", "Bond enthalpy is usually expressed in kJ mol⁻¹; bond length is often expressed in pm."].map((t) => <div className="pc-tip" key={t}>{t}</div>)}
          </div>
          <Predict id="order" />
          <BondOrderLab />
          <Img file="bo-params.webp" alt="Bond length, bond angle and bond order shown on a molecule" caption="Length, angle and order" />
        </section>

        <section className="pc-section pc-reveal" id="cb-sec-reson">
          <SectionHead num="9" tag="One drawing is not enough" title="Resonance" />
          <p>When one Lewis structure cannot represent a molecule or ion adequately, two or more <b>contributing structures</b> are drawn. The actual structure is a <b>resonance hybrid</b>, not a rapid alternation between structures. The carbonate ion, CO₃²⁻, has <b>three equivalent</b> resonance structures, and resonance can make equivalent bonds have lengths <b>intermediate</b> between single and double.</p>
          <Predict id="reson" />
          <ResonanceLab />
        </section>

        <section className="pc-section pc-reveal" id="cb-sec-polar">
          <SectionHead num="10" tag="Uneven sharing" title="Polarity of bonds and molecules" />
          <p>If the bonded atoms have different <b>electronegativities</b>, the more electronegative atom attracts the shared pair more strongly, and partial charges <b>δ⁺</b> and <b>δ⁻</b> develop.</p>
          <PolarityLab />
          <h3>Game: what kind of bond?</h3>
          <Sort items={SORT_BKIND} kind="bkind" title="Ionic, polar or non-polar?" />
          <LawBanner law="Dipole moment:" formula="μ = q × r" note="q = the size of the charge on each end; r = the distance between the charges" />
          <DipoleLab />
          <h3>Polar bonds, non-polar molecule?</h3>
          <p>A molecule with polar bonds may be <b>non-polar overall</b> if its bond dipoles cancel by symmetry. CO₂ is non-polar; H₂O is polar.</p>
          <Predict id="co2" />
          <DipoleCancel />
          <h3>Game: polar or non-polar molecule?</h3>
          <Sort items={SORT_POL} kind="pol" title="Does the molecule have a net dipole?" />
          <Img file="bo-polarity.webp" alt="Electronegativity pulling the shared pair and dipoles in CO2 and water" caption="Cancelling and adding dipoles" />
        </section>

        <section className="pc-section pc-reveal" id="cb-sec-vsepr">
          <SectionHead num="11" tag="Pairs push apart" title="VSEPR theory and molecular shapes" />
          <p><b>Valence Shell Electron Pair Repulsion (VSEPR)</b> theory says that electron pairs around a central atom arrange themselves <b>as far apart as possible</b> to minimise repulsion. Lone pairs occupy more space than bond pairs.</p>
          <LawBanner law="Order of repulsion:" formula="LP–LP > LP–BP > BP–BP" />
          <div className="pc-table-wrap">
            <table className="pc-table">
              <thead><tr><th>Molecule / ion</th><th>Electron pairs</th><th>Shape</th><th>Angle</th></tr></thead>
              <tbody>
                {SHAPES.filter((s) => !s.note).map((s) => (
                  <tr key={s.id}><td className="hl">{s.f}</td><td>{s.bp} BP{s.lp ? ` + ${s.lp} LP` : ""}</td><td>{s.shape}</td><td>{s.angle}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="pc-note">In a trigonal bipyramid, lone pairs prefer the equatorial positions because this minimises 90° repulsions. The extra shapes in the explorer (SO₂, SF₄, ClF₃, XeF₂, BrF₅) go beyond the lesson notes.</p>
          <Predict id="lp" />
          <h3>The shape explorer</h3>
          <VseprLab />
          <ShapeGame />
          <Img file="bo-vsepr.webp" alt="Molecular shapes from linear to octahedral with their bond angles" caption="Count the domains, then name the shape" />
          <VideoBlock title="VSEPR and Molecular Shapes" desc="Why molecules take the shapes they do." file={VIDEOS.shapes} />
        </section>

        <section className="pc-section pc-reveal" id="cb-sec-vbt">
          <SectionHead num="12" tag="Overlapping orbitals" title="Valence bond theory: sigma and pi bonds" />
          <p><b>Valence bond theory</b> explains covalent bond formation by the <b>overlap of half-filled atomic orbitals</b> containing electrons with opposite spins. Greater effective overlap generally produces a stronger bond.</p>
          <div className="pc-two">
            <div className="pc-callout"><div className="pc-callout-label">Sigma bond</div><p>A <b>σ bond</b> forms by head-on or axial overlap along the internuclear axis.</p></div>
            <div className="pc-callout purple"><div className="pc-callout-label">Pi bond</div><p>A <b>π bond</b> forms by sideways overlap of parallel p orbitals; the electron density lies above and below the internuclear axis.</p></div>
          </div>
          <OverlapLab />
          <div className="pc-table-wrap">
            <table className="pc-table">
              <thead><tr><th>Bond</th><th>Composition</th></tr></thead>
              <tbody>
                <tr><td className="hl">Single</td><td>1 sigma</td></tr>
                <tr><td className="hl">Double</td><td>1 sigma + 1 pi</td></tr>
                <tr><td className="hl">Triple</td><td>1 sigma + 2 pi</td></tr>
              </tbody>
            </table>
          </div>
          <Predict id="sigma" />
          <SigmaPiCounter />
          <Img file="bo-overlap.webp" alt="Head-on sigma overlap and sideways pi overlap of orbitals" caption="Head-on for σ, sideways for π" />
        </section>

        <section className="pc-section pc-reveal" id="cb-sec-hyb">
          <SectionHead num="13" tag="Mix and match" title="Hybridisation" />
          <p><b>Hybridisation</b> is the intermixing of atomic orbitals of comparable energy on the same atom to form an <b>equal number of equivalent hybrid orbitals</b> with definite orientations.</p>
          <Predict id="hyb" />
          <HybridLab />
          <div className="pc-table-wrap">
            <table className="pc-table">
              <thead><tr><th>Hybridisation</th><th>Orbitals mixed</th><th>Geometry</th><th>Example</th></tr></thead>
              <tbody>
                <tr><td className="hl">sp</td><td>1s + 1p</td><td>Linear</td><td>BeCl₂, C₂H₂</td></tr>
                <tr><td className="hl">sp²</td><td>1s + 2p</td><td>Trigonal planar</td><td>BF₃, C₂H₄</td></tr>
                <tr><td className="hl">sp³</td><td>1s + 3p</td><td>Tetrahedral</td><td>CH₄</td></tr>
                <tr><td className="hl">dsp²</td><td>1d + 1s + 2p</td><td>Square planar</td><td>[Ni(CN)₄]²⁻ (model)</td></tr>
                <tr><td className="hl">sp³d</td><td>1s + 3p + 1d</td><td>Trigonal bipyramidal</td><td>PCl₅</td></tr>
                <tr><td className="hl">sp³d²</td><td>1s + 3p + 2d</td><td>Octahedral</td><td>SF₆</td></tr>
              </tbody>
            </table>
          </div>
          <div className="pc-tip-list">
            {["Hybrid orbitals commonly form sigma bonds by head-on overlap.", "Unhybridised p orbitals can overlap sideways to form pi bonds.", "Ethene: each carbon is sp² hybridised; C=C contains one sigma and one pi bond.", "Ethyne: each carbon is sp hybridised; C≡C contains one sigma and two pi bonds."].map((t) => <div className="pc-tip" key={t}>{t}</div>)}
          </div>
          <h3>Carbon's three personalities</h3>
          <CarbonLab />
          <h3>Game: which hybridisation?</h3>
          <Sort items={SORT_HYB} kind="hyb" title="Count the sigma bonds and lone pairs" />
          <Img file="bo-hybrid.webp" alt="One s and three p orbitals mixing into four sp3 hybrid orbitals" caption="Mixing orbitals to match the geometry" />
          <VideoBlock title="Orbital Overlap and Hybridisation" desc="From overlapping orbitals to sp, sp² and sp³." file={VIDEOS.hybrid} />
        </section>

        <section className="pc-section pc-reveal" id="cb-sec-mot">
          <SectionHead num="14" tag="Orbitals of the whole molecule" title="Molecular orbital theory" />
          <p><b>Molecular orbital theory</b> treats electrons as occupying molecular orbitals <b>spread over the whole molecule</b>. Atomic orbitals combine to form bonding and antibonding molecular orbitals.</p>
          <div className="pc-two">
            <div className="pc-callout"><div className="pc-callout-label">Constructive combination</div><p>Forms a <b>bonding</b> orbital of <b>lower</b> energy.</p></div>
            <div className="pc-callout purple"><div className="pc-callout-label">Destructive combination</div><p>Forms an <b>antibonding</b> orbital of <b>higher</b> energy, marked with an asterisk (*).</p></div>
          </div>
          <p>Electrons fill molecular orbitals according to the <b>Aufbau</b>, <b>Pauli</b> and <b>Hund</b> rules.</p>
          <LawBanner law="Bond order:" formula="Bond order = (Nb − Na) ÷ 2" note="Nb = electrons in bonding molecular orbitals; Na = electrons in antibonding molecular orbitals" />
          <div className="pc-tip-list">
            {["Unpaired electrons mean the species is paramagnetic; all electrons paired means diamagnetic.", "For B₂, C₂ and N₂, the π(2p) orbitals are lower in energy than σ(2p). For O₂ and F₂, σ(2p) is lower than π(2p)."].map((t) => <div className="pc-tip" key={t}>{t}</div>)}
          </div>
          <Predict id="o2" />
          <MOLab />
          <div className="pc-table-wrap">
            <table className="pc-table">
              <thead><tr><th>Species</th><th>Bond order</th><th>Magnetic behaviour</th></tr></thead>
              <tbody>
                <tr><td className="hl">H₂</td><td>1</td><td>Diamagnetic</td></tr>
                <tr><td className="hl">He₂</td><td>0</td><td>Not stable in the simple MO model</td></tr>
                <tr><td className="hl">N₂</td><td>3</td><td>Diamagnetic</td></tr>
                <tr><td className="hl">O₂</td><td>2</td><td>Paramagnetic; two unpaired electrons</td></tr>
                <tr><td className="hl">CO</td><td>3 (approx.)</td><td>Diamagnetic</td></tr>
                <tr><td className="hl">NO</td><td>2.5</td><td>Paramagnetic; one unpaired electron</td></tr>
              </tbody>
            </table>
          </div>
          <h3>Game: paramagnetic or diamagnetic?</h3>
          <Sort items={SORT_MAG} kind="mag" title="Any unpaired electrons?" />
          <Img file="bo-mo.webp" alt="Molecular orbital energy diagram for oxygen with two unpaired electrons" caption="Why O₂ is attracted by a magnet" />
          <VideoBlock title="Molecular Orbital Theory" desc="Bonding and antibonding orbitals, bond order and magnetism." file={VIDEOS.mot} />
        </section>

        <section className="pc-section pc-reveal" id="cb-sec-compare">
          <SectionHead num="15" tag="Side by side" title="Comparing ionic and covalent bonds" />
          <div className="pc-table-wrap">
            <table className="pc-table">
              <thead><tr><th>Feature</th><th>Ionic bond</th><th>Covalent bond</th></tr></thead>
              <tbody>
                <tr><td className="hl">Electron behaviour</td><td>Transfer, followed by attraction of ions</td><td>Sharing of electron pair(s)</td></tr>
                <tr><td className="hl">Common elements</td><td>Often metal + non-metal</td><td>Often non-metals</td></tr>
                <tr><td className="hl">Conductivity</td><td>Molten or aqueous, if the ions are mobile</td><td>Usually poor for simple molecular substances</td></tr>
                <tr><td className="hl">Melting point</td><td>Often high</td><td>Often low for molecular substances; network solids can be high</td></tr>
              </tbody>
            </table>
          </div>
          <h3>Game: what holds this solid together?</h3>
          <Sort items={SORT_SOLID} kind="solid" title="Ionic, molecular, giant covalent or metallic?" />
        </section>

        <section className="pc-section pc-reveal" id="cb-sec-worked">
          <SectionHead num="16" tag="Show your working" title="Worked examples and practice arena" />
          <p>Try each one in your notebook first, then open the solution step by step. For every numerical: <b>given data → required quantity → formula → substitution → final unit</b>.</p>
          <SolvedExamples examples={EXAMPLES} />
          <h3>Practice arena</h3>
          <p>10 questions in each set. Every new set has new numbers. Build a streak.</p>
          <NumericalArena makers={PROBLEMS} first={FIRST_PROBLEM} />
          <h3>Match the idea to its formula</h3>
          <FormulaMatch pairs={MATCH_PAIRS} />
        </section>

        <section className="pc-section pc-reveal" id="cb-sec-daily">
          <SectionHead num="17" tag="It's everywhere" title="Everyday and industrial applications" />
          <p>Bonding explains differences in melting point, hardness, solubility and electrical conductivity.</p>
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
          <Img file="bo-everyday.webp" alt="Bonding in salt, water, plastics, diamond tools, copper wire and DNA" caption="Bonds around you" />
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
          <div className="pc-callout"><div className="pc-callout-label">A note on hydrogen bonding (extra)</div><p>Hydrogen bonding influences water, proteins and DNA. It is an attraction between a hydrogen atom bonded to a very electronegative atom (N, O or F) and a lone pair on a neighbouring molecule. It is far weaker than a covalent bond, but it explains why water boils at 100 °C.</p></div>
        </section>

        <section className="pc-section pc-reveal" id="cb-sec-higher">
          <SectionHead num="18" tag="Looking ahead" title="Connections with higher education" />
          <HigherEdMap />
        </section>

        <section className="pc-section pc-reveal" id="cb-sec-global">
          <SectionHead num="19" tag="The bigger picture" title="Global opportunities and career connections" />
          <p>Anyone who designs a drug, a battery, a polymer or a material is using bonding ideas.</p>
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
                <p>See the full roadmap after Class 12 — courses, entrance exams, jobs in India and abroad, industries and skills linked to chemical bonding. Every figure carries a verification tag.</p>
                <button className="pc-btn" onClick={onViewBeyond}>Explore careers <ArrowRight size={18} /></button>
              </div>
            </div>
          )}
        </section>

        <section className="pc-section pc-reveal" id="cb-sec-think">
          <SectionHead num="20" tag="Your turn" title="Think and answer" />
          <p>Answer each one in your notebook first — then reveal the answer.</p>
          <RevealList items={thinkQs} />
        </section>

        <section className="pc-section pc-reveal" id="cb-sec-quiz">
          <SectionHead num="21" tag="Check yourself" title="Quick quiz" />
          <p>Five quick questions. No pressure — you can retry.</p>
          <MiniQuiz data={midQuizData} />
        </section>

        <section className="pc-section pc-reveal" id="cb-sec-check">
          <SectionHead num="22" tag="Self-evaluation" title="True or false, a revision round and your checklist" />
          <p>Mark each statement True or False.</p>
          <TrueFalse items={tfItems} />
          <h3>Rapid revision round</h3>
          <p>Say the answer out loud, then flip the card.</p>
          <Flashcards cards={flashcards} />
          <h3>Can you do all this?</h3>
          <SelfCheck items={selfChecks} />
        </section>

        <section className="pc-section pc-reveal" id="cb-sec-memory">
          <SectionHead num="23" tag="Revise in a minute" title="Exam tips and one-minute memory sheet" />
          <div className="pc-formula-grid">
            <div className="pc-formula-card o"><div className="lbl">Formal charge</div><div className="s al-sheet">FC = V − N − ½B</div></div>
            <div className="pc-formula-card c"><div className="lbl">Dipole moment</div><div className="s al-sheet">μ = q × r</div></div>
            <div className="pc-formula-card g"><div className="lbl">MO bond order</div><div className="s al-sheet">(Nb − Na) ÷ 2</div></div>
            <div className="pc-formula-card o"><div className="lbl">Repulsion</div><div className="s al-sheet">LP-LP &gt; LP-BP &gt; BP-BP</div></div>
            <div className="pc-formula-card c"><div className="lbl">Bonds</div><div className="s al-sheet">single 1σ · double σ+π · triple σ+2π</div></div>
            <div className="pc-formula-card g"><div className="lbl">Hybrids</div><div className="s al-sheet">sp 180° · sp² 120° · sp³ 109.5°</div></div>
            <div className="pc-formula-card o"><div className="lbl">Shapes</div><div className="s al-sheet">NH₃ 107° · H₂O 104.5°</div></div>
            <div className="pc-formula-card c"><div className="lbl">Magnetism</div><div className="s al-sheet">unpaired e⁻ → paramagnetic</div></div>
          </div>
          <Img file="bo-memory-sheet.webp" alt="One-minute revision sheet for chemical bonding" caption="Save or screenshot this for revision" />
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
            <p>Atoms bond because the bonded arrangement has lower energy. They give electrons (ionic), share them (covalent, with coordinate bonds as a special case) or pool them (metallic). Electron-pair repulsion sets the shape, orbital overlap and hybridisation describe how the bonds form, and molecular orbital theory explains bond order and magnetism.</p>
          </div>
          <div className="pc-teacher">
            <p>Teacher note: items marked “extra” go beyond the lesson notes, and the numbers inside the simulations are typical data-table values or simple models chosen to show the ideas. Hybridisation is a bonding model used to describe geometry; it is not a literal physical mixing process in an isolated atom. Follow the prescribed Tamil Nadu State Board textbook and current syllabus for the exact scope of examination coverage.</p>
          </div>
        </section>

        <div className="pc-cta-card">
          <div className="pc-cta-left">
            <div className="pc-cta-icon">🧠</div>
            <div>
              <h2 className="pc-cta-title">It's quiz time</h2>
              <p className="pc-cta-desc">Lock in what you've learned about chemical bonding and mark this lesson as complete.</p>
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
