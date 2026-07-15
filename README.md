# Interview Studio

A full-stack web application that lets candidates record and submit video/audio interview responses directly from the browser — built with React, FastAPI, and SQLite.

**🔗 Live Demo:** https://interview-app-lime-sigma.vercel.app

**📦 Backend API:** https://interview-app-5fp1.onrender.com/docs

> Note: the backend is hosted on a free tier and spins down after inactivity — the first request may take 30–50 seconds to wake up.

![Interview Studio homepage](docs/image.png)

---

## Features

- Enter your name and email before starting
- View interview questions one at a time
- Record responses using video or audio (browser MediaRecorder API)
- Playback recordings before submitting, with a Retake option
- Submit responses to the backend, validated and persisted in a database
- Navigate between questions with Previous and Next
- Admin/Submission Log page to view all past submissions
- Automated tests on both frontend and backend
- Dockerized for easy setup

---

## Technology Stack

### Frontend
- React + Vite
- Tailwind CSS
- React Router
- Axios
- MediaRecorder API
- Vitest + React Testing Library

### Backend
- FastAPI (Python)
- SQLite
- python-multipart
- Uvicorn
- Pytest

---

## Project Structure
```
interview-app/
│
├── client/                      # React frontend
│   ├── src/
│   │   ├── components/          # VideoRecorder, AudioRecorder, QuestionCard, SubmitButton
│   │   ├── pages/                # Home, Interview, ThankYou, Admin
│   │   ├── hooks/                 # useRecorder
│   │   ├── services/              # api.js
│   │   └── App.jsx
│   └── package.json
│
└── server/                      # FastAPI backend
    ├── main.py
    ├── database.py
    ├── requirements.txt
    ├── test_main.py
    └── uploads/                 # Stored recordings (gitignored)
```

---

## Prerequisites

- Node.js v18 or higher
- Python 3.10 or higher
- npm

---

## Installation & Setup

### 1. Clone the repository
```bash
git clone https://github.com/khushijoshii21/interview-app.git
cd interview-app
```

### 2. Set up the frontend
```bash
cd client
npm install
```

### 3. Set up the backend
```bash
cd ../server
python -m venv venv
# Windows:
venv\Scripts\Activate.ps1
# Mac/Linux:
source venv/bin/activate

pip install -r requirements.txt
```

---

## Running the Application

Two terminals, running simultaneously.

### Terminal 1 — Backend
```bash
cd server
venv\Scripts\Activate.ps1      # Windows
# or: source venv/bin/activate  (Mac/Linux)
uvicorn main:app --reload
```
Backend runs at **http://localhost:8000** (interactive docs at `/docs`)

### Terminal 2 — Frontend
```bash
cd client
npm run dev
```
Frontend runs at **http://localhost:5173**

---

## Running Tests

### Backend
```bash
cd server
venv\Scripts\Activate.ps1
pytest test_main.py -v
```

### Frontend
```bash
cd client
npm test
```

---

## Running with Docker

```bash
docker-compose up --build
```
Frontend: http://localhost:5173 · Backend: http://localhost:8000

---

## API Reference

| Method | Endpoint | Description |
|--------|----------|--------------|
| POST | `/api/submit` | Submit a recorded response |
| GET | `/api/submissions` | Retrieve all past submissions |

### POST `/api/submit` — Request (multipart/form-data)
| Field | Type | Description |
|-------|------|--------------|
| file | File | Recorded audio/video file |
| question | String | The interview question text |
| candidate_name | String | Candidate's name |
| candidate_email | String | Candidate's email |

### POST `/api/submit` — Response
```json
{
  "message": "Response submitted successfully",
  "file": "response.webm"
}
```

### GET `/api/submissions` — Response
```json
[
  {
    "id": 1,
    "candidate_name": "Jane Doe",
    "candidate_email": "jane@example.com",
    "question": "Tell us about yourself.",
    "filename": "response.webm",
    "submitted_at": "2026-07-14T10:32:00+00:00"
  }
]
```

---

## Notes

- Submission metadata is stored in a local SQLite database (`server/interview.db`), created automatically on first run
- Recorded files are saved in `server/uploads/`
- Visit `/admin` on the frontend to view the submission log
- Allow camera/microphone permissions when prompted by the browser