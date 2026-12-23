// Works out which lesson each saved attempt belongs to, and which questions a student still gets wrong.
// Everything here is plain code on the student's own saved attempts. No AI is involved.

// Attempt names are written by the website: "AI Quiz — <title>" and "Weekly Test — <topic> (Practice)".
const LESSON_BY_TITLE = {
  "oxidation and reduction": "redox",
  "oxidation & reduction": "redox",
  "mole concept": "mole",
  "empirical and molecular formula": "empirical",
  "quantum mechanics of an atom": "quantum",
  "quantum mechanical model of the atom": "quantum",
  "periodic classification of elements": "periodic",
  hydrogen: "hydrogen",
  "alkali and alkaline earth metals": "sblock",
  "gaseous state": "gaseous",
  thermodynamics: "thermodynamics",
  "physical and chemical equilibrium": "equilibrium",
  solutions: "solutions",
  "chemical bonding": "bonding",
  "fundamentals of organic chemistry": "organic",
  "basic concepts of organic reactions": "reactions",
  hydrocarbons: "hydrocarbons",
  "haloalkanes and haloarenes": "haloalkanes",
  "environmental chemistry": "environment",
};

const RECENT_ATTEMPTS = 60;
const MAX_QUESTION = 300;
const MAX_ANSWER = 200;

function lessonOf(assessment) {
  if (typeof assessment !== "string") return null;
  const title = assessment
    .replace(/^(AI Quiz|Weekly Test)\s*[—–-]\s*/i, "")
    .replace(/\s*\(Practice\)\s*$/i, "")
    .trim()
    .toLowerCase();
  return LESSON_BY_TITLE[title] || null;
}

const normal = (text) => text.toLowerCase().replace(/\s+/g, " ").trim();

// Questions whose most recent answer was wrong. `attempts` must be newest first, so a question the student
// got wrong once and right later is not listed.
function missedQuestions(attempts, lessonId, limit = 8) {
  const seen = new Set();
  const missed = [];

  for (const attempt of attempts) {
    if (lessonOf(attempt.assessment) !== lessonId || !Array.isArray(attempt.breakdown)) continue;

    for (const item of attempt.breakdown) {
      if (!item || typeof item.question !== "string" || item.question.trim() === "") continue;
      const key = normal(item.question);
      if (seen.has(key)) continue;
      seen.add(key);

      if (item.correct === false) {
        missed.push({
          question: item.question.trim().slice(0, MAX_QUESTION),
          answer: typeof item.correctAnswer === "string" ? item.correctAnswer.trim().slice(0, MAX_ANSWER) : "",
        });
      }
    }
  }

  return missed.slice(0, limit);
}

function summarise(attempts, lessonId) {
  const own = attempts.filter((a) => lessonOf(a.assessment) === lessonId);
  const lastFive = own.slice(0, 5).filter((a) => typeof a.scorePct === "number");
  const missed = missedQuestions(attempts, lessonId, 100);

  return {
    attempts: own.length,
    averagePct: lastFive.length ? Math.round(lastFive.reduce((sum, a) => sum + a.scorePct, 0) / lastFive.length) : null,
    missedCount: missed.length,
    missed: missed.slice(0, 5).map((m) => m.question),
  };
}

// Newest first. Loaded when needed so the pure functions above can be tested without a database.
async function recentAttempts(userId) {
  const Attempt = require("../models/attempt.model");
  return Attempt.find({ user: userId })
    .sort({ createdAt: -1 })
    .limit(RECENT_ATTEMPTS)
    .select("assessment scorePct breakdown createdAt")
    .lean();
}

module.exports = { lessonOf, missedQuestions, summarise, recentAttempts };
