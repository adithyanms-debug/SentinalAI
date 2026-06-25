from pydantic import BaseModel
from uuid import UUID


class PoliceStationCreate(BaseModel):
    station_name: str
    district: str
    latitude: float | None = None
    longitude: float | None = None


class PoliceStationResponse(PoliceStationCreate):
    id: UUID

    class Config:
        from_attributes = True