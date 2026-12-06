const focus = require("../ai/attemptFocus");
const { TUTOR_LESSONS } = require("./tutor.controller");

// A summary of how the signed-in student has done in one lesson, from their own saved attempts.
async function getFocus(req, res, next) {
  try {
    const { lessonId } = req.query;
    if (typeof lessonId !== "string" || !TUTOR_LESSONS.includes(lessonId)) {
      return res.status(400).json({ message: "Unknown lesson." });
    }

    const attempts = await focus.recentAttempts(req.user._id);
    return res.json({ lessonId, ...focus.summarise(attempts, lessonId) });
  } catch (err) {
    return next(err);
  }
}

module.exports = { getFocus };
