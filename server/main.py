from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
import os
import re
from database import init_db, save_submission, get_all_submissions

@asynccontextmanager
async def lifespan(app: FastAPI):
    init_db()
    yield

app = FastAPI(lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "https://interview-app-lime-sigma.vercel.app"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

MAX_FILE_SIZE = 50 * 1024 * 1024  # 50 MB
ALLOWED_PREFIXES = ("video/", "audio/")
EMAIL_PATTERN = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")

@app.post("/api/submit")
async def submit_response(
    file: UploadFile = File(...),
    question: str = Form(...),
    candidate_name: str = Form(...),
    candidate_email: str = Form(...)
):
    if not candidate_name.strip():
        raise HTTPException(status_code=400, detail="Candidate name is required")

    if not EMAIL_PATTERN.match(candidate_email.strip()):
        raise HTTPException(status_code=400, detail="A valid email is required")

    if not file.content_type or not file.content_type.startswith(ALLOWED_PREFIXES):
        raise HTTPException(status_code=400, detail="Unsupported file type")

    contents = await file.read()
    if len(contents) > MAX_FILE_SIZE:
        raise HTTPException(status_code=400, detail="File too large")

    file_path = os.path.join(UPLOAD_DIR, file.filename)
    try:
        with open(file_path, "wb") as f:
            f.write(contents)
    except OSError:
        raise HTTPException(status_code=500, detail="Failed to save file")

    save_submission(candidate_name.strip(), candidate_email.strip(), question, file.filename)

    return {"message": "Response submitted successfully", "file": file.filename}

@app.get("/api/submissions")
async def list_submissions():
    return get_all_submissions()