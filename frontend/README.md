# 🌐 Frontend Service — Next.js & cmlabs Guidelines

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?style=for-the-badge&logo=typescript&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-4.x-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![cmlabs UI](https://img.shields.io/badge/cmlabs-Design_Tokens-1f95f5?style=for-the-badge)

</div>

---

## 📖 Ringkasan

Modul Frontend dibangun menggunakan **Next.js (App Router)** yang mengadopsi prinsip **Clean Architecture** dan **Server-Driven UI**. Antarmuka dikustomisasi menggunakan token desain dan komponen resmi dari [guidelines.cmlabs.dev](https://guidelines.cmlabs.dev/).

---

## 🛠️ Fitur Utama Tugas #3

- ⚡ **App Router Architecture**: Memanfaatkan fitur bawaan Next.js (`layout.tsx`, `loading.tsx`, `error.tsx`, Route Handlers).
- 🧩 **Modular Reusable Components**:
  - `TodoForm.tsx`: Komponen input interaktif berbasis *"use client"* dengan validasi dinamis.
  - `TodoItem.tsx`: Visualisasi item tugas individual dengan checkbox dan dynamic line-through styling.
  - `TodoList.tsx`: State list renderer dengan empty state handling.
  - `TodoStateOnlyApp.tsx`: In-memory parent state manager container.
- 💾 **Persistent Caching (`useSyncExternalStore`)**:
  - `useLocalStorage.ts`: Custom hook untuk sinkronisasi state React dengan `localStorage` browser tanpa masalah *hydration mismatch* serta mendukung sinkronisasi multi-tab secara real-time.
  - `TodoCachedApp.tsx`: Caching container dengan tombol reset data dan indikator status cache.
- 🌐 **External API Integration & BFF**:
  - `services/api.ts` & `services/todoService.ts`: Koneksi dan service layer ke DummyJSON API.
  - `lib/tasks.ts`: Adapter layer transformasi data.
  - `app/api/todos/route.ts` & `app/api/todos/[id]/route.ts`: Internal Backend for Frontend (BFF) endpoints.
  - `ApiTodoList.tsx`: UI dengan implementasi **Optimistic Update** pada checklist.

---

## 📂 Struktur Direktori

```text
frontend/
├── app/
│   ├── api/                   # BFF API Route Handlers (/api/todos, /api/todos/[id])
│   ├── api-todos/             # Rute UI DummyJSON API dengan Optimistic Updates
│   ├── cached/                # Rute UI Caching LocalStorage
│   ├── components/            # Komponen modular UI (TodoForm, TodoItem, TodoList, TodoStateOnlyApp, UI)
│   ├── globals.css            # TailwindCSS & cmlabs theme tokens
│   ├── layout.tsx             # Root layout & Satoshi font
│   ├── loading.tsx            # Fallback loading skeleton
│   ├── error.tsx              # Error boundary
│   └── page.tsx               # Server Component Halaman Utama
├── hooks/
│   └── useLocalStorage.ts     # Custom hook caching useSyncExternalStore
├── lib/
│   ├── tasks.ts               # Business logic & data adapter
│   ├── todos.ts               # Mock initial todos
│   └── utils.ts               # Helper cn (clsx + tailwind-merge)
├── services/
│   ├── api.ts                 # Generic fetch client & ApiError
│   └── todoService.ts         # DummyJSON CRUD operations
├── types/
│   ├── api-todo.ts            # Type definitions API & TaskItem
│   └── todo.ts                # Type definitions Todo
├── public/fonts/              # Font Satoshi resmi
├── styles/                    # cmlabs-theme.css
├── package.json
└── tsconfig.json
```

---

## 🚀 Menjalankan Frontend

```bash
# 1. Masuk ke direktori frontend
cd frontend

# 2. Instal dependensi
npm install

# 3. Jalankan development server
npm run dev
```

Akses aplikasi di: **`http://localhost:3000`**
