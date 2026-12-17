"""
EduAdapt AI - Database Models
SQLAlchemy ORM models for all entities.
"""
import uuid
from datetime import datetime

from sqlalchemy import (
    Column, String, Integer, Float, Text, Boolean, DateTime, ForeignKey, JSON,
)
from sqlalchemy.orm import relationship

from app.core.database import Base


def _uuid() -> str:
    return str(uuid.uuid4())


class User(Base):
    __tablename__ = "users"
    id = Column(String, primary_key=True, default=_uuid)
    email = Column(String, unique=True, nullable=False, index=True)
    password_hash = Column(String, nullable=False)
    role = Column(String, nullable=False)
    name = Column(String, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    student = relationship("Student", uselist=False, back_populates="user")


class Student(Base):
    __tablename__ = "students"
    id = Column(String, primary_key=True, default=_uuid)
    user_id = Column(String, ForeignKey("users.id"), nullable=False)
    name = Column(String, nullable=False)
    grade = Column(String, default="Grade 7")
    parent_id = Column(String, ForeignKey("parents.id"), nullable=True)
    user = relationship("User", back_populates="student")
    profile = relationship("StudentProfile", uselist=False, back_populates="student")
    activities = relationship("LearningActivity", back_populates="student")
    quiz_attempts = relationship("QuizAttempt", back_populates="student")


class Teacher(Base):
    __tablename__ = "teachers"
    id = Column(String, primary_key=True, default=_uuid)
    user_id = Column(String, ForeignKey("users.id"), nullable=False)
    name = Column(String, nullable=False)
    subject = Column(String, default="General")


class Parent(Base):
    __tablename__ = "parents"
    id = Column(String, primary_key=True, default=_uuid)
    user_id = Column(String, ForeignKey("users.id"), nullable=False)
    name = Column(String, nullable=False)
    student_id = Column(String, ForeignKey("students.id"), nullable=True)


class StudentProfile(Base):
    __tablename__ = "student_profiles"
    id = Column(String, primary_key=True, default=_uuid)
    student_id = Column(String, ForeignKey("students.id"), nullable=False)
    preferences = Column(JSON, default=list)
    strengths = Column(JSON, default=list)
    support_areas = Column(JSON, default=list)
    pace = Column(String, default="moderate")
    focus_pattern = Column(String, default="short-bursts")
    session_duration = Column(Integer, default=20)
    ai_summary = Column(Text, default="")
    student = relationship("Student", back_populates="profile")


class Subject(Base):
    __tablename__ = "subjects"
    id = Column(String, primary_key=True, default=_uuid)
    name = Column(String, nullable=False)
    description = Column(Text, default="")
    lessons = relationship("Lesson", back_populates="subject")


class Lesson(Base):
    __tablename__ = "lessons"
    id = Column(String, primary_key=True, default=_uuid)
    subject_id = Column(String, ForeignKey("subjects.id"), nullable=False)
    title = Column(String, nullable=False)
    content = Column(Text, default="")
    difficulty = Column(String, default="Beginner")
    learning_style = Column(String, default="Visual")
    subject = relationship("Subject", back_populates="lessons")


class LearningActivity(Base):
    __tablename__ = "learning_activities"
    id = Column(String, primary_key=True, default=_uuid)
    student_id = Column(String, ForeignKey("students.id"), nullable=False)
    subject = Column(String, nullable=False)
    lesson = Column(String, nullable=False)
    duration = Column(Integer, default=0)
    score = Column(Float, default=0.0)
    focus_level = Column(Float, default=0.0)
    date = Column(DateTime, default=datetime.utcnow)
    student = relationship("Student", back_populates="activities")


class QuizAttempt(Base):
    __tablename__ = "quiz_attempts"
    id = Column(String, primary_key=True, default=_uuid)
    student_id = Column(String, ForeignKey("students.id"), nullable=False)
    lesson_id = Column(String, ForeignKey("lessons.id"), nullable=True)
    score = Column(Float, default=0.0)
    difficulty = Column(String, default="Beginner")
    date = Column(DateTime, default=datetime.utcnow)
    student = relationship("Student", back_populates="quiz_attempts")


class Recommendation(Base):
    __tablename__ = "recommendations"
    id = Column(String, primary_key=True, default=_uuid)
    student_id = Column(String, ForeignKey("students.id"), nullable=False)
    title = Column(String, nullable=False)
    reason = Column(Text, default="")
    difficulty = Column(String, default="Beginner")
    learning_style = Column(String, default="Visual")
    estimated_time = Column(Integer, default=15)
    subject = Column(String, default="General")
    created_at = Column(DateTime, default=datetime.utcnow)


class AIInteraction(Base):
    __tablename__ = "ai_interactions"
    id = Column(String, primary_key=True, default=_uuid)
    student_id = Column(String, ForeignKey("students.id"), nullable=True)
    interaction_type = Column(String, nullable=False)
    input_text = Column(Text, default="")
    output_text = Column(Text, default="")
    timestamp = Column(DateTime, default=datetime.utcnow)


class ModelPrediction(Base):
    __tablename__ = "model_predictions"
    id = Column(String, primary_key=True, default=_uuid)
    student_id = Column(String, ForeignKey("students.id"), nullable=True)
    model_type = Column(String, nullable=False)
    prediction = Column(String, nullable=False)
    confidence = Column(Float, default=0.0)
    timestamp = Column(DateTime, default=datetime.utcnow)


class ProgressReport(Base):
    __tablename__ = "progress_reports"
    id = Column(String, primary_key=True, default=_uuid)
    student_id = Column(String, ForeignKey("students.id"), nullable=False)
    period = Column(String, default="weekly")
    summary = Column(Text, default="")
    metrics = Column(JSON, default=dict)
    generated_at = Column(DateTime, default=datetime.utcnow)


class Notification(Base):
    __tablename__ = "notifications"
    id = Column(String, primary_key=True, default=_uuid)
    user_id = Column(String, ForeignKey("users.id"), nullable=False)
    title = Column(String, nullable=False)
    message = Column(Text, default="")
    read = Column(Boolean, default=False)
    type = Column(String, default="lesson")
    created_at = Column(DateTime, default=datetime.utcnow)
