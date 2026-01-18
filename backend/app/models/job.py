from sqlalchemy import Column, Integer, String, Text
from sqlalchemy.dialects.postgresql import ARRAY
from app.database import Base

class Job(Base):
    __tablename__ = "jobs"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    description = Column(Text, nullable=False)

    department = Column(String)
    location = Column(String)
    employment_type = Column(String)
    experience_required = Column(Integer)

    responsibilities = Column(ARRAY(String))
    required_skills = Column(ARRAY(String))
    preferred_skills = Column(ARRAY(String))
