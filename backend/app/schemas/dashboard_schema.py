from datetime import date, datetime
from uuid import UUID

from pydantic import BaseModel


class CountByStatus(BaseModel):
    status: str
    count: int


class CountByCrimeType(BaseModel):
    crime_type: str
    count: int


class MonthlyCaseTrend(BaseModel):
    month: str
    count: int


class RecentCase(BaseModel):
    id: UUID
    case_number: str
    title: str
    status: str
    crime_type: str
    district: str
    incident_date: date
    created_at: datetime | None = None

    class Config:
        from_attributes = True


class DashboardSummaryResponse(BaseModel):
    total_cases: int
    open_pending_cases: int
    resolved_closed_cases: int
    cases_by_status: list[CountByStatus]
    cases_by_crime_type: list[CountByCrimeType]
    recent_cases: list[RecentCase]
    monthly_case_trend: list[MonthlyCaseTrend]
