"""
EduAdapt AI - Configuration
Loads settings from environment variables.
"""
import os
from dotenv import load_dotenv

load_dotenv()


class Settings:
    PROJECT_NAME: str = "EduAdapt AI"
    PROJECT_VERSION: str = "1.0.0"
    API_PREFIX: str = "/api/v1"

    # Use SQLite by default (no server required) with fallback to PostgreSQL
    DATABASE_URL: str = os.getenv(
        "DATABASE_URL",
        "sqlite:///./eduadapt.db",
    )
    SECRET_KEY: str = os.getenv("SECRET_KEY", "eduadapt-dev-secret-key-change-in-production")
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24

    FRONTEND_URL: str = os.getenv("FRONTEND_URL", "http://localhost:5173")

    ML_MODEL_PATH: str = os.getenv("ML_MODEL_PATH", "ml/models")
    DL_MODEL_PATH: str = os.getenv("DL_MODEL_PATH", "dl/models")

    @property
    def is_sqlite(self) -> bool:
        return self.DATABASE_URL.startswith("sqlite")


settings = Settings()