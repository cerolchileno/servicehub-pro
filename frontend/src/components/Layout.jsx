import Navbar from './Navbar';
import React from 'react';

export default function Layout({ children }) {
  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-950 text-white">
      <Navbar />
      <main>{children}</main>
      <footer className="border-t border-white/10 bg-slate-950/80 px-4 py-8 text-center text-sm text-slate-400">
        <p className="font-semibold text-slate-200">ServiceHub Pro</p>
        <p className="mt-1">Marketplace de serviços com React, Tailwind CSS, JWT, rotas protegidas e Docker Compose.</p>
      </footer>
    </div>
  );
}
