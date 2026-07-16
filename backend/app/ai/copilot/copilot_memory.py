"""
Copilot Memory — Persistent chat session management.

Stores conversation history in PostgreSQL for:
- Multi-turn investigation conversations
- Audit trail of AI-assisted investigations
- Session resumption across user sessions
"""

import logging
from uuid import UUID

from sqlalchemy.orm import Session

from app.repositories.ai_repository import (
    create_chat_session,
    get_chat_history,
    get_chat_session,
    store_chat_message,
)

logger = logging.getLogger(__name__)


def create_session(
    db: Session, user_id: UUID | None = None, title: str | None = None
) -> dict:
    """Create a new chat session.

    Args:
        db: Database session.
        user_id: Optional user ID for the session owner.
        title: Optional session title.

    Returns:
        Dict with session info.
    """
    session = create_chat_session(db, user_id=user_id, title=title)
    return {
        "id": session.id,
        "user_id": session.user_id,
        "title": session.title,
        "created_at": session.created_at,
    }


def add_message(
    db: Session, session_id: UUID, role: str, content: str
) -> dict:
    """Add a message to a chat session.

    Args:
        db: Database session.
        session_id: Chat session UUID.
        role: Message role ("user", "assistant", "system").
        content: Message content.

    Returns:
        Dict with message info.
    """
    session = get_chat_session(db, session_id)
    if not session:
        raise ValueError(f"Chat session {session_id} not found.")

    message = store_chat_message(db, session_id, role, content)
    return {
        "id": message.id,
        "session_id": message.session_id,
        "role": message.role,
        "content": message.content,
        "created_at": message.created_at,
    }


def get_history(db: Session, session_id: UUID) -> list[dict]:
    """Get conversation history for a session.

    Args:
        db: Database session.
        session_id: Chat session UUID.

    Returns:
        List of message dicts ordered chronologically.
    """
    messages = get_chat_history(db, session_id)
    return [
        {
            "id": msg.id,
            "session_id": msg.session_id,
            "role": msg.role,
            "content": msg.content,
            "created_at": msg.created_at,
        }
        for msg in messages
    ]


def get_history_for_copilot(db: Session, session_id: UUID) -> list[dict]:
    """Get conversation history formatted for the LangGraph copilot.

    Returns messages in the format expected by the agent state.

    Args:
        db: Database session.
        session_id: Chat session UUID.

    Returns:
        List of {"role": ..., "content": ...} dicts.
    """
    messages = get_chat_history(db, session_id)
    return [{"role": msg.role, "content": msg.content} for msg in messages]
