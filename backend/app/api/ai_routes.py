"""
AI Routes — All AI feature API endpoints.

Prefix: /api/ai
Tags: AI

Covers:
- FIR Summarization, Classification, Entity/Keyword Extraction
- FIR Embedding & Semantic Search
- Similar Case Retrieval
- Natural Language Crime Query
- Dashboard Insights, Crime Trends, Hotspots
- Repeat Offender Detection
- Investigation Brief Generation
- Investigation Copilot (Chat)
"""

from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.core.dependencies import get_db
from app.models.fir import FIR
from app.schemas.ai_schemas import (
    BatchEmbeddingResponse,
    ChatMessageRequest,
    ChatSessionCreate,
    ChatSessionResponse,
    CopilotChatResponse,
    CrimeClassificationResponse,
    CrimeTrendAnalysisResponse,
    DashboardInsightResponse,
    EmbeddingStatusResponse,
    EntityExtractionResponse,
    FIRSummaryResponse,
    HotspotInsightResponse,
    InvestigationBriefResponse,
    KeywordExtractionResponse,
    NLQueryRequest,
    NLQueryResponse,
    RepeatOffenderResponse,
    SimilarCaseResponse,
    SimilarFIRSearchRequest,
    SimilarFIRSearchResponse,
    ChatMessageResponse,
)

router = APIRouter()


# ---------------------------------------------------------------------------
# FIR Summarization & Analysis
# ---------------------------------------------------------------------------


@router.post("/summarize/{fir_id}", response_model=FIRSummaryResponse)
def summarize_fir_endpoint(fir_id: UUID, db: Session = Depends(get_db)):
    """Summarize a specific FIR into structured investigation intelligence."""
    from app.ai.summarization_service import summarize_fir

    fir = db.query(FIR).filter(FIR.id == fir_id).first()
    if not fir:
        raise HTTPException(status_code=404, detail="FIR not found")

    result = summarize_fir(fir.fir_text)
    return FIRSummaryResponse(fir_id=fir_id, **result)


@router.post("/classify/{fir_id}", response_model=CrimeClassificationResponse)
def classify_fir_endpoint(fir_id: UUID, db: Session = Depends(get_db)):
    """Classify a FIR into a crime category using AI."""
    from app.ai.summarization_service import classify_crime

    fir = db.query(FIR).filter(FIR.id == fir_id).first()
    if not fir:
        raise HTTPException(status_code=404, detail="FIR not found")

    result = classify_crime(fir.fir_text)
    return CrimeClassificationResponse(fir_id=fir_id, **result)


@router.post("/entities/{fir_id}", response_model=EntityExtractionResponse)
def extract_entities_endpoint(fir_id: UUID, db: Session = Depends(get_db)):
    """Extract named entities from a FIR."""
    from app.ai.summarization_service import extract_entities

    fir = db.query(FIR).filter(FIR.id == fir_id).first()
    if not fir:
        raise HTTPException(status_code=404, detail="FIR not found")

    result = extract_entities(fir.fir_text)
    return EntityExtractionResponse(fir_id=fir_id, **result)


@router.post("/keywords/{fir_id}", response_model=KeywordExtractionResponse)
def extract_keywords_endpoint(fir_id: UUID, db: Session = Depends(get_db)):
    """Extract searchable keywords from a FIR."""
    from app.ai.summarization_service import extract_keywords

    fir = db.query(FIR).filter(FIR.id == fir_id).first()
    if not fir:
        raise HTTPException(status_code=404, detail="FIR not found")

    keywords = extract_keywords(fir.fir_text)
    return KeywordExtractionResponse(fir_id=fir_id, keywords=keywords)


# ---------------------------------------------------------------------------
# Embeddings & Semantic Search
# ---------------------------------------------------------------------------


@router.post("/embed/{fir_id}", response_model=EmbeddingStatusResponse)
def embed_fir_endpoint(fir_id: UUID, db: Session = Depends(get_db)):
    """Generate and store embedding for a specific FIR."""
    from app.ai.embedding_service import embed_fir

    try:
        result = embed_fir(db, fir_id)
        return EmbeddingStatusResponse(**result)
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))


@router.post("/embed-all", response_model=BatchEmbeddingResponse)
def embed_all_firs_endpoint(db: Session = Depends(get_db)):
    """Batch embed all FIRs without existing embeddings."""
    from app.ai.embedding_service import embed_all_firs

    result = embed_all_firs(db)
    return BatchEmbeddingResponse(**result)


@router.post("/similar-firs", response_model=SimilarFIRSearchResponse)
def search_similar_firs_endpoint(
    request: SimilarFIRSearchRequest, db: Session = Depends(get_db)
):
    """Search for similar FIRs using semantic similarity."""
    from app.ai.embedding_service import search_similar_firs

    results = search_similar_firs(db, request.query_text, top_k=request.top_k)

    return SimilarFIRSearchResponse(
        query=request.query_text,
        results=results,
    )


# ---------------------------------------------------------------------------
# Similar Cases
# ---------------------------------------------------------------------------


@router.get("/similar-cases/{case_id}", response_model=SimilarCaseResponse)
def find_similar_cases_endpoint(
    case_id: UUID,
    top_k: int = Query(default=5, ge=1, le=20),
    db: Session = Depends(get_db),
):
    """Find similar crime cases for a given case."""
    from app.ai.similar_case_service import find_similar_cases

    try:
        result = find_similar_cases(db, case_id, top_k=top_k)
        return SimilarCaseResponse(**result)
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))


# ---------------------------------------------------------------------------
# Natural Language Query
# ---------------------------------------------------------------------------


@router.post("/query", response_model=NLQueryResponse)
def natural_language_query_endpoint(
    request: NLQueryRequest, db: Session = Depends(get_db)
):
    """Query the crime database using natural language."""
    from app.ai.nl_query_service import process_natural_language_query

    result = process_natural_language_query(db, request.query)
    return NLQueryResponse(**result)


# ---------------------------------------------------------------------------
# Dashboard & Trend Intelligence
# ---------------------------------------------------------------------------


@router.get("/dashboard-insights", response_model=DashboardInsightResponse)
def dashboard_insights_endpoint(db: Session = Depends(get_db)):
    """Generate AI narrative insights from dashboard data."""
    from app.ai.dashboard_ai_service import generate_dashboard_insights

    result = generate_dashboard_insights(db)
    return DashboardInsightResponse(**result)


@router.get("/crime-trends", response_model=CrimeTrendAnalysisResponse)
def crime_trends_endpoint(db: Session = Depends(get_db)):
    """Analyze crime trends and provide explanations."""
    from app.ai.dashboard_ai_service import analyze_crime_trends

    result = analyze_crime_trends(db)
    return CrimeTrendAnalysisResponse(**result)


@router.get("/hotspots")
def hotspot_intelligence_endpoint(
    district: str | None = Query(default=None),
    db: Session = Depends(get_db),
):
    """Generate AI hotspot intelligence."""
    from app.ai.dashboard_ai_service import generate_hotspot_intelligence

    result = generate_hotspot_intelligence(db, district=district)
    return result


@router.get("/repeat-offenders", response_model=RepeatOffenderResponse)
def repeat_offenders_endpoint(db: Session = Depends(get_db)):
    """Detect repeat offenders across multiple cases."""
    from app.ai.dashboard_ai_service import detect_repeat_offenders

    result = detect_repeat_offenders(db)
    return RepeatOffenderResponse(**result)


# ---------------------------------------------------------------------------
# Investigation Brief
# ---------------------------------------------------------------------------


@router.post(
    "/investigation-brief/{case_id}", response_model=InvestigationBriefResponse
)
def investigation_brief_endpoint(case_id: UUID, db: Session = Depends(get_db)):
    """Generate a comprehensive AI investigation brief."""
    from app.ai.investigation_service import generate_investigation_brief

    try:
        result = generate_investigation_brief(db, case_id)
        return InvestigationBriefResponse(**result)
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))


# ---------------------------------------------------------------------------
# Investigation Copilot (Chat)
# ---------------------------------------------------------------------------


@router.post("/copilot/session", response_model=ChatSessionResponse)
def create_chat_session_endpoint(
    request: ChatSessionCreate, db: Session = Depends(get_db)
):
    """Create a new investigation copilot chat session."""
    from app.ai.copilot.copilot_memory import create_session

    result = create_session(db, user_id=request.user_id, title=request.title)
    return ChatSessionResponse(**result)


@router.post("/copilot/chat", response_model=CopilotChatResponse)
def copilot_chat_endpoint(
    request: ChatMessageRequest, db: Session = Depends(get_db)
):
    """Send a message to the investigation copilot."""
    from app.ai.copilot.copilot_agent import run_copilot
    from app.ai.copilot.copilot_memory import (
        add_message,
        get_history,
        get_history_for_copilot,
    )

    # Get conversation history
    history = get_history_for_copilot(db, request.session_id)

    # Store user message
    add_message(db, request.session_id, "user", request.message)

    # Run copilot
    response = run_copilot(db, request.message, conversation_history=history)

    # Store assistant response
    add_message(db, request.session_id, "assistant", response)

    # Get updated history
    all_messages = get_history(db, request.session_id)

    return CopilotChatResponse(
        session_id=request.session_id,
        user_message=request.message,
        assistant_response=response,
        messages=all_messages,
    )


@router.get("/copilot/history/{session_id}")
def copilot_history_endpoint(session_id: UUID, db: Session = Depends(get_db)):
    """Get conversation history for a chat session."""
    from app.ai.copilot.copilot_memory import get_history

    history = get_history(db, session_id)
    return {"session_id": session_id, "messages": history}
