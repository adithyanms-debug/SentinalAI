from uuid import UUID
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.core.dependencies import get_db
from app.schemas.crime_case_schema import CrimeCaseCreate, CrimeCaseResponse
from app.services.crime_service import (
    create_case_service,
    get_all_cases_service,
    get_case_by_id_service
)

router = APIRouter()


@router.post("/", response_model=CrimeCaseResponse)
def create_case(payload: CrimeCaseCreate, db: Session = Depends(get_db)):
    return create_case_service(db, payload)


@router.get("/", response_model=list[CrimeCaseResponse])
def get_cases(db: Session = Depends(get_db)):
    return get_all_cases_service(db)


@router.get("/{case_id}", response_model=CrimeCaseResponse)
def get_case(case_id: UUID, db: Session = Depends(get_db)):
    return get_case_by_id_service(db, case_id)