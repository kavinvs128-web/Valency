import { useState, useEffect, useCallback } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import "../styles/PeriodicClassification.css";
import "../styles/Organic.css";
import { QuizPage } from "../components/hydrogen/StudyWidgets.jsx";
import { OrgCtx } from "../components/organic/ctx.js";
import { Carbo, Stars, CheckQuiz, Tip } from "../components/organic/Primitives.jsx";
import "../styles/Hydrocarbons.css";
import "../styles/Haloalkanes.css";
import { STATIONS } from "../components/haloalkanes/stations/index.js";
import { fullQuizData } from "../data/haloalkanesData.js";

const STORE = "valency_org14_v1";
const RANKS = ["Spectator", "Atom Swapper", "Name Tagger", "Bond Reader", "Reagent Ranger", "Backside Attacker", "Carbocation Captain", "Product Predictor", "Grignard Builder", "Ring Defender", "Halogen Master"];
const KIND = { story: "Story", lab: "Lab", watch: "Watch", check: "Level check" };
const EMPTY = { xp: 0, awarded: {}, stars: {}, seen: {} };

function load() {
  try { return { ...EMPTY, ...(JSON.parse(localStorage.getItem(STORE)) || {}) }; } catch { return EMPTY; }
}

export default function HaloalkanesLesson({ onBack, onViewBeyond, darkMode = true }) {
  const [prog, setProg] = useState(load);
  const [view, setView] = useState({ mode: "map" });     // map | station | final
  const [showQuiz, setShowQuiz] = useState(false);
  const rootClass = `og-root hx${darkMode ? "" : " light"}`;

  useEffect(() => { try { localStorage.setItem(STORE, JSON.stringify(prog)); } catch { /* storage may be unavailable */ } }, [prog]);

  useEffect(() => {
    const onPop = (e) => setShowQuiz((e.state && e.state.level) === "quiz");
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const award = useCallback((key, xp) => {
    setProg((p) => (p.awarded[key] ? p : { ...p, xp: p.xp + xp, awarded: { ...p.awarded, [key]: true } }));
  }, []);
  const ctx = { award, done: prog.awarded };

  const doneCount = STATIONS.filter((s) => (prog.stars[s.id] ?? 0) > 0).length;
  const rank = RANKS[Math.min(doneCount, RANKS.length - 1)];
  const nextIdx = STATIONS.findIndex((s) => !(prog.stars[s.id] > 0));
  const totalStars = STATIONS.reduce((a, s) => a + (prog.stars[s.id] || 0), 0);

  const top = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const openStation = (idx, scene = 0) => { setView({ mode: "station", idx, scene }); markSeen(STATIONS[idx].scenes[scene]?.id); top(); };
  const markSeen = (sceneId) => { if (sceneId) setProg((p) => (p.seen[sceneId] ? p : { ...p, seen: { ...p.seen, [sceneId]: true } })); };
  const goScene = (idx, scene) => { setView({ mode: "station", idx, scene }); markSeen(STATIONS[idx].scenes[scene]?.id); top(); };
  const saveStars = (stId, score, total) => {
    const stars = score === total ? 3 : score >= total - 1 ? 2 : score >= 1 ? 1 : 0;
    setProg((p) => ((p.stars[stId] ?? 0) >= stars ? p : { ...p, stars: { ...p.stars, [stId]: stars } }));
  };
  const reset = () => { setProg(EMPTY); setView({ mode: "map" }); };

  const startQuiz = () => {
    window.history.pushState({ app: true, level: "quiz" }, "", window.location.href);
    setShowQuiz(true);
  };

  if (showQuiz) {
    return (
      <QuizPage
        darkMode={darkMode}
        onBack={() => window.history.back()}
        questions={fullQuizData}
        title="Haloalkanes and Haloarenes"
        icon="🧪"
        rootClass="og-root hx"
        passMsg="You passed. You can classify and name halides, tell SN1 from SN2 and predict the products."
        failMsg="Not quite. Replay the SN2 movie, the SN1 steps and the product decider, then try again."
      />
    );
  }

  return (
    <OrgCtx.Provider value={ctx}>
      <div className={rootClass}>
        <div className="og-top">
          <button className="og-back" onClick={view.mode === "map" ? onBack : () => { setView({ mode: "map" }); top(); }}>
            <ArrowLeft size={18} /> {view.mode === "map" ? "Back to Class 11" : "Mission map"}
          </button>
          <div className="og-top-title"><span className="dot" /><span className="tx">Haloalkanes and Haloarenes</span></div>
          <div className="og-top-sp" />
          <div className="og-xp" title="Experience points">
            <span className="og-xp-bolt">⚡</span>{prog.xp}<small>XP</small>
          </div>
        </div>

        <div className="og-wrap">
          {view.mode === "map" && (
            <MapView prog={prog} rank={rank} doneCount={doneCount} totalStars={totalStars} nextIdx={nextIdx}
              onOpen={openStation} onFinal={() => { setView({ mode: "final" }); top(); }} onReset={reset} />
          )}
          {view.mode === "station" && (
            <StationView key={view.idx} st={STATIONS[view.idx]} idx={view.idx} scene={view.scene} prog={prog}
              go={goScene} onMap={() => { setView({ mode: "map" }); top(); }} onNext={() => openStation(view.idx + 1)}
              onStars={(score, total) => saveStars(STATIONS[view.idx].id, score, total)} hasNext={view.idx + 1 < STATIONS.length} />
          )}
          {view.mode === "final" && (
            <FinalRoom prog={prog} totalStars={totalStars} doneCount={doneCount} onQuiz={startQuiz} onBeyond={onViewBeyond} onMap={() => { setView({ mode: "map" }); top(); }} />
          )}
        </div>
      </div>
    </OrgCtx.Provider>
  );
}

/* ------------------------------------------------------------------ map ---- */
function MapView({ prog, rank, doneCount, totalStars, nextIdx, onOpen, onFinal, onReset }) {
  const pct = Math.round((doneCount / STATIONS.length) * 100);
  return (
    <>
      <section className="og-hero">
        <div>
          <div className="og-hero-eyebrow">Class 11 · Unit 14 · Haloalkanes and Haloarenes</div>
          <h1>Swap one hydrogen<br />and you get a <em>whole new chemistry</em>.</h1>
          <p className="lead">Put a halogen on a carbon chain and that carbon becomes a <b>target</b>. From this one polar bond come solvents, medicines, refrigerants and some of the biggest environmental problems. Learn who attacks, who leaves and in what order, and the whole unit falls into place.</p>
          <div className="og-promises">
            <span className="og-promise"><b>{STATIONS.length}</b> stations</span>
            <span className="og-promise"><b>Drive</b> an SN2 attack</span>
            <span className="og-promise"><b>Build</b> with Grignard</span>
            <span className="og-promise"><b>Save</b> the ozone layer</span>
          </div>
          <div className="hx-atoms" aria-hidden="true">{["F", "Cl", "Br", "I"].map((x) => <span key={x} className={`hx-atom ${x}`}>{x}</span>)}</div>
          <div className="og-tip" style={{ marginTop: 26 }}>
            <Carbo size={70} />
            <div className="og-tip-bubble">Hi, I am <b>Carbo</b>. Today a halogen has taken one of my four hands, and it pulls hard on our shared electrons. Come and see what happens next. Begin at station 1.</div>
          </div>
        </div>
        <div className="og-hero-card">
          <h3>Your progress</h3>
          <div className="og-rank">{rank}</div>
          <div className="og-bar"><div style={{ width: `${pct}%` }} /></div>
          <div className="row"><span>{doneCount} of {STATIONS.length} badges</span><span>★ {totalStars} / {STATIONS.length * 3}</span></div>
          <div className="og-hero-actions">
            <button className="og-btn" onClick={() => onOpen(nextIdx < 0 ? 0 : nextIdx)}>{doneCount === 0 ? "Start station 1" : nextIdx < 0 ? "Replay a station" : `Continue: station ${nextIdx + 1}`} <ArrowRight size={18} /></button>
            {doneCount > 0 && <button className="og-btn ghost small" onClick={onReset}>Start over</button>}
          </div>
        </div>
      </section>

      <div className="og-road">
        {STATIONS.map((s, i) => {
          const stars = prog.stars[s.id] || 0;
          const seen = s.scenes.filter((sc) => prog.seen[sc.id]).length;
          const cls = `og-stn${stars > 0 ? " done" : ""}`;
          return (
            <div key={s.id} className={cls} style={{ "--c": s.color }}>
              <button className={`og-stn-btn${i === nextIdx ? " next" : ""}`} onClick={() => onOpen(i)}>
                <span className="og-stn-num">{s.emoji}</span>
                <div className="og-stn-k">Station {s.n}</div>
                <h3>{s.title}</h3>
                <p>{s.hook}</p>
                <div className="og-stn-foot">
                  <span>{s.scenes.length + 1} steps · {seen > 0 && stars === 0 ? `${seen} visited` : stars > 0 ? "badge earned" : "not started"}</span>
                  <Stars n={stars} />
                </div>
              </button>
            </div>
          );
        })}
        <div className="og-stn og-boss" style={{ "--c": "var(--amber)" }}>
          <button className="og-stn-btn" onClick={onFinal}>
            <span className="big">🏆</span>
            <div className="og-stn-k">Final room</div>
            <h3>The Boss Quiz</h3>
            <p>15 board-style questions and your next steps.</p>
          </button>
        </div>
      </div>
    </>
  );
}

/* -------------------------------------------------------------- station ---- */
function StationView({ st, idx, scene, prog, go, onMap, onNext, onStars, hasNext }) {
  const last = st.scenes.length;                       // the check is the last step
  const isCheck = scene === last;
  const cur = isCheck ? null : st.scenes[scene];
  const kind = isCheck ? "check" : cur.kind;
  const stars = prog.stars[st.id] || 0;
  return (
    <div style={{ "--c": st.color }}>
      <div className="og-stage-head">
        <div className="og-stage-title">
          <span className="ico">{st.emoji}</span>
          <div><small>Station {st.n}</small><h2>{st.title}</h2></div>
        </div>
        <div className="og-pips">
          {[...st.scenes.map((s) => s.id), "chk"].map((id, k) => (
            <button key={id} aria-label={`Step ${k + 1}`} className={`og-pip${k === scene ? " cur" : prog.seen[id] || (id === "chk" && stars > 0) ? " seen" : ""}`} onClick={() => go(idx, k)} />
          ))}
        </div>
      </div>

      <article className="og-scene" key={isCheck ? "chk" : cur.id}>
        <span className="og-scene-tag">{KIND[kind]} · {scene + 1}/{last + 1}</span>
        {isCheck ? (
          <>
            <h2>Level check: earn your badge</h2>
            <p>Three quick questions on this station. Three correct answers earn all three stars.</p>
            <CheckQuiz questions={st.checks} stationId={st.id} onDone={(score) => onStars(score, st.checks.length)} />
            {stars > 0 && (
              <div className="og-row" style={{ marginTop: 22, justifyContent: "center" }}>
                <span className="og-chip lime">Badge earned</span><Stars n={stars} />
              </div>
            )}
          </>
        ) : (
          <>
            <h2>{cur.title}</h2>
            {cur.body()}
          </>
        )}
      </article>

      <div className="og-nav">
        <button className="og-btn ghost" disabled={scene === 0} onClick={() => go(idx, scene - 1)}><ArrowLeft size={18} /> Back</button>
        <span className="mid">{isCheck ? "Last step" : `${scene + 1} of ${last + 1}`}</span>
        {!isCheck ? (
          <button className="og-btn" onClick={() => go(idx, scene + 1)}>{scene + 1 === last ? "Level check" : "Next"} <ArrowRight size={18} /></button>
        ) : stars > 0 && hasNext ? (
          <button className="og-btn" onClick={onNext}>Next station <ArrowRight size={18} /></button>
        ) : (
          <button className="og-btn" onClick={onMap}>Mission map <ArrowRight size={18} /></button>
        )}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- final ---- */
function FinalRoom({ prog, totalStars, doneCount, onQuiz, onBeyond, onMap }) {
  const all = doneCount === STATIONS.length;
  return (
    <div className="og-scene" style={{ "--c": "var(--amber)" }}>
      <span className="og-scene-tag">Final room</span>
      <h2>The Boss Quiz</h2>
      <p>You have earned <b>{totalStars}</b> of {STATIONS.length * 3} stars and <b>{prog.xp} XP</b>. {all ? "Every station is done. You are ready." : "You can start the quiz now, or finish the remaining stations first for more practice."}</p>
      <div className="og-grid2" style={{ margin: "20px 0" }}>
        <div className="og-card"><h3 style={{ marginBottom: 8 }}>⚡ 15 board-style questions</h3><p style={{ color: "var(--mut)" }}>Classification, the C–X bond, mechanisms, Grignard, haloarenes and the environment. You have 6 minutes.</p><button className="og-btn" onClick={onQuiz}>Start the quiz <ArrowRight size={18} /></button></div>
        {onBeyond && <div className="og-card"><h3 style={{ marginBottom: 8 }}>🚀 Beyond the Bond</h3><p style={{ color: "var(--mut)" }}>See which courses, exams and careers grow out of halogen chemistry.</p><button className="og-btn ghost" onClick={onBeyond}>Explore careers <ArrowRight size={18} /></button></div>}
      </div>
      <Tip>Whatever happens in the quiz, you can always replay any station. Predicting products is a skill, and skills grow with practice.</Tip>
      <div className="og-row" style={{ marginTop: 18 }}><button className="og-btn ghost" onClick={onMap}><ArrowLeft size={18} /> Mission map</button></div>
    </div>
  );
}
