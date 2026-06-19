const bcrypt = require('bcryptjs');
const { v4: uuid } = require('uuid');
const { users } = require('../data/db');
const { sanitizeUser } = require('../utils/sanitize');

function listUsers(req, res) {
  return res.json(users.map(sanitizeUser));
}

function createUser(req, res) {
  const { name, email, password, role, phone, city } = req.body;

  if (!name || !email || !password || !role) {
    return res.status(400).json({ message: 'Nome, e-mail, senha e perfil são obrigatórios.' });
  }

  if (!['ADMIN', 'PROVIDER', 'CLIENT'].includes(role)) {
    return res.status(400).json({ message: 'Perfil inválido.' });
  }

  const exists = users.some((user) => user.email.toLowerCase() === email.toLowerCase());
  if (exists) {
    return res.status(409).json({ message: 'E-mail já cadastrado.' });
  }

  const newUser = {
    id: uuid(),
    name,
    email,
    password: bcrypt.hashSync(password, 10),
    role,
    phone: phone || '',
    city: city || '',
    active: true,
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  return res.status(201).json(sanitizeUser(newUser));
}

function updateUser(req, res) {
  const user = users.find((item) => item.id === req.params.id);

  if (!user) {
    return res.status(404).json({ message: 'Usuário não encontrado.' });
  }

  const { name, email, password, role, phone, city, active } = req.body;

  if (email) {
    const emailInUse = users.some((item) => item.email.toLowerCase() === email.toLowerCase() && item.id !== user.id);
    if (emailInUse) {
      return res.status(409).json({ message: 'E-mail já utilizado por outro usuário.' });
    }
    user.email = email;
  }

  if (role && !['ADMIN', 'PROVIDER', 'CLIENT'].includes(role)) {
    return res.status(400).json({ message: 'Perfil inválido.' });
  }

  if (name) user.name = name;
  if (password) user.password = bcrypt.hashSync(password, 10);
  if (role) user.role = role;
  if (phone !== undefined) user.phone = phone;
  if (city !== undefined) user.city = city;
  if (active !== undefined) user.active = Boolean(active);

  return res.json(sanitizeUser(user));
}

function deleteUser(req, res) {
  const index = users.findIndex((item) => item.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: 'Usuário não encontrado.' });
  }

  users.splice(index, 1);
  return res.status(204).send();
}

module.exports = { listUsers, createUser, updateUser, deleteUser };
