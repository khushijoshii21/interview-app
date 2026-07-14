import sqlite3
from datetime import datetime, timezone

DB_PATH = "interview.db"

def init_db():
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS submissions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            candidate_name TEXT NOT NULL,
            candidate_email TEXT NOT NULL,
            question TEXT NOT NULL,
            filename TEXT NOT NULL,
            submitted_at TEXT NOT NULL
        )
    """)
    conn.commit()
    conn.close()

def save_submission(candidate_name: str, candidate_email: str, question: str, filename: str):
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute(
        "INSERT INTO submissions (candidate_name, candidate_email, question, filename, submitted_at) VALUES (?, ?, ?, ?, ?)",
        (candidate_name, candidate_email, question, filename, datetime.now(timezone.utc).isoformat())
    )
    conn.commit()
    conn.close()

def get_all_submissions():
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute("""
        SELECT id, candidate_name, candidate_email, question, filename, submitted_at
        FROM submissions ORDER BY id DESC
    """)
    rows = cursor.fetchall()
    conn.close()
    return [
        {
            "id": r[0],
            "candidate_name": r[1],
            "candidate_email": r[2],
            "question": r[3],
            "filename": r[4],
            "submitted_at": r[5]
        }
        for r in rows
    ]