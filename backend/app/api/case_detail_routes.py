from uuid import UUID

from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.dependencies import get_db
from app.schemas.crime_case_schema import CaseDetailResponse
from app.services.crime_service import get_case_detail_service

router = APIRouter()


@router.get("/{case_id}/detail", response_model=CaseDetailResponse)
def get_case_detail(case_id: UUID, db: Session = Depends(get_db)):
    return get_case_detail_service(db, case_id)
