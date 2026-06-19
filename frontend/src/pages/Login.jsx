import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LockKeyhole, Mail, ShieldCheck, UserRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Toast from '../components/Toast';
import React from 'react';

const accounts = [
  { label: 'Admin', email: 'admin@servicehub.com', role: 'Controle total' },
  { label: 'Prestador', email: 'prestador@servicehub.com', role: 'Gerencia serviços' },
  { label: 'Cliente', email: 'cliente@servicehub.com', role: 'Solicita serviços' }
];

export default function Login() {
  const [email, setEmail] = useState('admin@servicehub.com');
  const [password, setPassword] = useState('123456');
  const [toast, setToast] = useState(null);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      await login(email, password);
      setToast({ message: 'Login realizado com sucesso!', type: 'success' });
      setTimeout(() => navigate('/servicos'), 400);
    } catch (error) {
      setToast({ message: error.message, type: 'error' });
    }
  }

  return (
    <section className="mx-auto grid min-h-[calc(100vh-80px)] max-w-6xl items-center gap-8 px-4 py-10 lg:grid-cols-[0.95fr_1.05fr]">
      <Toast message={toast?.message} type={toast?.type} />
      <div>
        <span className="inline-flex rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-sm font-black text-emerald-200">Autenticação JWT integrada ao backend</span>
        <h1 className="mt-6 text-4xl font-black leading-tight md:text-5xl">Entre no painel profissional do ServiceHub.</h1>
        <p className="mt-4 leading-8 text-slate-300">Use uma das contas abaixo para validar login, token, rotas protegidas e permissões no frontend.</p>
        <div className="mt-6 grid gap-3">
          {accounts.map((account) => (
            <button key={account.email} onClick={() => { setEmail(account.email); setPassword('123456'); }} className="rounded-3xl border border-white/10 bg-white/5 p-4 text-left transition hover:bg-white/10">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-black text-white">{account.label}</p>
                  <p className="text-sm text-slate-400">{account.email} / 123456</p>
                </div>
                <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-bold text-emerald-200">{account.role}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="glass-card rounded-[2rem] p-8">
        <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-3xl bg-emerald-400 text-slate-950"><ShieldCheck size={34} /></div>
        <h2 className="text-3xl font-black">Acessar conta</h2>
        <p className="mt-2 text-sm text-slate-400">O token é salvo no navegador e enviado automaticamente nas chamadas protegidas.</p>
        <label className="mt-7 block text-sm font-bold text-slate-200">E-mail</label>
        <div className="mt-2 flex items-center gap-3 rounded-2xl border border-white/10 bg-white px-4 py-3 text-slate-950">
          <Mail size={19} className="text-slate-500" />
          <input value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-transparent outline-none" />
        </div>
        <label className="mt-5 block text-sm font-bold text-slate-200">Senha</label>
        <div className="mt-2 flex items-center gap-3 rounded-2xl border border-white/10 bg-white px-4 py-3 text-slate-950">
          <LockKeyhole size={19} className="text-slate-500" />
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-transparent outline-none" />
        </div>
        <button className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-400 py-4 font-black text-slate-950 transition hover:bg-emerald-300"><UserRound size={20} /> Entrar no sistema</button>
      </form>
    </section>
  );
}
