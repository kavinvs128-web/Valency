const express=require('express');
const rateLimit=require('express-rate-limit');

const {
createAccount,
signIn,
me
}=require('../controllers/auth.controller');

const requireAuth =
require('../middleware/requireAuth');


const router=express.Router();

// Slows password guessing. Only failed attempts count, and each email is counted separately,
// so students on one school network do not lock each other out.
const signInLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  skipSuccessfulRequests: true,
  keyGenerator: (req) => `${req.ip}|${String((req.body && req.body.email) || '').toLowerCase()}`,
  message: { message: 'Too many wrong attempts. Please try again in 15 minutes.' },
});



router.post(
"/create",
createAccount
);



router.post(
"/signin",
signInLimiter,
signIn
);



router.get(
"/me",
requireAuth,
me
);



module.exports=router;