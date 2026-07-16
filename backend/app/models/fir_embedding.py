import uuid

from sqlalchemy import Column, DateTime, ForeignKey, String, Text
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.sql import func

from pgvector.sqlalchemy import Vector

from app.db.postgres import Base


class FIREmbedding(Base):
    """Stores FIR embeddings for semantic similarity search via pgvector."""

    __tablename__ = "fir_embeddings"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    fir_id = Column(
        UUID(as_uuid=True), ForeignKey("firs.id"), nullable=False, unique=True
    )
    embedding = Column(Vector(768), nullable=False)
    summary = Column(Text, nullable=True)
    crime_type = Column(String, nullable=True)
    keywords = Column(Text, nullable=True)  # comma-separated keywords
    created_at = Column(DateTime(timezone=True), server_default=func.now())
