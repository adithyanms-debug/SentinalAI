import uuid
from sqlalchemy import Column, String, Text, ForeignKey, DateTime
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.sql import func
from app.db.postgres import Base


class FIR(Base):
    __tablename__ = "firs"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    crime_case_id = Column(UUID(as_uuid=True), ForeignKey("crime_cases.id"), nullable=False)
    fir_number = Column(String, unique=True, nullable=False)
    fir_text = Column(Text, nullable=False)
    summary_text = Column(Text, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())