from pydantic import BaseModel
from uuid import UUID


class CriminalCreate(BaseModel):
    name: str
    alias: str | None = None
    age: int | None = None
    district: str | None = None
    risk_level: str | None = None


class CriminalResponse(CriminalCreate):
    id: UUID

    class Config:
        from_attributes = True