from httpx import AsyncClient


async def test_root_health(client: AsyncClient) -> None:
    response = await client.get("/health")
    assert response.status_code == 200
    payload = response.json()
    assert payload["status"] == "ok"
    assert payload["service"] == "CognicWium"
    assert "X-Request-ID" in response.headers


async def test_v1_health(client: AsyncClient) -> None:
    response = await client.get("/api/v1/health", headers={"X-Request-ID": "req-123"})
    assert response.status_code == 200
    assert response.headers["X-Request-ID"] == "req-123"
    payload = response.json()
    assert payload["status"] == "ok"


async def test_v1_readiness(client: AsyncClient) -> None:
    response = await client.get("/api/v1/health/ready")
    assert response.status_code == 200
    payload = response.json()
    assert payload["status"] == "ready"
    assert payload["checks"]["database"]["status"] == "ok"


async def test_v1_overview(client: AsyncClient) -> None:
    response = await client.get("/api/v1/overview")
    assert response.status_code == 200
    payload = response.json()
    assert payload["api_version"] == "v1"
    assert "problems" in payload["core_entities"]
    assert "hypotheses" in payload["core_entities"]


async def test_not_found_error_envelope(client: AsyncClient) -> None:
    response = await client.get("/api/v1/does-not-exist")
    assert response.status_code == 404
    payload = response.json()
    assert payload["error"]["code"] == "http_404"
    assert "request_id" in payload["error"]
