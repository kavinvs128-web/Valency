import { useRef, useState } from "react";
import { CheckCircle2, ListChecks, Loader2, XCircle } from "lucide-react";
import { makeQuiz } from "../services/tutor";
import { addAttempt } from "../services/attempts";
import "../styles/AiExplain.css";
import "../styles/QuizPanel.css";

const LETTERS = ["A", "B", "C", "D"];
const MAX_AVOID = 30;

// A practice quiz written by the AI from one lesson. Results are saved to the Reaction Log.
export default function QuizPanel({ lessonId, lessonTitle }) {
  const [questions, setQuestions] = useState([]);
  const [picked, setPicked] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(""); // "", "saving", "saved" or "failed"
  const asked = useRef([]); // earlier questions, so the next quiz is different

  async function newQuiz() {
    if (loading) return;
    setLoading(true);
    setError("");

    try {
      const quiz = await makeQuiz(lessonId, asked.current);
      asked.current = [...asked.current, ...quiz.questions.map((q) => q.question.slice(0, 300))].slice(-MAX_AVOID);
      setQuestions(quiz.questions);
      setPicked({});
      setSubmitted(false);
      setSaved("");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const score = questions.filter((q, i) => picked[i] === q.answer).length;
  const answered = Object.keys(picked).length;

  async function save() {
    setSaved("saving");
    try {
      await addAttempt({
        assessment: `AI Quiz — ${lessonTitle}`,
        score: `${score}/${questions.length}`,
        scorePct: Math.round((score / questions.length) * 100),
        breakdown: questions.map((q, i) => ({
          question: q.question,
          chosen: q.options[picked[i]],
          correctAnswer: q.options[q.answer],
          correct: picked[i] === q.answer,
        })),
      });
      setSaved("saved");
    } catch {
      setSaved("failed");
    }
  }

  function submit() {
    setSubmitted(true);
    save();
  }

  return (
    <section className="ai-panel">
      <div className="ai-head">
        <span className="ai-head-icon"><ListChecks size={20} /></span>
        <div>
          <div className="ai-title">Practice quiz</div>
          <div className="ai-sub">Five new questions written by AI from this lesson. AI can make mistakes.</div>
        </div>
      </div>

      <button className="ai-btn" type="button" onClick={newQuiz} disabled={loading}>
        {loading
          ? <><Loader2 size={16} className="ai-spin" /> Writing questions…</>
          : <><ListChecks size={16} /> {questions.length ? "New quiz" : "Make a quiz"}</>}
      </button>

      {error && <div className="ai-error" role="alert">{error}</div>}

      {questions.length > 0 && (
        <div className="ai-result">
          {questions.map((q, i) => (
            <fieldset className="quiz-question" key={q.question} disabled={submitted}>
              <legend>{i + 1}. {q.question}</legend>
              <div className="ai-options">
                {q.options.map((option, n) => {
                  let state = picked[i] === n ? " picked" : "";
                  if (submitted && n === q.answer) state = " right";
                  else if (submitted && picked[i] === n) state = " wrong";
                  return (
                    <button
                      key={option}
                      type="button"
                      className={`ai-option${state}`}
                      aria-pressed={picked[i] === n}
                      onClick={() => setPicked((all) => ({ ...all, [i]: n }))}
                    >
                      <span className="ai-option-letter">{LETTERS[n]}</span> {option}
                    </button>
                  );
                })}
              </div>
              {submitted && (
                <p className={`ai-feedback ${picked[i] === q.answer ? "right" : "wrong"}`}>
                  {picked[i] === q.answer ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                  <span>{q.explanation} {q.source && <small className="quiz-source">({q.source})</small>}</span>
                </p>
              )}
            </fieldset>
          ))}

          {!submitted ? (
            <button className="ai-btn" type="button" onClick={submit} disabled={answered < questions.length}>
              Submit answers ({answered}/{questions.length})
            </button>
          ) : (
            <div role="status">
              <h3 className="ai-result-title">You scored {score}/{questions.length}</h3>
              <p className="ai-text">
                {saved === "saving" && "Saving your result…"}
                {saved === "saved" && "Saved to your Reaction Log."}
                {saved === "failed" && "Your result could not be saved."}
              </p>
              {saved === "failed" && <button className="ai-btn" type="button" onClick={save}>Try saving again</button>}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
