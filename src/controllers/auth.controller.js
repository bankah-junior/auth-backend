const bcrypt = require('bcrypt');
const User = require('../models/User');
const { signAccess, signRefresh, verifyRefresh } = require('../utils/tokens');
const crypto = require('crypto');

exports.register = async (req, res) => {
  const { name, email, password, address, phone } = req.body;

  const exists = await User.findOne({ email });
  if (exists) return res.status(409).json({ error: 'Email already in use' });

  const passwordHash = await bcrypt.hash(password, 12);
  const user = await User.create({ name, email, passwordHash, address, phone });

  // OPTIONAL: send verification email here

  const accessToken = signAccess({ sub: user._id.toString(), roles: user.roles, email: user.email });
  const refreshToken = signRefresh({ sub: user._id.toString() });

  // Store hashed refresh token (optional but safer)
  const refreshHash = crypto.createHash('sha256').update(refreshToken).digest('hex');
  user.refreshTokenHash = refreshHash;
  await user.save();

  res.status(201).json({
    user: { id: user._id, name: user.name, email: user.email, address: user.address, phone: user.phone },
    tokens: { accessToken, refreshToken }
  });
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select('+passwordHash +refreshTokenHash');
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });

  const ok = await user.checkPassword(password);
  if (!ok) return res.status(401).json({ error: 'Invalid credentials' });

  const accessToken = signAccess({ sub: user._id.toString(), roles: user.roles, email: user.email });
  const refreshToken = signRefresh({ sub: user._id.toString() });

  const refreshHash = require('crypto').createHash('sha256').update(refreshToken).digest('hex');
  user.refreshTokenHash = refreshHash;
  await user.save();

  res.json({
    user: { id: user._id, name: user.name, email: user.email, address: user.address, phone: user.phone },
    tokens: { accessToken, refreshToken }
  });
};

exports.refresh = async (req, res) => {
  const { refreshToken } = req.body || {};
  if (!refreshToken) return res.status(400).json({ error: 'Missing refreshToken' });

  let payload;
  try { payload = verifyRefresh(refreshToken); }
  catch { return res.status(401).json({ error: 'Invalid refresh token' }); }

  const user = await User.findById(payload.sub).select('+refreshTokenHash');
  if (!user) return res.status(401).json({ error: 'User not found' });

  const hash = require('crypto').createHash('sha256').update(refreshToken).digest('hex');
  if (hash !== user.refreshTokenHash) {
    return res.status(401).json({ error: 'Refresh token revoked' });
  }

  const accessToken = signAccess({ sub: user._id.toString(), roles: user.roles, email: user.email });
  res.json({ accessToken });
};

exports.logout = async (req, res) => {
  const userId = req.user?.id;
  if (!userId) return res.status(401).json({ error: 'Unauthorized' });
  const user = await User.findById(userId).select('+refreshTokenHash');
  if (user) {
    user.refreshTokenHash = undefined; // invalidate current refresh token
    await user.save();
  }
  res.json({ message: 'Logged out' });
};
