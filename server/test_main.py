import pytest
from fastapi.testclient import TestClient
from main import app
from database import init_db
import os
import io

client = TestClient(app)

def setup_module():
    init_db()

def test_submit_response_success():
    file_content = b"fake video content"
    file = io.BytesIO(file_content)

    response = client.post(
        "/api/submit",
        files={"file": ("test_response.webm", file, "video/webm")},
        data={
            "question": "Tell us about yourself",
            "candidate_name": "Test Candidate",
            "candidate_email": "test@example.com"
        }
    )

    assert response.status_code == 200
    assert response.json()["message"] == "Response submitted successfully"
    assert response.json()["file"] == "test_response.webm"

def test_submit_response_saves_file():
    file_content = b"fake video content"
    file = io.BytesIO(file_content)

    client.post(
        "/api/submit",
        files={"file": ("test_save.webm", file, "video/webm")},
        data={
            "question": "What are your strengths?",
            "candidate_name": "Test Candidate",
            "candidate_email": "test@example.com"
        }
    )

    assert os.path.exists("uploads/test_save.webm")

def test_submit_response_missing_file():
    response = client.post(
        "/api/submit",
        data={
            "question": "Tell us about yourself",
            "candidate_name": "Test Candidate",
            "candidate_email": "test@example.com"
        }
    )

    assert response.status_code == 422

def test_submit_response_missing_question():
    file_content = b"fake video content"
    file = io.BytesIO(file_content)

    response = client.post(
        "/api/submit",
        files={"file": ("test_response.webm", file, "video/webm")},
        data={
            "candidate_name": "Test Candidate",
            "candidate_email": "test@example.com"
        }
    )

    assert response.status_code == 422

def test_submit_response_invalid_email():
    file_content = b"fake video content"
    file = io.BytesIO(file_content)

    response = client.post(
        "/api/submit",
        files={"file": ("test_response.webm", file, "video/webm")},
        data={
            "question": "Tell us about yourself",
            "candidate_name": "Test Candidate",
            "candidate_email": "not-an-email"
        }
    )

    assert response.status_code == 400

def test_uploads_directory_exists():
    assert os.path.exists("uploads")

def test_list_submissions():
    response = client.get("/api/submissions")
    assert response.status_code == 200
    assert isinstance(response.json(), list)