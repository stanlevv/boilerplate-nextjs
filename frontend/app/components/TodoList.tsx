"use client";

import { useState } from "react";
import { TodoItem, Todo } from "./TodoItem";
import { TodoForm } from "./TodoForm";
import { Callout } from "@/app/components/ui/callout";
import { Badge } from "@/app/components/ui/badge";
import { Separator } from "@/app/components/ui/separator";
import { ListTodo, CheckCircle2 } from "lucide-react";

interface TodoListProps {
  initialTodos?: Todo[];
}

export function TodoList({ initialTodos = [] }: TodoListProps) {
  const [todos, setTodos] = useState<Todo[]>(initialTodos);

  const handleAddTodo = (text: string) => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      text,
      completed: false,
      category: "Feature",
    };
    setTodos((prev) => [newTodo, ...prev]);
  };

  const handleToggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const handleDeleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* Form Input Section */}
      <TodoForm onAdd={handleAddTodo} />

      <Separator />

      {/* Header & Stats */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ListTodo className="h-5 w-5 text-accent" />
          <h2 className="text-base font-bold text-foreground">Daftar Tugas</h2>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="blue" className="text-xs">
            Total: {todos.length}
          </Badge>
          <Badge variant="green" className="text-xs">
            Selesai: {completedCount}
          </Badge>
        </div>
      </div>

      {/* Todo Items List */}
      {todos.length === 0 ? (
        <Callout
          heading="Belum ada tugas"
          className="bg-surface text-muted border border-border"
        >
          Tambahkan tugas baru melalui form di atas untuk mulai mencatat.
        </Callout>
      ) : (
        <div className="flex flex-col gap-2.5">
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={handleToggleTodo}
              onDelete={handleDeleteTodo}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default TodoList;
