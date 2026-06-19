import React from 'react';

export default function Toast({ message, type = 'success' }) {
  if (!message) return null;
  const color = type === 'error' ? 'bg-red-600' : 'bg-emerald-600';
  return <div className={`${color} fixed right-4 top-4 z-50 rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-xl`}>{message}</div>;
}
