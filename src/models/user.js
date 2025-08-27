const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const validator = require('validator');

const userSchema = new mongoose.Schema({
  name: { type: String, trim: true, minlength: 2, maxlength: 60, required: true },
  email: {
    type: String, unique: true, lowercase: true, trim: true, required: true,
    validate: [validator.isEmail, 'Invalid email']
  },
  passwordHash: { type: String, required: true, select: false },
  address: { type: String, trim: true, maxlength: 200 },
  phone: {
    type: String, trim: true,
    validate: { validator: v => validator.isMobilePhone(v || '', 'any'), message: 'Invalid phone' }
  },
  roles: { type: [String], default: ['user'] },
  isEmailVerified: { type: Boolean, default: false },
  refreshTokenHash: { type: String, select: false }, // optional: store one hashed refresh token
}, { timestamps: true });

// Convenience method
userSchema.methods.checkPassword = function (plain) {
  return bcrypt.compare(plain, this.passwordHash);
};

module.exports = mongoose.model('User', userSchema);
