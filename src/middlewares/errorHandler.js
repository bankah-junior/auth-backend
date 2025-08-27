module.exports = (err, req, res, next) => {
  // Never leak stack traces in production responses
  console.error(err);
  res.status(err.status || 500).json({ error: 'Internal server error' });
};
