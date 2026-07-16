"""
Initialize pgvector extension and create indexes.

Called once during application startup to ensure the vector extension
and any required indexes exist in the database.
"""

import logging

from sqlalchemy import text
from sqlalchemy.orm import Session

logger = logging.getLogger(__name__)


def init_pgvector(db: Session) -> None:
    """Create the pgvector extension and IVFFlat index if they don't exist."""
    try:
        db.execute(text("CREATE EXTENSION IF NOT EXISTS vector"))
        db.commit()
        logger.info("pgvector extension initialized successfully.")
    except Exception as e:
        db.rollback()
        logger.warning("Could not initialize pgvector extension: %s", e)

    # Create IVFFlat index for fast cosine similarity search.
    # IVFFlat requires existing data to build, so we use IF NOT EXISTS
    # and it will work once embeddings are populated.
    try:
        db.execute(
            text(
                """
                CREATE INDEX IF NOT EXISTS idx_fir_embeddings_ivfflat
                ON fir_embeddings
                USING ivfflat (embedding vector_cosine_ops)
                WITH (lists = 100)
                """
            )
        )
        db.commit()
        logger.info("IVFFlat index created/verified successfully.")
    except Exception as e:
        db.rollback()
        logger.warning(
            "Could not create IVFFlat index (will be created after data is populated): %s",
            e,
        )
