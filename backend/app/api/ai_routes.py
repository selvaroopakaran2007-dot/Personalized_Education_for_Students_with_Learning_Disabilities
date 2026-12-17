"""
EduAdapt AI - AI Routes
Endpoints for ML, DL, NLP, SLM, GenAI, and Agentic AI services.
"""
from fastapi import APIRouter

from app.schemas import (
    PredictionRequest, PredictionResponse, ModelMetrics,
    NLPRequest, NLPResponse, ExplainRequest, ExplainResponse,
    GenerateContentRequest, GenerateContentResponse,
    AgentRequest, AgentResponse,
)
from app.services import ml_service, dl_service, nlp_service, slm_service, genai_service, agent_service

router = APIRouter(prefix="/ai", tags=["ai"])


@router.post("/ml/predict", response_model=PredictionResponse)
def ml_predict(payload: PredictionRequest):
    return PredictionResponse(**ml_service.predict(payload.features))


@router.get("/ml/metrics", response_model=list[ModelMetrics])
def ml_metrics():
    results = ml_service.train_all_models()
    return [ModelMetrics(**m) for m in results.values()]


@router.get("/ml/feature-importance")
def ml_feature_importance():
    return ml_service.get_feature_importance()


@router.post("/dl/predict", response_model=PredictionResponse)
def dl_predict(payload: PredictionRequest):
    return PredictionResponse(**dl_service.predict(payload.features))


@router.get("/dl/metrics")
def dl_metrics():
    return dl_service.train_lstm()


@router.get("/dl/comparison", response_model=list[ModelMetrics])
def dl_comparison():
    return [ModelMetrics(**m) for m in dl_service.get_model_comparison()]


@router.post("/nlp/analyze", response_model=NLPResponse)
def nlp_analyze(payload: NLPRequest):
    return NLPResponse(**nlp_service.analyze_text(payload.text))


@router.post("/explain", response_model=ExplainResponse)
def explain(payload: ExplainRequest):
    return ExplainResponse(answer=slm_service.explain(payload.question, payload.style or "simple"))


@router.post("/generate-content", response_model=GenerateContentResponse)
def generate_content(payload: GenerateContentRequest):
    return GenerateContentResponse(content=genai_service.generate_content(payload.topic, payload.preference, payload.difficulty))


@router.post("/agent/tutor", response_model=AgentResponse)
def agent_tutor(payload: AgentRequest):
    return AgentResponse(**agent_service.tutor(payload.message, payload.student_id))
