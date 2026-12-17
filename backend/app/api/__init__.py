"""
EduAdapt AI - API Routers
Aggregates and exports all API routers for the application.
"""
from .auth_routes import router as auth_router
from .student_routes import router as student_router
from .ai_routes import router as ai_router
from .analytics_routes import router as analytics_router

__all__ = [
    "auth_router",
    "student_router",
    "ai_router",
    "analytics_router",
]