import { useEffect, useMemo, useState } from 'react';
import { Star, MapPin, Phone, Search, BriefcaseBusiness, Send } from 'lucide-react';
import api from '../services/api';
import Toast from '../components/Toast';
import React from 'react';

export default function Providers() {
  const [services, setServices] = useState([]);
  const [search, setSearch] = useState('');
  const [toast, setToast] = useState(null);

  async function loadServices() {
    try {
      const { data } = await api.get('/services');
      setServices(data);
    } catch (error) {
      setToast({ message: error.message, type: 'error' });
    }
  }

  useEffect(() => { loadServices(); }, []);

  const providers = useMemo(() => {
    const map = new Map();
    services.forEach((service) => {
      const name = service.providerName || 'Prestador não informado';
      if (!map.has(name)) {
        map.set(name, {
          name,
          city: service.city || 'Região não informada',
          area: service.category,
          services: [service.title],
          minPrice: Number(service.price) || 0,
          rating: (4.6 + (name.length % 4) / 10).toFixed(1),
          phone: '(21) 99999-0000'
        });
      } else {
        const provider = map.get(name);
        provider.services.push(service.title);
        provider.area = `${provider.area} / ${service.category}`;
        provider.minPrice = Math.min(provider.minPrice, Number(service.price) || provider.minPrice);
      }
    });
    return Array.from(map.values()).filter((provider) => `${provider.name} ${provider.area} ${provider.city}`.toLowerCase().includes(search.toLowerCase()));
  }, [services, search]);

  function contact(provider) {
    setToast({ message: `Contato solicitado para ${provider.name}. Simulação concluída com sucesso.`, type: 'success' });
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-10">
      <Toast message={toast?.message} type={toast?.type} />
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-black text-emerald-200">Vitrine de profissionais</span>
          <h1 className="mt-4 text-4xl font-black md:text-5xl">Prestadores parceiros</h1>
          <p className="mt-2 max-w-2xl text-slate-300">Lista gerada a partir dos serviços cadastrados no backend, mostrando profissionais disponíveis no marketplace.</p>
        </div>
        <label className="flex min-w-full items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 md:min-w-[340px]">
          <Search className="text-emerald-300" size={20} />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar prestador" className="w-full bg-transparent text-white outline-none placeholder:text-slate-500" />
        </label>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {providers.map((provider) => (
          <article key={provider.name} className="rounded-3xl border border-white/10 bg-white/[0.06] p-6 transition hover:-translate-y-1 hover:bg-white/[0.09]">
            <div className="flex items-start justify-between gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-emerald-400 text-2xl font-black text-slate-950">{provider.name[0]}</div>
              <span className="rounded-full bg-yellow-300 px-3 py-1 text-xs font-black text-slate-950"><Star size={14} className="mr-1 inline" /> {provider.rating}</span>
            </div>
            <h3 className="mt-5 text-2xl font-black">{provider.name}</h3>
            <p className="mt-1 text-sm font-bold text-emerald-300">{provider.area}</p>
            <p className="mt-4 flex items-center gap-2 text-sm text-slate-300"><MapPin size={16} /> {provider.city}</p>
            <p className="mt-2 flex items-center gap-2 text-sm text-slate-300"><Phone size={16} /> {provider.phone}</p>
            <p className="mt-2 flex items-center gap-2 text-sm text-slate-300"><BriefcaseBusiness size={16} /> {provider.services.length} serviço(s) publicado(s)</p>
            <div className="mt-5 rounded-2xl bg-white/5 p-4 text-sm text-slate-300">
              <b className="text-white">Especialidades:</b>
              <p className="mt-1">{provider.services.slice(0, 2).join(', ')}</p>
            </div>
            <button onClick={() => contact(provider)} className="mt-5 w-full rounded-2xl bg-emerald-400 py-3 font-black text-slate-950 transition hover:bg-emerald-300"><Send size={16} className="mr-1 inline" /> Solicitar contato</button>
          </article>
        ))}
      </div>
    </section>
  );
}
