"""
Embedding Service — Generate and manage FIR vector embeddings.

Handles:
- Single FIR embedding generation (summarize → embed → store)
- Batch embedding of all unprocessed FIRs
- Semantic similarity search via pgvector
"""

import logging
from uuid import UUID

from sqlalchemy.orm import Session

from app.ai.llm_client import generate_embedding, generate_embeddings_batch
from app.ai.summarization_service import summarize_fir
from app.models.fir import FIR
from app.repositories.ai_repository import (
    get_firs_without_embeddings,
    search_similar_embeddings,
    store_embedding,
)

logger = logging.getLogger(__name__)


def embed_fir(db: Session, fir_id: UUID) -> dict:
    """Generate embedding for a single FIR.

    Pipeline: Fetch FIR → Summarize → Generate embedding → Store.

    Args:
        db: Database session.
        fir_id: UUID of the FIR to process.

    Returns:
        Dict with fir_id, status, and summary.
    """
    fir = db.query(FIR).filter(FIR.id == fir_id).first()
    if not fir:
        raise ValueError(f"FIR with id {fir_id} not found.")

    # Step 1: Summarize the FIR
    summary_data = summarize_fir(fir.fir_text)

    # Step 2: Create text for embedding (summary + keywords for richer representation)
    embed_text = (
        f"{summary_data['crime_summary']} "
        f"Crime Type: {summary_data['crime_type']}. "
        f"Locations: {', '.join(summary_data.get('locations', []))}. "
        f"Keywords: {', '.join(summary_data.get('keywords', []))}"
    )

    # Step 3: Generate embedding vector
    embedding_vector = generate_embedding(embed_text)

    # Step 4: Store in database
    keywords_str = ", ".join(summary_data.get("keywords", []))
    store_embedding(
        db=db,
        fir_id=fir_id,
        embedding=embedding_vector,
        summary=summary_data["crime_summary"],
        crime_type=summary_data["crime_type"],
        keywords=keywords_str,
    )

    # Step 5: Also update the FIR's summary_text if not already set
    if not fir.summary_text:
        fir.summary_text = summary_data["crime_summary"]
        db.commit()

    logger.info("Embedded FIR %s successfully.", fir_id)
    return {
        "fir_id": fir_id,
        "status": "success",
        "summary": summary_data["crime_summary"],
    }


def embed_all_firs(db: Session) -> dict:
    """Batch embed all FIRs that don't have embeddings yet.

    Returns:
        Dict with processed, failed, and total_pending counts.
    """
    pending_firs = get_firs_without_embeddings(db)
    processed = 0
    failed = 0

    for fir in pending_firs:
        try:
            embed_fir(db, fir.id)
            processed += 1
        except Exception as e:
            logger.error("Failed to embed FIR %s: %s", fir.id, e)
            failed += 1

    return {
        "processed": processed,
        "failed": failed,
        "total_pending": len(pending_firs),
    }


def search_similar_firs(
    db: Session, query_text: str, top_k: int = 5
) -> list[dict]:
    """Search for similar FIRs using semantic similarity.

    Args:
        db: Database session.
        query_text: Free text query describing an incident.
        top_k: Number of results to return.

    Returns:
        List of similar FIR results with similarity scores.
    """
    # Generate embedding for the query text
    query_vector = generate_embedding(query_text)

    # Search pgvector
    results = search_similar_embeddings(db, query_vector, top_k)

    return results
