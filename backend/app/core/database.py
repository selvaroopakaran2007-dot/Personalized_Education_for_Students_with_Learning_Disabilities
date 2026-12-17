"""
EduAdapt AI - Core Database
Re-exports database engine, session, and Base from app.database.database.
"""
from app.database.database import (
    engine,
    SessionLocal,
    Base,
    init_db,
    get_db,
)

__all__ = ["engine", "SessionLocal", "Base", "init_db", "get_db"]