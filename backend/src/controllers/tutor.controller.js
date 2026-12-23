const { askValencyAi } = require("../services/valencyAi.service");
const { AiError } = require("../services/valencyAi.service");

// Lessons the Valency AI service knows.
const TUTOR_LESSONS = [
  "redox", "mole", "empirical", "quantum", "periodic",
  "hydrogen", "sblock", "gaseous", "thermodynamics", "equilibrium", "solutions", "bonding", "organic",
  "reactions", "hydrocarbons", "haloalkanes", "environment",
];
const MAX_MESSAGE = 500;
const MAX_HISTORY = 20;
const MAX_HISTORY_TEXT = 4000;
const LINK_HOSTS = ["en.wikipedia.org", "pubchem.ncbi.nlm.nih.gov"];

const isText = (value, max) => typeof value === "string" && value.trim() !== "" && value.length <= max;

// Builds a new request containing only the allowed fields, or returns null.
function readRequest(body) {
  const { message, history = [], lessonId, research = false } = body || {};

  if (!isText(message, MAX_MESSAGE) || typeof research !== "boolean") return null;
  if (!Array.isArray(history) || history.length > MAX_HISTORY) return null;
  if (!history.every((m) => m && (m.role === "student" || m.role === "tutor") && isText(m.text, MAX_HISTORY_TEXT))) return null;
  if (lessonId !== undefined && lessonId !== null && !TUTOR_LESSONS.includes(lessonId)) return null;

  return {
    path: research ? "/research" : "/chat",
    body: {
      message: message.trim(),
      history: history.map((m) => ({ role: m.role, text: m.text })),
      lesson_id: research ? null : lessonId || null,
    },
  };
}

function isAllowedLink(link) {
  if (!link || typeof link.title !== "string" || typeof link.url !== "string") return false;
  try {
    const url = new URL(link.url);
    return url.protocol === "https:" && LINK_HOSTS.includes(url.hostname);
  } catch {
    return false;
  }
}

const strings = (value) => (Array.isArray(value) ? value.filter((item) => typeof item === "string") : []);

async function tutorChat(req, res, next) {
  try {
    const request = readRequest(req.body);
    if (!request) {
      return res.status(400).json({ message: `Send a question of at most ${MAX_MESSAGE} characters.` });
    }

    const data = await askValencyAi(request.path, request.body);

    return res.json({
      answer: data.answer.slice(0, MAX_HISTORY_TEXT),
      sources: strings(data.sources),
      calculations: strings(data.calculations),
      links: (Array.isArray(data.links) ? data.links : []).filter(isAllowedLink)
        .map(({ title, url }) => ({ title, url })),
      note: typeof data.note === "string" ? data.note : "",
    });
  } catch (err) {
    if (err instanceof AiError) {
      return res.status(err.status).json({ message: err.message });
    }
    return next(err);
  }
}

module.exports = { tutorChat, TUTOR_LESSONS };
