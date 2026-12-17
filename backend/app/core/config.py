"""
EduAdapt AI - Core Config
Re-exports settings from app.config.config for consistent imports.
"""
from app.config.config import settings, Settings

__all__ = ["settings", "Settings"]