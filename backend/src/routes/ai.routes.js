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

// Daily allowance per student, so the free model quota lasts for everyone (about 100 students share it).
// Change the numbers here, or set AI_CHATS_PER_DAY and AI_QUIZZES_PER_DAY on the server.
const perDay = (name, fallback) => Number(process.env[name]) || fallback;
const dailyChatLimiter = rateLimit({
  windowMs: 24 * 60 * 60 * 1000,
  limit: perDay('AI_CHATS_PER_DAY', 5),
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => String(req.user._id),
  message: { message: "You've used today's questions for the AI tutor. It resets tomorrow, and your lessons are still here to study." },
});
const dailyQuizLimiter = rateLimit({
  windowMs: 24 * 60 * 60 * 1000,
  limit: perDay('AI_QUIZZES_PER_DAY', 2),
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => String(req.user._id),
  message: { message: "You've made today's practice quizzes. A new set is available tomorrow." },
});

router.post('/chat', requireAuth, chatLimiter, dailyChatLimiter, tutorChat);
router.post('/quiz', requireAuth, quizLimiter, dailyQuizLimiter, makeQuiz);
router.get('/focus', requireAuth, getFocus);

module.exports = router;
