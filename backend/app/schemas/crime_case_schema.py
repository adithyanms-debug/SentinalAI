from pydantic import BaseModel
from uuid import UUID
from datetime import date, datetime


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


class CrimeCaseSearchResponse(BaseModel):
    total: int
    limit: int
    offset: int
    results: list[CrimeCaseResponse]


class CaseDetailBase(BaseModel):
    id: UUID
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
    created_at: datetime | None = None

    class Config:
        from_attributes = True


class CaseDetailStation(BaseModel):
    id: UUID
    station_name: str
    district: str
    latitude: float | None = None
    longitude: float | None = None

    class Config:
        from_attributes = True


class CaseDetailFIR(BaseModel):
    id: UUID
    fir_number: str
    fir_text: str
    summary_text: str | None = None
    created_at: datetime | None = None

    class Config:
        from_attributes = True


class CaseDetailEvidence(BaseModel):
    id: UUID
    evidence_type: str
    description: str | None = None
    file_path: str | None = None

    class Config:
        from_attributes = True


class CaseDetailCriminal(BaseModel):
    id: UUID
    name: str
    alias: str | None = None
    age: int | None = None
    district: str | None = None
    risk_level: str | None = None
    role_in_case: str | None = None


class CaseDetailHistoryItem(BaseModel):
    action: str
    entity_type: str
    created_at: datetime | None = None

    class Config:
        from_attributes = True


class CaseDetailResponse(BaseModel):
    case: CaseDetailBase
    police_station: CaseDetailStation | None = None
    firs: list[CaseDetailFIR]
    evidence: list[CaseDetailEvidence]
    criminals: list[CaseDetailCriminal]
    status_history: list[CaseDetailHistoryItem]
