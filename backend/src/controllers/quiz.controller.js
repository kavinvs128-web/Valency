const { askValencyAi } = require("../services/valencyAi.service");
const { AiError } = require("../services/gemini.service");
const { TUTOR_LESSONS } = require("./tutor.controller");

const COUNT = 5;
const MAX_AVOID = 30;
const OPTIONS = 4;

const isText = (value) => typeof value === "string" && value.trim() !== "";

function isQuestion(q) {
  return Boolean(
    q && isText(q.question) && isText(q.explanation) &&
    Array.isArray(q.options) && q.options.length === OPTIONS && q.options.every(isText) &&
    Number.isInteger(q.answer) && q.answer >= 0 && q.answer < OPTIONS
  );
}

const isQuiz = (data) => Array.isArray(data.questions) && data.questions.length > 0 && data.questions.every(isQuestion);

async function makeQuiz(req, res, next) {
  try {
    const { lessonId, avoid = [] } = req.body || {};

    if (!TUTOR_LESSONS.includes(lessonId)) {
      return res.status(400).json({ message: "Unknown lesson." });
    }
    if (!Array.isArray(avoid) || avoid.length > MAX_AVOID || !avoid.every((q) => isText(q) && q.length <= 300)) {
      return res.status(400).json({ message: "Invalid list of earlier questions." });
    }

    const data = await askValencyAi("/quiz", { lesson_id: lessonId, count: COUNT, avoid }, isQuiz);

    return res.json({
      lesson: String(data.lesson || ""),
      questions: data.questions.map(({ question, options, answer, explanation, source }) => ({
        question, options, answer, explanation, source: typeof source === "string" ? source : "",
      })),
    });
  } catch (err) {
    if (err instanceof AiError) {
      return res.status(err.status).json({ message: err.message });
    }
    return next(err);
  }
}

module.exports = { makeQuiz };
