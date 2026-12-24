import { useState, useEffect, useRef, Suspense, lazy } from "react";
import { ChevronDown, ChevronLeft, BookOpen, FileText, ListTree } from "lucide-react";
import "../styles/Classeleven.css";
import PageLoader from "../components/PageLoader";
import TutorChat from "../components/TutorChat";
import QuizPanel from "../components/QuizPanel";
import valencyLogo from "../assets/valency-logo.svg";
const OxidationReduction = lazy(() => import("../pages/OxidationReduction.jsx"));
const BeyondTheBond = lazy(() => import("../pages/BeyondTheBond.jsx"));
const MoleConcept = lazy(() => import("../pages/MoleConcept.jsx"));
const BeyondTheMole = lazy(() => import("../pages/BeyondTheMole.jsx"));
const EmpiricalMolecularFormula = lazy(() => import("../pages/EmpiricalMolecularFormula.jsx"));
const BeyondTheEmpirical = lazy(() => import("../pages/BeyondTheEmpirical.jsx"));
const QuantumMechanics = lazy(() => import("../pages/QuantumMechanics.jsx"));
const BeyondTheQuantum = lazy(() => import("../pages/BeyondTheQuantum.jsx"));
const PeriodicClassification = lazy(() => import("../pages/PeriodicClassification.jsx"));
const BeyondThePeriodicTable = lazy(() => import("../pages/BeyondThePeriodicTable.jsx"));
const HydrogenLesson = lazy(() => import("../pages/HydrogenLesson.jsx"));
const BeyondTheHydrogen = lazy(() => import("../pages/BeyondTheHydrogen.jsx"));
const AlkaliLesson = lazy(() => import("../pages/AlkaliLesson.jsx"));
const BeyondTheAlkali = lazy(() => import("../pages/BeyondTheAlkali.jsx"));
const GaseousLesson = lazy(() => import("../pages/GaseousLesson.jsx"));
const BeyondTheGaseous = lazy(() => import("../pages/BeyondTheGaseous.jsx"));
const BeyondTheThermo = lazy(() => import("../pages/BeyondTheThermo.jsx"));
const BeyondTheEquilibrium = lazy(() => import("../pages/BeyondTheEquilibrium.jsx"));
const BeyondTheSolutions = lazy(() => import("../pages/BeyondTheSolutions.jsx"));
const BeyondTheBonding = lazy(() => import("../pages/BeyondTheBonding.jsx"));
const BeyondTheOrganic = lazy(() => import("../pages/BeyondTheOrganic.jsx"));
const BeyondTheReactions = lazy(() => import("../pages/BeyondTheReactions.jsx"));
const BeyondTheHydrocarbons = lazy(() => import("../pages/BeyondTheHydrocarbons.jsx"));
const BeyondTheHaloalkanes = lazy(() => import("../pages/BeyondTheHaloalkanes.jsx"));
const OrganicChemistryLesson = lazy(() => import("../pages/OrganicChemistryLesson.jsx"));
const OrganicReactionsLesson = lazy(() => import("../pages/OrganicReactionsLesson.jsx"));
const HydrocarbonsLesson = lazy(() => import("../pages/HydrocarbonsLesson.jsx"));
const HaloalkanesLesson = lazy(() => import("../pages/HaloalkanesLesson.jsx"));
const EnvironmentalLesson = lazy(() => import("../pages/EnvironmentalLesson.jsx"));
const BeyondTheEnvironment = lazy(() => import("../pages/BeyondTheEnvironment.jsx"));
const ThermodynamicsLesson = lazy(() => import("../pages/ThermodynamicsLesson.jsx"));
const EquilibriumLesson = lazy(() => import("../pages/EquilibriumLesson.jsx"));
const SolutionsLesson = lazy(() => import("../pages/SolutionsLesson.jsx"));
const ChemicalBondingLesson = lazy(() => import("../pages/ChemicalBondingLesson.jsx"));
const BEYOND_IDS = ["1.1", "1.2", "1.3", "2.1", "3.1", "4.1", "5.1", "6.1", "7.1", "8.1", "9.1", "10.1", "11.1", "12.1", "13.1", "14.1", "15.1"];
// Lessons the chat tutor (the separate Valency AI service) has studied.
const TUTOR_LESSON_IDS = {
  "1.1": "redox", "1.2": "mole", "1.3": "empirical", "2.1": "quantum", "3.1": "periodic",
  "4.1": "hydrogen", "5.1": "sblock", "6.1": "gaseous", "7.1": "thermodynamics",
  "8.1": "equilibrium", "9.1": "solutions", "10.1": "bonding", "11.1": "organic",
  "12.1": "reactions", "13.1": "hydrocarbons", "14.1": "haloalkanes", "15.1": "environment",
};
const learningPath = [
  {
    id: 1,
    title: "Basic Concept of Chemical and Chemical Calculation",
    subtopics: [
      {
        id: "1.1",
        title: "Oxidation And Reduction",
      },
            {
        id: "1.2",
        title: "Mole Concept",
      },
            {
        id: "1.3",
        title: "Empirical and Molecular Formula",
      },
    ],
  },
  {
    id: 2,
    title: "Quantum Mechanics of an Atom",
    subtopics: [
      {
        id: "2.1",
        title: "Quantum Mechanics of an Atom",
      },
    ],
  },
  {
    id: 3,
    title: "Periodic Classification of Elements",
    subtopics: [
      {
        id: "3.1",
        title: "Periodic Classification of Elements",
      },
    ],
  },
  {
    id: 4,
    title: "Hydrogen",
    subtopics: [
      {
        id: "4.1",
        title: "Hydrogen",
      },
    ],
  },
  {
    id: 5,
    title: "Alkali and Alkaline Earth Metals",
    subtopics: [
      {
        id: "5.1",
        title: "Alkali and Alkaline Earth Metals",
      },
    ],
  },
    {
    id: 6,
    title: "Gaseous State",
    subtopics: [
      {
        id: "6.1",
        title: "Gaseous State",
      },
    ],
    },
    {
    id: 7,
    title: "Thermodynamics",
    subtopics: [
      {
        id: "7.1",
        title: "Thermodynamics",
      },
    ],
    },
    {
    id: 8,
    title: "Physical and Chemical Equilibrium",
    subtopics: [
      {
        id: "8.1",
        title: "Physical and Chemical Equilibrium",
      },
    ],
    },
    {
    id: 9,
    title: "Solutions",
    subtopics: [
      {
        id: "9.1",
        title: "Solutions",
      },
    ],
    },
    {
    id: 10,
    title: "Chemical Bonding",
    subtopics: [
      {
        id: "10.1",
        title: "Chemical Bonding",
      },
    ],
    },
    {
      id: 11,
      title: "Fundamentals of Organic Chemistry",
      subtopics: [
        {
          id: "11.1",
          title: "Fundamentals of Organic Chemistry",
        },
      ],
    },
    {
      id: 12,
      title: "Basic Concepts of Organic Reactions",
      subtopics: [
        {
          id: "12.1",
          title: "Basic Concepts of Organic Reactions",
        },
      ],
    },
    {
      id: 13,
      title: "Hydrocarbons",
      subtopics: [
        {
          id: "13.1",
          title: "Hydrocarbons",
        },
      ],
    },
    {
      id: 14,
      title: "Haloalkanes and Haloarenes",
      subtopics: [
        {
          id: "14.1",
          title: "Haloalkanes and Haloarenes",
        },
      ],
    },
    {
      id: 15,
      title: "Environmental Chemistry",
      subtopics: [
        {
          id: "15.1",
          title: "Environmental Chemistry",
        },
      ],
    },
];

export default function ClassEleven({ onBack, darkMode = true }) {
  // Which main topic is expanded in the sidebar
  const [openTopicId, setOpenTopicId] = useState(1);

  // Which subtopic is currently shown in the content panel
  const contentRef = useRef(null);
  const [activeSubtopic, setActiveSubtopic] = useState(
    learningPath[0].subtopics[0]
  );
  const [openView, setOpenView] = useState(null);

  useEffect(() => {

    function handlePopState(e) {

      const level = e.state && e.state.level;

      if (level === "lesson" || level === "quiz") {
        setOpenView("lesson");
      } else if (level === "beyond") {
        setOpenView("beyond");
      } else {
        setOpenView(null);
      }

    }

    window.addEventListener("popstate", handlePopState);

    return () => window.removeEventListener("popstate", handlePopState);

  }, []);

  const openLesson = () => {

    window.history.pushState({ app: true, level: "lesson" }, "", window.location.href);

    setOpenView("lesson");

  };

  const openBeyond = () => {

    window.history.pushState({ app: true, level: "beyond" }, "", window.location.href);

    setOpenView("beyond");

  };

  // Every view is wrapped the same way, so the chat stays open while moving between a lesson's pages.
  // Choosing another lesson starts a new chat.
  const tutorLesson = TUTOR_LESSON_IDS[activeSubtopic.id];
  const withTutor = (view) => (
    <>
      {view}
      <TutorChat
        key={activeSubtopic.id}
        lessonId={tutorLesson}
        lessonTitle={tutorLesson && activeSubtopic.title}
        darkMode={darkMode}
      />
    </>
  );

   if (openView === "lesson" && activeSubtopic.id === "1.1") {
    return withTutor(
      <Suspense fallback={<PageLoader />}>
        <OxidationReduction
          darkMode={darkMode}
          onBack={() => window.history.back()}
          onViewBeyond={openBeyond}
        />
      </Suspense>
    );
  }

   if (openView === "lesson" && activeSubtopic.id === "1.2") {
    return withTutor(
      <Suspense fallback={<PageLoader />}>
        <MoleConcept
          darkMode={darkMode}
          onBack={() => window.history.back()}
          onViewBeyond={openBeyond}
        />
      </Suspense>
    );
  }

   if (openView === "lesson" && activeSubtopic.id === "1.3") {
    return withTutor(
      <Suspense fallback={<PageLoader />}>
        <EmpiricalMolecularFormula
          darkMode={darkMode}
          onBack={() => window.history.back()}
          onViewBeyond={openBeyond}
        />
      </Suspense>
    );
  }

   if (openView === "lesson" && activeSubtopic.id === "2.1") {
    return withTutor(
      <Suspense fallback={<PageLoader />}>
        <QuantumMechanics
          darkMode={darkMode}
          onBack={() => window.history.back()}
          onViewBeyond={openBeyond}
        />
      </Suspense>
    );
  }

   if (openView === "lesson" && activeSubtopic.id === "3.1") {
    return withTutor(
      <Suspense fallback={<PageLoader />}>
        <PeriodicClassification
          darkMode={darkMode}
          onBack={() => window.history.back()}
          onViewBeyond={openBeyond}
        />
      </Suspense>
    );
  }

   if (openView === "lesson" && activeSubtopic.id === "4.1") {
    return withTutor(
      <Suspense fallback={<PageLoader />}>
        <HydrogenLesson
          darkMode={darkMode}
          onBack={() => window.history.back()}
          onViewBeyond={openBeyond}
        />
      </Suspense>
    );
  }

   if (openView === "lesson" && activeSubtopic.id === "5.1") {
    return withTutor(
      <Suspense fallback={<PageLoader />}>
        <AlkaliLesson
          darkMode={darkMode}
          onBack={() => window.history.back()}
          onViewBeyond={openBeyond}
        />
      </Suspense>
    );
  }

   if (openView === "lesson" && activeSubtopic.id === "6.1") {
    return withTutor(
      <Suspense fallback={<PageLoader />}>
        <GaseousLesson
          darkMode={darkMode}
          onBack={() => window.history.back()}
          onViewBeyond={openBeyond}
        />
      </Suspense>
    );
  }

   if (openView === "lesson" && activeSubtopic.id === "7.1") {
    return withTutor(
      <Suspense fallback={<PageLoader />}>
        <ThermodynamicsLesson
          darkMode={darkMode}
          onBack={() => window.history.back()}
          onViewBeyond={openBeyond}
        />
      </Suspense>
    );
  }

   if (openView === "lesson" && activeSubtopic.id === "8.1") {
    return withTutor(
      <Suspense fallback={<PageLoader />}>
        <EquilibriumLesson
          darkMode={darkMode}
          onBack={() => window.history.back()}
          onViewBeyond={openBeyond}
        />
      </Suspense>
    );
  }

   if (openView === "lesson" && activeSubtopic.id === "9.1") {
    return withTutor(
      <Suspense fallback={<PageLoader />}>
        <SolutionsLesson
          darkMode={darkMode}
          onBack={() => window.history.back()}
          onViewBeyond={openBeyond}
        />
      </Suspense>
    );
  }

   if (openView === "lesson" && activeSubtopic.id === "13.1") {
    return withTutor(
      <Suspense fallback={<PageLoader />}>
        <HydrocarbonsLesson
          darkMode={darkMode}
          onViewBeyond={openBeyond}
          onBack={() => window.history.back()}
        />
      </Suspense>
    );
  }
   if (openView === "lesson" && activeSubtopic.id === "15.1") {
    return withTutor(
      <Suspense fallback={<PageLoader />}>
        <EnvironmentalLesson
          darkMode={darkMode}
          onViewBeyond={openBeyond}
          onBack={() => window.history.back()}
        />
      </Suspense>
    );
  }
   if (openView === "lesson" && activeSubtopic.id === "14.1") {
    return withTutor(
      <Suspense fallback={<PageLoader />}>
        <HaloalkanesLesson
          darkMode={darkMode}
          onViewBeyond={openBeyond}
          onBack={() => window.history.back()}
        />
      </Suspense>
    );
  }

   if (openView === "lesson" && activeSubtopic.id === "12.1") {
    return withTutor(
      <Suspense fallback={<PageLoader />}>
        <OrganicReactionsLesson
          darkMode={darkMode}
          onBack={() => window.history.back()}
          onViewBeyond={openBeyond}
        />
      </Suspense>
    );
  }

   if (openView === "lesson" && activeSubtopic.id === "11.1") {
    return withTutor(
      <Suspense fallback={<PageLoader />}>
        <OrganicChemistryLesson
          darkMode={darkMode}
          onBack={() => window.history.back()}
          onViewBeyond={openBeyond}
        />
      </Suspense>
    );
  }

   if (openView === "lesson" && activeSubtopic.id === "10.1") {
    return withTutor(
      <Suspense fallback={<PageLoader />}>
        <ChemicalBondingLesson
          darkMode={darkMode}
          onBack={() => window.history.back()}
          onViewBeyond={openBeyond}
        />
      </Suspense>
    );
  }

   if (openView === "beyond" && activeSubtopic.id === "12.1") {
    return withTutor(
      <Suspense fallback={<PageLoader />}>
        <BeyondTheReactions darkMode={darkMode} onBack={() => window.history.back()} />
      </Suspense>
    );
  }
  if (openView === "beyond" && activeSubtopic.id === "15.1") {
    return withTutor(
      <Suspense fallback={<PageLoader />}>
        <BeyondTheEnvironment darkMode={darkMode} onBack={() => window.history.back()} />
      </Suspense>
    );
  }
  if (openView === "beyond" && activeSubtopic.id === "14.1") {
    return withTutor(
      <Suspense fallback={<PageLoader />}>
        <BeyondTheHaloalkanes darkMode={darkMode} onBack={() => window.history.back()} />
      </Suspense>
    );
  }
  if (openView === "beyond" && activeSubtopic.id === "13.1") {
    return withTutor(
      <Suspense fallback={<PageLoader />}>
        <BeyondTheHydrocarbons darkMode={darkMode} onBack={() => window.history.back()} />
      </Suspense>
    );
  }

   if (openView === "beyond" && activeSubtopic.id === "11.1") {
    return withTutor(
      <Suspense fallback={<PageLoader />}>
        <BeyondTheOrganic darkMode={darkMode} onBack={() => window.history.back()} />
      </Suspense>
    );
  }

   if (openView === "beyond" && activeSubtopic.id === "10.1") {
    return withTutor(
      <Suspense fallback={<PageLoader />}>
        <BeyondTheBonding darkMode={darkMode} onBack={() => window.history.back()} />
      </Suspense>
    );
  }

   if (openView === "beyond" && activeSubtopic.id === "9.1") {
    return withTutor(
      <Suspense fallback={<PageLoader />}>
        <BeyondTheSolutions darkMode={darkMode} onBack={() => window.history.back()} />
      </Suspense>
    );
  }

   if (openView === "beyond" && activeSubtopic.id === "8.1") {
    return withTutor(
      <Suspense fallback={<PageLoader />}>
        <BeyondTheEquilibrium darkMode={darkMode} onBack={() => window.history.back()} />
      </Suspense>
    );
  }

   if (openView === "beyond" && activeSubtopic.id === "1.1") {
    return withTutor(
      <Suspense fallback={<PageLoader />}>
        <BeyondTheBond darkMode={darkMode} onBack={() => window.history.back()} />
      </Suspense>
    );
  }

   if (openView === "beyond" && activeSubtopic.id === "1.2") {
    return withTutor(
      <Suspense fallback={<PageLoader />}>
        <BeyondTheMole darkMode={darkMode} onBack={() => window.history.back()} />
      </Suspense>
    );
  }

   if (openView === "beyond" && activeSubtopic.id === "2.1") {
    return withTutor(
      <Suspense fallback={<PageLoader />}>
        <BeyondTheQuantum darkMode={darkMode} onBack={() => window.history.back()} />
      </Suspense>
    );
  }

   if (openView === "beyond" && activeSubtopic.id === "3.1") {
    return withTutor(
      <Suspense fallback={<PageLoader />}>
        <BeyondThePeriodicTable darkMode={darkMode} onBack={() => window.history.back()} />
      </Suspense>
    );
  }

   if (openView === "beyond" && activeSubtopic.id === "4.1") {
    return withTutor(
      <Suspense fallback={<PageLoader />}>
        <BeyondTheHydrogen darkMode={darkMode} onBack={() => window.history.back()} />
      </Suspense>
    );
  }

   if (openView === "beyond" && activeSubtopic.id === "5.1") {
    return withTutor(
      <Suspense fallback={<PageLoader />}>
        <BeyondTheAlkali darkMode={darkMode} onBack={() => window.history.back()} />
      </Suspense>
    );
  }

   if (openView === "beyond" && activeSubtopic.id === "7.1") {
    return withTutor(
      <Suspense fallback={<PageLoader />}>
        <BeyondTheThermo darkMode={darkMode} onBack={() => window.history.back()} />
      </Suspense>
    );
  }

   if (openView === "beyond" && activeSubtopic.id === "6.1") {
    return withTutor(
      <Suspense fallback={<PageLoader />}>
        <BeyondTheGaseous darkMode={darkMode} onBack={() => window.history.back()} />
      </Suspense>
    );
  }

   if (openView === "beyond" && activeSubtopic.id === "1.3") {
    return withTutor(
      <Suspense fallback={<PageLoader />}>
        <BeyondTheEmpirical darkMode={darkMode} onBack={() => window.history.back()} />
      </Suspense>
    );
  }

  const toggleTopic = (id) => {
    setOpenTopicId(openTopicId === id ? null : id);
  };

  // On narrow screens the content sits below the whole chapter list, so bring it into view.
  const selectSubtopic = (sub) => {
    setActiveSubtopic(sub);
    if (window.matchMedia("(max-width: 900px)").matches) {
      contentRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return withTutor(
    <div className={darkMode ? "ce-root" : "ce-root light"}>
      {/* Topbar */}
      <div className="ce-topbar">
        <div className="ce-top-left">
          <div className="ce-logo-area">
            <img className="ce-logo-img" src={valencyLogo} alt="Valency" />
            <div>
              <div className="ce-logo-sub">LEARN • BOND • MASTER</div>
            </div>
          </div>
          <div className="ce-divider" />
          <div className="ce-page-title">
            <span className="ce-page-title-icon">🧪</span>
            <span>Class 11</span>
          </div>
        </div>
        <button className="ce-back-btn" onClick={onBack}>
          ← Back to Live Books
        </button>
      </div>

      {/* Body: sidebar + content */}
      <div className="ce-body">
        {/* Sidebar */}
        <aside className="ce-sidebar">
          <div className="ce-sidebar-header">
            <ListTree size={18} />
            <span>Learning Path</span>
          </div>

          <div className="ce-sidebar-list">
            {learningPath.map((topic) => (
              <div className="ce-topic-block" key={topic.id}>
                <button
                  className="ce-topic-header"
                  onClick={() => toggleTopic(topic.id)}
                >
                  <span className="ce-topic-number">{topic.id}</span>
                  <span className="ce-topic-title">{topic.title}</span>
                  <ChevronDown
                    size={16}
                    className={
                      openTopicId === topic.id
                        ? "ce-chevron ce-chevron--open"
                        : "ce-chevron"
                    }
                  />
                </button>

                {openTopicId === topic.id && (
                  <div className="ce-subtopic-list">
                    {topic.subtopics.map((sub) => (
                      <button
                        key={sub.id}
                        className={
                          activeSubtopic.id === sub.id
                            ? "ce-subtopic ce-subtopic--active"
                            : "ce-subtopic"
                        }
                        onClick={() => selectSubtopic(sub)}
                      >
                        <span className="ce-subtopic-number">{sub.id}</span>
                        <span>{sub.title}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </aside>

        {/* Content */}
        <main className="ce-content" ref={contentRef}>
          <div className="ce-content-breadcrumb">
            <span className="ce-content-circle">{activeSubtopic.id}</span>
            <button className="ce-crumb-link" onClick={onBack}>
              <ChevronLeft size={14} />
              Class 11 - Chemistry
            </button>
          </div>

          <h1 className="ce-content-title">{activeSubtopic.title}</h1>

          <div className="ce-content-divider" />

          <div className="ce-cards-row">
            <div className="ce-action-card ce-action-card--lesson"
            onClick={openLesson}
            >
              <div className="ce-action-title">Lesson</div>
              <div className="ce-action-icon-box">
                <BookOpen size={40} />
              </div>
            </div>

            {BEYOND_IDS.includes(activeSubtopic.id) && (
              <div className="ce-action-card ce-action-card--notes"
              onClick={openBeyond}
              >
                <div className="ce-action-title">Beyond the Bond</div>
                <div className="ce-action-icon-box">
                  <FileText size={40} />
                </div>
              </div>
            )}
          </div>

          {tutorLesson && (
            <QuizPanel key={`quiz-${activeSubtopic.id}`} lessonId={tutorLesson} lessonTitle={activeSubtopic.title} />
          )}
        </main>
      </div>
    </div>
  );
}