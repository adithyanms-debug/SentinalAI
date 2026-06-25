import uuid
from sqlalchemy import Column, String, Integer
from sqlalchemy.dialects.postgresql import UUID
from app.db.postgres import Base


class Criminal(Base):
    __tablename__ = "criminals"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    name = Column(String, nullable=False)
    alias = Column(String, nullable=True)
    age = Column(Integer, nullable=True)
    district = Column(String, nullable=True)
    risk_level = Column(String, nullable=True)