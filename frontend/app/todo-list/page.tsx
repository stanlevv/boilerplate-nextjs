import { TodoList } from "@/app/components/TodoList";
import { Badge } from "@/app/components/ui/badge";
import { CheckCircle2 } from "lucide-react";

// Server Component (RSC) dengan simulasi loading untuk demonstrasi loading.tsx
export default async function TodoListPage() {
  await new Promise((resolve) => setTimeout(resolve, 800));

  const initialTodos = [
    {
      id: "1",
      text: "Setup Next.js App Router & Express TypeScript",
      completed: true,
      category: "Tugas 1",
    },
    {
      id: "2",
      text: "Implementasi cmlabs Base Guidelines & Tokens",
      completed: true,
      category: "Tugas 2",
    },
    {
      id: "3",
      text: "Modularisasi komponen TodoForm, TodoItem, TodoList",
      completed: true,
      category: "Tugas 2",
    },
  ];

  return (
    <main className="min-h-screen bg-surface py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto flex flex-col gap-6">
        <div className="flex items-center justify-between pb-4 border-b border-border">
          <div>
            <h1 className="text-2xl font-bold text-foreground">
              Todo List App (Modular RSC)
            </h1>
            <p className="text-xs text-muted">
              Fitur routing & modularisasi komponen Tugas #2
            </p>
          </div>
          <Badge variant="green" className="text-xs">
            <CheckCircle2 className="h-3 w-3 mr-1 inline" /> Server Component
          </Badge>
        </div>

        <div className="bg-white rounded-xl border border-border p-6 shadow-card">
          <TodoList initialTodos={initialTodos} />
        </div>
      </div>
    </main>
  );
}
