"use client";

import { Checkbox } from "@/app/components/ui/checkbox";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import { Trash2 } from "lucide-react";

export interface Todo {
  id: string;
  text: string;
  completed: boolean;
  category?: string;
}

interface TodoItemProps {
  todo: Todo;
  onToggle?: (id: string) => void;
  onDelete?: (id: string) => void;
}

export function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  return (
    <div className="flex items-center justify-between p-3.5 rounded-lg border border-border bg-white hover:border-accent/40 transition-colors shadow-sm gap-3">
      <div className="flex items-center gap-3 min-w-0 flex-1">
        <Checkbox
          id={`todo-${todo.id}`}
          checked={todo.completed}
          onCheckedChange={() => onToggle?.(todo.id)}
        />
        <label
          htmlFor={`todo-${todo.id}`}
          className={`text-sm font-medium cursor-pointer truncate select-none ${
            todo.completed ? "line-through text-muted" : "text-foreground"
          }`}
        >
          {todo.text}
        </label>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {todo.category && (
          <Badge variant={todo.completed ? "gray" : "blue"} className="text-xs">
            {todo.category}
          </Badge>
        )}
        <Badge variant={todo.completed ? "green" : "yellow"} className="text-xs">
          {todo.completed ? "Selesai" : "Pending"}
        </Badge>
        {onDelete && (
          <Button
            variant="ghost"
            className="h-8 w-8 p-0 text-muted hover:text-danger-70 hover:bg-danger-10 rounded-md"
            onClick={() => onDelete(todo.id)}
            aria-label="Hapus tugas"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
}

export default TodoItem;
