import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from db import Base, engine
from auth import router as auth_router

load_dotenv()

origins = [o.strip() for o in os.getenv("CORS_ORIGINS", "").split(",") if o.strip()]

app = FastAPI(title="DWB API")

if origins:
    app.add_middleware(
        CORSMiddleware,
        allow_origins=origins,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

# Create tables (for simple start-up; later use Alembic)
Base.metadata.create_all(bind=engine)

@app.get("/")
def root():
    return {"ok": True}

app.include_router(auth_router)
