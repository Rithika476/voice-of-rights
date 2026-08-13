# Voice of Rights

> Know Your Rights. Access Your Benefits. Empower Your Future.

A multilingual AI-powered web platform designed to empower women in rural and semi-urban areas with access to legal rights, government welfare schemes, emergency helplines, and AI-powered multilingual assistance.

---

## Project Structure

```
voice-of-rights/
├── frontend/       # React + Vite + Tailwind CSS
├── backend/        # Node.js + Express (MVC)
├── ai-module/      # Python + FastAPI + ChromaDB + Ollama
└── database/       # MongoDB seed scripts and data
```

---

## Quick Start

### Prerequisites
- Node.js >= 18
- Python >= 3.10
- MongoDB (local, port 27017)
- Ollama installed and running

### 1. Frontend
```bash
cd frontend
npm install
npm run dev
# Runs on http://localhost:5173
```

### 2. Backend
```bash
cd backend
npm install
npm run dev
# Runs on http://localhost:5000
```

### 3. AI Module
```bash
cd ai-module
python -m venv venv
venv\Scripts\activate       # Windows
source venv/bin/activate    # macOS/Linux
pip install -r requirements.txt
uvicorn app:app --reload --port 8000
# Runs on http://localhost:8000
```

### 4. Ollama Model
```bash
ollama pull qwen2.5:7b
# Runs on http://localhost:11434
```

### 5. Seed Database
```bash
cd backend
npm run seed
```

---

## Service Ports

| Service          | Port  |
|------------------|-------|
| Frontend (Vite)  | 5173  |
| Backend (Express)| 5000  |
| AI Module (FastAPI)| 8000 |
| Ollama           | 11434 |
| MongoDB          | 27017 |

---

## Tech Stack

| Layer      | Technology                              |
|------------|-----------------------------------------|
| Frontend   | React 18, Vite, Tailwind CSS, react-i18next |
| Backend    | Node.js, Express.js, Mongoose           |
| Database   | MongoDB (local), ChromaDB               |
| AI Runtime | Ollama + Qwen2.5                        |
| Translation| Bhashini API / LibreTranslate           |

---

## Languages Supported
English · Tamil · Hindi · Telugu · Kannada · Malayalam

---

## License
MIT
