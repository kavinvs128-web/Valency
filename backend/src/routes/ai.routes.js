const express = require('express');
const rateLimit = require('express-rate-limit');

const { tutorChat } = require('../controllers/tutor.controller');
const { makeQuiz } = require('../controllers/quiz.controller');
const { getFocus } = require('../controllers/focus.controller');
const requireAuth = require('../middleware/requireAuth');

const router = express.Router();

// Each call costs money and takes seconds, so these routes have their own, stricter limits than the
// global one in app.js, counted per signed-in user.
const chatLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => String(req.user._id),
  message: { message: 'You have asked many questions. Please try again in a few minutes.' },
});

// A quiz takes two model calls, so fewer are allowed.
const quizLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => String(req.user._id),
  message: { message: 'Too many quizzes. Please try again in a few minutes.' },
});

router.post('/chat', requireAuth, chatLimiter, tutorChat);
router.post('/quiz', requireAuth, quizLimiter, makeQuiz);
router.get('/focus', requireAuth, getFocus);

module.exports = router;
