import React from 'react';
import TodoItem, { Todo } from './TodoItem';

interface TodoListProps {
  todos: Todo[];
}

export default function TodoList({ todos }: TodoListProps) {
  if (todos.length === 0) {
    return (
      <div className="p-8 text-center border border-dashed border-slate-800 rounded-xl bg-slate-900/30">
        <p className="text-sm text-slate-400">Belum ada tugas. Tambahkan tugas pertama Anda!</p>
      </div>
    );
  }

  return (
    <div className="space-y-3 w-full">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  );
}
