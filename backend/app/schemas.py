from pydantic import BaseModel, ConfigDict
from typing import List, Optional


class JobCreate(BaseModel):
    title: str
    description: str
    department: Optional[str] = None
    location: Optional[str] = None
    employment_type: Optional[str] = None
    experience_required: Optional[int] = None
    responsibilities: List[str] = []
    required_skills: List[str] = []
    preferred_skills: List[str] = []


class JobOut(JobCreate):
    id: int

    model_config = ConfigDict(from_attributes=True)


class CandidateOut(BaseModel):
    id: int
    name: Optional[str] = None
    email: Optional[str] = None
    score: Optional[int] = 0
    job_id: Optional[int] = None

    model_config = ConfigDict(from_attributes=True)


class AdminSettingsIn(BaseModel):
    skill_weight: int
    experience_weight: int
    keyword_weight: int


class AdminSettingsOut(AdminSettingsIn):
    id: int

    model_config = ConfigDict(from_attributes=True)
