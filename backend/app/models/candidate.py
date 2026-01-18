from sqlalchemy import Column, Integer, String, Text, ForeignKey
from app.database import Base

class Candidate(Base):
    __tablename__ = "candidates"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    email = Column(String, nullable=False)
    job_id = Column(Integer, ForeignKey("jobs.id"), nullable=False)

    resume_path = Column(String, nullable=False)
    resume_text = Column(Text)
    score = Column(Integer)
