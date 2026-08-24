import React from 'react';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-6">
      <div className="max-w-2xl w-full bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
          <span>⚡ Monorepo Ready — Tugas #1 & Tugas #2</span>
        </div>
        
        <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
          Frontend & Backend Boilerplate
        </h1>
        
        <p className="text-slate-400 leading-relaxed text-sm md:text-base">
          Aplikasi terbagi menjadi dua bagian: <code className="text-emerald-300 font-mono bg-slate-800 px-2 py-0.5 rounded">frontend/</code> (Next.js 14 di Port 3000) dan <code className="text-purple-300 font-mono bg-slate-800 px-2 py-0.5 rounded">backend/</code> (Express.js di Port 5000).
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left pt-2">
          <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700/50 space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-blue-400 text-sm">💻 Next.js Frontend</h3>
              <span className="text-[10px] bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded">Port 3000</span>
            </div>
            <p className="text-xs text-slate-400">Next.js App Router, React Server Components & Tailwind CSS.</p>
          </div>

          <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700/50 space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-purple-400 text-sm">🚀 Express Backend</h3>
              <span className="text-[10px] bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded">Port 5000</span>
            </div>
            <p className="text-xs text-slate-400">Node.js Express + TypeScript (`http://localhost:5000`).</p>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/todo-app-01"
            className="bg-blue-600 hover:bg-blue-500 text-white font-medium px-6 py-3 rounded-xl text-sm transition shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2"
          >
            <span>📝 Buka Todo App Modular (Tugas #2)</span>
          </Link>
          <a
            href="http://localhost:5000/"
            target="_blank"
            rel="noreferrer"
            className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-medium px-6 py-3 rounded-xl text-sm transition flex items-center justify-center gap-2"
          >
            <span>🌐 Cek Express API (Port 5000)</span>
          </a>
        </div>
      </div>
    </main>
  );
}
