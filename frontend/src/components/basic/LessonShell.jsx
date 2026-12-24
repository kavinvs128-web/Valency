import { useState, useEffect, useCallback } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import "../../styles/PeriodicClassification.css";
import "../../styles/Hydrogen.css";
import "../../styles/Basic.css";
import { QuizPage } from "../hydrogen/StudyWidgets.jsx";

// Everything the three "Basic Concepts" lessons share: top bar with mission meter,
// scroll progress, side dots, fade-in sections, quiz card and the full-page quiz.
export default function LessonShell({
  rootClass, darkMode, onBack, icon, title, navItems, missions, quiz, hero, children,
}) {
  const [activeNav, setActiveNav] = useState(navItems[0].id);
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
    let active = navItems[0].id;
    for (const item of navItems) {
      const el = document.getElementById(item.id);
      if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) active = item.id;
    }
    setActiveNav(active);
  }, [navItems]);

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

  const root = `bc-root ${rootClass}`;

  if (showQuiz) {
    return (
      <QuizPage
        darkMode={darkMode}
        onBack={() => window.history.back()}
        questions={quiz.questions}
        title={title}
        icon={icon}
        rootClass={root}
        minutes={5}
        passMsg={quiz.passMsg}
        failMsg={quiz.failMsg}
      />
    );
  }

  return (
    <div className={darkMode ? `pc-root ${root}` : `pc-root ${root} light`}>
      <div className="pc-topbar">
        <div className="pc-top-left">
          <button className="pc-back-btn" onClick={onBack}><ArrowLeft size={16} /> Back to Class 11</button>
        </div>
        <div className="pc-page-pill"><span>{icon}</span><span>{title}</span></div>
        <div className="bc-score" title="Complete the activities to fill the meter">
          <span>Missions</span>
          <div className="bc-meter"><i style={{ width: `${(missions.count / missions.total) * 100}%` }} /></div>
          <b>{missions.count}/{missions.total}</b>
        </div>
      </div>

      <div className="pc-progress-rail"><div className="pc-progress-fill" style={{ width: `${progress}%` }} /></div>

      <nav className="pc-side-nav">
        {navItems.map((item) => (
          <button key={item.id} data-label={item.label} aria-label={item.label} className={activeNav === item.id ? "pc-active" : ""} onClick={() => jumpTo(item.id)} />
        ))}
      </nav>

      {hero}

      <div className="pc-lesson-wrap">
        {children}

        <div className="pc-cta-card">
          <div className="pc-cta-left">
            <div className="pc-cta-icon">🧠</div>
            <div>
              <h2 className="pc-cta-title">It&apos;s quiz time</h2>
              <p className="pc-cta-desc">{quiz.intro} You have completed {missions.count} of {missions.total} missions.</p>
              <div className="pc-cta-meta">
                <span>✅ Get 60% or more to pass</span>
                <span>🕐 ~5 minutes</span>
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
