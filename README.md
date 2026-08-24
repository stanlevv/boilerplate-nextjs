# 🚀 Fullstack Next.js & Express.js Boilerplate

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-4.x-black?style=for-the-badge&logo=express&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?style=for-the-badge&logo=typescript&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-4.x-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![cmlabs Guidelines](https://img.shields.io/badge/Design_System-cmlabs_UI-1f95f5?style=for-the-badge)

<p align="center">
  <b>Modern Fullstack Architecture with Separation of Concerns, Next.js App Router, and cmlabs Base Guidelines.</b>
</p>

[Frontend Documentation](./frontend/README.md) • [Backend Documentation](./backend/README.md) • [Live Guidelines](https://guidelines.cmlabs.dev/)

</div>

---

## 📌 Project Overview

Proyek ini dibangun sebagai fondasi awal aplikasi web modern dengan memisahkan environment secara jelas:
- **Frontend (`/frontend`)**: Menggunakan **Next.js (App Router)** yang terintegrasi penuh dengan sistem token desain, tipografi Satoshi, dan komponen UI resmi dari [cmlabs Base Guidelines](https://guidelines.cmlabs.dev/).
- **Backend (`/backend`)**: Menggunakan **Express.js (TypeScript)** dengan *hot-reload execution* menggunakan `tsx` pada port terisolasi.

---

## 🏛️ System Architecture

```text
BOILERPLATE-NEXTJS/
├── 📂 frontend/               # Next.js App Router (Port 3000)
│   ├── 📂 app/                # Layout, Loading Skeleton, Error Boundary, & Routes
│   │   ├── 📂 components/     # Modular Reusable UI (TodoForm, TodoItem, TodoList)
│   │   ├── 📂 todo-list/      # Server Component Route Demo
│   │   ├── layout.tsx         # Root Layout + Satoshi Variable Font
│   │   ├── loading.tsx        # Fallback UI Skeleton
│   │   ├── error.tsx          # Client-side Error Boundary
│   │   └── page.tsx           # Async Server Component (Hero + Preview Card)
│   ├── 📂 lib/                # Utility helpers (cn, clsx, tailwind-merge)
│   ├── 📂 public/fonts/       # Official Satoshi Fonts
│   └── 📂 styles/             # cmlabs-theme.css (Tokens & Colors)
│
└── 📂 backend/                # Express.js Server (Port 5000)
    ├── 📂 src/
    │   └── index.ts           # Express server entrypoint
    ├── package.json           # Scripts ("dev": "tsx watch src/index.ts")
    └── tsconfig.json          # TypeScript target configuration
```

---

## ⚡ Quick Start

### 1. Prasyarat
Pastikan runtime **Node.js** (v18.x atau v20.x+) dan **npm** sudah terpasang:
```bash
node -v
npm -v
```

### 2. Menjalankan Backend (Express.js)
Buka Terminal 1:
```bash
cd backend
npm install
npm run dev
```
> 🟢 **Backend berjalan di:** [http://localhost:5000](http://localhost:5000)

### 3. Menjalankan Frontend (Next.js)
Buka Terminal 2:
```bash
cd frontend
npm install
npm run dev
```
> 🔵 **Frontend berjalan di:** [http://localhost:3000](http://localhost:3000)

---

## 🎨 cmlabs UI Integration

Frontend dilengkapi dengan CLI generator dan design tokens dari cmlabs:

```bash
# Cek daftar komponen yang tersedia
cd frontend
npx cmlabs-ui list

# Tambah komponen baru ke proyek
npx cmlabs-ui add <nama-komponen>
```

---

## 📋 Deliverable & Task Compliance

- [x] **Multi-Server Separation**: Frontend (Port 3000) dan Backend (Port 5000) berjalan paralel tanpa konflik.
- [x] **App Router Special Files**: Penerapan `layout.tsx`, `loading.tsx` (Skeleton), `error.tsx` (`"use client"`).
- [x] **React Server Component (RSC)**: Halaman utama bersifat asinkron tanpa `"use client"` dengan modularisasi pecahan UI.
- [x] **cmlabs Design Tokens**: Skala warna (10–130), tipografi Satoshi, elevasi bayangan, dan rounded scale.

---

<div align="center">
  <sub>Built with ❤️ by Diego Armando • 2026</sub>
</div>
