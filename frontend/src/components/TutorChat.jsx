import { useEffect, useRef, useState } from "react";
import { Loader2, MessageCircle, Send, X } from "lucide-react";
import { askTutor } from "../services/tutor";
import "../styles/TutorChat.css";

const HISTORY_SENT = 10;

// The "Ask AI" button and chat panel. Answers are shown as plain text, never as HTML.
export default function TutorChat({ lessonId, lessonTitle, darkMode }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState("");
  const [research, setResearch] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const end = useRef(null);

  useEffect(() => {
    end.current?.scrollIntoView({ block: "nearest" });
  }, [messages, loading, error, open]);

  async function send(e) {
    e.preventDefault();
    const message = draft.trim();
    if (!message || loading) return;

    const history = messages.slice(-HISTORY_SENT).map((m) => ({ role: m.role, text: m.text }));
    setMessages((all) => [...all, { role: "student", text: message }]);
    setDraft("");
    setError("");
    setLoading(true);

    try {
      const data = await askTutor({ message, history, lessonId, research });
      setMessages((all) => [...all, { ...data, role: "tutor", text: data.answer }]);
    } catch (err) {
      // Take the unanswered question out again and put it back in the box to retry.
      setMessages((all) => all.slice(0, -1));
      setDraft(message);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const theme = darkMode ? "tutor" : "tutor light";

  if (!open) {
    return (
      <div className={theme}>
        <button className="tutor-open" type="button" onClick={() => setOpen(true)}>
          <MessageCircle size={18} /> Ask AI
        </button>
      </div>
    );
  }

  return (
    <div className={theme}>
      <section className="tutor-panel" aria-label="AI tutor chat">
        <header className="tutor-head">
          <div>
            <div className="tutor-title">Valency AI Tutor</div>
            <div className="tutor-sub">{research ? "Real-world chemistry research" : lessonTitle || "All lessons"}</div>
          </div>
          <button className="tutor-close" type="button" onClick={() => setOpen(false)} aria-label="Close chat">
            <X size={18} />
          </button>
        </header>

        <div className="tutor-messages" aria-live="polite">
          <div className="tutor-msg tutor">
            {research ? "Ask a real-world chemistry question. I search PubChem and Wikipedia." : "Hi! Ask me about your chemistry lessons."}
          </div>

          {messages.map((m, i) => (
            <div key={i} className={`tutor-msg ${m.role}`}>
              {m.text}
              {m.calculations?.length > 0 && <div className="tutor-calc">{m.calculations.join("\n\n")}</div>}
              {m.sources?.length > 0 && <div className="tutor-small">From: {m.sources.join(" · ")}</div>}
              {m.note && <div className="tutor-small">{m.note}</div>}
              {m.links?.map((link) => (
                <a key={link.url} className="tutor-link" href={link.url} target="_blank" rel="noopener noreferrer">
                  {link.title}
                </a>
              ))}
            </div>
          ))}

          {loading && <div className="tutor-msg tutor"><Loader2 size={16} className="tutor-spin" /> Thinking…</div>}
          {error && <div className="tutor-error" role="alert">{error}</div>}
          <div ref={end} />
        </div>

        <label className="tutor-research">
          <input type="checkbox" checked={research} onChange={(e) => setResearch(e.target.checked)} />
          Research mode (outside sources)
        </label>

        <form className="tutor-form" onSubmit={send}>
          <input
            className="tutor-input"
            value={draft}
            maxLength={500}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Ask a chemistry question"
            aria-label="Your question"
            autoFocus
          />
          <button className="tutor-send" type="submit" disabled={loading || !draft.trim()} aria-label="Send">
            <Send size={18} />
          </button>
        </form>

        <div className="tutor-small tutor-warning">AI answers can be wrong. Check important facts with your textbook.</div>
      </section>
    </div>
  );
}
