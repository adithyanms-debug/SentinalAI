import uuid
from sqlalchemy import Column, String, Date, DateTime, ForeignKey, Text, Float
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.sql import func
from app.db.postgres import Base


class CrimeCase(Base):
    __tablename__ = "crime_cases"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    case_number = Column(String, unique=True, nullable=False)
    title = Column(String, nullable=False)
    description = Column(Text, nullable=False)
    crime_type = Column(String, nullable=False)
    status = Column(String, nullable=False, default="OPEN")
    district = Column(String, nullable=False)
    station_id = Column(UUID(as_uuid=True), ForeignKey("police_stations.id"), nullable=False)
    incident_date = Column(Date, nullable=False)
    latitude = Column(Float, nullable=True)
    longitude = Column(Float, nullable=True)
    created_by = Column(UUID(as_uuid=True), ForeignKey("users.id"), nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())