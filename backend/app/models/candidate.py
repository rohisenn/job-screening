from sqlalchemy import Column, Integer, String, Text, ForeignKey
from app.database import Base

class Candidate(Base):
    __tablename__ = "candidates"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String)
    email = Column(String)
    resume_text = Column(Text)
    job_id = Column(Integer, ForeignKey("jobs.id"))
    score = Column(Integer, default=0)
