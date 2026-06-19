import { Link } from 'react-router-dom';
import { Hammer, PlugZap, Wrench, PaintRoller, ShieldCheck, Smartphone, Search, CalendarCheck, Star, ArrowRight, Users, BriefcaseBusiness, BadgeCheck } from 'lucide-react';
import React from 'react';

const categories = [
  { name: 'Elétrica', icon: PlugZap, text: 'Instalações, tomadas, iluminação e manutenção residencial.' },
  { name: 'Mecânica', icon: Wrench, text: 'Revisão, diagnóstico, troca de óleo e manutenção preventiva.' },
  { name: 'Obra', icon: Hammer, text: 'Pedreiro, pisos, reparos, reformas e acabamento.' },
  { name: 'Pintura', icon: PaintRoller, text: 'Pintura residencial, comercial e acabamento profissional.' }
];

const steps = [
  { icon: Search, title: 'Escolha o serviço', text: 'O cliente navega pelas categorias e encontra profissionais disponíveis.' },
  { icon: CalendarCheck, title: 'Solicite orçamento', text: 'A interface simula a solicitação, valida login e exibe retorno ao usuário.' },
  { icon: BadgeCheck, title: 'Gerencie com segurança', text: 'JWT, rotas protegidas e permissões por ADMIN, CLIENTE e PRESTADOR.' }
];

export default function Home() {
  return (
    <section>
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 md:py-20 lg:grid-cols-[1.08fr_0.92fr]">
        <div>
          <span className="inline-flex rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-sm font-black text-emerald-200">Marketplace profissional de serviços sob demanda</span>
          <h1 className="mt-6 text-4xl font-black leading-tight tracking-tight md:text-6xl">
            Solicite serviços de elétrica, mecânica e obras com experiência de app moderno.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Uma plataforma inspirada em aplicativos como iFood e Uber, mas focada em contratação de prestadores. Login JWT, painel por perfil, CRUD completo e interface responsiva para apresentação acadêmica e venda.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/login" className="group rounded-2xl bg-emerald-400 px-6 py-4 text-center font-black text-slate-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-300">
              Acessar sistema <ArrowRight className="inline transition group-hover:translate-x-1" size={18} />
            </Link>
            <Link to="/prestadores" className="rounded-2xl border border-white/15 px-6 py-4 text-center font-bold text-white transition hover:bg-white/10">Ver prestadores</Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5"><Users className="text-emerald-300" /><b className="mt-3 block text-2xl">3</b><span className="text-sm text-slate-400">Perfis de acesso</span></div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5"><BriefcaseBusiness className="text-emerald-300" /><b className="mt-3 block text-2xl">CRUD</b><span className="text-sm text-slate-400">Usuários e serviços</span></div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5"><ShieldCheck className="text-emerald-300" /><b className="mt-3 block text-2xl">JWT</b><span className="text-sm text-slate-400">Rotas protegidas</span></div>
          </div>
        </div>

        <div className="glass-card rounded-[2rem] p-5 md:p-7">
          <div className="rounded-[1.5rem] bg-slate-950 p-6 ring-1 ring-white/10">
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div>
                <p className="text-sm text-slate-400">Pedido em destaque</p>
                <h2 className="text-2xl font-black">Instalação elétrica</h2>
              </div>
              <span className="rounded-full bg-emerald-400 px-3 py-1 text-xs font-black text-slate-950">Disponível</span>
            </div>
            <div className="mt-6 space-y-4">
              <div className="rounded-2xl bg-white/5 p-4"><b>Prestador:</b> Carlos Eletricista</div>
              <div className="rounded-2xl bg-white/5 p-4"><b>Local:</b> Maricá e região</div>
              <div className="rounded-2xl bg-white/5 p-4"><b>A partir de:</b> R$ 180,00</div>
              <Link to="/servicos" className="block w-full rounded-2xl bg-emerald-400 py-4 text-center font-black text-slate-950 transition hover:bg-emerald-300">Solicitar orçamento</Link>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 pb-16">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {categories.map(({ name, icon: Icon, text }) => (
            <article key={name} className="group rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:bg-white/10">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-400/10 text-emerald-300 ring-1 ring-emerald-400/20"><Icon size={32} /></div>
              <h3 className="mt-5 text-xl font-black">{name}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">{text}</p>
            </article>
          ))}
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-3">
          {steps.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-3xl border border-white/10 bg-slate-900/70 p-7">
              <Icon className="text-emerald-300" size={34} />
              <h3 className="mt-4 text-2xl font-black">{title}</h3>
              <p className="mt-2 leading-7 text-slate-300">{text}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-2">
          <div className="rounded-3xl bg-emerald-400 p-8 text-slate-950"><ShieldCheck size={38} /><h3 className="mt-3 text-2xl font-black">Área do cliente</h3><p className="mt-2 font-medium">Clientes visualizam serviços, prestadores e podem solicitar orçamento pela interface.</p></div>
          <div className="rounded-3xl bg-white p-8 text-slate-950"><Smartphone size={38} /><h3 className="mt-3 text-2xl font-black">Área do prestador</h3><p className="mt-2 font-medium">Prestadores autenticados cadastram, editam e removem serviços pelo painel.</p><p className="mt-3 flex items-center gap-1 text-sm font-bold"><Star size={16} /> Produto com cara de app vendável</p></div>
        </div>
      </div>
    </section>
  );
}
