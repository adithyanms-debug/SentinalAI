"""
Pydantic schemas for all AI features.

Covers: FIR summarization, semantic search, NL-to-SQL, investigation briefs,
crime trend analysis, dashboard insights, and the investigation copilot.
"""

from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, Field


# ---------------------------------------------------------------------------
# FIR Summarization
# ---------------------------------------------------------------------------


class FIRSummaryResponse(BaseModel):
    """Structured FIR summary produced by AI."""

    fir_id: UUID
    crime_summary: str
    crime_type: str
    timeline: list[str] = Field(default_factory=list)
    suspect_details: list[str] = Field(default_factory=list)
    victim_details: list[str] = Field(default_factory=list)
    locations: list[str] = Field(default_factory=list)
    key_evidence: list[str] = Field(default_factory=list)
    investigation_notes: list[str] = Field(default_factory=list)
    keywords: list[str] = Field(default_factory=list)


class CrimeClassificationResponse(BaseModel):
    """AI-classified crime category."""

    fir_id: UUID
    predicted_type: str
    confidence: str
    reasoning: str


class EntityExtractionResponse(BaseModel):
    """Entities extracted from a FIR by AI."""

    fir_id: UUID
    persons: list[str] = Field(default_factory=list)
    victims: list[str] = Field(default_factory=list)
    suspects: list[str] = Field(default_factory=list)
    vehicles: list[str] = Field(default_factory=list)
    phone_numbers: list[str] = Field(default_factory=list)
    locations: list[str] = Field(default_factory=list)
    dates: list[str] = Field(default_factory=list)
    weapons: list[str] = Field(default_factory=list)
    crime_objects: list[str] = Field(default_factory=list)


class KeywordExtractionResponse(BaseModel):
    """Keywords extracted from a FIR by AI."""

    fir_id: UUID
    keywords: list[str]


# ---------------------------------------------------------------------------
# Semantic Search / Similar FIRs
# ---------------------------------------------------------------------------


class SimilarFIRResult(BaseModel):
    """A single similar FIR result."""

    fir_id: UUID
    fir_number: str
    similarity_score: float
    summary: str | None = None
    crime_type: str | None = None
    keywords: str | None = None


class SimilarFIRSearchRequest(BaseModel):
    """Request body for free-text FIR similarity search."""

    query_text: str = Field(
        ..., description="Free text describing an incident or crime."
    )
    top_k: int = Field(default=5, ge=1, le=20)


class SimilarFIRSearchResponse(BaseModel):
    """Response for similar FIR search."""

    query: str
    results: list[SimilarFIRResult]


class SimilarCaseResult(BaseModel):
    """A similar case found via semantic search."""

    case_id: UUID
    case_number: str
    title: str
    crime_type: str
    district: str
    similarity_score: float
    summary: str | None = None


class SimilarCaseResponse(BaseModel):
    """Response for similar case retrieval."""

    case_id: UUID
    similar_cases: list[SimilarCaseResult]


# ---------------------------------------------------------------------------
# Natural Language Query
# ---------------------------------------------------------------------------


class NLQueryRequest(BaseModel):
    """Natural language query input."""

    query: str = Field(
        ..., description="Plain English query about crime data."
    )


class NLQueryResponse(BaseModel):
    """Response for natural language query."""

    original_query: str
    generated_sql: str
    results: list[dict] = Field(default_factory=list)
    ai_summary: str
    row_count: int = 0


# ---------------------------------------------------------------------------
# Investigation Brief
# ---------------------------------------------------------------------------


class InvestigationBriefResponse(BaseModel):
    """AI-generated investigation brief for a case."""

    case_id: UUID
    case_number: str
    current_fir_summary: str
    similar_case_analysis: str
    common_crime_patterns: str
    district_trends: str
    investigation_leads: list[str] = Field(default_factory=list)
    repeat_offender_info: str
    ai_conclusion: str


# ---------------------------------------------------------------------------
# Dashboard & Trend Intelligence
# ---------------------------------------------------------------------------


class DashboardInsightResponse(BaseModel):
    """AI-generated narrative summary of dashboard data."""

    insight: str
    generated_at: datetime


class CrimeTrendItem(BaseModel):
    """A single crime trend insight."""

    trend: str
    explanation: str


class CrimeTrendAnalysisResponse(BaseModel):
    """AI crime trend analysis."""

    trends: list[CrimeTrendItem]
    overall_summary: str
    generated_at: datetime


class HotspotInsightResponse(BaseModel):
    """AI hotspot intelligence."""

    insights: list[dict]
    generated_at: datetime


class RepeatOffenderResult(BaseModel):
    """A detected repeat offender."""

    criminal_id: UUID
    name: str
    alias: str | None = None
    case_count: int
    risk_level: str | None = None
    cases: list[str] = Field(default_factory=list)


class RepeatOffenderResponse(BaseModel):
    """Repeat offender detection results."""

    offenders: list[RepeatOffenderResult]
    ai_analysis: str


# ---------------------------------------------------------------------------
# Investigation Copilot (Chat)
# ---------------------------------------------------------------------------


class ChatSessionCreate(BaseModel):
    """Create a new chat session."""

    user_id: UUID | None = None
    title: str | None = None


class ChatSessionResponse(BaseModel):
    """Chat session metadata."""

    id: UUID
    user_id: UUID | None = None
    title: str | None = None
    created_at: datetime | None = None

    class Config:
        from_attributes = True


class ChatMessageRequest(BaseModel):
    """Send a message to the copilot."""

    session_id: UUID
    message: str


class ChatMessageResponse(BaseModel):
    """Single chat message."""

    id: UUID
    session_id: UUID
    role: str
    content: str
    created_at: datetime | None = None

    class Config:
        from_attributes = True


class CopilotChatResponse(BaseModel):
    """Full response from the copilot."""

    session_id: UUID
    user_message: str
    assistant_response: str
    messages: list[ChatMessageResponse] = Field(default_factory=list)


# ---------------------------------------------------------------------------
# Embedding Management
# ---------------------------------------------------------------------------


class EmbeddingStatusResponse(BaseModel):
    """Status after embedding operation."""

    fir_id: UUID
    status: str
    summary: str | None = None


class BatchEmbeddingResponse(BaseModel):
    """Status after batch embedding."""

    processed: int
    failed: int
    total_pending: int
