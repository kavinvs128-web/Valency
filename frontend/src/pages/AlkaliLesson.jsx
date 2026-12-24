import { useState, useEffect, useCallback } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import "../styles/PeriodicClassification.css";
import "../styles/Hydrogen.css";
import "../styles/Alkali.css";
import {
  sideNavItems, objectives, keyTerms, g1Facts, g2Facts, anomalies, compareRows, trendRows, K_COMPOUNDS, MG_COMPOUNDS,
  everyday, industrial, higherEd, globalOps, skills, thinkQs, examTips, chain, midQuizData, fullQuizData, tfItems, flashcards,
} from "../data/alkaliData.js";
import { VideoBlock, Figure, SectionHead, RevealList, SafetyNote } from "../components/hydrogen/shared.jsx";
import { MiniQuiz, TrueFalse, Flashcards, QuizPage } from "../components/hydrogen/StudyWidgets.jsx";
import { HeroShells, SBlockTable, ElectronStripper, TrendExplorer, AnomalyCards } from "../components/alkali/ElementWidgets.jsx";
import { FlameLab, FlameGame, WaterTank, MineralExplorer, ElectrolysisCell } from "../components/alkali/ReactionWidgets.jsx";
import {
  SodiumShelf, BakingSoda, CompoundCards, LimeCycle, PlasterSet, SulphateUses, CalciumTable, NameMatch, BioMap, ChartBuilder,
} from "../components/alkali/CompoundWidgets.jsx";

const Img = (props) => <Figure folder="alkali" {...props} />;

function HigherEdMap() {
  return (
    <div className="pc-mm-wrap">
      <div className="pc-mm-hub-row"><div className="pc-mm-hub">s-Block</div></div>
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

export default function AlkaliLesson({ onBack, onViewBeyond, darkMode = true }) {
  const [activeNav, setActiveNav] = useState("al-hero");
  const [progress, setProgress] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);
  const rootClass = darkMode ? "pc-root al-root" : "pc-root al-root light";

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
      { threshold: 0.05, rootMargin: "0px 0px -40px 0px" }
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
        title="s-Block Metals"
        icon="🔥"
        rootClass="al-root"
        passMsg="You passed — configurations, flame colours, compounds and biological roles are in good shape."
        failMsg="Not quite — revisit the flame colours, the common names of the compounds and the trends, then try again."
      />
    );
  }

  return (
    <div className={rootClass}>
      <div className="pc-topbar">
        <div className="pc-top-left">
          <button className="pc-back-btn" onClick={onBack}><ArrowLeft size={16} /> Back to Class 11</button>
        </div>
        <div className="pc-page-pill"><span>🔥</span><span>s-Block Metals</span></div>
      </div>

      <div className="pc-progress-rail"><div className="pc-progress-fill" style={{ width: `${progress}%` }} /></div>

      <nav className="pc-side-nav">
        {sideNavItems.map((item) => (
          <button key={item.id} data-label={item.label} aria-label={item.label} className={activeNav === item.id ? "pc-active" : ""} onClick={() => jumpTo(item.id)} />
        ))}
      </nav>

      {/* Hero */}
      <header className="pc-hero al-hero" id="al-hero">
        <div className="al-embers" aria-hidden="true">
          {Array.from({ length: 22 }, (_, i) => (
            <i key={i} style={{ left: `${(i * 47) % 100}%`, animationDelay: `${(i % 11) * 0.7}s`, animationDuration: `${7 + (i % 5)}s`, "--c": ["#ef2f4f", "#ffc21a", "#c4a1f5", "#86d93c", "#22d3ee"][i % 5] }} />
          ))}
        </div>
        <div className="pc-hero-inner">
          <div className="pc-hero-text">
            <div className="pc-hero-eyebrow">Class 11 Chemistry <span className="pc-crumb">›</span> Unit 5</div>
            <h1 className="pc-hero-title"><span className="o">Alkali</span> <span className="c">and Alkaline Earth Metals</span></h1>
            <p className="pc-hero-sub">
              Metals that give fireworks their colours, make bread rise, build your bones and sit at the heart of every green leaf.
              All because they are so ready to give away one or two electrons.
            </p>
            <div className="pc-chip-row">
              <div className="pc-chip o">Group 1 · ns¹ <span className="full">— alkali metals</span></div>
              <div className="pc-chip c">Group 2 · ns² <span className="full">— alkaline earth metals</span></div>
            </div>
          </div>
          <HeroShells />
        </div>
      </header>

      <div className="pc-lesson-wrap">
        <section className="pc-section pc-reveal" id="al-sec-obj">
          <SectionHead num="1" tag="Your mission" title="Learning outcomes" />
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

        <section className="pc-section pc-reveal" id="al-sec-intro">
          <SectionHead num="2" tag="Meet the block" title="What are s-block elements?" />
          <div className="pc-callout">
            <div className="pc-callout-label">Definition</div>
            <p>Elements in which the last electron enters an s-subshell are called s-block elements. They mainly include Group 1 and Group 2.</p>
          </div>
          <SBlockTable />
          <div className="pc-callout purple">
            <div className="pc-callout-label">Easy memory method</div>
            <p>Group 1 loses one electron; Group 2 loses two electrons. One outer electron versus two outer electrons.</p>
          </div>
          <h3>Watch them lose electrons</h3>
          <p>These elements are electropositive: they form cations by losing their outer electrons. Try it yourself.</p>
          <ElectronStripper />
          <Img file="alkali-sblock.webp" alt="Periodic table with Groups 1 and 2 highlighted" caption="The s-block: Groups 1 and 2" />
          <VideoBlock title="Meet the s-Block Metals" desc="One electron or two — why these metals are so eager to give them away." file="alkali/Meet the s-Block Metals.mp4" />
        </section>

        <section className="pc-section pc-reveal" id="al-sec-g1">
          <SectionHead num="3" tag="Group 1" title="Alkali metals" />
          <p>Lithium, sodium, potassium, rubidium, caesium and francium are soft, reactive metals.</p>
          <ul className="hy-list">{g1Facts.map((f) => <li key={f}>{f}</li>)}</ul>
          <Img file="alkali-group1.webp" alt="The alkali metals from lithium to caesium" caption="Alkali metals" />
          <h3>Flame-test lab</h3>
          <FlameLab />
          <h3>Flame detective</h3>
          <FlameGame />
          <Img file="alkali-flame-colours.webp" alt="Flame colours of the alkali metals" caption="Flame colours at a glance" />
          <VideoBlock title="Flame Colours and Water Reactions" desc="Crimson, golden, lilac — and what happens when these metals meet water." file="alkali/Flame Colours and Water Reactions.mp4" />
        </section>

        <section className="pc-section pc-reveal" id="al-sec-g2">
          <SectionHead num="4" tag="Group 2" title="Alkaline earth metals" />
          <p>Beryllium, magnesium, calcium, strontium, barium and radium.</p>
          <ul className="hy-list">{g2Facts.map((f) => <li key={f}>{f}</li>)}</ul>
          <Img file="alkali-group2.webp" alt="The alkaline earth metals from beryllium to barium" caption="Alkaline earth metals" />
          <h3>Drop it in water</h3>
          <p>Compare both groups. Watch the bubbles and the vigour meter.</p>
          <WaterTank />
          <SafetyNote>Sodium and potassium react violently with water and may ignite the hydrogen. Never try this outside an approved demonstration by trained staff.</SafetyNote>
          <Img file="alkali-water-reaction.webp" alt="How reaction with water changes down Groups 1 and 2" caption="Reaction with water, side by side" />
          <h3>The odd ones out</h3>
          <AnomalyCards items={anomalies} />
        </section>

        <section className="pc-section pc-reveal" id="al-sec-compare">
          <SectionHead num="5" tag="Head to head" title="Group 1 vs Group 2" />
          <div className="pc-table-wrap">
            <table className="pc-table">
              <thead><tr><th>Property</th><th>Group 1</th><th>Group 2</th></tr></thead>
              <tbody>{compareRows.map(([p, a, b]) => <tr key={p}><td className="hl">{p}</td><td>{a}</td><td>{b}</td></tr>)}</tbody>
            </table>
          </div>
        </section>

        <section className="pc-section pc-reveal" id="al-sec-trends">
          <SectionHead num="6" tag="Going down" title="Periodic trends in Groups 1 and 2" />
          <p>Choose a group and a property, and watch the bars grow.</p>
          <TrendExplorer />
          <div className="pc-table-wrap">
            <table className="pc-table">
              <thead><tr><th>Property</th><th>Down the group</th><th>Reason</th></tr></thead>
              <tbody>{trendRows.map(([p, d, r]) => <tr key={p}><td className="hl">{p}</td><td className="hl2">{d}</td><td>{r}</td></tr>)}</tbody>
            </table>
          </div>
          <div className="pc-callout">
            <div className="pc-callout-label">Memory aid</div>
            <p>Down Groups 1 and 2, size and metallic character increase, while ionisation enthalpy generally decreases.</p>
          </div>
          <Img file="alkali-trends.webp" alt="Trend arrows down Groups 1 and 2" caption="Trends down the group" />
        </section>

        <section className="pc-section pc-reveal" id="al-sec-occur">
          <SectionHead num="7" tag="Where they hide" title="Occurrence and extraction" />
          <p>These metals are too reactive to be found free in nature. They occur as salts and minerals.</p>
          <MineralExplorer />
          <Img file="alkali-minerals.webp" alt="Rock salt, limestone, gypsum and dolomite" caption="Minerals of the s-block" />
          <h3>Getting them out with electricity</h3>
          <p>Highly reactive metals such as sodium are extracted by electrolysis of molten salts, with strict control of moisture, temperature and electrical conditions.</p>
          <ElectrolysisCell />
          <Img file="alkali-chlor-alkali.webp" alt="Electrolysis of molten sodium chloride and of brine" caption="Two electrolysis processes" />
        </section>

        <section className="pc-section pc-reveal" id="al-sec-na">
          <SectionHead num="8" tag="Four white powders" title="Important compounds of sodium" />
          <p>Tap a jar to see what is inside and where it is used.</p>
          <SodiumShelf />
          <h3>Why does baking soda make things rise?</h3>
          <BakingSoda />
          <Img file="alkali-sodium-compounds.webp" alt="Common salt, caustic soda, washing soda and baking soda with their uses" caption="Sodium compounds around you" />
          <VideoBlock title="Compounds Around You" desc="Salt, baking soda, fertiliser, chalk and plaster — the s-block in daily life." file="alkali/Compounds Around You.mp4" />
        </section>

        <section className="pc-section pc-reveal" id="al-sec-kmg">
          <SectionHead num="9" tag="Farms and furnaces" title="Compounds of potassium and magnesium" />
          <h3>Potassium</h3>
          <CompoundCards items={K_COMPOUNDS} tone="#c4a1f5" />
          <div className="pc-callout purple">
            <div className="pc-callout-label">NPK</div>
            <p>Potassium is an essential plant nutrient — it is the K in NPK fertilisers.</p>
          </div>
          <h3>Magnesium</h3>
          <CompoundCards items={MG_COMPOUNDS} tone="#4ade80" />
          <Img file="alkali-potassium-magnesium.webp" alt="Potash fertiliser, batteries, furnace lining and Epsom salt" caption="Potassium and magnesium at work" />
        </section>

        <section className="pc-section pc-reveal" id="al-sec-ca">
          <SectionHead num="10" tag="Builders' chemistry" title="Important compounds of calcium" />
          <CalciumTable />
          <h3>The lime cycle</h3>
          <LimeCycle />
          <h3>How plaster sets</h3>
          <PlasterSet />
          <h3>Uses of gypsum and plaster of Paris</h3>
          <SulphateUses />
          <h3>Name it!</h3>
          <NameMatch />
          <Img file="alkali-lime-cycle.webp" alt="Limestone, quicklime and slaked lime cycle" caption="The lime cycle" />
          <Img file="alkali-calcium-compounds.webp" alt="Chalk, cement, plaster cast and whitewash" caption="Calcium compounds in construction and medicine" />
        </section>

        <section className="pc-section pc-reveal" id="al-sec-bio">
          <SectionHead num="11" tag="Inside you and inside leaves" title="Biological importance" />
          <p>Tap an ion to see where it works.</p>
          <BioMap />
          <Img file="alkali-biology.webp" alt="Sodium, potassium, magnesium and calcium ions in the body and in a leaf" caption="Ions of life" />
          <VideoBlock title="Ions That Keep You Alive" desc="Nerves, muscles, bones and chlorophyll — four ions that life cannot do without." file="alkali/Ions That Keep You Alive.mp4" />
        </section>

        <section className="pc-section pc-reveal" id="al-sec-daily">
          <SectionHead num="12" tag="It's everywhere" title="Everyday and industrial applications" />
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
          <Img file="alkali-everyday.webp" alt="s-block compounds in the home" caption="s-Block chemistry at home" />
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

        <section className="pc-section pc-reveal" id="al-sec-higher">
          <SectionHead num="13" tag="Looking ahead" title="Connections with higher education" />
          <HigherEdMap />
        </section>

        <section className="pc-section pc-reveal" id="al-sec-global">
          <SectionHead num="14" tag="The bigger picture" title="Global opportunities and career connections" />
          <p>This topic provides a foundation for further study and careers in chemistry, materials, agriculture, manufacturing and environmental technology.</p>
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
                <p>See the full roadmap after Class 12 — courses, entrance exams, jobs in India and abroad, industries and skills linked to the s-block metals. Every figure carries a verification tag.</p>
                <button className="pc-btn" onClick={onViewBeyond}>Explore careers <ArrowRight size={18} /></button>
              </div>
            </div>
          )}
        </section>

        <section className="pc-section pc-reveal" id="al-sec-activity">
          <SectionHead num="15" tag="Try it" title="Student activity" />
          <p>Build a comparison chart of Groups 1 and 2.</p>
          <ChartBuilder />
        </section>

        <section className="pc-section pc-reveal" id="al-sec-think">
          <SectionHead num="16" tag="Your turn" title="Think and answer" />
          <p>Answer each one in your notebook first — then reveal the answer.</p>
          <RevealList items={thinkQs} />
        </section>

        <section className="pc-section pc-reveal" id="al-sec-quiz">
          <SectionHead num="17" tag="Check yourself" title="Quick quiz" />
          <p>Five quick questions. No pressure — you can retry.</p>
          <MiniQuiz data={midQuizData} />
        </section>

        <section className="pc-section pc-reveal" id="al-sec-check">
          <SectionHead num="18" tag="Self-evaluation" title="True or false, then a rapid revision round" />
          <p>Mark each statement True or False.</p>
          <TrueFalse items={tfItems} />
          <h3>Rapid revision round — one-word answers</h3>
          <p>Say the answer out loud, then flip the card.</p>
          <Flashcards cards={flashcards} />
        </section>

        <section className="pc-section pc-reveal" id="al-sec-memory">
          <SectionHead num="19" tag="Revise in a minute" title="Exam tips and one-minute memory sheet" />
          <div className="pc-formula-grid">
            <div className="pc-formula-card o"><div className="lbl">Group 1</div><div className="f">ns¹ · M⁺</div></div>
            <div className="pc-formula-card c"><div className="lbl">Group 2</div><div className="f">ns² · M²⁺</div></div>
            <div className="pc-formula-card g"><div className="lbl">With water (Group 1)</div><div className="s al-sheet">2M + 2H₂O → 2MOH + H₂↑</div></div>
            <div className="pc-formula-card o"><div className="lbl">Flames</div><div className="s al-sheet">Li crimson · Na golden · K lilac · Rb red-violet · Cs blue-violet</div></div>
            <div className="pc-formula-card c"><div className="lbl">Sodium</div><div className="s al-sheet">NaOH caustic soda · Na₂CO₃·10H₂O washing soda · NaHCO₃ baking soda</div></div>
            <div className="pc-formula-card g"><div className="lbl">Calcium</div><div className="s al-sheet">CaO quicklime · Ca(OH)₂ slaked lime · CaSO₄·½H₂O plaster of Paris</div></div>
            <div className="pc-formula-card"><div className="lbl">Life</div><div className="s al-sheet">Na⁺, K⁺ nerves · Mg²⁺ chlorophyll · Ca²⁺ bones</div></div>
          </div>
          <Img file="alkali-memory-sheet.webp" alt="One-minute revision sheet for s-block metals" caption="Save or screenshot this for revision" />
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
            <p>Alkali and alkaline earth metals are important s-block elements. Their electronic configurations explain their oxidation states and reactivity, and their compounds are essential in agriculture, medicine, glass, detergents, construction, water treatment and modern materials.</p>
          </div>
          <div className="pc-teacher">
            <p>Teacher note: items marked “extra” are standard textbook facts beyond the lesson notes. Cross-check the subtopic sequence, equations and depth with the current prescribed Samacheer Kalvi textbook.</p>
          </div>
        </section>

        <div className="pc-cta-card">
          <div className="pc-cta-left">
            <div className="pc-cta-icon">🧠</div>
            <div>
              <h2 className="pc-cta-title">It's quiz time</h2>
              <p className="pc-cta-desc">Lock in what you've learned about the s-block metals and mark this lesson as complete.</p>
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
