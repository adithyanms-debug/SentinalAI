from pydantic import BaseModel


class StatusSummaryItem(BaseModel):
    status: str
    count: int


class CategorySummaryItem(BaseModel):
    crime_type: str
    count: int


class MonthlyTrendItem(BaseModel):
    month: str
    count: int


class LocationSummaryItem(BaseModel):
    district: str
    count: int


class StatusSummaryResponse(BaseModel):
    data: list[StatusSummaryItem]


class CategorySummaryResponse(BaseModel):
    data: list[CategorySummaryItem]


class MonthlyTrendsResponse(BaseModel):
    data: list[MonthlyTrendItem]


class LocationSummaryResponse(BaseModel):
    data: list[LocationSummaryItem]
