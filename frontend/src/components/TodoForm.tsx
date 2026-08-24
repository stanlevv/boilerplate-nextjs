'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

interface TodoFormProps {
  onAddTodo?: (title: string) => void;
}

export default function TodoForm({ onAddTodo }: TodoFormProps) {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    if (onAddTodo) {
      onAddTodo(input);
    }
    setInput('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3 w-full items-center">
      <Input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Tambah tugas baru (cmlabs-ui Input)..."
        className="flex-1 bg-slate-900 border-slate-700 text-slate-100 placeholder:text-slate-500"
      />
      <Button
        type="submit"
        variant="default"
        size="md"
        className="bg-blue-600 hover:bg-blue-500 text-white font-medium shadow-md"
      >
        + Tambah
      </Button>
    </form>
  );
}
