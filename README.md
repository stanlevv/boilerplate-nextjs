# 🚀 Fullstack Next.js & Express.js Boilerplate — Tugas #3

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-4.x-black?style=for-the-badge&logo=express&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?style=for-the-badge&logo=typescript&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-4.x-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![cmlabs Guidelines](https://img.shields.io/badge/Design_System-cmlabs_UI-1f95f5?style=for-the-badge)

<p align="center">
  <b>Implementasi State Management, Persistent Caching (useSyncExternalStore), BFF Route Handlers, dan External API Integration (DummyJSON) pada Next.js App Router.</b>
</p>

[Frontend Documentation](./frontend/README.md) • [Backend Documentation](./backend/README.md) • [Live Guidelines](https://guidelines.cmlabs.dev/)

</div>

---

## 📌 Ringkasan Tugas #3

Proyek ini telah mengimplementasikan 3 pendekatan arsitektur modern dalam pengelolaan state dan data fetching:
1. **In-Memory State Management (`/`)**: Pengelolaan state lokal terisolasi menggunakan React `useState` dengan form validasi dinamis, checkbox interaktif, dan animasi line-through.
2. **Persistent Caching (`/cached`)**: Sinkronisasi state lokal dengan `localStorage` browser menggunakan hook modern `useSyncExternalStore` (bebas dari error *hydration mismatch*) dilengkapi listener multi-tab dan fitur reset cache.
3. **Backend for Frontend (BFF) & External API (`/api-todos` & `/api/todos`)**: Integrasi API eksternal DummyJSON, implementasi adapter layer, API Route Handlers internal, serta **Optimistic UI Updates** pada sisi client.

---

## 🏛️ Arsitektur Sistem

```text
BOILERPLATE-NEXTJS/
├── 📂 frontend/                     # Next.js App Router (Port 3000)
│   ├── 📂 app/                      
│   │   ├── 📂 api/                  # Internal BFF Route Handlers
│   │   │   └── 📂 todos/            # /api/todos & /api/todos/[id]
│   │   ├── 📂 api-todos/            # Rute UI DummyJSON dengan Optimistic Updates
│   │   ├── 📂 cached/               # Rute UI Caching LocalStorage
│   │   ├── 📂 components/           # Reusable UI (TodoForm, TodoItem, TodoList, TodoStateOnlyApp)
│   │   ├── layout.tsx               # Root Layout + Satoshi Variable Font
│   │   ├── globals.css              # TailwindCSS + cmlabs theme tokens
│   │   └── page.tsx                 # Server Component Halaman Utama (In-Memory)
│   ├── 📂 hooks/                    # Custom Hook (useLocalStorage via useSyncExternalStore)
│   ├── 📂 lib/                      # Business logic, tasks adapter, utils
│   ├── 📂 services/                 # API client & DummyJSON service layer
│   ├── 📂 types/                    # TypeScript interfaces & types (Todo, ApiTodo, TaskItem)
│   ├── 📂 public/fonts/             # Official Satoshi Fonts
│   └── 📂 styles/                   # cmlabs-theme.css (Tokens & Colors)
│
└── 📂 backend/                      # Express.js Server (Port 5000)
    ├── 📂 src/
    │   └── index.ts                 # Express server entrypoint
    ├── package.json                 # Scripts ("dev": "tsx watch src/index.ts")
    └── tsconfig.json                # TypeScript target configuration
```

---

## ⚡ Quick Start

### 1. Menjalankan Backend (Express.js)
```bash
cd backend
npm install
npm run dev
```
> 🟢 **Backend berjalan di:** [http://localhost:5000](http://localhost:5000)

### 2. Menjalankan Frontend (Next.js)
```bash
cd frontend
npm install
npm run dev
```
> 🔵 **Frontend berjalan di:** [http://localhost:3000](http://localhost:3000)

---

## 🌐 Daftar Rute Halaman & Endpoint

| URL | Deskripsi | Tipe |
|---|---|---|
| `http://localhost:3000/` | Halaman Todo List In-Memory State | Server Component + Client State |
| `http://localhost:3000/cached` | Halaman Todo List Caching `localStorage` | Persistent `useSyncExternalStore` |
| `http://localhost:3000/api-todos` | Halaman Todo List DummyJSON API | Optimistic UI Update |
| `http://localhost:3000/api/todos` | Internal BFF Endpoint: List & Create Task | API Route (GET/POST) |
| `http://localhost:3000/api/todos/:id` | Internal BFF Endpoint: Get Task By ID | API Route (GET) |

---

## 📋 Deliverable & Compliance Checklist

- [x] **Konfigurasi Global Theme**: Import TailwindCSS, `cmlabs-theme.css`, dan font family Satoshi.
- [x] **In-Memory State**: `TodoForm` (controlled & disabled validation), `TodoItem` (checkbox & dynamic line-through), `TodoList` (.map & empty state), `TodoStateOnlyApp`.
- [x] **Local Storage Caching**: Custom hook `useLocalStorage` dengan `useSyncExternalStore` (sinkronisasi multi-tab & bebas hydration mismatch), indikator status cache pulse, dan tombol reset cache.
- [x] **External API & Service Layer**: `types/api-todo.ts`, `services/api.ts` (generic client & error handling), `services/todoService.ts` (CRUD).
- [x] **Adapter & Business Logic**: `lib/tasks.ts` (`formatApiTodoToTask`, `getTasks`, `getTaskById`, `getTaskStats`).
- [x] **Internal BFF Route Handlers**: `app/api/todos/route.ts` (paginasi & latency) & `app/api/todos/[id]/route.ts` (404/500 handling).
- [x] **Optimistic UI Update**: `app/api-todos/components/ApiTodoList.tsx` respons instan pada UI saat toggle checklist.

---

<div align="center">
  <sub>Built with ❤️ by Diego Armando • 2026</sub>
</div>
