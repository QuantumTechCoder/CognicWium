from cognicwium.core.config import Settings


def test_prisma_postgres_url_normalization() -> None:
    settings = Settings(
        database_url="postgresql://user:pass@db.prisma.io:5432/postgres?sslmode=require"
    )
    db_url, connect_args = settings.get_async_database_config()
    assert db_url == "postgresql+asyncpg://user:pass@db.prisma.io:5432/postgres"
    assert connect_args == {"ssl": "require"}


def test_cors_origins_csv_and_json() -> None:
    s1 = Settings(cors_origins="http://localhost:3000, https://cognicwium.vercel.app")
    assert s1.cors_origins == ["http://localhost:3000", "https://cognicwium.vercel.app"]

    s2 = Settings(cors_origins='["http://localhost:3000"]')
    assert s2.cors_origins == ["http://localhost:3000"]
