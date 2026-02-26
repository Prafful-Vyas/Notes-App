# 📝 Notes App — Full Stack (React + FastAPI)

A modern full-stack Notes application built using:

* ⚡ **Frontend:** React (Vite + TypeScript + Tailwind CSS)
* 🚀 **Backend:** FastAPI
* 🗄️ **Database:** SQLite
* 🔗 REST API architecture

This project demonstrates full-stack development with modern tooling, type safety, and clean API design.

---

# 🚀 Features

* ✅ Create notes
* ✅ View all notes
* ✅ Delete notes
* ✅ Responsive UI (Tailwind CSS)
* ✅ Type-safe frontend (TypeScript)
* ✅ FastAPI REST backend
* ✅ SQLAlchemy ORM
* ✅ uv-based dependency management

---

# 🏗️ Project Structure

```
notes-app/
│
├── backend/
│   ├── main.py
│   ├── models.py
│   ├── schemas.py
│   ├── database.py
│   ├── pyproject.toml
│   └── uv.lock
│
└── frontend/
    ├── src/
    │   ├── App.tsx
    │   ├── main.tsx
    │   └── index.css
    ├── package.json
    └── vite.config.ts
```

---

# 🔥 Backend Setup (FastAPI + uv)

## 1️⃣ Install uv (if not installed)

```bash
curl -Ls https://astral.sh/uv/install.sh | sh
```

Or via pip:

```bash
pip install uv
```

---

## 2️⃣ Install Dependencies

Inside the backend folder:

```bash
cd backend
uv sync
```

This installs dependencies from `pyproject.toml` and `uv.lock`.

---

## 3️⃣ Run the Server

```bash
uv run uvicorn main:app --reload
```

Backend runs at:

```
http://127.0.0.1:8000
```

API docs available at:

```
http://127.0.0.1:8000/docs
```

---

# 🎨 Frontend Setup (Vite + React + TypeScript)

## 1️⃣ Install Dependencies

```bash
cd frontend
npm install
```

## 2️⃣ Run Dev Server

```bash
npm run dev
```

Frontend runs at:

```
http://localhost:5173
```

---

# 🔌 API Endpoints

| Method | Endpoint      | Description   |
| ------ | ------------- | ------------- |
| POST   | `/notes`      | Create note   |
| GET    | `/notes`      | Get all notes |
| DELETE | `/notes/{id}` | Delete note   |

---

# 🧠 Tech Stack

## Frontend

* React
* TypeScript
* Vite
* Tailwind CSS
* Axios

## Backend

* FastAPI
* SQLAlchemy
* Pydantic
* SQLite
* uv (Python dependency manager)

---

# 🧪 Future Improvements

* 🔐 JWT Authentication
* ✏️ Edit notes
* 🔎 Search functionality
* 🌙 Dark mode
* 📦 Docker support
* ☁️ Deployment (AWS / Render / Vercel)
* 🧪 Pytest for backend