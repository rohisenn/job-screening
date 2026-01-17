from sqlalchemy import Column, Float, Enum, DateTime, ForeignKey
from sqlalchemy.dialects.postgresql import UUID
from datetime import datetime
import uuid
import enum
from app.database import Base

class ScreeningStatus(enum.Enum):
    PENDING = "PENDING"
    SCREENED = "SCREENED"
    REJECTED = "REJECTED"

class Application(Base):
    __tablename__ = "applications"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    job_id = Column(UUID(as_uuid=True), ForeignKey("jobs.id"))
    candidate_id = Column(UUID(as_uuid=True), ForeignKey("candidates.id"))
    match_score = Column(Float)
    screening_status = Column(Enum(ScreeningStatus))
    screened_at = Column(DateTime)
