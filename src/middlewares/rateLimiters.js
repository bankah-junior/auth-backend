const rateLimit = require('express-rate-limit');

const apiLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 120,
  standardHeaders: true,
  legacyHeaders: false,
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10, // login/register brute-force protection
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many authentication attempts, please try later.' },
});

module.exports = { apiLimiter, authLimiter };
