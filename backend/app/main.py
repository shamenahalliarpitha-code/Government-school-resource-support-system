import os
from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

load_dotenv()

APP_NAME = os.getenv("APP_NAME", "Government School Resource Support System")
API_V1_PREFIX = os.getenv("API_V1_PREFIX", "/api/v1")
RAW_CORS_ORIGINS = os.getenv(
    "CORS_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173"
)
ALLOWED_ORIGINS = [
    origin.strip() for origin in RAW_CORS_ORIGINS.split(",") if origin.strip()
]

app = FastAPI(
    title=APP_NAME,
    version="0.1.0",
    description=(
        "Centralized API connecting government schools with donors, NGOs, "
        "CSR organizations, and administrators."
    ),
    docs_url="/docs",
    redoc_url="/redoc",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/", tags=["System"])
def read_root():
    """Return service metadata and API documentation URLs."""
    return {
        "service": APP_NAME,
        "status": "running",
        "api_base_url": API_V1_PREFIX,
        "docs_url": "/docs",
    }


@app.get(f"{API_V1_PREFIX}/health", tags=["System"])
def health_check():
    """Verify that the GSRSS FastAPI backend is reachable."""
    return {
        "status": "ok",
        "service": APP_NAME,
        "environment": os.getenv("APP_ENV", "development"),
    }
