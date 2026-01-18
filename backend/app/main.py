from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import engine
from app.models import Base
from app.routers import jobs, candidates, admin

# ✅ CREATE TABLES ON STARTUP
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Job Screening API",
    version="0.1.0"
)

# ✅ CORS (React needs this, period)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ✅ ROUTERS
app.include_router(jobs.router)
app.include_router(candidates.router)
app.include_router(admin.router)

# ✅ HEALTH CHECK
@app.get("/health", tags=["Health"])
def health():
    return {"status": "ok"}
