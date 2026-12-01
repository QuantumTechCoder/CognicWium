from fastapi import APIRouter

from cognicwium.api.v1.health import router as health_router
from cognicwium.api.v1.platform import router as platform_router

api_v1_router = APIRouter()
api_v1_router.include_router(health_router)
api_v1_router.include_router(platform_router)
