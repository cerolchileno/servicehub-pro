import { useEffect, useMemo, useState } from 'react';
import { Search, Pencil, Trash2, UserPlus, ShieldCheck, MapPin, Phone, Mail } from 'lucide-react';
import api from '../services/api';
import Toast from '../components/Toast';
import React from 'react';

const emptyForm = { name: '', email: '', password: '', role: 'CLIENT', phone: '', city: '' };
const roleLabels = { ADMIN: 'Administrador', PROVIDER: 'Prestador', CLIENT: 'Cliente' };

export default function Users() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [toast, setToast] = useState(null);
  const [search, setSearch] = useState('');

  async function loadUsers() {
    try {
      const { data } = await api.get('/users');
      setUsers(data);
    } catch (error) {
      setToast({ message: error.message, type: 'error' });
    }
  }

  useEffect(() => { loadUsers(); }, []);

  const filteredUsers = useMemo(() => {
    return users.filter((user) => `${user.name} ${user.email} ${user.role} ${user.city}`.toLowerCase().includes(search.toLowerCase()));
  }, [users, search]);

  const stats = useMemo(() => ({
    total: users.length,
    admins: users.filter((u) => u.role === 'ADMIN').length,
    providers: users.filter((u) => u.role === 'PROVIDER').length,
    clients: users.filter((u) => u.role === 'CLIENT').length
  }), [users]);

  function updateField(field, value) {
    setForm((old) => ({ ...old, [field]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      const payload = { ...form };
      if (editingId && !payload.password) delete payload.password;
      if (editingId) {
        await api.put(`/users/${editingId}`, payload);
        setToast({ message: 'Usuário atualizado com sucesso!', type: 'success' });
      } else {
        await api.post('/users', payload);
        setToast({ message: 'Usuário cadastrado com sucesso!', type: 'success' });
      }
      setForm(emptyForm);
      setEditingId(null);
      loadUsers();
    } catch (error) {
      setToast({ message: error.message, type: 'error' });
    }
  }

  function editUser(user) {
    setEditingId(user.id);
    setForm({ name: user.name, email: user.email, password: '', role: user.role, phone: user.phone, city: user.city });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function deleteUser(id) {
    if (!confirm('Deseja remover este usuário?')) return;
    try {
      await api.delete(`/users/${id}`);
      setToast({ message: 'Usuário removido com sucesso!', type: 'success' });
      loadUsers();
    } catch (error) {
      setToast({ message: error.message, type: 'error' });
    }
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <Toast message={toast?.message} type={toast?.type} />
      <div className="mb-8">
        <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-black text-emerald-200">Painel administrativo</span>
        <h1 className="mt-4 text-4xl font-black md:text-5xl">Gestão de usuários</h1>
        <p className="mt-2 text-slate-300">CRUD protegido, disponível somente para ADMIN, consumindo as rotas protegidas do backend.</p>
      </div>

      <div className="mb-8 grid gap-4 md:grid-cols-4">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-5"><p className="text-sm text-slate-400">Total</p><b className="text-3xl">{stats.total}</b></div>
        <div className="rounded-3xl border border-white/10 bg-white/5 p-5"><p className="text-sm text-slate-400">Admins</p><b className="text-3xl">{stats.admins}</b></div>
        <div className="rounded-3xl border border-white/10 bg-white/5 p-5"><p className="text-sm text-slate-400">Prestadores</p><b className="text-3xl">{stats.providers}</b></div>
        <div className="rounded-3xl border border-white/10 bg-white/5 p-5"><p className="text-sm text-slate-400">Clientes</p><b className="text-3xl">{stats.clients}</b></div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[390px_1fr]">
        <form onSubmit={handleSubmit} className="glass-card rounded-3xl p-6">
          <h2 className="flex items-center gap-2 text-xl font-black"><UserPlus className="text-emerald-300" /> {editingId ? 'Editar usuário' : 'Novo usuário'}</h2>
          <input required placeholder="Nome completo" value={form.name} onChange={(e) => updateField('name', e.target.value)} className="mt-5 w-full rounded-2xl border border-white/10 bg-white px-4 py-3 text-slate-950 outline-none focus:ring-2 focus:ring-emerald-400" />
          <input required placeholder="E-mail" value={form.email} onChange={(e) => updateField('email', e.target.value)} className="mt-3 w-full rounded-2xl border border-white/10 bg-white px-4 py-3 text-slate-950 outline-none focus:ring-2 focus:ring-emerald-400" />
          <input type="password" placeholder={editingId ? 'Nova senha opcional' : 'Senha'} value={form.password} onChange={(e) => updateField('password', e.target.value)} className="mt-3 w-full rounded-2xl border border-white/10 bg-white px-4 py-3 text-slate-950 outline-none focus:ring-2 focus:ring-emerald-400" />
          <select value={form.role} onChange={(e) => updateField('role', e.target.value)} className="mt-3 w-full rounded-2xl border border-white/10 bg-white px-4 py-3 text-slate-950 outline-none focus:ring-2 focus:ring-emerald-400"><option value="CLIENT">Cliente</option><option value="PROVIDER">Prestador</option><option value="ADMIN">Administrador</option></select>
          <input placeholder="Telefone" value={form.phone} onChange={(e) => updateField('phone', e.target.value)} className="mt-3 w-full rounded-2xl border border-white/10 bg-white px-4 py-3 text-slate-950 outline-none focus:ring-2 focus:ring-emerald-400" />
          <input placeholder="Cidade" value={form.city} onChange={(e) => updateField('city', e.target.value)} className="mt-3 w-full rounded-2xl border border-white/10 bg-white px-4 py-3 text-slate-950 outline-none focus:ring-2 focus:ring-emerald-400" />
          <button className="mt-4 w-full rounded-2xl bg-emerald-400 py-3 font-black text-slate-950 transition hover:bg-emerald-300">{editingId ? 'Salvar alterações' : 'Cadastrar usuário'}</button>
          {editingId && <button type="button" onClick={() => { setEditingId(null); setForm(emptyForm); }} className="mt-2 w-full rounded-2xl bg-white/10 py-3 font-bold text-white transition hover:bg-white/20">Cancelar edição</button>}
        </form>

        <div>
          <label className="mb-5 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
            <Search className="text-emerald-300" size={20} />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar usuário" className="w-full bg-transparent text-white outline-none placeholder:text-slate-500" />
          </label>
          <div className="grid gap-4 xl:grid-cols-2">
            {filteredUsers.map((user) => (
              <article key={user.id} className="rounded-3xl border border-white/10 bg-white/[0.06] p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-400 text-xl font-black text-slate-950">{user.name[0]}</div>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-black text-slate-950">{roleLabels[user.role]}</span>
                </div>
                <h3 className="mt-4 text-xl font-black">{user.name}</h3>
                <div className="mt-4 space-y-2 text-sm text-slate-300">
                  <p className="flex items-center gap-2"><Mail size={16} className="text-emerald-300" /> {user.email}</p>
                  <p className="flex items-center gap-2"><Phone size={16} className="text-emerald-300" /> {user.phone || 'Sem telefone'}</p>
                  <p className="flex items-center gap-2"><MapPin size={16} className="text-emerald-300" /> {user.city || 'Sem cidade'}</p>
                  <p className="flex items-center gap-2"><ShieldCheck size={16} className="text-emerald-300" /> {user.active ? 'Ativo' : 'Inativo'}</p>
                </div>
                <div className="mt-5 flex gap-2">
                  <button onClick={() => editUser(user)} className="flex-1 rounded-2xl bg-blue-500 px-4 py-3 font-bold text-white transition hover:bg-blue-400"><Pencil size={16} className="mr-1 inline" /> Editar</button>
                  <button onClick={() => deleteUser(user.id)} className="flex-1 rounded-2xl bg-red-500 px-4 py-3 font-bold text-white transition hover:bg-red-400"><Trash2 size={16} className="mr-1 inline" /> Remover</button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
