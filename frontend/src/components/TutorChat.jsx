import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUp, MessageCircle, BookOpen, Calculator, Check, Copy, ExternalLink, Plus, Telescope, X } from "lucide-react";
import { askTutor } from "../services/tutor";
import "../styles/TutorChat.css";

const HISTORY_SENT = 10;
const MAX_MESSAGE = 500;
const SHOWN_SOURCES = 3;

// A few questions each lesson can answer, so a student never faces a blank box.
const STARTERS = {
  redox: ["What does OIL RIG stand for?", "How do I find an oxidation number?", "In Zn + Cu²⁺, which species is oxidised?", "What is a disproportionation reaction?"],
  mole: ["How many moles are in 36 g of water?", "What is molar mass?", "How many molecules are in 2 mol of water?", "What volume does 1 mol of gas fill at STP?"],
  empirical: ["What is an empirical formula?", "How do I get a formula from percentages?", "What is the molecular formula if CH₂O has mass 180?", "What do I multiply a 0.25 ratio by?"],
  quantum: ["What is an orbital?", "What does Hund's rule say?", "What is the electronic configuration of chromium?", "How many orbitals are in a d subshell?"],
  periodic: ["What does the modern periodic law say?", "How does atomic radius change across a period?", "Why is sulphur's ionisation enthalpy lower than phosphorus's?", "Which groups form the p-block?"],
  hydrogen: ["Why does ice float on water?", "What is heavy water?", "Which hydrogen isotope is radioactive?", "Why is B₂H₆ electron-deficient?"],
  sblock: ["Why does ionisation enthalpy fall down group 1?", "What is plaster of Paris?", "What colour does potassium give in a flame test?", "Why does beryllium behave differently?"],
  gaseous: ["State the ideal gas equation.", "What pressure does 2 mol of gas exert in 10 L at 300 K?", "When do real gases deviate most?", "Why does helium effuse fastest?"],
  thermodynamics: ["State the first law of thermodynamics.", "What is the difference between a state and a path function?", "When is a reaction spontaneous at all temperatures?", "What is Hess's law?"],
  equilibrium: ["What can change the value of K?", "If K = 10 and Q = 50, which way does it go?", "What does Le Chatelier's principle predict?", "Write Kc for H₂ + I₂ ⇌ 2HI."],
  solutions: ["What stays constant when I dilute a solution?", "Why does molarity change with temperature?", "State Raoult's law.", "What is the van't Hoff factor?"],
  bonding: ["What shape is an ammonia molecule?", "What is the bond order of N₂?", "Why is O₂ paramagnetic?", "How many σ and π bonds are in a triple bond?"],
  organic: ["Which functional group does propanone have?", "How do I calculate an Rf value?", "What is Lassaigne's test?", "What is chain isomerism?"],
  reactions: ["What is a reaction mechanism?", "Which carbocation is the most stable?", "What is the difference between a nucleophile and an electrophile?", "What does a fish-hook arrow show?"],
  hydrocarbons: ["What does Markovnikov's rule say?", "Why does benzene prefer substitution?", "Why is staggered ethane more stable?", "What does ozonolysis of propene give?"],
  haloalkanes: ["How does SN1 differ from SN2?", "What is a Grignard reagent?", "Why does DDT harm the environment?", "What do alcoholic KOH and heat favour?"],
  environment: ["What causes photochemical smog?", "How do CFCs destroy ozone?", "What does a high BOD tell us?", "What does the 3R principle mean?"],
};
const DEFAULT_STARTERS = [
  "How many moles are in 36 g of water?", "What does OIL RIG stand for?", "State the first law of thermodynamics.", "Why does ice float on water?",
];

const TIPS = [
  "Ask why or how, not only what.",
  "Put numbers in your question and I will work it out step by step.",
  "Turn on Research mode for real-world chemistry from PubChem and Wikipedia.",
];

function sourceLabel(source) {
  const [lesson, ...rest] = source.split(" > ");
  return rest.length ? `${lesson} › ${rest.join(" › ")}` : source;
}

function CopyButton({ text }) {
  const [done, setDone] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setDone(true);
      setTimeout(() => setDone(false), 1600);
    } catch { /* clipboard may be blocked; nothing to do */ }
  }
  return (
    <button className="tutor-action" type="button" onClick={copy} aria-label="Copy answer">
      {done ? <Check size={14} /> : <Copy size={14} />} {done ? "Copied" : "Copy"}
    </button>
  );
}

function TutorMessage({ m }) {
  if (m.role === "student") {
    return <div className="tutor-row from-student"><div className="tutor-bubble">{m.text}</div></div>;
  }
  const sources = m.sources || [];
  return (
    <div className="tutor-row from-tutor">
      <div className="tutor-card">
        <div className="tutor-who">Valency AI</div>
        <div className="tutor-text">{m.text}</div>

        {m.calculations?.length > 0 && (
          <div className="tutor-calc">
            <div className="tutor-calc-head"><Calculator size={14} /> Worked out for you</div>
            <pre>{m.calculations.join("\n\n")}</pre>
          </div>
        )}

        {sources.length > 0 && (
          <div className="tutor-sources">
            <span className="tutor-sources-label"><BookOpen size={13} /> From</span>
            {sources.slice(0, SHOWN_SOURCES).map((s) => <span className="tutor-chip" key={s} title={sourceLabel(s)}>{sourceLabel(s)}</span>)}
            {sources.length > SHOWN_SOURCES && <span className="tutor-chip more" title={sources.slice(SHOWN_SOURCES).map(sourceLabel).join("\n")}>+{sources.length - SHOWN_SOURCES} more</span>}
          </div>
        )}

        {m.note && <div className="tutor-note">{m.note}</div>}

        {m.links?.length > 0 && (
          <div className="tutor-links">
            {m.links.map((link) => (
              <a key={link.url} className="tutor-link" href={link.url} target="_blank" rel="noopener noreferrer">
                <ExternalLink size={13} /> {link.title}
              </a>
            ))}
          </div>
        )}

        <div className="tutor-actions"><CopyButton text={m.text} /></div>
      </div>
    </div>
  );
}

// The "Ask AI" button and the full-screen chat. Answers are shown as plain text, never as HTML.
export default function TutorChat({ lessonId, lessonTitle, darkMode }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState("");
  const [research, setResearch] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const scroller = useRef(null);
  const box = useRef(null);

  // Keep the newest message in view.
  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, loading, error, open]);

  // Full screen: stop the lesson scrolling behind it, close with Esc.
  useEffect(() => {
    if (!open) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  // The box grows with the text, up to a limit.
  const fit = useCallback(() => {
    const el = box.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 168)}px`;
    el.style.overflowY = el.scrollHeight > 168 ? "auto" : "hidden";
  }, []);
  useEffect(fit, [draft, open, fit]);

  // Focus the box without letting the browser scroll the full-screen layout to reach it.
  useEffect(() => {
    if (open) box.current?.focus({ preventScroll: true });
  }, [open]);

  async function submit(text) {
    const message = text.trim();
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

  function send(e) {
    e.preventDefault();
    submit(draft);
  }

  function onKeyDown(e) {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      submit(draft);
    }
  }

  function newChat() {
    setMessages([]);
    setDraft("");
    setError("");
    box.current?.focus({ preventScroll: true });
  }

  const theme = darkMode ? "tutor" : "tutor light";
  const topic = research ? "Real-world chemistry research" : lessonTitle || "All lessons";
  const starters = STARTERS[lessonId] || DEFAULT_STARTERS;

  if (!open) {
    return (
      <div className={theme}>
        <button className="tutor-open" type="button" onClick={() => setOpen(true)}>
          <MessageCircle size={20} /> Ask AI
        </button>
      </div>
    );
  }

  return (
    <div className={theme}>
      <section className="tutor-screen" role="dialog" aria-modal="true" aria-label="AI tutor chat">
        <aside className="tutor-side">
          <div className="tutor-brand">
            <span className="tutor-logo">V</span>
            <div>
              <div className="tutor-brand-name">Valency AI</div>
              <div className="tutor-brand-sub">Your chemistry tutor</div>
            </div>
          </div>

          <button className="tutor-new" type="button" onClick={newChat}><Plus size={16} /> New chat</button>

          <div className="tutor-studying">
            <div className="tutor-studying-label">You are studying</div>
            <div className="tutor-studying-title">{research ? "Anything in chemistry" : lessonTitle || "All lessons"}</div>
          </div>

          <ul className="tutor-tips">
            {TIPS.map((text) => <li key={text}>{text}</li>)}
          </ul>

          <p className="tutor-warning">AI answers can be wrong. Check important facts with your textbook.</p>
        </aside>

        <main className="tutor-main">
          <header className="tutor-head">
            <div className="tutor-head-brand">
              <span className="tutor-logo small">V</span>
              <div>
                <div className="tutor-title">Valency AI Tutor</div>
                <div className="tutor-sub">{topic}</div>
              </div>
            </div>
            <div className="tutor-head-actions">
              <button className="tutor-icon-btn phone-only" type="button" onClick={newChat} aria-label="New chat"><Plus size={18} /></button>
              <button className="tutor-icon-btn" type="button" onClick={() => setOpen(false)} aria-label="Close chat" title="Close (Esc)">
                <X size={20} />
              </button>
            </div>
          </header>

          <div className="tutor-scroll" ref={scroller} aria-live="polite">
            <div className="tutor-thread">
              {messages.length === 0 && (
                <div className="tutor-hero">
                  <h1>{research ? "What would you like to find out?" : `Ask me about ${lessonTitle || "chemistry"}`}</h1>
                  <p>
                    {research
                      ? "Ask a real-world chemistry question. I search PubChem and Wikipedia."
                      : "I answer from your lessons and show where each answer came from. Try one of these, or type your own."}
                  </p>
                  {!research && (
                    <div className="tutor-starters">
                      {starters.map((q) => (
                        <button className="tutor-starter" type="button" key={q} onClick={() => submit(q)} disabled={loading}>{q}</button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {messages.map((m, i) => <TutorMessage m={m} key={i} />)}

              {loading && (
                <div className="tutor-row from-tutor">
                  <div className="tutor-card thinking" role="status"><span className="tutor-dots"><i /><i /><i /></span> Thinking…</div>
                </div>
              )}
              {error && <div className="tutor-error" role="alert">{error}</div>}
            </div>
          </div>

          <form className="tutor-composer" onSubmit={send}>
            <div className="tutor-box">
              <textarea
                ref={box}
                className="tutor-input"
                rows={1}
                value={draft}
                maxLength={MAX_MESSAGE}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder={research ? "Ask about real-world chemistry" : "Ask a chemistry question"}
                aria-label="Your question"
              />
              <div className="tutor-tools">
                <label className={`tutor-mode ${research ? "on" : ""}`}>
                  <input type="checkbox" checked={research} onChange={(e) => setResearch(e.target.checked)} />
                  <Telescope size={15} /> Research mode
                  <span className="tutor-mode-hint">(outside sources)</span>
                </label>
                <span className="tutor-spacer" />
                {draft.length > MAX_MESSAGE - 100 && <span className="tutor-count">{draft.length}/{MAX_MESSAGE}</span>}
                <button className="tutor-send" type="submit" disabled={loading || !draft.trim()} aria-label="Send">
                  <ArrowUp size={19} />
                </button>
              </div>
            </div>
            <div className="tutor-hint">Enter to send · Shift+Enter for a new line · Esc to close</div>
          </form>
        </main>
      </section>
    </div>
  );
}
