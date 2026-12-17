"""
EduAdapt AI - Student Routes
Student profile, progress, and CRUD operations.
"""
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.models import Student, StudentProfile, LearningActivity, Recommendation
from app.schemas import StudentOut, ProfileUpdate, ProfileOut, RecommendationOut

router = APIRouter(prefix="/students", tags=["students"])


@router.get("/{student_id}", response_model=StudentOut)
def get_student(student_id: str, db: Session = Depends(get_db)):
    student = db.query(Student).filter(Student.id == student_id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Student not found")
    return StudentOut(id=student.id, name=student.name, grade=student.grade, email=student.user.email)


@router.get("/{student_id}/profile", response_model=ProfileOut)
def get_profile(student_id: str, db: Session = Depends(get_db)):
    profile = db.query(StudentProfile).filter(StudentProfile.student_id == student_id).first()
    if not profile:
        raise HTTPException(status_code=404, detail="Profile not found")
    return ProfileOut(
        student_id=profile.student_id, preferences=profile.preferences or [],
        strengths=profile.strengths or [], support_areas=profile.support_areas or [],
        pace=profile.pace, focus_pattern=profile.focus_pattern,
        session_duration=profile.session_duration, ai_summary=profile.ai_summary,
    )


@router.put("/{student_id}/profile", response_model=ProfileOut)
def update_profile(student_id: str, payload: ProfileUpdate, db: Session = Depends(get_db)):
    profile = db.query(StudentProfile).filter(StudentProfile.student_id == student_id).first()
    if not profile:
        raise HTTPException(status_code=404, detail="Profile not found")
    for field, value in payload.model_dump(exclude_unset=True).items():
        if hasattr(profile, field):
            setattr(profile, field, value)
    db.commit()
    db.refresh(profile)
    return ProfileOut(
        student_id=profile.student_id, preferences=profile.preferences or [],
        strengths=profile.strengths or [], support_areas=profile.support_areas or [],
        pace=profile.pace, focus_pattern=profile.focus_pattern,
        session_duration=profile.session_duration, ai_summary=profile.ai_summary,
    )


@router.get("/{student_id}/progress")
def get_progress(student_id: str, db: Session = Depends(get_db)):
    activities = db.query(LearningActivity).filter(
        LearningActivity.student_id == student_id
    ).order_by(LearningActivity.date.desc()).limit(20).all()
    if not activities:
        return {
            "learning_score": 82, "focus_level": 76, "weekly_progress": 14,
            "completed_lessons": 18, "quiz_accuracy": 84,
            "weekly_activity": [], "subject_performance": [], "focus_trend": [],
        }
    avg_score = sum(a.score for a in activities) / len(activities)
    avg_focus = sum(a.focus_level for a in activities) / len(activities)
    return {
        "learning_score": round(avg_score, 1), "focus_level": round(avg_focus, 1),
        "weekly_progress": 14, "completed_lessons": len(activities),
        "quiz_accuracy": round(avg_score, 1),
        "weekly_activity": [{"day": a.date.strftime("%a"), "minutes": a.duration, "score": a.score} for a in activities[:7]],
        "subject_performance": [], "focus_trend": [],
    }


@router.get("/{student_id}/recommendations", response_model=list[RecommendationOut])
def get_recommendations(student_id: str, db: Session = Depends(get_db)):
    return db.query(Recommendation).filter(
        Recommendation.student_id == student_id
    ).order_by(Recommendation.created_at.desc()).limit(10).all()


@router.post("/{student_id}/assessment")
def submit_assessment(student_id: str, score: float, db: Session = Depends(get_db)):
    activity = LearningActivity(
        student_id=student_id, subject="General", lesson="Assessment",
        duration=15, score=score, focus_level=75.0,
    )
    db.add(activity)
    db.commit()
    return {"status": "recorded", "score": score}
