from datetime import datetime, timezone
from fastapi import APIRouter
from pydantic import BaseModel

from app.core.config import get_settings

router = APIRouter(tags=["Health"])


class HealthResponse(BaseModel):
    """Structured health check response schema."""

    status: str
    service: str
    environment: str
    timestamp: str


@router.get("/health", response_model=HealthResponse, summary="Service Health Check")
async def health_check() -> HealthResponse:
    """Verify that the VYORA AI FastAPI server is running."""
    settings = get_settings()
    return HealthResponse(
        status="ok",
        service="vyora-ai-api",
        environment=settings.app_env,
        timestamp=datetime.now(timezone.utc).isoformat(),
    )
