# EduAdapt AI

**Personalized Education for Students with Learning Disabilities**

> _Learning that adapts to every mind._

A full-stack, AI-powered personalized education platform combining six AI technologies: Machine Learning, Deep Learning, NLP, a Small Language Model, Generative AI, and an Agentic AI Tutor.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React + TypeScript + Tailwind CSS + Recharts + Axios |
| Backend | Python + FastAPI + SQLAlchemy |
| Machine Learning | scikit-learn |
| Deep Learning | TensorFlow/Keras |
| Database | PostgreSQL (production) / SQLite (local dev) |
| Auth | JWT (PyJWT + passlib) |
| Containerization | Docker + Docker Compose |
| Web Server | Nginx (serves frontend + proxies API) |
| WSGI Server | Gunicorn + Uvicorn workers |

---

## Project Structure

```
Personalized_Education_for_Students_with_Learning_Disabilities/
├── frontend/          # React + TypeScript + Tailwind
│   ├── src/
│   │   ├── components/   # UI components (Navbar, Sidebar, ThemeToggle, etc.)
│   │   ├── pages/        # All pages (Dashboard, ML, DL, Auth, Reports, etc.)
│   │   ├── context/      # Auth, Theme, Toast, Accessibility contexts
│   │   ├── services/     # Axios API client
│   │   ├── data/         # Mock data for demo mode
│   │   └── types/        # TypeScript type definitions
│   ├── package.json
│   └── vite.config.ts
├── backend/           # Python + FastAPI
│   ├── app/
│   │   ├── api/         # API routes (auth, students, ai, analytics)
│   │   ├── core/        # Config, database, security (re-exports)
│   │   ├── config/      # Settings from env vars
│   │   ├── database/    # SQLAlchemy engine & session
│   │   ├── authentication/ # JWT & password hashing
│   │   ├── models/      # SQLAlchemy ORM models
│   │   ├── schemas/     # Pydantic request/response schemas
│   │   ├── services/    # ML, DL, NLP, SLM, GenAI, Agent services
│   │   └── middleware/  # Auth, rate limiting
│   ├── main.py
│   └── requirements.txt
├── ml/                # Machine Learning module
│   ├── dataset/         # Data generation
│   ├── preprocessing/   # Cleaning, scaling, feature engineering
│   ├── training/        # Model training script
│   ├── prediction/      # Inference
│   └── models/          # Saved .pkl models
├── dl/                # Deep Learning module
│   ├── training/        # LSTM training script
│   ├── prediction/      # DL inference
│   ├── models/          # Saved .keras models
│   └── checkpoints/     # Training checkpoints
├── database/          # SQL scripts
│   ├── schema/schema.sql  # PostgreSQL schema
│   └── seed/seed.sql      # Seed data
├── docker/            # Docker configs
│   ├── Dockerfile.backend
│   ├── Dockerfile.frontend
│   ├── docker-compose.yml
│   └── nginx.conf
├── datasets/          # Dataset organization
├── models/            # Exported models
├── docs/              # Documentation
├── config/            # Configuration files
├── scripts/           # Utility scripts
├── tests/             # Test suites
├── docker-compose.yml # Root-level Docker Compose
└── README.md
```

---

## Quick Start (Local Development)

### Prerequisites

- **Node.js** v20+
- **Python** 3.11+ (3.13 supported, DL falls back to mock if TensorFlow unavailable)

### 1. Frontend

```bash
cd frontend
npm install
npm run dev
```
Frontend runs at http://localhost:5173

### 2. Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python -m uvicorn main:app --reload
```
Backend runs at http://localhost:8000
Swagger docs at http://localhost:8000/docs

The backend automatically creates a SQLite database and seeds demo data on first startup.

### 3. Docker (Full Stack)

```bash
docker compose up --build
```
App runs at http://localhost (port 80)

### Demo Login

- Email: `alex.johnson@eduadapt.ai`
- Password: `password123`

---

## Features

### Frontend Pages
- **Landing Page** — Hero, features, AI technology showcase
- **About / Contact** — Project info and contact form
- **Authentication** — Sign in, Sign up, Forgot Password
- **Student Dashboard** — Progress, charts, recommendations, achievements
- **Teacher Dashboard** — Student overview, analytics, assignments
- **Parent Dashboard** — Child progress, weekly reports
- **Admin Dashboard** — User management, model monitoring, security logs
- **ML Prediction Page** — Model comparison, feature importance, confusion matrix
- **DL Prediction Page** — Training history, accuracy/loss graphs, model comparison
- **Dataset Analysis Page** — Data statistics, class distribution, sample preview
- **Reports Page** — Progress reports, engagement trends, exportable
- **Recommendation Page** — AI-powered personalized lesson recommendations
- **Settings** — Accessibility, theme, profile preferences
- **Profile** — Student learning profile with AI summary
- **Dark/Light Mode** — Toggle between dark and light themes

### Backend APIs
- **Auth** — Register, Login, JWT token generation
- **Students** — Profile, progress, recommendations, assessment
- **AI** — ML predict, DL predict, NLP analyze, SLM explain, GenAI content, Agent tutor
- **Analytics** — Student analytics, teacher overview, admin system metrics

### AI Technologies
1. **Machine Learning** — scikit-learn (Logistic Regression, Random Forest, SVM, Decision Tree, Gradient Boosting)
2. **Deep Learning** — TensorFlow/Keras LSTM for sequential learning pattern analysis
3. **NLP** — Text analysis for difficulty detection, emotion, and simplification
4. **Small Language Model** — Concise, personalized explanations
5. **Generative AI** — Personalized educational content generation
6. **Agentic AI Tutor** — Adaptive tutor with perception, memory, reasoning, and action

---

## ML/DL Model Setup

Models train automatically on first API call. To train manually:

```bash
# Train ML models
python -m ml.training.train_models

# Train DL model (requires TensorFlow)
python -m dl.training.train_model
```

### ML Pipeline
1. Dataset Loading -> 2. Data Cleaning -> 3. Missing Value Handling -> 4. Feature Engineering -> 5. Feature Scaling -> 6. Train/Test Split -> 7. Model Training -> 8. Evaluation (Accuracy, Precision, Recall, F1, ROC-AUC, Confusion Matrix) -> 9. Model Saving (.pkl) -> 10. Prediction API

### DL Architecture
- **Model**: LSTM (Long Short-Term Memory) network
- **Layers**: LSTM(64) -> Dropout(0.2) -> LSTM(32) -> Dropout(0.2) -> Dense(16) -> Dense(1)
- **Optimizer**: Adam
- **Loss**: Binary Crossentropy
- **Callbacks**: ModelCheckpoint, Early Stopping
- **Save format**: .keras

---

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `DATABASE_URL` | Database connection string | `sqlite:///./eduadapt.db` |
| `SECRET_KEY` | JWT signing secret | `eduadapt-dev-secret-key-change-in-production` |
| `FRONTEND_URL` | Frontend URL for CORS | `http://localhost:5173` |
| `POSTGRES_PASSWORD` | PostgreSQL password (docker) | `postgres` |
| `VITE_API_URL` | Backend API URL for frontend | `http://localhost:8000/api/v1` |

---

## Database Schema

The PostgreSQL schema includes 14 tables:
- **users** — id, email, password_hash, role, name
- **students** — id, user_id, name, grade, parent_id
- **teachers** — id, user_id, name, subject
- **parents** — id, user_id, name, student_id
- **student_profiles** — preferences, strengths, support_areas, pace, focus_pattern
- **subjects** — id, name, description
- **lessons** — subject_id, title, content, difficulty, learning_style
- **learning_activities** — student_id, subject, lesson, duration, score, focus_level
- **quiz_attempts** — student_id, lesson_id, score, difficulty
- **recommendations** — student_id, title, reason, difficulty, learning_style
- **ai_interactions** — student_id, interaction_type, input, output
- **model_predictions** — student_id, model_type, prediction, confidence
- **progress_reports** — student_id, period, summary, metrics
- **notifications** — user_id, title, message, read, type

---

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/v1/auth/register` | Register a new user |
| POST | `/api/v1/auth/login` | Login and receive JWT |
| GET | `/api/v1/students/{id}` | Get student details |
| GET | `/api/v1/students/{id}/profile` | Get student profile |
| PUT | `/api/v1/students/{id}/profile` | Update student profile |
| GET | `/api/v1/students/{id}/progress` | Get student progress |
| GET | `/api/v1/students/{id}/recommendations` | Get recommendations |
| POST | `/api/v1/students/{id}/assessment` | Submit assessment |
| POST | `/api/v1/ai/ml/predict` | ML prediction |
| GET | `/api/v1/ai/ml/metrics` | ML model metrics |
| GET | `/api/v1/ai/ml/feature-importance` | Feature importance |
| POST | `/api/v1/ai/dl/predict` | DL prediction |
| GET | `/api/v1/ai/dl/metrics` | DL model metrics |
| GET | `/api/v1/ai/dl/comparison` | DL model comparison |
| POST | `/api/v1/ai/nlp/analyze` | NLP text analysis |
| POST | `/api/v1/ai/explain` | SLM explanation |
| POST | `/api/v1/ai/generate-content` | GenAI content |
| POST | `/api/v1/ai/agent/tutor` | Agentic AI tutor |
| GET | `/api/v1/analytics/{student_id}` | Student analytics |
| GET | `/api/v1/analytics/teacher/overview` | Teacher analytics |
| GET | `/api/v1/analytics/admin/system` | Admin system analytics |

---

## Viva Presentation Notes

### Q: What is EduAdapt AI?
A: EduAdapt AI is a personalized education platform for students with learning disabilities. It uses six AI technologies — ML, DL, NLP, SLM, GenAI, and Agentic AI — to adapt content to each student's learning style.

### Q: How does the ML module work?
A: The ML module uses scikit-learn to train 5 models (Logistic Regression, Random Forest, SVM, Decision Tree, Gradient Boosting) on student learning data. Features include focus duration, response time, quiz accuracy, session frequency, and error rate. The best model (Gradient Boosting) is saved as a `.pkl` file and served via a prediction API.

### Q: How does the DL module work?
A: The DL module uses a TensorFlow/Keras LSTM network to analyze sequential learning patterns. It processes time-series data of student activities and predicts whether a student is "On Track" or "Needs Support." The model uses dropout for regularization and early stopping to prevent overfitting.

### Q: How is the frontend connected to the backend?
A: The frontend uses Axios to make HTTP requests to the FastAPI backend. The API client automatically attaches JWT tokens for authentication. If the backend is unavailable, the frontend falls back to mock data for demo mode.

### Q: What database is used?
A: PostgreSQL in production (via Docker Compose) and SQLite for local development. SQLAlchemy ORM provides the abstraction layer. The schema includes 14 tables with proper relationships and constraints.

### Q: How is authentication handled?
A: JWT-based authentication using PyJWT and passlib (bcrypt). Tokens are issued on login/register and attached to subsequent requests via the Authorization header.

### Q: What is the deployment strategy?
A: Docker Compose orchestrates three services: PostgreSQL database, FastAPI backend (Gunicorn + Uvicorn workers), and Nginx serving the React static build with API proxying.

### Q: Why LSTM for deep learning?
A: LSTM (Long Short-Term Memory) networks are ideal for sequential data. Student learning patterns are sequential — each session builds on previous ones. LSTM captures these temporal dependencies better than feed-forward networks.

---

## Verification

1. Backend health: http://localhost:8000/health -> `{"status": "healthy"}`
2. API docs: http://localhost:8000/docs
3. Frontend: http://localhost:5173
4. Demo flow: Get Started -> Sign in as Student -> Dashboard -> AI modules -> Quiz

---

## Security Notes (Production)

- Always change `SECRET_KEY` in production to a strong random value
- Always change `POSTGRES_PASSWORD` from the default `postgres`
- In production, do NOT expose the backend or database ports publicly
- Use HTTPS with a certificate manager like Let's Encrypt / Certbot
- Rate limiting is enabled (100 requests/minute per IP)

---

## Support

For issues or questions, please open a GitHub issue.