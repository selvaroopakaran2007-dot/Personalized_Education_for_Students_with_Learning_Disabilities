"""
EduAdapt AI - Pydantic Schemas
Request and response models for all API endpoints.
"""
from pydantic import BaseModel, EmailStr, Field
from datetime import datetime
from typing import Optional, Any


class UserCreate(BaseModel):
    name: str
    email: EmailStr
    password: str
    role: str = "student"


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    role: str
    name: str


class StudentOut(BaseModel):
    id: str
    name: str
    grade: str
    email: str
    class Config:
        from_attributes = True


class ProfileUpdate(BaseModel):
    preferences: Optional[list[str]] = None
    strengths: Optional[list[str]] = None
    support_areas: Optional[list[str]] = None
    pace: Optional[str] = None
    focus_pattern: Optional[str] = None
    session_duration: Optional[int] = None
    ai_summary: Optional[str] = None


class ProfileOut(BaseModel):
    student_id: str
    preferences: list[str]
    strengths: list[str]
    support_areas: list[str]
    pace: str
    focus_pattern: str
    session_duration: int
    ai_summary: str
    class Config:
        from_attributes = True


class PredictionRequest(BaseModel):
    features: list[float] = Field(..., description="Feature vector for prediction")


class PredictionResponse(BaseModel):
    prediction: str
    confidence: float
    model_type: str


class ModelMetrics(BaseModel):
    name: str
    accuracy: float
    precision: float
    recall: float
    f1: float
    roc_auc: float
    training_time: float


class NLPRequest(BaseModel):
    text: str


class NLPResponse(BaseModel):
    difficulty: str
    concepts: list[str]
    emotion: str
    intervention: str
    simplified: str


class ExplainRequest(BaseModel):
    question: str
    style: Optional[str] = "simple"


class ExplainResponse(BaseModel):
    answer: str


class GenerateContentRequest(BaseModel):
    topic: str
    preference: str = "Step-by-Step"
    difficulty: str = "Beginner"


class GenerateContentResponse(BaseModel):
    content: str


class AgentRequest(BaseModel):
    message: str
    student_id: Optional[str] = None


class AgentResponse(BaseModel):
    reply: str
    action: Optional[str] = None


class AnalyticsResponse(BaseModel):
    learning_score: float
    focus_level: float
    weekly_progress: float
    completed_lessons: int
    quiz_accuracy: float
    weekly_activity: list[dict[str, Any]]
    subject_performance: list[dict[str, Any]]
    focus_trend: list[dict[str, Any]]


class RecommendationOut(BaseModel):
    id: str
    title: str
    reason: str
    difficulty: str
    learning_style: str
    estimated_time: int
    subject: str
    class Config:
        from_attributes = True


class NotificationOut(BaseModel):
    id: str
    title: str
    message: str
    read: bool
    type: str
    created_at: datetime
    class Config:
        from_attributes = True
