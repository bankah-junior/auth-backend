const User = require('../models/user');

exports.me = async (req, res) => {
  const user = await User.findById(req.user.id).select('_id name email address phone roles isEmailVerified createdAt updatedAt');
  res.json(user);
};

exports.updateProfile = async (req, res) => {
  const updated = await User.findByIdAndUpdate(
    req.user.id,
    { $set: req.body },
    { new: true, runValidators: true }
  ).select('_id name email address phone');
  res.json(updated);
};

exports.changePassword = async (req, res) => {
  const { currentPassword, newPassword } = req.body || {};
  if (!currentPassword || !newPassword || newPassword.length < 8) {
    return res.status(400).json({ error: 'Invalid password change request' });
  }
  const user = await User.findById(req.user.id).select('+passwordHash');
  if (!user || !(await user.checkPassword(currentPassword))) {
    return res.status(401).json({ error: 'Current password incorrect' });
  }
  user.passwordHash = await require('bcrypt').hash(newPassword, 12);
  await user.save();
  res.json({ message: 'Password updated' });
};
