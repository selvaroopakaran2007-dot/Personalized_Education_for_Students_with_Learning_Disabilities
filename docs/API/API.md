# EduAdapt AI - API Documentation

## Base URL

```
http://localhost:8000/api/v1
```

## Interactive Docs

- **Swagger UI:** http://localhost:8000/docs
- **ReDoc:** http://localhost:8000/redoc

## Authentication

All protected endpoints require a JWT token in the Authorization header:

```
Authorization: Bearer <token>
```

### Register

```
POST /api/v1/auth/register
Content-Type: application/json

{
  "name": "Alex Johnson",
  "email": "alex@eduadapt.ai",
  "password": "password123",
  "role": "student"
}
```

Response:
```json
{
  "access_token": "eyJ...",
  "token_type": "bearer",
  "role": "student",
  "name": "Alex Johnson"
}
```

### Login

```
POST /api/v1/auth/login
Content-Type: application/json

{
  "email": "alex@eduadapt.ai",
  "password": "password123"
}
```

## Student Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/students/{id}` | Get student details |
| GET | `/students/{id}/profile` | Get learning profile |
| PUT | `/students/{id}/profile` | Update profile |
| GET | `/students/{id}/progress` | Get progress data |
| GET | `/students/{id}/recommendations` | Get recommendations |
| POST | `/students/{id}/assessment?score=85` | Submit assessment |

## AI Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | `/ai/ml/predict` | ML prediction |
| GET | `/ai/ml/metrics` | ML model metrics |
| GET | `/ai/ml/feature-importance` | Feature importance |
| POST | `/ai/dl/predict` | DL prediction |
| GET | `/ai/dl/metrics` | DL training metrics |
| GET | `/ai/dl/comparison` | DL model comparison |
| POST | `/ai/nlp/analyze` | NLP text analysis |
| POST | `/ai/explain` | SLM explanation |
| POST | `/ai/generate-content` | GenAI content generation |
| POST | `/ai/agent/tutor` | Agentic AI tutor |

## Analytics Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/analytics/{student_id}` | Student analytics |
| GET | `/analytics/teacher/overview` | Teacher analytics |
| GET | `/analytics/admin/system` | System analytics |

## Example: ML Prediction

```
POST /api/v1/ai/ml/predict
Content-Type: application/json

{
  "features": [25, 15, 75, 4, 0.2]
}
```

Response:
```json
{
  "prediction": "On Track",
  "confidence": 88.5,
  "model_type": "ml"
}
```

## Example: NLP Analysis

```
POST /api/v1/ai/nlp/analyze
Content-Type: application/json

{
  "text": "I find it hard to understand fractions."
}
```

Response:
```json
{
  "difficulty": "Fractions — mathematical notation confusion",
  "concepts": ["fractions"],
  "emotion": "Frustration / Low confidence",
  "intervention": "Use visual representation of fractions...",
  "simplified": "I find it hard to understand fractions."
}
```
