# Implementation Plan: Tugas #1 & Tugas #2 Frontend-Backend Setup

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Complete Tugas #1 (Express backend on Port 5000 with exact response) and Tugas #2 (Next.js App Router modular todo app under `app/todo-app-01` with `loading.tsx`, `error.tsx`, `layout.tsx`, `page.tsx`, and UI components `TodoForm`, `TodoItem`, `TodoList`).

**Architecture:** Next.js App Router Server Component with artificial delay for loading state fallback, Express TypeScript API on port 5000.

**Tech Stack:** Next.js 14, React 18, TypeScript, Tailwind CSS, Express.js, Node.js.

## Global Constraints
- Express Backend must run on Port `5000` and respond to `GET /` with `"Backend Express (TypeScript) Berhasil Berjalan!"`.
- Next.js Frontend App Router route must be at `src/app/todo-app-01/`.
- `page.tsx` in `todo-app-01` MUST be an `async` React Server Component (no `"use client"`) with a 3-second artificial delay (`await new Promise(...)`).
- `error.tsx` MUST have `"use client"` at line 1.
- Components must be modularized into `src/components/TodoForm.tsx`, `src/components/TodoItem.tsx`, `src/components/TodoList.tsx`.

---

### Task 1: Update Express Backend (Port 5000 & Response)

**Files:**
- Modify: `backend/src/index.ts`

- [ ] **Step 1: Update `backend/src/index.ts`**
  Set port to `5000` and add `GET /` returning `"Backend Express (TypeScript) Berhasil Berjalan!"`.

---

### Task 2: Create Modular UI Components

**Files:**
- Create: `frontend/src/components/TodoForm.tsx`
- Create: `frontend/src/components/TodoItem.tsx`
- Create: `frontend/src/components/TodoList.tsx`

- [ ] **Step 1: Create `TodoForm.tsx`**
- [ ] **Step 2: Create `TodoItem.tsx`**
- [ ] **Step 3: Create `TodoList.tsx`**

---

### Task 3: Setup App Router Route (`app/todo-app-01/`)

**Files:**
- Create: `frontend/src/app/todo-app-01/layout.tsx`
- Create: `frontend/src/app/todo-app-01/loading.tsx`
- Create: `frontend/src/app/todo-app-01/error.tsx`
- Create: `frontend/src/app/todo-app-01/page.tsx`

- [ ] **Step 1: Create `layout.tsx`**
- [ ] **Step 2: Create `loading.tsx`** with stylized spinner/skeleton fallback (3-second trigger).
- [ ] **Step 3: Create `error.tsx`** with `"use client"` and reset error handler.
- [ ] **Step 4: Create `page.tsx`** as async RSC with 3000ms delay importing `TodoForm`, `TodoList`, `TodoItem`.

---

### Task 4: Update Root Landing Page & Push Changes to GitHub

**Files:**
- Modify: `frontend/src/app/page.tsx`

- [ ] **Step 1: Update home page with navigation to `/todo-app-01` and backend indicator**
- [ ] **Step 2: Commit and push changes to GitHub**
