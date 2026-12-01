from functools import lru_cache
from typing import Any, Literal
from urllib.parse import parse_qs, urlencode, urlparse, urlunparse

from pydantic import field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Application settings loaded from environment variables."""

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
        case_sensitive=False,
    )

    # Application
    app_name: str = "CognicWium"
    app_version: str = "0.1.0"
    app_env: Literal["development", "staging", "production", "test"] = "development"
    debug: bool = False
    log_level: Literal["DEBUG", "INFO", "WARNING", "ERROR", "CRITICAL"] = "INFO"
    api_v1_prefix: str = "/api/v1"

    # CORS
    cors_origins: list[str] = ["http://localhost:3000", "http://localhost:5173"]

    # Database (Prisma Postgres via async SQLAlchemy, or SQLite async fallback)
    database_url: str = "sqlite+aiosqlite:///./cognicwium_dev.db"
    db_echo: bool = False
    db_pool_size: int = 5
    db_max_overflow: int = 10

    # Authentication (GitHub OAuth)
    github_client_id: str = ""
    github_client_secret: str = ""
    jwt_secret_key: str = "change-me-in-local-env"
    jwt_algorithm: str = "HS256"

    # Storage (Hugging Face Dataset Repositories)
    hf_token: str = ""
    hf_dataset_repo: str = ""

    # External AI Inference Providers (never run locally)
    ai_provider: str = ""
    ai_api_key: str = ""
    ai_model: str = ""

    @field_validator("cors_origins", mode="before")
    @classmethod
    def parse_cors_origins(cls, value: Any) -> list[str]:
        if isinstance(value, str):
            stripped = value.strip()
            if stripped.startswith("["):
                import json

                parsed = json.loads(stripped)
                if isinstance(parsed, list):
                    return [str(item).strip() for item in parsed if str(item).strip()]
            return [origin.strip() for origin in stripped.split(",") if origin.strip()]
        if isinstance(value, list):
            return [str(item).strip() for item in value if str(item).strip()]
        return ["http://localhost:3000"]

    @field_validator("api_v1_prefix")
    @classmethod
    def normalize_api_prefix(cls, value: str) -> str:
        prefix = value.strip()
        if not prefix.startswith("/"):
            prefix = f"/{prefix}"
        return prefix.rstrip("/")

    def get_async_database_config(self) -> tuple[str, dict[str, Any]]:
        """Normalize DATABASE_URL for SQLAlchemy async drivers and Prisma Postgres SSL."""
        raw_url = self.database_url.strip()
        if raw_url.startswith("postgres://"):
            raw_url = raw_url.replace("postgres://", "postgresql+asyncpg://", 1)
        elif raw_url.startswith("postgresql://"):
            raw_url = raw_url.replace("postgresql://", "postgresql+asyncpg://", 1)

        connect_args: dict[str, Any] = {}
        if raw_url.startswith("postgresql+asyncpg://"):
            parsed = urlparse(raw_url)
            query_params = parse_qs(parsed.query, keep_blank_values=True)
            sslmode_values = query_params.pop("sslmode", None)
            if sslmode_values:
                sslmode = sslmode_values[0].lower()
                if sslmode in {"require", "verify-ca", "verify-full"}:
                    connect_args["ssl"] = "require"
                elif sslmode == "disable":
                    connect_args["ssl"] = False
            clean_query = urlencode(query_params, doseq=True)
            raw_url = urlunparse(parsed._replace(query=clean_query))

        return raw_url, connect_args


@lru_cache
def get_settings() -> Settings:
    """Return cached application settings instance."""
    return Settings()
