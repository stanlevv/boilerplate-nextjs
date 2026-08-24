"use client";

import { useState } from "react";
import { Input } from "@/app/components/ui/input";
import { Button } from "@/app/components/ui/button";
import { Label } from "@/app/components/ui/label";
import { PlusCircle } from "lucide-react";

interface TodoFormProps {
  onAdd?: (text: string) => void;
}

export function TodoForm({ onAdd }: TodoFormProps) {
  const [inputVal, setInputVal] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;
    onAdd?.(inputVal.trim());
    setInputVal("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2 w-full">
      <Label htmlFor="todo-input" className="text-sm font-semibold text-foreground">
        Tambah Tugas Baru
      </Label>
      <div className="flex gap-2">
        <Input
          id="todo-input"
          type="text"
          placeholder="Contoh: Implementasi cmlabs UI guidelines..."
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          className="flex-1"
        />
        <Button type="submit" variant="default" className="shrink-0 gap-1.5">
          <PlusCircle className="h-4 w-4" />
          <span>Tambah</span>
        </Button>
      </div>
    </form>
  );
}

export default TodoForm;
