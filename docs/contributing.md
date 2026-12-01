# Contributing to CognicWium

## Prerequisites

- **Node.js** `>= 20` and **npm** `>= 10`
- **Python** `>= 3.12` and **uv** (recommended) or `pip`

## Local Development

### 1. Environment Variables

Copy `.env.example` to `.env` in `backend/` (or root) and `frontend/.env.local` as needed. Never commit `.env` files.

### 2. Backend Setup

```bash
cd backend
uv venv
uv sync --all-extras
uv run uvicorn cognicwium.main:app --reload --port 8000
```

Run backend checks:

```bash
uv run pytest
uv run ruff check .
uv run mypy cognicwium
```

Run Alembic migrations:

```bash
uv run alembic upgrade head
```

### 3. Frontend & Packages Setup

From the repository root:

```bash
npm install
npm run dev:frontend
```

To run the Vite-powered 3D knowledge-graph workbench in isolation:

```bash
npm run dev:graph
```

Run workspace checks from the repository root:

```bash
npm run lint
npm run typecheck
npm run build
npm run test
```

## Commit Conventions

Use conventional commits (`feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, `test:`) with clear, scoped descriptions.
