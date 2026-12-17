"""
EduAdapt AI - FastAPI Application Entry Point
Run: uvicorn main:app --reload --host 0.0.0.0 --port 8000
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.core.database import init_db
from app.api import auth_router, student_router, ai_router, analytics_router
from app.middleware.rate_limit import RateLimitMiddleware

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.PROJECT_VERSION,
    description="AI-powered personalized education platform for students with learning disabilities.",
    docs_url="/docs",
    redoc_url="/redoc",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.FRONTEND_URL, "http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.add_middleware(RateLimitMiddleware)

app.include_router(auth_router, prefix=settings.API_PREFIX)
app.include_router(student_router, prefix=settings.API_PREFIX)
app.include_router(ai_router, prefix=settings.API_PREFIX)
app.include_router(analytics_router, prefix=settings.API_PREFIX)


@app.on_event("startup")
def on_startup():
    """Initialize database and seed demo data on startup."""
    init_db()
    _seed_demo_data()


def _seed_demo_data():
    """Seed demo students, lessons, and other data for development."""
    from app.core.database import SessionLocal
    from app.models import Student, StudentProfile, Subject, Lesson, Recommendation
    from app.core.security import hash_password
    from app.models import User

    db = SessionLocal()
    try:
        # Check if we already have data
        if db.query(User).count() > 0:
            return

        # Demo user
        demo_user = User(
            id="a0000000-0000-0000-0000-000000000001",
            email="alex.johnson@eduadapt.ai",
            password_hash=hash_password("password123"),
            role="student",
            name="Alex Johnson",
        )
        db.add(demo_user)

        # Demo student
        demo_student = Student(
            id="b0000000-0000-0000-0000-000000000001",
            user_id="a0000000-0000-0000-0000-000000000001",
            name="Alex Johnson",
            grade="Grade 7",
        )
        db.add(demo_student)
        db.flush()  # Ensure student exists before adding related records

        # Demo student profile
        demo_profile = StudentProfile(
            id="p0000000-0000-0000-0000-000000000001",
            student_id="b0000000-0000-0000-0000-000000000001",
            preferences=["visual", "interactive"],
            strengths=["Visual reasoning", "Problem solving", "Pattern recognition"],
            support_areas=["Reading comprehension", "Sustained attention", "Spelling"],
            pace="moderate",
            focus_pattern="short-bursts",
            session_duration=20,
            ai_summary="Alex learns best with visual and step-by-step explanations. Short focused sessions of 15-20 minutes with frequent breaks yield the best results.",
        )
        db.add(demo_profile)

        # Subjects
        math = Subject(id="c0000000-0000-0000-0000-000000000001", name="Mathematics", description="Numbers, algebra, geometry")
        science = Subject(id="c0000000-0000-0000-0000-000000000002", name="Science", description="Biology, physics, chemistry")
        english = Subject(id="c0000000-0000-0000-0000-000000000003", name="English", description="Reading, writing, grammar")
        history = Subject(id="c0000000-0000-0000-0000-000000000004", name="History", description="World and local history")
        db.add_all([math, science, english, history])
        db.flush()  # Ensure subjects exist before adding lessons

        # Lessons
        db.add_all([
            Lesson(subject_id=math.id, title="Fractions — Visual Lesson", content="Learn fractions using visual models.", difficulty="Beginner", learning_style="Visual"),
            Lesson(subject_id=science.id, title="Photosynthesis — Simple Explanation", content="Understand how plants make food.", difficulty="Beginner", learning_style="Simple Text"),
            Lesson(subject_id=math.id, title="Algebra — Step-by-Step Practice", content="Learn to solve equations one step at a time.", difficulty="Intermediate", learning_style="Step-by-Step"),
            Lesson(subject_id=english.id, title="Reading — 10-minute Focus Session", content="Short reading exercise to build attention.", difficulty="Beginner", learning_style="Audio"),
        ])

        # Recommendations
        db.add_all([
            Recommendation(student_id=demo_student.id, title="Fractions — Visual Lesson", reason="Recommended because you learn better with visual explanations.", difficulty="Beginner", learning_style="Visual", estimated_time=15, subject="Mathematics"),
            Recommendation(student_id=demo_student.id, title="Photosynthesis — Simple Explanation", reason="Recommended because you prefer simplified content.", difficulty="Beginner", learning_style="Simple Text", estimated_time=12, subject="Science"),
            Recommendation(student_id=demo_student.id, title="Algebra — Step-by-Step Practice", reason="Recommended based on your recent progress.", difficulty="Intermediate", learning_style="Step-by-Step", estimated_time=20, subject="Mathematics"),
            Recommendation(student_id=demo_student.id, title="Reading — 10-minute Focus Session", reason="Recommended to build sustained attention.", difficulty="Beginner", learning_style="Audio", estimated_time=10, subject="English"),
        ])

        db.commit()
    finally:
        db.close()


@app.get("/")
def root():
    return {"name": settings.PROJECT_NAME, "version": settings.PROJECT_VERSION, "status": "running", "docs": "/docs"}


@app.get("/health")
def health():
    return {"status": "healthy"}