import React from 'react';

export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
}

interface TodoItemProps {
  todo: Todo;
}

export default function TodoItem({ todo }: TodoItemProps) {
  return (
    <div className="flex items-center justify-between p-4 bg-slate-900/80 border border-slate-800 rounded-xl hover:border-slate-700 transition shadow-sm group">
      <div className="flex items-center space-x-3">
        <input
          type="checkbox"
          checked={todo.completed}
          readOnly
          className="h-4 w-4 rounded border-slate-700 text-blue-600 focus:ring-blue-500 bg-slate-800"
        />
        <span
          className={`text-sm font-medium ${
            todo.completed ? 'line-through text-slate-500' : 'text-slate-200'
          }`}
        >
          {todo.title}
        </span>
      </div>
      <span className="text-xs text-slate-500 font-mono">
        {todo.createdAt}
      </span>
    </div>
  );
}
