<div align="center">

# CognicWium

**Global collaborative problem-solving and interconnected knowledge platform.**

[![Next.js](https://img.shields.io/badge/Next.js-15-000000?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-149eca?style=flat-square&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Three.js](https://img.shields.io/badge/Three.js-R3F-000000?style=flat-square&logo=three.js)](https://docs.pmnd.rs/react-three-fiber)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.115+-009688?style=flat-square&logo=fastapi)](https://fastapi.tiangolo.com/)
[![Python](https://img.shields.io/badge/Python-3.12+-3776ab?style=flat-square&logo=python)](https://www.python.org/)

</div>

---

## Overview

**CognicWium** connects researchers, engineers, scientists, and curious minds worldwide to investigate unresolved problems, decompose complex challenges into tractable subproblems, formulate testable hypotheses, share verifiable evidence, conduct reproducible experiments, collaborate in research rooms, and publish reusable solutions.

Most online discussions fragment knowledge across disconnected threads and ephemeral posts. CognicWium treats problem-solving as a **structured, traceable, and cumulative knowledge graph**—combining GitHub-style collaborative workflows, interconnected research artifacts, and AI-assisted synthesis.

---

## Core Concepts

| Entity | Role in the Knowledge Graph |
| :--- | :--- |
| **Problems & Subproblems** | Decomposable challenges broken down into smaller, linked research questions. |
| **Hypotheses** | Testable propositions attached to problems with explicit assumptions and predictions. |
| **Evidence** | Structured observations, datasets, citations, and artifacts supporting or refuting hypotheses. |
| **Experiments** | Reproducible protocols, runs, and outcomes linked directly to hypotheses and evidence. |
| **Discoveries** | Validated findings synthesized from completed investigations. |
| **Research Rooms** | Focused collaborative workspaces for real-time and asynchronous investigation. |
| **Contributions & Contributors** | Auditable attribution across every hypothesis, experiment, review, and synthesis. |
| **Solutions** | Reusable, peer-reviewed blueprints and reference implementations derived from discoveries. |

---

## Architecture & Monorepo Layout

```text
/
├── frontend/          # Next.js + React + TypeScript + Vercel Geist UI
├── backend/           # FastAPI + async SQLAlchemy 2.x + Alembic + Pydantic v2
├── packages/
│   ├── shared-types/  # Shared TypeScript domain contracts & /api/v1/ schemas
│   └── graph-viz/     # Vite + React Three Fiber 3D knowledge-graph workbench
├── docs/              # System architecture & contributor guides
└── .github/           # CI workflows & PR templates
```

- **Frontend**: Built with Next.js, React, TypeScript, the Vercel Geist design system, and Three.js / React Three Fiber for interactive 3D knowledge-graph exploration.
- **Backend**: Built with Python, FastAPI, async SQLAlchemy 2.x, Alembic migrations, and Pydantic v2 under versioned `/api/v1/` endpoints.
- **Shared Packages**: Strongly typed domain contracts (`@cognicwium/shared-types`) and a modular 3D graph visualization library (`@cognicwium/graph-viz`).

---

## Documentation

- [Architecture Overview](docs/architecture.md)
- [Contributing Guide](docs/contributing.md)

## License

This repository is public. Licensing terms will be finalized in a dedicated `LICENSE` file.
