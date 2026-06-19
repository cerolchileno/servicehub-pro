const { v4: uuid } = require('uuid');
const { services } = require('../data/db');

function listServices(req, res) {
  return res.json(services);
}

function createService(req, res) {
  const { title, category, description, price, status, providerName, city } = req.body;

  if (!title || !category || !description || price === undefined) {
    return res.status(400).json({ message: 'Título, categoria, descrição e preço são obrigatórios.' });
  }

  const service = {
    id: uuid(),
    title,
    category,
    description,
    price: Number(price),
    status: status || 'AVAILABLE',
    providerName: providerName || req.user.name,
    city: city || req.user.city || '',
    createdAt: new Date().toISOString()
  };

  services.push(service);
  return res.status(201).json(service);
}

function updateService(req, res) {
  const service = services.find((item) => item.id === req.params.id);

  if (!service) {
    return res.status(404).json({ message: 'Serviço não encontrado.' });
  }

  const { title, category, description, price, status, providerName, city } = req.body;

  if (title !== undefined) service.title = title;
  if (category !== undefined) service.category = category;
  if (description !== undefined) service.description = description;
  if (price !== undefined) service.price = Number(price);
  if (status !== undefined) service.status = status;
  if (providerName !== undefined) service.providerName = providerName;
  if (city !== undefined) service.city = city;

  return res.json(service);
}

function deleteService(req, res) {
  const index = services.findIndex((item) => item.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: 'Serviço não encontrado.' });
  }

  services.splice(index, 1);
  return res.status(204).send();
}

module.exports = { listServices, createService, updateService, deleteService };
