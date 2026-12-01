from fastapi import APIRouter
from pydantic import BaseModel

from cognicwium.core.config import get_settings

router = APIRouter(tags=["Platform"])

CORE_ENTITIES: list[str] = [
    "problems",
    "subproblems",
    "hypotheses",
    "evidence",
    "experiments",
    "discoveries",
    "research_rooms",
    "contributions",
    "solutions",
    "contributors",
]


class PlatformOverviewResponse(BaseModel):
    """High-level platform metadata for API consumers."""

    name: str
    api_version: str
    status: str
    core_entities: list[str]


@router.get("/overview", response_model=PlatformOverviewResponse, summary="Platform overview")
async def get_platform_overview() -> PlatformOverviewResponse:
    """Return platform metadata and core knowledge-graph entity types."""
    settings = get_settings()
    return PlatformOverviewResponse(
        name=settings.app_name,
        api_version="v1",
        status="operational",
        core_entities=CORE_ENTITIES,
    )
