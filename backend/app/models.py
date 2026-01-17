from sqlalchemy import Column, Integer, String, Text, ForeignKey, DateTime, JSON
from sqlalchemy.sql import func
from app.database import Base

class Job(Base):
    __tablename__ = "jobs"

    id = Column(Integer, primary_key=True)
    title = Column(String, nullable=False)
    description = Column(Text)
    department = Column(String)
    location = Column(String)
    employment_type = Column(String)
    experience_required = Column(Integer)
    responsibilities = Column(JSON)
    required_skills = Column(JSON)
    preferred_skills = Column(JSON)
    created_at = Column(DateTime, server_default=func.now())

class Candidate(Base):
    __tablename__ = "candidates"

    id = Column(Integer, primary_key=True)
    name = Column(String)
    email = Column(String)
    resume_path = Column(String)
    resume_text = Column(Text)
    job_id = Column(Integer, ForeignKey("jobs.id"))
    score = Column(Integer, default=0)
    created_at = Column(DateTime, server_default=func.now())

class AdminSettings(Base):
    __tablename__ = "admin_settings"

    id = Column(Integer, primary_key=True)
    skill_weight = Column(Integer)
    experience_weight = Column(Integer)
    keyword_weight = Column(Integer)
    created_at = Column(DateTime, server_default=func.now())
