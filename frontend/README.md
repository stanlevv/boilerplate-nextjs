# 🌐 Frontend Service — Next.js & cmlabs Guidelines

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?style=for-the-badge&logo=typescript&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-4.x-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![cmlabs UI](https://img.shields.io/badge/cmlabs-Design_Tokens-1f95f5?style=for-the-badge)

</div>

---

## 📖 Ringkasan

Modul Frontend dibangun menggunakan **Next.js (App Router)** yang mengadopsi prinsip **Clean Architecture** dan **Server-Driven UI**. Antarmuka dikustomisasi menggunakan token desain dan komponen resmi dari [guidelines.cmlabs.dev](https://guidelines.cmlabs.dev/).

---

## 🛠️ Fitur Utama

- ⚡ **App Router Architecture**: Memanfaatkan fitur bawaan Next.js (`layout.tsx`, `loading.tsx`, `error.tsx`).
- 🧩 **Modular Reusable Components**:
  - `TodoForm.tsx`: Komponen input interaktif berbasis *"use client"*.
  - `TodoItem.tsx`: Visualisasi item tugas terisolasi.
  - `TodoList.tsx`: State manager daftar tugas di sisi klien.
- 🎨 **cmlabs Design System Integration**:
  - **Color Palette Scale (10 → 130)**: `primary`, `yellow`, `success`, `danger`, `purple`, `gray`, `dark`.
  - **Typography**: Local font **Satoshi Variable** terintegrasi via `next/font/local`.
  - **Elevation & Radius**: `shadow-smooth`, `shadow-card`, `radius-sm`, `radius-md`, `radius-lg`.
- 🔄 **CLI Component Management**: Terhubung dengan CLI `npx cmlabs-ui`.

---

## 📂 Struktur Direktori

```text
frontend/
├── app/
│   ├── components/
│   │   ├── cards/             # Preview Component Cards (Team Plan)
│   │   ├── todo-list/         # Modular Todo UI exports
│   │   ├── ui/                # cmlabs-ui Base Components (button, badge, input, checkbox, skeleton, dll.)
│   │   ├── TodoForm.tsx       # Form input tugas baru
│   │   ├── TodoItem.tsx       # Item tugas individual
│   │   └── TodoList.tsx       # State & List renderer
│   ├── todo-list/
│   │   └── page.tsx           # Route demo Todo List
│   ├── globals.css            # Import TailwindCSS & cmlabs-theme.css
│   ├── layout.tsx             # Root layout & Satoshi font definition
│   ├── loading.tsx            # Fallback loading skeleton (RSC)
│   ├── error.tsx              # Error boundary ("use client")
│   └── page.tsx               # Async Server Component Landing Page
├── lib/
│   └── utils.ts               # Helper cn (clsx + tailwind-merge)
├── public/
│   └── fonts/satoshi/         # Asset font Satoshi resmi cmlabs
├── styles/
│   └── cmlabs-theme.css       # Token CSS variables cmlabs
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

# 4. Build untuk produksi
npm run build
```

Akses aplikasi di: **`http://localhost:3000`**

---

## 💡 CLI cmlabs-ui

Untuk melihat dan menambahkan komponen baru dari cmlabs library:

```bash
# Lihat daftar komponen
npx cmlabs-ui list

# Tambah komponen tertentu
npx cmlabs-ui add <nama-komponen>
```
