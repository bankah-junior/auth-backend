const validator = require('validator');

const sanitize = (s) => validator.escape(validator.trim(String(s || '')));

exports.validateRegister = (req, res, next) => {
  let { name, email, password, address, phone } = req.body;
  name = sanitize(name);
  address = sanitize(address);
  email = (email || '').toLowerCase().trim();

  const errors = [];
  if (!name || name.length < 2) errors.push('Name is required (min 2 chars)');
  if (!validator.isEmail(email)) errors.push('Valid email is required');
  if (!password || password.length < 8) errors.push('Password must be at least 8 chars');
  if (phone && !validator.isMobilePhone(phone, 'any')) errors.push('Invalid phone');
  if (address && address.length > 200) errors.push('Address too long');

  req.body = { name, email, password, address, phone: phone?.trim() };
  return errors.length ? res.status(400).json({ errors }) : next();
};

exports.validateLogin = (req, res, next) => {
  const email = (req.body.email || '').toLowerCase().trim();
  const password = req.body.password || '';
  if (!validator.isEmail(email) || !password) {
    return res.status(400).json({ error: 'Email & password required' });
  }
  req.body = { email, password };
  next();
};

exports.validateUpdateProfile = (req, res, next) => {
  const upd = {};
  if (req.body.name) upd.name = sanitize(req.body.name);
  if (req.body.address) upd.address = sanitize(req.body.address);
  if (req.body.phone) {
    if (!validator.isMobilePhone(req.body.phone, 'any')) {
      return res.status(400).json({ error: 'Invalid phone' });
    }
    upd.phone = req.body.phone.trim();
  }
  req.body = upd;
  next();
};
