from pydantic import BaseModel
from uuid import UUID


class FIRCreate(BaseModel):
    crime_case_id: UUID
    fir_number: str
    fir_text: str


class FIRResponse(FIRCreate):
    id: UUID
    summary_text: str | None = None

    class Config:
        from_attributes = True