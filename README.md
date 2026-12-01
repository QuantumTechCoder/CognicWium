# CognicWium

**CognicWium** is a global collaborative problem-solving and interconnected knowledge platform.

It connects researchers, engineers, scientists, and curious minds worldwide to investigate unresolved problems, decompose complex challenges into tractable subproblems, formulate hypotheses, share verifiable evidence, conduct experiments, collaborate in research rooms, and publish reusable solutions.

## Vision

Most online discussions fragment knowledge across disconnected threads and ephemeral posts. CognicWium treats problem-solving as a structured, traceable, and cumulative graph of knowledge—combining GitHub-style collaborative workflows, interconnected research artifacts, and AI-assisted synthesis.

## Core Concepts

- **Problems & Subproblems**: Decomposable research challenges broken down into smaller, linked questions.
- **Hypotheses**: Testable propositions attached to problems and subproblems, with clear assumptions and predictions.
- **Evidence**: Structured observations, datasets, citations, and artifacts supporting or refuting hypotheses.
- **Experiments**: Reproducible protocols, runs, and outcomes linked to hypotheses and evidence.
- **Discoveries**: Validated findings surfaced from completed investigations.
- **Research Rooms**: Focused collaborative workspaces where contributors coordinate investigations in real time and asynchronously.
- **Contributions & Contributors**: Traceable attribution for every hypothesis, experiment, review, and synthesis.
- **Solutions**: Reusable, peer-reviewed resolutions and reference implementations derived from verified discoveries.

## High-Level Architecture

- **Frontend (`frontend/`)**: Next.js, React, TypeScript, Vercel Geist design system, and Three.js / React Three Fiber for interactive 3D knowledge-graph exploration.
- **Backend (`backend/`)**: Python, FastAPI, async SQLAlchemy 2.x, Alembic migrations, and Pydantic v2 with versioned REST APIs under `/api/v1/`.
- **Shared Packages (`packages/`)**:
  - `packages/shared-types`: Shared TypeScript domain contracts and API schemas.
  - `packages/graph-viz`: Vite-powered 3D knowledge-graph visualization library and interactive workbench built with React Three Fiber.
- **Documentation (`docs/`)**: Product architecture, domain model, and contributor guides.

## Repository Structure

```text
/
├── frontend/          # Next.js web application
├── backend/           # FastAPI application & Alembic migrations
├── packages/          # Shared TypeScript packages & Vite visualization workspace
├── docs/              # Architecture and contributor documentation
└── .github/           # CI workflows and repository templates
```

## Documentation

- [Architecture Overview](docs/architecture.md)
- [Contributing Guide](docs/contributing.md)

## License

This repository is public. Licensing details will be finalized in a dedicated `LICENSE` file.
