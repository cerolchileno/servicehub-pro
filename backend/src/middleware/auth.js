const jwt = require('jsonwebtoken');
const { users } = require('../data/db');

function auth(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Token não enviado.' });
  }

  const token = header.replace('Bearer ', '');

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'servicehub_secret');
    const user = users.find((item) => item.id === decoded.id && item.active);

    if (!user) {
      return res.status(401).json({ message: 'Usuário inválido ou inativo.' });
    }

    req.user = user;
    return next();
  } catch (error) {
    return res.status(401).json({ message: 'Token inválido ou expirado.' });
  }
}

function authorize(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Acesso negado para este perfil.' });
    }
    return next();
  };
}

module.exports = { auth, authorize };
