import { Todo } from '@/types/todo';

export async function getTodos(): Promise<Todo[]> {
  return [
    {
      id: 1,
      title: 'Mempelajari Next.js App Router',
      description: 'Memahami konsep layout, page, dan server components.',
      completed: true,
      createdAt: new Date().toISOString().split('T')[0],
    },
    {
      id: 2,
      title: 'Integrasi cmlabs UI Tokens',
      description: 'Menyesuaikan palette warna dan typography Satoshi.',
      completed: false,
      createdAt: new Date().toISOString().split('T')[0],
    },
    {
      id: 3,
      title: 'Membuat State Management & Cache',
      description: 'Implementasi useSyncExternalStore dengan localStorage.',
      completed: false,
      createdAt: new Date().toISOString().split('T')[0],
    },
  ];
}
