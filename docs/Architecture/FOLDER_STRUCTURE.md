# EduAdapt AI - Folder Structure Guide

## Overview

```
eduadapt-ai/
├── frontend/          # React + TypeScript + Tailwind CSS
├── backend/          # Python + FastAPI
├── ml/               # Machine Learning (scikit-learn)
├── dl/               # Deep Learning (TensorFlow)
├── database/         # SQL schema and seed data
├── docs/             # Documentation
├── screenshots/      # Project screenshots
├── docker/           # Docker configuration
├── .env.example      # Environment template
├── docker-compose.yml
├── Dockerfile        # Backend container
├── README.md
└── .gitignore
```

## frontend/

React application with TypeScript, Tailwind CSS, and Recharts.

- `src/components/` — Reusable UI components (Navbar, Footer, Sidebar, AIChat, etc.)
- `src/pages/` — All page components (Landing, Dashboard, ML, DL, NLP, etc.)
- `src/context/` — React context providers (Auth, Accessibility, Toast)
- `src/services/` — API client layer (Axios)
- `src/data/` — Mock data for development
- `src/types/` — TypeScript type definitions

## backend/

FastAPI application with SQLAlchemy ORM and JWT authentication.

- `app/core/` — Configuration, database, security
- `app/models/` — SQLAlchemy ORM models (14 entities)
- `app/routes/` — API route handlers (auth, students, ai, analytics)
- `app/services/` — Business logic (ML, DL, NLP, SLM, GenAI, Agent)
- `app/middleware/` — Auth and rate limiting middleware
- `app/schemas/` — Pydantic request/response schemas
- `app/api/` — Router aggregation
- `main.py` — FastAPI entry point
- `database/` — SQL scripts (schema + seed)

## ml/

Machine Learning module using scikit-learn.

- `preprocessing/` — Data cleaning, feature engineering, scaling
- `datasets/` — Synthetic data generation
- `training/` — Model training (5 algorithms)
- `models/` — Saved models (.pkl)
- `inference.py` — Prediction entry point

## dl/

Deep Learning module using TensorFlow.

- `training/` — LSTM model training and data generation
- `inference/` — Prediction module
- `models/` — Saved models (.keras)
- `checkpoints/` — Training checkpoints

## database/

PostgreSQL schema and seed data.

- `schema.sql` — Full database schema (14 tables)
- `seed.sql` — Demo data

## docs/

- `API.md` — API documentation
- `FOLDER_STRUCTURE.md` — This file

## docker/

- `Dockerfile.backend` — Backend container
- `Dockerfile.frontend` — Frontend container
