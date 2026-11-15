module.exports = (err, req, res, next) => {
  // Never leak stack traces in production responses
  if (process.env.NODE_ENV === 'production') {
    console.error(err.message);
  } else {
    console.error(err);
  }
  res.status(err.status || 500).json({ error: 'Internal server error' });
};