import React from 'react';

export default function TodoAppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center py-12 px-4">
      <div className="max-w-2xl w-full">
        <header className="mb-8 text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20">
            <span>✨ App Router Modular Layout</span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 to-indigo-300 bg-clip-text text-transparent">
            Todo App Modular (Tugas #2)
          </h1>
          <p className="text-sm text-slate-400">
            Path Direktori: <code className="font-mono text-emerald-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">app/todo-app-01</code>
          </p>
        </header>

        {children}
      </div>
    </div>
  );
}
