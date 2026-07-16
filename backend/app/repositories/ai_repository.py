"""
AI Repository — Data access layer for AI-specific database operations.

Handles: FIR embeddings (pgvector), chat sessions/messages, repeat offender queries.
"""

import logging
from uuid import UUID

from sqlalchemy import func, text
from sqlalchemy.orm import Session

from app.models.case_criminal_map import CaseCriminalMap
from app.models.chat_session import ChatMessage, ChatSession
from app.models.crime_case import CrimeCase
from app.models.criminal import Criminal
from app.models.fir import FIR
from app.models.fir_embedding import FIREmbedding

logger = logging.getLogger(__name__)


# ---------------------------------------------------------------------------
# FIR Embeddings
# ---------------------------------------------------------------------------


def store_embedding(
    db: Session,
    fir_id: UUID,
    embedding: list[float],
    summary: str | None = None,
    crime_type: str | None = None,
    keywords: str | None = None,
) -> FIREmbedding:
    """Store or update embedding for a FIR."""
    existing = db.query(FIREmbedding).filter(FIREmbedding.fir_id == fir_id).first()
    if existing:
        existing.embedding = embedding
        existing.summary = summary
        existing.crime_type = crime_type
        existing.keywords = keywords
    else:
        existing = FIREmbedding(
            fir_id=fir_id,
            embedding=embedding,
            summary=summary,
            crime_type=crime_type,
            keywords=keywords,
        )
        db.add(existing)
    db.commit()
    db.refresh(existing)
    return existing


def get_embedding_by_fir_id(db: Session, fir_id: UUID) -> FIREmbedding | None:
    """Get embedding record for a specific FIR."""
    return db.query(FIREmbedding).filter(FIREmbedding.fir_id == fir_id).first()


def search_similar_embeddings(
    db: Session, query_vector: list[float], top_k: int = 5
) -> list[dict]:
    """Search for similar FIR embeddings using pgvector cosine distance.

    Returns list of dicts with fir_id, fir_number, similarity_score, summary, etc.
    """
    vector_str = "[" + ",".join(str(v) for v in query_vector) + "]"

    results = db.execute(
        text(
            """
            SELECT
                fe.fir_id,
                f.fir_number,
                1 - (fe.embedding <=> :query_vector::vector) AS similarity_score,
                fe.summary,
                fe.crime_type,
                fe.keywords
            FROM fir_embeddings fe
            JOIN firs f ON f.id = fe.fir_id
            ORDER BY fe.embedding <=> :query_vector::vector
            LIMIT :top_k
            """
        ),
        {"query_vector": vector_str, "top_k": top_k},
    ).fetchall()

    return [
        {
            "fir_id": row[0],
            "fir_number": row[1],
            "similarity_score": float(row[2]),
            "summary": row[3],
            "crime_type": row[4],
            "keywords": row[5],
        }
        for row in results
    ]


def get_firs_without_embeddings(db: Session) -> list[FIR]:
    """Get all FIRs that don't have embeddings yet."""
    embedded_fir_ids = db.query(FIREmbedding.fir_id).subquery()
    return (
        db.query(FIR).filter(FIR.id.notin_(db.query(embedded_fir_ids.c.fir_id))).all()
    )


# ---------------------------------------------------------------------------
# Chat Sessions & Messages
# ---------------------------------------------------------------------------


def create_chat_session(
    db: Session, user_id: UUID | None = None, title: str | None = None
) -> ChatSession:
    """Create a new chat session."""
    session = ChatSession(user_id=user_id, title=title)
    db.add(session)
    db.commit()
    db.refresh(session)
    return session


def get_chat_session(db: Session, session_id: UUID) -> ChatSession | None:
    """Get a chat session by ID."""
    return db.query(ChatSession).filter(ChatSession.id == session_id).first()


def store_chat_message(
    db: Session, session_id: UUID, role: str, content: str
) -> ChatMessage:
    """Store a chat message."""
    message = ChatMessage(session_id=session_id, role=role, content=content)
    db.add(message)
    db.commit()
    db.refresh(message)
    return message


def get_chat_history(db: Session, session_id: UUID) -> list[ChatMessage]:
    """Get all messages for a chat session, ordered chronologically."""
    return (
        db.query(ChatMessage)
        .filter(ChatMessage.session_id == session_id)
        .order_by(ChatMessage.created_at.asc())
        .all()
    )


# ---------------------------------------------------------------------------
# Repeat Offenders
# ---------------------------------------------------------------------------


def get_repeat_offenders(db: Session, min_cases: int = 2) -> list[dict]:
    """Identify criminals appearing in multiple cases."""
    results = (
        db.query(
            Criminal.id,
            Criminal.name,
            Criminal.alias,
            Criminal.risk_level,
            func.count(CaseCriminalMap.case_id).label("case_count"),
        )
        .join(CaseCriminalMap, CaseCriminalMap.criminal_id == Criminal.id)
        .group_by(Criminal.id, Criminal.name, Criminal.alias, Criminal.risk_level)
        .having(func.count(CaseCriminalMap.case_id) >= min_cases)
        .order_by(func.count(CaseCriminalMap.case_id).desc())
        .all()
    )

    offenders = []
    for row in results:
        # Get case numbers for this criminal
        case_numbers = (
            db.query(CrimeCase.case_number)
            .join(CaseCriminalMap, CaseCriminalMap.case_id == CrimeCase.id)
            .filter(CaseCriminalMap.criminal_id == row[0])
            .all()
        )
        offenders.append(
            {
                "criminal_id": row[0],
                "name": row[1],
                "alias": row[2],
                "risk_level": row[3],
                "case_count": row[4],
                "cases": [cn[0] for cn in case_numbers],
            }
        )

    return offenders
