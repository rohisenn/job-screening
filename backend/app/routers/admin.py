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


@router.get("/settings")
def get_settings(db: Session = Depends(get_db)):
    settings = db.query(models.AdminSettings).first()

    # ✅ DO NOT CRASH IF EMPTY
    if not settings:
        return {
            "auto_scoring": True,
            "min_score": 60
        }

    return {
        "auto_scoring": settings.auto_scoring,
        "min_score": settings.min_score
    }


@router.post("/settings")
def save_settings(data: dict, db: Session = Depends(get_db)):
    settings = db.query(models.AdminSettings).first()

    if not settings:
        settings = models.AdminSettings(
            auto_scoring=data.get("auto_scoring", True),
            min_score=data.get("min_score", 60)
        )
        db.add(settings)
    else:
        settings.auto_scoring = data.get("auto_scoring", settings.auto_scoring)
        settings.min_score = data.get("min_score", settings.min_score)

    db.commit()

    return {"message": "Settings saved"}
