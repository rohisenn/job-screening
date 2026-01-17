from pdfminer.high_level import extract_text
from fastapi import UploadFile
import tempfile
import os

SUPPORTED_TYPES = ["application/pdf", "text/plain"]

def extract_resume_text(file: UploadFile) -> str:
    if file.content_type not in SUPPORTED_TYPES:
        raise ValueError("Unsupported file type")

    # Save temporarily
    with tempfile.NamedTemporaryFile(delete=False) as tmp:
        tmp.write(file.file.read())
        tmp_path = tmp.name

    try:
        if file.content_type == "application/pdf":
            text = extract_text(tmp_path)
        else:
            with open(tmp_path, "r", encoding="utf-8", errors="ignore") as f:
                text = f.read()
    finally:
        os.remove(tmp_path)

    text = text.strip()
    if len(text) < 100:
        raise ValueError("Resume text too short or unreadable")

    return text
