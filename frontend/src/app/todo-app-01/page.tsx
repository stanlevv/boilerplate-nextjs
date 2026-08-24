import React from 'react';
import TodoForm from '@/components/TodoForm';
import TodoList from '@/components/TodoList';
import { Todo } from '@/components/TodoItem';

// Initial Data for Server Component Demonstration
const initialTodos: Todo[] = [
  {
    id: '1',
    title: 'Membangun fondasi Monorepo (Next.js + Express.js)',
    completed: true,
    createdAt: '09:00 WIB',
  },
  {
    id: '2',
    title: 'Membuat routing modular app/todo-app-01 di Next.js App Router',
    completed: true,
    createdAt: '10:15 WIB',
  },
  {
    id: '3',
    title: 'Mengimplementasikan loading.tsx (artificial delay 3 detik) & error.tsx',
    completed: true,
    createdAt: '11:30 WIB',
  },
];

// Async React Server Component (RSC)
export default async function TodoAppPage() {
  // Artificial delay (3000ms) to trigger loading.tsx fallback
  await new Promise((resolve) => setTimeout(resolve, 3000));

  return (
    <main className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl space-y-6">
      <div className="space-y-2 border-b border-slate-800 pb-5">
        <h2 className="text-xl font-bold text-slate-100">Daftar Tugas (Server Component)</h2>
        <p className="text-xs text-slate-400">
          Komponen ini di-render secara penuh di Server (React Server Component) dengan simulasi penundaan waktu 3 detik.
        </p>
      </div>

      {/* Modular Component 1: TodoForm */}
      <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800/80">
        <TodoForm />
      </div>

      {/* Modular Component 2 & 3: TodoList (which includes TodoItem) */}
      <div className="space-y-3 pt-2">
        <h3 className="text-sm font-semibold text-slate-300">Daftar Task Terdaftar</h3>
        <TodoList todos={initialTodos} />
      </div>
    </main>
  );
}
