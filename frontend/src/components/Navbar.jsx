import { Link, NavLink, useNavigate } from 'react-router-dom';
import { BriefcaseBusiness, LogOut, Menu, X, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import React from 'react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const linkClass = ({ isActive }) => `rounded-full px-4 py-2 text-sm font-bold transition ${isActive ? 'bg-emerald-400 text-slate-950 shadow-lg shadow-emerald-500/20' : 'text-slate-200 hover:bg-white/10 hover:text-white'}`;

  function handleLogout() {
    logout();
    setOpen(false);
    navigate('/');
  }

  const links = (
    <>
      <NavLink onClick={() => setOpen(false)} className={linkClass} to="/">Início</NavLink>
      {user && <NavLink onClick={() => setOpen(false)} className={linkClass} to="/servicos">Serviços</NavLink>}
      {user?.role === 'ADMIN' && <NavLink onClick={() => setOpen(false)} className={linkClass} to="/usuarios">Usuários</NavLink>}
      {user && <NavLink onClick={() => setOpen(false)} className={linkClass} to="/prestadores">Prestadores</NavLink>}
    </>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/85 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <Link to="/" className="flex items-center gap-3 text-xl font-black text-white">
          <span className="rounded-2xl bg-gradient-to-br from-emerald-300 to-emerald-500 p-2 text-slate-950 shadow-lg shadow-emerald-500/20"><BriefcaseBusiness size={24} /></span>
          <span>ServiceHub<span className="text-emerald-300"> Pro</span></span>
        </Link>

        <div className="hidden items-center gap-2 md:flex">{links}</div>

        <div className="flex items-center gap-3">
          {user ? (
            <>
              <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-300 sm:flex">
                <Sparkles size={14} className="text-emerald-300" />
                <span>{user.name} • {user.role}</span>
              </div>
              <button onClick={handleLogout} className="hidden rounded-full bg-red-500 px-4 py-2 text-sm font-bold text-white transition hover:bg-red-400 sm:inline-flex"><LogOut size={16} className="mr-1" /> Sair</button>
            </>
          ) : (
            <Link to="/login" className="hidden rounded-full bg-emerald-400 px-5 py-2 text-sm font-black text-slate-950 transition hover:bg-emerald-300 sm:inline-flex">Entrar</Link>
          )}
          <button onClick={() => setOpen((value) => !value)} className="rounded-xl border border-white/10 bg-white/5 p-2 text-white md:hidden" aria-label="Abrir menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-white/10 bg-slate-950 px-4 py-4 md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-2">
            {links}
            {user ? (
              <button onClick={handleLogout} className="mt-2 rounded-full bg-red-500 px-4 py-3 text-sm font-bold text-white">Sair da conta</button>
            ) : (
              <Link onClick={() => setOpen(false)} to="/login" className="mt-2 rounded-full bg-emerald-400 px-4 py-3 text-center text-sm font-black text-slate-950">Entrar no sistema</Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
