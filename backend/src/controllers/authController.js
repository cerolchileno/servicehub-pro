const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { users } = require('../data/db');
const { sanitizeUser } = require('../utils/sanitize');

function login(req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'E-mail e senha são obrigatórios.' });
  }

  const user = users.find((item) => item.email.toLowerCase() === email.toLowerCase());

  if (!user || !bcrypt.compareSync(password, user.password)) {
    return res.status(401).json({ message: 'Credenciais inválidas.' });
  }

  if (!user.active) {
    return res.status(403).json({ message: 'Usuário inativo.' });
  }

  const token = jwt.sign(
    { id: user.id, role: user.role },
    process.env.JWT_SECRET || 'servicehub_secret',
    { expiresIn: process.env.JWT_EXPIRES_IN || '8h' }
  );

  return res.json({ token, user: sanitizeUser(user) });
}

function me(req, res) {
  return res.json({ user: sanitizeUser(req.user) });
}

module.exports = { login, me };
