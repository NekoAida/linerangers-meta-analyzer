from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import engine, Base
import models
from api import rangers, gears, meta, team

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="LINE Rangers Meta Analyzer API",
    description="API for recommending gears and analyzing PvP meta for LINE Rangers.",
    version="1.0.0"
)

# Configure CORS for Frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict this to the Next.js frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(rangers.router)
app.include_router(gears.router)
app.include_router(meta.router)
app.include_router(team.router)

@app.get("/")
def read_root():
    return {"message": "Welcome to LINE Rangers Meta Analyzer API"}
