import { useCallback, useEffect, useRef, useState } from "react";
import { CheckCircle2, ListChecks, Loader2, Target, XCircle } from "lucide-react";
import { getFocus, makeQuiz } from "../services/tutor";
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
  const [progress, setProgress] = useState(null); // the student's own results in this lesson, if they could be loaded
  const asked = useRef([]); // earlier questions, so the next quiz is different

  // Personal tips are optional, so the quiz still works when they cannot be loaded.
  const loadProgress = useCallback(
    () => getFocus(lessonId).then(setProgress, () => setProgress(null)),
    [lessonId]
  );

  useEffect(() => {
    let current = true;
    getFocus(lessonId).then(
      (data) => current && setProgress(data),
      () => current && setProgress(null)
    );
    return () => { current = false; };
  }, [lessonId]);

  async function newQuiz(focus = false) {
    if (loading) return;
    setLoading(true);
    setError("");

    try {
      const quiz = await makeQuiz(lessonId, asked.current, focus);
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
      loadProgress();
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

      {progress && progress.attempts > 0 && (
        <p className="quiz-progress">
          You have done {progress.attempts} {progress.attempts === 1 ? "quiz" : "quizzes"} in this lesson
          {progress.averagePct !== null && <> (recent average {progress.averagePct}%)</>}.
          {progress.missedCount > 0
            ? ` ${progress.missedCount} ${progress.missedCount === 1 ? "question is" : "questions are"} still missed.`
            : " Nothing is currently missed. Well done!"}
        </p>
      )}

      {progress && progress.missed.length > 0 && (
        <details className="quiz-missed">
          <summary>Questions to review</summary>
          <ul>{progress.missed.map((question) => <li key={question}>{question}</li>)}</ul>
        </details>
      )}

      <div className="quiz-actions">
        <button className="ai-btn" type="button" onClick={() => newQuiz(false)} disabled={loading}>
          {loading
            ? <><Loader2 size={16} className="ai-spin" /> Writing questions…</>
            : <><ListChecks size={16} /> {questions.length ? "New quiz" : "Make a quiz"}</>}
        </button>
        {progress && progress.missedCount > 0 && (
          <button className="ai-btn quiz-focus-btn" type="button" onClick={() => newQuiz(true)} disabled={loading}>
            <Target size={16} /> Practise my weak spots
          </button>
        )}
      </div>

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
