from sqlalchemy import Column, Integer
from app.database import Base

class AdminSettings(Base):
    __tablename__ = "admin_settings"

    id = Column(Integer, primary_key=True, index=True)
    skill_weight = Column(Integer)
    experience_weight = Column(Integer)
    keyword_weight = Column(Integer)
