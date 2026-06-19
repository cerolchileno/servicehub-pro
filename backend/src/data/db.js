const bcrypt = require('bcryptjs');
const { v4: uuid } = require('uuid');

const adminPassword = bcrypt.hashSync('123456', 10);
const providerPassword = bcrypt.hashSync('123456', 10);
const clientPassword = bcrypt.hashSync('123456', 10);

const users = [
  {
    id: uuid(),
    name: 'Administrador',
    email: 'admin@servicehub.com',
    password: adminPassword,
    role: 'ADMIN',
    phone: '(21) 99999-0000',
    city: 'Maricá - RJ',
    active: true,
    createdAt: new Date().toISOString()
  },
  {
    id: uuid(),
    name: 'Carlos Eletricista',
    email: 'prestador@servicehub.com',
    password: providerPassword,
    role: 'PROVIDER',
    phone: '(21) 98888-1111',
    city: 'Niterói - RJ',
    active: true,
    createdAt: new Date().toISOString()
  },
  {
    id: uuid(),
    name: 'Cliente Teste',
    email: 'cliente@servicehub.com',
    password: clientPassword,
    role: 'CLIENT',
    phone: '(21) 97777-2222',
    city: 'Maricá - RJ',
    active: true,
    createdAt: new Date().toISOString()
  }
];

const services = [
  {
    id: uuid(),
    title: 'Instalação elétrica residencial',
    category: 'Elétrica',
    description: 'Instalação, manutenção e troca de tomadas, disjuntores e iluminação.',
    price: 180,
    status: 'AVAILABLE',
    providerName: 'Carlos Eletricista',
    city: 'Niterói - RJ',
    createdAt: new Date().toISOString()
  },
  {
    id: uuid(),
    title: 'Manutenção mecânica preventiva',
    category: 'Mecânica',
    description: 'Revisão básica, troca de óleo, diagnóstico inicial e orçamento.',
    price: 250,
    status: 'AVAILABLE',
    providerName: 'Oficina Rápida',
    city: 'São Gonçalo - RJ',
    createdAt: new Date().toISOString()
  },
  {
    id: uuid(),
    title: 'Pequenas obras e reparos',
    category: 'Obra',
    description: 'Pintura, alvenaria, reparos em paredes, pisos e acabamentos.',
    price: 350,
    status: 'AVAILABLE',
    providerName: 'Constrular Serviços',
    city: 'Maricá - RJ',
    createdAt: new Date().toISOString()
  }
];

module.exports = { users, services };
