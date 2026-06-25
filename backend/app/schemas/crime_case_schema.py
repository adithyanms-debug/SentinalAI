from pydantic import BaseModel
from uuid import UUID
from datetime import date


class CrimeCaseCreate(BaseModel):
    case_number: str
    title: str
    description: str
    crime_type: str
    status: str
    district: str
    station_id: UUID
    incident_date: date
    latitude: float | None = None
    longitude: float | None = None
    created_by: UUID


class CrimeCaseResponse(CrimeCaseCreate):
    id: UUID

    class Config:
        from_attributes = True