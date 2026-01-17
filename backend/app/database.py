from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base
import os

DATABASE_URL = os.getenv(
    "DATABASE_URL",
    "postgresql://postgres:rohith%40123456@localhost:5432/job_screening"
)

engine = create_engine(DATABASE_URL)

SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine,
)

Base = declarative_base()

# ✅ THIS IS WHAT YOU WERE MISSING
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
