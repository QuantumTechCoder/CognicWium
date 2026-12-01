# CognicWium Architecture

## System Overview

CognicWium is structured as a decoupled monorepo with a clear boundary between the presentation layer, the API/domain layer, and shared frontend packages.

```text
┌──────────────────────────────────────────────────────────┐
│                 Frontend (Next.js + Geist)               │
│   Uses @cognicwium/shared-types & @cognicwium/graph-viz  │
└────────────────────────────┬─────────────────────────────┘
                             │ HTTPS / JSON (/api/v1/*)
                             ▼
┌──────────────────────────────────────────────────────────┐
│                   Backend (FastAPI)                      │
│   Config · Logging · Error Handling · Health · Domain    │
└────────────────────────────┬─────────────────────────────┘
                             │ Async SQLAlchemy 2.x
                             ▼
┌──────────────────────────────────────────────────────────┐
│                PostgreSQL (Prisma Postgres)              │
│                Managed via Alembic Migrations            │
└──────────────────────────────────────────────────────────┘
```

## Interconnected Knowledge Model

Rather than storing flat posts, CognicWium models research as a directed, traceable knowledge graph:

1. **Problem**: Top-level unresolved challenge with scope, domain tags, and status.
2. **Subproblem**: Child research question decomposed from a parent Problem.
3. **Hypothesis**: Proposed explanation or approach linked to a Problem or Subproblem.
4. **Evidence**: Verifiable data, literature, or experimental output supporting or refuting a Hypothesis.
5. **Experiment**: Structured test protocol and execution record producing Evidence.
6. **Discovery**: Synthesized insight validated by Evidence and Experiments.
7. **Research Room**: Collaborative space scoped to a Problem or investigation track.
8. **Contribution**: Auditable unit of work by a **Contributor**.
9. **Solution**: Reusable, documented resolution derived from validated Discoveries.

## API Design Principles

- All endpoints are versioned under `/api/v1/`.
- Consistent JSON error envelopes (`error.code`, `error.message`, `error.request_id`, `error.details`).
- Structured request logging with correlation IDs (`X-Request-ID`).
- Strict schema validation via Pydantic v2.
