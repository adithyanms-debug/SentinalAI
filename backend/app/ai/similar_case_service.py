"""
Similar Case Service — Find and analyze similar crime cases.

Uses FIR embeddings + pgvector for semantic similarity,
then LLM for cross-case pattern analysis.
"""

import logging
from uuid import UUID

from sqlalchemy.orm import Session

from app.ai.embedding_service import search_similar_firs
from app.ai.llm_client import generate_text
from app.models.crime_case import CrimeCase
from app.models.fir import FIR
from app.models.fir_embedding import FIREmbedding

logger = logging.getLogger(__name__)


def find_similar_cases(db: Session, case_id: UUID, top_k: int = 5) -> dict:
    """Find similar cases to a given case using semantic search.

    Pipeline:
    1. Fetch FIRs for the given case
    2. Use their embeddings to search for similar FIRs
    3. Map similar FIRs back to their parent cases
    4. De-duplicate and rank

    Args:
        db: Database session.
        case_id: UUID of the case to find similar ones for.
        top_k: Number of similar cases to return.

    Returns:
        Dict with case_id and similar_cases list.
    """
    # Get FIRs for this case
    case = db.query(CrimeCase).filter(CrimeCase.id == case_id).first()
    if not case:
        raise ValueError(f"Case with id {case_id} not found.")

    firs = db.query(FIR).filter(FIR.crime_case_id == case_id).all()
    if not firs:
        raise ValueError(f"No FIRs found for case {case_id}.")

    # Use the first FIR's text for similarity search
    fir = firs[0]

    # Check if embedding exists; if not, use raw text
    embedding_record = (
        db.query(FIREmbedding).filter(FIREmbedding.fir_id == fir.id).first()
    )
    search_text = (
        embedding_record.summary if embedding_record and embedding_record.summary
        else fir.fir_text[:2000]  # Truncate for embedding if no summary
    )

    # Search for similar FIRs
    similar_firs = search_similar_firs(db, search_text, top_k=top_k + 5)

    # Map FIRs back to cases and de-duplicate
    seen_case_ids = {case_id}  # Exclude the source case
    similar_cases = []

    for sim_fir in similar_firs:
        fir_record = db.query(FIR).filter(FIR.id == sim_fir["fir_id"]).first()
        if not fir_record:
            continue

        parent_case = (
            db.query(CrimeCase)
            .filter(CrimeCase.id == fir_record.crime_case_id)
            .first()
        )
        if not parent_case or parent_case.id in seen_case_ids:
            continue

        seen_case_ids.add(parent_case.id)
        similar_cases.append(
            {
                "case_id": parent_case.id,
                "case_number": parent_case.case_number,
                "title": parent_case.title,
                "crime_type": parent_case.crime_type,
                "district": parent_case.district,
                "similarity_score": sim_fir["similarity_score"],
                "summary": sim_fir.get("summary"),
            }
        )

        if len(similar_cases) >= top_k:
            break

    return {
        "case_id": case_id,
        "similar_cases": similar_cases,
    }


def find_similar_by_text(db: Session, query_text: str, top_k: int = 5) -> list[dict]:
    """Free-text similarity search — user pastes a complaint description.

    Args:
        db: Database session.
        query_text: Free text describing a crime/incident.
        top_k: Number of results.

    Returns:
        List of similar FIR results.
    """
    return search_similar_firs(db, query_text, top_k)


def generate_case_comparison(
    current_case_summary: str, similar_cases: list[dict]
) -> str:
    """Generate AI analysis comparing current case with similar cases.

    Args:
        current_case_summary: Summary of the current case.
        similar_cases: List of similar case data.

    Returns:
        AI-generated comparison analysis text.
    """
    if not similar_cases:
        return "No similar cases found for comparison."

    cases_text = ""
    for i, case in enumerate(similar_cases, 1):
        cases_text += (
            f"\n{i}. Case {case.get('case_number', 'N/A')} "
            f"({case.get('crime_type', 'Unknown')}): "
            f"{case.get('summary', 'No summary available')}"
        )

    prompt = f"""Analyze the following current case and its similar historical cases.
Identify common patterns, modus operandi similarities, and potential investigation leads.

CURRENT CASE:
{current_case_summary}

SIMILAR CASES:
{cases_text}

Provide:
1. Common crime patterns across these cases
2. Modus operandi similarities
3. District/location patterns
4. Potential investigation leads based on how similar cases were handled
5. Any repeat patterns that suggest connected criminal activity"""

    return generate_text(
        prompt=prompt,
        system_instruction=(
            "You are a senior crime analyst. Provide concise, "
            "actionable intelligence for investigators."
        ),
    )
