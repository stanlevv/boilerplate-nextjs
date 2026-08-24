# ⚙️ Backend Service — Express.js & TypeScript

<div align="center">

![Node.js](https://img.shields.io/badge/Node.js-v20+-green?style=for-the-badge&logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-4.x-black?style=for-the-badge&logo=express&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?style=for-the-badge&logo=typescript&logoColor=white)
![TSX](https://img.shields.io/badge/Runner-TSX-orange?style=for-the-badge)

</div>

---

## 📖 Ringkasan

Modul Backend dibangun menggunakan **Express.js** dengan **TypeScript** untuk menyediakan API server dan logika bisnis independen. Server ini dikonfigurasi untuk berjalan pada port `5000` secara terpisah dari frontend guna mencegah konflik multi-server.

---

## 🛠️ Fitur & Spesifikasi

- 🚀 **TypeScript Native Execution**: Menggunakan `tsx watch` untuk *instant execution* dan *hot-reload* tanpa perlu compile manual selama masa pengembangan.
- 🔒 **Type Safety**: Dependensi tipe `@types/express` dan `@types/node` terpasang secara komprehensif.
- 📦 **Strict tsconfig.json**:
  - `target: "es2016"`
  - `module: "commonjs"`
  - `rootDir: "./src"`
  - `outDir: "./dist"`
  - `strict: true`

---

## 📂 Struktur Direktori

```text
backend/
├── src/
│   └── index.ts               # Entry point server Express (Port 5000)
├── package.json               # Dependensi & dev scripts
├── tsconfig.json              # Konfigurasi compiler TypeScript
└── .gitignore                 # Ignore node_modules & dist
```

---

## 🔌 API Endpoint

| Method | Endpoint | Deskripsi | Respon Status |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Health check / default route | `"Backend Express (TypeScript) Berhasil Berjalan!"` |

---

## 🚀 Menjalankan Backend

```bash
# 1. Masuk ke direktori backend
cd backend

# 2. Instal dependensi
npm install

# 3. Jalankan development server (hot-reload)
npm run dev

# 4. Compile TypeScript ke JavaScript (dist/)
npm run build
```

Akses API di: **`http://localhost:5000`**
