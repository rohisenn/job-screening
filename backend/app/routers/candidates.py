from fastapi import APIRouter, UploadFile, File, HTTPException, Depends, Form
from sqlalchemy.orm import Session
from app.database import SessionLocal
from app import models, schemas
from typing import List
import os

router = APIRouter(prefix="/candidates", tags=["Candidates"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/upload")
def upload_resume(
    name: str = Form(...),
    email: str = Form(...),
    job_id: int = Form(...),
    file: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    if not file.filename.endswith(('.pdf', '.doc', '.docx')):
        raise HTTPException(status_code=400, detail="Only PDF and Word files are supported")
    
    # Save file
    upload_dir = "uploads"
    os.makedirs(upload_dir, exist_ok=True)
    file_path = os.path.join(upload_dir, f"{name}_{file.filename}")
    
    with open(file_path, "wb") as buffer:
        content = file.file.read()
        buffer.write(content)
    
    candidate = models.Candidate(
        name=name,
        email=email,
        job_id=job_id,
        resume_path=file_path,
        resume_text="Resume text will be extracted here"
    )
    
    db.add(candidate)
    db.commit()
    db.refresh(candidate)
    
    return {
        "message": "Resume uploaded successfully",
        "candidate_id": candidate.id
    }

@router.get("/", response_model=List[schemas.CandidateOut])
def list_candidates(db: Session = Depends(get_db)):
    return db.query(models.Candidate).all()

@router.get("/{candidate_id}", response_model=schemas.CandidateOut)
def get_candidate(candidate_id: int, db: Session = Depends(get_db)):
    return db.query(models.Candidate).filter(models.Candidate.id == candidate_id).first()
