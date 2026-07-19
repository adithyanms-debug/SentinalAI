import uuid
from sqlalchemy import Column, ForeignKey, String
from sqlalchemy.dialects.postgresql import UUID
from app.db.postgres import Base


class CaseCriminalMap(Base):
    __tablename__ = "case_criminal_map"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    case_id = Column(UUID(as_uuid=True), ForeignKey("crime_cases.id"), nullable=False)
    criminal_id = Column(UUID(as_uuid=True), ForeignKey("criminals.id"), nullable=False)
    role_in_case = Column(String, nullable=True)