import { useEffect, useMemo, useState } from 'react';
import { Search, SlidersHorizontal, MapPin, Star, BadgeCheck, Pencil, Trash2, Send, X } from 'lucide-react';
import api from '../services/api';
import Toast from '../components/Toast';
import { useAuth } from '../context/AuthContext';
import React from 'react';

const emptyForm = { title: '', category: 'Elétrica', description: '', price: '', status: 'AVAILABLE', providerName: '', city: '' };
const categories = ['Todos', 'Elétrica', 'Mecânica', 'Obra', 'Pintura', 'Limpeza', 'Informática'];

export default function Services() {
  const [services, setServices] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [toast, setToast] = useState(null);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Todos');
  const [selected, setSelected] = useState(null);
  const { user } = useAuth();
  const canManage = ['ADMIN', 'PROVIDER'].includes(user?.role);

  async function loadServices() {
    try {
      const { data } = await api.get('/services');
      setServices(data);
    } catch (error) {
      setToast({ message: error.message, type: 'error' });
    }
  }

  useEffect(() => { loadServices(); }, []);

  const filteredServices = useMemo(() => {
    return services.filter((service) => {
      const text = `${service.title} ${service.category} ${service.description} ${service.providerName} ${service.city}`.toLowerCase();
      const matchSearch = text.includes(search.toLowerCase());
      const matchCategory = category === 'Todos' || service.category === category;
      return matchSearch && matchCategory;
    });
  }, [services, search, category]);

  function updateField(field, value) {
    setForm((old) => ({ ...old, [field]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      if (editingId) {
        await api.put(`/services/${editingId}`, form);
        setToast({ message: 'Serviço atualizado com sucesso!', type: 'success' });
      } else {
        await api.post('/services', form);
        setToast({ message: 'Serviço cadastrado com sucesso!', type: 'success' });
      }
      setForm(emptyForm);
      setEditingId(null);
      loadServices();
    } catch (error) {
      setToast({ message: error.message, type: 'error' });
    }
  }

  function editService(service) {
    setEditingId(service.id);
    setForm({
      title: service.title,
      category: service.category,
      description: service.description,
      price: service.price,
      status: service.status,
      providerName: service.providerName,
      city: service.city
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function deleteService(id) {
    if (!confirm('Deseja remover este serviço?')) return;
    try {
      await api.delete(`/services/${id}`);
      setToast({ message: 'Serviço removido com sucesso!', type: 'success' });
      loadServices();
    } catch (error) {
      setToast({ message: error.message, type: 'error' });
    }
  }

  function requestQuote(service) {
    setSelected(service);
  }

  function confirmRequest() {
    setSelected(null);
    setToast({ message: 'Solicitação enviada! O prestador entrará em contato para finalizar o orçamento.', type: 'success' });
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <Toast message={toast?.message} type={toast?.type} />

      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-black text-emerald-200">Marketplace protegido</span>
          <h1 className="mt-4 text-4xl font-black md:text-5xl">Serviços disponíveis</h1>
          <p className="mt-2 max-w-2xl text-slate-300">Pesquise, solicite orçamento e gerencie serviços conforme as permissões do backend.</p>
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/5 px-5 py-4">
          <p className="text-sm text-slate-400">Perfil atual</p>
          <p className="font-black text-emerald-300">{user?.name} • {user?.role}</p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[390px_1fr]">
        {canManage && (
          <form onSubmit={handleSubmit} className="glass-card rounded-3xl p-6">
            <h2 className="text-xl font-black">{editingId ? 'Editar serviço' : 'Cadastrar serviço'}</h2>
            <p className="mt-1 text-sm text-slate-400">Área de gestão liberada para ADMIN e PRESTADOR.</p>
            <input required placeholder="Título do serviço" value={form.title} onChange={(e) => updateField('title', e.target.value)} className="mt-5 w-full rounded-2xl border border-white/10 bg-white px-4 py-3 text-slate-950 outline-none focus:ring-2 focus:ring-emerald-400" />
            <select value={form.category} onChange={(e) => updateField('category', e.target.value)} className="mt-3 w-full rounded-2xl border border-white/10 bg-white px-4 py-3 text-slate-950 outline-none focus:ring-2 focus:ring-emerald-400"><option>Elétrica</option><option>Mecânica</option><option>Obra</option><option>Pintura</option><option>Limpeza</option><option>Informática</option></select>
            <textarea required placeholder="Descrição comercial do serviço" value={form.description} onChange={(e) => updateField('description', e.target.value)} className="mt-3 min-h-28 w-full rounded-2xl border border-white/10 bg-white px-4 py-3 text-slate-950 outline-none focus:ring-2 focus:ring-emerald-400" />
            <input required type="number" min="0" placeholder="Preço inicial" value={form.price} onChange={(e) => updateField('price', e.target.value)} className="mt-3 w-full rounded-2xl border border-white/10 bg-white px-4 py-3 text-slate-950 outline-none focus:ring-2 focus:ring-emerald-400" />
            <input placeholder="Nome do prestador" value={form.providerName} onChange={(e) => updateField('providerName', e.target.value)} className="mt-3 w-full rounded-2xl border border-white/10 bg-white px-4 py-3 text-slate-950 outline-none focus:ring-2 focus:ring-emerald-400" />
            <input placeholder="Cidade / região" value={form.city} onChange={(e) => updateField('city', e.target.value)} className="mt-3 w-full rounded-2xl border border-white/10 bg-white px-4 py-3 text-slate-950 outline-none focus:ring-2 focus:ring-emerald-400" />
            <button className="mt-4 w-full rounded-2xl bg-emerald-400 py-3 font-black text-slate-950 transition hover:bg-emerald-300">{editingId ? 'Salvar alterações' : 'Publicar serviço'}</button>
            {editingId && <button type="button" onClick={() => { setEditingId(null); setForm(emptyForm); }} className="mt-2 w-full rounded-2xl bg-white/10 py-3 font-bold text-white transition hover:bg-white/20">Cancelar edição</button>}
          </form>
        )}

        <div className={canManage ? '' : 'lg:col-span-2'}>
          <div className="mb-5 grid gap-3 md:grid-cols-[1fr_220px]">
            <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
              <Search className="text-emerald-300" size={20} />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar por serviço, cidade ou prestador" className="w-full bg-transparent text-white outline-none placeholder:text-slate-500" />
            </label>
            <label className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
              <SlidersHorizontal className="text-emerald-300" size={20} />
              <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full bg-transparent text-white outline-none">
                {categories.map((item) => <option className="bg-slate-900" key={item}>{item}</option>)}
              </select>
            </label>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {filteredServices.map((service) => (
              <article key={service.id} className="group rounded-3xl border border-white/10 bg-white/[0.06] p-6 transition hover:-translate-y-1 hover:bg-white/[0.09]">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-black text-emerald-200 ring-1 ring-emerald-400/20">{service.category}</span>
                    <h3 className="mt-4 text-xl font-black">{service.title}</h3>
                  </div>
                  <span className="rounded-2xl bg-white px-3 py-2 text-sm font-black text-slate-950">R$ {Number(service.price).toFixed(2)}</span>
                </div>
                <p className="mt-3 min-h-12 text-sm leading-6 text-slate-300">{service.description}</p>
                <div className="mt-5 space-y-2 text-sm text-slate-300">
                  <p className="flex items-center gap-2"><BadgeCheck size={16} className="text-emerald-300" /> {service.providerName}</p>
                  <p className="flex items-center gap-2"><MapPin size={16} className="text-emerald-300" /> {service.city || 'Região não informada'}</p>
                  <p className="flex items-center gap-2 text-yellow-300"><Star size={16} /> 4.8 avaliação média</p>
                </div>
                <div className="mt-5 flex flex-col gap-2 sm:flex-row">
                  <button onClick={() => requestQuote(service)} className="flex-1 rounded-2xl bg-emerald-400 px-4 py-3 font-black text-slate-950 transition hover:bg-emerald-300"><Send size={16} className="mr-1 inline" /> Solicitar</button>
                  {canManage && <button onClick={() => editService(service)} className="rounded-2xl bg-blue-500 px-4 py-3 font-bold text-white transition hover:bg-blue-400"><Pencil size={16} /></button>}
                  {canManage && <button onClick={() => deleteService(service.id)} className="rounded-2xl bg-red-500 px-4 py-3 font-bold text-white transition hover:bg-red-400"><Trash2 size={16} /></button>}
                </div>
              </article>
            ))}
          </div>

          {filteredServices.length === 0 && <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center text-slate-300">Nenhum serviço encontrado com os filtros atuais.</div>}
        </div>
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 px-4 backdrop-blur">
          <div className="w-full max-w-lg rounded-[2rem] border border-white/10 bg-slate-900 p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-bold text-emerald-300">Confirmar solicitação</p>
                <h2 className="mt-2 text-2xl font-black">{selected.title}</h2>
              </div>
              <button onClick={() => setSelected(null)} className="rounded-xl bg-white/10 p-2 hover:bg-white/20"><X /></button>
            </div>
            <p className="mt-4 leading-7 text-slate-300">Sua solicitação será registrada na interface e o prestador <b className="text-white">{selected.providerName}</b> entrará em contato para fechar o orçamento.</p>
            <div className="mt-5 rounded-2xl bg-white/5 p-4 text-sm text-slate-300">
              <p><b className="text-white">Cidade:</b> {selected.city}</p>
              <p><b className="text-white">Valor inicial:</b> R$ {Number(selected.price).toFixed(2)}</p>
              <p><b className="text-white">Cliente:</b> {user?.name}</p>
            </div>
            <button onClick={confirmRequest} className="mt-5 w-full rounded-2xl bg-emerald-400 py-4 font-black text-slate-950 hover:bg-emerald-300">Confirmar solicitação</button>
          </div>
        </div>
      )}
    </section>
  );
}
