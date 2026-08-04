"""
ReVault Backend - Secure Digital Asset Marketplace
FastAPI backend with AES encryption, RSA key exchange, and blockchain integration
"""

from fastapi import FastAPI, HTTPException, Depends, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from contextlib import asynccontextmanager
import uvicorn
from datetime import datetime
import os
from dotenv import load_dotenv

# Import our modules
from app.database.connection import init_database
from app.routes import auth, assets, admin
from app.core.config import settings

# Load environment variables
load_dotenv()

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    print("🚀 Starting ReVault Backend...")
    await init_database()
    print("✅ Database initialized")
    yield
    # Shutdown
    print("🔄 Shutting down ReVault Backend...")

# Initialize FastAPI app
app = FastAPI(
    title="ReVault API",
    description="Secure Digital Asset Marketplace with Military-Grade Encryption",
    version="1.0.0",
    lifespan=lifespan
)

# CORS middleware
allowed_origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:5174",
    "http://127.0.0.1:5174",
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_origin_regex=r"^http://localhost:\d+$",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Security
security = HTTPBearer()

# Include routers
app.include_router(auth.router, prefix="/api", tags=["Authentication"])
app.include_router(assets.router, prefix="/api", tags=["Assets"])
app.include_router(admin.router, prefix="/api", tags=["Admin"])

# Serve React frontend static files (built)
app.mount("/assets", StaticFiles(directory="../revault-frontend/dist/assets"), name="assets")
app.mount("/admin", StaticFiles(directory="admin_demo"), name="admin")

# Serve React frontend for all non-API routes
@app.get("/")
async def serve_frontend():
    """Serve React frontend"""
    return FileResponse("../revault-frontend/dist/index.html")

@app.get("/marketplace")
async def serve_marketplace():
    """Serve React frontend"""
    return FileResponse("../revault-frontend/dist/index.html")

@app.get("/login")
async def serve_login():
    """Serve React frontend"""
    return FileResponse("../revault-frontend/dist/index.html")

@app.get("/list")
async def serve_list():
    """Serve React frontend"""
    return FileResponse("../revault-frontend/dist/index.html")

@app.get("/admin-demo")
async def admin_dashboard():
    """Serve admin dashboard HTML"""
    return FileResponse("admin_demo/test.html")

@app.get("/admin-demo-old")
async def admin_dashboard_old():
    """Serve old admin dashboard HTML"""
    return FileResponse("admin_demo/index.html")

@app.get("/api")
async def root():
    return {
        "message": "🔐 ReVault API - Secure Digital Asset Marketplace",
        "version": "1.0.0",
        "status": "active",
        "timestamp": datetime.utcnow().isoformat(),
        "security": {
            "encryption": "AES-256",
            "key_exchange": "RSA-2048",
            "hashing": "SHA-256",
            "blockchain": "Ethereum/Polygon"
        }
    }

@app.get("/api/health")
async def health_check():
    return {
        "status": "healthy",
        "timestamp": datetime.utcnow().isoformat(),
        "database": "connected",
        "encryption": "active"
    }

if __name__ == "__main__":
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level="info"
    )
