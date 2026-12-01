from datetime import UTC, datetime
from typing import Literal

from fastapi import APIRouter, Response, status
from pydantic import BaseModel

from cognicwium.core.config import get_settings
from cognicwium.db.session import check_database_health

router = APIRouter(prefix="/health", tags=["Health"])


class HealthStatusResponse(BaseModel):
    """Liveness health-check response."""

    status: Literal["ok", "degraded"]
    service: str
    version: str
    environment: str
    timestamp: datetime


class ReadinessCheckItem(BaseModel):
    """Individual dependency readiness status."""

    status: Literal["ok", "error"]
    latency_ms: float | None = None
    detail: str | None = None


class ReadinessChecks(BaseModel):
    """Dependency checks map."""

    database: ReadinessCheckItem


class ReadinessResponse(BaseModel):
    """Readiness health-check response including database connectivity."""

    status: Literal["ready", "not_ready"]
    service: str
    version: str
    checks: ReadinessChecks
    timestamp: datetime


@router.get("", response_model=HealthStatusResponse, summary="Liveness check")
async def health_check() -> HealthStatusResponse:
    """Return basic service liveness status."""
    settings = get_settings()
    return HealthStatusResponse(
        status="ok",
        service=settings.app_name,
        version=settings.app_version,
        environment=settings.app_env,
        timestamp=datetime.now(UTC),
    )


@router.get("/ready", response_model=ReadinessResponse, summary="Readiness check")
async def readiness_check(response: Response) -> ReadinessResponse:
    """Verify database connectivity before marking the service ready."""
    settings = get_settings()
    db_ok, latency_ms, error_detail = await check_database_health()

    if not db_ok:
        response.status_code = status.HTTP_503_SERVICE_UNAVAILABLE

    return ReadinessResponse(
        status="ready" if db_ok else "not_ready",
        service=settings.app_name,
        version=settings.app_version,
        checks=ReadinessChecks(
            database=ReadinessCheckItem(
                status="ok" if db_ok else "error",
                latency_ms=latency_ms,
                detail=error_detail,
            )
        ),
        timestamp=datetime.now(UTC),
    )
