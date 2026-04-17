"""ShelfIQ — AI-Powered Retail Intelligence Platform.

Main FastAPI application entry point. Serves the API backend
and the built React frontend as static files.
"""

import os
import logging
from pathlib import Path
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from fastapi.middleware.cors import CORSMiddleware

from app.routers import recommendations, inventory, analytics, chat

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Application startup and shutdown events."""
    logger.info("🧠 ShelfIQ is starting up...")
    logger.info(f"   Groq AI Hub: {'✅ Configured' if os.environ.get('GROQ_API_KEY') else '⚠️  Not set (using mock responses)'}")
    yield
    logger.info("ShelfIQ shutting down.")


app = FastAPI(
    title="ShelfIQ",
    description="AI-Powered Retail Intelligence Platform — Smart recommendations, demand forecasting, sentiment analysis, and conversational shopping assistance powered by Google Gemini.",
    version="1.0.0",
    lifespan=lifespan,
)

# CORS for local development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register API routers
app.include_router(recommendations.router)
app.include_router(inventory.router)
app.include_router(analytics.router)
app.include_router(chat.router)


# Health check
@app.get("/api/health")
async def health_check():
    return {
        "status": "healthy",
        "service": "ShelfIQ",
        "version": "1.0.0",
        "ai_enabled": bool(os.environ.get("GROQ_API_KEY")),
        "model": "Llama-3.3-70B"
    }


# Serve React frontend (production)
FRONTEND_BUILD_DIR = Path(__file__).parent.parent / "frontend" / "dist"

if FRONTEND_BUILD_DIR.exists():
    app.mount("/assets", StaticFiles(directory=str(FRONTEND_BUILD_DIR / "assets")), name="static-assets")

    @app.get("/{full_path:path}")
    async def serve_frontend(full_path: str):
        """Serve React SPA — all non-API routes return index.html."""
        file_path = FRONTEND_BUILD_DIR / full_path
        if file_path.exists() and file_path.is_file():
            return FileResponse(str(file_path))
        return FileResponse(str(FRONTEND_BUILD_DIR / "index.html"))
else:
    @app.get("/")
    async def root():
        return {
            "message": "ShelfIQ API is running. Frontend not built yet.",
            "docs": "/docs",
            "api_routes": [
                "/api/health",
                "/api/analytics/dashboard",
                "/api/recommendations/?customer_id=CUST001",
                "/api/inventory/",
                "/api/inventory/alerts",
                "/api/analytics/sentiment",
                "/api/analytics/forecast/PRD001",
                "/api/chat/suggestions",
            ]
        }


if __name__ == "__main__":
    import uvicorn
    port = int(os.environ.get("PORT", 8080))
    uvicorn.run("app.main:app", host="0.0.0.0", port=port, reload=True)
