from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import SessionLocal
from app import models, schemas

router = APIRouter(prefix="/admin", tags=["Admin"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/settings")
def save_settings(data: schemas.AdminSettingsIn, db: Session = Depends(get_db)):
    settings = models.AdminSettings(**data.dict())
    db.add(settings)
    db.commit()
    return {"status": "saved"}

@router.get("/settings", response_model=schemas.AdminSettingsOut)
def get_settings(db: Session = Depends(get_db)):
    settings = db.query(models.AdminSettings).order_by(models.AdminSettings.id.desc()).first()
    if not settings:
        return models.AdminSettings(skill_weight=40, experience_weight=30, keyword_weight=30)
    return settings
